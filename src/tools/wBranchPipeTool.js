import * as THREE from "three";
import { createHollowCylinder } from "../cad/hollowPipeGeo.js";
import { collectCloudPoints } from "../cad/viewportHost.js";
import {
  clamp,
  ELBOW_DB,
  formatLength,
  getUnitLabel
} from "../data/pipeDatabase.js";
import { getGlobalState, subscribeGlobalState } from "../core/state.js";
import { solveBranchPipe, DIV_STEPS } from "../solvers/branchPipeSolver.js";

const D2R = Math.PI / 180;

function pickDefaultPipe(dn) {
  const row = ELBOW_DB.find(r => r.std === "EN" && r.mat === "carbon" && r.dn === dn) || ELBOW_DB[9];
  return {
    dnLabel: `DN${row.dn}`,
    od: row.od,
    r: row.r3d,
    wall: row.wall,
    std: row.std,
    radType: "3D"
  };
}

/**
 * Порожнистий похилий патрубок із V-фасками 37.5° зверху та по лінії сідла (15°..165°).
 * Групи матеріалів: 0 — зовнішня стінка, 1 — торці, 2 — внутрішній канал, 3 — фаски 37.5°.
 */
function createHollowSaddleBranchPipe(res, segV = 56) {
  const { R, r: rOut, sinB, cosB, H_vis, e, wallBranch, d } = res;
  const rIn = Math.max(1.0, rOut - wallBranch);
  const bevDepth = Math.min(wallBranch * 0.65, d * 0.05);
  const rLand = Math.max(rIn + 0.25, rOut - bevDepth);
  const slopeCos = Math.cos(37.5 * D2R);
  const slopeSin = Math.sin(37.5 * D2R);
  const axialBev = Math.max(bevDepth * 1.25, d * 0.044);
  const gap = Math.max(1.0, d * 0.012);
  const tTop = H_vis;
  const tBevTop = tTop - axialBev;

  const pt = (t, rad, phiG) => {
    const cp = Math.cos(phiG);
    const sp = Math.sin(phiG);
    return [-t * cosB - rad * cp * sinB, t * sinB - rad * cp * cosB, e + rad * sp];
  };
  const radDir = phiG => {
    const cp = Math.cos(phiG);
    const sp = Math.sin(phiG);
    return [-cp * sinB, -cp * cosB, sp];
  };
  const axisDir = [-cosB, sinB, 0];
  const tSad = (rad, phiG) => {
    const z = clamp(e + rad * Math.sin(phiG), -R, R);
    const radTerm = Math.sqrt(Math.max(0, R * R - z * z));
    return (rad * Math.cos(phiG) * cosB + radTerm) / sinB;
  };

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();
  const cols = segV + 1;

  const addRingBand = (r0, r1, t0Fn, t1Fn, nTilt, flip) => {
    const base = pos.length / 3;
    const start = idx.length;
    const sgn = flip ? -1 : 1;
    for (let ir = 0; ir < 2; ir++) {
      const rad = ir === 0 ? r0 : r1;
      for (let j = 0; j <= segV; j++) {
        const v = j / segV;
        const phiG = j === segV ? 0 : v * Math.PI * 2;
        const t = ir === 0 ? t0Fn(phiG) : t1Fn(phiG);
        const [px, py, pz] = pt(t, rad, phiG);
        const [rx, ry, rz] = radDir(phiG);
        let nx = rx;
        let ny = ry;
        let nz = rz;
        if (nTilt !== 0) {
          nx = rx * slopeCos + axisDir[0] * slopeSin * nTilt;
          ny = ry * slopeCos + axisDir[1] * slopeSin * nTilt;
          nz = rz * slopeCos + axisDir[2] * slopeSin * nTilt;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;
        }
        pos.push(px, py, pz);
        norm.push(nx * sgn, ny * sgn, nz * sgn);
        uvs.push(v, (tTop - t) / Math.max(1, d * 1.45));
      }
    }
    for (let j = 0; j < segV; j++) {
      const a = base + j;
      const b = base + cols + j;
      const c = a + 1;
      const dIdx = b + 1;
      if (!flip) idx.push(a, b, c, b, dIdx, c);
      else idx.push(a, c, b, b, c, dIdx);
    }
    return { start, count: idx.length - start };
  };

  // 0: Зовнішня сатинова стінка
  const g0 = addRingBand(
    rOut,
    rOut,
    () => tBevTop,
    phiG => Math.min(tBevTop - 0.5, tSad(rOut, phiG) + gap + axialBev),
    0,
    false
  );
  geo.addGroup(g0.start, g0.count, 0);

  // 1: Верхнє торцеве кільце
  const g1Start = idx.length;
  const capBase = pos.length / 3;
  for (let j = 0; j <= segV; j++) {
    const v = j / segV;
    const phiG = j === segV ? 0 : v * Math.PI * 2;
    const [ix, iy, iz] = pt(tTop, rIn, phiG);
    const [ox, oy, oz] = pt(tTop, rLand, phiG);
    pos.push(ix, iy, iz);
    norm.push(axisDir[0], axisDir[1], axisDir[2]);
    uvs.push(v, 0);
    pos.push(ox, oy, oz);
    norm.push(axisDir[0], axisDir[1], axisDir[2]);
    uvs.push(v, 1);
  }
  for (let j = 0; j < segV; j++) {
    const i0 = capBase + j * 2;
    idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
  }
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  // 2: Темний внутрішній канал
  const g2 = addRingBand(
    rIn,
    rIn,
    () => tTop,
    phiG => Math.min(tTop - 0.5, tSad(rIn, phiG) + gap),
    0,
    true
  );
  geo.addGroup(g2.start, g2.count, 2);

  // 3: Шліфовані 37.5° фаски зверху та на сідлі
  const g3Start = idx.length;
  addRingBand(rLand, rOut, () => tTop, () => tBevTop, 1, false);
  addRingBand(
    rOut,
    rLand,
    phiG => Math.min(tBevTop - 0.5, tSad(rOut, phiG) + gap + axialBev),
    phiG => Math.min(tBevTop - 0.2, tSad(rLand, phiG) + gap),
    -1,
    false
  );
  geo.addGroup(g3Start, idx.length - g3Start, 3);

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

function buildPatternPreviewSvg(res, patTab, unit) {
  const u = getUnitLabel(unit);
  const w = 320;
  const h = 152;
  const padL = 28;
  const padR = 14;
  const padT = 18;
  const padB = 22;
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  if (patTab === "hole") {
    const W = Math.max(1, res.holeLen);
    const H = Math.max(1, res.holeWidth);
    const sc = Math.min(pw / W, ph / H);
    const ox = padL + (pw - W * sc) * 0.5;
    const oy = padT + (ph - H * sc) * 0.5;
    const dStr = res.holeCurve
      .map((p, i) => `${i === 0 ? "M" : "L"}${(ox + p.x * sc).toFixed(1)},${(oy + (H - p.y) * sc).toFixed(1)}`)
      .join(" ");
    return `<svg viewBox="0 0 ${w} ${h}">
      <rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${(W * sc).toFixed(1)}" height="${(H * sc).toFixed(1)}" fill="none" stroke="#334863" stroke-dasharray="3,2"/>
      <line x1="${ox.toFixed(1)}" y1="${(oy + H * sc * 0.5).toFixed(1)}" x2="${(ox + W * sc).toFixed(1)}" y2="${(oy + H * sc * 0.5).toFixed(1)}" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="4,2"/>
      <path d="${dStr} Z" fill="rgba(244,188,20,0.16)" stroke="#f5b041" stroke-width="2"/>
      <text x="${w * 0.5}" y="${h - 6}" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="JetBrains Mono,monospace">Отвір: ${formatLength(res.holeLen, unit, 1)} × ${formatLength(res.holeWidth, unit, 1)} ${u}</text>
    </svg>`;
  }

  const W = Math.max(1, res.circ);
  const H = Math.max(1, res.Lmax);
  const toX = x => padL + (x / W) * pw;
  const toY = y => padT + ph - (y / H) * ph;

  const dStr = res.patternCurve
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`)
    .join(" ");
  const fillPath = `${dStr} L${toX(W).toFixed(1)},${toY(0).toFixed(1)} L${toX(0).toFixed(1)},${toY(0).toFixed(1)} Z`;

  const refY = toY(res.Lmin);
  const ticks = res.points
    .filter((_, idx) => idx % Math.max(1, Math.floor(res.n / 8)) === 0)
    .map(p => {
      const sx = toX(p.pMm);
      return `<line x1="${sx.toFixed(1)}" y1="${toY(p.totalMm).toFixed(1)}" x2="${sx.toFixed(1)}" y2="${toY(0).toFixed(1)}" stroke="#334863" stroke-dasharray="2,2"/>
        <text x="${sx.toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="JetBrains Mono,monospace">P${p.i}</text>`;
    })
    .join("");

  return `<svg viewBox="0 0 ${w} ${h}">
    <path d="${fillPath}" fill="rgba(26,122,232,0.22)"/>
    ${ticks}
    <line x1="${padL}" y1="${refY.toFixed(1)}" x2="${padL + pw}" y2="${refY.toFixed(1)}" stroke="#38bdf8" stroke-width="1" stroke-dasharray="4,2"/>
    <path d="${dStr}" fill="none" stroke="#f5b041" stroke-width="2.1"/>
    <line x1="${padL}" y1="${toY(0).toFixed(1)}" x2="${padL + pw}" y2="${toY(0).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="${padL + 2}" y="12" fill="#f5b041" font-size="9.5" font-weight="800" font-family="JetBrains Mono,monospace">π·d = ${formatLength(res.circ, unit, 1)} ${u} · h = ${formatLength(res.saddleDepth, unit, 1)} ${u}</text>
  </svg>`;
}

