import * as THREE from "three";
import { createHollowCylinder, createHollowElbow } from "../cad/hollowPipeGeo.js";
import { mountRefViewport } from "./refOrbitHelper.js";
import { PIPE_REF_MATS, resolvePipeElbowCap } from "../solvers/refPipesElbowsData.js";

const fmt = (v, d = 1) => Number(v).toFixed(d).replace(".", ",");

function buildCapGroup(D, H, mats, isHyd) {
  const grp = new THREE.Group();
  const rOut = D * 0.5;
  if (isHyd) {
    // Hex hydraulic plug DIN 2353 (cold machined steel + bevel)
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 1.15, rOut * 1.15, H * 0.55, 6), mats.main);
    grp.add(body);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 0.72, rOut * 0.95, H * 0.45, 32), mats.bevel);
    cone.position.y = H * 0.5;
    grp.add(cone);
    return grp;
  }
  // Elliptical weld cap with 37.5° machined V-bevel at skirt bottom
  const skirt = Math.max(4, H * 0.28);
  const domeH = Math.max(4, H - skirt);
  const bevH = Math.min(skirt * 0.42, Math.max(1.6, D * 0.032));
  const wallT = Math.max(1.6, Math.min(D * 0.09, 8));
  const rIn = Math.max(1, rOut - wallT);

  // Outer body
  const pts = [new THREE.Vector2(rOut, bevH), new THREE.Vector2(rOut, skirt)];
  const segs = 22;
  for (let i = 1; i <= segs; i++) {
    const a = (i / segs) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(0.2, Math.cos(a) * rOut), skirt + Math.sin(a) * domeH));
  }
  const geo = new THREE.LatheGeometry(pts, 48);
  geo.translate(0, -H * 0.5, 0);
  grp.add(new THREE.Mesh(geo, mats.main));

  // Bright 37.5° V-bevel ring at bottom edge
  const bevPts = [
    new THREE.Vector2(rIn + wallT * 0.25, 0),
    new THREE.Vector2(rOut, bevH)
  ];
  const bevGeo = new THREE.LatheGeometry(bevPts, 48);
  bevGeo.translate(0, -H * 0.5, 0);
  grp.add(new THREE.Mesh(bevGeo, mats.bevel));

  // Dark hollow interior
  const boreDisk = new THREE.Mesh(new THREE.CircleGeometry(rIn + wallT * 0.25, 48), mats.bore);
  boreDisk.rotation.x = Math.PI / 2;
  boreDisk.position.y = -H * 0.5 + 0.15;
  grp.add(boreDisk);
  return grp;
}

