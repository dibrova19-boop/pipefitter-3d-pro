import * as THREE from "three";
import {
  createSeamlessBentSGeometry,
  createSeamlessBent90ZGeometry,
  createSeamlessBentTurn90Geometry
} from "../cad/hollowPipeGeo.js";
import { collectCloudPoints } from "../cad/viewportHost.js";
import { mountCalcLayout } from "../ui/calcLayout.js";
import {
  clamp,
  parseNum,
  formatLength,
  formatAngle,
  getUnitLabel
} from "../data/pipeDatabase.js";
import { getGlobalState, subscribeGlobalState } from "../core/state.js";
import {
  computeBentMaxR,
  solveBSpoolAlpha,
  solveBSpoolAH,
  solveBZ90Alpha,
  solveBZ90AH,
  solveBTurn90Alpha,
  solveBTurn90AH
} from "../solvers/offsets2dBent.js";

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

// =========================================================================
// КАНОНІЧНІ 3D-СЦЕНИ МОНОЛІТНИХ ГНУТИХ 2D-ТРУБ (БЕЗ ЗВАРНИХ ШВІВ НА ЗГИНАХ,
// ІЗ ФАСКАМИ 37.5° ЛИШЕ НА ДВОХ ВІДКРИТИХ ТОРЦЯХ)
// =========================================================================
function buildSceneBentS(host) {
  const D = 78.0;
  const R = 175.0;
  const wall = 4.2;
  const ar = 44.0 * D2R;
  const straightP = 215.0;
  const stubLen = 115.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const K = R * Math.tan(ar * 0.5);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);

  const built = createSeamlessBentSGeometry(D, wall, R, ar, straightP, stubLen, 42);
  host.group.add(
    new THREE.Mesh(built.geo, [host.mats.pipe, host.mats.rim, host.mats.bore, host.mats.bevel])
  );

  const V1 = new THREE.Vector3(K, 0, 0);
  const V2 = built.pE2Start.clone().addScaledVector(t1, K);
  const C1 = built.C1;
  const arcMidPt = new THREE.Vector3(
    C1.x + R * Math.sin(ar * 0.5),
    C1.y - R * Math.cos(ar * 0.5),
    0
  );

  const dInner = D * 0.5 + 38;
  const dOuter = dInner + 54;
  const aY = -(D * 0.5 + 56);
  const angR = 172;

  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = built.pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = built.pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const dim = {
    kind: "spool",
    V1,
    V2,
    C1,
    arcMidPt,
    pE1End: built.pE1End,
    pE2Start: built.pE2Start,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: new THREE.Vector3(V2.x, 0, 0),
    hTop: new THREE.Vector3(V2.x, V2.y, 0),
    hE1: V1.clone(),
    aL: new THREE.Vector3(V1.x, aY, 0),
    aR: new THREE.Vector3(V2.x, aY, 0),
    aE1: V1.clone(),
    aE2: new THREE.Vector3(V2.x, 0, 0),
    angO: V1,
    angR,
    angAxisEnd: V1.clone().addScaledVector(t1, angR + 30),
    angHorizEnd: new THREE.Vector3(V2.x + 12, 0, 0)
  };

  const extraPts = [
    tA.clone().addScaledVector(nUp, 24),
    tB.clone().addScaledVector(nUp, 24),
    dim.aL.clone().add(new THREE.Vector3(-8, -16, 0)),
    dim.aR.clone().add(new THREE.Vector3(8, -16, 0)),
    new THREE.Vector3(V2.x + 28, V2.y * 0.5, 0),
    C1.clone().add(new THREE.Vector3(-12, 12, 0))
  ];

  return { span: 660, dim, extraPts };
}

function buildSceneBentZ90(host) {
  const D = 82.0;
  const R = 148.0;
  const wall = 4.6;
  const ar = 44.0 * D2R;
  const straightP = 215.0;
  const stubLen = 128.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const K1 = R * Math.tan(ar * 0.5);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);

  const built = createSeamlessBent90ZGeometry(D, wall, R, ar, straightP, stubLen, 42);
  host.group.add(
    new THREE.Mesh(built.geo, [host.mats.pipe, host.mats.rim, host.mats.bore, host.mats.bevel])
  );

  const V1 = new THREE.Vector3(K1, 0, 0);
  const V2 = built.V2;
  const pOpenFace = built.pOpenFace;
  const C1 = built.C1;
  const arcMidPt = new THREE.Vector3(
    C1.x + R * Math.sin(ar * 0.5),
    C1.y - R * Math.cos(ar * 0.5),
    0
  );

  const dInner = D * 0.5 + 42;
  const dOuter = dInner + 56;
  const aY = -(D * 0.5 + 56);
  const angR = 178;

  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = built.pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = built.pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const dim = {
    kind: "z90",
    V1,
    V2,
    C1,
    arcMidPt,
    pOpenFace,
    pE1End: built.pE1End,
    pE2Start: built.pE2Start,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: new THREE.Vector3(V2.x, 0, pOpenFace.z),
    hTop: pOpenFace.clone(),
    hE1: V1.clone(),
    aL: new THREE.Vector3(V1.x, aY, 0),
    aR: new THREE.Vector3(V2.x, aY, 0),
    aE1: V1.clone(),
    aE2: new THREE.Vector3(V2.x, 0, pOpenFace.z),
    angO: V1,
    angR,
    angAxisEnd: V1.clone().addScaledVector(t1, angR + 30),
    angHorizEnd: new THREE.Vector3(V2.x + 12, 0, 0)
  };

  const extraPts = [
    tA.clone().addScaledVector(nUp, 24),
    tB.clone().addScaledVector(nUp, 24),
    dim.aL.clone().add(new THREE.Vector3(-8, -16, 0)),
    dim.aR.clone().add(new THREE.Vector3(8, -16, 0)),
    pOpenFace.clone().add(new THREE.Vector3(D * 0.65 + 22, D * 0.55, 0))
  ];

  return { span: 650, dim, extraPts };
}

