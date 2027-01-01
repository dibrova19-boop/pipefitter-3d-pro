import * as THREE from "three";
import { createHollowCylinder, createHollowElbow } from "../cad/hollowPipeGeo.js";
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
  solveWS0,
  solveWS0Z90,
  solveWSpoolAlpha,
  solveWSpoolAH,
  solveWTurn90Alpha,
  solveWTurn90AH
} from "../solvers/offsets2dWelded.js";

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

function svgArcDiagram(deg, label = "") {
  const a = clamp(Number.isFinite(deg) ? deg : 45, 5, 90);
  const cx = 148;
  const cy = 114;
  const rOut = 92;
  const rMid = 66;
  const rIn = 40;
  const pt = (rad, d) => [cx - rad * Math.cos(d * D2R), cy - rad * Math.sin(d * D2R)];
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
    <text x="150" y="102" font-size="12.5" font-weight="800" font-style="italic" fill="#f8fafc" font-family="JetBrains Mono,monospace">${label}${a.toFixed(0)}°</text>
  </svg>`;
}

function addPipeMesh(host, pA, pB, od, wall) {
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

function addWeldGroove(host, pos, dir, od, wall = 4.5) {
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

// =========================================================================
// КАНОНІЧНІ 3D-СЦЕНИ З КОМПЛЕКТОМ КРЕСЛЯРСЬКИХ ВИНОСОК (1-в-1 ІЗ ЕТАЛОНІВ)
// =========================================================================
function buildSceneS0(host) {
  const D = 114.3;
  const R = 152.0;
  const wall = 4.8;
  const ar = 53.2 * D2R;
  const stubLen = 175.0;
  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const xEnd = 2 * R * sinA;
  const yEnd = 2 * R * (1 - cosA);

  const vX = new THREE.Vector3(1, 0, 0);
  const tMid = new THREE.Vector3(cosA, sinA, 0);
  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pStart = new THREE.Vector3(0, 0, 0);
  const C1 = new THREE.Vector3(0, R, 0);
  const pMid = new THREE.Vector3(R * sinA, R * (1 - cosA), 0);
  const C2 = new THREE.Vector3(xEnd, R * (1 - 2 * cosA), 0);
  const pEnd = new THREE.Vector3(xEnd, yEnd, 0);
  const pRightEnd = new THREE.Vector3(xEnd + stubLen, yEnd, 0);

  addPipeMesh(host, pLeftStart, pStart, D, wall);
  addWeldGroove(host, pStart, vX, D, wall);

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
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pMid, tMid, D, wall);

  const eU2 = new THREE.Vector3(-sinA, cosA, 0);
  const eV2 = new THREE.Vector3(cosA, sinA, 0);
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, ar, 32, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pEnd, vX, D, wall);
  addPipeMesh(host, pEnd, pRightEnd, D, wall);

  const aY = -(D * 0.5 + 62);
  const hX = xEnd + stubLen + 26;
  const dnX = -stubLen - 26;
  const angR = R + D * 0.5 + 38;
  const angRayMid = C2.clone().addScaledVector(eU2, angR);
  const angRayVert = C2.clone().add(new THREE.Vector3(0, angR, 0));

  const lines = [
    { key: "A", a: new THREE.Vector3(0, aY, 0), b: new THREE.Vector3(xEnd, aY, 0), e1: new THREE.Vector3(0, -D * 0.5, 0), e2: new THREE.Vector3(xEnd, yEnd - D * 0.5, 0), col: "#e2e8f0", arr: "w", off: -10, rot: false },
    { key: "H", a: new THREE.Vector3(hX, 0, 0), b: new THREE.Vector3(hX, yEnd, 0), e1: new THREE.Vector3(0, 0, 0), e2: pRightEnd, col: "#f05a5b", arr: "r", dash: "3,2", vertRight: true }
  ];
  const arcs = [
    { key: "alpha", o: C2, rayA: angRayVert, rayB: angRayMid, col: "#f8fafc", arr: "w" }
  ];
  const dnInfo = {
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };
  const extraPts = [
    new THREE.Vector3(-12, aY - 18, 0),
    new THREE.Vector3(hX + 34, yEnd + 16, 0),
    angRayMid,
    angRayVert,
    dnInfo.dnTop.clone().add(new THREE.Vector3(-18, 0, 0))
  ];
  return { span: 640, lines, arcs, dnInfo, extraPts };
}

function buildSceneS0Z90(host) {
  const D = 139.7;
  const R = 190.0;
  const wall = 5.8;
  const ar = 56.811 * D2R;
  const stubLen = 205.0;
  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const xEnd = R * sinA + R * cosA;
  const yEnd = R * (1 - cosA) + R * sinA;

  const vX = new THREE.Vector3(1, 0, 0);
  const tMid = new THREE.Vector3(cosA, sinA, 0);
  const eSeam = new THREE.Vector3(sinA, -cosA, 0);

  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pStart = new THREE.Vector3(0, 0, 0);
  const C1 = new THREE.Vector3(0, R, 0);
  const pMid = new THREE.Vector3(R * sinA, R * (1 - cosA), 0);
  const C2 = new THREE.Vector3(pMid.x, pMid.y, R);
  const pEnd = new THREE.Vector3(xEnd, yEnd, R);

  addPipeMesh(host, pLeftStart, pStart, D, wall);
  addWeldGroove(host, pStart, vX, D, wall);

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
    34,
    40,
    { bevelStart: true, bevelEnd: true }
  );
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pMid, tMid, D, wall);

  const eU2 = new THREE.Vector3(0, 0, -1);
  const eV2 = tMid.clone();
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, Math.PI * 0.5, 36, 42, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));

  const Q = C1.clone().addScaledVector(tMid, R);
  const angR = R + D * 0.5 + 52;
  const angRayVert = C1.clone().add(new THREE.Vector3(0, -angR, 0));
  const angRaySeam = C1.clone().addScaledVector(eSeam, angR);
  const aY = -(D * 0.5 + 98);
  const hX = xEnd + D * 0.5 + 40;
  const dnX = -stubLen - 28;

  const lines = [
    { key: "R", a: C1, b: Q, e1: C1, e2: pEnd, col: "#60a5fa", arr: "b", off: -11, rot: true },
    { key: "H", a: new THREE.Vector3(hX, 0, 0), b: new THREE.Vector3(hX, yEnd, 0), e1: new THREE.Vector3(0, 0, 0), e2: pEnd, col: "#f05a5b", arr: "r", dash: "3,2", vertRight: true },
    { key: "A", a: new THREE.Vector3(0, aY, 0), b: new THREE.Vector3(xEnd, aY, 0), e1: C1, e2: pEnd, col: "#e2e8f0", arr: "w", off: -10, rot: false }
  ];
  const arcs = [
    { key: "alpha", o: C1, rayA: angRaySeam, rayB: angRayVert, col: "#f8fafc", arr: "w" }
  ];
  const dnInfo = {
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };
  const extraPts = [
    Q.clone().add(new THREE.Vector3(-8, 18, 0)),
    new THREE.Vector3(-8, aY - 16, 0),
    new THREE.Vector3(hX + 28, yEnd + 12, 0),
    angRaySeam,
    dnInfo.dnTop.clone().add(new THREE.Vector3(-18, 0, 0))
  ];
  return { span: 680, lines, arcs, dnInfo, extraPts };
}

function buildSceneSpool(host, inputMode = "alpha") {
  const D = 88.9;
  const R = 114.0;
  const wall = 4.5;
  const ar = 44.0 * D2R;
  const safeP = 285.0;
  const stubLen = 128.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const K = R * Math.tan(ar * 0.5);

  const vX = new THREE.Vector3(1, 0, 0);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);
  const nDown = new THREE.Vector3(sinA, -cosA, 0);

  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pE1Start = new THREE.Vector3(0, 0, 0);
  const V1 = new THREE.Vector3(K, 0, 0);
  const C1 = new THREE.Vector3(0, R, 0);
  const pE1End = new THREE.Vector3(R * sinA, R * (1 - cosA), 0);

  const pE2Start = pE1End.clone().addScaledVector(t1, safeP);
  const V2 = pE2Start.clone().addScaledVector(t1, K);
  const C2 = pE2Start.clone().addScaledVector(nDown, R);
  const pE2End = C2.clone().add(new THREE.Vector3(0, R, 0));
  const pRightEnd = pE2End.clone().add(new THREE.Vector3(stubLen, 0, 0));

  addPipeMesh(host, pLeftStart, pE1Start, D, wall);
  addWeldGroove(host, pE1Start, vX, D, wall);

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
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE1End, t1, D, wall);

  addPipeMesh(host, pE1End, pE2Start, D, wall);
  addWeldGroove(host, pE2Start, t1, D, wall);

  const eU2 = new THREE.Vector3(-sinA, cosA, 0);
  const eV2 = new THREE.Vector3(cosA, sinA, 0);
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, ar, 32, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE2End, vX, D, wall);
  addPipeMesh(host, pE2End, pRightEnd, D, wall);

  const dInner = D * 0.5 + 42;
  const dOuter = dInner + 58;
  const aY = -(D * 0.5 + 54);
  const hX = pE2End.x;
  const dnX = -stubLen - 26;

  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const isAH = inputMode === "ah";
  const aCol = isAH ? "#f05a5b" : "#e2e8f0";
  const aArr = isAH ? "r" : "w";
  const alphaCol = isAH ? "#f8fafc" : "#f05a5b";
  const alphaArr = isAH ? "w" : "r";

  const lines = [
    { key: "T", a: tA, b: tB, e1: V1, e2: V2, col: "#e2e8f0", arr: "w", off: -11, rot: true },
    { key: "K", a: k1A, b: k1B, e1: V1, e2: pE1End, col: "#38c172", arr: "g", off: -10, rot: true },
    { key: "K", a: k2A, b: k2B, e1: pE2Start, e2: V2, col: "#38c172", arr: "g", off: -10, rot: true, hideText: true },
    { key: "P", a: pA, b: pB, e1: pE1End, e2: pE2Start, col: "#f5b041", arr: "y", off: 12, rot: true },
    { key: "H", a: new THREE.Vector3(hX, 0, 0), b: new THREE.Vector3(hX, pE2End.y, 0), e1: V1, e2: pE2End, col: "#f05a5b", arr: "r", dash: "3,2", vertRight: true },
    { key: "A", a: new THREE.Vector3(0, aY, 0), b: new THREE.Vector3(pE2End.x, aY, 0), e1: new THREE.Vector3(0, -D * 0.5, 0), e2: new THREE.Vector3(pE2End.x, 0, 0), col: aCol, arr: aArr, off: -10, rot: false }
  ];
  const angR = 165;
  const arcs = [
    { key: "alpha", o: V1, rayA: V1.clone().add(new THREE.Vector3(angR, 0, 0)), rayB: V1.clone().addScaledVector(t1, angR), col: alphaCol, arr: alphaArr }
  ];
  const dnInfo = {
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };
  const extraPts = [
    tA.clone().addScaledVector(nUp, 24),
    tB.clone().addScaledVector(nUp, 24),
    new THREE.Vector3(-8, aY - 16, 0),
    pRightEnd.clone().add(new THREE.Vector3(14, D * 0.5, 0)),
    dnInfo.dnTop.clone().add(new THREE.Vector3(-18, 0, 0))
  ];
  return { span: 710, lines, arcs, dnInfo, extraPts };
}

function buildSceneTurn90(host, inputMode = "alpha") {
  const D = 88.9;
  const R = 114.0;
  const wall = 4.5;
  const ar = 52.0 * D2R;
  const br = 38.0 * D2R;
  const safeP = 330.0;
  const stubLen = 128.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const K1 = R * Math.tan(ar * 0.5);
  const K2 = R * Math.tan(br * 0.5);

  const vX = new THREE.Vector3(1, 0, 0);
  const vY = new THREE.Vector3(0, 1, 0);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);

  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pE1Start = new THREE.Vector3(0, 0, 0);
  const V1 = new THREE.Vector3(K1, 0, 0);
  const C1 = new THREE.Vector3(0, R, 0);
  const pE1End = new THREE.Vector3(R * sinA, R * (1 - cosA), 0);

  const pE2Start = pE1End.clone().addScaledVector(t1, safeP);
  const V2 = pE2Start.clone().addScaledVector(t1, K2);
  const C2 = pE2Start.clone().addScaledVector(nUp, R);
  const pE2End = C2.clone().add(new THREE.Vector3(R, 0, 0));
  const pTopEnd = pE2End.clone().add(new THREE.Vector3(0, stubLen, 0));

  addPipeMesh(host, pLeftStart, pE1Start, D, wall);
  addWeldGroove(host, pE1Start, vX, D, wall);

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
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE1End, t1, D, wall);

  addPipeMesh(host, pE1End, pE2Start, D, wall);
  addWeldGroove(host, pE2Start, t1, D, wall);

  const eU2 = new THREE.Vector3(sinA, -cosA, 0);
  const eV2 = new THREE.Vector3(cosA, sinA, 0);
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, br, 32, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE2End, vY, D, wall);
  addPipeMesh(host, pE2End, pTopEnd, D, wall);

  const dInner = D * 0.5 + 42;
  const dOuter = dInner + 58;
  const aY = -(D * 0.5 + 56);
  const hX = pE2End.x + D * 0.5 + 24;
  const dnX = -stubLen - 26;

  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const isAH = inputMode === "ah";
  const aCol = isAH ? "#f05a5b" : "#e2e8f0";
  const aArr = isAH ? "r" : "w";
  const alphaCol = isAH ? "#f8fafc" : "#f05a5b";
  const alphaArr = isAH ? "w" : "r";

  const lines = [
    { key: "T", a: tA, b: tB, e1: V1, e2: V2, col: "#e2e8f0", arr: "w", off: -11, rot: true },
    { key: "K1", a: k1A, b: k1B, e1: V1, e2: pE1End, col: "#38c172", arr: "g", off: -10, rot: true },
    { key: "P", a: pA, b: pB, e1: pE1End, e2: pE2Start, col: "#f5b041", arr: "y", off: 12, rot: true },
    { key: "K2", a: k2A, b: k2B, e1: pE2Start, e2: V2, col: "#60a5fa", arr: "b", off: -10, rot: true },
    { key: "H", a: new THREE.Vector3(hX, 0, 0), b: new THREE.Vector3(hX, pE2End.y, 0), e1: V1, e2: pE2End, col: "#f05a5b", arr: "r", dash: "3,2", vertRight: true },
    { key: "A", a: new THREE.Vector3(0, aY, 0), b: new THREE.Vector3(V2.x, aY, 0), e1: new THREE.Vector3(0, -D * 0.5, 0), e2: new THREE.Vector3(V2.x, 0, 0), col: aCol, arr: aArr, off: -10, rot: false }
  ];
  const angR = 152;
  const arcs = [
    { key: "alpha", o: V1, rayA: V1.clone().add(new THREE.Vector3(angR, 0, 0)), rayB: V1.clone().addScaledVector(t1, angR), col: alphaCol, arr: alphaArr },
    { key: "beta", o: V2, rayA: V2.clone().addScaledVector(t1, -angR), rayB: V2.clone().add(new THREE.Vector3(0, -angR, 0)), col: "#f8fafc", arr: "w" }
  ];
  const dnInfo = {
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };
  const extraPts = [
    tA.clone().addScaledVector(nUp, 24),
    tB.clone().addScaledVector(nUp, 24),
    new THREE.Vector3(-8, aY - 16, 0),
    new THREE.Vector3(hX + 30, pE2End.y + 12, 0),
    pTopEnd.clone().add(new THREE.Vector3(D * 0.5, 10, 0)),
    dnInfo.dnTop.clone().add(new THREE.Vector3(-18, 0, 0))
  ];
  return { span: 730, lines, arcs, dnInfo, extraPts };
}

// =========================================================================
// УНІФІКОВАНА ФАБРИКА МОДУЛІВ ЗВАРНИХ 2D-ОБВОДІВ
// =========================================================================
function createWelded2dModule(cfg) {
  return {
    id: cfg.id,
    tag: cfg.tag,
    title: cfg.title,
    description: cfg.description,

    mount(container, ctx) {
      const host = ctx.viewportHost;

      const state = {
        pipe: null,
        f1: "",
        f2: "",
        slide: 0,
        calculated: false,
        validationErr: ""
      };

      const getActiveSlides = () => (state.calculated ? cfg.allSlides : cfg.inputSlides);

      let sceneData = null;
      let cloudPoints = [];
      let yaw = 0;
      let pitch = 0.05;
      let zoom = 1.0;

      const modePillsHtml = cfg.siblings
        ? `<div class="mode-switch-pills">
            ${cfg.siblings
              .map(
                s =>
                  `<button class="mode-switch-pill ${s.id === cfg.id ? "active" : ""}" data-sib="${s.id}">${s.label}</button>`
              )
              .join("")}
          </div>`
        : "";

      const fieldsHtml = cfg.fields
        .map(
          (f, idx) => `
        <div class="fld">
          <label class="fld-lbl" for="w2-inp-${idx}">${f.label}</label>
          <div class="inp-box" id="w2-box-${idx}">
            <input class="inp-field" id="w2-inp-${idx}" data-fkey="${f.key}" type="text" inputmode="decimal" value="" placeholder="—" />
            <span class="inp-unit" data-utype="${f.unitType}">${f.unitType === "deg" ? "°" : "mm"}</span>
          </div>
        </div>
      `
        )
        .join("");

      const layout = mountCalcLayout(container, {
        title: cfg.shortTitle,
        inputsHtml: `
          ${modePillsHtml}
          ${fieldsHtml}
          <div class="fld">
            <span class="fld-lbl">Труба</span>
            <button class="wstype-pipe-btn" id="w2-btn-pipe">
              <span class="pipe-select-txt is-empty" id="w2-pipe-od">Оберіть трубу</span>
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
          updatePreviewCard(compute());
        }
      });

      container.querySelectorAll("[data-sib]").forEach(btn => {
        btn.onclick = () => {
          if (btn.dataset.sib !== cfg.id) ctx.navigate(btn.dataset.sib);
        };
      });

      const inpEls = cfg.fields.map((_, idx) => container.querySelector(`#w2-inp-${idx}`));
      const boxEls = cfg.fields.map((_, idx) => container.querySelector(`#w2-box-${idx}`));
      const pipeOdEl = container.querySelector("#w2-pipe-od");

      function getFieldValuesMm() {
        const unit = getGlobalState().unit;
        const mult = unit === "in" ? 25.4 : 1;
        const vals = {};
        cfg.fields.forEach((f, idx) => {
          const raw = parseNum(idx === 0 ? state.f1 : state.f2);
          vals[f.key] = Number.isFinite(raw) ? (f.unitType === "len" ? raw * mult : raw) : NaN;
        });
        return vals;
      }

      function compute() {
        const p = state.pipe;
        const vals = getFieldValuesMm();
        if (!state.calculated || !p || cfg.fields.some(f => !Number.isFinite(vals[f.key]))) {
          return {
            calculated: false,
            p,
            D: p ? p.od : NaN,
            R: p ? p.r : NaN,
            ...vals,
            err: state.validationErr || ""
          };
        }
        const res = cfg.solve({
          od: p.od,
          r: p.r,
          wall: p.wall,
          ...vals
        });
        if (!res.valid) {
          return {
            calculated: false,
            p,
            D: p.od,
            R: p.r,
            ...vals,
            err: res.err
          };
        }
        return { calculated: true, p, ...res };
      }

      function buildDimensionsSvg(w, h, onlyKey, r) {
        if (!sceneData) return "";
        const unit = getGlobalState().unit;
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

        let out = `<defs>
          ${mkDef("w", "#e2e8f0")}
          ${mkDef("y", "#f5b041")}
          ${mkDef("g", "#38c172")}
          ${mkDef("b", "#60a5fa")}
          ${mkDef("r", "#f05a5b")}
        </defs>`;

        const drawLine = (a, b, col, sw = 1.2, arr = "", dash = "") => {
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
          const tx = mx - Math.sin(rad) * offsetPx;
          const ty = my + Math.cos(rad) * offsetPx;
          return `<text class="dim-lbl dim-lbl--italic" font-size="${fs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${col}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${ang.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${txt}</text>`;
        };

        const getLabelText = key => {
          if (isMini || !r || !r.calculated) {
            return key === "alpha" ? "α" : key === "beta" ? "β" : key;
          }
          if (key === "alpha") return `α = ${formatAngle(r.alpha)}`;
          if (key === "beta") return `β = ${formatAngle(r.beta)}`;
          return `${key} = ${formatLength(r[key], unit)}`;
        };

        const show = k => !onlyKey || onlyKey === k;

        for (const ln of sceneData.lines) {
          if (!show(ln.key)) continue;
          if (ln.e1) out += drawLine(ln.e1, ln.a, "rgba(226,232,240,0.42)", 0.9, "", ln.dash || "");
          if (ln.e2) out += drawLine(ln.e2, ln.b, "rgba(226,232,240,0.42)", 0.9, "", ln.dash || "");
          out += drawLine(ln.a, ln.b, ln.col, swMain, ln.arr);
          if (ln.hideText && !isMini) continue;
          if (ln.vertRight) {
            const [hx1, hy1] = pr(ln.a);
            const [hx2, hy2] = pr(ln.b);
            const tx = (hx1 + hx2) * 0.5 + 13;
            const ty = (hy1 + hy2) * 0.5;
            const txt = getLabelText(ln.key);
            out += isMini
              ? `<text class="dim-lbl dim-lbl--italic" font-size="13" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${ln.col}" text-anchor="middle" dominant-baseline="middle">${txt}</text>`
              : `<text class="dim-lbl dim-lbl--italic" font-size="${fs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${ln.col}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${tx.toFixed(1)} ${ty.toFixed(1)})">${txt}</text>`;
          } else {
            out += lblAlong(ln.a, ln.b, getLabelText(ln.key), ln.col, ln.off ?? -10, isMini ? false : ln.rot);
          }
        }

        for (const ac of sceneData.arcs) {
          if (!show(ac.key)) continue;
          const [ox, oy] = pr(ac.o);
          const [ax, ay] = pr(ac.rayA);
          const [bx, by] = pr(ac.rayB);
          const rPx = clamp(Math.hypot(ax - ox, ay - oy), isMini ? 24 : 36, isMini ? 36 : 82);
          const aStart = Math.atan2(ay - oy, ax - ox);
          const aEnd = Math.atan2(by - oy, bx - ox);
          const sx = ox + rPx * Math.cos(aStart);
          const sy = oy + rPx * Math.sin(aStart);
          const fx = ox + rPx * Math.cos(aEnd);
          const fy = oy + rPx * Math.sin(aEnd);
          let diff = aEnd - aStart;
          while (diff <= -Math.PI) diff += Math.PI * 2;
          while (diff > Math.PI) diff -= Math.PI * 2;
          const sweep = diff >= 0 ? 1 : 0;
          const midA = aStart + diff * 0.5;
          const lx = ox + (rPx + (isMini ? 13 : 16)) * Math.cos(midA);
          const ly = oy + (rPx + (isMini ? 13 : 16)) * Math.sin(midA);

          out += `<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${(ox + (rPx + 8) * Math.cos(aStart)).toFixed(1)}" y2="${(oy + (rPx + 8) * Math.sin(aStart)).toFixed(1)}" stroke="${ac.col}" stroke-opacity="0.55" stroke-width="1"/>`;
          out += `<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${(ox + (rPx + 8) * Math.cos(aEnd)).toFixed(1)}" y2="${(oy + (rPx + 8) * Math.sin(aEnd)).toFixed(1)}" stroke="${ac.col}" stroke-opacity="0.55" stroke-width="1"/>`;
          out += `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} A${rPx.toFixed(1)},${rPx.toFixed(1)} 0 0,${sweep} ${fx.toFixed(1)},${fy.toFixed(1)}" fill="none" stroke="${ac.col}" stroke-width="${swMain}" marker-start="url(#${idP}_${ac.arr}S)" marker-end="url(#${idP}_${ac.arr}E)"/>`;
          out += `<text class="dim-lbl dim-lbl--italic" font-size="${isMini ? 13 : 11.5}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${ac.col}" text-anchor="middle" dominant-baseline="middle">${getLabelText(ac.key)}</text>`;
        }

        if (show("dn") && sceneData.dnInfo) {
          const d = sceneData.dnInfo;
          if (isMini) {
            out += drawLine(d.dnE1, d.dnTop, "rgba(96,165,250,0.5)", 0.9);
            out += drawLine(d.dnE2, d.dnBot, "rgba(96,165,250,0.5)", 0.9);
            out += drawLine(d.dnTop, d.dnBot, "#60a5fa", swMain, "b");
            const [tx1, ty1] = pr(d.dnTop);
            const [tx2, ty2] = pr(d.dnBot);
            const lx = Math.min(tx1, tx2) - 11;
            const ly = (ty1 + ty2) * 0.5;
            out += `<text class="dim-lbl dim-lbl--italic" font-size="13" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#60a5fa" text-anchor="middle" dominant-baseline="middle">Ø</text>`;
          } else {
            const [dx, dy] = pr(d.pPipeLbl);
            const dnTxt = r && r.p ? r.p.dnLabel : "DN";
            out += `<text class="dim-lbl dim-lbl--italic" font-size="12" x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle">${dnTxt}</text>`;
          }
        }

        return out;
      }

      function renderMain(r) {
        if (!host.ok || !cloudPoints.length) return;
        const w = Math.max(120, layout.vpBox.clientWidth);
        const h = Math.max(120, layout.vpBox.clientHeight);
        const res = host.renderOrtho(w, h, cloudPoints, { yaw, pitch, zoom, pad: 1.04 });
        if (!res) return;
        layout.vpSvg.setAttribute("viewBox", `0 0 ${res.w} ${res.h}`);
        layout.vpSvg.innerHTML = buildDimensionsSvg(res.w, res.h, null, r || compute());
      }

      function renderStaticSnapshot(onlyKey, r) {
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
        const svg = buildDimensionsSvg(snap.w, snap.h, onlyKey, r);
        renderMain(r);
        return { img: snap.img, svg, w: snap.w, h: snap.h };
      }

      function updatePreviewCard(r) {
        const unit = getGlobalState().unit;
        const uLbl = getUnitLabel(unit);
        const slides = getActiveSlides();
        state.slide = clamp(state.slide, 0, slides.length - 1);
        const key = slides[state.slide] || slides[0];

        const meta = {
          alpha: { title: "Кут α", val: Number.isFinite(r.alpha) ? formatAngle(r.alpha) : "—", col: "#f05a5b" },
          beta: { title: "Кут β", val: Number.isFinite(r.beta) ? formatAngle(r.beta) : "—", col: "#f8fafc" },
          H: { title: "Висота H", val: Number.isFinite(r.H) ? `${formatLength(r.H, unit)} ${uLbl}` : "—", col: "#f05a5b" },
          A: { title: "Довжина A", val: Number.isFinite(r.A) ? `${formatLength(r.A, unit)} ${uLbl}` : "—", col: "#f8fafc" },
          dn: { title: "Труба", val: r.p ? `${r.p.dnLabel} · Ø${formatLength(r.D, unit, unit === "in" ? 2 : 1)}` : "—", col: "#60a5fa" },
          P: { title: "Котушка P", val: `${formatLength(r.P, unit)} ${uLbl}`, col: "#f5b041" },
          T: { title: "Осьова T", val: `${formatLength(r.T, unit)} ${uLbl}`, col: "#f8fafc" },
          K: { title: "Виліт K", val: `${formatLength(r.K, unit)} ${uLbl}`, col: "#38c172" },
          K1: { title: "Виліт K1", val: `${formatLength(r.K1, unit)} ${uLbl}`, col: "#38c172" },
          K2: { title: "Виліт K2", val: `${formatLength(r.K2, unit)} ${uLbl}`, col: "#60a5fa" },
          R: { title: "Радіус R", val: `${formatLength(r.R, unit)} ${uLbl}`, col: "#60a5fa" }
        };

        if ((key === "arcs" || key === "arcsA" || key === "arcsB") && r.calculated) {
          const isB = key === "arcsB";
          const deg = isB ? r.beta : r.alpha;
          const [ao, am, ai] = isB ? r.arcB : r.arcA || [r.arcOut, r.arcMid, r.arcIn];
          layout.previewStage.innerHTML = svgArcDiagram(deg, key === "arcs" ? "" : isB ? "β " : "α ");
          layout.previewReadout.innerHTML = `
            <span style="color:#f05a5b">${formatLength(ao, unit)}</span>
            <span style="color:#38c172">${formatLength(am, unit)}</span>
            <span style="color:#60a5fa">${formatLength(ai, unit)}</span>
          `;
        } else {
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
        if (r.p) {
          pipeOdEl.textContent = `${r.p.dnLabel} · Ø${formatLength(r.D, unit, unit === "in" ? 2 : 1)}`;
          pipeOdEl.classList.remove("is-empty");
        } else {
          pipeOdEl.textContent = "Оберіть трубу";
          pipeOdEl.classList.add("is-empty");
        }

        layout.setError(r.err);
        renderMain(r);
        updatePreviewCard(r);
      }

      function runCalculate() {
        state.f1 = inpEls[0] ? inpEls[0].value.trim() : "";
        state.f2 = inpEls[1] ? inpEls[1].value.trim() : "";

        for (let i = 0; i < cfg.fields.length; i++) {
          const f = cfg.fields[i];
          const v = parseNum(i === 0 ? state.f1 : state.f2);
          if (f.unitType === "deg" && (!Number.isFinite(v) || v <= 0 || v >= 90)) {
            state.calculated = false;
            state.validationErr = "Введіть коректний кут α° (від 0,5 до 89,5°).";
            state.slide = cfg.inputSlides.indexOf(f.key);
            updateAll();
            return;
          }
          if (f.unitType === "len" && (!Number.isFinite(v) || v <= 0)) {
            state.calculated = false;
            state.validationErr = `Введіть коректне значення ${f.key} (> 0).`;
            state.slide = cfg.inputSlides.indexOf(f.key);
            updateAll();
            return;
          }
        }

        if (!state.pipe) {
          state.calculated = false;
          state.validationErr = "Оберіть діаметр труби зі списку.";
          state.slide = cfg.inputSlides.indexOf("dn");
          updateAll();
          return;
        }

        state.validationErr = "";
        state.calculated = true;
        state.slide = 0;
        yaw = 0;
        pitch = 0.05;
        zoom = 1.0;
        updateAll();
      }

      function runClear() {
        state.pipe = null;
        state.f1 = "";
        state.f2 = "";
        state.calculated = false;
        state.validationErr = "";
        state.slide = 0;
        inpEls.forEach(el => {
          if (el) el.value = "";
        });
        yaw = 0;
        pitch = 0.05;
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

      inpEls.forEach((inp, idx) => {
        const f = cfg.fields[idx];
        const box = boxEls[idx];
        inp.addEventListener("focus", () => {
          box.classList.add("focused");
          const si = getActiveSlides().indexOf(f.key);
          if (si >= 0) state.slide = si;
          updatePreviewCard(compute());
        });
        inp.addEventListener("blur", () => box.classList.remove("focused"));
        inp.addEventListener("input", () => {
          if (idx === 0) state.f1 = inp.value;
          else state.f2 = inp.value;
          state.calculated = false;
          state.validationErr = "";
          state.slide = cfg.inputSlides.indexOf(f.key);
          updateAll();
        });
      });

      container.querySelector("#w2-btn-pipe").onclick = () => {
        const si = getActiveSlides().indexOf("dn");
        if (si >= 0) state.slide = si;
        updatePreviewCard(compute());
        ctx.pipeDbModal.open({
          currentSelection: state.pipe,
          onSelect: sel => {
            state.pipe = sel;
            state.calculated = false;
            state.validationErr = "";
            state.slide = cfg.inputSlides.indexOf("dn");
            updateAll();
          }
        });
      };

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

// 1. S-обвід впритул (S=0)
export const wS0Module = createWelded2dModule({
  id: "w-s0",
  tag: "Обводи 2D · Зварні",
  title: "S-обвід впритул (S=0)",
  shortTitle: "S-обвід S=0",
  description: "Два однакові підрізні відводи впритул без котушки (H ≤ 2R).",
  siblings: [
    { id: "w-s0", label: "S=0" },
    { id: "w-s0-z90", label: "S=0 +90°" }
  ],
  fields: [{ key: "H", label: "Висота H", unitType: "len" }],
  inputSlides: ["H", "dn"],
  allSlides: ["arcs", "A", "alpha", "H", "dn"],
  solve: solveWS0,
  buildScene: host => buildSceneS0(host),
  buildHelpHtml: (r, unit, u) => `
    <div>S-обвід із двох однакових підрізних відводів упритул без котушки (умова: <b>H ≤ 2R</b>).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">α = arccos(1 − H / (2R))</span>
      <span class="help-formula">A = 2R × sin(α)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>Кут різу: <b class="amber">${formatAngle(r.alpha)}</b> · Довжина A: <b class="amber">${formatLength(r.A, unit)} ${u}</b></div>
           <div>Дуги: <span style="color:#f05a5b">${formatLength(r.arcOut, unit)}</span> / <span style="color:#38c172">${formatLength(r.arcMid, unit)}</span> / <span style="color:#60a5fa">${formatLength(r.arcIn, unit)} ${u}</span></div></div>`
        : ""
    }
  `
});

// 2. S=0 + 90° у +Z
export const wS0Z90Module = createWelded2dModule({
  id: "w-s0-z90",
  tag: "Обводи 2D · Зварні",
  title: "S=0 + 90° у +Z",
  shortTitle: "S=0 + 90° у +Z",
  description: "Підрізний відвід α° впритул до цілого відводу 90° у +Z без котушки.",
  siblings: [
    { id: "w-s0", label: "S=0" },
    { id: "w-s0-z90", label: "S=0 +90°" }
  ],
  fields: [{ key: "H", label: "Висота H", unitType: "len" }],
  inputSlides: ["H", "dn"],
  allSlides: ["arcs", "A", "alpha", "R", "H", "dn"],
  solve: solveWS0Z90,
  buildScene: host => buildSceneS0Z90(host),
  buildHelpHtml: (r, unit, u) => `
    <div>Вузол без котушки: нижній підрізний відвід α° зварений впритул із цілим відводом 90° у +Z (H ≤ 2R).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">α = 45° + arcsin((H − R) / (R√2))</span>
      <span class="help-formula">A = R × (sin α + cos α)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>Кут α: <b class="amber">${formatAngle(r.alpha)}</b> · A: <b class="amber">${formatLength(r.A, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 3. S-обвід із котушкою (α, H)
export const wSpoolAlphaModule = createWelded2dModule({
  id: "w-spool-alpha",
  tag: "Обводи 2D · Зварні",
  title: "S-обвід із котушкою (α, H)",
  shortTitle: "S-обвід (α, H)",
  description: "Паралельний зварний S-обвід із прямою котушкою P за кутом α° та висотою H.",
  siblings: [
    { id: "w-spool-alpha", label: "α, H" },
    { id: "w-spool-ah", label: "A, H" }
  ],
  fields: [
    { key: "alpha", label: "Кут α°", unitType: "deg" },
    { key: "H", label: "Висота H", unitType: "len" }
  ],
  inputSlides: ["alpha", "H", "dn"],
  allSlides: ["P", "arcs", "T", "K", "A", "alpha", "H", "dn"],
  solve: solveWSpoolAlpha,
  buildScene: host => buildSceneSpool(host, "alpha"),
  buildHelpHtml: (r, unit, u) => `
    <div>Паралельний зварний S-обвід із двох однакових відводів α° та прямої котушки P.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">K = R × tan(α / 2)</span>
      <span class="help-formula">T = H / sin(α) · P = T − 2K</span>
      <span class="help-formula">A = H / tan(α) + 2K</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>P = <b class="amber">${formatLength(r.P, unit)} ${u}</b> · T = <b>${formatLength(r.T, unit)} ${u}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 4. S-обвід із котушкою (A, H)
export const wSpoolAHModule = createWelded2dModule({
  id: "w-spool-ah",
  tag: "Обводи 2D · Зварні",
  title: "S-обвід із котушкою (A, H)",
  shortTitle: "S-обвід (A, H)",
  description: "Точний пошук кута α° та котушки P за заданими габаритами A та H.",
  siblings: [
    { id: "w-spool-alpha", label: "α, H" },
    { id: "w-spool-ah", label: "A, H" }
  ],
  fields: [
    { key: "A", label: "Довжина A", unitType: "len" },
    { key: "H", label: "Висота H", unitType: "len" }
  ],
  inputSlides: ["A", "H", "dn"],
  allSlides: ["P", "arcs", "T", "K", "alpha", "A", "H", "dn"],
  solve: solveWSpoolAH,
  buildScene: host => buildSceneSpool(host, "ah"),
  buildHelpHtml: (r, unit, u) => `
    <div>Паралельний зварний S-обвід за відомими монтажними габаритами A та H.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">tan(α/2) = H / (A + √(A² + H² − 4RH))</span>
      <span class="help-formula">P = H / sin(α) − 2R × tan(α/2)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha)}</b> · P = <b class="amber">${formatLength(r.P, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 5. Поворот 90° (α, H)
export const wTurn90AlphaModule = createWelded2dModule({
  id: "w-turn90-alpha",
  tag: "Обводи 2D · Зварні",
  title: "Поворот 90° (α, H)",
  shortTitle: "Поворот 90° (α, H)",
  description: "Поворот траси на 90° через два підрізні відводи α° та β = 90° − α° з котушкою P.",
  siblings: [
    { id: "w-turn90-alpha", label: "α, H" },
    { id: "w-turn90-ah", label: "A, H" }
  ],
  fields: [
    { key: "alpha", label: "Кут α°", unitType: "deg" },
    { key: "H", label: "Висота H", unitType: "len" }
  ],
  inputSlides: ["alpha", "H", "dn"],
  allSlides: ["P", "arcsA", "arcsB", "T", "K1", "K2", "A", "H"],
  solve: solveWTurn90Alpha,
  buildScene: host => buildSceneTurn90(host, "alpha"),
  buildHelpHtml: (r, unit, u) => `
    <div>Поворот на 90° у площині через два підрізні відводи (α + β = 90°) та котушку P.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">β = 90° − α · K1 = R·tan(α/2) · K2 = R·tan(β/2)</span>
      <span class="help-formula">T = (H − K2) / sin(α) · P = T − K1 − K2</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>P = <b class="amber">${formatLength(r.P, unit)} ${u}</b> · β = <b>${formatAngle(r.beta)}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 6. Поворот 90° (A, H)
export const wTurn90AHModule = createWelded2dModule({
  id: "w-turn90-ah",
  tag: "Обводи 2D · Зварні",
  title: "Поворот 90° (A, H)",
  shortTitle: "Поворот 90° (A, H)",
  description: "Поворот траси на 90° за відомими габаритами A та H (A > R, H > R).",
  siblings: [
    { id: "w-turn90-alpha", label: "α, H" },
    { id: "w-turn90-ah", label: "A, H" }
  ],
  fields: [
    { key: "A", label: "Довжина A", unitType: "len" },
    { key: "H", label: "Висота H", unitType: "len" }
  ],
  inputSlides: ["A", "H", "dn"],
  allSlides: ["P", "arcsA", "arcsB", "T", "K1", "K2", "alpha", "beta"],
  solve: solveWTurn90AH,
  buildScene: host => buildSceneTurn90(host, "ah"),
  buildHelpHtml: (r, unit, u) => `
    <div>Поворот на 90° за заданими габаритами A та H (кожен має бути більшим за R).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">α = atan2(H − R, A − R) · β = 90° − α</span>
      <span class="help-formula">P = √((A − R)² + (H − R)²)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha)}</b> · β = <b class="amber">${formatAngle(r.beta)}</b> · P = <b class="amber">${formatLength(r.P, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});