function buildPipe2DSVG(data, cat) {
  const matAccent = data.matInfo.id === "STEEL" ? "#b8c4d2" : data.matInfo.color;
  const defs = `
    <defs>
      <marker id="peArrS" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0.5 L0,3 L6,5.5 Z" fill="#f5b041"/></marker>
      <marker id="peArrE" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#f5b041"/></marker>
      <marker id="peArrBS" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0.5 L0,3 L6,5.5 Z" fill="#38bdf8"/></marker>
      <marker id="peArrBE" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#38bdf8"/></marker>
      <pattern id="peHatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="${matAccent}" stroke-opacity="0.32" stroke-width="1.4"/>
      </pattern>
    </defs>
  `;

  if (cat === "pipes") {
    const cx = 112;
    const cy = 98;
    const rOut = 60;
    const wallPx = Math.max(8, Math.min(22, (data.s / data.od) * 160));
    const rIn = rOut - wallPx;
    const xIn = cx + rIn;
    const xOut = cx + rOut;
    return `
      <svg class="ref-svg-stage" viewBox="0 0 340 196">
        ${defs}
        <circle cx="${cx}" cy="${cy}" r="${rOut}" fill="url(#peHatch)" stroke="${matAccent}" stroke-width="2.2"/>
        <circle cx="${cx}" cy="${cy}" r="${rIn.toFixed(1)}" fill="#0d1829" stroke="#cbd5e1" stroke-width="1.5"/>
        <!-- Осьові лінії -->
        <line x1="${cx - rOut - 10}" y1="${cy}" x2="${cx + rOut + 10}" y2="${cy}" stroke="#475569" stroke-width="0.9" stroke-dasharray="6 3"/>
        <line x1="${cx}" y1="${cy - rOut - 10}" x2="${cx}" y2="${cy + rOut + 10}" stroke="#475569" stroke-width="0.9" stroke-dasharray="6 3"/>
        <!-- Розмір OD зверху -->
        <line x1="${cx - rOut}" y1="${cy}" x2="${cx - rOut}" y2="20" stroke="rgba(245,176,65,0.45)" stroke-width="1"/>
        <line x1="${cx + rOut}" y1="${cy}" x2="${cx + rOut}" y2="20" stroke="rgba(245,176,65,0.45)" stroke-width="1"/>
        <line x1="${cx - rOut + 2}" y1="24" x2="${cx + rOut - 2}" y2="24" stroke="#f5b041" stroke-width="1.3" marker-start="url(#peArrS)" marker-end="url(#peArrE)"/>
        <text x="${cx}" y="17" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="900">ØOD = ${fmt(data.od, 1)} мм</text>
        <!-- Розмір ID знизу -->
        <line x1="${cx - rIn}" y1="${cy}" x2="${cx - rIn}" y2="176" stroke="rgba(56,189,248,0.45)" stroke-width="1"/>
        <line x1="${cx + rIn}" y1="${cy}" x2="${cx + rIn}" y2="176" stroke="rgba(56,189,248,0.45)" stroke-width="1"/>
        <line x1="${cx - rIn + 2}" y1="173" x2="${cx + rIn - 2}" y2="173" stroke="#38bdf8" stroke-width="1.2" marker-start="url(#peArrBS)" marker-end="url(#peArrBE)"/>
        <text x="${cx}" y="189" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">ØID = ${fmt(data.idMm, 1)} мм</text>
        <!-- Чиста виноска товщини стінки s -->
        <line x1="${(xIn - 14).toFixed(1)}" y1="${cy}" x2="${xIn.toFixed(1)}" y2="${cy}" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#peArrBE)"/>
        <line x1="${(xOut + 16).toFixed(1)}" y1="${cy}" x2="${xOut.toFixed(1)}" y2="${cy}" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#peArrBE)"/>
        <line x1="${(xOut + 16).toFixed(1)}" y1="${cy}" x2="218" y2="74" stroke="#38bdf8" stroke-width="1.2"/>
        <line x1="218" y1="74" x2="316" y2="74" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="267" y="67" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">s = ${fmt(data.s, 2)} мм</text>
        <text x="267" y="102" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">${fmt(data.weightKgM, 2)} кг/м</text>
        <text x="267" y="124" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="10.5">${fmt(data.volLM, 2)} л/м</text>
      </svg>
    `;
  }
  if (cat === "elbows") {
    return `
      <svg class="ref-svg-stage" viewBox="0 0 340 196">
        ${defs}
        <path d="M 86 158 A 88 88 0 0 1 174 70 L 174 112 A 46 46 0 0 0 128 158 Z" fill="url(#peHatch)" stroke="${matAccent}" stroke-width="2.2"/>
        <path d="M 107 158 A 67 67 0 0 1 174 91" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5 3"/>
        <line x1="174" y1="158" x2="107" y2="158" stroke="#f5b041" stroke-width="1.2" marker-end="url(#peArrE)"/>
        <text x="142" y="174" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="900">R = ${fmt(data.R, 1)}</text>
        <text x="258" y="64" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">R = ${fmt(data.R, 1)} мм</text>
        <text x="258" y="92" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Lзовн = ${fmt(data.arcOut, 1)}</text>
        <text x="258" y="116" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Lсер = ${fmt(data.arcMid, 1)}</text>
        <text x="258" y="140" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700">Lвн = ${fmt(data.arcIn, 1)}</text>
      </svg>
    `;
  }
  return `
    <svg class="ref-svg-stage" viewBox="0 0 340 196">
      ${defs}
      <path d="M 86 144 L 86 110 A 56 46 0 0 1 198 110 L 198 144 Z" fill="url(#peHatch)" stroke="${matAccent}" stroke-width="2.2"/>
      <line x1="86" y1="160" x2="198" y2="160" stroke="#f5b041" stroke-width="1.3" marker-start="url(#peArrS)" marker-end="url(#peArrE)"/>
      <text x="142" y="178" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12" font-weight="900">D = ${fmt(data.od, 1)} мм</text>
      <line x1="216" y1="64" x2="216" y2="144" stroke="#38bdf8" stroke-width="1.3" marker-start="url(#peArrBS)" marker-end="url(#peArrBE)"/>
      <text x="272" y="108" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">H = ${fmt(data.capH, 0)} мм</text>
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
      cleanup3D = mountRefViewport(ctx.viewportHost, vpEl, ({ mats, makeMetalMat }) => {
        const mainMat = makeMetalMat(state.mat);
        const multiMat = [mainMat, mats.rim, mats.bore, mats.bevel];
        const grp = new THREE.Group();
        const wallVis = Math.max(1.4, Math.min(data.s, data.od * 0.22));

        if (state.cat === "pipes") {
          const len = Math.max(data.od * 2.2, 60);
          const geo = createHollowCylinder(len, data.od, wallVis, 48, { bevelStart: true, bevelEnd: true });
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
            40,
            48,
            { bevelStart: true, bevelEnd: true }
          );
          grp.add(new THREE.Mesh(geo, multiMat));
        } else {
          grp.add(buildCapGroup(data.od, data.capH, { main: mainMat, bevel: mats.bevel, bore: mats.bore }, state.mat === "HYDR"));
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
