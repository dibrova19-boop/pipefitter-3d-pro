import * as THREE from "three";
import {
  createSatinMetalTextures,
  createStudioEnvironment,
  addStudioLights,
  createUAMaterials,
  updateMaterialsBumpScale,
  disposeMaterials
} from "../cad/satinMaterial.js";
import { createHollowElbow } from "../cad/hollowPipeGeo.js";
import { createCADRenderer, clearAndDisposeGroup } from "../cad/viewportUtils.js";
import {
  ELBOW_DB,
  MAT_COLORS,
  clamp,
  parseNum,
  formatLength,
  formatAngle,
  getUnitLabel,
  buildPipeSelection
} from "../data/pipeDatabase.js";
import { getGlobalState, subscribeGlobalState } from "../core/state.js";
import { solveWElbow } from "../solvers/wElbowSolver.js";

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

const ELBOW_HELP_HTML = `
  <div>Відвід ріжеться на заданий кут: інструмент дає три дуги для розмітки на відводі.</div>

  <div>
    <div class="help-sec-hdr">ВВОДИТЬСЯ</div>
    <div class="help-item"><b class="amber">Розмір труби</b> — DN із таблиці (з вибором радіусу 2D / 3D / 5D і стандарту EN / ASME / ГОСТ), або Ø та R вручну.</div>
    <div class="help-item" style="margin-top:6px"><b class="amber">Кут</b> — на який ріжеться відвід, 0–90°.</div>
  </div>

  <div>
    <div class="help-sec-hdr">РОЗРАХОВУЄТЬСЯ</div>
    <div class="help-item"><b>R</b> — радіус відводу, з таблиці стандарту або вручну.</div>
    <div class="help-item" style="margin-top:8px">
      Зовнішня дуга — по зовнішній стороні відводу:
      <span class="help-formula">Lзовн = α × (R + D / 2)</span>
    </div>
    <div class="help-item" style="margin-top:8px">
      Середня дуга — по осі відводу:
      <span class="help-formula">Lсер = α × R</span>
    </div>
    <div class="help-item" style="margin-top:8px">
      Внутрішня дуга — по внутрішній стороні відводу:
      <span class="help-formula">Lвн = α × (R − D / 2)</span>
    </div>
    <div class="help-item" style="margin-top:8px">
      Виліт A — від торця до точки перетину дотичних:
      <span class="help-formula">A = R × tan(α / 2)</span>
    </div>
    <div class="help-item" style="margin-top:8px;color:#cbd5e1">
      α в радіанах (α° × π / 180). Умова: <b>R &gt; D / 2</b>.
    </div>
  </div>

  <div>
    <div class="help-sec-hdr">ТИПИ ЗА ASME</div>
    <div><b>NPS</b> — умовний розмір у дюймах</div>
    <div><b>1D</b> — малий радіус, R ≈ 1 × NPS</div>
    <div><b>1.5D</b> — великий радіус, R ≈ 1.5 × NPS</div>
    <div><b>2D, 3D, 5D</b> — гнута труба, R = 2 / 3 / 5 × NPS</div>
  </div>

  <div>
    <div class="help-sec-hdr">ТИПИ ЗА EN 10253</div>
    <div>Радіуси — з таблиці стандарту.</div>
    <div><b>2D</b> — малий радіус (SR)</div>
    <div><b>3D</b> — великий радіус (LR)</div>
    <div><b>5D</b> — гнута труба</div>
  </div>
`;

