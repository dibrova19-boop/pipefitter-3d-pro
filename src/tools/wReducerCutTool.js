import * as THREE from "three";
import { buildReducerProfileFn, createHollowReducerSegment } from "../cad/hollowPipeGeo.js";
import { collectCloudPoints } from "../cad/viewportHost.js";
import { clamp, parseNum, formatLength, getUnitLabel } from "../data/pipeDatabase.js";
import { getGlobalState, setGlobalState, subscribeGlobalState } from "../core/state.js";
import {
  REDUCER_DB,
  getReducerSizes,
  getIntermediateStandards,
  solveWReducerCut
} from "../solvers/wReducerCutSolver.js";

const REDUCER_HELP_HTML = `
  <div>Підрізка концентричного переходу: тягни повзунок по тілу переходу — на кожному стандартному діаметрі труби спрацьовує <b>магнітне підсвічування DN</b> та миттєвий перерахунок кола різу <b>O</b> і довжин <b>L1 / L2</b>.</div>

  <div>
    <div class="help-sec-hdr">ЯК КОРИСТУВАТИСЬ</div>
    <div class="help-item"><b class="amber">Великий / Малий кінець</b> — обери наявний перехід із бази (EN / ASME / ГОСТ) або введи вручну.</div>
    <div class="help-item" style="margin-top:5px"><b class="amber">Повзунок діаметра</b> — веди лінію різу в реальному часі; коли натрапиш на стандартний діаметр, індикатор засвітиться золотим і покаже відповідний <b>DN</b>.</div>
    <div class="help-item" style="margin-top:5px"><b class="amber">Вибір робочої частини</b> — тапни по лівій/правій половині переходу в 3D або по рядках у легенді (жовта — робоча, синя — залишок).</div>
  </div>

  <div>
    <div class="help-sec-hdr">ФОРМУЛИ</div>
    <div class="help-item">
      Точна довжина кола в місці різу:
      <span class="help-formula">O = π × Dціль</span>
    </div>
    <div class="help-item" style="margin-top:6px">
      Орієнтовна відстань від великого (L1) та малого (L2) торця:
      <span class="help-formula">L1 ≈ H × (D1 − Dціль) / (D1 − D2) · L2 ≈ H − L1</span>
    </div>
  </div>
`;

