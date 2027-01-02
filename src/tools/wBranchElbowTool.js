import * as THREE from "three";
import { createHollowElbow } from "../cad/hollowPipeGeo.js";
import { collectCloudPoints } from "../cad/viewportHost.js";
import {
  clamp,
  ELBOW_DB,
  formatLength,
  getUnitLabel
} from "../data/pipeDatabase.js";
import { getGlobalState, subscribeGlobalState } from "../core/state.js";
import { solveBranchElbow, DIV_STEPS } from "../solvers/branchElbowSolver.js";

function pickDefaultPipe(dn) {
  const row = ELBOW_DB.find(r => r.std === "EN" && r.mat === "carbon" && r.dn === dn) || ELBOW_DB[11];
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
 * Порожнистий вертикальний патрубок, підрізаний сідлом під тор відводу 90°,
 * із шліфованими V-фасками 37.5° зверху та по лінії сідла.
 */
function createHollowElbowSaddleBranch(res, vSegs = 64) {
  const { D, d, RCalc: R, H, wallBranch: wall } = res;
  const rMain = D * 0.5;
  const rOut = d * 0.5;
  const rIn = Math.max(1.0, rOut - wall);
  const yTop = R + H;
  const bevDepth = Math.min(wall * 0.65, d * 0.048);
  const rLand = Math.max(rIn + 0.25, rOut - bevDepth);
  const axialBev = Math.max(bevDepth * 1.25, d * 0.04);
  const yBev = Math.max(R + 5, yTop - axialBev);

  const saddleY = (rad, phi) => {
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    const gSq = Math.max(0, rMain * rMain - Math.pow(rad * sinP, 2));
    const g = Math.sqrt(gSq);
    const w = R - rad * cosP;
    const tSq = Math.max(0, Math.pow(R + g, 2) - w * w);
    return Math.min(yBev - 2, Math.sqrt(tSq));
  };

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();
  const cols = vSegs + 1;

  const addTube = (rad0, rad1, y0Fn, y1Fn, flip) => {
    const base = pos.length / 3;
    const start = idx.length;
    for (let ir = 0; ir < 2; ir++) {
      const rad = ir === 0 ? rad0 : rad1;
      for (let iv = 0; iv <= vSegs; iv++) {
        const tv = iv / vSegs;
        const phi = iv === vSegs ? 0 : tv * Math.PI * 2;
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const y = ir === 0 ? y0Fn(phi) : y1Fn(phi);
        const x = R - rad * cp;
        const z = rad * sp;
        const nx = -cp * (flip ? -1 : 1);
        const nz = sp * (flip ? -1 : 1);
        pos.push(x, y, z);
        norm.push(nx, 0, nz);
        uvs.push(tv, (y - R) / Math.max(40, d * 1.45));
      }
    }
    for (let iv = 0; iv < vSegs; iv++) {
      const a = base + iv;
      const b = base + cols + iv;
      const c = a + 1;
      const dIdx = b + 1;
      if (!flip) idx.push(a, c, b, c, dIdx, b);
      else idx.push(a, b, c, b, dIdx, c);
    }
    return { start, count: idx.length - start };
  };

  // 0: Зовнішня стінка патрубка
  const g0 = addTube(rOut, rOut, phi => saddleY(rOut, phi) + axialBev * 0.7, () => yBev, false);
  geo.addGroup(g0.start, g0.count, 0);

  // 1: Верхній торець
  const g1Start = idx.length;
  const capBase = pos.length / 3;
  for (let iv = 0; iv <= vSegs; iv++) {
    const tv = iv / vSegs;
    const phi = iv === vSegs ? 0 : tv * Math.PI * 2;
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    pos.push(R - rIn * cp, yTop, rIn * sp);
    norm.push(0, 1, 0);
    uvs.push(tv, 0);
    pos.push(R - rLand * cp, yTop, rLand * sp);
    norm.push(0, 1, 0);
    uvs.push(tv, 1);
  }
  for (let iv = 0; iv < vSegs; iv++) {
    const i0 = capBase + iv * 2;
    idx.push(i0, i0 + 3, i0 + 1, i0, i0 + 2, i0 + 3);
  }
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  // 2: Темний внутрішній канал
  const g2 = addTube(rIn, rIn, phi => saddleY(rIn, phi), () => yTop, true);
  geo.addGroup(g2.start, g2.count, 2);

  // 3: Шліфовані V-фаски 37.5° зверху та по лінії сідла
  const g3Start = idx.length;
  addTube(rOut, rLand, () => yBev, () => yTop, false);
  addTube(rLand, rOut, phi => saddleY(rLand, phi), phi => saddleY(rOut, phi) + axialBev * 0.7, false);
  geo.addGroup(g3Start, idx.length - g3Start, 3);

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

function buildElbowBranchPatternSvg(res, unit) {
  const u = getUnitLabel(unit);
  const w = 320;
  const h = 152;
  const padL = 26;
  const padR = 14;
  const padT = 18;
  const padB = 22;
  const pw = w - padL - padR;
  const ph = h - padT - padB;
  const W = Math.max(1, res.circ);
  const H = Math.max(1, res.LMax);

  const toX = x => padL + (x / W) * pw;
  const toY = y => padT + ph - (y / H) * ph;

  const dStr = res.patternCurve
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`)
    .join(" ");
  const fillPath = `${dStr} L${toX(W).toFixed(1)},${toY(0).toFixed(1)} L${toX(0).toFixed(1)},${toY(0).toFixed(1)} Z`;
  const refY = toY(res.L);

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
    <text x="${padL + 2}" y="12" fill="#f5b041" font-size="9.5" font-weight="800" font-family="JetBrains Mono,monospace">π·d = ${formatLength(res.circ, unit, 1)} ${u} · L = ${formatLength(res.L, unit, 1)}..${formatLength(res.LMax, unit, 1)} ${u}</text>
  </svg>`;
}

export const wBranchElbowModule = {
  id: "w-branch-elbow",
  title: "Врізка у відвід",
  tag: "Врізки · Розгортка 1:1",
  description: "Вертикальний патрубок у спинку відводу 90°, V-фаски 37.5° та друк шаблону 1:1 A4.",

  mount(container, ctx) {
    const host = ctx.viewportHost;
    const state = {
      main: pickDefaultPipe(150),
      branch: pickDefaultPipe(80),
      H: 260,
      divisions: 16,
      tab: "3d"
    };

    let yaw = -0.46;
    let pitch = 0.22;
    let zoom = 1.0;
    let cloudPoints = [];

    container.innerHTML = `
      <div class="br-screen">
        <div class="top-bar">
          <button class="round-btn" data-back title="Назад">‹</button>
          <div class="top-title">Врізка у відвід 90°</div>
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
              <div class="fld-lbl">Відвід 90° (D, R)</div>
              <button class="wstype-pipe-btn" data-pick="main" style="height:32px">
                <span class="pipe-select-txt" data-main-txt>DN150 · R229</span>
                <span class="pipe-select-chev">▾</span>
              </button>
            </div>
            <div class="fld">
              <div class="fld-lbl">Патрубок d</div>
              <button class="wstype-pipe-btn" data-pick="branch" style="height:32px">
                <span class="pipe-select-txt" data-branch-txt>DN80 · Ø88.9</span>
                <span class="pipe-select-chev">▾</span>
              </button>
            </div>
          </div>
          <div class="br-sliders">
            <label class="br-sl-row">
              <span>Висота H</span>
              <input type="range" data-sl="H" min="80" max="600" step="5" value="260" />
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
    const slH = container.querySelector('[data-sl="H"]');
    const valH = container.querySelector('[data-val="H"]');

    function compute() {
      return solveBranchElbow({
        mainOD: state.main.od,
        bendR: state.main.r,
        branchOD: state.branch.od,
        H: state.H,
        divisions: state.divisions,
        wallMain: state.main.wall,
        wallBranch: state.branch.wall
      });
    }

    function rebuild3D(res) {
      if (!host.ok || !res.valid) return;
      host.clearGeometry();

      // Жовтий відвід 90° у площині XY: центр (0,0,0), дуга u ∈ [0, π/2]
      const geoElbow = createHollowElbow(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, 0, 1),
        res.RCalc,
        res.D,
        res.wallMain,
        0,
        Math.PI * 0.5,
        38,
        40,
        { bevelStart: true, bevelEnd: true }
      );
      host.group.add(
        new THREE.Mesh(geoElbow, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel])
      );

      // Синій патрубок із V-фасками 37.5° зверху та по лінії сідла
      const geoBr = createHollowElbowSaddleBranch(res, 64);
      host.group.add(
        new THREE.Mesh(geoBr, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel])
      );

      host.setBumpScaleForSpan(res.RCalc + res.H + res.D);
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

      patBox.innerHTML = `
        <div class="br-div-bar">
          <span style="font-size:11px;font-weight:800;color:var(--text-muted)">Поділок кола (n):</span>
          <div class="br-div-pills">
            ${DIV_STEPS.map(
              d => `<button class="br-div-btn ${state.divisions === d ? "active" : ""}" data-div="${d}">${d}</button>`
            ).join("")}
          </div>
        </div>
        <div class="br-pat-svg-wrap">${buildElbowBranchPatternSvg(res, unit)}</div>
        <table class="br-table">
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
        </table>
        <div style="font-size:10px;color:var(--text-muted);text-align:center">Мін. кут відводу ≥ ${res.minAngleDeg}° · Крок l = ${formatLength(res.stepL, unit, 2)} ${u}</div>
      `;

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

      mainTxt.textContent = `${state.main.dnLabel} · R${formatLength(state.main.r, unit, 0)}`;
      branchTxt.textContent = `${state.branch.dnLabel} · Ø${formatLength(state.branch.od, unit, 1)}`;

      const res = compute();
      if (res.valid) {
        slH.min = String(res.hMin);
        slH.max = String(res.hMax);
        state.H = res.H;
        slH.value = String(state.H);
        valH.textContent = `${formatLength(res.H, unit, 0)} ${u}`;

        kpiEl.innerHTML = `
          <div class="br-kpi"><span class="br-kpi-k">L мін / макс</span><span class="br-kpi-v">${formatLength(res.L, unit, 1)} / ${formatLength(res.LMax, unit, 1)}</span></div>
          <div class="br-kpi"><span class="br-kpi-k">Сідло h max</span><span class="br-kpi-v">${formatLength(res.hMaxVal, unit, 1)} ${u}</span></div>
          <div class="br-kpi"><span class="br-kpi-k">Дотик t₀</span><span class="br-kpi-v">${formatLength(res.t0, unit, 1)} ${u}</span></div>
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
      const H = res.LMax;
      const top = res.patternCurve.map(pt => [pt.x, H - pt.y]);
      const pat = {
        title: `ВРІЗКА Ø${res.d.toFixed(1)} У ВІДВІД Ø${res.D.toFixed(1)} · R${res.R.toFixed(0)} · H${res.H.toFixed(0)}`,
        pdfTitle: `ELBOW BRANCH d=${res.d.toFixed(1)}mm IN D=${res.D.toFixed(1)}mm R=${res.R.toFixed(0)} H=${res.H.toFixed(0)}`,
        subtitle: `π·d=${res.circ.toFixed(2)} mm · l=${res.stepL.toFixed(2)} mm (n=${res.n}) · L=${res.L.toFixed(2)}..${res.LMax.toFixed(2)} mm`,
        pdfSubtitle: `WRAP=${res.circ.toFixed(2)}mm STEP=${res.stepL.toFixed(2)}mm (n=${res.n}) L=${res.L.toFixed(2)}..${res.LMax.toFixed(2)}mm`,
        W,
        H,
        cuts: [
          top,
          [[0, H], [W, H]],
          [[0, H - res.patternCurve[0].y], [0, H]],
          [[W, H - res.patternCurve[res.patternCurve.length - 1].y], [W, H]]
        ],
        refLines: [[0, H - res.L, W, H - res.L]],
        stations: res.points.map(p => ({
          label: `P${p.i}`,
          x: p.pMm,
          yTop: H - p.totalMm,
          yBot: H,
          labelY: H - res.L
        }))
      };
      ctx.print1to1Modal.open({
        patterns: [pat],
        filename: `elbow_branch_d${Math.round(res.d)}_in_D${Math.round(res.D)}.pdf`
      });
    }

    container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
    container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
    container.querySelector("[data-print-1to1]").onclick = openPrint;
    container.querySelector("[data-help]").onclick = () => {
      ctx.helpModal.open({
        title: "Довідка — Врізка у відвід 90°",
        bodyHtml: `
          <div>Точний розрахунок сідла вертикального патрубка <b>Ød</b> у спинку відводу 90° (<b>ØD</b>, радіус <b>R</b>).</div>
          <div><div class="help-sec-hdr">ФОРМУЛА</div>
            <span class="help-formula">g = √((D/2)² − (d/2 · sin φ)²)</span>
            <span class="help-formula">t(φ) = √((R + g)² − (R − d/2 · cos φ)²)</span>
          </div>
          <div>Кнопка <b>🖨 1:1</b> генерує точний векторний PDF 1.4 для друку шаблону на A4/A3 із калібрувальною лінійкою <b>100.0 мм</b>.</div>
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
            if (state.branch.od > state.main.od && which === "main") {
              const fit = ELBOW_DB.filter(r => r.std === "EN" && r.mat === "carbon" && r.od <= state.main.od);
              const pick = fit[fit.length - 1] || ELBOW_DB[0];
              state.branch = { dnLabel: `DN${pick.dn}`, od: pick.od, r: pick.r3d, wall: pick.wall, std: pick.std, radType: "3D" };
            }
            updateAll(true);
          }
        });
      };
    });

    slH.oninput = () => {
      state.H = Number(slH.value);
      updateAll(true);
    };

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
          yaw = -0.46;
          pitch = 0.22;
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
