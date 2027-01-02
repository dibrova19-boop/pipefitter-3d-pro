import * as THREE from "three";
import {
  createHollowCylinder,
  createHollowElbow,
  createSeamlessBent3DRollGeometry
} from "../cad/hollowPipeGeo.js";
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
  solveWRollParAlpha,
  solveWRollParAH,
  solveWRollUpAlpha,
  solveWRollUpAH,
  solveWRollSideAlpha,
  solveWRollSideAH,
  solveBRollParAlpha
} from "../solvers/rolling3dSolver.js";

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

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

function addWeldGroove(host, pos, dir, od, wall = 5.4) {
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const rootR = od * 0.5 - bevDepth + 0.25;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(rootR, Math.max(0.72, od * 0.0085), 10, 36),
    host.mats.seam
  );
  ring.position.copy(pos);
  ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize());
  host.group.add(ring);
}

/**
 * Будує референсний 3D-куб строго по торцях/вершинах A × H × B (#8ab4e8, opacity: 0.34).
 */
function addReferenceBox(host, x0, x1, y0, y1, z0, z1, diagPoints) {
  const c000 = new THREE.Vector3(x0, y0, z0);
  const c100 = new THREE.Vector3(x1, y0, z0);
  const c101 = new THREE.Vector3(x1, y0, z1);
  const c001 = new THREE.Vector3(x0, y0, z1);
  const c010 = new THREE.Vector3(x0, y1, z0);
  const c110 = new THREE.Vector3(x1, y1, z0);
  const c111 = new THREE.Vector3(x1, y1, z1);
  const c011 = new THREE.Vector3(x0, y1, z1);

  const boxEdgePts = [
    c000, c100, c100, c101, c101, c001, c001, c000,
    c010, c110, c110, c111, c111, c011, c011, c010,
    c000, c010, c100, c110, c101, c111, c001, c011
  ];
  const boxEdges = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(boxEdgePts),
    host.mats.boxEdge
  );
  boxEdges.renderOrder = 1;
  host.group.add(boxEdges);

  if (diagPoints && diagPoints.length) {
    const boxDiags = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(diagPoints),
      host.mats.boxDiag
    );
    boxDiags.computeLineDistances();
    boxDiags.renderOrder = 1;
    host.group.add(boxDiags);
  }

  const floorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0)),
    host.mats.boxFloor
  );
  floorMesh.rotation.x = -Math.PI * 0.5;
  floorMesh.position.set((x0 + x1) * 0.5, y0, (z0 + z1) * 0.5);
  floorMesh.renderOrder = 0;
  host.group.add(floorMesh);

  const wallMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(Math.abs(z1 - z0), Math.abs(y1 - y0)),
    host.mats.boxWall
  );
  wallMesh.rotation.y = Math.PI * 0.5;
  wallMesh.position.set(x1, (y0 + y1) * 0.5, (z0 + z1) * 0.5);
  wallMesh.renderOrder = 0;
  host.group.add(wallMesh);

  return { c000, c100, c101, c001, c010, c110, c111, c011 };
}

function svgArcDiagram(deg, badgeText, badgeColor, forceDec = false) {
  const a = clamp(Number.isFinite(deg) ? deg : 45, 3, 90);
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
  const uid = badgeText === "β" ? "B" : "A";
  const angTxt = formatAngle(deg, forceDec ? 1 : undefined);

  return `<svg class="arc-svg" viewBox="0 0 185 130">
    <defs>
      <marker id="arR${uid}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#f05a5b"/></marker>
      <marker id="arG${uid}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#38c172"/></marker>
      <marker id="arB${uid}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60a5fa"/></marker>
    </defs>
    <text x="10" y="18" font-size="14" font-weight="900" font-style="italic" fill="${badgeColor}" font-family="Inter,sans-serif">${badgeText}</text>
    <path d="${bg(rOut)}" fill="none" stroke="#334863" stroke-width="1.2"/>
    <path d="${bg(rMid)}" fill="none" stroke="#334863" stroke-width="1"/>
    <path d="${bg(rIn)}"  fill="none" stroke="#334863" stroke-width="1.2"/>
    <path d="M${cx - rOut},${cy} A${rOut},${rOut} 0 0,1 ${xo.toFixed(1)},${yo.toFixed(1)} L${xi.toFixed(1)},${yi.toFixed(1)} A${rIn},${rIn} 0 0,0 ${cx - rIn},${cy} Z" fill="rgba(148,163,184,0.16)"/>
    <path d="M${cx - rOut},${cy} A${rOut},${rOut} 0 0,1 ${xo.toFixed(1)},${yo.toFixed(1)}" fill="none" stroke="#f05a5b" stroke-width="2.6" marker-end="url(#arR${uid})"/>
    <path d="M${cx - rMid},${cy} A${rMid},${rMid} 0 0,1 ${xm.toFixed(1)},${ym.toFixed(1)}" fill="none" stroke="#38c172" stroke-width="2.2" marker-end="url(#arG${uid})"/>
    <path d="M${cx - rIn},${cy}  A${rIn},${rIn}   0 0,1 ${xi.toFixed(1)},${yi.toFixed(1)}" fill="none" stroke="#60a5fa" stroke-width="2.2" marker-end="url(#arB${uid})"/>
    <line x1="${cx - rOut}" y1="${cy}" x2="${cx - rIn}" y2="${cy}" stroke="#f8fafc" stroke-width="1.4"/>
    <line x1="${xo.toFixed(1)}" y1="${yo.toFixed(1)}" x2="${xi.toFixed(1)}" y2="${yi.toFixed(1)}" stroke="#f8fafc" stroke-width="1.5"/>
    <text x="150" y="104" font-size="12.5" font-weight="800" font-style="italic" fill="#f8fafc" font-family="JetBrains Mono,monospace">${angTxt}</text>
  </svg>`;
}

// =========================================================================
// КАНОНІЧНІ 3D-СЦЕНИ ПРОСТОРОВИХ 3D ROLLING МОДУЛІВ (1-в-1 ІЗ ЕТАЛОНІВ)
// =========================================================================
function buildSceneRollParWelded(host) {
  const D = 139.7;
  const R = 190.0;
  const wall = 5.4;
  const ar = 54.0 * D2R;
  const th = 41.2 * D2R;
  const safeP = 420.0;
  const stubLen = 170.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const sinT = Math.sin(th);
  const cosT = Math.cos(th);
  const K = R * Math.tan(ar * 0.5);

  const vX = new THREE.Vector3(1, 0, 0);
  const uRoll = new THREE.Vector3(0, cosT, -sinT);
  const t1 = vX.clone().multiplyScalar(cosA).addScaledVector(uRoll, sinA);
  const nUp = vX.clone().multiplyScalar(-sinA).addScaledVector(uRoll, cosA);
  const nDown = nUp.clone().negate();

  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pE1Start = new THREE.Vector3(0, 0, 0);
  const V1 = new THREE.Vector3(K, 0, 0);
  const C1 = uRoll.clone().multiplyScalar(R);
  const pE1End = new THREE.Vector3(R * sinA, R * (1 - cosA) * cosT, -R * (1 - cosA) * sinT);

  const pE2Start = pE1End.clone().addScaledVector(t1, safeP);
  const V2 = pE2Start.clone().addScaledVector(t1, K);
  const C2 = pE2Start.clone().addScaledVector(nDown, R);
  const pE2End = C2.clone().addScaledVector(uRoll, R);
  const pRightEnd = pE2End.clone().addScaledVector(vX, stubLen);

  addPipeMesh(host, pLeftStart, pE1Start, D, wall);
  addWeldGroove(host, pE1Start, vX, D, wall);

  const eU1 = uRoll.clone().negate();
  const eV1 = vX.clone();
  const eW1 = new THREE.Vector3().crossVectors(eU1, eV1).normalize();
  const geoE1 = createHollowElbow(C1, eU1, eV1, eW1, R, D, wall, 0, ar, 34, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE1End, t1, D, wall);

  addPipeMesh(host, pE1End, pE2Start, D, wall);
  addWeldGroove(host, pE2Start, t1, D, wall);

  const eU2 = nUp.clone();
  const eV2 = t1.clone();
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, ar, 34, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE2End, vX, D, wall);
  addPipeMesh(host, pE2End, pRightEnd, D, wall);

  const x0 = pE1Start.x;
  const x1 = pE2End.x;
  const y0 = 0;
  const y1 = pE2End.y;
  const z0 = 0;
  const z1 = pE2End.z;

  const v2Floor = new THREE.Vector3(V2.x, 0, V2.z);
  const sqSz = 40;
  const sqUp = new THREE.Vector3(x1, y0 + sqSz, z1);
  const sqCor = new THREE.Vector3(x1, y0 + sqSz, z1 + sqSz);
  const sqFwd = new THREE.Vector3(x1, y0, z1 + sqSz);

  const corners = addReferenceBox(host, x0, x1, y0, y1, z0, z1, [
    V1, v2Floor,
    new THREE.Vector3(x1, y1, z1), new THREE.Vector3(x1, y0, z0),
    sqUp, sqCor,
    sqCor, sqFwd
  ]);

  const dInner = D * 0.5 + 64;
  const dOuter = dInner + 82;
  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const aDropY = -(D * 0.5 + 52);
  const aL = new THREE.Vector3(x0, aDropY, z0);
  const aR = new THREE.Vector3(x1, aDropY, z0);

  const mid1 = C1.clone()
    .addScaledVector(eU1, R * Math.cos(ar * 0.5))
    .addScaledVector(eV1, R * Math.sin(ar * 0.5));
  const mid2 = C2.clone()
    .addScaledVector(eU2, R * Math.cos(ar * 0.5))
    .addScaledVector(eV2, R * Math.sin(ar * 0.5));

  const dnX = -stubLen - 32;
  const dim = {
    hasBeta: false,
    isBent: false,
    V1,
    V2,
    pE1End,
    pE2Start,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: corners.c100.clone(),
    hTop: corners.c110.clone(),
    hExtTop: corners.c111.clone(),
    bBack: corners.c101.clone(),
    bFront: corners.c100.clone(),
    aL,
    aR,
    aE1: corners.c000.clone(),
    aE2: corners.c100.clone(),
    gammaO: V1,
    gammaR: 250,
    gammaDirFloor: v2Floor.clone().sub(V1).normalize(),
    gammaDirDiag: V2.clone().sub(V1).normalize(),
    gammaFloorEnd: v2Floor,
    thO: corners.c111.clone(),
    thR: Math.min(corners.c111.y, Math.abs(corners.c111.z)) * 0.56,
    thVertEnd: corners.c101.clone(),
    thDiagEnd: corners.c100.clone(),
    alphaP: mid1,
    alphaP2: mid2,
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };

  const rad = D * 0.52;
  const fitPtsMain = [
    pLeftStart.clone().add(new THREE.Vector3(0, rad, 0)),
    pLeftStart.clone().add(new THREE.Vector3(0, -rad, 0)),
    pRightEnd.clone().add(new THREE.Vector3(0, rad, 0)),
    pRightEnd.clone().add(new THREE.Vector3(0, -rad, 0)),
    pE1End,
    pE2Start,
    pE2End,
    tA.clone().addScaledVector(nUp, 28),
    tB.clone().addScaledVector(nUp, 28),
    aL.clone().add(new THREE.Vector3(-10, -18, 0)),
    aR.clone().add(new THREE.Vector3(18, -18, 0)),
    corners.c110.clone().add(new THREE.Vector3(28, 12, 8)),
    corners.c100.clone().add(new THREE.Vector3(28, -12, 12)),
    corners.c101,
    corners.c111
  ];
  const fitPtsMini = [
    ...fitPtsMain,
    dim.dnTop.clone().add(new THREE.Vector3(-24, 8, 0)),
    dim.dnBot.clone().add(new THREE.Vector3(-24, -8, 0))
  ];

  return { span: 1020, defYaw: -0.44, defPitch: 0.24, dim, fitPtsMain, fitPtsMini };
}