function buildReducerOverlaySVG(r, rFn, unit, pr, is2D) {
  const H = Math.max(10, r.H);
  const R1 = Math.max(4, r.D1 * 0.5);
  const R2 = Math.max(2, Math.min(R1 * 0.94, r.D2 * 0.5));
  const xCut = clamp(r.L1, H * 0.04, H * 0.96);
  const prof = rFn || buildReducerProfileFn(R1, R2, H);
  const u = getUnitLabel(unit);
  const idP = is2D ? "r2" : "r3";

  const [x0, yTop1] = pr(0, R1);
  const [, yBot1] = pr(0, -R1);
  const [x1, yTop2] = pr(H, R2);
  const [, yBot2] = pr(H, -R2);
  const [xC, yCutTop] = pr(xCut, prof(xCut));
  const [, yCutBot] = pr(xCut, -prof(xCut));
  const [, yMid] = pr(0, 0);

  let out = `<defs>
    <marker id="${idP}S" markerWidth="6.5" markerHeight="6.5" refX="1" refY="3.25" orient="auto"><path d="M6.5,0.6 L0,3.25 L6.5,5.9 Z" fill="#e2e8f0"/></marker>
    <marker id="${idP}E" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto"><path d="M0,0.6 L6.5,3.25 L0,5.9 Z" fill="#e2e8f0"/></marker>
    <marker id="${idP}gS" markerWidth="6.5" markerHeight="6.5" refX="1" refY="3.25" orient="auto"><path d="M6.5,0.6 L0,3.25 L6.5,5.9 Z" fill="#f5b041"/></marker>
    <marker id="${idP}gE" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto"><path d="M0,0.6 L6.5,3.25 L0,5.9 Z" fill="#f5b041"/></marker>
  </defs>`;

  if (is2D) {
    const buildPoly = (xa, xb) => {
      const topPts = [];
      const botPts = [];
      const n = 20;
      for (let i = 0; i <= n; i++) {
        const x = xa + ((xb - xa) * i) / n;
        const rad = prof(x);
        topPts.push(pr(x, rad));
        botPts.unshift(pr(x, -rad));
      }
      return (
        [...topPts, ...botPts].map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") +
        " Z"
      );
    };
    const keepD = r.keepLarge ? buildPoly(0, xCut) : buildPoly(xCut, H);
    const cutD = r.keepLarge ? buildPoly(xCut, H) : buildPoly(0, xCut);
    out += `<path d="${cutD}" fill="rgba(26, 122, 232, 0.22)" stroke="#60a5fa" stroke-width="1.6"/>`;
    out += `<path d="${keepD}" fill="rgba(244, 188, 20, 0.28)" stroke="#f5b041" stroke-width="2.4" stroke-linejoin="round"/>`;
  }

  for (const s of r.stds) {
    const xStd = H * s.frac;
    const isHit = r.matchedStd && r.matchedStd.code === s.code;
    if (!isHit) {
      const [xs, ysT] = pr(xStd, prof(xStd));
      const [, ysB] = pr(xStd, -prof(xStd));
      const onYellow = r.keepLarge ? xStd <= xCut : xStd >= xCut;
      const tickCol = !is2D && onYellow ? "rgba(15,23,42,0.44)" : "rgba(226,232,240,0.42)";
      out += `<line x1="${xs.toFixed(1)}" y1="${ysT.toFixed(1)}" x2="${xs.toFixed(1)}" y2="${ysB.toFixed(1)}" stroke="${tickCol}" stroke-width="1.05" stroke-dasharray="3,3.5"/>`;
    }
  }

  out += `<line x1="${x0.toFixed(1)}" y1="${yTop1.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${yTop2.toFixed(1)}" stroke="rgba(226,232,240,0.32)" stroke-width="1" stroke-dasharray="4,3"/>`;
  out += `<line x1="${x0.toFixed(1)}" y1="${yBot1.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${yBot2.toFixed(1)}" stroke="rgba(226,232,240,0.32)" stroke-width="1" stroke-dasharray="4,3"/>`;
  out += `<line x1="${(x0 - 16).toFixed(1)}" y1="${yMid.toFixed(1)}" x2="${(x1 + 16).toFixed(1)}" y2="${yMid.toFixed(1)}" stroke="rgba(148,163,184,0.45)" stroke-width="1" stroke-dasharray="10,4,2,4"/>`;

  if (is2D) {
    out += `<line x1="${xC.toFixed(1)}" y1="${yCutTop.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yCutBot.toFixed(1)}" stroke="rgba(245,176,65,0.48)" stroke-width="0.95"/>`;
  } else {
    out += `<line x1="${xC.toFixed(1)}" y1="${yCutTop.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yCutBot.toFixed(1)}" stroke="rgba(226,232,240,0.26)" stroke-width="0.7"/>`;
  }

  if (r.matchedStd) {
    const tagTxt = `${r.matchedStd.code} · Ø${formatLength(r.Dt, unit, unit === "in" ? 2 : 1)}`;
    const bw = Math.max(76, tagTxt.length * 6.8 + 12);
    const by = yCutBot + 15;
    out += `<rect x="${(xC - bw * 0.5).toFixed(1)}" y="${(by - 9.5).toFixed(1)}" width="${bw.toFixed(1)}" height="19" rx="6" fill="#facc15" stroke="#0b1120" stroke-width="1.5"/>`;
    out += `<text font-family="JetBrains Mono, monospace" font-size="10.2" font-weight="900" x="${xC.toFixed(1)}" y="${(by + 0.5).toFixed(1)}" fill="#0b1120" text-anchor="middle" dominant-baseline="middle">${tagTxt}</text>`;
  }

  const lX = x0 - 18;
  out += `<line x1="${x0.toFixed(1)}" y1="${yTop1.toFixed(1)}" x2="${(lX - 4).toFixed(1)}" y2="${yTop1.toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.95"/>`;
  out += `<line x1="${x0.toFixed(1)}" y1="${yBot1.toFixed(1)}" x2="${(lX - 4).toFixed(1)}" y2="${yBot1.toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.95"/>`;
  out += `<line x1="${lX.toFixed(1)}" y1="${yTop1.toFixed(1)}" x2="${lX.toFixed(1)}" y2="${yBot1.toFixed(1)}" stroke="#e2e8f0" stroke-width="1.3" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;
  out += `<text class="dim-lbl dim-lbl--italic" font-size="11" x="${(lX - 12).toFixed(1)}" y="${yMid.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${(lX - 12).toFixed(1)} ${yMid.toFixed(1)})">Ø${formatLength(r.D1, unit)} ${u}</text>`;

  const rX = x1 + 18;
  out += `<line x1="${x1.toFixed(1)}" y1="${yTop2.toFixed(1)}" x2="${(rX + 4).toFixed(1)}" y2="${yTop2.toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.95"/>`;
  out += `<line x1="${x1.toFixed(1)}" y1="${yBot2.toFixed(1)}" x2="${(rX + 4).toFixed(1)}" y2="${yBot2.toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.95"/>`;
  out += `<line x1="${rX.toFixed(1)}" y1="${yTop2.toFixed(1)}" x2="${rX.toFixed(1)}" y2="${yBot2.toFixed(1)}" stroke="#e2e8f0" stroke-width="1.3" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;
  out += `<text class="dim-lbl dim-lbl--italic" font-size="11" x="${(rX + 12).toFixed(1)}" y="${yMid.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${(rX + 12).toFixed(1)} ${yMid.toFixed(1)})">Ø${formatLength(r.D2, unit)} ${u}</text>`;

  const hY = yBot1 + (r.matchedStd ? 30 : 20);
  out += `<line x1="${x0.toFixed(1)}" y1="${yBot1.toFixed(1)}" x2="${x0.toFixed(1)}" y2="${(hY + 4).toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.95"/>`;
  out += `<line x1="${x1.toFixed(1)}" y1="${yBot2.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${(hY + 4).toFixed(1)}" stroke="rgba(226,232,240,0.52)" stroke-width="0.95"/>`;
  out += `<line x1="${x0.toFixed(1)}" y1="${hY.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${hY.toFixed(1)}" stroke="#e2e8f0" stroke-width="1.35" marker-start="url(#${idP}S)" marker-end="url(#${idP}E)"/>`;
  out += `<text class="dim-lbl dim-lbl--italic" font-size="11.2" x="${((x0 + x1) * 0.5).toFixed(1)}" y="${(hY + 13).toFixed(1)}" fill="#f8fafc" text-anchor="middle">H = ${formatLength(r.H, unit)} ${u}</text>`;

  const topY = yTop1 - 19;
  const xa = r.keepLarge ? x0 : xC;
  const xb = r.keepLarge ? xC : x1;
  const yaRef = r.keepLarge ? yTop1 : yCutTop;
  const ybRef = r.keepLarge ? yCutTop : yTop2;

  out += `<line x1="${xa.toFixed(1)}" y1="${yaRef.toFixed(1)}" x2="${xa.toFixed(1)}" y2="${(topY - 4).toFixed(1)}" stroke="rgba(245,176,65,0.62)" stroke-width="1"/>`;
  out += `<line x1="${xb.toFixed(1)}" y1="${ybRef.toFixed(1)}" x2="${xb.toFixed(1)}" y2="${(topY - 4).toFixed(1)}" stroke="rgba(245,176,65,0.62)" stroke-width="1"/>`;
  out += `<line x1="${xa.toFixed(1)}" y1="${topY.toFixed(1)}" x2="${xb.toFixed(1)}" y2="${topY.toFixed(1)}" stroke="#f5b041" stroke-width="1.5" marker-start="url(#${idP}gS)" marker-end="url(#${idP}gE)"/>`;
  const lblX = clamp((xa + xb) * 0.5, x0 + 26, x1 - 26);
  out += `<text class="dim-lbl dim-lbl--italic" font-size="11.5" x="${lblX.toFixed(1)}" y="${(topY - 9).toFixed(1)}" fill="#f5b041" text-anchor="middle">≈ ${formatLength(r.distFromEnd, unit)} ${u}</text>`;

  return out;
}

