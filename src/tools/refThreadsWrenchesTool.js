import * as THREE from "three";
import { mountRefViewport } from "./refOrbitHelper.js";
import {
  M_DB,
  MF_DB,
  GR_DB,
  NPT_DB,
  IMP_DB,
  BOLT_HEADS,
  resolveThread,
  resolveWrenchKey
} from "../solvers/refThreadsKeysData.js";

function buildThread3DGroup(th, mats) {
  const grp = new THREE.Group();
  const rMaj = 18;
  const pitch = 4.6;
  const depth = th.isPipe ? 2.6 : 3.2;
  const rMin = rMaj - depth;
  const turns = 7;
  const len = turns * pitch;
  const pts = [];

  // Revolved sawtooth thread profile along Y, then rotate to X
  pts.push(new THREE.Vector2(th.isPipe ? rMin * 0.62 : 0.2, -len * 0.5));
  pts.push(new THREE.Vector2(rMin, -len * 0.5));
  for (let i = 0; i < turns; i++) {
    const y0 = -len * 0.5 + i * pitch;
    const taper = th.isTaper ? (i / turns) * 2.2 : 0;
    pts.push(new THREE.Vector2(rMin + taper, y0 + pitch * 0.14));
    pts.push(new THREE.Vector2(rMaj + taper, y0 + pitch * 0.45));
    pts.push(new THREE.Vector2(rMaj + taper, y0 + pitch * 0.58));
    pts.push(new THREE.Vector2(rMin + taper, y0 + pitch * 0.90));
  }
  pts.push(new THREE.Vector2(rMin + (th.isTaper ? 2.2 : 0), len * 0.5));
  pts.push(new THREE.Vector2(th.isPipe ? rMin * 0.62 : 0.2, len * 0.5));

  const geo = new THREE.LatheGeometry(pts, 44);
  geo.rotateZ(-Math.PI / 2);
  grp.add(new THREE.Mesh(geo, mats.main));

  // Unthreaded shank / pipe body on left
  const shankLen = 18;
  const shankGeo = new THREE.CylinderGeometry(rMaj * 0.98, rMaj * 0.98, shankLen, 40, 1, false);
  shankGeo.rotateZ(-Math.PI / 2);
  const shank = new THREE.Mesh(shankGeo, mats.pipe);
  shank.position.x = -len * 0.5 - shankLen * 0.5;
  grp.add(shank);

  grp.rotation.set(0.28, -0.45, 0);
  return grp;
}

function buildKey3DGroup(headId, mats) {
  const grp = new THREE.Group();
  const rShank = 10;
  const shank = new THREE.Mesh(new THREE.CylinderGeometry(rShank, rShank, 28, 32), mats.pipe);
  shank.position.y = -18;
  grp.add(shank);

  if (headId === "hex" || headId === "hv") {
    const rHex = headId === "hv" ? 21 : 18;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(rHex, rHex, 13, 6), mats.main);
    head.position.y = 2.5;
    grp.add(head);
    const washer = new THREE.Mesh(new THREE.CylinderGeometry(rHex * 1.06, rHex * 1.06, 1.8, 32), mats.bevel);
    washer.position.y = -4.2;
    grp.add(washer);
  } else if (headId === "socket") {
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 16, 36), mats.main);
    outer.position.y = 4;
    grp.add(outer);
    const cav = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 9.5, 10, 6), mats.bore);
    cav.position.y = 7.2;
    grp.add(cav);
  } else if (headId === "csk") {
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(19, rShank, 11, 36), mats.main);
    cone.position.y = 1.5;
    grp.add(cone);
    const cav = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 5, 6), mats.bore);
    cav.position.y = 4.6;
    grp.add(cav);
  } else {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 22, 32), mats.main);
    body.position.y = 0;
    grp.add(body);
    const cav = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 8, 6), mats.bore);
    cav.position.y = 7.5;
    grp.add(cav);
  }

  grp.rotation.set(0.45, -0.52, 0.15);
  return grp;
}

function buildThread2DSVG(th) {
  return `
    <svg class="ref-svg-stage" viewBox="0 0 320 185">
      <path d="M 55 58 L 95 58 L 106 46 L 118 58 L 130 46 L 142 58 L 154 46 L 166 58 L 178 46 L 190 58 L 202 46 L 214 58 L 214 128 L 202 140 L 190 128 L 178 140 L 166 128 L 154 140 L 142 128 L 130 140 L 118 128 L 106 140 L 95 128 L 55 128 Z" fill="rgba(244,188,20,0.22)" stroke="#f5b041" stroke-width="1.8"/>
      <line x1="45" y1="93" x2="225" y2="93" stroke="#94a3b8" stroke-dasharray="5 3" stroke-width="1"/>
      <text x="158" y="28" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">${th.name} · ${th.profileDeg}°</text>
      <text x="268" y="76" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">Ø ${th.d}</text>
      <text x="268" y="102" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700">${th.pitchLbl}</text>
      <text x="160" y="168" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Свердло: ${th.drill}</text>
    </svg>
  `;
}