function buildSceneRollUpWelded(host) {
  const D = 132.0;
  const R = 178.0;
  const wall = 5.4;
  const ar = 60.0 * D2R;
  const th = 41.2 * D2R;
  const safeP = 420.0;
  const stubLen = 165.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const sinT = Math.sin(th);
  const cosT = Math.cos(th);
  const K1 = R * Math.tan(ar * 0.5);

  const vX = new THREE.Vector3(1, 0, 0);
  const vY = new THREE.Vector3(0, 1, 0);
  const uRoll = new THREE.Vector3(0, cosT, -sinT);
  const t1 = vX.clone().multiplyScalar(cosA).addScaledVector(uRoll, sinA);
  const nUp = vX.clone().multiplyScalar(-sinA).addScaledVector(uRoll, cosA);

  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pE1Start = new THREE.Vector3(0, 0, 0);
  const V1 = new THREE.Vector3(K1, 0, 0);
  const C1 = uRoll.clone().multiplyScalar(R);
  const pE1End = new THREE.Vector3(R * sinA, R * (1 - cosA) * cosT, -R * (1 - cosA) * sinT);
  const pE2Start = pE1End.clone().addScaledVector(t1, safeP);

  const br = Math.acos(clamp(t1.dot(vY), -1, 1));
  const K2 = R * Math.tan(br * 0.5);
  const V2 = pE2Start.clone().addScaledVector(t1, K2);
  const nPlane2 = new THREE.Vector3().crossVectors(t1, vY).normalize();
  const rIn2 = new THREE.Vector3().crossVectors(nPlane2, t1).normalize();
  const C2 = pE2Start.clone().addScaledVector(rIn2, R);
  const eU2 = rIn2.clone().negate();
  const eV2 = t1.clone();
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const pE2End = V2.clone().addScaledVector(vY, K2);
  const pTopEnd = pE2End.clone().addScaledVector(vY, stubLen);

  addPipeMesh(host, pLeftStart, pE1Start, D, wall);
  addWeldGroove(host, pE1Start, vX, D, wall);

  const eU1 = uRoll.clone().negate();
  const eV1 = vX.clone();
  const eW1 = new THREE.Vector3().crossVectors(eU1, eV1).normalize();
  const geoE1 = createHollowElbow(C1, eU1, eV1, eW1, R, D, wall, 0, ar, 34, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE1End, t1, D, wall);

  addPipeMesh(host, pE1End, pE2Start, D, wall);
  addWeldGroove(host, pE2Start, t1, D, wall);

  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, br, 34, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE2End, vY, D, wall);
  addPipeMesh(host, pE2End, pTopEnd, D, wall);

  const x0 = pE1Start.x;
  const x1 = pE2End.x;
  const y0 = 0;
  const y1 = pE2End.y;
  const z0 = 0;
  const z1 = pE2End.z;

  const sqSz = 40;
  const sqUp = new THREE.Vector3(x1, y0 + sqSz, z1);
  const sqCor = new THREE.Vector3(x1, y0 + sqSz, z1 + sqSz);
  const sqFwd = new THREE.Vector3(x1, y0, z1 + sqSz);

  const corners = addReferenceBox(host, x0, x1, y0, y1, z0, z1, [
    V1, new THREE.Vector3(x1, y0, z1),
    V2, new THREE.Vector3(x1, y0, z0),
    sqUp, sqCor,
    sqCor, sqFwd
  ]);

  const dInner = D * 0.5 + 62;
  const dOuter = dInner + 82;
  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const aDropY = -(D * 0.5 + 50);
  const aL = new THREE.Vector3(x0, aDropY, z0);
  const aR = new THREE.Vector3(x1, aDropY, z0);

  const mid1 = C1.clone()
    .addScaledVector(eU1, R * Math.cos(ar * 0.5))
    .addScaledVector(eV1, R * Math.sin(ar * 0.5));
  const mid2 = C2.clone()
    .addScaledVector(eU2, R * Math.cos(br * 0.5))
    .addScaledVector(eV2, R * Math.sin(br * 0.5));

  const dnX = -stubLen - 32;
  const dim = {
    hasBeta: true,
    isBent: false,
    V1,
    V2,
    pE1End,
    pE2Start,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: corners.c100.clone(),
    hTop: corners.c110.clone(),
    hExtTop: corners.c111.clone(),
    bBack: corners.c101.clone(),
    bFront: corners.c100.clone(),
    aL,
    aR,
    aE1: corners.c000.clone(),
    aE2: corners.c100.clone(),
    gammaO: V1,
    gammaR: 245,
    gammaDirFloor: corners.c101.clone().sub(V1).normalize(),
    gammaDirDiag: V2.clone().sub(V1).normalize(),
    gammaFloorEnd: corners.c101.clone(),
    thO: V2.clone(),
    thR: Math.min(V2.y, Math.abs(V2.z)) * 0.56,
    thVertEnd: corners.c101.clone(),
    thDiagEnd: corners.c100.clone(),
    alphaP: mid1,
    betaP: mid2,
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };

  const rad = D * 0.52;
  const fitPtsMain = [
    pLeftStart.clone().add(new THREE.Vector3(0, rad, 0)),
    pLeftStart.clone().add(new THREE.Vector3(0, -rad, 0)),
    pTopEnd.clone().add(new THREE.Vector3(rad, 8, 0)),
    pTopEnd.clone().add(new THREE.Vector3(-rad, 8, 0)),
    pE1End,
    pE2Start,
    pE2End,
    tA.clone().addScaledVector(nUp, 28),
    tB.clone().addScaledVector(nUp, 28),
    aL.clone().add(new THREE.Vector3(-8, -18, 0)),
    aR.clone().add(new THREE.Vector3(16, -18, 0)),
    corners.c110.clone().add(new THREE.Vector3(28, 12, 8)),
    corners.c100.clone().add(new THREE.Vector3(28, -10, 8)),
    corners.c101,
    corners.c111
  ];
  const fitPtsMini = [
    ...fitPtsMain,
    dim.dnTop.clone().add(new THREE.Vector3(-24, 8, 0)),
    dim.dnBot.clone().add(new THREE.Vector3(-24, -8, 0))
  ];

  return { span: 980, defYaw: -0.44, defPitch: 0.22, dim, fitPtsMain, fitPtsMini };
}

