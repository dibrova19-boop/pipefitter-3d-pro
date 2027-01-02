import * as THREE from "three";
import { createHollowCylinder, createHollowElbow } from "../cad/hollowPipeGeo.js";
import { mountRefViewport } from "./refOrbitHelper.js";
import { PIPE_REF_MATS, resolvePipeElbowCap } from "../solvers/refPipesElbowsData.js";

const fmt = (v, d = 1) => Number(v).toFixed(d).replace(".", ",");

function buildCapGroup(D, H, mats, isHyd) {
  const grp = new THREE.Group();
  const rOut = D * 0.5;
  if (isHyd) {
    // Hex hydraulic plug DIN 2353
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 1.15, rOut * 1.15, H * 0.55, 6), mats.main);
    grp.add(body);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 0.72, rOut * 0.95, H * 0.45, 24), mats.bevel);
    cone.position.y = H * 0.5;
    grp.add(cone);
    return grp;
  }
  // Elliptical weld cap (LatheGeometry)
  const skirt = Math.max(4, H * 0.28);
  const domeH = Math.max(4, H - skirt);
  const pts = [];
  pts.push(new THREE.Vector2(rOut * 0.86, 0));
  pts.push(new THREE.Vector2(rOut, Math.min(3, skirt * 0.3)));
  pts.push(new THREE.Vector2(rOut, skirt));
  const segs = 20;
  for (let i = 1; i <= segs; i++) {
    const a = (i / segs) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.2, Math.cos(a) * rOut), skirt + Math.sin(a) * domeH));
  }
  const geo = new THREE.LatheGeometry(pts, 44);
  geo.translate(0, -H * 0.5, 0);
  grp.add(new THREE.Mesh(geo, mats.main));
  return grp;
}

function buildPipe2DSVG(data, cat) {
  const c = data.matInfo.color;
  if (cat === "pipes") {
    const rOut = 64;
    const wallPx = Math.max(6, Math.min(22, (data.s / data.od) * 140));
    const rIn = rOut - wallPx;
    return `
      <svg class="ref-svg-stage" viewBox="0 0 320 190">
        <circle cx="110" cy="98" r="${rOut}" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="2"/>
        <circle cx="110" cy="98" r="${rIn.toFixed(1)}" fill="#0b1220" stroke="#94a3b8" stroke-width="1.4"/>
        <line x1="110" y1="98" x2="${110 + rOut}" y2="98" stroke="#f5b041" stroke-width="1.4"/>
        <text x="235" y="64" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="13" font-weight="900">OD = ${fmt(data.od, 1)} мм</text>
        <text x="235" y="88" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="12" font-weight="800">s = ${fmt(data.s, 2)} мм</text>
        <text x="235" y="112" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700">ID = ${fmt(data.idMm, 1)} мм</text>
        <text x="235" y="136" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="10.5">${fmt(data.weightKgM, 2)} кг/м</text>
      </svg>
    `;
  }
  if (cat === "elbows") {
    return `
      <svg class="ref-svg-stage" viewBox="0 0 320 190">
        <path d="M 90 155 A 85 85 0 0 1 175 70 L 175 110 A 45 45 0 0 0 130 155 Z" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="2"/>
        <path d="M 110 155 A 65 65 0 0 1 175 90" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5 3"/>
        <text x="238" y="66" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="13" font-weight="900">R = ${fmt(data.R, 1)} мм</text>
        <text x="238" y="92" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Lзовн = ${fmt(data.arcOut, 1)}</text>
        <text x="238" y="114" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Lсер = ${fmt(data.arcMid, 1)}</text>
        <text x="238" y="136" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700">Lвн = ${fmt(data.arcIn, 1)}</text>
      </svg>
    `;
  }
  return `
    <svg class="ref-svg-stage" viewBox="0 0 320 190">
      <path d="M 85 140 L 85 108 A 55 44 0 0 1 195 108 L 195 140 Z" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="2"/>
      <text x="140" y="162" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">D = ${fmt(data.od, 1)} мм</text>
      <text x="255" y="106" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="13" font-weight="900">H = ${fmt(data.capH, 0)} мм</text>
    </svg>
  `;
}