function buildDimOverlaySVG(r, unit, pr, is2D, showCurveLabels = true) {
  const uLbl = getUnitLabel(unit);
  const { D, ar, alpha } = r;
  const R = r.badR ? Math.max(D * 0.56, r.R) : r.R;
  const rOut = R + D * 0.5;
  const rIn = Math.max(0, R - D * 0.5);
  const cu = Math.cos(ar);
  const su = Math.sin(ar);

  const P0 = [0, 0, 0];
  const P0L = [-D * 0.5, 0, 0];
  const P0R = [D * 0.5, 0, 0];
  const C = [R, 0, 0];
  const P90 = [R, R, 0];
  const P90T = [R, rOut, 0];
  const Pa = [R - R * cu, R * su, 0];
  const PaOut = [R - rOut * cu, rOut * su, 0];
  const PaIn = [R - rIn * cu, rIn * su, 0];
  const V = [0, R * Math.tan(ar * 0.5), 0];

  const ptS = p => pr(p[0], p[1], p[2]);
  const [x0, y0] = ptS(P0);
  const [x0L, y0L] = ptS(P0L);
  const [x0R, y0R] = ptS(P0R);
  const [xC, yC] = ptS(C);
  const [x90, y90] = ptS(P90);
  const [x90T, y90T] = ptS(P90T);
  const [xPa, yPa] = ptS(Pa);
  const [xPaO, yPaO] = ptS(PaOut);
  const [xPaI, yPaI] = ptS(PaIn);
  const [xV, yV] = ptS(V);

  const pxPerUnit = Math.max(0.1, Math.hypot(x0R - x0L, y0R - y0L) / Math.max(0.1, D));
  const idP = is2D ? "d2" : "d3";
  const defs = `<defs>
    <marker id="${idP}S" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto"><path d="M7,0.7 L0,3.5 L7,6.3 Z" fill="#e2e8f0"/></marker>
    <marker id="${idP}E" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0.7 L7,3.5 L0,6.3 Z" fill="#e2e8f0"/></marker>
  </defs>`;

  let out = defs;

  if (is2D) {
    const arcPts = (rad, u0, u1, steps = 36) => {
      const arr = [];
      for (let i = 0; i <= steps; i++) {
        const u = u0 + ((u1 - u0) * i) / steps;
        arr.push(ptS([R - rad * Math.cos(u), rad * Math.sin(u), 0]));
      }
      return arr;
    };
    const pathFrom = arr =>
      arr.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

    if (ar < Math.PI * 0.5 - 0.004) {
      const gOut = arcPts(rOut, ar, Math.PI * 0.5, 24);
      const gIn = arcPts(rIn, Math.PI * 0.5, ar, 24);
      const gInSt = gIn[0];
      out += `<path d="${pathFrom(gOut)} L${gInSt[0].toFixed(1)},${gInSt[1].toFixed(1)} ${pathFrom(gIn).replace(/^M/, "L")} Z" fill="rgba(51, 65, 85, 0.25)" stroke="#64748b" stroke-width="1.6"/>`;
    }

    if (ar > 0.004) {
      const kOut = arcPts(rOut, 0, ar, 36);
      const kIn = arcPts(rIn, ar, 0, 36);
      const kMid = arcPts(R, 0, ar, 32);
      out += `<path d="${pathFrom(kOut)} L${kIn[0][0].toFixed(1)},${kIn[0][1].toFixed(1)} ${pathFrom(kIn).replace(/^M/, "L")} Z" fill="rgba(56, 78, 114, 0.68)" stroke="#f5b041" stroke-width="2.5" stroke-linejoin="round"/>`;
      out += `<path d="${pathFrom(kMid)}" fill="none" stroke="#93c5fd" stroke-width="2.2" stroke-dasharray="6,4"/>`;
    }
  }

  if (alpha > 1 && alpha < 90 && !r.badR) {
    out += `<line x1="${xPaI.toFixed(1)}" y1="${yPaI.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yC.toFixed(1)}" stroke="#ff2a2a" stroke-width="2.6" stroke-dasharray="6,4"/>`;
  }

  if (!is2D && alpha > 0.5 && alpha < 90) {
    out += `<line x1="${xPaO.toFixed(1)}" y1="${yPaO.toFixed(1)}" x2="${xPaI.toFixed(1)}" y2="${yPaI.toFixed(1)}" stroke="rgba(12,20,33,0.72)" stroke-width="1.9" stroke-linecap="round"/>`;
    out += `<line x1="${xPaO.toFixed(1)}" y1="${yPaO.toFixed(1)}" x2="${xPaI.toFixed(1)}" y2="${yPaI.toFixed(1)}" stroke="#fde047" stroke-width="1.05" stroke-linecap="round"/>`;
  }

  // Нижня розмірна лінія D
  const dOff = 24;
  out += `<line x1="${x0L.toFixed(1)}" y1="${y0L.toFixed(1)}" x2="${x0L.toFixed(1)}" y2="${(y0L + dOff + 5).toFixed(1)}" stroke="rgba(226,232,240,0.65)" stroke-width="1"/>`;
  out += `<line x1="${x0R.toFixed(1)}" y1="${y0R.toFixed(1)}" x2="${x0R.toFixed(1)}" y2="${(y0R + dOff + 5).toFixed(1)}" stroke="rgba(226,232,240,0.65)" stroke-width="1"/>`;
  out += `<line x1="${x0L.toFixed(1)}" y1="${(y0L + dOff).toFixed(1)}" x2="${x0R.toFixed(1)}" y2="${(y0R + dOff).toFixed(1)}" stroke="#e2e8f0" stroke-width="1.35" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;
  out += `<text class="dim-lbl" font-size="11.5" x="${((x0L + x0R) * 0.5).toFixed(1)}" y="${(y0L + dOff + 14).toFixed(1)}" fill="#f8fafc" text-anchor="middle">D = ${formatLength(r.D, unit)} ${uLbl}</text>`;

  // Права розмірна лінія R
  const rX = x90 + Math.max(24, Math.min(46, pxPerUnit * D * 0.45));
  out += `<line x1="${x0R.toFixed(1)}" y1="${y0R.toFixed(1)}" x2="${(rX + 6).toFixed(1)}" y2="${yC.toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="1"/>`;
  out += `<line x1="${x90.toFixed(1)}" y1="${y90.toFixed(1)}" x2="${(rX + 6).toFixed(1)}" y2="${y90.toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="1"/>`;
  out += `<line x1="${rX.toFixed(1)}" y1="${yC.toFixed(1)}" x2="${rX.toFixed(1)}" y2="${y90.toFixed(1)}" stroke="#e2e8f0" stroke-width="1.35" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;
  const rMidY = (yC + y90) * 0.5;
  out += `<text class="dim-lbl" font-size="11.5" x="${(rX + 14).toFixed(1)}" y="${rMidY.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${(rX + 14).toFixed(1)} ${rMidY.toFixed(1)})">R = ${formatLength(r.R, unit)} ${uLbl}</text>`;

  // Підписи кутів 0°, 45°, α°, 90°
  out += `<text class="dim-lbl" font-size="11" x="${(x0L - 11).toFixed(1)}" y="${(y0L - 2).toFixed(1)}" fill="#cbd5e1" text-anchor="end">0°</text>`;
  out += `<text class="dim-lbl" font-size="11" x="${x90T.toFixed(1)}" y="${(y90T - 12).toFixed(1)}" fill="#cbd5e1" text-anchor="middle">90°</text>`;

  if (Math.abs(alpha - 45) > 8 && alpha < 89) {
    const [x45, y45] = ptS([
      R - (rOut + D * 0.34) * Math.cos(45 * D2R),
      (rOut + D * 0.34) * Math.sin(45 * D2R),
      0
    ]);
    out += `<text class="dim-lbl" font-size="10.5" x="${x45.toFixed(1)}" y="${y45.toFixed(1)}" fill="#e2e8f0" text-anchor="middle" dominant-baseline="middle">45°</text>`;
  }

  // Ліва та верхня похила виноски A = R·tan(α/2)
  if (alpha >= 6 && showCurveLabels) {
    const aX = x0L - Math.max(28, Math.min(48, pxPerUnit * D * 0.72));
    out += `<line x1="${x0L.toFixed(1)}" y1="${y0L.toFixed(1)}" x2="${(aX - 5).toFixed(1)}" y2="${y0L.toFixed(1)}" stroke="rgba(226,232,240,0.58)" stroke-width="1"/>`;
    out += `<line x1="${xV.toFixed(1)}" y1="${yV.toFixed(1)}" x2="${(aX - 5).toFixed(1)}" y2="${yV.toFixed(1)}" stroke="rgba(226,232,240,0.58)" stroke-width="1"/>`;
    out += `<line x1="${aX.toFixed(1)}" y1="${y0L.toFixed(1)}" x2="${aX.toFixed(1)}" y2="${yV.toFixed(1)}" stroke="#e2e8f0" stroke-width="1.35" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;
    const aMidY = (y0L + yV) * 0.5;
    if (alpha >= 24) {
      out += `<text class="dim-lbl" font-size="11" x="${(aX - 12).toFixed(1)}" y="${aMidY.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${(aX - 12).toFixed(1)} ${aMidY.toFixed(1)})">A = ${formatLength(r.A, unit)} ${uLbl}</text>`;
    } else {
      out += `<text class="dim-lbl" font-size="10.5" x="${(aX - 6).toFixed(1)}" y="${(aMidY - 8).toFixed(1)}" fill="#f8fafc" text-anchor="end" dominant-baseline="middle">A = ${formatLength(r.A, unit)}</text>`;
    }

    const dx = xPa - xV;
    const dy = yPa - yV;
    const lenVP = Math.max(1, Math.hypot(dx, dy));
    let nx = dy / lenVP;
    let ny = -dx / lenVP;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const distOut = Math.max(pxPerUnit * D * 0.56 + 24, 38);
    const sx = xV + nx * distOut;
    const sy = yV + ny * distOut;
    const fx = xPa + nx * distOut;
    const fy = yPa + ny * distOut;

    out += `<line x1="${xV.toFixed(1)}" y1="${yV.toFixed(1)}" x2="${(sx + nx * 4).toFixed(1)}" y2="${(sy + ny * 4).toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.9"/>`;
    out += `<line x1="${xPaO.toFixed(1)}" y1="${yPaO.toFixed(1)}" x2="${(fx + nx * 4).toFixed(1)}" y2="${(fy + ny * 4).toFixed(1)}" stroke="rgba(226,232,240,0.62)" stroke-width="1"/>`;
    out += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="#e2e8f0" stroke-width="1.35" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;

    let angTxt = Math.atan2(fy - sy, fx - sx) * R2D;
    if (angTxt > 90) angTxt -= 180;
    if (angTxt < -90) angTxt += 180;
    const mx = (sx + fx) * 0.5 + nx * 12;
    const my = (sy + fy) * 0.5 + ny * 12;
    out += `<text class="dim-lbl" font-size="11" x="${mx.toFixed(1)}" y="${my.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle" transform="rotate(${angTxt.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)})">A = ${formatLength(r.A, unit)} ${uLbl}</text>`;

    const alx = xPaO + nx * 18;
    const aly = yPaO + ny * 18;
    out += `<text class="dim-lbl" font-size="11.5" x="${alx.toFixed(1)}" y="${aly.toFixed(1)}" fill="#f5b041" text-anchor="middle" dominant-baseline="middle">${formatAngle(alpha)}</text>`;
  }

  // Криволінійні значення дуг у 3D-режимі
  if (!is2D && showCurveLabels && alpha >= 16) {
    const makeCurveText = (id, rad, zOff, text, color, offsetSign) => {
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const u = (ar * i) / 24;
        const rDraw = rad + offsetSign * (8 / pxPerUnit);
        pts.push(ptS([R - Math.max(0.5, rDraw) * Math.cos(u), Math.max(0.5, rDraw) * Math.sin(u), zOff]));
      }
      const dPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
      let lenPx = 0;
      for (let i = 1; i < pts.length; i++) {
        lenPx += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      }
      if (lenPx < 30) return "";
      const fSize = lenPx < 52 ? 9.5 : 10.5;
      return `<path id="${id}" d="${dPath}" fill="none" stroke="none"/>
        <text class="arc-val-lbl" font-size="${fSize}" fill="${color}">
          <textPath href="#${id}" startOffset="50%" text-anchor="middle" dominant-baseline="central">${text}</textPath>
        </text>`;
    };
    out += makeCurveText("tpOut", rOut, 0, `${formatLength(r.arcOut, unit)} ${uLbl}`, "#f05a5b", 1.25);
    out += makeCurveText("tpMid", R, D * 0.51, `${formatLength(r.arcMid, unit)} ${uLbl}`, "#4ade80", 0.05);
    if (!r.badR) {
      out += makeCurveText("tpIn", rIn, 0, `${formatLength(r.arcIn, unit)} ${uLbl}`, "#93c5fd", -1.30);
    }
  }

  return out;
}