function buildSceneRollSideWelded(host) {
  const D = 122.0;
  const R = 166.0;
  const wall = 5.2;
  const ar = 55.0 * D2R;
  const th = 46.5 * D2R;
  const safeP = 420.0;
  const stubLen = 152.0;
  const sideStubLen = 112.0;

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const sinT = Math.sin(th);
  const cosT = Math.cos(th);
  const K1 = R * Math.tan(ar * 0.5);

  const vX = new THREE.Vector3(1, 0, 0);
  const vSide = new THREE.Vector3(0, 0, -1);
  const uRoll = new THREE.Vector3(0, cosT, -sinT);
  const t1 = vX.clone().multiplyScalar(cosA).addScaledVector(uRoll, sinA);
  const nUp = vX.clone().multiplyScalar(-sinA).addScaledVector(uRoll, cosA);

  const pLeftStart = new THREE.Vector3(-stubLen, 0, 0);
  const pE1Start = new THREE.Vector3(0, 0, 0);
  const V1 = new THREE.Vector3(K1, 0, 0);
  const C1 = uRoll.clone().multiplyScalar(R);
  const pE1End = new THREE.Vector3(R * sinA, R * (1 - cosA) * cosT, -R * (1 - cosA) * sinT);
  const pE2Start = pE1End.clone().addScaledVector(t1, safeP);

  const br = Math.acos(clamp(t1.dot(vSide), -1, 1));
  const K2 = R * Math.tan(br * 0.5);
  const V2 = pE2Start.clone().addScaledVector(t1, K2);
  const nPlane2 = new THREE.Vector3().crossVectors(t1, vSide).normalize();
  const rIn2 = new THREE.Vector3().crossVectors(nPlane2, t1).normalize();
  const C2 = pE2Start.clone().addScaledVector(rIn2, R);
  const eU2 = rIn2.clone().negate();
  const eV2 = t1.clone();
  const eW2 = new THREE.Vector3().crossVectors(eU2, eV2).normalize();
  const pE2End = V2.clone().addScaledVector(vSide, K2);
  const pSideEnd = pE2End.clone().addScaledVector(vSide, sideStubLen);

  addPipeMesh(host, pLeftStart, pE1Start, D, wall);
  addWeldGroove(host, pE1Start, vX, D, wall);

  const eU1 = uRoll.clone().negate();
  const eV1 = vX.clone();
  const eW1 = new THREE.Vector3().crossVectors(eU1, eV1).normalize();
  const geoE1 = createHollowElbow(C1, eU1, eV1, eW1, R, D, wall, 0, ar, 34, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE1, [host.mats.elbowBot, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE1End, t1, D, wall);

  addPipeMesh(host, pE1End, pE2Start, D, wall);
  addWeldGroove(host, pE2Start, t1, D, wall);

  const geoE2 = createHollowElbow(C2, eU2, eV2, eW2, R, D, wall, 0, br, 34, 40, {
    bevelStart: true,
    bevelEnd: true
  });
  host.group.add(new THREE.Mesh(geoE2, [host.mats.elbowTop, host.mats.rim, host.mats.bore, host.mats.bevel]));
  addWeldGroove(host, pE2End, vSide, D, wall);
  addPipeMesh(host, pE2End, pSideEnd, D, wall);

  const x0 = pE1Start.x;
  const x1 = pE2End.x;
  const y0 = 0;
  const y1 = pE2End.y;
  const z0 = 0;
  const z1 = pE2End.z;

  const v2Floor = new THREE.Vector3(V2.x, 0, V2.z);
  const sqSz = 38;
  const sqUp = new THREE.Vector3(x1, y0 + sqSz, V2.z);
  const sqCor = new THREE.Vector3(x1, y0 + sqSz, V2.z + sqSz);
  const sqFwd = new THREE.Vector3(x1, y0, V2.z + sqSz);

  const corners = addReferenceBox(host, x0, x1, y0, y1, z0, z1, [
    V1, v2Floor,
    V2, v2Floor,
    V2, new THREE.Vector3(x1, y0, z0),
    sqUp, sqCor,
    sqCor, sqFwd
  ]);

  const dInner = D * 0.5 + 56;
  const dOuter = dInner + 76;
  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const aDropY = -(D * 0.5 + 48);
  const aL = new THREE.Vector3(x0, aDropY, z0);
  const aR = new THREE.Vector3(x1, aDropY, z0);

  const mid1 = C1.clone()
    .addScaledVector(eU1, R * Math.cos(ar * 0.5))
    .addScaledVector(eV1, R * Math.sin(ar * 0.5));
  const mid2 = C2.clone()
    .addScaledVector(eU2, R * Math.cos(br * 0.5))
    .addScaledVector(eV2, R * Math.sin(br * 0.5));

  const dnX = -stubLen - 30;
  const dim = {
    hasBeta: true,
    isBent: false,
    V1,
    V2,
    pE1End,
    pE2Start,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: corners.c100.clone(),
    hTop: corners.c110.clone(),
    hExtTop: corners.c111.clone(),
    bBack: corners.c101.clone(),
    bFront: corners.c100.clone(),
    aL,
    aR,
    aE1: corners.c000.clone(),
    aE2: corners.c100.clone(),
    gammaO: V1,
    gammaR: 240,
    gammaDirFloor: v2Floor.clone().sub(V1).normalize(),
    gammaDirDiag: V2.clone().sub(V1).normalize(),
    gammaFloorEnd: v2Floor,
    thO: V2.clone(),
    thR: Math.min(V2.y, Math.abs(V2.z)) * 0.58,
    thVertEnd: v2Floor.clone(),
    thDiagEnd: corners.c100.clone(),
    alphaP: mid1,
    betaP: mid2,
    pPipeLbl: new THREE.Vector3(-stubLen * 0.52, 0, D * 0.56),
    dnTop: new THREE.Vector3(dnX, D * 0.5, 0),
    dnBot: new THREE.Vector3(dnX, -D * 0.5, 0),
    dnE1: new THREE.Vector3(-stubLen, D * 0.5, 0),
    dnE2: new THREE.Vector3(-stubLen, -D * 0.5, 0)
  };

  const rad = D * 0.52;
  const fitPtsMain = [
    pLeftStart.clone().add(new THREE.Vector3(0, rad, 0)),
    pLeftStart.clone().add(new THREE.Vector3(0, -rad, 0)),
    pSideEnd.clone().add(new THREE.Vector3(rad, 0, 0)),
    pSideEnd.clone().add(new THREE.Vector3(-rad, 0, 0)),
    pSideEnd.clone().add(new THREE.Vector3(0, rad, 0)),
    pSideEnd.clone().add(new THREE.Vector3(0, -rad, 0)),
    pE1End,
    pE2Start,
    pE2End,
    tA.clone().addScaledVector(nUp, 26),
    tB.clone().addScaledVector(nUp, 26),
    aL.clone().add(new THREE.Vector3(-6, -18, 0)),
    aR.clone().add(new THREE.Vector3(14, -18, 0)),
    corners.c110.clone().add(new THREE.Vector3(28, 12, 8)),
    corners.c100.clone().add(new THREE.Vector3(28, -10, 8)),
    corners.c101,
    corners.c111
  ];
  const fitPtsMini = [
    ...fitPtsMain,
    dim.dnTop.clone().add(new THREE.Vector3(-24, 8, 0)),
    dim.dnBot.clone().add(new THREE.Vector3(-24, -8, 0))
  ];

  return { span: 940, defYaw: -0.44, defPitch: 0.22, dim, fitPtsMain, fitPtsMini };
}

function buildSceneRollParBent(host) {
  const D = 112.0;
  const R = 210.0;
  const wall = 5.0;
  const ar = 46.0 * D2R;
  const th = 50.1 * D2R;
  const straightP = 320.0;
  const stubLen = 152.0;

  const built = createSeamlessBent3DRollGeometry(D, wall, R, ar, th, straightP, stubLen, 42);
  host.group.add(
    new THREE.Mesh(built.geo, [host.mats.pipe, host.mats.rim, host.mats.bore, host.mats.bevel])
  );

  const { V1, V2, C1, pE1End, pE2Start, pLeftEnd, pRightEnd, nUp, mid1, mid2 } = built;

  const x0 = V1.x;
  const x1 = V2.x;
  const y0 = 0;
  const y1 = V2.y;
  const z0 = 0;
  const z1 = V2.z;

  const sqSz = 38;
  const sqUp = new THREE.Vector3(x1, y0 + sqSz, z1);
  const sqCor = new THREE.Vector3(x1, y0 + sqSz, z1 + sqSz);
  const sqFwd = new THREE.Vector3(x1, y0, z1 + sqSz);

  const corners = addReferenceBox(host, x0, x1, y0, y1, z0, z1, [
    V1, new THREE.Vector3(x1, y0, z1),
    V2, new THREE.Vector3(x1, y0, z0),
    sqUp, sqCor,
    sqCor, sqFwd
  ]);

  const dInner = D * 0.5 + 54;
  const dOuter = dInner + 74;
  const tA = V1.clone().addScaledVector(nUp, dOuter);
  const tB = V2.clone().addScaledVector(nUp, dOuter);
  const k1A = V1.clone().addScaledVector(nUp, dInner);
  const k1B = pE1End.clone().addScaledVector(nUp, dInner);
  const pA = k1B.clone();
  const pB = pE2Start.clone().addScaledVector(nUp, dInner);
  const k2A = pB.clone();
  const k2B = V2.clone().addScaledVector(nUp, dInner);

  const aDropY = -(D * 0.5 + 48);
  const aL = new THREE.Vector3(x0, aDropY, z0);
  const aR = new THREE.Vector3(x1, aDropY, z0);

  const dim = {
    hasBeta: false,
    isBent: true,
    V1,
    V2,
    C1,
    arcMidPt: mid1,
    pE1End,
    pE2Start,
    tA,
    tB,
    k1A,
    k1B,
    k2A,
    k2B,
    pA,
    pB,
    hBot: corners.c100.clone(),
    hTop: corners.c110.clone(),
    hExtTop: corners.c111.clone(),
    bBack: corners.c101.clone(),
    bFront: corners.c100.clone(),
    aL,
    aR,
    aE1: corners.c000.clone(),
    aE2: corners.c100.clone(),
    gammaO: V1,
    gammaR: 240,
    gammaDirFloor: corners.c101.clone().sub(V1).normalize(),
    gammaDirDiag: V2.clone().sub(V1).normalize(),
    gammaFloorEnd: corners.c101.clone(),
    thO: V2.clone(),
    thR: Math.min(V2.y, Math.abs(V2.z)) * 0.58,
    thVertEnd: corners.c101.clone(),
    thDiagEnd: corners.c100.clone(),
    alphaP: mid1,
    alphaP2: mid2
  };

  const rad = D * 0.52;
  const fitPtsMain = [
    pLeftEnd.clone().add(new THREE.Vector3(0, rad, 0)),
    pLeftEnd.clone().add(new THREE.Vector3(0, -rad, 0)),
    pRightEnd.clone().add(new THREE.Vector3(0, rad, 0)),
    pRightEnd.clone().add(new THREE.Vector3(0, -rad, 0)),
    pE1End,
    pE2Start,
    tA.clone().addScaledVector(nUp, 26),
    tB.clone().addScaledVector(nUp, 26),
    aL.clone().add(new THREE.Vector3(-8, -18, 0)),
    aR.clone().add(new THREE.Vector3(16, -18, 0)),
    corners.c110.clone().add(new THREE.Vector3(28, 12, 8)),
    corners.c100.clone().add(new THREE.Vector3(26, -10, 14)),
    corners.c101,
    corners.c111,
    C1
  ];

  return { span: 940, defYaw: -0.44, defPitch: 0.24, dim, fitPtsMain, fitPtsMini: fitPtsMain };
}

// =========================================================================
// ЄДИНА ФАБРИКА ПРОСТОРОВИХ 3D ROLLING МОДУЛІВ (calcLayout + viewportHost)
// =========================================================================
function createRolling3dModule(cfg) {
  const isAH = cfg.inputMode === "ah";
  const isBent = Boolean(cfg.isBent);

  return {
    id: cfg.id,
    title: cfg.title,
    tag: cfg.tag,
    description: cfg.description,

    mount(container, ctx) {
      const host = ctx.viewportHost;
      const state = {
        pipe: null,
        f1: "", // alpha або A
        H: "",
        B: "",
        R: "", // опційний CLR для гнутого 3D Rolling
        calculated: false,
        slide: 0,
        validationErr: ""
      };

      let yaw = -0.44;
      let pitch = 0.23;
      let zoom = 1.0;
      let sceneData = null;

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

      const fourthFieldHtml = isBent
        ? `<div class="fld">
            <div class="fld-lbl fld-lbl-flex">
              <span>Радіус R</span>
              <span class="sub-std" id="r3-max-r">опц.</span>
            </div>
            <div class="inp-box" id="r3-box-r">
              <input class="inp-field" id="r3-inp-r" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
              <span class="inp-unit" data-utype="len">mm</span>
            </div>
          </div>`
        : `<div class="fld">
            <div class="fld-lbl fld-lbl-flex">
              <span>Труба</span>
              <span class="sub-std" id="r3-std-tag">EN · 3D</span>
            </div>
            <button class="wstype-pipe-btn" id="r3-btn-pipe" type="button">
              <span class="pipe-select-txt is-empty" id="r3-pipe-txt">Оберіть трубу</span>
              <span class="pipe-select-chev">▾</span>
            </button>
          </div>`;

      const inputsHtml = `
        ${siblingsHtml}
        <div class="fld">
          <div class="fld-lbl">${f1Label}</div>
          <div class="inp-box" id="r3-box-f1">
            <input class="inp-field" id="r3-inp-f1" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
            <span class="inp-unit" ${f1UnitAttr}>${f1UnitInit}</span>
          </div>
        </div>
        <div class="fld">
          <div class="fld-lbl">Висота H</div>
          <div class="inp-box" id="r3-box-h">
            <input class="inp-field" id="r3-inp-h" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
            <span class="inp-unit" data-utype="len">mm</span>
          </div>
        </div>
        <div class="fld">
          <div class="fld-lbl">Зміщення B</div>
          <div class="inp-box" id="r3-box-b">
            <input class="inp-field" id="r3-inp-b" type="text" inputmode="decimal" placeholder="—" autocomplete="off" />
            <span class="inp-unit" data-utype="len">mm</span>
          </div>
        </div>
        ${fourthFieldHtml}
      `;

      const getActiveSlides = r => {
        if (!state.calculated) return cfg.inputSlides;
        if (isBent) {
          const hasR = r ? r.hasR : parseNum(state.R) > 0;
          return hasR ? cfg.slidesWithR : cfg.slidesNoR;
        }
        return cfg.allSlides;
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

      const inputsCol = container.querySelector("[data-cl-inputs]");
      if (inputsCol) inputsCol.classList.add("compact-4");

      container.querySelectorAll("[data-sib]").forEach(btn => {
        btn.onclick = () => {
          const targetId = btn.dataset.sib;
          if (targetId && targetId !== cfg.id) ctx.navigate(targetId);
        };
      });

      const inpF1 = container.querySelector("#r3-inp-f1");
      const inpH = container.querySelector("#r3-inp-h");
      const inpB = container.querySelector("#r3-inp-b");
      const inpR = container.querySelector("#r3-inp-r");
      const boxF1 = container.querySelector("#r3-box-f1");
      const boxH = container.querySelector("#r3-box-h");
      const boxB = container.querySelector("#r3-box-b");
      const boxR = container.querySelector("#r3-box-r");
      const pipeTxtEl = container.querySelector("#r3-pipe-txt");
      const stdTagEl = container.querySelector("#r3-std-tag");
      const maxREl = container.querySelector("#r3-max-r");

      function compute() {
        const gs = getGlobalState();
        const unit = gs.unit;
        const toMm = v => (Number.isFinite(v) ? (unit === "in" ? v * 25.4 : v) : NaN);

        const raw1 = parseNum(state.f1);
        const rawH = parseNum(state.H);
        const rawB = parseNum(state.B);

        const H = toMm(rawH);
        const B = toMm(rawB);
        const A_in = isAH ? toMm(raw1) : NaN;
        const alpha_in = !isAH ? raw1 : NaN;

        if (isBent) {
          const rawR = parseNum(state.R);
          const R = Number.isFinite(rawR) && rawR > 0 ? toMm(rawR) : NaN;
          let maxR = NaN;
          if (
            Number.isFinite(alpha_in) &&
            alpha_in > 0 &&
            alpha_in < 90 &&
            Number.isFinite(H) &&
            H >= 0 &&
            Number.isFinite(B) &&
            B >= 0
          ) {
            const L = Math.hypot(H, B);
            if (L > 0) maxR = L / (2 * (1 - Math.cos(alpha_in * D2R)));
          }
          if (!state.calculated) {
            return {
              calculated: false,
              hasR: Number.isFinite(R),
              alpha: alpha_in,
              H,
              B,
              R,
              maxR,
              err: state.validationErr || ""
            };
          }
          const solved = cfg.solve({
            alpha: alpha_in,
            H,
            B,
            R: Number.isFinite(R) ? R : undefined
          });
          if (!solved.valid) {
            return {
              calculated: false,
              hasR: Number.isFinite(R),
              alpha: alpha_in,
              H,
              B,
              R,
              maxR,
              ...solved,
              err: solved.err || state.validationErr
            };
          }
          return { calculated: true, ...solved };
        }

        const p = state.pipe;
        if (!state.calculated || !p) {
          return {
            calculated: false,
            p,
            D: p ? p.od : NaN,
            R: p ? p.r : NaN,
            wall: p ? p.wall : NaN,
            alpha: alpha_in,
            A: A_in,
            H,
            B,
            err: state.validationErr || ""
          };
        }

        const payload = {
          od: p.od,
          r: p.r,
          wall: p.wall,
          H,
          B
        };
        if (isAH) payload.A = A_in;
        else payload.alpha = alpha_in;

        const solved = cfg.solve(payload);
        if (!solved.valid) {
          return {
            calculated: false,
            p,
            D: p.od,
            R: p.r,
            wall: p.wall,
            alpha: alpha_in,
            A: A_in,
            H,
            B,
            ...solved,
            err: solved.err || state.validationErr
          };
        }
        return {
          calculated: true,
          p,
          ...solved
        };
      }

      function buildDimensionsSvg(w, h, onlyKey, r) {
        if (!sceneData) return "";
        const d = sceneData.dim;
        const unit = getGlobalState().unit;
        const isMini = Boolean(onlyKey);
        const showRK = !isBent || Boolean(r && r.calculated && r.hasR);
        const fs = isMini ? 12.2 : 11.2;
        const swMain = isMini ? 1.85 : 1.5;
        const idP = isMini ? "mn" : "vp";
        const mkSz = isMini ? 5.5 : 6.8;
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
          ${mkDef("c", "#38bdf8")}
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

        const lblAlong = (a, b, txt, col, offsetPx = -11, rotate = true, customFs = fs) => {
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
        const pText = r && r.calculated && showRK ? `P = ${formatLength(r.P, unit)}` : "P";
        const hText = r && r.calculated ? `H = ${formatLength(r.H, unit)}` : "H";
        const bText = r && r.calculated ? `B = ${formatLength(r.B, unit)}` : "B";
        const aText = r && r.calculated ? `A = ${formatLength(r.A, unit)}` : "A";
        const gammaText = r && r.calculated ? `γ = ${formatAngle(r.gamma, 1)}` : "γ";
        const thetaText = r && r.calculated ? `θ = ${formatAngle(r.theta, 1)}` : "θ";

        // 1. Просторова діагональ T
        if (show("T")) {
          const isPrimaryGold = isBent && !showRK;
          const col = isPrimaryGold ? "#f5b041" : "#e2e8f0";
          const arr = isPrimaryGold ? "y" : "w";
          out += drawLine(d.V1, d.tA, "rgba(226,232,240,0.42)", 0.9);
          out += drawLine(d.V2, d.tB, "rgba(226,232,240,0.42)", 0.9);
          out += drawLine(d.tA, d.tB, col, swMain, arr);
          out += lblAlong(d.tA, d.tB, isMini ? "T" : tText, isPrimaryGold ? "#f5b041" : "#f8fafc", -11, !isMini);
        }

        // 2. Вильоти K або K1 / K2
        if (d.hasBeta) {
          if (show("K1")) {
            const k1Txt = r && r.calculated ? `K1 = ${formatLength(r.K1, unit)}` : "K1";
            const kCol = isMini ? "#38c172" : "#e2e8f0";
            const kArr = isMini ? "g" : "w";
            out += drawLine(d.V1, d.k1A, "rgba(226,232,240,0.42)", 0.9);
            out += drawLine(d.pE1End, d.k1B, "rgba(226,232,240,0.46)", 0.9);
            out += drawLine(d.k1A, d.k1B, kCol, swMain, kArr);
            out += lblAlong(d.k1A, d.k1B, isMini ? "K1" : k1Txt, kCol, -11, true, isMini ? 12 : 10.1);
          }
          if (show("K2")) {
            const k2Txt = r && r.calculated ? `K2 = ${formatLength(r.K2, unit)}` : "K2";
            const kCol = isMini ? "#38bdf8" : "#e2e8f0";
            const kArr = isMini ? "c" : "w";
            out += drawLine(d.pE2Start, d.k2A, "rgba(226,232,240,0.46)", 0.9);
            out += drawLine(d.V2, d.k2B, "rgba(226,232,240,0.42)", 0.9);
            out += drawLine(d.k2A, d.k2B, kCol, swMain, kArr);
            out += lblAlong(d.k2A, d.k2B, isMini ? "K2" : k2Txt, kCol, -11, true, isMini ? 12 : 10.1);
          }
        } else if ((showRK && !isMini) || onlyKey === "K") {
          const kTxt = r && r.calculated && showRK ? `K = ${formatLength(r.K, unit)}` : "K";
          const kCol = isMini ? "#38c172" : "#e2e8f0";
          const kArr = isMini ? "g" : "w";
          out += drawLine(d.V1, d.k1A, "rgba(226,232,240,0.42)", 0.9);
          out += drawLine(d.pE1End, d.k1B, "rgba(226,232,240,0.46)", 0.9);
          out += drawLine(d.k1A, d.k1B, kCol, swMain, kArr);
          out += lblAlong(d.k1A, d.k1B, isMini ? "K" : kTxt, kCol, -11, true, isMini ? 12 : 10.1);

          out += drawLine(d.pE2Start, d.k2A, "rgba(226,232,240,0.46)", 0.9);
          out += drawLine(d.V2, d.k2B, "rgba(226,232,240,0.42)", 0.9);
          out += drawLine(d.k2A, d.k2B, kCol, swMain, kArr);
          out += lblAlong(d.k2A, d.k2B, isMini ? "K" : kTxt, kCol, -11, true, isMini ? 12 : 10.1);
        }

        // 3. Золота пряма котушка P (#f5b041)
        if ((showRK && !isMini) || onlyKey === "P") {
          if (isMini) {
            out += drawLine(d.pE1End, d.pA, "rgba(245,176,65,0.52)", 0.9);
            out += drawLine(d.pE2Start, d.pB, "rgba(245,176,65,0.52)", 0.9);
          }
          out += drawLine(d.pA, d.pB, "#f5b041", swMain + 0.15, "y");
          out += lblAlong(d.pA, d.pB, isMini ? "P" : pText, "#f5b041", -11, true, isMini ? 13 : 12.6);
        }

        // 3б. Радіус R для гнутого 3D Rolling у міні-прев'ю
        if (isBent && onlyKey === "R" && d.C1 && d.arcMidPt) {
          const [cx, cy] = pr(d.C1);
          const [ax, ay] = pr(d.arcMidPt);
          out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="#38bdf8"/>`;
          out += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#38bdf8" stroke-width="${swMain}" marker-end="url(#${idP}_cE)"/>`;
          out += `<text class="dim-lbl" font-size="13" x="${((cx + ax) * 0.5 - 12).toFixed(1)}" y="${((cy + ay) * 0.5).toFixed(1)}" fill="#38bdf8" text-anchor="middle" dominant-baseline="middle">R</text>`;
        }

        // 4. Вхідна висота H — Cyan #38bdf8 (Anti-Frankenstein 3D Rolling Contract)
        if (show("H")) {
          out += drawLine(d.hExtTop, d.hTop, "rgba(56,189,248,0.55)", 0.95);
          out += drawLine(d.hBot, d.hTop, "#38bdf8", swMain, "c");
          const [hx1, hy1] = pr(d.hBot);
          const [hx2, hy2] = pr(d.hTop);
          const tx = Math.max(hx1, hx2) + (isMini ? 11 : 13);
          const ty = (hy1 + hy2) * 0.5;
          if (isMini) {
            out += `<text class="dim-lbl" font-size="13" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#38bdf8" text-anchor="middle" dominant-baseline="middle">H</text>`;
          } else {
            out += `<text class="dim-lbl" font-size="${fs}" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#38bdf8" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${tx.toFixed(1)} ${ty.toFixed(1)})">${hText}</text>`;
          }
        }

        // 5. Вхідне зміщення B — Cyan #38bdf8
        if (show("B")) {
          out += drawLine(d.bBack, d.bFront, "#38bdf8", swMain, "c");
          out += lblAlong(d.bBack, d.bFront, isMini ? "B" : bText, "#38bdf8", -11, !isMini);
        }

        // 6. Нижня довжина A (Cyan #38bdf8 якщо вхідна в A,H,B; Crisp White #f8fafc якщо розрахункова)
        if (show("A")) {
          const aCol = isAH ? "#38bdf8" : isMini ? "#f5b041" : "#e2e8f0";
          const aArr = isAH ? "c" : isMini ? "y" : "w";
          const extCol = isAH ? "rgba(56,189,248,0.52)" : "rgba(226,232,240,0.48)";
          out += drawLine(d.aE1, d.aL, extCol, 0.95);
          out += drawLine(d.aE2, d.aR, extCol, 0.95);
          out += drawLine(d.aL, d.aR, aCol, swMain, aArr);
          out += lblAlong(
            d.aL,
            d.aR,
            isMini ? "A" : aText,
            isAH ? "#38bdf8" : isMini ? "#f5b041" : "#f8fafc",
            -11,
            !isMini
          );
        }

        // 7. Кут нахилу γ (між віссю котушки та її тінню на підлозі)
        if (show("gamma")) {
          const gCol = isMini ? "#38bdf8" : "#e2e8f0";
          const gArr = isMini ? "c" : "w";
          if (isMini) {
            out += drawLine(d.gammaO, d.gammaFloorEnd, "rgba(56,189,248,0.52)", 0.9);
            out += drawLine(d.gammaO, d.V2, "rgba(56,189,248,0.52)", 0.9);
          }
          const steps = 16;
          const pts = [];
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const dir = d.gammaDirFloor
              .clone()
              .multiplyScalar(1 - f)
              .addScaledVector(d.gammaDirDiag, f)
              .normalize();
            pts.push(pr(d.gammaO.clone().addScaledVector(dir, d.gammaR)));
          }
          const pathD = pts
            .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
            .join(" ");
          out += `<path d="${pathD}" fill="none" stroke="${gCol}" stroke-width="${swMain}" marker-start="url(#${idP}_${gArr}S)" marker-end="url(#${idP}_${gArr}E)"/>`;

          const midDir = d.gammaDirFloor.clone().add(d.gammaDirDiag).normalize();
          const [lx, ly] = pr(d.gammaO.clone().addScaledVector(midDir, d.gammaR + (isMini ? 32 : 40)));
          out += `<text class="dim-lbl" font-size="${isMini ? 13 : 10.6}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${isMini ? "#38bdf8" : "#f8fafc"}" text-anchor="middle" dominant-baseline="middle">${isMini ? "γ" : gammaText}</text>`;
        }

        // 8. Кут розвороту площини θ (на правій торцевій грані 3D-куба)
        if (show("theta")) {
          const tCol = isMini ? "#f5b041" : "#e2e8f0";
          const tArr = isMini ? "y" : "w";
          if (isMini) {
            out += drawLine(d.thO, d.thVertEnd, "rgba(245,176,65,0.52)", 0.9);
            out += drawLine(d.thO, d.thDiagEnd, "rgba(245,176,65,0.52)", 0.9);
          }
          const v0 = d.thVertEnd.clone().sub(d.thO).normalize();
          const v1 = d.thDiagEnd.clone().sub(d.thO).normalize();
          const steps = 16;
          const pts = [];
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const dir = v0.clone().multiplyScalar(1 - f).addScaledVector(v1, f).normalize();
            pts.push(pr(d.thO.clone().addScaledVector(dir, d.thR)));
          }
          const pathD = pts
            .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
            .join(" ");
          out += `<path d="${pathD}" fill="none" stroke="${tCol}" stroke-width="${swMain}" marker-start="url(#${idP}_${tArr}S)" marker-end="url(#${idP}_${tArr}E)"/>`;

          const midDir = v0.clone().add(v1).normalize();
          const [lx, ly] = pr(d.thO.clone().addScaledVector(midDir, d.thR + (isMini ? 26 : 34)));
          out += `<text class="dim-lbl" font-size="${isMini ? 13 : 10.6}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="${isMini ? "#f5b041" : "#f8fafc"}" text-anchor="middle" dominant-baseline="middle">${isMini ? "θ" : thetaText}</text>`;
        }

        // 9. Мітки кутів відводів α та β
        if (show("alpha") && d.alphaP) {
          const [a1x, a1y] = pr(d.alphaP);
          const col = isAH ? "#f8fafc" : "#38bdf8";
          const txt = isAH && !isMini && r && r.calculated ? `α = ${formatAngle(r.alpha, 1)}` : "α";
          out += `<text class="dim-lbl" font-size="${isMini ? 13.5 : 11.4}" x="${a1x.toFixed(1)}" y="${a1y.toFixed(1)}" fill="${col}" text-anchor="middle" dominant-baseline="middle">${txt}</text>`;
          if (!d.hasBeta && d.alphaP2 && (!isMini || onlyKey === "alpha")) {
            const [a2x, a2y] = pr(d.alphaP2);
            out += `<text class="dim-lbl" font-size="${isMini ? 13.5 : 11.4}" x="${a2x.toFixed(1)}" y="${a2y.toFixed(1)}" fill="${col}" text-anchor="middle" dominant-baseline="middle">α</text>`;
          }
        }

        if (d.hasBeta && (!isMini || onlyKey === "beta") && d.betaP) {
          const [b1x, b1y] = pr(d.betaP);
          const bTxt = !isMini && r && r.calculated ? `β = ${formatAngle(r.beta, 1)}` : "β";
          out += `<text class="dim-lbl" font-size="${isMini ? 13.5 : 11.2}" x="${b1x.toFixed(1)}" y="${b1y.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle">${bTxt}</text>`;
        }

        // 10. Труба DN (для зварних 3D Rolling)
        if (!isBent && show("dn") && d.pPipeLbl) {
          if (isMini) {
            out += drawLine(d.dnE1, d.dnTop, "rgba(56,189,248,0.55)", 0.9);
            out += drawLine(d.dnE2, d.dnBot, "rgba(56,189,248,0.55)", 0.9);
            out += drawLine(d.dnTop, d.dnBot, "#38bdf8", swMain, "c");
            const [tx1, ty1] = pr(d.dnTop);
            const [tx2, ty2] = pr(d.dnBot);
            out += `<text class="dim-lbl" font-size="13" x="${(Math.min(tx1, tx2) - 11).toFixed(1)}" y="${((ty1 + ty2) * 0.5).toFixed(1)}" fill="#38bdf8" text-anchor="middle" dominant-baseline="middle">Ø</text>`;
          } else {
            const [dx, dy] = pr(d.pPipeLbl);
            const dnTxt = r && r.p ? r.p.dnLabel : "DN";
            out += `<text class="dim-lbl" font-size="11.6" x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" fill="#f8fafc" text-anchor="middle" dominant-baseline="middle">${dnTxt}</text>`;
          }
        }

        return out;
      }

      function renderMain(r) {
        if (!host.ok || !sceneData) return;
        const w = Math.max(120, layout.vpBox.clientWidth);
        const h = Math.max(120, layout.vpBox.clientHeight);
        const res = host.renderOrtho(w, h, sceneData.fitPtsMain, { yaw, pitch, zoom, pad: 1.04 });
        if (!res) return;
        layout.vpSvg.setAttribute("viewBox", `0 0 ${res.w} ${res.h}`);
        layout.vpSvg.innerHTML = buildDimensionsSvg(res.w, res.h, null, r || compute());
      }

      function renderStaticSnapshot(onlyKey, r) {
        if (!host.ok || !sceneData) return null;
        const mw = Math.max(180, layout.previewStage.clientWidth || 220);
        const mh = Math.max(132, layout.previewStage.clientHeight || 148);
        const snap = host.captureOrthoSnapshot(mw, mh, sceneData.fitPtsMini, {
          yaw: sceneData.defYaw,
          pitch: sceneData.defPitch,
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
        const u = getUnitLabel(unit);
        const slides = getActiveSlides(r);
        state.slide = clamp(state.slide, 0, slides.length - 1);
        const key = slides[state.slide] || slides[0];

        if (isBent && key === "summary" && r.calculated) {
          if (!r.hasR) {
            layout.previewStage.innerHTML = `<div class="summary-panel">
              <div class="sum-line big"><span class="v-gold">T = ${formatLength(r.T, unit)} ${u}</span></div>
              <div class="sum-line"><span class="k">Довжина A</span><span class="v-white">${formatLength(r.A, unit)} ${u}</span></div>
              <div class="sum-line"><span class="k">θ / γ</span><span class="v-sky">${formatAngle(r.theta, 1)} / ${formatAngle(r.gamma, 1)}</span></div>
            </div>`;
            layout.previewReadout.innerHTML = `<span style="color:#94a3b8">Між вершинами</span><span style="color:#38bdf8">α = ${formatAngle(r.alpha)}</span>`;
          } else {
            layout.previewStage.innerHTML = `<div class="summary-panel">
              <div class="sum-line"><span class="k">Осьова T</span><span class="v-white">${formatLength(r.T, unit)} ${u}</span></div>
              <div class="sum-line"><span class="k">Пряма P</span><span class="v-gold">${formatLength(r.P, unit)} ${u}</span></div>
              <div class="sum-line"><span class="k">θ / γ</span><span class="v-white">${formatAngle(r.theta, 1)} / ${formatAngle(r.gamma, 1)}</span></div>
              <div class="sum-divider"></div>
              <div class="sum-line"><span class="k">Заготовка L</span><span class="v-sky">${formatLength(r.Ldev, unit)} ${u}</span></div>
            </div>`;
            layout.previewReadout.innerHTML = `<span style="color:#94a3b8">Виграш 2 згинів</span><span style="color:#60a5fa">${formatLength(r.gain, unit)} ${u}</span>`;
          }
        } else if ((key === "arcsA" || key === "arcsB") && r.calculated) {
          const isB = key === "arcsB";
          const deg = isB ? r.beta : r.alpha;
          const arcs = isB ? r.arcB : r.arcA;
          layout.previewStage.innerHTML = svgArcDiagram(
            deg,
            isB ? "β" : "α",
            isB ? "#f8fafc" : "#38bdf8",
            isB || isAH
          );
          layout.previewReadout.innerHTML = `
            <span style="color:#f05a5b">${formatLength(arcs[0], unit)}</span>
            <span style="color:#38c172">${formatLength(arcs[1], unit)}</span>
            <span style="color:#60a5fa">${formatLength(arcs[2], unit)}</span>
          `;
        } else {
          const meta = {
            alpha: {
              title: "Кут α",
              val: Number.isFinite(r.alpha) ? formatAngle(r.alpha, isAH ? 1 : undefined) : "—",
              col: isAH ? "#f8fafc" : "#38bdf8"
            },
            beta: {
              title: "Кут β",
              val: Number.isFinite(r.beta) ? formatAngle(r.beta, 1) : "—",
              col: "#f8fafc"
            },
            H: {
              title: "Висота H",
              val: Number.isFinite(r.H) ? `${formatLength(r.H, unit)} ${u}` : "—",
              col: "#38bdf8"
            },
            B: {
              title: "Зміщення B",
              val: Number.isFinite(r.B) ? `${formatLength(r.B, unit)} ${u}` : "—",
              col: "#38bdf8"
            },
            A: {
              title: "Довжина A",
              val: Number.isFinite(r.A) ? `${formatLength(r.A, unit)} ${u}` : "—",
              col: isAH ? "#38bdf8" : "#f8fafc"
            },
            dn: {
              title: "Труба",
              val: r.p
                ? `${r.p.dnLabel} · Ø${formatLength(r.D, unit, unit === "in" ? 2 : 1)}`
                : "—",
              col: "#60a5fa"
            },
            R: {
              title: "Радіус R",
              val: Number.isFinite(r.R) ? `${formatLength(r.R, unit)} ${u}` : "опційно",
              col: "#38bdf8"
            },
            P: { title: "Котушка P", val: `${formatLength(r.P, unit)} ${u}`, col: "#f5b041" },
            T: { title: "Осьова T", val: `${formatLength(r.T, unit)} ${u}`, col: "#f8fafc" },
            K: { title: "Виліт K", val: `${formatLength(r.K, unit)} ${u}`, col: "#38c172" },
            K1: { title: "Виліт K1", val: `${formatLength(r.K1, unit)} ${u}`, col: "#38c172" },
            K2: { title: "Виліт K2", val: `${formatLength(r.K2, unit)} ${u}`, col: "#60a5fa" },
            theta: { title: "Розворот θ", val: formatAngle(r.theta, 1), col: "#f5b041" },
            gamma: { title: "Нахил γ", val: formatAngle(r.gamma, 1), col: "#38bdf8" }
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
        const gs = getGlobalState();
        const unit = gs.unit;
        const uLbl = getUnitLabel(unit);
        container.querySelectorAll('[data-utype="len"]').forEach(el => {
          el.textContent = uLbl;
        });

        const r = compute();
        if (!isBent && pipeTxtEl) {
          if (stdTagEl) {
            stdTagEl.textContent = state.pipe
              ? `${state.pipe.std || gs.std} · ${state.pipe.radType || "3D"}`
              : `${gs.std} · 3D`;
          }
          if (r.p) {
            pipeTxtEl.textContent = `${r.p.dnLabel} · Ø${formatLength(r.D, unit, unit === "in" ? 2 : 1)}`;
            pipeTxtEl.classList.remove("is-empty");
          } else {
            pipeTxtEl.textContent = "Оберіть трубу";
            pipeTxtEl.classList.add("is-empty");
          }
        }
        if (isBent && maxREl) {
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
        state.B = inpB.value.trim();
        if (inpR) state.R = inpR.value.trim();

        const v1 = parseNum(state.f1);
        const vH = parseNum(state.H);
        const vB = parseNum(state.B);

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
        if (!Number.isFinite(vB) || vB <= 0) {
          state.calculated = false;
          state.validationErr = "Введіть коректне зміщення B (> 0).";
          state.slide = 2;
          updateAll();
          return;
        }
        if (isBent && state.R !== "") {
          const vR = parseNum(state.R);
          if (!Number.isFinite(vR) || vR <= 0) {
            state.calculated = false;
            state.validationErr = "Радіус гнуття R має бути > 0 (або залиште порожнім).";
            state.slide = 3;
            updateAll();
            return;
          }
        }
        if (!isBent && !state.pipe) {
          state.calculated = false;
          state.validationErr = "Оберіть діаметр труби зі списку.";
          state.slide = 3;
          updateAll();
          return;
        }

        state.validationErr = "";
        state.calculated = true;
        state.slide = 0;
        yaw = sceneData ? sceneData.defYaw : -0.44;
        pitch = sceneData ? sceneData.defPitch : 0.23;
        zoom = 1.0;
        updateAll();
      }

      function runClear() {
        state.pipe = null;
        state.f1 = "";
        state.H = "";
        state.B = "";
        state.R = "";
        state.calculated = false;
        state.validationErr = "";
        state.slide = 0;
        inpF1.value = "";
        inpH.value = "";
        inpB.value = "";
        if (inpR) inpR.value = "";
        yaw = sceneData ? sceneData.defYaw : -0.44;
        pitch = sceneData ? sceneData.defPitch : 0.23;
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
            yaw = sceneData ? sceneData.defYaw : -0.44;
            pitch = sceneData ? sceneData.defPitch : 0.23;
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
      yaw = sceneData.defYaw;
      pitch = sceneData.defPitch;
      host.setBumpScaleForSpan(sceneData.span);

      host.canvas.addEventListener("mousedown", onDown);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      host.canvas.addEventListener("touchstart", onDown, { passive: true });
      host.canvas.addEventListener("touchmove", onMove, { passive: false });
      host.canvas.addEventListener("touchend", onUp);
      host.canvas.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("resize", onResize);

      const bindInp = (inp, box, slideKey, setter) => {
        if (!inp || !box) return;
        inp.addEventListener("focus", () => {
          box.classList.add("focused-cyan");
          const r = compute();
          const si = getActiveSlides(r).indexOf(slideKey);
          if (si >= 0) state.slide = si;
          updatePreviewCard(r);
        });
        inp.addEventListener("blur", () => box.classList.remove("focused-cyan"));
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
      bindInp(inpB, boxB, "B", v => {
        state.B = v;
      });
      if (isBent) {
        bindInp(inpR, boxR, "R", v => {
          state.R = v;
        });
      } else {
        const pipeBtn = container.querySelector("#r3-btn-pipe");
        if (pipeBtn) {
          pipeBtn.onclick = () => {
            const r = compute();
            const si = getActiveSlides(r).indexOf("dn");
            if (si >= 0) state.slide = si;
            updatePreviewCard(r);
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
        }
      }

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

// 1. Зварний 3D Rolling · Паралельно (α, H, B)
export const wRollParAlphaModule = createRolling3dModule({
  id: "w-roll-par-alpha",
  tag: "3D Rolling · Зварний",
  title: "3D Rolling · Паралельно (α, H, B)",
  shortTitle: "3D Паралельно (α, H, B)",
  description: "Просторовий паралельний обвід із двома відводами α° та котушкою P у площині θ = atan2(B, H).",
  inputMode: "alpha",
  siblings: [
    { id: "w-roll-par-alpha", label: "α,H,B" },
    { id: "w-roll-par-ah", label: "A,H,B" }
  ],
  inputSlides: ["alpha", "H", "B", "dn"],
  allSlides: ["P", "arcsA", "T", "K", "A", "theta", "gamma", "H", "B"],
  solve: solveWRollParAlpha,
  buildScene: buildSceneRollParWelded,
  buildHelpHtml: (r, unit, u) => `
    <div>Просторовий паралельний 3D Rolling обвід із референсним кубом <b>A × H × B</b> по краях відводів.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">L = √(H² + B²) · T = L / sin(α) · K = R·tan(α/2)</span>
      <span class="help-formula">P = T − 2K · A = T·cos(α) + 2K · θ = atan2(B, H) · γ = arcsin(H / T)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>P = <b class="amber">${formatLength(r.P, unit)} ${u}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div>
           <div>θ = <b>${formatAngle(r.theta, 1)}</b> · γ = <b>${formatAngle(r.gamma, 1)}</b></div></div>`
        : ""
    }
  `
});

// 2. Зварний 3D Rolling · Паралельно (A, H, B)
export const wRollParAHModule = createRolling3dModule({
  id: "w-roll-par-ah",
  tag: "3D Rolling · Зварний",
  title: "3D Rolling · Паралельно (A, H, B)",
  shortTitle: "3D Паралельно (A, H, B)",
  description: "Просторовий паралельний обвід за повними монтажними габаритами куба A × H × B.",
  inputMode: "ah",
  siblings: [
    { id: "w-roll-par-alpha", label: "α,H,B" },
    { id: "w-roll-par-ah", label: "A,H,B" }
  ],
  inputSlides: ["A", "H", "B", "dn"],
  allSlides: ["P", "arcsA", "alpha", "T", "K", "theta", "gamma", "A"],
  solve: solveWRollParAH,
  buildScene: buildSceneRollParWelded,
  buildHelpHtml: (r, unit, u) => `
    <div>Просторовий паралельний 3D Rolling за габаритами 3D-куба <b>A × H × B</b> (по краях відводів).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">L = √(H² + B²) · P = √(A² + L² − 4RL)</span>
      <span class="help-formula">α = 2·atan(L / (A + P)) · θ = atan2(B, H) · γ = arcsin(H / T)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha, 1)}</b> · P = <b class="amber">${formatLength(r.P, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 3. Зварний 3D Rolling · 90° вгору (α, H, B)
export const wRollUpAlphaModule = createRolling3dModule({
  id: "w-roll-up-alpha",
  tag: "3D Rolling · Зварний",
  title: "3D Rolling · 90° вгору (α, H, B)",
  shortTitle: "3D 90° вгору (α, H, B)",
  description: "Просторовий обвід із виходом верхнього синього відводу β° строго вертикально вгору (+Y).",
  inputMode: "alpha",
  siblings: [
    { id: "w-roll-up-alpha", label: "α,H,B" },
    { id: "w-roll-up-ah", label: "A,H,B" }
  ],
  inputSlides: ["alpha", "H", "B", "dn"],
  allSlides: ["P", "arcsA", "arcsB", "T", "K1", "K2", "A", "theta", "gamma"],
  solve: solveWRollUpAlpha,
  buildScene: buildSceneRollUpWelded,
  buildHelpHtml: (r, unit, u) => `
    <div>Просторовий 3D Rolling із виходом вертикально вгору (+Y): виліт <b>K2</b> віднімається з висоти <b>H</b> (h = H − K2, β + γ = 90°).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">h = H − K2 · T = √(h² + B²) / sin(α) · β = arccos(h / T)</span>
      <span class="help-formula">P = T − K1 − K2 · A = K1 + T·cos(α) · θ = atan2(B, h)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>P = <b class="amber">${formatLength(r.P, unit)} ${u}</b> · β = <b>${formatAngle(r.beta, 1)}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 4. Зварний 3D Rolling · 90° вгору (A, H, B)
export const wRollUpAHModule = createRolling3dModule({
  id: "w-roll-up-ah",
  tag: "3D Rolling · Зварний",
  title: "3D Rolling · 90° вгору (A, H, B)",
  shortTitle: "3D 90° вгору (A, H, B)",
  description: "Точний парний розрахунок кутів α°, β° та котушки P за габаритами 3D-куба A × H × B (+Y).",
  inputMode: "ah",
  siblings: [
    { id: "w-roll-up-alpha", label: "α,H,B" },
    { id: "w-roll-up-ah", label: "A,H,B" }
  ],
  inputSlides: ["A", "H", "B", "dn"],
  allSlides: ["P", "arcsA", "arcsB", "alpha", "beta", "T", "K1", "K2", "theta", "gamma"],
  solve: solveWRollUpAH,
  buildScene: buildSceneRollUpWelded,
  buildHelpHtml: (r, unit, u) => `
    <div>Просторовий 3D Rolling 90° вгору (+Y) за заданими габаритами <b>A, H, B</b> (парна ітерація K1 із A та K2 із H).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">a = A − K1 · h = H − K2 · T = √(a² + h² + B²)</span>
      <span class="help-formula">α = 2·atan(K1/R) · β = 2·atan(K2/R) · γ = 90° − β</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha, 1)}</b> · β = <b class="amber">${formatAngle(r.beta, 1)}</b> · P = <b class="amber">${formatLength(r.P, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 5. Зварний 3D Rolling · 90° вбік (α, H, B)
export const wRollSideAlphaModule = createRolling3dModule({
  id: "w-roll-side-alpha",
  tag: "3D Rolling · Зварний",
  title: "3D Rolling · 90° вбік (α, H, B)",
  shortTitle: "3D 90° вбік (α, H, B)",
  description: "Просторовий обвід із виходом верхнього синього відводу β° горизонтально вбік (-Z вздовж B).",
  inputMode: "alpha",
  siblings: [
    { id: "w-roll-side-alpha", label: "α,H,B" },
    { id: "w-roll-side-ah", label: "A,H,B" }
  ],
  inputSlides: ["alpha", "H", "B", "dn"],
  allSlides: ["P", "arcsA", "arcsB", "T", "K1", "K2", "A", "theta", "gamma"],
  solve: solveWRollSideAlpha,
  buildScene: buildSceneRollSideWelded,
  buildHelpHtml: (r, unit, u) => `
    <div>Просторовий 3D Rolling із виходом горизонтально вбік (-Z): виліт <b>K2</b> віднімається зі зміщення <b>B</b> (b = B − K2, H чиста, β + γ ≠ 90°).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">b = B − K2 · T = √(b² + H²) / sin(α) · β = arccos(b / T)</span>
      <span class="help-formula">θ = atan2(b, H) · γ = arcsin(H / T) · P = T − K1 − K2</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>P = <b class="amber">${formatLength(r.P, unit)} ${u}</b> · β = <b>${formatAngle(r.beta, 1)}</b> · A = <b>${formatLength(r.A, unit)} ${u}</b></div>
           <div>θ = <b>${formatAngle(r.theta, 1)}</b> · γ = <b>${formatAngle(r.gamma, 1)}</b></div></div>`
        : ""
    }
  `
});

// 6. Зварний 3D Rolling · 90° вбік (A, H, B)
export const wRollSideAHModule = createRolling3dModule({
  id: "w-roll-side-ah",
  tag: "3D Rolling · Зварний",
  title: "3D Rolling · 90° вбік (A, H, B)",
  shortTitle: "3D 90° вбік (A, H, B)",
  description: "Точний парний розрахунок кутів α°, β° та котушки P за габаритами 3D-куба A × H × B (-Z).",
  inputMode: "ah",
  siblings: [
    { id: "w-roll-side-alpha", label: "α,H,B" },
    { id: "w-roll-side-ah", label: "A,H,B" }
  ],
  inputSlides: ["A", "H", "B", "dn"],
  allSlides: ["P", "arcsA", "arcsB", "alpha", "beta", "T", "K1", "K2", "theta", "gamma"],
  solve: solveWRollSideAH,
  buildScene: buildSceneRollSideWelded,
  buildHelpHtml: (r, unit, u) => `
    <div>Просторовий 3D Rolling 90° вбік (-Z) за заданими габаритами <b>A, H, B</b> (парна ітерація K1 із A та K2 із B, H чиста).</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">a = A − K1 · b = B − K2 · T = √(a² + H² + b²)</span>
      <span class="help-formula">α = 2·atan(K1/R) · β = 2·atan(K2/R) · θ = atan2(b, H) · γ = arcsin(H/T)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>α = <b class="amber">${formatAngle(r.alpha, 1)}</b> · β = <b class="amber">${formatAngle(r.beta, 1)}</b> · P = <b class="amber">${formatLength(r.P, unit)} ${u}</b></div></div>`
        : ""
    }
  `
});

// 7. Гнутий 3D Rolling · Паралельно (α, H, B, опц. R)
export const bRollParAlphaModule = createRolling3dModule({
  id: "b-roll-par-alpha",
  tag: "3D Rolling · Гнутий",
  title: "Гнутий 3D Rolling · Паралельно (α, H, B)",
  shortTitle: "Гнутий 3D (α, H, B)",
  description: "Суцільний просторовий гнутий 3D-обвід у поверненій площині θ = atan2(B, H) з опційним R трубогиба.",
  isBent: true,
  inputMode: "alpha",
  inputSlides: ["alpha", "H", "B", "R"],
  slidesNoR: ["summary", "T", "A", "theta", "gamma"],
  slidesWithR: ["summary", "T", "P", "K", "A", "theta", "gamma", "R"],
  solve: solveBRollParAlpha,
  buildScene: buildSceneRollParBent,
  buildHelpHtml: (r, unit, u) => `
    <div>Суцільний гнутий 3D Rolling обвід (паралельні гілки +X) за кутом <b>α°</b>, висотою <b>H</b>, зміщенням <b>B</b> та опційним радіусом трубогиба <b>R</b>.</div>
    <div>
      <div class="help-sec-hdr">ФОРМУЛИ</div>
      <span class="help-formula">L = √(H² + B²) · T = L / sin(α) · A = T·cos(α)</span>
      <span class="help-formula">θ = atan2(B, H) · γ = arcsin(H / T) · P = T − 2R·tan(α/2)</span>
    </div>
    ${
      r.calculated
        ? `<div><div class="help-sec-hdr">РЕЗУЛЬТАТ</div>
           <div>T = <b class="amber">${formatLength(r.T, unit)} ${u}</b> · θ = <b>${formatAngle(r.theta, 1)}</b> · γ = <b>${formatAngle(r.gamma, 1)}</b></div></div>`
        : ""
    }
  `
});
