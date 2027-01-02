import * as THREE from "three";
import { createHollowCylinder } from "../cad/hollowPipeGeo.js";
import { mountRefViewport } from "./refOrbitHelper.js";
import { TR_MATS, resolveTeeReducer } from "../solvers/refTeesReducersData.js";

const fmt = (v, d = 1) => Number(v).toFixed(d).replace(".", ",");

function buildTee3DGroup(data, mats) {
  const grp = new THREE.Group();
  const r1 = data.D1 * 0.5;
  const runLen = Math.max(data.L, data.D1 * 1.6);
  const w1 = Math.max(2, data.D1 * 0.06);
  const w2 = Math.max(1.8, data.D2 * 0.06);

  const runGeo = createHollowCylinder(runLen, data.D1, w1, 40, { bevelStart: true, bevelEnd: true });
  const runMesh = new THREE.Mesh(runGeo, [mats.main, mats.rim, mats.bore, mats.bevel]);
  runMesh.rotation.z = Math.PI / 2;
  grp.add(runMesh);

  const branchLen = Math.max(data.C, r1 + 14);
  const brGeo = createHollowCylinder(branchLen, data.D2, w2, 40, { bevelStart: false, bevelEnd: true });
  const brMesh = new THREE.Mesh(brGeo, [mats.branch, mats.rim, mats.bore, mats.bevel]);
  brMesh.position.y = branchLen * 0.5;
  grp.add(brMesh);

  return grp;
}

function buildReducer3DGroup(data, isEcc, mats) {
  const grp = new THREE.Group();
  const r1 = data.D1 * 0.5;
  const r2 = data.D2 * 0.5;
  const H = Math.max(data.redH, 24);
  const skirt = Math.max(4, H * 0.14);
  const coneH = Math.max(8, H - 2 * skirt);
  const segV = 48;
  const rings = [
    { y: -H * 0.5, r: r1, z: 0 },
    { y: -H * 0.5 + skirt, r: r1, z: 0 },
    { y: H * 0.5 - skirt, r: r2, z: isEcc ? (r1 - r2) : 0 },
    { y: H * 0.5, r: r2, z: isEcc ? (r1 - r2) : 0 }
  ];

  // Outer conical loft with eccentric offset along +Z
  const pos = [];
  const uvs = [];
  const idx = [];
  for (let i = 0; i < rings.length; i++) {
    const { y, r, z } = rings[i];
    const vCoord = (y + H * 0.5) / H;
    for (let j = 0; j <= segV; j++) {
      const a = (j / segV) * Math.PI * 2;
      pos.push(Math.cos(a) * r, y, z + Math.sin(a) * r);
      uvs.push(j / segV, vCoord);
    }
  }
  const stride = segV + 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = (i + 1) * stride + j;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  grp.add(new THREE.Mesh(geo, mats.main));

  // Bevel end caps
  const t1 = Math.max(2, r1 * 0.1);
  const t2 = Math.max(2, r2 * 0.1);
  const botRing = new THREE.Mesh(new THREE.RingGeometry(r1 - t1, r1, segV), mats.bevel);
  botRing.rotation.x = Math.PI / 2;
  botRing.position.y = -H * 0.5;
  grp.add(botRing);

  const botBore = new THREE.Mesh(new THREE.CircleGeometry(r1 - t1, segV), mats.bore);
  botBore.rotation.x = Math.PI / 2;
  botBore.position.y = -H * 0.5 + 0.1;
  grp.add(botBore);

  const topRing = new THREE.Mesh(new THREE.RingGeometry(r2 - t2, r2, segV), mats.bevel);
  topRing.rotation.x = -Math.PI / 2;
  topRing.position.set(0, H * 0.5, isEcc ? (r1 - r2) : 0);
  grp.add(topRing);

  const topBore = new THREE.Mesh(new THREE.CircleGeometry(r2 - t2, segV), mats.bore);
  topBore.rotation.x = -Math.PI / 2;
  topBore.position.set(0, H * 0.5 - 0.1, isEcc ? (r1 - r2) : 0);
  grp.add(topBore);

  // Rotate horizontal for clean inspection
  grp.rotation.z = -Math.PI / 2;
  return grp;
}