function buildSceneBentTurn90(host) {
  const D = 78.0;
  const R = 152.0;
  const wall = 4.4;
  const ar = 48.0 * D2R;
  const straightP = 218.0;
  const stubLen = 118.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);

  const built = createSeamlessBentTurn90Geometry(D, wall, R, ar, straightP, stubLen, 42);
  host.group.add(
    new THREE.Mesh(built.geo, [host.mats.pipe, host.mats.rim, host.mats.bore, host.mats.bevel])
  );

  const V1 = built.V1;
  const V2 = built.V2;
  const C1 = built.C1;
  const arcMidPt = new THREE.Vector3(
    C1.x + R * Math.sin(ar * 0.5),
    C1.y - R * Math.cos(ar * 0.5),
    0
  );

  const dInner = D * 0.5 + 40;
  const dOuter = dInner + 56;
  const aY = -(D * 0.5 + 56);
  const angR = 172;
  const ang2R = 166;

  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = built.pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = built.pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const dim = {
    kind: "turn90",
    V1,
    V2,
    C1,
    arcMidPt,
    pE1End: built.pE1End,
    pE2Start: built.pE2Start,
    pTopEnd: built.pTopEnd,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: new THREE.Vector3(V2.x, 0, 0),
    hTop: V2.clone(),
    hE1: V1.clone(),
    aL: new THREE.Vector3(V1.x, aY, 0),
    aR: new THREE.Vector3(V2.x, aY, 0),
    aE1: V1.clone(),
    aE2: new THREE.Vector3(V2.x, 0, 0),
    angO: V1,
    angR,
    angAxisEnd: V1.clone().addScaledVector(t1, angR + 26),
    angHorizEnd: new THREE.Vector3(V2.x, 0, 0),
    ang2O: V2,
    ang2R,
    ang2VertEnd: new THREE.Vector3(V2.x, 0, 0),
    ang2AxisEnd: V2.clone().addScaledVector(t1, -(ang2R + 12))
  };

  const extraPts = [
    tA.clone().addScaledVector(nUp, 24),
    tB.clone().addScaledVector(nUp, 24),
    dim.aL.clone().add(new THREE.Vector3(-8, -16, 0)),
    dim.aR.clone().add(new THREE.Vector3(8, -16, 0)),
    new THREE.Vector3(V2.x + D * 0.5 + 26, V2.y, 0),
    built.pTopEnd.clone().add(new THREE.Vector3(D * 0.5, 12, 0))
  ];

  return { span: 650, dim, extraPts };
}