export const wElbowModule = {
  id: "w-elbow",
  tag: "Еталон №02 · Порізка відводу",
  title: "Порізка відводу: w-elbow",
  description: "Повзунок 0–90°, фіксований 3D-вид із фасками 37.5° по лінії різу, перемикач 3D/2D та інтерактивна база труб.",

  mount(container, ctx) {
    container.innerHTML = `
      <!-- 1. МІНІМАЛЬНА ШАПКА -->
      <div class="top-bar top-bar--tall">
        <button class="round-btn" id="we-btn-back" title="Назад">‹</button>
        <div class="top-title">Порізка відводу</div>
        <div class="top-actions">
          <button class="round-btn" id="we-btn-help" title="Довідка" style="font-size:16px">?</button>
        </div>
      </div>

      <!-- 2. ПАНЕЛЬ ВВОДУ -->
      <div class="ctrl-card">
        <div>
          <div class="fld-lbl">
            <span>Розмір труби</span>
            <span class="sub-std" id="we-lbl-std-info">EN · 3D</span>
          </div>
          <button class="elbow-pipe-btn" id="we-btn-open-db">
            <div class="pipe-main-info">
              <span class="pipe-dot" id="we-sel-dot" style="background:#f59e0b"></span>
              <span class="pipe-size-txt" id="we-sel-dn">DN15</span>
              <span class="pipe-od-txt" id="we-sel-od">Ø21,30 mm</span>
            </div>
            <div class="pipe-right-info">
              <span class="rad-pill" id="we-sel-rad">3D</span>
              <span class="pipe-chev">⌄</span>
            </div>
          </button>
        </div>

        <div>
          <div class="fld-lbl" style="margin-bottom:2px">
            <span>Кут відводу</span>
          </div>
          <div class="angle-hdr">
            <span class="angle-edge">0°</span>
            <button class="angle-center-btn" id="we-btn-edit-ang" title="Ввести точний кут">63°</button>
            <span class="angle-edge">90°</span>
          </div>
          <div class="slider-track-wrap">
            <div class="slider-ticks">
              <span class="edge"></span><span></span><span></span><span></span><span class="edge"></span>
            </div>
            <input class="elbow-slider" id="we-ang-slider" type="range" min="0" max="90" step="0.5" value="63" />
          </div>
        </div>
      </div>

      <!-- 3. ПАНЕЛЬ РЕЗУЛЬТАТІВ ТА ФІКСОВАНОГО 3D / 2D КРЕСЛЕННЯ -->
      <div class="vp-panel" id="we-vp-panel">
        <div class="vp-legend-bar">
          <div class="legend-list" id="we-legend-list"></div>
          <button class="toggle-mode-btn" id="we-btn-toggle-view" title="Перемкнути 3D / 2D креслення" aria-label="Перемкнути 3D або 2D">
            <svg viewBox="0 0 28 22" width="24" height="19" fill="none" stroke-linecap="round">
              <path d="M3,19 A18,18 0 0,1 21,3" stroke="#f05a5b" stroke-width="2.4"/>
              <path d="M8.5,19 A13,13 0 0,1 21,8.2" stroke="#38c172" stroke-width="2.2"/>
              <path d="M14,19 A7.5,7.5 0 0,1 21,13.5" stroke="#60a5fa" stroke-width="2.1"/>
            </svg>
          </button>
        </div>

        <div class="vp-stage" id="we-vp-stage">
          <canvas class="vp-canvas-layer" id="we-vp-canvas"></canvas>
          <svg class="vp-svg-layer" id="we-vp-svg-3d"></svg>
          <svg class="vp-svg-2d hidden" id="we-vp-svg-2d"></svg>
          <div class="vp-warn" id="we-vp-warn"></div>
          <div class="vp-hint" id="we-vp-hint"></div>
        </div>
      </div>

      <!-- МІНІ-МОДАЛКА ТОЧНОГО КУТА -->
      <div class="modal-bg center" id="we-ang-modal">
        <div class="ang-dialog">
          <div style="font-size:14px;font-weight:800;color:#f8fafc">Точний кут відводу (0–90°)</div>
          <input class="m-inp" id="we-ang-direct-inp" type="text" inputmode="decimal" />
          <div class="quick-angs">
            <button class="qa-btn" data-qa="15">15°</button>
            <button class="qa-btn" data-qa="22.5">22,5°</button>
            <button class="qa-btn" data-qa="30">30°</button>
            <button class="qa-btn" data-qa="45">45°</button>
            <button class="qa-btn" data-qa="60">60°</button>
            <button class="qa-btn" data-qa="63">63°</button>
            <button class="qa-btn" data-qa="75">75°</button>
            <button class="qa-btn" data-qa="90">90°</button>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:2px">
            <button class="db-clear-btn" id="we-ang-cancel" style="width:auto;padding:0 14px;font-size:12px">Скасувати</button>
            <button class="btn-pri" id="we-ang-apply" style="height:36px">OK</button>
          </div>
        </div>
      </div>
    `;

    // Еталонний початковий стан: DN15 · Ø21,30 · R=28 · 3D · 63°
    const defaultRow = ELBOW_DB[1];
    const state = {
      pipe: buildPipeSelection(defaultRow, "3D"),
      angle: 63,
      viewMode: "3d"
    };

    const vpPanel = container.querySelector("#we-vp-panel");
    const vpStage = container.querySelector("#we-vp-stage");
    const vpCanvas = container.querySelector("#we-vp-canvas");
    const vpSvg3d = container.querySelector("#we-vp-svg-3d");
    const vpSvg2d = container.querySelector("#we-vp-svg-2d");
    const vpWarn = container.querySelector("#we-vp-warn");
    const vpHint = container.querySelector("#we-vp-hint");
    const legendList = container.querySelector("#we-legend-list");
    const toggleViewBtn = container.querySelector("#we-btn-toggle-view");
    const angSlider = container.querySelector("#we-ang-slider");
    const editAngBtn = container.querySelector("#we-btn-edit-ang");
    const selDot = container.querySelector("#we-sel-dot");
    const selDn = container.querySelector("#we-sel-dn");
    const selOd = container.querySelector("#we-sel-od");
    const selRad = container.querySelector("#we-sel-rad");
    const lblStdInfo = container.querySelector("#we-lbl-std-info");
    const angModal = container.querySelector("#we-ang-modal");
    const angDirectInp = container.querySelector("#we-ang-direct-inp");

    let rendererWrap = null;
    let renderer = null;
    let scene = null;
    let cam = null;
    let group = null;
    let envWrap = null;
    let satin = null;
    let mats = null;
    let fitBox = null;
    let webglOk = false;
    let lastSolved = null;
    const target = new THREE.Vector3();

    function init3D() {
      try {
        rendererWrap = createCADRenderer(vpCanvas, {
          preserveDrawingBuffer: false,
          onContextLost: () => {
            webglOk = false;
          },
          onContextRestored: () => {
            webglOk = true;
            render3D();
          }
        });
        renderer = rendererWrap.renderer;

        scene = new THREE.Scene();
        cam = new THREE.OrthographicCamera(-50, 50, 50, -50, -2000, 2000);

        envWrap = createStudioEnvironment(renderer);
        if (envWrap.texture) scene.environment = envWrap.texture;

        addStudioLights(scene, 0.6);

        const maxAniso = renderer.capabilities ? renderer.capabilities.getMaxAnisotropy() : 4;
        satin = createSatinMetalTextures(maxAniso, 2.0, 3.2);
        mats = createUAMaterials(satin, 80);

        group = new THREE.Group();
        scene.add(group);
        webglOk = true;
      } catch (_) {
        webglOk = false;
      }
    }

    function build3D(r) {
      lastSolved = r;
      if (!webglOk) return;
      clearAndDisposeGroup(group);

      const { D, wall, ar } = r;
      const R = r.badR ? Math.max(D * 0.56, r.R) : r.R;
      const center = new THREE.Vector3(R, 0, 0);
      const eU = new THREE.Vector3(-1, 0, 0);
      const eV = new THREE.Vector3(0, 1, 0);

      // Динамічне масштабування bumpScale під поточний габарит відводу (DN10..DN1200)
      const padDim = Math.max(D * 0.85, R * 0.58);
      fitBox = new THREE.Box3(
        new THREE.Vector3(-D * 0.5 - padDim * 0.78, -D * 0.55 - padDim * 0.25, -D * 0.65),
        new THREE.Vector3(R + padDim * 0.80, R + D * 0.5 + padDim * 0.74, D * 0.65)
      );
      fitBox.getCenter(target);
      const sceneSpan = Math.max(fitBox.max.x - fitBox.min.x, fitBox.max.y - fitBox.min.y);
      updateMaterialsBumpScale(mats, sceneSpan);

      // 1. Відрізана верхня частина (кобальтово-синій сатин UA, α° -> 90°, фаски 37.5°)
      const ghostStart = ar > 0.004 ? ar + 0.001 : 0;
      if (ghostStart < Math.PI * 0.5 - 0.004) {
        const gGhost = createHollowElbow(
          center,
          eU,
          eV,
          null,
          R,
          D,
          wall,
          ghostStart,
          Math.PI * 0.5,
          Math.max(8, Math.round((Math.PI * 0.5 - ghostStart) * 32)),
          36,
          { bevelStart: true, bevelEnd: true }
        );
        group.add(new THREE.Mesh(gGhost, [mats.elbowTop, mats.rim, mats.bore, mats.bevel]));
      }

      // 2. Робоча нижня частина (золотисто-жовтий сатин UA, 0° -> α°, фаски 37.5°)
      if (ar > 0.004) {
        const gKeep = createHollowElbow(
          center,
          eU,
          eV,
          null,
          R,
          D,
          wall,
          0,
          ar,
          Math.max(8, Math.round(ar * 40)),
          40,
          { bevelStart: true, bevelEnd: true }
        );
        group.add(new THREE.Mesh(gKeep, [mats.elbowBot, mats.rim, mats.bore, mats.bevel]));

        // 3 кольорові дуги вздовж поверхні робочої частини
        if (ar > 0.025) {
          const makeArcTube = (rad, zOff, mat) => {
            const pts = [];
            const steps = 32;
            for (let i = 0; i <= steps; i++) {
              const u = (ar * i) / steps;
              pts.push(new THREE.Vector3(R - rad * Math.cos(u), rad * Math.sin(u), zOff));
            }
            return new THREE.Mesh(
              new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, Math.max(0.22, D * 0.013), 8, false),
              mat
            );
          };
          group.add(makeArcTube(R + D * 0.506, 0, mats.tubeR));
          group.add(makeArcTube(R, D * 0.508, mats.tubeG));
          if (R > D * 0.506) {
            group.add(makeArcTube(R - D * 0.506, 0, mats.tubeB));
          }
        }
      }

      if (state.viewMode === "3d") render3D();
    }

    function render3D() {
      if (!webglOk || !fitBox || !lastSolved || state.viewMode !== "3d") return;
      const w = Math.max(140, vpStage.clientWidth);
      const h = Math.max(140, vpStage.clientHeight);
      renderer.setSize(w, h, false);

      const spanX = fitBox.max.x - fitBox.min.x;
      const spanY = fitBox.max.y - fitBox.min.y;
      const spanZ = Math.max(fitBox.max.z - fitBox.min.z, spanX * 0.5);
      const aspect = w / h;
      const fH = Math.max(spanY * 1.05, (spanX * 1.05) / aspect);
      const fW = fH * aspect;

      cam.left = -fW * 0.5;
      cam.right = fW * 0.5;
      cam.top = fH * 0.5;
      cam.bottom = -fH * 0.5;
      cam.near = -Math.max(spanX, spanY, spanZ) * 8;
      cam.far = Math.max(spanX, spanY, spanZ) * 8;

      // Строго зафіксований фронтальний вид без обертання
      const dist = Math.max(spanX, spanY) * 2.5;
      cam.position.set(target.x, target.y, target.z + dist);
      cam.lookAt(target);
      cam.updateProjectionMatrix();

      renderer.clear();
      renderer.render(scene, cam);

      const unit = getGlobalState().unit;
      vpSvg3d.setAttribute("viewBox", `0 0 ${w} ${h}`);
      vpSvg3d.innerHTML = buildDimOverlaySVG(
        lastSolved,
        unit,
        (x, y, z) => {
          const p = new THREE.Vector3(x, y, z).project(cam);
          return [(p.x * 0.5 + 0.5) * w, (-p.y * 0.5 + 0.5) * h];
        },
        false,
        true
      );
    }

    function render2D(r) {
      const w = Math.max(160, vpStage.clientWidth || 340);
      const h = Math.max(160, vpStage.clientHeight || 360);
      vpSvg2d.setAttribute("viewBox", `0 0 ${w} ${h}`);

      const { D } = r;
      const R = r.badR ? Math.max(D * 0.56, r.R) : r.R;
      const padDim = Math.max(D * 0.85, R * 0.58);
      const minX = -D * 0.5 - padDim * 0.72;
      const maxX = R + padDim * 0.78;
      const minY = -D * 0.55 - padDim * 0.25;
      const maxY = R + D * 0.5 + padDim * 0.72;

      const spanX = maxX - minX;
      const spanY = maxY - minY;
      const scale = Math.min((w * 0.94) / spanX, (h * 0.94) / spanY);
      const cx = (minX + maxX) * 0.5;
      const cy = (minY + maxY) * 0.5;

      const pr = (x, y) => [w * 0.5 + (x - cx) * scale, h * 0.5 - (y - cy) * scale];
      vpSvg2d.innerHTML = buildDimOverlaySVG(r, getGlobalState().unit, pr, true, true);
    }

    function updateUI() {
      const unit = getGlobalState().unit;
      const uLbl = getUnitLabel(unit);
      const p = state.pipe;
      const r = solveWElbow({
        od: p.od,
        r: p.r,
        wall: p.wall,
        alpha: state.angle
      });

      selDot.style.background = MAT_COLORS[p.mat] || "#f59e0b";
      selDn.textContent = p.dnLabel;
      selOd.textContent = `Ø${formatLength(r.D, unit)} ${uLbl}`;
      selRad.textContent = p.isManual ? `R ${formatLength(r.R, unit, 0)}` : p.radType;
      lblStdInfo.textContent = p.stdLabel;

      editAngBtn.textContent = formatAngle(r.alpha);
      angSlider.value = r.alpha;

      const is2D = state.viewMode === "2d";
      vpPanel.classList.toggle("mode-2d", is2D);

      legendList.innerHTML = `
        <div class="legend-item" style="color:#f1f5f9"><span class="leg-dot" style="background:#f1f5f9"></span>Радіус (R): ${formatLength(r.R, unit)} ${uLbl}</div>
        <div class="legend-item c-arc" style="color:#f05a5b"><span class="leg-dot" style="background:${is2D ? "#93c5fd" : "#f05a5b"}"></span>Зовнішня дуга: ${formatLength(r.arcOut, unit)} ${uLbl}</div>
        <div class="legend-item c-arc" style="color:#38c172"><span class="leg-dot" style="background:${is2D ? "#93c5fd" : "#38c172"}"></span>Середня дуга: ${formatLength(r.arcMid, unit)} ${uLbl}</div>
        <div class="legend-item c-arc" style="color:#60a5fa"><span class="leg-dot" style="background:${is2D ? "#93c5fd" : "#60a5fa"}"></span>Внутрішня дуга: ${formatLength(r.arcIn, unit)} ${uLbl}</div>
        <div class="legend-item" style="color:#f1f5f9"><span class="leg-dot" style="background:#f1f5f9"></span>A: ${formatLength(r.A, unit)} ${uLbl}</div>
      `;

      if (r.badR) {
        vpWarn.textContent = `⚠ Радіус R (${formatLength(r.R, unit)} ${uLbl}) ≤ D/2 (${formatLength(r.D * 0.5, unit)} ${uLbl}). Збільш R!`;
        vpWarn.classList.add("show");
      } else {
        vpWarn.classList.remove("show");
      }

      toggleViewBtn.classList.toggle("is-2d", is2D);
      vpCanvas.classList.toggle("hidden", is2D);
      vpSvg3d.classList.toggle("hidden", is2D);
      vpSvg2d.classList.toggle("hidden", !is2D);
      vpHint.textContent = is2D ? "2D креслення · натисни іконку дуг для 3D-вигляду" : "";

      if (is2D) {
        lastSolved = r;
        render2D(r);
      } else {
        build3D(r);
      }
    }

    // ── Події інтерфейсу ──
    angSlider.addEventListener("input", e => {
      state.angle = parseFloat(e.target.value);
      updateUI();
    });

    toggleViewBtn.onclick = () => {
      state.viewMode = state.viewMode === "3d" ? "2d" : "3d";
      updateUI();
    };

    container.querySelector("#we-btn-back").onclick = () => {
      ctx.navigate("home");
    };

    container.querySelector("#we-btn-open-db").onclick = () => {
      ctx.pipeDbModal.open({
        currentSelection: state.pipe,
        onSelect: sel => {
          state.pipe = sel;
          updateUI();
        },
        onStdChange: nextStd => {
          if (!state.pipe.isManual) {
            const first = ELBOW_DB.find(row => row.std === nextStd && row.mat === "carbon");
            if (first) {
              state.pipe = buildPipeSelection(first, state.pipe.radType || "3D");
              updateUI();
            }
          }
        }
      });
    };

    container.querySelector("#we-btn-help").onclick = () => {
      ctx.helpModal.open({
        title: "Довідка",
        bodyHtml: ELBOW_HELP_HTML
      });
    };

    editAngBtn.onclick = () => {
      angDirectInp.value = state.angle;
      angModal.classList.add("open");
      setTimeout(() => angDirectInp.focus(), 40);
    };
    container.querySelector("#we-ang-cancel").onclick = () => angModal.classList.remove("open");
    angModal.onclick = e => {
      if (e.target === angModal) angModal.classList.remove("open");
    };
    angModal.querySelectorAll("[data-qa]").forEach(b => {
      b.onclick = () => {
        state.angle = parseFloat(b.dataset.qa);
        angModal.classList.remove("open");
        updateUI();
      };
    });
    container.querySelector("#we-ang-apply").onclick = () => {
      const v = parseNum(angDirectInp.value);
      if (Number.isFinite(v)) state.angle = clamp(v, 0, 90);
      angModal.classList.remove("open");
      updateUI();
    };

    const onResize = () => {
      if (state.viewMode === "2d" && lastSolved) render2D(lastSolved);
      else render3D();
    };
    window.addEventListener("resize", onResize);

    const unsubGlobal = subscribeGlobalState(() => updateUI());

    init3D();
    updateUI();
    const rafId = requestAnimationFrame(() => updateUI());

    return {
      unmount() {
        cancelAnimationFrame(rafId);
        unsubGlobal();
        window.removeEventListener("resize", onResize);
        clearAndDisposeGroup(group);
        disposeMaterials(mats);
        if (satin) satin.dispose();
        if (envWrap) envWrap.dispose();
        if (rendererWrap) rendererWrap.dispose();
      }
    };
  }
};