function buildTR2DSVG(data, isTee, isEcc) {
  const c = data.mat.color;
  if (isTee) {
    const r1 = 30;
    const r2 = Math.max(14, r1 * (data.D2 / data.D1));
    return `
      <svg class="ref-svg-stage" viewBox="0 0 320 190">
        <rect x="65" y="${120 - r1}" width="190" height="${r1 * 2}" rx="2" fill="${c}" fill-opacity="0.24" stroke="${c}" stroke-width="2"/>
        <rect x="${160 - r2}" y="46" width="${r2 * 2}" height="${74 - r1 + 4}" fill="#1a7ae8" fill-opacity="0.32" stroke="#38bdf8" stroke-width="2"/>
        <line x1="65" y1="120" x2="255" y2="120" stroke="#94a3b8" stroke-dasharray="5 3" stroke-width="1"/>
        <line x1="160" y1="38" x2="160" y2="128" stroke="#94a3b8" stroke-dasharray="5 3" stroke-width="1"/>
        <text x="160" y="172" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12" font-weight="900">L = 2A = ${fmt(data.L, 0)} мм (A=${fmt(data.A, 0)})</text>
        <text x="274" y="88" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">C=${fmt(data.C, 0)}</text>
        <text x="160" y="30" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">D₂ = Ø${fmt(data.D2, 1)}</text>
        <text x="36" y="124" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="800">Ø${fmt(data.D1, 0)}</text>
      </svg>
    `;
  }
  const r1 = 44;
  const r2 = Math.max(16, r1 * (data.D2 / data.D1));
  const yTop2 = isEcc ? 102 + r1 - 2 * r2 : 102 - r2;
  const yBot2 = isEcc ? 102 + r1 : 102 + r2;
  return `
    <svg class="ref-svg-stage" viewBox="0 0 320 190">
      <polygon points="82,${102 - r1} 102,${102 - r1} 218,${yTop2.toFixed(1)} 238,${yTop2.toFixed(1)} 238,${yBot2.toFixed(1)} 218,${yBot2.toFixed(1)} 102,${102 + r1} 82,${102 + r1}" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="2"/>
      <text x="160" y="30" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">H = ${fmt(data.redH, 0)} мм · ∠${fmt(data.coneDeg, 1)}°</text>
      <text x="46" y="106" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">Ø${fmt(data.D1, 1)}</text>
      <text x="276" y="106" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">Ø${fmt(data.D2, 1)}</text>
      ${isEcc ? `<text x="160" y="172" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Ексцентриситет e = ${fmt(data.ecc, 1)} мм</text>` : `<text x="160" y="172" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700">Концентричний (ΔD = ${fmt(data.deltaD, 1)} мм)</text>`}
    </svg>
  `;
}

export const refTeesReducersModule = {
  id: "ref-tees-reducers",
  title: "Трійники · Переходи",

  mount(container, ctx) {
    const state = {
      cat: "tees", // tees | reducers
      teeType: "reducing", // equal | reducing
      redType: "concentric", // concentric | eccentric
      std: "EN",
      mat: "STEEL",
      mainId: "125",
      branchId: "100",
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
        const localMats = {
          main: makeTintedMat(data.mat.color),
          branch: mats.elbowTop,
          rim: mats.rim,
          bevel: mats.bevel,
          bore: mats.bore
        };
        return state.cat === "tees"
          ? buildTee3DGroup(data, localMats)
          : buildReducer3DGroup(data, state.redType === "eccentric", localMats);
      });
    }

    function render() {
      const data = resolveTeeReducer(state);
      const isTee = state.cat === "tees";
      const lockedStd = Boolean(data.mat.stdLocked);
      const showSecond = !data.unsupported && (!isTee || state.teeType === "reducing") && data.secondList.length > 0;

      container.innerHTML = `
        <div class="tool-screen">
          <div class="top-bar">
            <button class="back-btn" data-back aria-label="Назад">‹</button>
            <div class="top-title">Трійники · Переходи</div>
            <div class="top-actions">
              <button class="round-btn" data-calc aria-label="Калькулятор">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/></svg>
              </button>
              <button class="round-btn" data-help aria-label="Довідка">?</button>
            </div>
          </div>

          <div class="ref-screen">
            <div class="ref-tabs">
              <button class="ref-tab ${isTee ? "active" : ""}" data-cat="tees">Трійники</button>
              <button class="ref-tab ${!isTee ? "active" : ""}" data-cat="reducers">Переходи</button>
            </div>

            <div class="ref-pills-row">
              ${TR_MATS.map(m => `<button class="ref-pill ${m.id === state.mat ? "active" : ""}" data-mat="${m.id}"><span class="dot" style="background:${m.color}"></span>${m.name}</button>`).join("")}
            </div>

            <div class="ref-controls-grid cols-3">
              ${
                !lockedStd
                  ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Стандарт</span>
                      <select class="ref-select" data-sel="std">
                        <option value="EN" ${state.std === "EN" ? "selected" : ""}>EN 10253</option>
                        <option value="ASME" ${state.std === "ASME" ? "selected" : ""}>ASME B16.9</option>
                        <option value="GOST" ${state.std === "GOST" ? "selected" : ""}>ГОСТ</option>
                      </select>
                    </label>`
                  : `<div class="ref-sel-box"><span class="ref-sel-lbl">Стандарт</span><div class="ref-select" style="display:flex;align-items:center;font-size:10.5px">${data.stdLabel}</div></div>`
              }
              <label class="ref-sel-box"><span class="ref-sel-lbl">Тип</span>
                ${
                  isTee
                    ? `<select class="ref-select" data-sel="teeType">
                        <option value="equal" ${state.teeType === "equal" ? "selected" : ""}>Рівнопрох.</option>
                        <option value="reducing" ${state.teeType === "reducing" ? "selected" : ""}>Перехідний</option>
                       </select>`
                    : `<select class="ref-select" data-sel="redType">
                        <option value="concentric" ${state.redType === "concentric" ? "selected" : ""}>Концентрич.</option>
                        <option value="eccentric" ${state.redType === "eccentric" ? "selected" : ""}>Ексцентрич.</option>
                       </select>`
                }
              </label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">Магістраль D₁</span>
                <select class="ref-select" data-sel="mainId">
                  ${data.list.map(x => `<option value="${x.id}" ${x.id === data.main.id ? "selected" : ""}>${x.label} · Ø${fmt(x.od, 1)}</option>`).join("")}
                </select>
              </label>
            </div>

            <div class="ref-view-bar">
              ${
                showSecond
                  ? `<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:0">
                      <span class="ref-sel-lbl" style="white-space:nowrap">${isTee ? "Відвід D₂:" : "Вихід D₂:"}</span>
                      <select class="ref-select" style="height:28px" data-sel="branchId">
                        ${data.secondList.map(b => `<option value="${b.id}" ${data.second && b.id === data.second.id ? "selected" : ""}>${b.label} · Ø${fmt(b.od, 1)}</option>`).join("")}
                      </select>
                     </label>`
                  : `<span class="ref-std-badge">${data.stdLabel}</span>`
              }
              <div class="ref-seg-toggle">
                <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
              </div>
            </div>

            ${
              data.unsupportedMeta
                ? `<div class="ref-note ${data.unsupportedMeta.cls}"><div class="ref-note-t">${data.unsupportedMeta.ico} ${data.unsupportedMeta.title}</div><div class="ref-note-d">${data.unsupportedMeta.desc}</div></div>`
                : ""
            }

            <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-tr-vp"></div>` : buildTR2DSVG(data, isTee, state.redType === "eccentric")}</div>

            <div class="ref-kpi-grid cols-3">
              <div class="ref-kpi"><span class="ref-kpi-k">Магістраль D₁</span><span class="ref-kpi-v gold">Ø ${fmt(data.D1, 1)} мм</span></div>
              <div class="ref-kpi"><span class="ref-kpi-k">${isTee ? "Відвід D₂" : "Вихід D₂"}</span><span class="ref-kpi-v cyan">Ø ${fmt(data.D2, 1)} мм</span></div>
              ${
                isTee
                  ? `<div class="ref-kpi"><span class="ref-kpi-k">Довжина L (2A)</span><span class="ref-kpi-v">${fmt(data.L, 0)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Півдовж. A</span><span class="ref-kpi-v gold">${fmt(data.A, 0)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Вісь→Торець C</span><span class="ref-kpi-v cyan">${fmt(data.C, 0)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Повна висота</span><span class="ref-kpi-v">${fmt(data.teeH, 1)} мм</span></div>`
                  : `<div class="ref-kpi"><span class="ref-kpi-k">Довжина H</span><span class="ref-kpi-v gold">${fmt(data.redH, 0)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Ексцентр. e</span><span class="ref-kpi-v cyan">${fmt(data.ecc, 1)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Різниця ΔD</span><span class="ref-kpi-v">${fmt(data.deltaD, 1)} мм</span></div>
                     <div class="ref-kpi"><span class="ref-kpi-k">Кут конуса</span><span class="ref-kpi-v">${fmt(data.coneDeg, 1)}°</span></div>`
              }
            </div>
          </div>
        </div>
      `;

      container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
      container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
      container.querySelector("[data-help]").onclick = () =>
        ctx.helpModal.open("Трійники · Переходи", [
          { t: "Стандарти", d: "EN 10253-2/4, ASME B16.9, ГОСТ 17376 (трійники), ГОСТ 17378 (переходи), CuNiFer DIN 86088 / EEMUA 234." },
          { t: "Інженерна чесність", d: "Для міді EN 1057, гідравліки DIN 2353 та діаметрів поза лімітами ГОСТ (DN400/500) модуль чесно попереджає про відсутність серійних приварних фітингів." }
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

      const vpEl = container.querySelector("#ref-tr-vp");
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