// =========================================================================
// ЄДИНА ФАБРИКА ЕКРАНІВ ГНУТИХ 2D-ОБВОДІВ (calcLayout + viewportHost)
// =========================================================================
function createBent2dModule(cfg) {
  const isAH = cfg.inputMode === "ah";

  return {
    id: cfg.id,
    title: cfg.title,
    tag: cfg.tag,
    description: cfg.description,

    mount(container, ctx) {
      const host = ctx.viewportHost;
      const state = {
        f1: "", // alpha або A
        H: "",
        R: "", // опційний CLR
        calculated: false,
        slide: 0,
        validationErr: ""
      };

      let yaw = 0;
      let pitch = 0.03;
      let zoom = 1.0;
      let sceneData = null;
      let cloudPoints = [];

      const siblingsHtml = cfg.siblings
        ? `<div class="mode-switch-pills">
            ${cfg.siblings
              .map(
                s =>
                  `<button class="mode-switch-pill ${s.id === cfg.id ? "active" : ""}" data-sib="${s.id}">${s.label}</button>`
              )
              .join("")}
          </div>`
        : "";

      const f1Label = isAH ? "Довжина A" : "Кут α°";
      const f1UnitAttr = isAH ? `data-utype="len"` : `data-utype="deg"`;
      const f1UnitInit = isAH ? "mm" : "°";

      const inputsHtml = `
        ${siblingsHtml}
        <div class="fld">
          <div class="fld-lbl">${f1Label}</div>
          <div class="inp-box" id="b2-box-f1">
            <input class="inp-field" id="b2-inp-f1" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
            <span class="inp-unit" ${f1UnitAttr}>${f1UnitInit}</span>
          </div>
        </div>
        <div class="fld">
          <div class="fld-lbl">Висота H</div>
          <div class="inp-box" id="b2-box-h">
            <input class="inp-field" id="b2-inp-h" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
            <span class="inp-unit" data-utype="len">mm</span>
          </div>
        </div>
        <div class="fld">
          <div class="fld-lbl fld-lbl-flex">
            <span>Радіус R</span>
            <span class="sub-std" id="b2-max-r">опц.</span>
          </div>
          <div class="inp-box" id="b2-box-r">
            <input class="inp-field" id="b2-inp-r" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
            <span class="inp-unit" data-utype="len">mm</span>
          </div>
        </div>
      `;

      const getActiveSlides = r => {
        if (!state.calculated) return cfg.inputSlides;
        const hasR = r ? r.hasR : parseNum(state.R) > 0;
        return hasR ? cfg.slidesWithR : cfg.slidesNoR;
      };

      const layout = mountCalcLayout(container, {
        title: cfg.shortTitle || cfg.title,
        inputsHtml,
        onBack: () => ctx.navigate("home"),
        onOpenCalc: () => ctx.sciCalc.open(),
        onHelp: () => openHelp(),
        onCalculate: () => runCalculate(),
        onClear: () => runClear(),
        onSlideStep: dir => {
          const r = compute();
          const slides = getActiveSlides(r);
          state.slide = (state.slide + dir + slides.length) % slides.length;
          updatePreviewCard(r);
        }
      });

      container.querySelectorAll("[data-sib]").forEach(btn => {
        btn.onclick = () => {
          const targetId = btn.dataset.sib;
          if (targetId && targetId !== cfg.id) ctx.navigate(targetId);
        };
      });

      const inpF1 = container.querySelector("#b2-inp-f1");
      const inpH = container.querySelector("#b2-inp-h");
      const inpR = container.querySelector("#b2-inp-r");
      const boxF1 = container.querySelector("#b2-box-f1");
      const boxH = container.querySelector("#b2-box-h");
      const boxR = container.querySelector("#b2-box-r");
      const maxREl = container.querySelector("#b2-max-r");

      function compute() {
        const unit = getGlobalState().unit;
        const toMm = v => (Number.isFinite(v) ? (unit === "in" ? v * 25.4 : v) : NaN);

        const raw1 = parseNum(state.f1);
        const rawH = parseNum(state.H);
        const rawR = parseNum(state.R);

        const H = toMm(rawH);
        const R = Number.isFinite(rawR) && rawR > 0 ? toMm(rawR) : NaN;
        const A_in = isAH ? toMm(raw1) : NaN;
        const alpha_in = !isAH ? raw1 : NaN;

        let maxR = NaN;
        if (isAH && Number.isFinite(A_in) && A_in > 0 && Number.isFinite(H) && H > 0) {
          maxR = computeBentMaxR(cfg.geomKind, Math.atan2(H, A_in), Math.hypot(A_in, H), H);
        } else if (
          !isAH &&
          Number.isFinite(alpha_in) &&
          alpha_in > 0 &&
          alpha_in < 90 &&
          Number.isFinite(H) &&
          H > 0
        ) {
          const ar = alpha_in * D2R;
          maxR = computeBentMaxR(cfg.geomKind, ar, H / Math.sin(ar), H);
        }

        if (!state.calculated) {
          return {
            calculated: false,
            hasR: Number.isFinite(R),
            alpha: alpha_in,
            beta: !isAH && Number.isFinite(alpha_in) ? 90 - alpha_in : NaN,
            A: A_in,
            H,
            R,
            maxR,
            err: state.validationErr || ""
          };
        }

        const solved = isAH
          ? cfg.solve({ A: A_in, H, R: Number.isFinite(R) ? R : undefined })
          : cfg.solve({ alpha: alpha_in, H, R: Number.isFinite(R) ? R : undefined });

        if (!solved.valid) {
          return {
            calculated: false,
            hasR: Number.isFinite(R),
            alpha: alpha_in,
            A: A_in,
            H,
            R,
            maxR,
            ...solved,
            err: solved.err || state.validationErr
          };
        }

        return {
          calculated: true,
          ...solved
        };
      }

      function buildDimensionsSvg(w, h, onlyKey, r) {
        if (!sceneData) return "";
        const d = sceneData.dim;
        const unit = getGlobalState().unit;
        const isMini = Boolean(onlyKey);
        const showRK = Boolean(r && r.calculated && r.hasR);
        const fs = isMini ? 12.4 : 12.0;
        const swMain = isMini ? 1.85 : 1.55;
        const idP = isMini ? "mn" : "vp";
        const mkSz = isMini ? 5.5 : 7;
        const mkMid = mkSz * 0.5;
        const mkEnd = mkSz - 1;

        const pr = v => host.projectPoint(v, w, h);

        const mkDef = (key, fill) =>
          `<marker id="${idP}_${key}S" markerWidth="${mkSz}" markerHeight="${mkSz}" refX="1" refY="${mkMid}" orient="auto"><path d="M${mkSz},0.5 L0,${mkMid} L${mkSz},${mkSz - 0.5} Z" fill="${fill}"/></marker>` +
          `<marker id="${idP}_${key}E" markerWidth="${mkSz}" markerHeight="${mkSz}" refX="${mkEnd}" refY="${mkMid}" orient="auto"><path d="M0,0.5 L${mkSz},${mkMid} L0,${mkSz - 0.5} Z" fill="${fill}"/></marker>`;

        let out = `<defs>
          ${mkDef("w", "#e2e8f0")}
          ${mkDef("y", "#f5b041")}
          ${mkDef("g", "#38c172")}
          ${mkDef("b", "#60a5fa")}
          ${mkDef("r", "#f05a5b")}
        </defs>`;

        const drawLine = (a, b, col, sw = 1.05, arr = "") => {
          const [x1, y1] = pr(a);
          const [x2, y2] = pr(b);
          const m = arr
            ? ` marker-start="url(#${idP}_${arr}S)" marker-end="url(#${idP}_${arr}E)"`
            : "";
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${m}/>`;
        };

        const lblAlong = (a, b, txt, col, offsetPx = -12, rotate = true, customFs = fs) => {
          const [x1, y1] = pr(a);
          const [x2, y2] = pr(b);
          const mx = (x1 + x2) * 0.5;
          const my = (y1 + y2) * 0.5;
          let ang = rotate ? Math.atan2(y2 - y1, x2 - x1) * R2D : 0;
          if (ang > 90) ang -= 180;
          if (ang < -90) ang += 180;
          const rad = ang * D2R;
          const tx = mx - Math.sin(rad) * offsetPx;
          const ty = my + Math.cos(rad) * offsetPx;
          return `<text class="dim-lbl" font-size="${customFs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${col}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${ang.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${txt}</text>`;
        };

        const show = k => !onlyKey || onlyKey === k;

        const tText = r && r.calculated ? `T = ${formatLength(r.T, unit)}` : "T";
        const aText = r && r.calculated ? `A = ${formatLength(r.A, unit)}` : "A";
        const hText = r && r.calculated ? `H = ${formatLength(r.H, unit)}` : "H";
        const pText = r && r.calculated && r.hasR ? `P = ${formatLength(r.P, unit)}` : "P";

        // 1. Міжвершинна осьова діагональ T (золота без R, біла коли показана P)
        if (show("T")) {
          const isPrimaryGold = !showRK || isMini;
          const col = isPrimaryGold ? "#f5b041" : "#e2e8f0";
          const arr = isPrimaryGold ? "y" : "w";
          const extCol = isPrimaryGold ? "rgba(245,176,65,0.52)" : "rgba(226,232,240,0.45)";
          out += drawLine(d.V1, d.tA, extCol, 0.95);
          out += drawLine(d.V2, d.tB, extCol, 0.95);
          out += drawLine(d.tA, d.tB, col, swMain + (isPrimaryGold ? 0.1 : 0), arr);
          out += lblAlong(d.tA, d.tB, isMini ? "T" : tText, col, -12, !isMini, isMini ? 13 : 13.2);
        }

        // 2. Вильоти K / K1 / K2 та пряма ділянка P (коли задано R або відповідний міні-слайд)
        if (d.kind === "spool") {
          if ((showRK && !isMini) || onlyKey === "K") {
            const kTxt = r && r.calculated && r.hasR ? `K = ${formatLength(r.K, unit)}` : "K";
            const kCol = isMini ? "#38c172" : "#e2e8f0";
            const kArr = isMini ? "g" : "w";
            out += drawLine(d.V1, d.k1A, "rgba(226,232,240,0.42)", 0.9);
            out += drawLine(d.pE1End, d.k1B, "rgba(226,232,240,0.46)", 0.9);
            out += drawLine(d.k1A, d.k1B, kCol, swMain, kArr);
            out += lblAlong(d.k1A, d.k1B, isMini ? "K" : kTxt, kCol, -12, true, isMini ? 12 : 10.5);

            out += drawLine(d.pE2Start, d.k2A, "rgba(226,232,240,0.46)", 0.9);
            out += drawLine(d.V2, d.k2B, "rgba(226,232,240,0.42)", 0.9);
            out += drawLine(d.k2A, d.k2B, kCol, swMain, kArr);
            out += lblAlong(d.k2A, d.k2B, isMini ? "K" : kTxt, kCol, -12, true, isMini ? 12 : 10.5);
          }
        } else {
          if ((showRK && !isMini) || onlyKey === "K1") {
            const k1Txt = r && r.calculated && r.hasR ? `K1 = ${formatLength(r.K1, unit)}` : "K1";
            const kCol = isMini ? "#38c172" : "#e2e8f0";
            const kArr = isMini ? "g" : "w";
            out += drawLine(d.V1, d.k1A, "rgba(226,232,240,0.42)", 0.9);
            out += drawLine(d.pE1End, d.k1B, "rgba(226,232,240,0.46)", 0.9);
            out += drawLine(d.k1A, d.k1B, kCol, swMain, kArr);
            out += lblAlong(d.k1A, d.k1B, isMini ? "K1" : k1Txt, kCol, -12, true, isMini ? 12 : 10.4);
          }
          if ((showRK && !isMini) || onlyKey === "K2") {
            const k2Sym = d.kind === "z90" ? "R" : "K2";
            const k2Txt =
              r && r.calculated && r.hasR ? `${k2Sym} = ${formatLength(r.K2, unit)}` : k2Sym;
            const kCol = isMini ? "#60a5fa" : "#e2e8f0";
            const kArr = isMini ? "b" : "w";
            out += drawLine(d.pE2Start, d.k2A, "rgba(226,232,240,0.46)", 0.9);
            out += drawLine(d.V2, d.k2B, "rgba(226,232,240,0.42)", 0.9);
            out += drawLine(d.k2A, d.k2B, kCol, swMain, kArr);
            out += lblAlong(d.k2A, d.k2B, isMini ? k2Sym : k2Txt, kCol, -12, true, isMini ? 12 : 10.4);
          }
        }

        if ((showRK && !isMini) || onlyKey === "P") {
          if (isMini) {
            out += drawLine(d.pE1End, d.pA, "rgba(245,176,65,0.55)", 0.95);
            out += drawLine(d.pE2Start, d.pB, "rgba(245,176,65,0.55)", 0.95);
          }
          out += drawLine(d.pA, d.pB, "#f5b041", swMain + 0.15, "y");
          out += lblAlong(d.pA, d.pB, isMini ? "P" : pText, "#f5b041", -12, true, 12.8);
        }

        // 3. Радіус R у міні-прев'ю
        if (onlyKey === "R") {
          const [cx, cy] = pr(d.C1);
          const [ax, ay] = pr(d.arcMidPt);
          out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="#60a5fa"/>`;
          out += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#60a5fa" stroke-width="${swMain}" marker-end="url(#${idP}_bE)"/>`;
          out += `<text class="dim-lbl" font-size="13" x="${((cx + ax) * 0.5 - 12).toFixed(1)}" y="${((cy + ay) * 0.5).toFixed(1)}" fill="#60a5fa" text-anchor="middle" dominant-baseline="middle">R</text>`;
        }

        // 4. Червона висота H (завжди вхідний розмір)
        if (show("H")) {
          out += drawLine(d.hE1, d.hBot, "rgba(240,90,91,0.56)", 1.0);
          out += drawLine(d.hBot, d.hTop, "#f05a5b", swMain, "r");
          const [hx1, hy1] = pr(d.hBot);
          const [hx2, hy2] = pr(d.hTop);
          const tx = Math.max(hx1, hx2) + (isMini ? 12 : 14);
          const ty = (hy1 + hy2) * 0.5;
          if (isMini) {
            out += `<text class="dim-lbl" font-size="13" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#f05a5b" text-anchor="middle" dominant-baseline="middle">H</text>`;
          } else {
            out += `<text class="dim-lbl" font-size="${fs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#f05a5b" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${tx.toFixed(1)} ${ty.toFixed(1)})">${hText}</text>`;
          }
        }

        // 5. Дуга кута α (червона в режимі α,H; біла розрахункова в режимі A,H)
        if (show("alpha")) {
          const aCol = isAH ? (isMini ? "#60a5fa" : "#f8fafc") : "#f05a5b";
          const aArr = isAH ? (isMini ? "b" : "w") : "r";
          const extCol = isAH ? "rgba(226,232,240,0.48)" : "rgba(240,90,91,0.52)";
          out += drawLine(d.angO, d.angAxisEnd, extCol, 0.95);
          if (isMini) out += drawLine(d.angO, d.angHorizEnd, extCol, 0.95);

          const v0 = new THREE.Vector3(1, 0, 0);
          const v1 = d.angAxisEnd.clone().sub(d.angO).normalize();
          const steps = 18;
          const pts = [];
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const dir = v0.clone().multiplyScalar(1 - f).addScaledVector(v1, f).normalize();
            pts.push(pr(d.angO.clone().addScaledVector(dir, d.angR)));
          }
          const pathD = pts
            .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
            .join(" ");
          out += `<path d="${pathD}" fill="none" stroke="${aCol}" stroke-width="${swMain}" marker-start="url(#${idP}_${aArr}S)" marker-end="url(#${idP}_${aArr}E)"/>`;

          const midDir = v0.clone().add(v1).normalize();
          const [lx, ly] = pr(d.angO.clone().addScaledVector(midDir, d.angR - (isMini ? 28 : 24)));
          const alphaLbl =
            isAH && !isMini && r && r.calculated ? `α = ${formatAngle(r.alpha)}` : "α";
          out += `<text class="dim-lbl" font-size="${isMini ? 13 : 11.8}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${aCol}" text-anchor="middle" dominant-baseline="middle">${alphaLbl}</text>`;
        }

        // 5б. Розрахункова дуга β для Повороту 90° (α + β = 90°)
        if (d.kind === "turn90" && show("beta")) {
          const bCol = isMini ? "#60a5fa" : "#f8fafc";
          const bArr = isMini ? "b" : "w";
          const v0 = d.ang2VertEnd.clone().sub(d.ang2O).normalize();
          const v1 = d.ang2AxisEnd.clone().sub(d.ang2O).normalize();
          if (isMini) {
            out += drawLine(d.ang2O, d.ang2VertEnd, "rgba(96,165,250,0.5)", 0.9);
            out += drawLine(d.ang2O, d.ang2AxisEnd, "rgba(96,165,250,0.5)", 0.9);
          }
          const steps = 16;
          const pts = [];
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const dir = v0.clone().multiplyScalar(1 - f).addScaledVector(v1, f).normalize();
            pts.push(pr(d.ang2O.clone().addScaledVector(dir, d.ang2R)));
          }
          const pathD = pts
            .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
            .join(" ");
          out += `<path d="${pathD}" fill="none" stroke="${bCol}" stroke-width="${swMain}" marker-start="url(#${idP}_${bArr}S)" marker-end="url(#${idP}_${bArr}E)"/>`;
          const midDir = v0.clone().add(v1).normalize();
          const [bx, by] = pr(d.ang2O.clone().addScaledVector(midDir, d.ang2R - 24));
          const betaLbl = !isMini && r && r.calculated ? `β = ${formatAngle(r.beta)}` : "β";
          out += `<text class="dim-lbl" font-size="${isMini ? 13 : 11.4}" x="${bx.toFixed(1)}" y="${by.toFixed(1)}" fill="${bCol}" text-anchor="middle" dominant-baseline="middle">${betaLbl}</text>`;
        }

        // 6. Нижня довжина A між вершинами V1..V2 (червона в режимі A,H; біла в режимі α,H)
        if (show("A")) {
          const col = isAH ? "#f05a5b" : isMini ? "#60a5fa" : "#e2e8f0";
          const arr = isAH ? "r" : isMini ? "b" : "w";
          const extCol = isAH ? "rgba(240,90,91,0.54)" : "rgba(226,232,240,0.52)";
          out += drawLine(d.aE1, d.aL, extCol, 0.95);
          out += drawLine(d.aE2, d.aR, extCol, 0.95);
          out += drawLine(d.aL, d.aR, col, swMain, arr);
          const [ax1, ay1] = pr(d.aL);
          const [ax2, ay2] = pr(d.aR);
          const mx = (ax1 + ax2) * 0.5;
          const my = (ay1 + ay2) * 0.5 - 11;
          out += `<text class="dim-lbl" font-size="${fs}" x="${mx.toFixed(1)}" y="${my.toFixed(1)}" fill="${isAH ? "#f05a5b" : isMini ? "#60a5fa" : "#f8fafc"}" text-anchor="middle" dominant-baseline="middle">${isMini ? "A" : aText}</text>`;
        }

        return out;
      }

      function renderMain(r) {
        if (!host.ok || !cloudPoints.length) return;
        const w = Math.max(120, layout.vpBox.clientWidth);
        const h = Math.max(120, layout.vpBox.clientHeight);
        const res = host.renderOrtho(w, h, cloudPoints, { yaw, pitch, zoom, pad: 1.035 });
        if (!res) return;
        layout.vpSvg.setAttribute("viewBox", `0 0 ${res.w} ${res.h}`);
        layout.vpSvg.innerHTML = buildDimensionsSvg(res.w, res.h, null, r || compute());
      }

      function renderStaticSnapshot(onlyKey, r) {
        if (!host.ok || !cloudPoints.length) return null;
        const mw = Math.max(180, layout.previewStage.clientWidth || 220);
        const mh = Math.max(126, layout.previewStage.clientHeight || 138);
        const snap = host.captureOrthoSnapshot(mw, mh, cloudPoints, {
          yaw: 0,
          pitch: 0.02,
          zoom: 1.0,
          pad: 1.12
        });
        if (!snap) return null;
        const svg = buildDimensionsSvg(snap.w, snap.h, onlyKey, r);
        renderMain(r);
        return { img: snap.img, svg, w: snap.w, h: snap.h };
      }

      function buildSummaryHtml(r, unit, u) {
        if (!r.hasR) {
          const line2 = isAH
            ? `<div class="sum-line big"><span class="v-white">α = ${formatAngle(r.alpha)}</span></div>`
            : `<div class="sum-line big"><span class="v-white">A = ${formatLength(r.A, unit)} ${u}</span></div>`;
          const line3 =
            cfg.geomKind === "turn90"
              ? `<div class="sum-line"><span class="k">2-й згин β</span><span class="v-sky">${formatAngle(r.beta)}</span></div>`
              : "";
          return `<div class="summary-panel">
            <div class="sum-line big"><span class="v-gold">T = ${formatLength(r.T, unit)} ${u}</span></div>
            ${line2}
            ${line3}
          </div>`;
        }

        const kRow =
          cfg.geomKind === "spool"
            ? `<div class="sum-line"><span class="k">Виліт K / Дуга</span><span class="v-green">${formatLength(r.K, unit)} / ${formatLength(r.Larc, unit)}</span></div>`
            : `<div class="sum-line"><span class="k">Виліт K1 / K2</span><span class="v-green">${formatLength(r.K1, unit)} / ${formatLength(r.K2, unit)}</span></div>`;

        const extraRow = isAH
          ? `<div class="sum-line"><span class="k">Кут α${cfg.geomKind === "turn90" ? " / β" : ""}</span><span class="v-white">${formatAngle(r.alpha)}${cfg.geomKind === "turn90" ? ` / ${formatAngle(r.beta)}` : ""}</span></div>`
          : `<div class="sum-line"><span class="k">Довжина A</span><span class="v-white">${formatLength(r.A, unit)} ${u}</span></div>`;

        return `<div class="summary-panel">
          <div class="sum-line"><span class="k">Осьова T</span><span class="v-white">${formatLength(r.T, unit)} ${u}</span></div>
          <div class="sum-line"><span class="k">Пряма P</span><span class="v-gold">${formatLength(r.P, unit)} ${u}</span></div>
          ${kRow}
          <div class="sum-divider"></div>
          ${extraRow}
          <div class="sum-line"><span class="k">Заготовка L</span><span class="v-sky">${formatLength(r.Ldev, unit)} ${u}</span></div>
        </div>`;
      }

      function updatePreviewCard(r) {
        const unit = getGlobalState().unit;
        const u = getUnitLabel(unit);
        const slides = getActiveSlides(r);
        state.slide = clamp(state.slide, 0, slides.length - 1);
        const key = slides[state.slide] || slides[0];

        if (key === "summary" && r.calculated) {
          layout.previewStage.innerHTML = buildSummaryHtml(r, unit, u);
          if (!r.hasR) {
            layout.previewReadout.innerHTML = `<span style="color:#94a3b8">Між вершинами</span><span style="color:#f05a5b">α = ${formatAngle(r.alpha)}</span>`;
          } else {
            layout.previewReadout.innerHTML = `<span style="color:#94a3b8">Виграш згинів</span><span style="color:#60a5fa">${formatLength(r.gain, unit)} ${u}</span>`;
          }
        } else {
          const meta = {
            alpha: {
              title: "Кут α",
              val: Number.isFinite(r.alpha) ? formatAngle(r.alpha) : "—",
              col: isAH ? "#f8fafc" : "#f05a5b"
            },
            beta: {
              title: "Кут β",
              val: Number.isFinite(r.beta) ? formatAngle(r.beta) : "—",
              col: "#60a5fa"
            },
            H: {
              title: "Висота H",
              val: Number.isFinite(r.H) ? `${formatLength(r.H, unit)} ${u}` : "—",
              col: "#f05a5b"
            },
            A: {
              title: "Довжина A",
              val: Number.isFinite(r.A) ? `${formatLength(r.A, unit)} ${u}` : "—",
              col: isAH ? "#f05a5b" : "#60a5fa"
            },
            R: {
              title: "Радіус R",
              val: Number.isFinite(r.R) ? `${formatLength(r.R, unit)} ${u}` : "опційно",
              col: "#60a5fa"
            },
            T: { title: "Осьова T", val: `${formatLength(r.T, unit)} ${u}`, col: "#f5b041" },
            P: { title: "Пряма P", val: `${formatLength(r.P, unit)} ${u}`, col: "#f5b041" },
            K: { title: "Виліт K", val: `${formatLength(r.K, unit)} ${u}`, col: "#38c172" },
            K1: { title: "Виліт K1", val: `${formatLength(r.K1, unit)} ${u}`, col: "#38c172" },
            K2: {
              title: cfg.geomKind === "z90" ? "Виліт R (90°)" : "Виліт K2",
              val: `${formatLength(r.K2, unit)} ${u}`,
              col: "#60a5fa"
            }
          };
          const info = meta[key] || meta.H;
          const snap = renderStaticSnapshot(key, r);
          if (snap) {
            layout.previewStage.innerHTML = `<img src="${snap.img}" alt="${info.title}" /><svg class="mini-overlay" viewBox="0 0 ${snap.w} ${snap.h}">${snap.svg}</svg>`;
          }
          layout.previewReadout.innerHTML = `<span style="color:#94a3b8">${info.title}</span><span style="color:${info.col}">${info.val}</span>`;
        }

        layout.carDots.innerHTML = slides
          .map((_, i) => `<div class="nav-dot ${i === state.slide ? "active" : ""}" data-s="${i}"></div>`)
          .join("");
        layout.carDots.querySelectorAll("[data-s]").forEach(d => {
          d.onclick = () => {
            state.slide = Number(d.dataset.s);
            updatePreviewCard(compute());
          };
        });
      }

      function updateAll() {
        const unit = getGlobalState().unit;
        const uLbl = getUnitLabel(unit);
        container.querySelectorAll('[data-utype="len"]').forEach(el => {
          el.textContent = uLbl;
        });

        const r = compute();
        if (maxREl) {
          maxREl.textContent = Number.isFinite(r.maxR)
            ? `≤ ${formatLength(r.maxR, unit, unit === "in" ? 2 : 0)}`
            : "опц.";
        }

        layout.setError(r.err);
        renderMain(r);
        updatePreviewCard(r);
      }

      function runCalculate() {
        state.f1 = inpF1.value.trim();
        state.H = inpH.value.trim();
        state.R = inpR.value.trim();

        const v1 = parseNum(state.f1);
        const vH = parseNum(state.H);
        const vR = state.R === "" ? NaN : parseNum(state.R);

        if (!isAH && (!Number.isFinite(v1) || v1 <= 0 || v1 >= 90)) {
          state.calculated = false;
          state.validationErr = "Введіть коректний кут α° (від 0,5 до 89,5°).";
          state.slide = 0;
          updateAll();
          return;
        }
        if (isAH && (!Number.isFinite(v1) || v1 <= 0)) {
          state.calculated = false;
          state.validationErr = "Введіть коректну довжину A (> 0).";
          state.slide = 0;
          updateAll();
          return;
        }
        if (!Number.isFinite(vH) || vH <= 0) {
          state.calculated = false;
          state.validationErr = "Введіть коректну висоту H (> 0).";
          state.slide = 1;
          updateAll();
          return;
        }
        if (state.R !== "" && (!Number.isFinite(vR) || vR <= 0)) {
          state.calculated = false;
          state.validationErr = "Радіус гнуття R має бути > 0 (або залиште порожнім).";
          state.slide = 2;
          updateAll();
          return;
        }

        state.validationErr = "";
        state.calculated = true;
        state.slide = 0;
        yaw = 0;
        pitch = 0.03;
        zoom = 1.0;
        updateAll();
      }

      function runClear() {
        state.f1 = "";
        state.H = "";
        state.R = "";
        state.calculated = false;
        state.validationErr = "";
        state.slide = 0;
        inpF1.value = "";
        inpH.value = "";
        inpR.value = "";
        yaw = 0;
        pitch = 0.03;
        zoom = 1.0;
        updateAll();
      }

      function openHelp() {
        const r = compute();
        const unit = getGlobalState().unit;
        const u = getUnitLabel(unit);
        ctx.helpModal.open({
          title: `Довідка — ${cfg.shortTitle}`,
          bodyHtml: cfg.buildHelpHtml(r, unit, u)
        });
      }

      // ── Жести обертання / зуму / 2× тап ──
      let drag = null;
      let pinch = 0;
      let lastTap = 0;

      const onDown = e => {
        if (e.touches && e.touches.length === 2) {
          pinch = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          drag = null;
        } else {
          const pt = e.touches ? e.touches[0] : e;
          const now = Date.now();
          if (now - lastTap < 280) {
            yaw = 0;
            pitch = 0.03;
            zoom = 1.0;
            renderMain();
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
          const nd = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          zoom = clamp(zoom * (nd / pinch), 0.55, 2.8);
          pinch = nd;
          renderMain();
          return;
        }
        if (!drag) return;
        if (e.cancelable) e.preventDefault();
        const pt = e.touches ? e.touches[0] : e;
        yaw = drag.yaw - (pt.clientX - drag.x) * 0.008;
        pitch = clamp(drag.pitch + (pt.clientY - drag.y) * 0.008, -1.35, 1.35);
        renderMain();
      };

      const onUp = () => {
        drag = null;
        pinch = 0;
      };

      const onWheel = e => {
        e.preventDefault();
        zoom = clamp(zoom * (e.deltaY > 0 ? 0.92 : 1.08), 0.55, 2.8);
        renderMain();
      };

      const onResize = () => renderMain();

      host.attach(layout.vpBox, {
        satinRepeat: [1.6, 1.55],
        onRestored: () => renderMain()
      });

      sceneData = cfg.buildScene(host);
      host.setBumpScaleForSpan(sceneData.span);
      cloudPoints = collectCloudPoints(host.group, sceneData.extraPts, 6);

      host.canvas.addEventListener("mousedown", onDown);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      host.canvas.addEventListener("touchstart", onDown, { passive: true });
      host.canvas.addEventListener("touchmove", onMove, { passive: false });
      host.canvas.addEventListener("touchend", onUp);
      host.canvas.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("resize", onResize);

      const bindInp = (inp, box, slideKey, setter) => {
        inp.addEventListener("focus", () => {
          box.classList.add("focused");
          const r = compute();
          const si = getActiveSlides(r).indexOf(slideKey);
          if (si >= 0) state.slide = si;
          updatePreviewCard(r);
        });
        inp.addEventListener("blur", () => box.classList.remove("focused"));
        inp.addEventListener("input", () => {
          setter(inp.value);
          state.calculated = false;
          state.validationErr = "";
          state.slide = cfg.inputSlides.indexOf(slideKey);
          updateAll();
        });
      };

      bindInp(inpF1, boxF1, isAH ? "A" : "alpha", v => {
        state.f1 = v;
      });
      bindInp(inpH, boxH, "H", v => {
        state.H = v;
      });
      bindInp(inpR, boxR, "R", v => {
        state.R = v;
      });

      const unsubGlobal = subscribeGlobalState(() => updateAll());

      updateAll();
      const rafId = requestAnimationFrame(() => updateAll());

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
}

// 1. Гнутий S-обвід (α, H)
export const bSpoolAlphaModule = createBent2dModule({
  id: "b-spool-alpha",
  tag: "Обводи 2D · Гнуті",
  title: "Гнутий S-обвід (α, H)",
  shortTitle: "Гнутий S-обвід (α, H)",
  description: "Паралельний S-обвід на суцільній трубі за кутом α°, висотою H та опційним R трубогиба.",
  geomKind: "spool",
  inputMode: "alpha",
  siblings: [
    { id: "b-spool-alpha", label: "α, H" },
    { id: "b-spool-ah", label: "A, H" }
  ],
  inputSlides: ["alpha", "H", "R"],
  slidesNoR: ["summary", "T", "A"],
  slidesWithR: ["summary", "T", "P", "K", "A", "R"],
  solve: solveBSpoolAlpha,
  buildScene: buildSceneBentS,
  buildHelpHtml: (r, unit, u) => `
    <div>Паралельний гнутий S-обвід на суцільній трубі без зварних швів за кутом <b>α°</b> та висотою зміщення <b>H</b> (опційний радіус матриці CLR <b>R</b>).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">T = H / sin(α) · A = H / tan(α)</span>
      <span class="help-formula">K = R·tan(α/2) · P = T − 2K · L = P + 2·R·α</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>T = <b class="amber">${formatLength(r.T, unit)} ${u}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div>
           ${r.hasR ? `<div>P = <b class="amber">${formatLength(r.P, unit)} ${u}</b> · Заготовка L = <b>${formatLength(r.Ldev, unit)} ${u}</b></div>` : ""}</div>`
        : ""
    }
  `
});

// 2. Гнутий S-обвід (A, H)
export const bSpoolAHModule = createBent2dModule({
  id: "b-spool-ah",
  tag: "Обводи 2D · Гнуті",
  title: "Гнутий S-обвід (A, H)",
  shortTitle: "Гнутий S-обвід (A, H)",
  description: "Паралельний гнутий S-обвід за міжвершинними габаритами A та H (опційний R трубогиба).",
  geomKind: "spool",
  inputMode: "ah",
  siblings: [
    { id: "b-spool-alpha", label: "α, H" },
    { id: "b-spool-ah", label: "A, H" }
  ],
  inputSlides: ["A", "H", "R"],
  slidesNoR: ["summary", "T", "alpha"],
  slidesWithR: ["summary", "T", "P", "K", "alpha", "R"],
  solve: solveBSpoolAH,
  buildScene: buildSceneBentS,
  buildHelpHtml: (r, unit, u) => `
    <div>Паралельний гнутий S-обвід за відстанню між вершинами згинів <b>A</b> та висотою <b>H</b>.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">T = √(A² + H²) · α = arctan(H / A)</span>
      <span class="help-formula">K = R·tan(α/2) · P = T − 2K · L = P + 2·R·α</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha)}</b> · T = <b class="amber">${formatLength(r.T, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 3. Гнутий обвід + 90° у +Z (α, H)
export const bZ90AlphaModule = createBent2dModule({
  id: "b-z90-alpha",
  tag: "Обводи 2D · Гнуті",
  title: "Гнутий обвід + 90° у +Z (α, H)",
  shortTitle: "Гнутий + 90° у +Z (α, H)",
  description: "Суцільна гнута труба: 1-й згин α° у площині + 2-й згин 90° у +Z (на глядача).",
  geomKind: "z90",
  inputMode: "alpha",
  siblings: [
    { id: "b-z90-alpha", label: "α, H" },
    { id: "b-z90-ah", label: "A, H" }
  ],
  inputSlides: ["alpha", "H", "R"],
  slidesNoR: ["summary", "T", "A"],
  slidesWithR: ["summary", "T", "P", "K1", "K2", "A", "R"],
  solve: solveBZ90Alpha,
  buildScene: buildSceneBentZ90,
  buildHelpHtml: (r, unit, u) => `
    <div>Суцільний гнутий обвід із 1-м згином <b>α°</b> та 2-м згином <b>90° у +Z</b> (без скручування).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">T = H / sin(α) · A = H / tan(α)</span>
      <span class="help-formula">K1 = R·tan(α/2) · K2 = R · P = T − K1 − R</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>T = <b class="amber">${formatLength(r.T, unit)} ${u}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 4. Гнутий обвід + 90° у +Z (A, H)
export const bZ90AHModule = createBent2dModule({
  id: "b-z90-ah",
  tag: "Обводи 2D · Гнуті",
  title: "Гнутий обвід + 90° у +Z (A, H)",
  shortTitle: "Гнутий + 90° у +Z (A, H)",
  description: "Суцільна гнута труба з виходом 90° у +Z за міжвершинними розмірами A та H.",
  geomKind: "z90",
  inputMode: "ah",
  siblings: [
    { id: "b-z90-alpha", label: "α, H" },
    { id: "b-z90-ah", label: "A, H" }
  ],
  inputSlides: ["A", "H", "R"],
  slidesNoR: ["summary", "T", "alpha"],
  slidesWithR: ["summary", "T", "P", "K1", "K2", "alpha", "R"],
  solve: solveBZ90AH,
  buildScene: buildSceneBentZ90,
  buildHelpHtml: (r, unit, u) => `
    <div>Суцільний гнутий обвід + 90° у +Z за відомими розмірами <b>A</b> та <b>H</b>.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">T = √(A² + H²) · α = arctan(H / A)</span>
      <span class="help-formula">K1 = R·tan(α/2) · K2 = R · P = T − K1 − R</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha)}</b> · T = <b class="amber">${formatLength(r.T, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 5. Гнутий поворот 90° (α, H)
export const bTurn90AlphaModule = createBent2dModule({
  id: "b-turn90-alpha",
  tag: "Обводи 2D · Гнуті",
  title: "Гнутий поворот 90° (α, H)",
  shortTitle: "Гнутий поворот 90° (α, H)",
  description: "Плавний поворот траси на 90° двома згинами α° та β = 90° − α° на суцільній трубі.",
  geomKind: "turn90",
  inputMode: "alpha",
  siblings: [
    { id: "b-turn90-alpha", label: "α, H" },
    { id: "b-turn90-ah", label: "A, H" }
  ],
  inputSlides: ["alpha", "H", "R"],
  slidesNoR: ["summary", "T", "A", "beta"],
  slidesWithR: ["summary", "T", "P", "K1", "K2", "A", "beta", "R"],
  solve: solveBTurn90Alpha,
  buildScene: buildSceneBentTurn90,
  buildHelpHtml: (r, unit, u) => `
    <div>Гнутий поворот на 90° у площині через два згини <b>α°</b> та <b>β = 90° − α°</b>.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">β = 90° − α · T = H / sin(α) · A = H / tan(α)</span>
      <span class="help-formula">K1 = R·tan(α/2) · K2 = R·tan(β/2) · P = T − K1 − K2</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>β = <b class="amber">${formatAngle(r.beta)}</b> · T = <b class="amber">${formatLength(r.T, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 6. Гнутий поворот 90° (A, H)
export const bTurn90AHModule = createBent2dModule({
  id: "b-turn90-ah",
  tag: "Обводи 2D · Гнуті",
  title: "Гнутий поворот 90° (A, H)",
  shortTitle: "Гнутий поворот 90° (A, H)",
  description: "Гнутий поворот на 90° (α + β = 90°) за міжвершинними розмірами A та H.",
  geomKind: "turn90",
  inputMode: "ah",
  siblings: [
    { id: "b-turn90-alpha", label: "α, H" },
    { id: "b-turn90-ah", label: "A, H" }
  ],
  inputSlides: ["A", "H", "R"],
  slidesNoR: ["summary", "T", "alpha", "beta"],
  slidesWithR: ["summary", "T", "P", "K1", "K2", "alpha", "beta", "R"],
  solve: solveBTurn90AH,
  buildScene: buildSceneBentTurn90,
  buildHelpHtml: (r, unit, u) => `
    <div>Гнутий поворот на 90° за відомими міжвершинними координатами <b>A</b> та <b>H</b>.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">T = √(A² + H²) · α = arctan(H / A) · β = 90° − α</span>
      <span class="help-formula">K1 = R·tan(α/2) · K2 = R·tan(β/2) · P = T − K1 − K2</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha)}</b> · β = <b class="amber">${formatAngle(r.beta)}</b> · T = <b>${formatLength(r.T, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});
