import * as THREE from "three";
import { createHollowCylinder, createHollowElbow } from "../cad/hollowPipeGeo.js";
import { collectCloudPoints } from "../cad/viewportHost.js";
import { mountCalcLayout } from "../ui/calcLayout.js";
import {
  clamp,
  parseNum,
  formatLength,
  formatNumber,
  getUnitLabel
} from "../data/pipeDatabase.js";
import { getGlobalState, subscribeGlobalState } from "../core/state.js";
import { solveWStype } from "../solvers/wStypeSolver.js";

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

const INPUT_SLIDES = ["alpha", "H", "dn"];
const ALL_SLIDES = ["alpha", "H", "dn", "P", "T", "K", "R", "A", "arcs"];

function svgArcDiagram(r) {
  const a = clamp(r.alpha, 5, 90);
  const cx = 148;
  const cy = 114;
  const rOut = 92;
  const rMid = 66;
  const rIn = 40;
  const pt = (rad, deg) => [cx - rad * Math.cos(deg * D2R), cy - rad * Math.sin(deg * D2R)];
  const [xo, yo] = pt(rOut, a);
  const [xm, ym] = pt(rMid, a);
  const [xi, yi] = pt(rIn, a);
  const bg = rad => `M${cx - rad},${cy} A${rad},${rad} 0 0,1 ${cx},${cy - rad}`;

  return `<svg class="arc-svg" viewBox="0 0 185 130">
    <defs>
      <marker id="arR" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#f05a5b"/></marker>
      <marker id="arG" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#38c172"/></marker>
      <marker id="arB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60a5fa"/></marker>
    </defs>
    <path d="${bg(rOut)}" fill="none" stroke="#334863" stroke-width="1.2"/>
    <path d="${bg(rMid)}" fill="none" stroke="#334863" stroke-width="1"/>
    <path d="${bg(rIn)}"  fill="none" stroke="#334863" stroke-width="1.2"/>
    <path d="M${cx - rOut},${cy} A${rOut},${rOut} 0 0,1 ${xo.toFixed(1)},${yo.toFixed(1)} L${xi.toFixed(1)},${yi.toFixed(1)} A${rIn},${rIn} 0 0,0 ${cx - rIn},${cy} Z" fill="rgba(148,163,184,0.16)"/>
    <path d="M${cx - rOut},${cy} A${rOut},${rOut} 0 0,1 ${xo.toFixed(1)},${yo.toFixed(1)}" fill="none" stroke="#f05a5b" stroke-width="2.6" marker-end="url(#arR)"/>
    <path d="M${cx - rMid},${cy} A${rMid},${rMid} 0 0,1 ${xm.toFixed(1)},${ym.toFixed(1)}" fill="none" stroke="#38c172" stroke-width="2.2" marker-end="url(#arG)"/>
    <path d="M${cx - rIn},${cy}  A${rIn},${rIn}   0 0,1 ${xi.toFixed(1)},${yi.toFixed(1)}" fill="none" stroke="#60a5fa" stroke-width="2.2" marker-end="url(#arB)"/>
    <line x1="${cx - rOut}" y1="${cy}" x2="${cx - rIn}" y2="${cy}" stroke="#f8fafc" stroke-width="1.4"/>
    <line x1="${xo.toFixed(1)}" y1="${yo.toFixed(1)}" x2="${xi.toFixed(1)}" y2="${yi.toFixed(1)}" stroke="#f8fafc" stroke-width="1.5"/>
    <text x="155" y="102" font-size="13" font-weight="800" font-style="italic" fill="#f8fafc" font-family="JetBrains Mono,monospace">${a.toFixed(0)}°</text>
  </svg>`;
}