export const wReducerCutModule = {
  id: "w-reducer-cut",
  tag: "Порізка фітингів",
  title: "Порізка переходу",
  description: "Підрізка концентричного переходу з магнітним підсвічуванням DN, колом різу O, фасками 37.5° і 3D/2D.",

  mount(container, ctx) {
    const host = ctx.viewportHost;

    container.innerHTML = `
      <div class="top-bar top-bar--tall">
        <button class="round-btn" id="rc-btn-back" title="Назад">‹</button>
        <div class="top-title">Порізка переходу</div>
        <div class="top-actions">
          <button class="round-btn" id="rc-btn-help" title="Довідка" style="font-size:16px">?</button>
        </div>
      </div>

      <div class="ctrl-card">
        <div class="two-col">
          <div>
            <div class="fld-lbl"><span>Великий кінець</span></div>
            <button class="elbow-pipe-btn" id="rc-pick-large" style="padding:0 8px">
              <div class="pipe-main-info">
                <span class="pipe-dot" style="background:#f59e0b"></span>
                <span class="pipe-size-txt" id="rc-lbl-large-dn">DN80</span>
                <span class="pipe-od-txt" id="rc-lbl-large-od">Ø88,9</span>
              </div>
              <span class="pipe-chev">⌄</span>
            </button>
          </div>

          <div>
            <div class="fld-lbl">
              <span>Малий кінець</span>
              <span class="sub-std" id="rc-lbl-std-info">EN · mm</span>
            </div>
            <button class="elbow-pipe-btn" id="rc-pick-small" style="padding:0 8px">
              <div class="pipe-main-info">
                <span class="pipe-dot" style="background:#38bdf8"></span>
                <span class="pipe-size-txt" id="rc-lbl-small-dn">DN40</span>
                <span class="pipe-od-txt" id="rc-lbl-small-od">Ø48,3</span>
              </div>
              <span class="pipe-chev">⌄</span>
            </button>
          </div>
        </div>

        <div>
          <div class="cut-hdr">
            <span class="cut-edge" id="rc-edge-left">DN80</span>
            <button class="cut-center-btn" id="rc-edit-dt" title="Ввести точний діаметр різу">
              <span class="snap-badge" id="rc-snap-dn">DN65</span>
              <span id="rc-cut-od">Ø76,10 mm</span>
            </button>
            <span class="cut-edge" id="rc-edge-right">DN40</span>
          </div>

          <div class="slider-track-wrap">
            <div class="slider-ticks-layer" id="rc-slider-ticks"></div>
            <input class="elbow-slider" id="rc-slider" type="range" min="0.04" max="0.96" step="0.001" value="0.315" />
          </div>

          <div class="snap-chips" id="rc-snap-chips"></div>
        </div>
      </div>

      <div class="vp-panel" id="rc-vp-panel">
        <div class="vp-legend-bar">
          <div class="legend-list" id="rc-legend-list"></div>
          <button class="toggle-mode-btn" id="rc-toggle-view" title="Перемкнути 3D / 2D креслення" aria-label="Перемкнути 3D або 2D">
            <svg viewBox="0 0 28 22" width="24" height="19" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3,4 L13,6.5 L13,15.5 L3,18 Z" stroke="#f4bc14" stroke-width="2.1"/>
              <path d="M15,7 L25,9.5 L25,12.5 L15,15 Z" stroke="#60a5fa" stroke-width="2.1"/>
              <line x1="14" y1="2.5" x2="14" y2="19.5" stroke="#f05a5b" stroke-width="1.8" stroke-dasharray="2.5,2"/>
            </svg>
          </button>
        </div>

        <div class="vp-stage" id="rc-vp-stage" style="cursor:pointer">
          <svg class="vp-svg-layer" id="rc-svg-3d"></svg>
          <svg class="vp-svg-2d hidden" id="rc-svg-2d"></svg>
        </div>

        <div class="vp-note">
          Форма конуса не стандартизована — розмічайте рулеткою по довжині кола O · тап по частині змінює робочу
        </div>
      </div>

      <!-- МОДАЛКА БАЗИ ПЕРЕХОДІВ -->
      <div class="modal-bg" id="rc-picker-modal">
        <div class="db-sheet">
          <div class="db-hdr">
            <div class="db-title">База переходів (EN / ASME / ГОСТ)</div>
            <button class="round-btn" id="rc-picker-close" style="width:32px;height:32px;font-size:15px">✕</button>
          </div>

          <div class="db-std-row">
            <div class="seg-pill-wrap">
              <button class="seg-sm" data-rc-unit="mm">mm</button>
              <button class="seg-sm" data-rc-unit="in">дюйм</button>
            </div>
            <div class="seg-pill-wrap grow">
              <button class="seg-sm" data-rc-std="GOST">ГОСТ</button>
              <button class="seg-sm" data-rc-std="EN">EN</button>
              <button class="seg-sm" data-rc-std="ASME">ASME</button>
            </div>
          </div>

          <div class="db-rad-tabs" style="grid-template-columns:1fr 1fr 1fr">
            <button class="rad-tab" data-rc-tab="large">Великий</button>
            <button class="rad-tab" data-rc-tab="small">Малий</button>
            <button class="rad-tab" data-rc-tab="manual">✏️ Вручну</button>
          </div>

          <div class="db-list-section" id="rc-db-list">
            <div class="db-search-row">
              <div class="db-search-wrap">
                <span class="db-search-ico">🔍</span>
                <input class="db-search-inp" id="rc-db-search" type="text" placeholder="Пошук DN, Ø або дюйм..." />
              </div>
              <button class="db-clear-btn" id="rc-db-search-clr" title="Очистити">×</button>
            </div>

            <div class="db-table-wrap">
              <div class="db-thead" style="grid-template-columns:0.85fr 1.25fr 0.9fr">
                <span id="rc-col-1">Великий</span>
                <span id="rc-col-2">Висота H</span>
                <span style="text-align:center" id="rc-col-3">Зовн. Ø</span>
              </div>
              <div id="rc-picker-rows"></div>
            </div>
          </div>

          <div class="manual-box hidden" id="rc-db-manual">
            <div style="font-size:12px;font-weight:800;color:#f59e0b" id="rc-man-hdr">Ручний ввід переходу (mm)</div>
            <div class="manual-grid">
              <div class="m-inp-wrap">
                <label for="rc-man-d1">Великий Ø D1</label>
                <input class="m-inp" id="rc-man-d1" type="text" inputmode="decimal" value="114.3" />
              </div>
              <div class="m-inp-wrap">
                <label for="rc-man-d2">Малий Ø D2</label>
                <input class="m-inp" id="rc-man-d2" type="text" inputmode="decimal" value="60.3" />
              </div>
              <div class="m-inp-wrap" style="grid-column:span 2">
                <label for="rc-man-h">Висота переходу H</label>
                <input class="m-inp" id="rc-man-h" type="text" inputmode="decimal" value="102" />
              </div>
            </div>
            <button class="btn-pri" id="rc-man-apply">Застосувати</button>
          </div>
        </div>
      </div>

      <!-- МОДАЛКА ТОЧНОГО ДІАМЕТРА РІЗУ -->
      <div class="modal-bg center" id="rc-dt-modal">
        <div class="ang-dialog">
          <div style="font-size:13.5px;font-weight:800;color:#f8fafc" id="rc-dt-title">Точний діаметр різу</div>
          <input class="m-inp" id="rc-dt-inp" type="text" inputmode="decimal" />
          <div class="qd-grid" id="rc-quick-dts"></div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:2px">
            <button class="db-clear-btn" id="rc-dt-cancel" style="width:auto;padding:0 14px;font-size:12px">Скасувати</button>
            <button class="btn-pri" id="rc-dt-apply" style="height:36px">OK</button>
          </div>
        </div>
      </div>
    `;

    const state = {
      isManual: false,
      largeIdx: 7,
      smallIdx: 4,
      cutOdMm: 76.1,
      keepSide: "large",
      viewMode: "3d",
      dbTab: "large",
      dbSearch: "",
      mD1: 114.3,
      mD2: 60.3,
      mH: 102
    };

    const vpStage = container.querySelector("#rc-vp-stage");
    const svg3d = container.querySelector("#rc-svg-3d");
    const svg2d = container.querySelector("#rc-svg-2d");
    const toggleViewBtn = container.querySelector("#rc-toggle-view");
    const pickerModal = container.querySelector("#rc-picker-modal");
    const dtModal = container.querySelector("#rc-dt-modal");

    let cloudPoints = [];
    let lastSolved = null;
    let lastRFn = null;
    let lastCutPx = 0;

    function ensureIndices() {
      const arr = getReducerSizes(getGlobalState().std);
      state.largeIdx = clamp(state.largeIdx, 2, arr.length - 1);
      state.smallIdx = clamp(state.smallIdx, 0, state.largeIdx - 1);
    }

    function getBounds() {
      const { unit, std } = getGlobalState();
      if (state.isManual) {
        const D1 = Math.max(5, state.mD1);
        const D2 = Math.max(2, Math.min(D1 - 1, state.mD2));
        const H = Math.max(10, state.mH);
        const wall = clamp(D1 * 0.045, 1.8, 12);
        return {
          D1,
          D2,
          H,
          wall,
          largeName: `Ø${formatLength(D1, unit, 1)}`,
          smallName: `Ø${formatLength(D2, unit, 1)}`
        };
      }
      ensureIndices();
      const arr = getReducerSizes(std);
      const large = arr[state.largeIdx];
      const small = arr[state.smallIdx];
      return {
        D1: large.od,
        D2: small.od,
        H: large.H,
        wall: large.wall,
        largeName: large.code,
        smallName: small.code
      };
    }

    function snapCutToNearestStandard() {
      const { D1, D2 } = getBounds();
      const stds = getIntermediateStandards(D1, D2, getGlobalState().std);
      state.cutOdMm = stds.length ? stds[0].od : (D1 + D2) * 0.5;
    }

    function compute() {
      const b = getBounds();
      return solveWReducerCut({
        ...b,
        cutOdMm: state.cutOdMm,
        std: getGlobalState().std,
        keepSide: state.keepSide
      });
    }

    function build3D(r) {
      lastSolved = r;
      if (!host.ok) return;
      host.clearGeometry();

      const H = Math.max(10, r.H);
      const R1 = Math.max(4, r.D1 * 0.5);
      const R2 = Math.max(2, Math.min(R1 * 0.94, r.D2 * 0.5));
      const wall = clamp(r.wall, 1.4, R2 * 0.45);
      const xCut = clamp(r.L1, H * 0.04, H * 0.96);
      const gap = Math.min(H * 0.012, 0.9);

      const rFn = buildReducerProfileFn(R1, R2, H);
      lastRFn = rFn;

      const matLeft = r.keepLarge ? host.mats.elbowBot : host.mats.elbowTop;
      const matRight = r.keepLarge ? host.mats.elbowTop : host.mats.elbowBot;

      const geoL = createHollowReducerSegment(rFn, 0, Math.max(0.5, xCut - gap * 0.5), H, wall, 44);
      host.group.add(new THREE.Mesh(geoL, [matLeft, host.mats.rim, host.mats.bore, host.mats.bevel]));

      const geoR = createHollowReducerSegment(rFn, Math.min(H - 0.5, xCut + gap * 0.5), H, H, wall, 44);
      host.group.add(new THREE.Mesh(geoR, [matRight, host.mats.rim, host.mats.bore, host.mats.bevel]));

      const padX = Math.max(H * 0.40, R1 * 0.85);
      const padY = Math.max(R1 * 0.60, H * 0.32);
      const dimPts = [
        new THREE.Vector3(-padX, -R1 - padY, 0),
        new THREE.Vector3(H + padX, R1 + padY * 1.12, 0)
      ];
      const sceneSpan = Math.max(dimPts[1].x - dimPts[0].x, dimPts[1].y - dimPts[0].y);
      host.setBumpScaleForSpan(sceneSpan);
      cloudPoints = collectCloudPoints(host.group, dimPts, 6);

      if (state.viewMode === "3d") render3D();
    }

    function render3D() {
      if (!host.ok || !cloudPoints.length || !lastSolved || state.viewMode !== "3d") return;
      const w = Math.max(160, vpStage.clientWidth);
      const h = Math.max(140, vpStage.clientHeight);
      const res = host.renderOrtho(w, h, cloudPoints, { yaw: 0, pitch: 0, zoom: 1.0, pad: 1.04 });
      if (!res) return;

      const pr = (x, y) => host.projectPoint(new THREE.Vector3(x, y, 0), res.w, res.h);
      lastCutPx = pr(lastSolved.L1, 0)[0];
      svg3d.setAttribute("viewBox", `0 0 ${res.w} ${res.h}`);
      svg3d.innerHTML = buildReducerOverlaySVG(lastSolved, lastRFn, getGlobalState().unit, pr, false);
    }

    function render2D(r) {
      const w = Math.max(160, vpStage.clientWidth || 340);
      const h = Math.max(140, vpStage.clientHeight || 260);
      svg2d.setAttribute("viewBox", `0 0 ${w} ${h}`);

      const H = Math.max(10, r.H);
      const R1 = Math.max(4, r.D1 * 0.5);
      const R2 = Math.max(2, Math.min(R1 * 0.94, r.D2 * 0.5));
      const rFn = buildReducerProfileFn(R1, R2, H);

      const padX = Math.max(H * 0.42, R1 * 0.88);
      const padY = Math.max(R1 * 0.64, H * 0.34);
      const minX = -padX;
      const maxX = H + padX;
      const minY = -R1 - padY;
      const maxY = R1 + padY * 1.12;
      const scale = Math.min((w * 0.94) / (maxX - minX), (h * 0.94) / (maxY - minY));
      const cx = (minX + maxX) * 0.5;
      const cy = (minY + maxY) * 0.5;

      const pr = (x, y) => [w * 0.5 + (x - cx) * scale, h * 0.5 - (y - cy) * scale];
      lastCutPx = pr(r.L1, 0)[0];
      svg2d.innerHTML = buildReducerOverlaySVG(r, rFn, getGlobalState().unit, pr, true);
    }

    function updateUI() {
      const { unit, std } = getGlobalState();
      const u = getUnitLabel(unit);
      const stdShort = std === "GOST" ? "ГОСТ" : std;
      const r = compute();

      container.querySelector("#rc-lbl-std-info").textContent = state.isManual
        ? `Вручну · ${u}`
        : `${stdShort} · ${u}`;
      container.querySelector("#rc-lbl-large-dn").textContent = state.isManual ? "D1" : r.largeName;
      container.querySelector("#rc-lbl-large-od").textContent = `Ø${formatLength(r.D1, unit, unit === "in" ? 2 : 1)}`;
      container.querySelector("#rc-lbl-small-dn").textContent = state.isManual ? "D2" : r.smallName;
      container.querySelector("#rc-lbl-small-od").textContent = `Ø${formatLength(r.D2, unit, unit === "in" ? 2 : 1)}`;

      container.querySelector("#rc-edge-left").textContent = r.largeName;
      container.querySelector("#rc-edge-right").textContent = r.smallName;
      container.querySelector("#rc-cut-od").textContent = `Ø${formatLength(r.Dt, unit)} ${u}`;

      const centerBtn = container.querySelector("#rc-edit-dt");
      const sliderEl = container.querySelector("#rc-slider");
      const isSnapped = Boolean(r.matchedStd);

      centerBtn.classList.toggle("snapped", isSnapped);
      if (isSnapped) {
        container.querySelector("#rc-snap-dn").textContent = r.matchedStd.code;
      }
      sliderEl.value = r.frac.toFixed(4);

      container.querySelector("#rc-slider-ticks").innerHTML = r.stds
        .map(s => {
          const pct = clamp((s.frac - 0.04) / 0.92, 0, 1) * 100;
          const active = r.matchedStd && r.matchedStd.code === s.code;
          return `<span class="std-tick ${active ? "active" : ""}" style="left:${pct.toFixed(2)}%"></span>`;
        })
        .join("");

      const chipsEl = container.querySelector("#rc-snap-chips");
      if (r.stds.length) {
        chipsEl.innerHTML = r.stds
          .map(s => {
            const active = r.matchedStd && r.matchedStd.code === s.code;
            return `<button class="snap-chip ${active ? "active" : ""}" data-snap-od="${s.od}">${s.code} · Ø${formatLength(s.od, unit, unit === "in" ? 2 : 1)}</button>`;
          })
          .join("");
        chipsEl.querySelectorAll("[data-snap-od]").forEach(b => {
          b.onclick = () => {
            state.cutOdMm = parseFloat(b.dataset.snapOd);
            updateUI();
          };
        });
      } else {
        chipsEl.innerHTML = `<span style="font-size:10px;color:#64748b;font-style:italic">Між ${r.largeName} та ${r.smallName} немає проміжних стандартних DN</span>`;
      }

      const leg = container.querySelector("#rc-legend-list");
      leg.innerHTML = `
        <div class="legend-item" style="color:#38bdf8;font-size:13px">
          <span class="leg-dot" style="background:#38bdf8"></span>
          <span>Коло різу (O): ${formatLength(r.circ, unit)} ${u}</span>
        </div>
        <div class="legend-item" style="color:${isSnapped ? "#fde047" : "#f1f5f9"}">
          <span class="leg-dot" style="background:${isSnapped ? "#fde047" : "#f1f5f9"}"></span>
          <span>Діаметр: Ø${formatLength(r.Dt, unit)} ${u}</span>
          ${isSnapped ? `<span class="leg-pill gold">★ ${r.matchedStd.code}</span>` : ""}
        </div>
        <div class="legend-item pickable ${r.keepLarge ? "kept" : ""}" data-pick-side="large" style="color:${r.keepLarge ? "#f8fafc" : "#94a3b8"}">
          <span class="leg-dot" style="background:${r.keepLarge ? "#f4bc14" : "#1a7ae8"}"></span>
          <span>${r.pairLarge}: ≈ ${formatLength(r.L1, unit)} ${u}</span>
          <span class="leg-pill ${r.keepLarge ? "gold" : "blue"}">${r.keepLarge ? "Потрібн." : "Залиш."}</span>
        </div>
        <div class="legend-item pickable ${!r.keepLarge ? "kept" : ""}" data-pick-side="small" style="color:${!r.keepLarge ? "#f8fafc" : "#94a3b8"}">
          <span class="leg-dot" style="background:${!r.keepLarge ? "#f4bc14" : "#1a7ae8"}"></span>
          <span>${r.pairSmall}: ≈ ${formatLength(r.L2, unit)} ${u}</span>
          <span class="leg-pill ${!r.keepLarge ? "gold" : "blue"}">${!r.keepLarge ? "Потрібн." : "Залиш."}</span>
        </div>
      `;
      leg.querySelectorAll("[data-pick-side]").forEach(el => {
        el.onclick = () => {
          state.keepSide = el.dataset.pickSide;
          updateUI();
        };
      });

      const is2D = state.viewMode === "2d";
      toggleViewBtn.classList.toggle("is-2d", is2D);
      host.canvas.classList.toggle("hidden", is2D);
      svg3d.classList.toggle("hidden", is2D);
      svg2d.classList.toggle("hidden", !is2D);

      if (is2D) {
        lastSolved = r;
        render2D(r);
      } else {
        build3D(r);
      }
    }

    function renderDB() {
      ensureIndices();
      const { unit, std } = getGlobalState();
      const u = getUnitLabel(unit);

      pickerModal.querySelectorAll("[data-rc-unit]").forEach(b => b.classList.toggle("active", b.dataset.rcUnit === unit));
      pickerModal.querySelectorAll("[data-rc-std]").forEach(b => b.classList.toggle("active", b.dataset.rcStd === std));
      pickerModal.querySelectorAll("[data-rc-tab]").forEach(b => b.classList.toggle("active", b.dataset.rcTab === state.dbTab));

      const isMan = state.dbTab === "manual";
      container.querySelector("#rc-db-list").classList.toggle("hidden", isMan);
      container.querySelector("#rc-db-manual").classList.toggle("hidden", !isMan);
      if (isMan) {
        container.querySelector("#rc-man-hdr").textContent = `Ручний ввід переходу (${u})`;
        return;
      }

      const arr = getReducerSizes(std);
      const q = state.dbSearch.trim().toLowerCase();
      const rowsEl = container.querySelector("#rc-picker-rows");
      const col1 = container.querySelector("#rc-col-1");
      const col2 = container.querySelector("#rc-col-2");
      const col3 = container.querySelector("#rc-col-3");

      if (state.dbTab === "large") {
        col1.textContent = "Великий";
        col2.textContent = `Висота H (${(REDUCER_DB[std] || REDUCER_DB.EN).name})`;
        col3.textContent = `Зовн. Ø (${u})`;
        const items = [];
        for (let i = 2; i < arr.length; i++) {
          const s = arr[i];
          if (q && !s.code.toLowerCase().includes(q) && !String(s.od).includes(q)) continue;
          items.push(`<div class="db-row carbon ${!state.isManual && i === state.largeIdx ? "selected" : ""}" style="grid-template-columns:0.85fr 1.25fr 0.9fr" data-idx="${i}">
            <div class="db-dn"><span class="pipe-dot" style="background:#f59e0b;width:7px;height:7px"></span><span>${s.code}</span></div>
            <div class="db-std-txt">H = ${formatLength(s.H, unit)} ${u}</div>
            <div class="db-val-pill">Ø ${formatLength(s.od, unit, unit === "in" ? 2 : 1)}</div>
          </div>`);
        }
        rowsEl.innerHTML = items.length ? items.join("") : `<div style="padding:22px;text-align:center;color:#94a3b8;font-size:12px">Нічого не знайдено.</div>`;
        rowsEl.querySelectorAll("[data-idx]").forEach(el => {
          el.onclick = () => {
            state.isManual = false;
            state.largeIdx = Number(el.dataset.idx);
            if (state.smallIdx >= state.largeIdx) state.smallIdx = Math.max(0, state.largeIdx - 2);
            snapCutToNearestStandard();
            pickerModal.classList.remove("open");
            updateUI();
          };
        });
      } else {
        col1.textContent = "Малий";
        col2.textContent = `Менший за ${arr[state.largeIdx].code}`;
        col3.textContent = `Зовн. Ø (${u})`;
        const items = [];
        for (let i = state.largeIdx - 1; i >= 0; i--) {
          const s = arr[i];
          if (q && !s.code.toLowerCase().includes(q) && !String(s.od).includes(q)) continue;
          items.push(`<div class="db-row ss ${!state.isManual && i === state.smallIdx ? "selected" : ""}" style="grid-template-columns:0.85fr 1.25fr 0.9fr" data-idx="${i}">
            <div class="db-dn"><span class="pipe-dot" style="background:#38bdf8;width:7px;height:7px"></span><span>${s.code}</span></div>
            <div class="db-std-txt">Проміжних DN: ${Math.max(0, state.largeIdx - i - 1)}</div>
            <div class="db-val-pill">Ø ${formatLength(s.od, unit, unit === "in" ? 2 : 1)}</div>
          </div>`);
        }
        rowsEl.innerHTML = items.length ? items.join("") : `<div style="padding:22px;text-align:center;color:#94a3b8;font-size:12px">Нічого не знайдено.</div>`;
        rowsEl.querySelectorAll("[data-idx]").forEach(el => {
          el.onclick = () => {
            state.isManual = false;
            state.smallIdx = Number(el.dataset.idx);
            snapCutToNearestStandard();
            pickerModal.classList.remove("open");
            updateUI();
          };
        });
      }
    }

    function openPicker(tab) {
      state.dbTab = state.isManual ? "manual" : tab;
      state.dbSearch = "";
      container.querySelector("#rc-db-search").value = "";
      const k = getGlobalState().unit === "in" ? 1 / 25.4 : 1;
      container.querySelector("#rc-man-d1").value = Number((state.mD1 * k).toFixed(2));
      container.querySelector("#rc-man-d2").value = Number((state.mD2 * k).toFixed(2));
      container.querySelector("#rc-man-h").value = Number((state.mH * k).toFixed(2));
      renderDB();
      pickerModal.classList.add("open");
    }

    host.attach(vpStage, {
      satinRepeat: [2.0, 2.2],
      onRestored: render3D
    });

    container.querySelector("#rc-slider").addEventListener("input", e => {
      const fRaw = parseFloat(e.target.value);
      const { D1, D2 } = getBounds();
      const stds = getIntermediateStandards(D1, D2, getGlobalState().std);
      let snappedOd = null;
      for (const s of stds) {
        if (Math.abs(fRaw - s.frac) <= 0.028) {
          snappedOd = s.od;
          break;
        }
      }
      state.cutOdMm = snappedOd !== null ? snappedOd : D1 - fRaw * (D1 - D2);
      updateUI();
    });

    vpStage.addEventListener("click", e => {
      const rect = vpStage.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      state.keepSide = clickX <= (lastCutPx || rect.width * 0.5) ? "large" : "small";
      updateUI();
    });

    container.querySelector("#rc-pick-large").onclick = () => openPicker("large");
    container.querySelector("#rc-pick-small").onclick = () => openPicker("small");
    container.querySelector("#rc-picker-close").onclick = () => pickerModal.classList.remove("open");
    pickerModal.onclick = e => {
      if (e.target === pickerModal) pickerModal.classList.remove("open");
    };

    pickerModal.querySelectorAll("[data-rc-unit]").forEach(b => {
      b.onclick = () => {
        setGlobalState({ unit: b.dataset.rcUnit });
        const k = b.dataset.rcUnit === "in" ? 1 / 25.4 : 1;
        container.querySelector("#rc-man-d1").value = Number((state.mD1 * k).toFixed(2));
        container.querySelector("#rc-man-d2").value = Number((state.mD2 * k).toFixed(2));
        container.querySelector("#rc-man-h").value = Number((state.mH * k).toFixed(2));
        renderDB();
      };
    });

    pickerModal.querySelectorAll("[data-rc-std]").forEach(b => {
      b.onclick = () => {
        state.isManual = false;
        setGlobalState({ std: b.dataset.rcStd });
        ensureIndices();
        snapCutToNearestStandard();
        renderDB();
        updateUI();
      };
    });

    pickerModal.querySelectorAll("[data-rc-tab]").forEach(b => {
      b.onclick = () => {
        state.dbTab = b.dataset.rcTab;
        renderDB();
      };
    });

    container.querySelector("#rc-db-search").addEventListener("input", e => {
      state.dbSearch = e.target.value;
      renderDB();
    });
    container.querySelector("#rc-db-search-clr").onclick = () => {
      state.dbSearch = "";
      container.querySelector("#rc-db-search").value = "";
      renderDB();
    };
    container.querySelector("#rc-man-apply").onclick = () => {
      const mult = getGlobalState().unit === "in" ? 25.4 : 1;
      const d1 = parseNum(container.querySelector("#rc-man-d1").value) * mult;
      const d2 = parseNum(container.querySelector("#rc-man-d2").value) * mult;
      const h = parseNum(container.querySelector("#rc-man-h").value) * mult;
      if (!(d1 > d2 && d2 > 0 && h > 0)) return;
      state.mD1 = d1;
      state.mD2 = d2;
      state.mH = h;
      state.isManual = true;
      snapCutToNearestStandard();
      pickerModal.classList.remove("open");
      updateUI();
    };

    toggleViewBtn.onclick = () => {
      state.viewMode = state.viewMode === "3d" ? "2d" : "3d";
      updateUI();
    };

    container.querySelector("#rc-btn-back").onclick = () => ctx.navigate("home");
    container.querySelector("#rc-btn-help").onclick = () =>
      ctx.helpModal.open({ title: "Довідка — Порізка переходу", bodyHtml: REDUCER_HELP_HTML });

    container.querySelector("#rc-edit-dt").onclick = () => {
      const r = compute();
      const { unit } = getGlobalState();
      const u = getUnitLabel(unit);
      const k = unit === "in" ? 1 / 25.4 : 1;
      container.querySelector("#rc-dt-title").textContent = `Точний Ø різу (${formatLength(r.D2, unit, 1)}–${formatLength(r.D1, unit, 1)} ${u})`;
      const dtInp = container.querySelector("#rc-dt-inp");
      dtInp.value = Number((r.Dt * k).toFixed(2));
      const qBox = container.querySelector("#rc-quick-dts");
      qBox.innerHTML = r.stds
        .map(
          s =>
            `<button class="qd-btn" data-qd="${s.od}">${s.code}<br><span style="font-size:9px;opacity:0.75">Ø${formatLength(s.od, unit, 1)}</span></button>`
        )
        .join("");
      qBox.querySelectorAll("[data-qd]").forEach(b => {
        b.onclick = () => {
          state.cutOdMm = parseFloat(b.dataset.qd);
          dtModal.classList.remove("open");
          updateUI();
        };
      });
      dtModal.classList.add("open");
      setTimeout(() => dtInp.focus(), 40);
    };
    container.querySelector("#rc-dt-cancel").onclick = () => dtModal.classList.remove("open");
    dtModal.onclick = e => {
      if (e.target === dtModal) dtModal.classList.remove("open");
    };
    container.querySelector("#rc-dt-apply").onclick = () => {
      const mult = getGlobalState().unit === "in" ? 25.4 : 1;
      const v = parseNum(container.querySelector("#rc-dt-inp").value) * mult;
      const { D1, D2 } = getBounds();
      if (Number.isFinite(v)) {
        state.cutOdMm = clamp(v, D2 + (D1 - D2) * 0.04, D1 - (D1 - D2) * 0.04);
      }
      dtModal.classList.remove("open");
      updateUI();
    };

    const onResize = () => {
      if (state.viewMode === "2d" && lastSolved) render2D(lastSolved);
      else render3D();
    };
    window.addEventListener("resize", onResize);
    const unsubGlobal = subscribeGlobalState(() => updateUI());

    updateUI();
    const rafId = requestAnimationFrame(() => updateUI());

    return {
      unmount() {
        cancelAnimationFrame(rafId);
        unsubGlobal();
        window.removeEventListener("resize", onResize);
        host.detach();
      }
    };
  }
};
