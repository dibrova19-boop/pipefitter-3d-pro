import * as THREE from "three";
import { collectCloudPoints } from "../cad/viewportHost.js";
import {
  clamp,
  ELBOW_DB,
  formatLength,
  formatAngle,
  getUnitLabel
} from "../data/pipeDatabase.js";
import { getGlobalState, subscribeGlobalState } from "../core/state.js";
import { solveMiter, DIV_STEPS } from "../solvers/miterSolver.js";

const D2R = Math.PI / 180;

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
 * Порожнистий сегмент відводу (Miter Segment) із 37.5° зварними фасками на обох косих торцях.
 */
function createHollowMiterSegment(center, bendR, od, wall, phi, beta0, beta1, vSegs = 40) {
  const rOut = od * 0.5;
  const rIn = Math.max(1.0, rOut - wall);
  const tan0 = Math.tan(beta0);
  const tan1 = Math.tan(beta1);

  const eR = new THREE.Vector3(-Math.cos(phi), Math.sin(phi), 0);
  const eT = new THREE.Vector3(Math.sin(phi), Math.cos(phi), 0);
  const eW = new THREE.Vector3(0, 0, 1);
  const M = center.clone().addScaledVector(eR, bendR);

  const minInnerLen = Math.max(0.4, (bendR - rOut) * (tan1 - tan0));
  const bevDepth = Math.min(wall * 0.65, od * 0.048);
  const axialBev = Math.min(Math.max(bevDepth * 1.25, od * 0.032), minInnerLen * 0.34);
  const rLand = Math.max(rIn + 0.25, rOut - bevDepth);
  const slopeCos = Math.cos(37.5 * D2R);
  const slopeSin = Math.sin(37.5 * D2R);
  const uvPitch = Math.max(12, od * 1.35);

  const sStart = (r, cv) => (bendR + r * cv) * tan0;
  const sEnd = (r, cv) => (bendR + r * cv) * tan1;

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();
  const cols = vSegs + 1;

  const pushBand = (s0Fn, s1Fn, r0, r1, nTilt, flip) => {
    const base = pos.length / 3;
    const start = idx.length;
    const rList = [r0, r1];
    for (let ir = 0; ir < 2; ir++) {
      const rCur = rList[ir];
      for (let iv = 0; iv <= vSegs; iv++) {
        const tv = iv / vSegs;
        const vAng = iv === vSegs ? 0 : tv * Math.PI * 2;
        const cv = Math.cos(vAng);
        const sv = Math.sin(vAng);
        const sVal = ir === 0 ? s0Fn(cv) : s1Fn(cv);

        const rx = eR.x * cv + eW.x * sv;
        const ry = eR.y * cv + eW.y * sv;
        const rz = eR.z * cv + eW.z * sv;

        let nx = rx;
        let ny = ry;
        let nz = rz;
        if (nTilt !== 0) {
          nx = rx * slopeCos + eT.x * slopeSin * nTilt;
          ny = ry * slopeCos + eT.y * slopeSin * nTilt;
          nz = rz * slopeCos + eT.z * slopeSin * nTilt;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;
        }
        if (flip) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }

        pos.push(M.x + eT.x * sVal + rx * rCur, M.y + eT.y * sVal + ry * rCur, M.z + eT.z * sVal + rz * rCur);
        norm.push(nx, ny, nz);
        uvs.push(tv, sVal / uvPitch);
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

  const g0 = pushBand(cv => sStart(rOut, cv) + axialBev, cv => sEnd(rOut, cv) - axialBev, rOut, rOut, 0, false);
  geo.addGroup(g0.start, g0.count, 0);

  const g1Start = idx.length;
  const addMiterCap = (betaVal, outwardSign) => {
    const base = pos.length / 3;
    const tanB = Math.tan(betaVal);
    const nPlane = eT
      .clone()
      .multiplyScalar(Math.cos(betaVal))
      .addScaledVector(eR, -Math.sin(betaVal))
      .multiplyScalar(outwardSign)
      .normalize();
    for (let iv = 0; iv <= vSegs; iv++) {
      const tv = iv / vSegs;
      const vAng = iv === vSegs ? 0 : tv * Math.PI * 2;
      const cv = Math.cos(vAng);
      const sv = Math.sin(vAng);
      const rx = eR.x * cv + eW.x * sv;
      const ry = eR.y * cv + eW.y * sv;
      const rz = eR.z * cv + eW.z * sv;
      const sIn = (bendR + rIn * cv) * tanB;
      const sOut = (bendR + rLand * cv) * tanB;
      pos.push(M.x + eT.x * sIn + rx * rIn, M.y + eT.y * sIn + ry * rIn, M.z + eT.z * sIn + rz * rIn);
      norm.push(nPlane.x, nPlane.y, nPlane.z);
      uvs.push(tv, 0);
      pos.push(M.x + eT.x * sOut + rx * rLand, M.y + eT.y * sOut + ry * rLand, M.z + eT.z * sOut + rz * rLand);
      norm.push(nPlane.x, nPlane.y, nPlane.z);
      uvs.push(tv, 1);
    }
    for (let iv = 0; iv < vSegs; iv++) {
      const i0 = base + iv * 2;
      if (outwardSign > 0) idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
      else idx.push(i0, i0 + 3, i0 + 1, i0, i0 + 2, i0 + 3);
    }
  };
  addMiterCap(beta0, -1);
  addMiterCap(beta1, 1);
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  const g2 = pushBand(cv => sStart(rIn, cv), cv => sEnd(rIn, cv), rIn, rIn, 0, true);
  geo.addGroup(g2.start, g2.count, 2);

  const g3Start = idx.length;
  pushBand(cv => sStart(rLand, cv), cv => sStart(rOut, cv) + axialBev, rLand, rOut, -1, false);
  pushBand(cv => sEnd(rOut, cv) - axialBev, cv => sEnd(rLand, cv), rOut, rLand, 1, false);
  geo.addGroup(g3Start, idx.length - g3Start, 3);

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

function buildMiterPatternSvg(res, patTab, unit) {
  const u = getUnitLabel(unit);
  const w = 320;
  const h = 152;
  const padL = 24;
  const padR = 14;
  const padT = 18;
  const padB = 22;
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  if (patTab === "blank") {
    const Ltot = Math.max(1, res.totalPipe);
    const toX = x => padL + (x / Ltot) * pw;
    const yTop = padT + 14;
    const yBot = padT + ph - 10;
    const yMid = (yTop + yBot) * 0.5;
    const cutLines = res.cuts
      .map(c => {
        const x1 = toX(c.dirSign < 0 ? c.minX : c.maxX);
        const x2 = toX(c.dirSign < 0 ? c.maxX : c.minX);
        const xc = toX(c.centerX);
        return `
          <line x1="${xc.toFixed(1)}" y1="${yTop - 6}" x2="${xc.toFixed(1)}" y2="${yBot + 6}" stroke="#334863" stroke-dasharray="2,2"/>
          <line x1="${x1.toFixed(1)}" y1="${yBot}" x2="${x2.toFixed(1)}" y2="${yTop}" stroke="#f5b041" stroke-width="2"/>
          <text x="${xc.toFixed(1)}" y="${yBot + 16}" text-anchor="middle" fill="#38bdf8" font-size="9" font-family="JetBrains Mono,monospace">Ш${c.k}</text>
        `;
      })
      .join("");
    return `<svg viewBox="0 0 ${w} ${h}">
      <rect x="${padL}" y="${yTop}" width="${pw}" height="${yBot - yTop}" fill="rgba(184,196,210,0.14)" stroke="#94a3b8" stroke-width="1.3"/>
      <line x1="${padL}" y1="${yMid}" x2="${padL + pw}" y2="${yMid}" stroke="#38bdf8" stroke-width="0.9" stroke-dasharray="4,2"/>
      ${cutLines}
      <text x="${padL + 2}" y="12" fill="#f5b041" font-size="9.5" font-weight="800" font-family="JetBrains Mono,monospace">Заготовка L = ${formatLength(res.totalPipe, unit, 1)} ${u} · ±Δ = ${formatLength(res.waveAmp, unit, 1)} ${u}</text>
    </svg>`;
  }

  const isB = patTab === "B";
  const curve = isB ? res.patternCurveB : res.patternCurveA;
  const W = Math.max(1, res.circ);
  const H = Math.max(1, isB ? res.midOut : res.endOut);
  const toX = x => padL + (x / W) * pw;
  const toY = y => padT + ph - (y / H) * ph;

  const dStr = curve
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`)
    .join(" ");
  const fillPath = `${dStr} L${toX(W).toFixed(1)},${toY(0).toFixed(1)} L${toX(0).toFixed(1)},${toY(0).toFixed(1)} Z`;

  return `<svg viewBox="0 0 ${w} ${h}">
    <path d="${fillPath}" fill="${isB ? "rgba(26,122,232,0.22)" : "rgba(244,188,20,0.20)"}"/>
    <path d="${dStr}" fill="none" stroke="${isB ? "#60a5fa" : "#f5b041"}" stroke-width="2.1"/>
    <line x1="${padL}" y1="${toY(0).toFixed(1)}" x2="${padL + pw}" y2="${toY(0).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="${padL + 2}" y="12" fill="${isB ? "#60a5fa" : "#f5b041"}" font-size="9.5" font-weight="800" font-family="JetBrains Mono,monospace">Сегмент ${isB ? "B (середній)" : "A (крайній)"} · ${formatLength(isB ? res.midIn : res.endIn, unit, 1)}..${formatLength(H, unit, 1)} ${u}</text>
  </svg>`;
}

export const wMiterModule = {
  id: "w-miter",
  title: "Відвід із сегментів",
  tag: "Сегменти · Розгортка 1:1",
  description: "Сегментний відвід 10–180° (1–12 швів), V-фаски 37.5°, карта розкрою труби та друк 1:1 A4.",

  mount(container, ctx) {
    const host = ctx.viewportHost;
    const state = {
      pipe: pickDefaultPipe(150),
      angle: 90,
      welds: 3,
      divisions: 16,
      tab: "3d",
      patTab: "A" // A | B | blank
    };

    let yaw = 0.08;
    let pitch = 0.14;
    let zoom = 1.0;
    let cloudPoints = [];

    container.innerHTML = `
      <div class="br-screen">
        <div class="top-bar">
          <button class="round-btn" data-back title="Назад">‹</button>
          <div class="top-title">Відвід із сегментів</div>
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
          <div class="fld">
            <div class="fld-lbl">Труба та радіус R</div>
            <button class="wstype-pipe-btn" data-pick-pipe style="height:32px">
              <span class="pipe-select-txt" data-pipe-txt>DN150 · Ø168.3 · R229</span>
              <span class="pipe-select-chev">▾</span>
            </button>
          </div>
          <div class="br-sliders">
            <label class="br-sl-row">
              <span>Кут α°</span>
              <input type="range" data-sl="angle" min="10" max="180" step="1" value="90" />
              <span class="br-sl-val" data-val="angle">90°</span>
            </label>
            <label class="br-sl-row">
              <span>Швів</span>
              <input type="range" data-sl="welds" min="1" max="12" step="1" value="3" />
              <span class="br-sl-val" data-val="welds">3 (4 сег.)</span>
            </label>
          </div>
        </div>

        <div class="br-kpi-strip" data-kpi></div>

        <div class="br-tabs-row">
          <div class="mode-switch-pills" style="flex:1">
            <button class="mode-switch-pill active" data-tab="3d">3D-відвід</button>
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
    const pipeTxt = container.querySelector("[data-pipe-txt]");
    const slAngle = container.querySelector('[data-sl="angle"]');
    const slWelds = container.querySelector('[data-sl="welds"]');
    const valAngle = container.querySelector('[data-val="angle"]');
    const valWelds = container.querySelector('[data-val="welds"]');

    function compute() {
      return solveMiter({
        od: state.pipe.od,
        bendR: state.pipe.r,
        wall: state.pipe.wall,
        angle: state.angle,
        welds: state.welds,
        divisions: state.divisions
      });
    }

    function rebuild3D(res) {
      if (!host.ok || !res.valid) return;
      host.clearGeometry();

      const center = new THREE.Vector3(0, 0, 0);
      const cutRad = res.cutRad;
      for (let s = 0; s < res.segCount; s++) {
        const isFirst = s === 0;
        const isLast = s === res.segCount - 1;
        const phi = isFirst ? 0 : isLast ? res.ar : (2 * s) * cutRad;
        const beta0 = isFirst ? 0 : -cutRad;
        const beta1 = isLast ? 0 : cutRad;

        const geo = createHollowMiterSegment(center, res.R, res.D, res.wall, phi, beta0, beta1, 40);
        const bodyMat = s % 2 === 0 ? host.mats.elbowBot : host.mats.elbowTop;
        host.group.add(new THREE.Mesh(geo, [bodyMat, host.mats.rim, host.mats.bore, host.mats.bevel]));
      }

      host.setBumpScaleForSpan(res.R * 2 + res.D);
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

      let tableHtml = "";
      if (state.patTab === "blank") {
        tableHtml = `<table class="br-table">
          <thead><tr><th>Шов</th><th>Центр X</th><th>Мін X</th><th>Макс X</th></tr></thead>
          <tbody>
            ${res.cuts
              .map(
                c => `<tr>
                <td>Ш${c.k} (${c.slopeLbl})</td>
                <td style="color:#f5b041;font-weight:800">${formatLength(c.centerX, unit, 1)}</td>
                <td>${formatLength(c.minX, unit, 1)}</td>
                <td>${formatLength(c.maxX, unit, 1)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`;
      } else {
        const isB = state.patTab === "B";
        tableHtml = `<table class="br-table">
          <thead><tr><th>Тчк</th><th>Дуга p</th><th>Хвиля h</th><th>Висота ${isB ? "B" : "A"}</th></tr></thead>
          <tbody>
            ${res.points
              .map(
                p => `<tr>
                <td>P${p.i}</td>
                <td>${formatLength(p.pMm, unit, 1)}</td>
                <td>${formatLength(isB ? p.hMm * 2 : p.hMm, unit, 1)}</td>
                <td style="color:#f5b041;font-weight:800">${formatLength(isB ? p.totalB : p.totalA, unit, 1)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`;
      }

      patBox.innerHTML = `
        <div class="br-div-bar">
          <div class="mode-switch-pills">
            <button class="mode-switch-pill ${state.patTab === "A" ? "active" : ""}" data-ptab="A">Край A</button>
            ${
              res.midCount > 0
                ? `<button class="mode-switch-pill ${state.patTab === "B" ? "active" : ""}" data-ptab="B">Сер. B</button>`
                : ""
            }
            <button class="mode-switch-pill ${state.patTab === "blank" ? "active" : ""}" data-ptab="blank">Труба</button>
          </div>
          <div class="br-div-pills">
            ${DIV_STEPS.map(
              d => `<button class="br-div-btn ${state.divisions === d ? "active" : ""}" data-div="${d}">${d}</button>`
            ).join("")}
          </div>
        </div>
        <div class="br-pat-svg-wrap">${buildMiterPatternSvg(res, state.patTab, unit)}</div>
        ${tableHtml}
        <div style="font-size:10px;color:var(--text-muted);text-align:center">Кут скосу = ${formatAngle(res.cutDeg, 1)} · π·D = ${formatLength(res.circ, unit, 1)} ${u} · Крок l = ${formatLength(res.stepL, unit, 2)} ${u}</div>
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

      pipeTxt.textContent = `${state.pipe.dnLabel} · Ø${formatLength(state.pipe.od, unit, 1)} · R${formatLength(state.pipe.r, unit, 0)}`;

      const res = compute();
      if (res.valid) {
        slAngle.max = String(res.maxAngle);
        state.angle = res.alpha;
        slAngle.value = String(state.angle);
        valAngle.textContent = `${res.alpha}°`;
        valWelds.textContent = `${res.welds} (${res.segCount} сег.)`;

        if (state.patTab === "B" && res.midCount === 0) state.patTab = "A";

        kpiEl.innerHTML = `
          <div class="br-kpi"><span class="br-kpi-k">Скіс / Різак</span><span class="br-kpi-v">${formatAngle(res.cutDeg, 1)}</span></div>
          <div class="br-kpi"><span class="br-kpi-k">Край A (зовн)</span><span class="br-kpi-v">${formatLength(res.endOut, unit, 1)} ${u}</span></div>
          <div class="br-kpi"><span class="br-kpi-k">Заготовка L</span><span class="br-kpi-v">${formatLength(res.totalPipe, unit, 1)} ${u}</span></div>
        `;
        if (res.highAngleWarn) {
          errEl.textContent = `⚠ Скіс ${formatAngle(res.cutDeg, 1)} > 22.5° — додайте ще 1 шов для плавного потоку.`;
          errEl.classList.add("show");
        } else {
          errEl.classList.remove("show");
        }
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

      const buildPat = kind => {
        const isB = kind === "B";
        const W = res.circ;
        const H = isB ? res.midOut : res.endOut;
        const curve = isB ? res.patternCurveB : res.patternCurveA;
        const top = curve.map(pt => [pt.x, H - pt.y]);
        return {
          title: `СЕГМЕНТ ${kind} (${isB ? "СЕРЕДНІЙ ×" + res.midCount : "КРАЙНІЙ ×2"}) · Ø${res.D.toFixed(1)} · α=${res.alpha}°`,
          pdfTitle: `MITER SEG ${kind} D=${res.D.toFixed(1)}mm R=${res.R.toFixed(0)} A=${res.alpha}deg CUT=${res.cutDeg.toFixed(1)}deg`,
          subtitle: `Швів: ${res.welds} · Скіс: ${res.cutDeg.toFixed(1)}° · π·D=${res.circ.toFixed(2)} mm · l=${res.stepL.toFixed(2)} mm`,
          pdfSubtitle: `WELDS=${res.welds} WRAP=${res.circ.toFixed(2)}mm STEP=${res.stepL.toFixed(2)}mm (n=${res.n})`,
          W,
          H,
          cuts: [
            top,
            [[0, H], [W, H]],
            [[0, H - curve[0].y], [0, H]],
            [[W, H - curve[curve.length - 1].y], [W, H]]
          ],
          refLines: [[0, H - (isB ? res.midIn : res.endIn), W, H - (isB ? res.midIn : res.endIn)]],
          stations: res.points.map(p => ({
            label: `P${p.i}`,
            x: p.pMm,
            yTop: H - (isB ? p.totalB : p.totalA),
            yBot: H,
            labelY: H - (isB ? res.midIn : res.endIn)
          }))
        };
      };

      const patterns = res.midCount > 0 ? [buildPat("A"), buildPat("B")] : [buildPat("A")];
      ctx.print1to1Modal.open({
        patterns,
        filename: `miter_D${Math.round(res.D)}_${res.alpha}deg_${res.welds}w.pdf`
      });
    }

    container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
    container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
    container.querySelector("[data-print-1to1]").onclick = openPrint;
    container.querySelector("[data-help]").onclick = () => {
      ctx.helpModal.open({
        title: "Довідка — Відвід із сегментів",
        bodyHtml: `
          <div>Розрахунок зварного сегментного відводу довільного кута <b>10°–180°</b> (1–12 швів) із картою розкрою на суцільній трубі.</div>
          <div><div class="help-sec-hdr">ФОРМУЛИ</div>
            <span class="help-formula">θ_різу = α / (2 × Швів)</span>
            <span class="help-formula">A_зовн = (R + D/2)·tan(θ) · B = 2·A · L = 2·Швів·R·tan(θ)</span>
          </div>
          <div>Кнопка <b>🖨 1:1</b> генерує точні шаблони A та B у векторному PDF 1.4 із калібрувальною лінійкою <b>100.0 мм</b>.</div>
        `
      });
    };

    container.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => {
        state.tab = b.dataset.tab;
        updateAll(false);
      };
    });

    container.querySelector("[data-pick-pipe]").onclick = () => {
      ctx.pipeDbModal.open({
        currentSelection: state.pipe,
        onSelect: sel => {
          state.pipe = sel;
          updateAll(true);
        }
      });
    };

    slAngle.oninput = () => {
      state.angle = Number(slAngle.value);
      updateAll(true);
    };
    slWelds.oninput = () => {
      state.welds = Number(slWelds.value);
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
          yaw = 0.08;
          pitch = 0.14;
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