export const wStypeModule = {
  id: "w-stype",
  tag: "Еталон №01 · Обвід 2D",
  title: "Обвід 2D: w-stype",
  description: "Котушка + 90° у +Z, інтерактивне 3D-прев'ю з активним розміром, чистий 3D-в'юпорт і база труб.",

  mount(container, ctx) {
    const host = ctx.viewportHost;

    // Поля порожні за замовчуванням — Anti-Frankenstein Contract
    const state = {
      pipe: null,
      alpha: "",
      H: "",
      slide: 0,
      calculated: false,
      validationErr: ""
    };

    const getActiveSlides = () => (state.calculated ? ALL_SLIDES : INPUT_SLIDES);

    let dim = null;
    let cloudPoints = [];
    let yaw = 0;
    let pitch = 0.05;
    let zoom = 1.0;

    const layout = mountCalcLayout(container, {
      title: "",
      inputsHtml: `
        <div class="fld">
          <label class="fld-lbl" for="ws-inp-alpha">Кут α°</label>
          <div class="inp-box" id="ws-box-alpha">
            <input class="inp-field" id="ws-inp-alpha" type="text" inputmode="decimal" value="" placeholder="—" />
            <span class="inp-unit">°</span>
          </div>
        </div>

        <div class="fld">
          <label class="fld-lbl" for="ws-inp-h">Висота H</label>
          <div class="inp-box" id="ws-box-h">
            <input class="inp-field" id="ws-inp-h" type="text" inputmode="decimal" value="" placeholder="—" />
            <span class="inp-unit" id="ws-unit-h">mm</span>
          </div>
        </div>

        <div class="fld">
          <span class="fld-lbl">Труба</span>
          <button class="wstype-pipe-btn" id="ws-btn-pipe">
            <span class="pipe-select-txt is-empty" id="ws-pipe-od">Оберіть трубу</span>
            <span class="pipe-select-chev">⌄</span>
          </button>
        </div>
      `,
      onBack: () => ctx.navigate("home"),
      onOpenCalc: () => ctx.sciCalc.open(),
      onHelp: openHelp,
      onCalculate: runCalculate,
      onClear: runClear,
      onSlideStep: dir => {
        const slides = getActiveSlides();
        state.slide = (state.slide + dir + slides.length) % slides.length;
        updatePreviewCard(computeState());
      }
    });

    const inpAlpha = container.querySelector("#ws-inp-alpha");
    const inpH = container.querySelector("#ws-inp-h");
    const boxAlpha = container.querySelector("#ws-box-alpha");
    const boxH = container.querySelector("#ws-box-h");
    const unitHEl = container.querySelector("#ws-unit-h");
    const pipeOdEl = container.querySelector("#ws-pipe-od");

    function computeState() {
      const unit = getGlobalState().unit;
      const p = state.pipe;
      const alphaRaw = parseNum(state.alpha);
      const hInput = parseNum(state.H);
      const hMm = Number.isFinite(hInput) ? (unit === "in" ? hInput * 25.4 : hInput) : NaN;

      if (!state.calculated || !p || !Number.isFinite(alphaRaw) || !Number.isFinite(hMm)) {
        return {
          calculated: false,
          p,
          D: p ? p.od : NaN,
          R: p ? p.r : NaN,
          wall: p ? p.wall : NaN,
          alpha: alphaRaw,
          H: hMm,
          K: NaN,
          T: NaN,
          P: NaN,
          A: NaN,
          arcOut: NaN,
          arcMid: NaN,
          arcIn: NaN,
          err: state.validationErr || ""
        };
      }

      const res = solveWStype({
        od: p.od,
        r: p.r,
        wall: p.wall,
        alpha: alphaRaw,
        H: hMm
      });

      if (!res.valid) {
        return {
          calculated: false,
          p,
          D: p.od,
          R: p.r,
          wall: p.wall,
          alpha: alphaRaw,
          H: hMm,
          K: NaN,
          T: NaN,
          P: NaN,
          A: NaN,
          arcOut: NaN,
          arcMid: NaN,
          arcIn: NaN,
          err: res.err
        };
      }

      return { calculated: true, p, ...res };
    }

    function addPipeMesh(pA, pB, od, wall) {
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();
      if (len < 0.5) return;
      const geo = createHollowCylinder(len, od, wall, 40, { bevelStart: true, bevelEnd: true });
      const mesh = new THREE.Mesh(geo, [
        host.mats.pipe,
        host.mats.rim,
        host.mats.bore,
        host.mats.bevel
      ]);
      mesh.position.copy(pA).addScaledVector(dir, 0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      host.group.add(mesh);
    }

    function addWeldGroove(pos, dir, od, wall = 4.2) {
      const bevDepth = Math.min(wall * 0.68, od * 0.052);
      const rootR = od * 0.5 - bevDepth + 0.18;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rootR, Math.max(0.55, od * 0.0085), 10, 36),
        host.mats.seam
      );
      ring.position.copy(pos);
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize());
      host.group.add(ring);
    }

    function buildCanonicalGeometry() {
      if (!host.ok) return;
      host.clearGeometry();

      // Канонічні пропорції деталі (D / R ≈ 0.74–0.80)
      const D = 76.1;
      const R = 95.0;
      const wall = 4.2;
      const ar = 58 * D2R;
      const K = R * Math.tan(ar * 0.5);
      const safeP = 370;
      const stubLen = 122;

      const vIn = new THREE.Vector3(1, 0, 0);
      const t1 = new THREE.Vector3(Math.cos(ar), Math.sin(ar), 0);
      const nUp = new THREE.Vector3(-Math.sin(ar), Math.cos(ar), 0);

      const pStubStart = new THREE.Vector3(-stubLen, 0, 0);
      const pE1Start = new THREE.Vector3(0, 0, 0);
      const V1 = new THREE.Vector3(K, 0, 0);
      const C1 = new THREE.Vector3(0, R, 0);
      const pE1End = new THREE.Vector3(R * Math.sin(ar), R * (1 - Math.cos(ar)), 0);

      const pE2Start = pE1End.clone().addScaledVector(t1, safeP);
      const V2 = pE2Start.clone().addScaledVector(t1, R);
      const C2 = pE2Start.clone().add(new THREE.Vector3(0, 0, R));
      const pOpenFace = V2.clone().add(new THREE.Vector3(0, 0, R));

      addPipeMesh(pStubStart, pE1Start, D, wall);
      addWeldGroove(pE1Start, vIn, D, wall);

      const geoE1 = createHollowElbow(
        C1,
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 0, 1),
        R,
        D,
        wall,
        0,
        ar,
        32,
        40,
        { bevelStart: true, bevelEnd: true }
      );
      host.group.add(
        new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel])
      );
      addWeldGroove(pE1End, t1, D, wall);

      addPipeMesh(pE1End, pE2Start, D, wall);
      addWeldGroove(pE2Start, t1, D, wall);

      const eU2 = new THREE.Vector3(0, 0, -1);
      const eV2 = t1.clone();
      const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
      const geoE2 = createHollowElbow(
        C2,
        eU2,
        eV2,
        eW2,
        R,
        D,
        wall,
        0,
        Math.PI * 0.5,
        32,
        40,
        { bevelStart: true, bevelEnd: true }
      );
      host.group.add(
        new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel])
      );

      const dInner = D * 0.5 + 36;
      const dOuter = dInner + 64;
      const hX = V2.x + 68;
      const aY = -66;

      const tA = V1.clone().addScaledVector(nUp, dOuter);
      const tB = V2.clone().addScaledVector(nUp, dOuter);
      const kA = V1.clone().addScaledVector(nUp, dInner);
      const kB = pE1End.clone().addScaledVector(nUp, dInner);
      const pA = kB.clone();
      const pB = pE2Start.clone().addScaledVector(nUp, dInner);
      const rA = pB.clone();
      const rB = V2.clone().addScaledVector(nUp, dInner);

      const hBot = new THREE.Vector3(hX, 0, 0);
      const hTop = new THREE.Vector3(hX, V2.y, 0);
      const aL = new THREE.Vector3(0, aY, 0);
      const aR = new THREE.Vector3(V2.x, aY, 0);

      const angR = 132;
      const angBase = V1.clone().add(new THREE.Vector3(angR, 0, 0));
      const angEnd = V1.clone().addScaledVector(t1, angR);

      const dnX = -stubLen - 26;
      const dnTop = new THREE.Vector3(dnX, D * 0.5, 0);
      const dnBot = new THREE.Vector3(dnX, -D * 0.5, 0);
      const dnE1 = new THREE.Vector3(-stubLen, D * 0.5, 0);
      const dnE2 = new THREE.Vector3(-stubLen, -D * 0.5, 0);

      dim = {
        V1,
        V2,
        pE1Start,
        pE1End,
        pE2Start,
        pOpenFace,
        pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
        dnTop,
        dnBot,
        dnE1,
        dnE2,
        dnText: "DN",
        tA,
        tB,
        tText: "T",
        kA,
        kB,
        kText: "K",
        pA,
        pB,
        pText: "P",
        rA,
        rB,
        rText: "R",
        hBot,
        hTop,
        hE1: new THREE.Vector3(V1.x, 0, 0),
        hE2: new THREE.Vector3(V2.x, V2.y, 0),
        hText: "H",
        aL,
        aR,
        aE1: new THREE.Vector3(0, -D * 0.52, 0),
        aE2: new THREE.Vector3(V2.x, 0, 0),
        aText: "A",
        angO: V1,
        angBase,
        angEnd,
        alphaText: "α"
      };

      const extraDimPts = [
        tA,
        tB,
        hBot,
        hTop,
        aL,
        aR,
        pOpenFace,
        dnTop,
        dnBot,
        tA.clone().addScaledVector(nUp, 32),
        tB.clone().addScaledVector(nUp, 32),
        hTop.clone().add(new THREE.Vector3(38, 16, 0)),
        hBot.clone().add(new THREE.Vector3(38, -16, 0)),
        aL.clone().add(new THREE.Vector3(-18, -22, 0)),
        dnTop.clone().add(new THREE.Vector3(-22, 10, 0))
      ];

      cloudPoints = collectCloudPoints(host.group, extraDimPts, 6);
      host.setBumpScaleForSpan(688);
    }

    function buildDimensionsSvg(w, h, onlyKey) {
      if (!dim) return "";
      const d = dim;
      const isMini = Boolean(onlyKey);
      const fs = isMini ? 12 : 11.5;
      const swMain = isMini ? 1.8 : 1.5;
      const idP = isMini ? "mn" : "vp";
      const mkSz = isMini ? 5.5 : 7;
      const mkMid = mkSz * 0.5;
      const mkEnd = mkSz - 1;

      const pr = v => host.projectPoint(v, w, h);

      const mkDef = (key, fill) =>
        `<marker id="${idP}_${key}S" markerWidth="${mkSz}" markerHeight="${mkSz}" refX="1" refY="${mkMid}" orient="auto"><path d="M${mkSz},0.5 L0,${mkMid} L${mkSz},${mkSz - 0.5} Z" fill="${fill}"/></marker>` +
        `<marker id="${idP}_${key}E" markerWidth="${mkSz}" markerHeight="${mkSz}" refX="${mkEnd}" refY="${mkMid}" orient="auto"><path d="M0,0.5 L${mkSz},${mkMid} L0,${mkSz - 0.5} Z" fill="${fill}"/></marker>`;

      const defs = `<defs>
        ${mkDef("w", "#e2e8f0")}
        ${mkDef("y", "#f5b041")}
        ${mkDef("g", "#38c172")}
        ${mkDef("b", "#60a5fa")}
        ${mkDef("r", "#f05a5b")}
      </defs>`;

      const line = (a, b, col, sw = 1.2, arr = "", dash = "") => {
        const [x1, y1] = pr(a);
        const [x2, y2] = pr(b);
        const m = arr ? ` marker-start="url(#${idP}_${arr}S)" marker-end="url(#${idP}_${arr}E)"` : "";
        const ds = dash ? ` stroke-dasharray="${dash}"` : "";
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${m}${ds}/>`;
      };

      const lblAlong = (a, b, txt, col, offsetPx = -8, rotate = true) => {
        const [x1, y1] = pr(a);
        const [x2, y2] = pr(b);
        const mx = (x1 + x2) * 0.5;
        const my = (y1 + y2) * 0.5;
        let ang = rotate ? Math.atan2(y2 - y1, x2 - x1) * R2D : 0;
        if (ang > 90) ang -= 180;
        if (ang < -90) ang += 180;
        const rad = ang * D2R;
        const ox = -Math.sin(rad) * offsetPx;
        const oy = Math.cos(rad) * offsetPx;
        const tx = mx + ox;
        const ty = my + oy;
        return `<text class="dim-lbl dim-lbl--italic" font-size="${fs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${col}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${ang.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${txt}</text>`;
      };

      let out = defs;
      const show = k => !onlyKey || onlyKey === k;

      if (show("T")) {
        out += line(d.V1, d.tA, "rgba(226,232,240,0.45)", 0.9);
        out += line(d.V2, d.tB, "rgba(226,232,240,0.45)", 0.9);
        out += line(d.tA, d.tB, "#e2e8f0", swMain, "w");
        out += lblAlong(d.tA, d.tB, isMini ? "T" : d.tText, "#f8fafc", isMini ? -12 : -11, !isMini);
      }

      if (show("K")) {
        out += line(d.V1, d.kA, "rgba(56,193,114,0.48)", 0.9);
        out += line(d.pE1End, d.kB, "rgba(56,193,114,0.55)", 0.9);
        out += line(d.kA, d.kB, "#38c172", swMain, "g");
        out += lblAlong(d.kA, d.kB, isMini ? "K" : d.kText, "#38c172", isMini ? -13 : -10, !isMini);
      }

      if (show("P")) {
        out += line(d.pE1End, d.pA, "rgba(245,176,65,0.5)", 0.9);
        out += line(d.pE2Start, d.pB, "rgba(245,176,65,0.5)", 0.9);
        out += line(d.pA, d.pB, "#f5b041", swMain, "y");
        out += lblAlong(d.pA, d.pB, isMini ? "P" : d.pText, "#f5b041", isMini ? -12 : 12, !isMini);
      }

      if (show("R")) {
        out += line(d.pE2Start, d.rA, "rgba(96,165,250,0.5)", 0.9);
        out += line(d.V2, d.rB, "rgba(96,165,250,0.5)", 0.9);
        out += line(d.rA, d.rB, "#60a5fa", swMain, "b");
        out += lblAlong(d.rA, d.rB, isMini ? "R" : d.rText, "#60a5fa", isMini ? -13 : -10, !isMini);
      }

      if (show("H")) {
        out += line(d.hE1, d.hBot, "rgba(240,90,91,0.45)", 0.9, "", "3,2");
        out += line(d.hE2, d.hTop, "rgba(240,90,91,0.45)", 0.9, "", "3,2");
        out += line(d.hBot, d.hTop, "#f05a5b", swMain, "r");
        const [hx1, hy1] = pr(d.hBot);
        const [hx2, hy2] = pr(d.hTop);
        const tx = (hx1 + hx2) * 0.5 + 13;
        const ty = (hy1 + hy2) * 0.5;
        if (isMini) {
          out += `<text class="dim-lbl dim-lbl--italic" font-size="13" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#f05a5b" text-anchor="middle" dominant-baseline="middle">H</text>`;
        } else {
          out += `<text class="dim-lbl dim-lbl--italic" font-size="${fs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#f05a5b" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${tx.toFixed(1)} ${ty.toFixed(1)})">${d.hText}</text>`;
        }
      }

      if (show("A")) {
        out += line(d.aE1, d.aL, "rgba(203,213,225,0.45)", 0.9);
        out += line(d.aE2, d.aR, "rgba(203,213,225,0.45)", 0.9);
        out += line(d.aL, d.aR, "#cbd5e1", swMain, "w");
        out += lblAlong(d.aL, d.aR, isMini ? "A" : d.aText, "#e2e8f0", isMini ? 12 : -10, false);
      }

      if (show("alpha")) {
        const [ox, oy] = pr(d.angO);
        const [bx, by] = pr(d.angBase);
        const [ex, ey] = pr(d.angEnd);
        const rPx = clamp(Math.hypot(bx - ox, by - oy), isMini ? 24 : 36, isMini ? 36 : 86);
        const aStart = Math.atan2(by - oy, bx - ox);
        const aEnd = Math.atan2(ey - oy, ex - ox);
        const sx = ox + rPx * Math.cos(aStart);
        const sy = oy + rPx * Math.sin(aStart);
        const fx = ox + rPx * Math.cos(aEnd);
        const fy = oy + rPx * Math.sin(aEnd);
        const midA = (aStart + aEnd) * 0.5;
        const lx = ox + (rPx + (isMini ? 13 : 15)) * Math.cos(midA);
        const ly = oy + (rPx + (isMini ? 13 : 15)) * Math.sin(midA);

        out += `<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${(ox + (rPx + 8) * Math.cos(aStart)).toFixed(1)}" y2="${(oy + (rPx + 8) * Math.sin(aStart)).toFixed(1)}" stroke="rgba(240,90,91,0.72)" stroke-width="1"/>`;
        out += `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} A${rPx.toFixed(1)},${rPx.toFixed(1)} 0 0,0 ${fx.toFixed(1)},${fy.toFixed(1)}" fill="none" stroke="#f05a5b" stroke-width="${swMain}" marker-start="url(#${idP}_rS)" marker-end="url(#${idP}_rE)"/>`;
        out += `<text class="dim-lbl dim-lbl--italic" font-size="13" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#f05a5b" text-anchor="middle" dominant-baseline="middle">α</text>`;
      }

      if (show("dn")) {
        if (isMini) {
          out += line(d.dnE1, d.dnTop, "rgba(96,165,250,0.5)", 0.9);
          out += line(d.dnE2, d.dnBot, "rgba(96,165,250,0.5)", 0.9);
          out += line(d.dnTop, d.dnBot, "#60a5fa", swMain, "b");
          const [tx1, ty1] = pr(d.dnTop);
          const [tx2, ty2] = pr(d.dnBot);
          const lx = Math.min(tx1, tx2) - 11;
          const ly = (ty1 + ty2) * 0.5;
          out += `<text class="dim-lbl dim-lbl--italic" font-size="13" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#60a5fa" text-anchor="middle" dominant-baseline="middle">Ø</text>`;
        } else {
          const [dx, dy] = pr(d.pPipeLbl);
          out += `<text class="dim-lbl dim-lbl--italic" font-size="12" x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle">${d.dnText}</text>`;
        }
      }

      return out;
    }

    function renderMain() {
      if (!host.ok || !cloudPoints.length) return;
      const w = Math.max(120, layout.vpBox.clientWidth);
      const h = Math.max(120, layout.vpBox.clientHeight);
      const res = host.renderOrtho(w, h, cloudPoints, { yaw, pitch, zoom, pad: 1.04 });
      if (!res) return;
      layout.vpSvg.setAttribute("viewBox", `0 0 ${res.w} ${res.h}`);
      layout.vpSvg.innerHTML = buildDimensionsSvg(res.w, res.h, null);
    }

    function renderStaticSnapshot(onlyKey) {
      if (!host.ok || !cloudPoints.length) return null;
      const mw = Math.max(180, layout.previewStage.clientWidth || 220);
      const mh = Math.max(126, layout.previewStage.clientHeight || 140);

      const snap = host.captureOrthoSnapshot(mw, mh, cloudPoints, {
        yaw: 0,
        pitch: 0.04,
        zoom: 1.0,
        pad: 1.12
      });
      if (!snap) return null;
      const svg = buildDimensionsSvg(snap.w, snap.h, onlyKey);

      renderMain();
      return { img: snap.img, svg, w: snap.w, h: snap.h };
    }

    function updateDimLabels(r) {
      if (!dim) return;
      const unit = getGlobalState().unit;
      if (r && r.calculated) {
        dim.dnText = r.p.dnLabel;
        dim.tText = `T = ${formatLength(r.T, unit)}`;
        dim.kText = `K = ${formatLength(r.K, unit)}`;
        dim.pText = `P = ${formatLength(r.P, unit)}`;
        dim.rText = `R = ${formatLength(r.R, unit)}`;
        dim.hText = `H = ${formatLength(r.H, unit)}`;
        dim.aText = `A = ${formatLength(r.A, unit)}`;
        dim.alphaText = `α = ${r.alpha.toFixed(1).replace(".", ",")}°`;
      } else {
        dim.dnText = r && r.p ? r.p.dnLabel : "DN";
        dim.tText = "T";
        dim.kText = "K";
        dim.pText = "P";
        dim.rText = "R";
        dim.hText = "H";
        dim.aText = "A";
        dim.alphaText = "α";
      }
      renderMain();
    }

    function updatePreviewCard(r) {
      const unit = getGlobalState().unit;
      const uLbl = getUnitLabel(unit);
      const slides = getActiveSlides();
      state.slide = clamp(state.slide, 0, slides.length - 1);
      const key = slides[state.slide] || "alpha";

      const alphaValTxt = Number.isFinite(r.alpha) ? `${r.alpha.toFixed(1).replace(".", ",")}°` : "—";
      const hValTxt = Number.isFinite(r.H) ? `${formatLength(r.H, unit)} ${uLbl}` : "—";
      const dnValTxt = r.p
        ? `${r.p.dnLabel} · Ø${formatLength(r.D, unit, unit === "in" ? 2 : 1)}`
        : "—";

      const meta = {
        alpha: { title: "Кут α", val: alphaValTxt, col: "#f05a5b" },
        H: { title: "Висота H", val: hValTxt, col: "#f05a5b" },
        dn: { title: "Труба", val: dnValTxt, col: "#60a5fa" },
        P: { title: "Котушка P", val: `${formatLength(r.P, unit)} ${uLbl}`, col: "#f5b041" },
        T: { title: "Осьова T", val: `${formatLength(r.T, unit)} ${uLbl}`, col: "#f8fafc" },
        K: { title: "Виліт K", val: `${formatLength(r.K, unit)} ${uLbl}`, col: "#38c172" },
        R: { title: "Радіус R", val: `${formatLength(r.R, unit)} ${uLbl}`, col: "#60a5fa" },
        A: { title: "Довжина A", val: `${formatLength(r.A, unit)} ${uLbl}`, col: "#cbd5e1" }
      };

      if (key === "arcs" && r.calculated) {
        layout.previewStage.innerHTML = svgArcDiagram(r);
        layout.previewReadout.innerHTML = `
          <span style="color:#f05a5b">${formatLength(r.arcOut, unit)}</span>
          <span style="color:#38c172">${formatLength(r.arcMid, unit)}</span>
          <span style="color:#60a5fa">${formatLength(r.arcIn, unit)}</span>
        `;
      } else {
        const info = meta[key] || meta.alpha;
        const snap = renderStaticSnapshot(key);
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
          updatePreviewCard(computeState());
        };
      });
    }

    function updateAll() {
      const unit = getGlobalState().unit;
      unitHEl.textContent = getUnitLabel(unit);

      const r = computeState();
      if (r.p) {
        pipeOdEl.textContent = `${r.p.dnLabel} · Ø${formatLength(r.D, unit, unit === "in" ? 2 : 1)}`;
        pipeOdEl.classList.remove("is-empty");
      } else {
        pipeOdEl.textContent = "Оберіть трубу";
        pipeOdEl.classList.add("is-empty");
      }

      layout.setError(r.err);
      updateDimLabels(r);
      updatePreviewCard(r);
    }

    function runCalculate() {
      state.alpha = inpAlpha.value.trim();
      state.H = inpH.value.trim();
      const aVal = parseNum(state.alpha);
      const hVal = parseNum(state.H);

      if (!Number.isFinite(aVal) || aVal <= 0 || aVal >= 90) {
        state.calculated = false;
        state.validationErr = "Введіть коректний кут α° (від 1 до 89,5°).";
        state.slide = INPUT_SLIDES.indexOf("alpha");
        updateAll();
        return;
      }
      if (!Number.isFinite(hVal) || hVal <= 0) {
        state.calculated = false;
        state.validationErr = "Введіть коректну висоту H (> 0).";
        state.slide = INPUT_SLIDES.indexOf("H");
        updateAll();
        return;
      }
      if (!state.pipe) {
        state.calculated = false;
        state.validationErr = "Оберіть діаметр труби зі списку.";
        state.slide = INPUT_SLIDES.indexOf("dn");
        updateAll();
        return;
      }

      state.validationErr = "";
      state.calculated = true;
      state.slide = ALL_SLIDES.indexOf("P");
      yaw = 0;
      pitch = 0.05;
      zoom = 1.0;
      updateAll();
    }

    function runClear() {
      state.pipe = null;
      state.alpha = "";
      state.H = "";
      state.calculated = false;
      state.validationErr = "";
      state.slide = 0;
      inpAlpha.value = "";
      inpH.value = "";
      yaw = 0;
      pitch = 0.05;
      zoom = 1.0;
      updateAll();
    }

    function openHelp() {
      const r = computeState();
      const unit = getGlobalState().unit;
      const uLbl = getUnitLabel(unit);

      const bodyHtml = !r.calculated
        ? `
          <div>Вузол обводу 2D: котушка між відводом під кутом α° та відводом 90° у +Z.</div>
          <div>
            <div class="help-sec-hdr">ФОРМУЛИ</div>
            <div class="help-item"><span class="help-formula">K = R · tan(α / 2)</span></div>
            <div class="help-item"><span class="help-formula">T = H / sin(α)</span></div>
            <div class="help-item"><span class="help-formula">P = T − K − R</span></div>
            <div class="help-item"><span class="help-formula">A = H / tan(α) + K</span></div>
          </div>
          <div style="color:#94a3b8">Введіть кут α°, висоту H, оберіть трубу та натисніть «Розрахувати», щоб побачити обчислені значення.</div>
        `
        : `
          <div>
            <div class="help-sec-hdr">ОБЧИСЛЕНІ ЗНАЧЕННЯ (${r.p.dnLabel} · ${r.p.stdLabel})</div>
            <div class="help-item"><b>K</b> = R · tan(α / 2) = <b class="amber">${formatLength(r.K, unit)} ${uLbl}</b></div>
            <div class="help-item"><b>T</b> = H / sin(α) = <b class="amber">${formatLength(r.T, unit)} ${uLbl}</b></div>
            <div class="help-item"><b>P</b> = T − K − R = <b class="amber">${formatLength(r.P, unit)} ${uLbl}</b></div>
            <div class="help-item"><b>A</b> = H / tan(α) + K = <b class="amber">${formatLength(r.A, unit)} ${uLbl}</b></div>
          </div>
          <div>
            <div class="help-sec-hdr">ДУГИ РІЗУ (${formatNumber(r.alpha, 1)}°)</div>
            <div class="help-item">• Зовнішня: <span style="color:#f05a5b;font-weight:800">${formatLength(r.arcOut, unit)} ${uLbl}</span></div>
            <div class="help-item">• Осьова: <span style="color:#38c172;font-weight:800">${formatLength(r.arcMid, unit)} ${uLbl}</span></div>
            <div class="help-item">• Внутрішня: <span style="color:#60a5fa;font-weight:800">${formatLength(r.arcIn, unit)} ${uLbl}</span></div>
          </div>
        `;

      ctx.helpModal.open({
        title: "Формули вузла (Котушка + 90°)",
        bodyHtml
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
          pitch = 0.05;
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
      onRestored: renderMain
    });

    host.canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    host.canvas.addEventListener("touchstart", onDown, { passive: true });
    host.canvas.addEventListener("touchmove", onMove, { passive: false });
    host.canvas.addEventListener("touchend", onUp);
    host.canvas.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    inpAlpha.addEventListener("focus", () => {
      boxAlpha.classList.add("focused");
      state.slide = getActiveSlides().indexOf("alpha");
      updatePreviewCard(computeState());
    });
    inpAlpha.addEventListener("blur", () => boxAlpha.classList.remove("focused"));
    inpAlpha.addEventListener("input", () => {
      state.alpha = inpAlpha.value;
      state.calculated = false;
      state.validationErr = "";
      state.slide = INPUT_SLIDES.indexOf("alpha");
      updateAll();
    });

    inpH.addEventListener("focus", () => {
      boxH.classList.add("focused");
      state.slide = getActiveSlides().indexOf("H");
      updatePreviewCard(computeState());
    });
    inpH.addEventListener("blur", () => boxH.classList.remove("focused"));
    inpH.addEventListener("input", () => {
      state.H = inpH.value;
      state.calculated = false;
      state.validationErr = "";
      state.slide = INPUT_SLIDES.indexOf("H");
      updateAll();
    });

    container.querySelector("#ws-btn-pipe").onclick = () => {
      state.slide = getActiveSlides().indexOf("dn");
      updatePreviewCard(computeState());
      ctx.pipeDbModal.open({
        currentSelection: state.pipe,
        onSelect: sel => {
          state.pipe = sel;
          state.calculated = false;
          state.validationErr = "";
          state.slide = INPUT_SLIDES.indexOf("dn");
          updateAll();
        }
      });
    };

    const unsubGlobal = subscribeGlobalState(() => updateAll());

    buildCanonicalGeometry();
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