function buildKey2DSVG(k) {
  return `
    <svg class="ref-svg-stage" viewBox="0 0 320 185">
      <polygon points="115,38 160,64 160,116 115,142 70,116 70,64" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/>
      ${k.head === "socket" || k.head === "csk" || k.head === "set" ? `<polygon points="115,66 136,78 136,102 115,114 94,102 94,78" fill="#0b1220" stroke="#f5b041" stroke-width="1.8"/>` : `<circle cx="115" cy="90" r="24" fill="none" stroke="#94a3b8" stroke-width="1.2"/>`}
      <text x="236" y="76" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="15" font-weight="900">${k.keyLabel}</text>
      <text x="236" y="102" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700">${k.name}</text>
      <text x="236" y="126" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="10">${k.eDiagMm ? `e ≈ ${k.eDiagMm} мм` : k.alt}</text>
    </svg>
  `;
}

export const refThreadsWrenchesModule = {
  id: "ref-threads-wrenches",
  title: "Різьби та ключі",

  mount(container, ctx) {
    const state = {
      tab: "thread", // thread | keys
      fam: "M", // M | MF | GR | NPT | IMP
      uncSub: "UNC",
      szM: "M16",
      szMF: "M16×1,5",
      szGR: '1/2"',
      szNPT: '1/2"',
      szIMP: '1/2"',
      keySys: "metric", // metric | imperial
      keyHead: "hex",
      keySzM: "M16",
      keySzI: '3/4"',
      vMode: "3d"
    };

    let cleanup3D = null;

    function dispose3D() {
      if (cleanup3D) {
        cleanup3D();
        cleanup3D = null;
      }
    }

    function mount3D(vpEl, th) {
      dispose3D();
      cleanup3D = mountRefViewport(ctx.viewportHost, vpEl, ({ mats }) => {
        const localMats = { main: mats.elbowBot, pipe: mats.pipe, bevel: mats.bevel, bore: mats.bore };
        return state.tab === "thread" ? buildThread3DGroup(th, localMats) : buildKey3DGroup(state.keyHead, localMats);
      });
    }

    function getThreadSizes() {
      if (state.fam === "M") return { list: M_DB.map(r => r[0]), cur: state.szM, key: "szM" };
      if (state.fam === "MF") return { list: MF_DB.map(r => r[0]), cur: state.szMF, key: "szMF" };
      if (state.fam === "GR") return { list: GR_DB.map(r => r[0]), cur: state.szGR, key: "szGR" };
      if (state.fam === "NPT") return { list: NPT_DB.map(r => r[0]), cur: state.szNPT, key: "szNPT" };
      return { list: IMP_DB.map(r => r[0]), cur: state.szIMP, key: "szIMP" };
    }

    function render() {
      const szMeta = getThreadSizes();
      const th = resolveThread({ fam: state.fam, sz: szMeta.cur, uncSub: state.uncSub });
      const wk = resolveWrenchKey({
        sys: state.keySys,
        head: state.keyHead,
        sz: state.keySys === "metric" ? state.keySzM : state.keySzI
      });

      container.innerHTML = `
        <div class="tool-screen">
          <div class="top-bar">
            <button class="back-btn" data-back aria-label="Назад">‹</button>
            <div class="top-title">Різьби та ключі</div>
            <div class="top-actions">
              <button class="round-btn" data-calc aria-label="Калькулятор">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/></svg>
              </button>
              <button class="round-btn" data-help aria-label="Довідка">?</button>
            </div>
          </div>

          <div class="ref-screen">
            <div class="ref-tabs">
              <button class="ref-tab ${state.tab === "thread" ? "active" : ""}" data-tab="thread">Різьби та свердла</button>
              <button class="ref-tab ${state.tab === "keys" ? "active" : ""}" data-tab="keys">Ключі та головки</button>
            </div>

            ${
              state.tab === "thread"
                ? `
                  <div class="ref-pills-row">
                    ${[
                      ["M", "Метрична M"],
                      ["MF", "Дрібна MF"],
                      ["GR", "Трубна G/R"],
                      ["NPT", "Конусна NPT"],
                      ["IMP", "Дюймова UNC/UNF"]
                    ].map(([id, lbl]) => `<button class="ref-pill ${state.fam === id ? "active" : ""}" data-fam="${id}">${lbl}</button>`).join("")}
                  </div>
                  <div class="ref-controls-grid">
                    <label class="ref-sel-box"><span class="ref-sel-lbl">Розмір різьби</span>
                      <select class="ref-select" data-sel="${szMeta.key}">
                        ${szMeta.list.map(x => `<option value="${x}" ${x === szMeta.cur ? "selected" : ""}>${x}</option>`).join("")}
                      </select>
                    </label>
                    ${
                      state.fam === "IMP"
                        ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Крок</span>
                            <select class="ref-select" data-sel="uncSub">
                              <option value="UNC" ${state.uncSub === "UNC" ? "selected" : ""}>UNC (основний)</option>
                              <option value="UNF" ${state.uncSub === "UNF" ? "selected" : ""}>UNF (дрібний)</option>
                            </select>
                           </label>`
                        : `<div class="ref-view-bar" style="align-items:flex-end;justify-content:flex-end">
                            <div class="ref-seg-toggle">
                              <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                              <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
                            </div>
                           </div>`
                    }
                  </div>
                  <div class="ref-view-bar">
                    <span class="ref-std-badge">${th.std}</span>
                    ${
                      state.fam === "IMP"
                        ? `<div class="ref-seg-toggle">
                            <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                            <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
                           </div>`
                        : ""
                    }
                  </div>
                  <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-th-vp"></div>` : buildThread2DSVG(th)}</div>
                  <div class="ref-kpi-grid">
                    ${th.cards.map(c => `<div class="ref-kpi"><span class="ref-kpi-k">${c.k}</span><span class="ref-kpi-v ${c.hl || ""}">${c.v}</span></div>`).join("")}
                  </div>
                `
                : `
                  <div class="ref-pills-row">
                    ${BOLT_HEADS.map(h => `<button class="ref-pill ${state.keyHead === h.id ? "active" : ""}" data-head="${h.id}">${h.n}</button>`).join("")}
                  </div>
                  <div class="ref-controls-grid">
                    <label class="ref-sel-box"><span class="ref-sel-lbl">Система</span>
                      <select class="ref-select" data-sel="keySys">
                        <option value="metric" ${state.keySys === "metric" ? "selected" : ""}>Метрична (ISO/DIN)</option>
                        <option value="imperial" ${state.keySys === "imperial" ? "selected" : ""}>Дюймова (ASME)</option>
                      </select>
                    </label>
                    <label class="ref-sel-box"><span class="ref-sel-lbl">Болт / Гвинт</span>
                      <select class="ref-select" data-sel="${state.keySys === "metric" ? "keySzM" : "keySzI"}">
                        ${(state.keySys === "metric" ? M_DB : IMP_DB).map(r => `<option value="${r[0]}" ${r[0] === (state.keySys === "metric" ? state.keySzM : state.keySzI) ? "selected" : ""}>${r[0]}</option>`).join("")}
                      </select>
                    </label>
                  </div>
                  <div class="ref-view-bar">
                    <span class="ref-std-badge">${wk.std}</span>
                    <div class="ref-seg-toggle">
                      <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                      <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
                    </div>
                  </div>
                  <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-th-vp"></div>` : buildKey2DSVG(wk)}</div>
                  <div class="ref-kpi-grid">
                    <div class="ref-kpi"><span class="ref-kpi-k">Розмір під ключ</span><span class="ref-kpi-v gold">${wk.keyLabel}</span></div>
                    <div class="ref-kpi"><span class="ref-kpi-k">Діагональ e / Примітка</span><span class="ref-kpi-v cyan">${wk.eDiagMm ? `e = ${wk.eDiagMm} мм` : wk.alt}</span></div>
                    <div class="ref-kpi"><span class="ref-kpi-k">Альтернатива / Тип</span><span class="ref-kpi-v">${wk.alt}</span></div>
                    <div class="ref-kpi"><span class="ref-kpi-k">Номінал Ød</span><span class="ref-kpi-v">${wk.name} (${wk.d} мм)</span></div>
                  </div>
                `
            }
          </div>
        </div>
      `;

      container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
      container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
      container.querySelector("[data-help]").onclick = () =>
        ctx.helpModal.open("Різьби та ключі", [
          { t: "Різьби та свердла", d: "Метрична основна M (ISO 261), дрібна MF, трубна G/R (ISO 228/7-1), конусна NPT (ASME B1.20.1) та дюймова UNC/UNF." },
          { t: "Ключі та головки", d: "Швидкий підбір розмірів під ключ S для шестигранних ISO 4014 / DIN 933, конструкційних HV / Heavy Hex, внутрішніх шестигранників DIN 912, потайних DIN 7991 та установчих DIN 916." }
        ]);

      container.querySelectorAll("[data-tab]").forEach(b => {
        b.onclick = () => {
          state.tab = b.dataset.tab;
          render();
        };
      });
      container.querySelectorAll("[data-fam]").forEach(b => {
        b.onclick = () => {
          state.fam = b.dataset.fam;
          render();
        };
      });
      container.querySelectorAll("[data-head]").forEach(b => {
        b.onclick = () => {
          state.keyHead = b.dataset.head;
          render();
        };
      });
      container.querySelectorAll("[data-vmode]").forEach(b => {
        b.onclick = () => {
          state.vMode = b.dataset.vmode;
          render();
        };
      });
      container.querySelectorAll("[data-sel]").forEach(sel => {
        sel.onchange = () => {
          state[sel.dataset.sel] = sel.value;
          render();
        };
      });

      const vpEl = container.querySelector("#ref-th-vp");
      if (vpEl && state.vMode === "3d") mount3D(vpEl, th);
      else ctx.viewportHost.detach();
    }

    render();

    return {
      unmount() {
        ctx.viewportHost.detach();
        dispose3D();
      }
    };
  }
};
