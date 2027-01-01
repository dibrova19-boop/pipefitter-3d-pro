import { getGlobalState, setGlobalState } from "../core/state.js";
import { exportBackupJSON, importBackupJSON } from "../storage/projectStore.js";

/**
 * Модальне вікно «⚙ Налаштування»:
 *  - 3 теми (Dark Graphite CAD, Light UA-CAD, High-Contrast Sunlight)
 *  - Glove Mode (56px зони натискання)
 *  - Одиниці (mm / дюйм) та Стандарт (ГОСТ / EN / ASME)
 *  - Зазор зварного шва (Gap, мм)
 *  - Експорт / Імпорт резервної копії .json (100% офлайн)
 */
export function createSettingsModal(modalRoot) {
  const wrap = document.createElement("div");
  wrap.className = "modal-bg";
  wrap.id = "shared-settings-modal";
  wrap.innerHTML = `
    <div class="db-sheet" style="height:auto;max-height:86dvh">
      <div class="db-hdr">
        <div class="db-title">Налаштування додатку</div>
        <button class="round-btn" data-st-close style="width:32px;height:32px;font-size:15px">✕</button>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;overflow-y:auto;padding-bottom:6px">
        <div class="settings-group">
          <div class="settings-lbl">Тема оформлення</div>
          <div class="seg-pill-wrap grow">
            <button class="seg-sm" data-st-theme="dark">Dark CAD</button>
            <button class="seg-sm" data-st-theme="light">Light UA</button>
            <button class="seg-sm" data-st-theme="sunlight">Sunlight</button>
          </div>
        </div>

        <div class="settings-group">
          <div class="settings-lbl">Одиниці та стандарт труб</div>
          <div class="db-std-row">
            <div class="seg-pill-wrap">
              <button class="seg-sm" data-st-unit="mm">mm</button>
              <button class="seg-sm" data-st-unit="in">дюйм</button>
            </div>
            <div class="seg-pill-wrap grow">
              <button class="seg-sm" data-st-std="GOST">ГОСТ</button>
              <button class="seg-sm" data-st-std="EN">EN</button>
              <button class="seg-sm" data-st-std="ASME">ASME</button>
            </div>
          </div>
        </div>

        <div class="settings-group">
          <div class="toggle-row">
            <div>
              <div class="settings-lbl">Режим рукавиць (Glove Mode)</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:2px">Збільшені кнопки та поля (56px) для цеху</div>
            </div>
            <button class="seg-sm" data-st-glove style="flex:0 0 auto;min-width:74px;border:1px solid #354965"></button>
          </div>
        </div>

        <div class="settings-group">
          <div class="toggle-row">
            <div>
              <div class="settings-lbl">Зазор зварного шва (Gap, мм)</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:2px">Застосовується у вузлах та Модулі №5</div>
            </div>
            <input class="m-inp" data-st-gap type="text" inputmode="decimal" style="width:74px;height:36px;text-align:center" />
          </div>
        </div>

        <div class="settings-group">
          <div class="settings-lbl">Офлайн резервна копія (.json)</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px">
            <button class="btn-pri" data-st-export style="height:38px;font-size:12px">⬇ Експорт JSON</button>
            <button class="db-clear-btn" data-st-import style="width:100%;height:38px;font-size:12px">⬆ Імпорт JSON</button>
          </div>
          <input type="file" accept=".json,application/json" data-st-file class="hidden" />
          <div data-st-msg style="font-size:11px;color:#38c172;min-height:14px"></div>
        </div>
      </div>
    </div>
  `;

  modalRoot.appendChild(wrap);

  const gloveBtn = wrap.querySelector("[data-st-glove]");
  const gapInp = wrap.querySelector("[data-st-gap]");
  const fileInp = wrap.querySelector("[data-st-file]");
  const msgEl = wrap.querySelector("[data-st-msg]");

  function sync() {
    const s = getGlobalState();
    wrap.querySelectorAll("[data-st-theme]").forEach(b => b.classList.toggle("active", b.dataset.stTheme === s.theme));
    wrap.querySelectorAll("[data-st-unit]").forEach(b => b.classList.toggle("active", b.dataset.stUnit === s.unit));
    wrap.querySelectorAll("[data-st-std]").forEach(b => b.classList.toggle("active", b.dataset.stStd === s.std));
    gloveBtn.classList.toggle("active", Boolean(s.gloveMode));
    gloveBtn.textContent = s.gloveMode ? "УВІМК" : "ВИМК";
    gapInp.value = String(s.weldGap ?? 2);
  }

  function close() {
    wrap.classList.remove("open");
  }

  function open() {
    msgEl.textContent = "";
    sync();
    wrap.classList.add("open");
  }

  wrap.querySelector("[data-st-close]").onclick = close;
  wrap.onclick = e => {
    if (e.target === wrap) close();
  };

  wrap.querySelectorAll("[data-st-theme]").forEach(b => {
    b.onclick = () => {
      setGlobalState({ theme: b.dataset.stTheme });
      sync();
    };
  });

  wrap.querySelectorAll("[data-st-unit]").forEach(b => {
    b.onclick = () => {
      setGlobalState({ unit: b.dataset.stUnit });
      sync();
    };
  });

  wrap.querySelectorAll("[data-st-std]").forEach(b => {
    b.onclick = () => {
      setGlobalState({ std: b.dataset.stStd });
      sync();
    };
  });

  gloveBtn.onclick = () => {
    setGlobalState({ gloveMode: !getGlobalState().gloveMode });
    sync();
  };

  gapInp.addEventListener("change", () => {
    const v = parseFloat(gapInp.value.replace(",", "."));
    if (Number.isFinite(v) && v >= 0 && v <= 20) {
      setGlobalState({ weldGap: v });
    }
    sync();
  });

  wrap.querySelector("[data-st-export]").onclick = async () => {
    try {
      const json = await exportBackupJSON();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pipefitter-3d-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      msgEl.style.color = "#38c172";
      msgEl.textContent = "✓ Резервну копію збережено (.json)";
    } catch (err) {
      msgEl.style.color = "#f05a5b";
      msgEl.textContent = "Помилка експорту: " + err.message;
    }
  };

  wrap.querySelector("[data-st-import]").onclick = () => {
    fileInp.value = "";
    fileInp.click();
  };

  fileInp.addEventListener("change", async () => {
    const file = fileInp.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = await importBackupJSON(text);
      msgEl.style.color = "#38c172";
      msgEl.textContent = `✓ Імпортовано проєктів: ${res.importedProjects}`;
    } catch (err) {
      msgEl.style.color = "#f05a5b";
      msgEl.textContent = "Помилка імпорту: " + err.message;
    }
  });

  return { open, close };
}