export const refPipesElbowsModule = {
  id: "ref-pipes-elbows",
  title: "Труби · Відводи · Заглушки",

  mount(container, ctx) {
    const state = {
      cat: "pipes", // pipes | elbows | caps
      std: "EN",
      mat: "STEEL",
      sizeId: "100",
      wallIdx: 0,
      radType: "3D",
      hydClrMult: 2,
      vMode: "3d"
    };

    let cleanup3D = null;

    function dispose3D() {
      if (cleanup3D) {
        cleanup3D();
        cleanup3D = null;
      }
    }

    function mount3D(vpEl, data) {
      dispose3D();
      cleanup3D = mountRefViewport(ctx.viewportHost, vpEl, ({ mats, makeTintedMat }) => {
        const mainMat = makeTintedMat(data.matInfo.color);
        const multiMat = [mainMat, mats.rim, mats.bore, mats.bevel];
        const grp = new THREE.Group();
        const wallVis = Math.max(1.2, Math.min(data.s, data.od * 0.22));

        if (state.cat === "pipes") {
          const len = Math.max(data.od * 2.2, 60);
          const geo = createHollowCylinder(len, data.od, wallVis, 40, { bevelStart: true, bevelEnd: true });
          const mesh = new THREE.Mesh(geo, multiMat);
          mesh.rotation.z = Math.PI / 2;
          grp.add(mesh);
        } else if (state.cat === "elbows") {
          const geo = createHollowElbow(
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(0, 0, 1),
            data.R,
            data.od,
            wallVis,
            0,
            Math.PI / 2,
            36,
            40,
            { bevelStart: true, bevelEnd: true }
          );
          grp.add(new THREE.Mesh(geo, multiMat));
        } else {
          grp.add(buildCapGroup(data.od, data.capH, { main: mainMat, bevel: mats.bevel }, state.mat === "HYDR"));
        }
        return grp;
      });
    }

    function render() {
      const data = resolvePipeElbowCap(state);
      const lockedStd = data.matInfo.stdLocked;
      const stdBadge = state.cat === "pipes" ? data.wallStdLabel : state.cat === "elbows" ? data.elbowStdLabel : data.capStdLabel;

      container.innerHTML = `
        <div class="tool-screen">
          <div class="top-bar">
            <button class="back-btn" data-back aria-label="Назад">‹</button>
            <div class="top-title">Труби · Відводи · Заглушки</div>
            <div class="top-actions">
              <button class="round-btn" data-calc aria-label="Калькулятор">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/></svg>
              </button>
              <button class="round-btn" data-help aria-label="Довідка">?</button>
            </div>
          </div>

          <div class="ref-screen">
            <div class="ref-tabs">
              <button class="ref-tab ${state.cat === "pipes" ? "active" : ""}" data-cat="pipes">Труби</button>
              <button class="ref-tab ${state.cat === "elbows" ? "active" : ""}" data-cat="elbows">Відводи 90°</button>
              <button class="ref-tab ${state.cat === "caps" ? "active" : ""}" data-cat="caps">Заглушки</button>
            </div>

            <div class="ref-pills-row">
              ${PIPE_REF_MATS.map(m => `<button class="ref-pill ${m.id === state.mat ? "active" : ""}" data-mat="${m.id}"><span class="dot" style="background:${m.color}"></span>${m.name}</button>`).join("")}
            </div>

            <div class="ref-controls-grid ${lockedStd ? "" : "cols-3"}">
              ${
                !lockedStd
                  ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Стандарт</span>
                      <select class="ref-select" data-sel="std">
                        <option value="EN" ${state.std === "EN" ? "selected" : ""}>EN / ISO</option>
                        <option value="ASME" ${state.std === "ASME" ? "selected" : ""}>ASME</option>
                        <option value="GOST" ${state.std === "GOST" ? "selected" : ""}>ГОСТ</option>
                      </select>
                    </label>`
                  : ""
              }
              <label class="ref-sel-box"><span class="ref-sel-lbl">Розмір</span>
                <select class="ref-select" data-sel="sizeId">
                  ${data.list.map(x => `<option value="${x.id}" ${x.id === data.item.id ? "selected" : ""}>${x.label} · Ø${fmt(x.od, 1)}</option>`).join("")}
                </select>
              </label>
              ${
                state.cat === "elbows" && state.mat !== "HYDR"
                  ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Радіус</span>
                      <select class="ref-select" data-sel="radType">
                        ${["2D", "3D", "5D"].filter(k => data.item.rads[k]).map(k => `<option value="${k}" ${k === data.radType ? "selected" : ""}>${k} (R=${fmt(data.item.rads[k], 1)})</option>`).join("")}
                      </select>
                    </label>`
                  : state.cat === "elbows" && state.mat === "HYDR"
                  ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Згин CLR</span>
                      <select class="ref-select" data-sel="hydClrMult">
                        ${[1.5, 2, 3].map(m => `<option value="${m}" ${m === state.hydClrMult ? "selected" : ""}>${m}×D (R=${fmt(data.od * m, 1)})</option>`).join("")}
                      </select>
                    </label>`
                  : `<label class="ref-sel-box"><span class="ref-sel-lbl">Стінка s</span>
                      <select class="ref-select" data-sel="wallIdx">
                        ${data.item.walls.map((w, i) => `<option value="${i}" ${i === data.wallIdx ? "selected" : ""}>${w.lbl}</option>`).join("")}
                      </select>
                    </label>`
              }
            </div>

            <div class="ref-view-bar">
              <span class="ref-std-badge">${stdBadge}</span>
              <div class="ref-seg-toggle">
                <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
              </div>
            </div>

            <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-pe-vp"></div>` : buildPipe2DSVG(data, state.cat)}</div>

            <div class="ref-kpi-grid cols-3">
              <div class="ref-kpi"><span class="ref-kpi-k">Зовн. ØOD</span><span class="ref-kpi-v gold">${fmt(data.od, 2)} мм</span></div>
              <div class="ref-kpi"><span class="ref-kpi-k">Стінка s</span><span class="ref-kpi-v cyan">${fmt(data.s, 2)} мм</span></div>
              <div class="ref-kpi"><span class="ref-kpi-k">Внутр. ØID</span><span class="ref-kpi-v">${fmt(data.idMm, 2)} мм</span></div>
              ${
                state.cat === "pipes"
                  ? `<div class="ref-kpi"><span class="ref-kpi-k">Маса 1 м</span><span class="ref-kpi-v gold">${fmt(data.weightKgM, 2)} кг/м</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Об'єм 1 м</span><span class="ref-kpi-v cyan">${fmt(data.volLM, 2)} л/м</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Площа 1 м</span><span class="ref-kpi-v">${fmt(data.areaM2M, 3)} м²</span></div>`
                  : state.cat === "elbows"
                  ? `<div class="ref-kpi"><span class="ref-kpi-k">Радіус R (${data.radType})</span><span class="ref-kpi-v gold">${fmt(data.R, 1)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Дуга зовн.</span><span class="ref-kpi-v cyan">${fmt(data.arcOut, 1)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Дуга вн.</span><span class="ref-kpi-v">${fmt(data.arcIn, 1)} мм</span></div>`
                  : `<div class="ref-kpi"><span class="ref-kpi-k">Висота H</span><span class="ref-kpi-v gold">${fmt(data.capH, 1)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">${state.mat === "HYDR" ? "Ключ SW" : "Маса труби"}</span><span class="ref-kpi-v cyan">${state.mat === "HYDR" ? `SW ${data.item.sw} мм` : `${fmt(data.weightKgM, 2)} кг/м`}</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">${state.mat === "HYDR" ? "Різьба DIN" : "Щільність"}</span><span class="ref-kpi-v">${state.mat === "HYDR" ? data.item.thread : `${fmt(data.matInfo.rho, 2)} г/см³`}</span></div>`
              }
            </div>
          </div>
        </div>
      `;

      container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
      container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
      container.querySelector("[data-help]").onclick = () =>
        ctx.helpModal.open("Труби · Відводи · Заглушки", [
          { t: "Суднобудівна база", d: "DN10–DN1400 (EN 10220 / ASME B36.10M / ГОСТ 8732), нержавійка ISO 1127 / B36.19M, куніфер DIN 86019 / EEMUA 234, мідь EN 1057, алюміній EN 755-8, гідравліка EN 10305-4 / DIN 2353." },
          { t: "Фізичні розрахунки", d: "Автоматичний розрахунок внутрішнього діаметра ID, маси 1 погонного метра (кг/м), внутрішнього об'єму (л/м), площі фарбування (м²/м) та дуг 90° відводу." }
        ]);

      container.querySelectorAll("[data-cat]").forEach(b => {
        b.onclick = () => {
          state.cat = b.dataset.cat;
          render();
        };
      });
      container.querySelectorAll("[data-mat]").forEach(b => {
        b.onclick = () => {
          state.mat = b.dataset.mat;
          state.wallIdx = 0;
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
          const k = sel.dataset.sel;
          state[k] = k === "wallIdx" || k === "hydClrMult" ? Number(sel.value) : sel.value;
          if (k === "std" || k === "sizeId") state.wallIdx = 0;
          render();
        };
      });

      const vpEl = container.querySelector("#ref-pe-vp");
      if (vpEl && state.vMode === "3d") mount3D(vpEl, data);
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