export const wBranchPipeModule = {
  id: "w-branch-pipe",
  title: "Врізка в пряму трубу",
  tag: "Врізки · Розгортка 1:1",
  description: "Патрубок під кутом 15–165° зі зміщенням осі e, 3D-вузол, розгортка патрубка й отвору 1:1.",

  mount(container, ctx) {
    const host = ctx.viewportHost;
    const state = {
      main: pickDefaultPipe(150),
      branch: pickDefaultPipe(100),
      tiltDeg: 90,
      offsetE: 0,
      H: 260,
      divisions: 16,
      tab: "3d", // 3d | pattern
      patTab: "branch" // branch | hole
    };

    let yaw = -0.52;
    let pitch = 0.28;
    let zoom = 1.0;
    let cloudPoints = [];

    container.innerHTML = `
      <div class="br-screen">
        <div class="top-bar">
          <button class="round-btn" data-back title="Назад">‹</button>
          <div class="top-title">Врізка в пряму трубу</div>
          <div class="top-actions">
            <button class="round-btn" data-calc title="Калькулятор">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/>
                <line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/>
                <line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/>
                <line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/>
              </svg>
            </button>
            <button class="round-btn" data-help title="Довідка" style="font-size:15px">?</button>
          </div>
        </div>

        <div class="br-ctrl-card">
          <div class="br-pipe-grid">
            <div class="fld">
              <div class="fld-lbl">Магістраль D</div>
              <button class="wstype-pipe-btn" data-pick="main" style="height:32px">
                <span class="pipe-select-txt" data-main-txt>DN150 · Ø168.3</span>
                <span class="pipe-select-chev">▾</span>
              </button>
            </div>
            <div class="fld">
              <div class="fld-lbl">Патрубок d</div>
              <button class="wstype-pipe-btn" data-pick="branch" style="height:32px">
                <span class="pipe-select-txt" data-branch-txt>DN100 · Ø114.3</span>
                <span class="pipe-select-chev">▾</span>
              </button>
            </div>
          </div>
          <div class="br-sliders">
            <label class="br-sl-row">
              <span>Кут β°</span>
              <input type="range" data-sl="tilt" min="15" max="165" step="1" value="90" />
              <span class="br-sl-val" data-val="tilt">90°</span>
            </label>
            <label class="br-sl-row">
              <span>Зміщ. e</span>
              <input type="range" data-sl="e" min="0" max="27" step="1" value="0" />
              <span class="br-sl-val" data-val="e">0 mm</span>
            </label>
            <label class="br-sl-row">
              <span>Висота H</span>
              <input type="range" data-sl="H" min="120" max="600" step="5" value="260" />
              <span class="br-sl-val" data-val="H">260 mm</span>
            </label>
          </div>
        </div>

        <div class="br-kpi-strip" data-kpi></div>

        <div class="br-tabs-row">
          <div class="mode-switch-pills" style="flex:1">
            <button class="mode-switch-pill active" data-tab="3d">3D-вузол</button>
            <button class="mode-switch-pill" data-tab="pattern">Розгортка</button>
          </div>
          <button class="btn-gloss primary" data-print-1to1 style="height:30px;padding:0 12px;font-size:11px">🖨 1:1</button>
        </div>

        <div class="vp-box" data-vp-box>
          <div class="vp-err" data-err></div>
          <div class="vp-hint">1 палець — обертання · 2 пальці — зум · 2× тап — центр</div>
        </div>

        <div class="br-pattern-box hidden" data-pat-box></div>
      </div>
    `;

    const vpBox = container.querySelector("[data-vp-box]");
    const patBox = container.querySelector("[data-pat-box]");
    const errEl = container.querySelector("[data-err]");
    const kpiEl = container.querySelector("[data-kpi]");
    const mainTxt = container.querySelector("[data-main-txt]");
    const branchTxt = container.querySelector("[data-branch-txt]");
    const slTilt = container.querySelector('[data-sl="tilt"]');
    const slE = container.querySelector('[data-sl="e"]');
    const slH = container.querySelector('[data-sl="H"]');
    const valTilt = container.querySelector('[data-val="tilt"]');
    const valE = container.querySelector('[data-val="e"]');
    const valH = container.querySelector('[data-val="H"]');

    function compute() {
      return solveBranchPipe({
        mainOD: state.main.od,
        branchOD: state.branch.od,
        tiltDeg: state.tiltDeg,
        offsetE: state.offsetE,
        H: state.H,
        divisions: state.divisions
      });
    }

    function rebuild3D(res) {
      if (!host.ok || !res.valid) return;
      host.clearGeometry();

      const mainLen = Math.max(res.D * 3.0, res.holeLen + res.D * 1.6);
      const geoMain = createHollowCylinder(mainLen, res.D, res.wallMain, 44, {
        bevelStart: true,
        bevelEnd: true
      });
      const meshMain = new THREE.Mesh(geoMain, [
        host.mats.elbowBot,
        host.mats.rim,
        host.mats.bore,
        host.mats.bevel
      ]);
      meshMain.rotation.z = Math.PI * 0.5;
      host.group.add(meshMain);

      const geoBr = createHollowSaddleBranchPipe(res, 56);
      const meshBr = new THREE.Mesh(geoBr, [
        host.mats.elbowTop,
        host.mats.rim,
        host.mats.bore,
        host.mats.bevel
      ]);
      host.group.add(meshBr);

      host.setBumpScaleForSpan(Math.max(mainLen, res.H_vis + res.D));
      cloudPoints = collectCloudPoints(host.group, [], 6);
    }

    function render3D() {
      if (!host.ok || !cloudPoints.length || state.tab !== "3d") return;
      const w = Math.max(120, vpBox.clientWidth);
      const h = Math.max(120, vpBox.clientHeight);
      host.renderOrtho(w, h, cloudPoints, { yaw, pitch, zoom, pad: 1.06 });
    }

    function renderPattern(res) {
      const unit = getGlobalState().unit;
      const u = getUnitLabel(unit);
      if (!res.valid) {
        patBox.innerHTML = `<div style="color:#fca5a5;font-size:12px">${res.err}</div>`;
        return;
      }

      const rowsHtml =
        state.patTab === "hole"
          ? `<table class="br-table">
              <thead><tr><th>Точка</th><th>Крок k</th><th>Ліво L</th><th>Право R</th></tr></thead>
              <tbody>
                ${res.holeRows
                  .map(
                    r => `<tr>
                    <td>P${r.i}</td>
                    <td>${r.kMm === null ? "—" : formatLength(r.kMm, unit, 1)}</td>
                    <td>${formatLength(r.leftMm, unit, 1)}</td>
                    <td>${formatLength(r.rightMm, unit, 1)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>`
          : `<table class="br-table">
              <thead><tr><th>Тчк</th><th>Дуга p</th><th>Сідло h</th><th>Всього L+h</th></tr></thead>
              <tbody>
                ${res.points
                  .map(
                    p => `<tr>
                    <td>P${p.i}</td>
                    <td>${formatLength(p.pMm, unit, 1)}</td>
                    <td>${formatLength(p.hMm, unit, 1)}</td>
                    <td style="color:#f5b041;font-weight:800">${formatLength(p.totalMm, unit, 1)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>`;

      patBox.innerHTML = `
        <div class="br-div-bar">
          <div class="mode-switch-pills">
            <button class="mode-switch-pill ${state.patTab === "branch" ? "active" : ""}" data-ptab="branch">Патрубок</button>
            <button class="mode-switch-pill ${state.patTab === "hole" ? "active" : ""}" data-ptab="hole">Отвір</button>
          </div>
          <div class="br-div-pills">
            ${DIV_STEPS.map(
              d => `<button class="br-div-btn ${state.divisions === d ? "active" : ""}" data-div="${d}">${d}</button>`
            ).join("")}
          </div>
        </div>
        <div class="br-pat-svg-wrap">${buildPatternPreviewSvg(res, state.patTab, unit)}</div>
        ${rowsHtml}
        <div style="font-size:10px;color:var(--text-muted);text-align:center">Розміри у ${u} · Крок l = ${formatLength(res.stepL, unit, 2)} ${u}</div>
      `;

      patBox.querySelectorAll("[data-ptab]").forEach(b => {
        b.onclick = () => {
          state.patTab = b.dataset.ptab;
          renderPattern(compute());
        };
      });
      patBox.querySelectorAll("[data-div]").forEach(b => {
        b.onclick = () => {
          state.divisions = Number(b.dataset.div);
          updateAll(false);
        };
      });
    }

    function updateAll(rebuildGeo = true) {
      const unit = getGlobalState().unit;
      const u = getUnitLabel(unit);

      mainTxt.textContent = `${state.main.dnLabel} · Ø${formatLength(state.main.od, unit, 1)}`;
      branchTxt.textContent = `${state.branch.dnLabel} · Ø${formatLength(state.branch.od, unit, 1)}`;

      const res = compute();
      if (res.valid) {
        slE.max = String(res.eMaxSlider);
        state.offsetE = clamp(state.offsetE, 0, res.eMaxSlider);
        slE.value = String(state.offsetE);

        slH.min = String(res.hMin);
        slH.max = String(res.hMax);
        state.H = res.H;
        slH.value = String(state.H);

        valTilt.textContent = `${res.tiltDeg.toFixed(0)}°`;
        valE.textContent = `${formatLength(res.e, unit, 0)} ${u}`;
        valH.textContent = `${formatLength(res.H, unit, 0)} ${u}`;

        kpiEl.innerHTML = `
          <div class="br-kpi"><span class="br-kpi-k">L min / max</span><span class="br-kpi-v">${formatLength(res.Lmin, unit, 1)} / ${formatLength(res.Lmax, unit, 1)}</span></div>
          <div class="br-kpi"><span class="br-kpi-k">Сідло h</span><span class="br-kpi-v">${formatLength(res.saddleDepth, unit, 1)} ${u}</span></div>
          <div class="br-kpi"><span class="br-kpi-k">Отвір L×W</span><span class="br-kpi-v">${formatLength(res.holeLen, unit, 0)}×${formatLength(res.holeWidth, unit, 0)}</span></div>
        `;
        errEl.classList.remove("show");
        if (rebuildGeo) rebuild3D(res);
      } else {
        errEl.textContent = "⚠ " + res.err;
        errEl.classList.add("show");
      }

      vpBox.classList.toggle("hidden", state.tab !== "3d");
      patBox.classList.toggle("hidden", state.tab !== "pattern");
      container.querySelectorAll("[data-tab]").forEach(b => {
        b.classList.toggle("active", b.dataset.tab === state.tab);
      });

      if (state.tab === "3d") render3D();
      else renderPattern(res);
    }

    function openPrint() {
      const res = compute();
      if (!res.valid) return;
      const W = res.circ;
      const H = res.Lmax;
      const top = res.patternCurve.map(pt => [pt.x, H - pt.y]);
      const branchPat = {
        title: `ВРІЗКА Ø${res.d.toFixed(1)} У ТРУБУ Ø${res.D.toFixed(1)} · β=${res.tiltDeg.toFixed(0)}° · e=${res.e.toFixed(0)}`,
        pdfTitle: `PIPE BRANCH d=${res.d.toFixed(1)}mm IN D=${res.D.toFixed(1)}mm B=${res.tiltDeg.toFixed(0)}deg e=${res.e.toFixed(0)}`,
        subtitle: `π·d=${res.circ.toFixed(2)} mm · l=${res.stepL.toFixed(2)} mm (n=${res.n}) · L=${res.Lmin.toFixed(1)}..${res.Lmax.toFixed(1)} mm`,
        pdfSubtitle: `WRAP=${res.circ.toFixed(2)}mm STEP=${res.stepL.toFixed(2)}mm (n=${res.n}) L=${res.Lmin.toFixed(1)}..${res.Lmax.toFixed(1)}mm`,
        W,
        H,
        cuts: [
          top,
          [[0, H], [W, H]],
          [[0, H - res.patternCurve[0].y], [0, H]],
          [[W, H - res.patternCurve[res.patternCurve.length - 1].y], [W, H]]
        ],
        refLines: [[0, H - res.Lmin, W, H - res.Lmin]],
        stations: res.points.map(p => ({
          label: `P${p.i}`,
          x: p.pMm,
          yTop: H - p.totalMm,
          yBot: H,
          labelY: H - res.Lmin
        }))
      };

      const holePoly = res.holeCurve.map(p => [p.x, res.holeWidth - p.y]);
      const holePat = {
        title: `ОТВІР У МАГІСТРАЛІ Ø${res.D.toFixed(1)} ПІД Ø${res.d.toFixed(1)}`,
        pdfTitle: `MAIN PIPE HOLE D=${res.D.toFixed(1)}mm FOR d=${res.d.toFixed(1)}mm`,
        subtitle: `Габарит отвору: ${res.holeLen.toFixed(2)} × ${res.holeWidth.toFixed(2)} mm`,
        pdfSubtitle: `HOLE SIZE: ${res.holeLen.toFixed(2)} x ${res.holeWidth.toFixed(2)} mm`,
        W: Math.max(10, res.holeLen),
        H: Math.max(10, res.holeWidth),
        cuts: [holePoly],
        refLines: [[0, res.holeWidth * 0.5, res.holeLen, res.holeWidth * 0.5]]
      };

      ctx.print1to1Modal.open({
        patterns: state.patTab === "hole" ? [holePat, branchPat] : [branchPat, holePat],
        filename: `branch_pipe_d${Math.round(res.d)}_in_D${Math.round(res.D)}.pdf`
      });
    }

    container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
    container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
    container.querySelector("[data-print-1to1]").onclick = openPrint;
    container.querySelector("[data-help]").onclick = () => {
      ctx.helpModal.open({
        title: "Довідка — Врізка в пряму трубу",
        bodyHtml: `
          <div>Розрахунок лінії перетину (сідла) патрубка <b>Ød</b> із прямою трубою <b>ØD</b> під кутом <b>15°–165°</b> та зі зміщенням осі <b>e</b>.</div>
          <div><div class="help-sec-hdr">ФОРМУЛА</div>
            <span class="help-formula">t(φ) = (r·cos(φ)·cos(β) + √(R² − (e + r·sin(φ))²)) / sin(β)</span>
          </div>
          <div>Кнопка <b>🖨 1:1</b> формує точний векторний PDF 1.4 для друку в масштабі 100% із калібрувальною лінійкою <b>100.0 мм</b> для патрубка й отвору.</div>
        `
      });
    };

    container.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => {
        state.tab = b.dataset.tab;
        updateAll(false);
      };
    });

    container.querySelectorAll("[data-pick]").forEach(btn => {
      btn.onclick = () => {
        const which = btn.dataset.pick;
        ctx.pipeDbModal.open({
          currentSelection: state[which],
          onSelect: sel => {
            state[which] = sel;
            if (state.branch.od > state.main.od) {
              if (which === "main") {
                const fit = ELBOW_DB.filter(r => r.std === "EN" && r.mat === "carbon" && r.od <= state.main.od);
                const pick = fit[fit.length - 1] || ELBOW_DB[0];
                state.branch = { dnLabel: `DN${pick.dn}`, od: pick.od, r: pick.r3d, wall: pick.wall, std: pick.std, radType: "3D" };
              }
            }
            updateAll(true);
          }
        });
      };
    });

    slTilt.oninput = () => {
      state.tiltDeg = Number(slTilt.value);
      updateAll(true);
    };
    slE.oninput = () => {
      state.offsetE = Number(slE.value);
      updateAll(true);
    };
    slH.oninput = () => {
      state.H = Number(slH.value);
      updateAll(true);
    };

    // Жести 3D
    let drag = null;
    let pinch = 0;
    let lastTap = 0;
    const onDown = e => {
      if (e.touches && e.touches.length === 2) {
        pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        drag = null;
      } else {
        const pt = e.touches ? e.touches[0] : e;
        const now = Date.now();
        if (now - lastTap < 280) {
          yaw = -0.52;
          pitch = 0.28;
          zoom = 1.0;
          render3D();
          lastTap = 0;
          return;
        }
        lastTap = now;
        drag = { x: pt.clientX, y: pt.clientY, yaw, pitch };
      }
    };
    const onMove = e => {
      if (e.touches && e.touches.length === 2 && pinch > 0) {
        e.preventDefault();
        const nd = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        zoom = clamp(zoom * (nd / pinch), 0.55, 2.8);
        pinch = nd;
        render3D();
        return;
      }
      if (!drag) return;
      if (e.cancelable) e.preventDefault();
      const pt = e.touches ? e.touches[0] : e;
      yaw = drag.yaw - (pt.clientX - drag.x) * 0.008;
      pitch = clamp(drag.pitch + (pt.clientY - drag.y) * 0.008, -1.35, 1.35);
      render3D();
    };
    const onUp = () => {
      drag = null;
      pinch = 0;
    };
    const onWheel = e => {
      e.preventDefault();
      zoom = clamp(zoom * (e.deltaY > 0 ? 0.92 : 1.08), 0.55, 2.8);
      render3D();
    };
    const onResize = () => render3D();

    host.attach(vpBox, { satinRepeat: [1.6, 1.55], onRestored: () => render3D() });
    host.canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    host.canvas.addEventListener("touchstart", onDown, { passive: true });
    host.canvas.addEventListener("touchmove", onMove, { passive: false });
    host.canvas.addEventListener("touchend", onUp);
    host.canvas.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    const unsubGlobal = subscribeGlobalState(() => updateAll(false));
    updateAll(true);
    const rafId = requestAnimationFrame(() => render3D());

    return {
      unmount() {
        cancelAnimationFrame(rafId);
        unsubGlobal();
        host.canvas.removeEventListener("mousedown", onDown);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        host.canvas.removeEventListener("touchstart", onDown);
        host.canvas.removeEventListener("touchmove", onMove);
        host.canvas.removeEventListener("touchend", onUp);
        host.canvas.removeEventListener("wheel", onWheel);
        window.removeEventListener("resize", onResize);
        host.detach();
      }
    };
  }
};
