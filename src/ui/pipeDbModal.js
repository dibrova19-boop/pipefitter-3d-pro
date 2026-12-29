import {
  ELBOW_DB,
  MAT_COLORS,
  getRowRadius,
  formatLength,
  parseNum,
  buildPipeSelection,
  buildManualPipeSelection
} from "../data/pipeDatabase.js";
import { getGlobalState, setGlobalState } from "../core/state.js";

/**
 * Спільна інтерактивна база труб і відводів (DN10–DN1200).
 * 1-в-1 із затвердженого еталона 02_w-elbow_cut_pilot.html.
 */
export function createPipeDbModal(modalRoot) {
  const wrap = document.createElement("div");
  wrap.className = "modal-bg";
  wrap.id = "shared-db-modal";
  wrap.innerHTML = `
    <div class="db-sheet">
      <div class="db-hdr">
        <div class="db-title">Європейська та світова база (DN 10 – DN 1200)</div>
        <button class="round-btn" data-db-close style="width:32px;height:32px;font-size:15px">✕</button>
      </div>

      <div class="db-std-row">
        <div class="seg-pill-wrap">
          <button class="seg-sm" data-unit="mm">mm</button>
          <button class="seg-sm" data-unit="in">дюйм</button>
        </div>
        <div class="seg-pill-wrap grow">
          <button class="seg-sm" data-std="GOST">ГОСТ</button>
          <button class="seg-sm" data-std="EN">EN</button>
          <button class="seg-sm" data-std="ASME">ASME</button>
        </div>
      </div>

      <div class="db-rad-tabs">
        <button class="rad-tab" data-rad="3D">3D (1.5D)</button>
        <button class="rad-tab" data-rad="2D">2D (1.0D)</button>
        <button class="rad-tab" data-rad="5D">5D (2.5D)</button>
        <button class="rad-tab" data-rad="MANUAL">✏️ Вручну</button>
      </div>

      <div class="db-list-section" data-db-list>
        <div class="db-search-row">
          <div class="db-search-wrap">
            <span class="db-search-ico">🔍</span>
            <input class="db-search-inp" data-db-search type="text" placeholder="Пошук DN, Ø або дюйм..." />
          </div>
          <button class="db-clear-btn" data-db-search-clr title="Очистити">×</button>
        </div>

        <div class="db-mat-row">
          <button class="mat-pill m-all active" data-mat="all">ВСІ ТРУБИ</button>
          <button class="mat-pill m-carbon" data-mat="carbon"><span class="dot" style="background:#f59e0b"></span>СТАЛЬ</button>
          <button class="mat-pill m-ss" data-mat="ss"><span class="dot" style="background:#6366f1"></span>INOX</button>
          <button class="mat-pill m-cu" data-mat="cu"><span class="dot" style="background:#10b981"></span>CUNI</button>
        </div>

        <div class="db-table-wrap">
          <div class="db-thead">
            <span>DN</span>
            <span>Стандарт / Тип</span>
            <span>Зовн. Ø</span>
            <span style="text-align:center" data-db-r-col>Радіус R</span>
          </div>
          <div data-db-rows></div>
        </div>
      </div>

      <div class="manual-box hidden" data-db-manual>
        <div style="font-size:12px;font-weight:800;color:#f59e0b">Ручний ввід Ø та R (mm)</div>
        <div class="manual-grid">
          <div class="m-inp-wrap">
            <label for="shared-man-od">Зовнішній діаметр D</label>
            <input class="m-inp" id="shared-man-od" type="text" inputmode="decimal" value="114.3" />
          </div>
          <div class="m-inp-wrap">
            <label for="shared-man-r">Радіус відводу R</label>
            <input class="m-inp" id="shared-man-r" type="text" inputmode="decimal" value="152" />
          </div>
        </div>
        <div style="font-size:11px;color:#94a3b8;line-height:1.4">
          Умова коректного розрахунку: <b>R &gt; D / 2</b> (щоб внутрішня дуга не пішла в мінус).
        </div>
        <button class="btn-pri" data-man-apply>Застосувати</button>
      </div>
    </div>
  `;

  modalRoot.appendChild(wrap);

  let dbRadTab = "3D";
  let dbMat = "all";
  let dbSearch = "";
  let currentSelection = null;
  let onSelectCb = null;
  let onStdChangeCb = null;

  const listSection = wrap.querySelector("[data-db-list]");
  const manualSection = wrap.querySelector("[data-db-manual]");
  const rColEl = wrap.querySelector("[data-db-r-col]");
  const rowsBox = wrap.querySelector("[data-db-rows]");
  const searchInp = wrap.querySelector("[data-db-search]");
  const manOdInp = wrap.querySelector("#shared-man-od");
  const manRInp = wrap.querySelector("#shared-man-r");

  function render() {
    const { unit, std } = getGlobalState();

    wrap.querySelectorAll("[data-unit]").forEach(b => b.classList.toggle("active", b.dataset.unit === unit));
    wrap.querySelectorAll("[data-std]").forEach(b => b.classList.toggle("active", b.dataset.std === std));
    wrap.querySelectorAll("[data-rad]").forEach(b => b.classList.toggle("active", b.dataset.rad === dbRadTab));
    wrap.querySelectorAll("[data-mat]").forEach(b => b.classList.toggle("active", b.dataset.mat === dbMat));

    const isManual = dbRadTab === "MANUAL";
    listSection.classList.toggle("hidden", isManual);
    manualSection.classList.toggle("hidden", !isManual);
    if (isManual) return;

    rColEl.textContent = `Радіус (${dbRadTab})`;
    const q = dbSearch.trim().toLowerCase();
    const filtered = ELBOW_DB.map((row, idx) => ({ row, idx })).filter(({ row }) => {
      if (row.std !== std) return false;
      if (dbMat !== "all" && row.mat !== dbMat) return false;
      if (!q) return true;
      return (
        String(row.dn).includes(q) ||
        String(row.od).includes(q) ||
        row.label.toLowerCase().includes(q) ||
        row.nps.toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      rowsBox.innerHTML = `<div style="padding:22px;text-align:center;color:#94a3b8;font-size:12px">Нічого не знайдено. Спробуй інший фільтр або «Вручну».</div>`;
      return;
    }

    rowsBox.innerHTML = filtered
      .map(({ row, idx }) => {
        const rVal = getRowRadius(row, dbRadTab);
        const isSel =
          currentSelection &&
          !currentSelection.isManual &&
          currentSelection.row === row &&
          currentSelection.radType === dbRadTab;
        const odDec = unit === "in" ? 2 : 1;
        const rDec = unit === "in" ? 2 : rVal % 1 ? 1 : 0;
        return `<div class="db-row ${row.mat} ${isSel ? "selected" : ""}" data-pidx="${idx}">
          <div class="db-dn"><span class="pipe-dot" style="background:${MAT_COLORS[row.mat]};width:7px;height:7px"></span><span>${row.std === "ASME" ? row.nps : "DN " + row.dn}</span></div>
          <div class="db-std-txt">${row.label}</div>
          <div class="db-od">Ø ${formatLength(row.od, unit, odDec)}</div>
          <div class="db-val-pill">${formatLength(rVal, unit, rDec)}</div>
        </div>`;
      })
      .join("");

    rowsBox.querySelectorAll("[data-pidx]").forEach(el => {
      el.onclick = () => {
        const row = ELBOW_DB[Number(el.dataset.pidx)];
        if (!row) return;
        const sel = buildPipeSelection(row, dbRadTab);
        close();
        if (typeof onSelectCb === "function") onSelectCb(sel);
      };
    });
  }

  function close() {
    wrap.classList.remove("open");
  }

  function open(opts = {}) {
    currentSelection = opts.currentSelection || null;
    onSelectCb = opts.onSelect || null;
    onStdChangeCb = opts.onStdChange || null;

    if (currentSelection) {
      dbRadTab = currentSelection.isManual ? "MANUAL" : currentSelection.radType || "3D";
      if (currentSelection.isManual) {
        manOdInp.value = currentSelection.od;
        manRInp.value = currentSelection.r;
      } else {
        manOdInp.value = currentSelection.od || 114.3;
        manRInp.value = currentSelection.r || 152;
      }
    } else {
      dbRadTab = "3D";
    }

    searchInp.value = dbSearch;
    render();
    wrap.classList.add("open");
  }

  // Події
  wrap.querySelector("[data-db-close]").onclick = close;
  wrap.onclick = e => {
    if (e.target === wrap) close();
  };

  wrap.querySelectorAll("[data-unit]").forEach(b => {
    b.onclick = () => {
      setGlobalState({ unit: b.dataset.unit });
      render();
    };
  });

  wrap.querySelectorAll("[data-std]").forEach(b => {
    b.onclick = () => {
      const nextStd = b.dataset.std;
      setGlobalState({ std: nextStd });
      if (typeof onStdChangeCb === "function") {
        onStdChangeCb(nextStd);
      }
      render();
    };
  });

  wrap.querySelectorAll("[data-rad]").forEach(b => {
    b.onclick = () => {
      dbRadTab = b.dataset.rad;
      render();
    };
  });

  wrap.querySelectorAll("[data-mat]").forEach(b => {
    b.onclick = () => {
      dbMat = b.dataset.mat;
      render();
    };
  });

  searchInp.addEventListener("input", e => {
    dbSearch = e.target.value;
    render();
  });

  wrap.querySelector("[data-db-search-clr]").onclick = () => {
    dbSearch = "";
    searchInp.value = "";
    render();
  };

  wrap.querySelector("[data-man-apply]").onclick = () => {
    const od = parseNum(manOdInp.value);
    const rv = parseNum(manRInp.value);
    if (!(od > 0 && rv > 0)) return;
    const sel = buildManualPipeSelection(od, rv);
    close();
    if (typeof onSelectCb === "function") onSelectCb(sel);
  };

  return { open, close };
}
