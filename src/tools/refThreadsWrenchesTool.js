import * as THREE from "three";
import { mountRefViewport } from "./refOrbitHelper.js";
import {
  M_DB,
  MF_DB,
  GR_DB,
  NPT_DB,
  IMP_DB,
  BOLT_HEADS,
  resolveThread,
  resolveWrenchKey
} from "../solvers/refThreadsKeysData.js";

function mkKnurlTexture() {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 64;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 64);
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = "#d4d4d4";
    ctx.fillRect(x, 0, 2, 64);
    ctx.fillStyle = "#3c3c3c";
    ctx.fillRect(x + 2, 0, 2, 64);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function mkStampTexture(label, bgTop, bgBot, ink) {
  const cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 256;
  const ctx = cv.getContext("2d");
  const g = ctx.createRadialGradient(104, 96, 16, 128, 128, 130);
  g.addColorStop(0, bgTop);
  g.addColorStop(1, bgBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(15,23,42,0.28)";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 114, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = "900 44px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 132);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSharpRevolved(pts, radialSegs = 48, phiStart = 0, phiLen = Math.PI * 2, invertNormal = false) {
  const pos = [];
  const nrm = [];
  const idx = [];
  let vOff = 0;
  const sign = invertNormal ? -1 : 1;
  for (let s = 0; s < pts.length - 1; s++) {
    const [x0, r0] = pts[s];
    const [x1, r1] = pts[s + 1];
    const dx = x1 - x0;
    const dr = r1 - r0;
    const len = Math.hypot(dx, dr);
    if (len < 1e-6) continue;
    const nx = (-dr / len) * sign;
    const nr = (dx / len) * sign;
    for (let j = 0; j <= radialSegs; j++) {
      const v = phiStart + (j / radialSegs) * phiLen;
      const cv = Math.cos(v);
      const sv = Math.sin(v);
      pos.push(x0, r0 * cv, r0 * sv, x1, r1 * cv, r1 * sv);
      nrm.push(nx, nr * cv, nr * sv, nx, nr * cv, nr * sv);
    }
    for (let j = 0; j < radialSegs; j++) {
      const a = vOff + j * 2;
      const b = a + 1;
      const c = a + 3;
      const d = a + 2;
      if (!invertNormal) idx.push(a, d, c, a, c, b);
      else idx.push(a, b, c, a, c, d);
    }
    vOff += (radialSegs + 1) * 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  geo.setIndex(idx);
  return geo;
}

function buildThreadProfile(xStart, xEnd, rMaj, rMin, pitch, taper = false, taperDir = 1) {
  const pts = [];
  const len = xEnd - xStart;
  const n = Math.max(4, Math.floor(len / pitch));
  const flatC = pitch * 0.14;
  const flatR = pitch * 0.16;
  const tK = x =>
    !taper
      ? 1
      : taperDir > 0
      ? 0.88 + 0.16 * ((x - xStart) / Math.max(1, len))
      : 1.04 - 0.16 * ((x - xStart) / Math.max(1, len));
  for (let i = 0; i < n; i++) {
    const x0 = xStart + i * pitch;
    pts.push(
      [x0, rMin * tK(x0)],
      [x0 + flatR * 0.5, rMin * tK(x0 + flatR * 0.5)],
      [x0 + pitch * 0.5 - flatC * 0.5, rMaj * tK(x0 + pitch * 0.5 - flatC * 0.5)],
      [x0 + pitch * 0.5 + flatC * 0.5, rMaj * tK(x0 + pitch * 0.5 + flatC * 0.5)],
      [x0 + pitch - flatR * 0.5, rMin * tK(x0 + pitch - flatR * 0.5)]
    );
  }
  pts.push([xStart + n * pitch, rMin * tK(xStart + n * pitch)]);
  return pts;
}

function buildCutFace(innerPts, rOut) {
  const pos = [];
  const nrm = [];
  const idx = [];
  const addSide = signY => {
    const base = pos.length / 3;
    for (let i = 0; i < innerPts.length; i++) {
      const [x, r] = innerPts[i];
      pos.push(x, signY * r, 0, x, signY * rOut, 0);
      nrm.push(0, 0, 1, 0, 0, 1);
    }
    for (let i = 0; i < innerPts.length - 1; i++) {
      const a = base + i * 2;
      const b = a + 1;
      const c = a + 3;
      const d = a + 2;
      if (signY > 0) idx.push(a, d, c, a, c, b);
      else idx.push(a, b, c, a, c, d);
    }
  };
  addSide(1);
  addSide(-1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  geo.setIndex(idx);
  return geo;
}

function mkCrispHex(rFlat, headH, bt = 2.1, bs = 1.9) {
  const rC = rFlat / Math.cos(Math.PI / 6);
  const sh = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const x = Math.cos(a) * rC;
    const y = Math.sin(a) * rC;
    if (i === 0) sh.moveTo(x, y);
    else sh.lineTo(x, y);
  }
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {
    depth: Math.max(2, headH - bt * 2),
    bevelEnabled: true,
    bevelThickness: bt,
    bevelSize: bs,
    bevelSegments: 2,
    curveSegments: 1
  });
  g.translate(0, 0, bt);
  const ni = g.toNonIndexed();
  g.dispose();
  ni.computeVertexNormals();
  return ni;
}

function mkSocketRing(outR, rSockFlat, depth) {
  const rC = rSockFlat / Math.cos(Math.PI / 6);
  const sh = new THREE.Shape();
  sh.absarc(0, 0, outR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const x = Math.cos(a) * rC;
    const y = Math.sin(a) * rC;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  sh.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(sh, {
    depth: Math.max(1, depth - 1.2),
    bevelEnabled: true,
    bevelThickness: 0.6,
    bevelSize: 0.5,
    bevelSegments: 2,
    curveSegments: 44
  });
  g.translate(0, 0, 0.6);
  const ni = g.toNonIndexed();
  g.dispose();
  ni.computeVertexNormals();
  return ni;
}

function mkSocketCav(rSockFlat, depth, m) {
  const rC = rSockFlat / Math.cos(Math.PI / 6);
  const g = new THREE.Group();
  const chGeo = new THREE.CylinderGeometry(rC * 1.12, rC, 1.4, 6, 1, true);
  chGeo.rotateX(Math.PI * 0.5);
  const ch = new THREE.Mesh(chGeo, m.steelEnd);
  ch.position.z = -0.7;
  g.add(ch);

  const wg = new THREE.CylinderGeometry(rC, rC, depth, 6, 1, true);
  wg.rotateX(Math.PI * 0.5);
  const w = new THREE.Mesh(wg, m.sockWall);
  w.position.z = -depth * 0.5;
  g.add(w);

  const b = new THREE.Mesh(new THREE.CircleGeometry(rC * 1.02, 6), m.sockBtm);
  b.position.z = -depth + 0.15;
  g.add(b);
  return g;
}

function createThreadMaterials(registerMat, texturesToDispose) {
  const knTex = mkKnurlTexture();
  const st88Tex = mkStampTexture("8.8", "#e2e8f0", "#94a3b8", "#1e293b");
  const stGr5Tex = mkStampTexture("GR.5", "#e2e8f0", "#94a3b8", "#1e293b");
  const stHVTex = mkStampTexture("HV 10.9", "#94a3b8", "#475569", "#f59e0b");
  const stB7Tex = mkStampTexture("A193 B7", "#94a3b8", "#475569", "#f59e0b");
  texturesToDispose.push(knTex, st88Tex, stGr5Tex, stHVTex, stB7Tex);

  const reg = mat => registerMat(mat);
  return {
    steel: reg(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.80, roughness: 0.26 })),
    steelEnd: reg(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.78, roughness: 0.22 })),
    steelFlat: reg(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.80, roughness: 0.28, flatShading: true })),
    hvFlat: reg(new THREE.MeshStandardMaterial({ color: 0x889bb5, metalness: 0.84, roughness: 0.28, flatShading: true })),
    hvWasher: reg(new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.34 })),
    knurl: reg(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, bumpMap: knTex, bumpScale: 1.1, metalness: 0.82, roughness: 0.30 })),
    bore: reg(new THREE.MeshStandardMaterial({ color: 0x05080f, metalness: 0.20, roughness: 0.92 })),
    sockWall: reg(new THREE.MeshStandardMaterial({ color: 0x141c28, metalness: 0.55, roughness: 0.65, flatShading: true, side: THREE.DoubleSide })),
    sockBtm: reg(new THREE.MeshStandardMaterial({ color: 0x05080f, metalness: 0.20, roughness: 0.95, side: THREE.DoubleSide })),
    shellOut: reg(new THREE.MeshStandardMaterial({ color: 0x2b3c54, metalness: 0.66, roughness: 0.34 })),
    cutFace: reg(new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.52, roughness: 0.40, side: THREE.DoubleSide })),
    inTh: reg(new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 0.76, roughness: 0.28, side: THREE.DoubleSide })),
    st88: reg(new THREE.MeshStandardMaterial({ map: st88Tex, metalness: 0.45, roughness: 0.35 })),
    stGr5: reg(new THREE.MeshStandardMaterial({ map: stGr5Tex, metalness: 0.45, roughness: 0.35 })),
    stHV: reg(new THREE.MeshStandardMaterial({ map: stHVTex, metalness: 0.55, roughness: 0.32 })),
    stB7: reg(new THREE.MeshStandardMaterial({ map: stB7Tex, metalness: 0.55, roughness: 0.32 }))
  };
}

/**
 * Еталонна 3D-різьба 60°/55° із фаскою + напіврозріз внутрішньої різьби (з еталону).
 */
function buildThread3DGroup(th, m) {
  const grp = new THREE.Group();
  const isPipe = Boolean(th.isPipe);
  const isTaper = Boolean(th.isTaper);
  const rOutBlk = 22;
  const rMaj = 12.4;
  const rMin = 10.3;
  const pitch = 4.4;
  const xBlkL = -70;
  const xBlkR = -16;

  // Ліва деталь: напіврозріз внутрішньої різьби
  const outPts = [
    [xBlkL, rOutBlk - 1.2],
    [xBlkL + 1.2, rOutBlk],
    [xBlkR - 1.2, rOutBlk],
    [xBlkR, rOutBlk - 1.2]
  ];
  grp.add(new THREE.Mesh(buildSharpRevolved(outPts, 48, Math.PI, Math.PI, false), m.shellOut));

  let inPts = [];
  if (!isPipe) {
    const xTip = xBlkL + 10;
    const xConeEnd = xTip + rMin / Math.tan((59 * Math.PI) / 180);
    inPts.push(
      [xTip, 0.15],
      [xConeEnd, rMin],
      [xBlkL + 22, rMin],
      ...buildThreadProfile(xBlkL + 22, xBlkR - 1.8, rMaj, rMin, pitch, false, 1),
      [xBlkR, rMaj + 1]
    );
    grp.add(new THREE.Mesh(buildSharpRevolved([[xBlkL, 0.1], [xBlkL, rOutBlk - 1.2]], 48, Math.PI, Math.PI, false), m.shellOut));
  } else {
    const thPts = buildThreadProfile(xBlkL + 2, xBlkR - 2, rMaj, rMin, pitch, isTaper, 1);
    inPts.push([xBlkL, thPts[0][1] + 0.6], ...thPts, [xBlkR, thPts[thPts.length - 1][1] + 0.8]);
    grp.add(new THREE.Mesh(buildSharpRevolved([[xBlkL, inPts[0][1]], [xBlkL, rOutBlk - 1.2]], 48, Math.PI, Math.PI, false), m.shellOut));
  }

  grp.add(new THREE.Mesh(buildSharpRevolved(inPts, 48, Math.PI, Math.PI, true), m.inTh));
  grp.add(new THREE.Mesh(buildSharpRevolved([[xBlkR, inPts[inPts.length - 1][1]], [xBlkR, rOutBlk - 1.2]], 48, Math.PI, Math.PI, false), m.steelEnd));
  grp.add(new THREE.Mesh(buildCutFace(!isPipe ? [[xBlkL, 0.15], ...inPts] : inPts, rOutBlk - 1.2), m.cutFace));

  // Права деталь: суцільний сталевий болт із 60° різьбою + фаскою або порожниста труба
  const xRtL = 10;
  const xThEnd = 54;
  const extTh = buildThreadProfile(xRtL + 2.2, xThEnd, rMaj, rMin, pitch, isTaper, 1);
  if (!isPipe) {
    const boltPts = [[xRtL, 0.1], [xRtL, rMin - 1.6], [xRtL + 2.2, rMin], ...extTh, [xThEnd + 14, rMaj], [xThEnd + 14, 0.1]];
    grp.add(new THREE.Mesh(buildSharpRevolved(boltPts, 48, 0, Math.PI * 2, false), m.steel));
    const hx = mkCrispHex(19.5, 16, 1.5, 1.4);
    hx.rotateY(Math.PI * 0.5);
    const hd = new THREE.Mesh(hx, m.steelFlat);
    hd.position.x = xThEnd + 14;
    grp.add(hd);
  } else {
    const rStart = extTh[0][1];
    const rInPipe = rMaj * 0.66;
    const pipeOut = [[xRtL, rStart - 1], [xRtL + 1.4, rStart], ...extTh, [xThEnd + 2, rMaj * 1.02], [xThEnd + 32, rMaj * 1.02]];
    grp.add(new THREE.Mesh(buildSharpRevolved(pipeOut, 48, 0, Math.PI * 2, false), m.steel));
    grp.add(new THREE.Mesh(buildSharpRevolved([[xRtL, rInPipe], [xRtL, rStart - 1]], 48, 0, Math.PI * 2, false), m.steelEnd));
    grp.add(new THREE.Mesh(buildSharpRevolved([[xRtL, rInPipe], [xThEnd + 32, rInPipe]], 48, 0, Math.PI * 2, true), m.bore));
  }

  return grp;
}

/**
 * Еталонні 5 типів металевих 3D-головок (лицем у +Z, глибокі шліци, накатка, маркування класу міцності).
 */
function buildKey3DGroup(head, isImp, m) {
  const g = new THREE.Group();
  const shR = 11;
  const addBack = (len, smL, z0) => {
    if (smL > 0) {
      const sm = new THREE.Mesh(new THREE.CylinderGeometry(shR, shR, smL, 36), m.steel);
      sm.rotation.x = Math.PI * 0.5;
      sm.position.z = z0 - smL * 0.5;
      g.add(sm);
    }
    const thGeo = buildSharpRevolved(buildThreadProfile(0, len, shR, shR - 1.7, 3.6, false, 1), 36, 0, Math.PI * 2, false);
    thGeo.rotateY(Math.PI * 0.5);
    const th = new THREE.Mesh(thGeo, m.steel);
    th.position.z = z0 - smL;
    g.add(th);
  };

  if (head === "hex") {
    const rF = 22;
    const hH = 16;
    g.add(new THREE.Mesh(mkCrispHex(rF, hH, 2.1, 1.9), m.steelFlat));
    const cap = new THREE.Mesh(new THREE.CircleGeometry(rF * 0.88, 44), isImp ? m.stGr5 : m.st88);
    cap.position.z = hH + 0.22;
    g.add(cap);
    addBack(42, 12, 0);
  } else if (head === "hv") {
    const rF = 25.5;
    const hH = 18.5;
    g.add(new THREE.Mesh(mkCrispHex(rF, hH, 2.3, 2.1), m.hvFlat));
    const wsh = new THREE.Mesh(new THREE.CylinderGeometry(rF * 0.96, rF * 0.96, 2.2, 44), m.hvWasher);
    wsh.rotation.x = Math.PI * 0.5;
    wsh.position.z = -1.1;
    g.add(wsh);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(rF * 0.86, 44), isImp ? m.stB7 : m.stHV);
    cap.position.z = hH + 0.22;
    g.add(cap);
    addBack(40, 11, -2.2);
  } else if (head === "socket") {
    const cR = 21;
    const hH = 29;
    const rS = 10.2;
    const sD = cR * 1.35;
    const side = new THREE.Mesh(new THREE.CylinderGeometry(cR, cR, hH - 2.4, 64, 1, true), m.knurl);
    side.rotation.x = Math.PI * 0.5;
    side.position.z = (hH - 2.4) * 0.5;
    g.add(side);
    const backCap = new THREE.Mesh(new THREE.CircleGeometry(cR, 48), m.steel);
    backCap.rotation.y = Math.PI;
    backCap.position.z = 0;
    g.add(backCap);
    const face = new THREE.Mesh(mkSocketRing(cR - 0.3, rS, 2.6), m.steel);
    face.position.z = hH - 2.6;
    g.add(face);
    const cav = mkSocketCav(rS, sD, m);
    cav.position.z = hH - 0.05;
    g.add(cav);
    addBack(40, 10, 0);
  } else if (head === "csk") {
    const tR = 24;
    const hH = 24;
    const rS = 9.2;
    const sD = tR * 0.95;
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(tR, shR, hH - 2.2, 48, 1, true), m.steel);
    cone.rotation.x = Math.PI * 0.5;
    cone.position.z = (hH - 2.2) * 0.5;
    g.add(cone);
    const face = new THREE.Mesh(mkSocketRing(tR - 0.3, rS, 2.4), m.steel);
    face.position.z = hH - 2.4;
    g.add(face);
    const cav = mkSocketCav(rS, sD, m);
    cav.position.z = hH - 0.05;
    g.add(cav);
    addBack(40, 8, 0);
  } else {
    const bR = 15;
    const setL = 52;
    const fZ = 26;
    const rS = 8.2;
    const sD = bR * 1.45;
    const thGeo = buildSharpRevolved(buildThreadProfile(0, setL - 2.4, bR, bR - 1.8, 3.6, false, 1), 44, 0, Math.PI * 2, false);
    thGeo.rotateY(Math.PI * 0.5);
    const th = new THREE.Mesh(thGeo, m.steel);
    th.position.z = fZ - 2.4;
    g.add(th);
    const face = new THREE.Mesh(mkSocketRing(bR - 1.6, rS, 2.5), m.steelEnd);
    face.position.z = fZ - 2.5;
    g.add(face);
    const cav = mkSocketCav(rS, sD, m);
    cav.position.z = fZ - 0.05;
    g.add(cav);
  }

  return g;
}

function buildThread2DSVG(th) {
  return `
    <svg class="ref-svg-stage" viewBox="0 0 340 192">
      <defs>
        <marker id="thAS" markerWidth="5" markerHeight="5" refX="1" refY="2.5" orient="auto"><path d="M5,.5 L0,2.5 L5,4.5 Z" fill="#38bdf8"/></marker>
        <marker id="thAE" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,.5 L5,2.5 L0,4.5 Z" fill="#38bdf8"/></marker>
      </defs>
      <path d="M 55 58 L 95 58 L 106 46 L 118 58 L 130 46 L 142 58 L 154 46 L 166 58 L 178 46 L 190 58 L 202 46 L 214 58 L 214 128 L 202 140 L 190 128 L 178 140 L 166 128 L 154 140 L 142 128 L 130 140 L 118 128 L 106 140 L 95 128 L 55 128 Z" fill="rgba(203,213,225,0.22)" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="42" y1="93" x2="228" y2="93" stroke="#64748b" stroke-dasharray="5 3" stroke-width="1"/>
      <line x1="234" y1="46" x2="234" y2="140" stroke="#38bdf8" stroke-width="1.2" marker-start="url(#thAS)" marker-end="url(#thAE)"/>
      <text x="158" y="28" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="900">${th.name} · ${th.profileDeg}°</text>
      <text x="284" y="84" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="800">Ø ${th.d}</text>
      <text x="284" y="106" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700">${th.pitchLbl}</text>
      <text x="160" y="172" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="12" font-weight="800">Свердло: ${th.drill}</text>
    </svg>
  `;
}

function buildKey2DSVG(k) {
  const isInternal = k.head === "socket" || k.head === "csk" || k.head === "set";
  return `
    <svg class="ref-svg-stage" viewBox="0 0 340 192">
      <defs>
        <marker id="kyAS" markerWidth="5" markerHeight="5" refX="1" refY="2.5" orient="auto"><path d="M5,.5 L0,2.5 L5,4.5 Z" fill="#f5b041"/></marker>
        <marker id="kyAE" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,.5 L5,2.5 L0,4.5 Z" fill="#f5b041"/></marker>
      </defs>
      ${
        isInternal
          ? `<circle cx="115" cy="96" r="50" fill="rgba(203,213,225,0.2)" stroke="#cbd5e1" stroke-width="2"/>
             <polygon points="115,66 141,81 141,111 115,126 89,111 89,81" fill="#0d1829" stroke="#f5b041" stroke-width="2"/>
             <line x1="89" y1="36" x2="141" y2="36" stroke="#f5b041" stroke-width="1.3" marker-start="url(#kyAS)" marker-end="url(#kyAE)"/>
             <text x="115" y="26" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="900">HEX ${k.keyLabel}</text>`
          : `<polygon points="115,44 160,70 160,122 115,148 70,122 70,70" fill="rgba(203,213,225,0.22)" stroke="#cbd5e1" stroke-width="2"/>
             <circle cx="115" cy="96" r="26" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
             <line x1="70" y1="30" x2="160" y2="30" stroke="#f5b041" stroke-width="1.3" marker-start="url(#kyAS)" marker-end="url(#kyAE)"/>
             <text x="115" y="22" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="900">SW ${k.keyLabel}</text>`
      }
      <text x="252" y="78" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="16" font-weight="900">${k.keyLabel}</text>
      <text x="252" y="104" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700">${k.name}</text>
      <text x="252" y="128" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="10.5">${k.eDiagMm ? `e ≈ ${k.eDiagMm} мм` : k.alt}</text>
    </svg>
  `;
}

export const refThreadsWrenchesModule = {
  id: "ref-threads-wrenches",
  title: "Різьби та ключі",

  mount(container, ctx) {
    const state = {
      tab: "thread", // thread | keys
      fam: "M", // M | MF | GR | NPT | IMP
      uncSub: "UNC",
      szM: "M16",
      szMF: "M16×1,5",
      szGR: '1/2"',
      szNPT: '1/2"',
      szIMP: '1/2"',
      keySys: "metric", // metric | imperial
      keyHead: "hex",
      keySzM: "M16",
      keySzI: '3/4"',
      vMode: "3d"
    };

    let cleanup3D = null;
    let extraTextures = [];

    function dispose3D() {
      if (cleanup3D) {
        cleanup3D();
        cleanup3D = null;
      }
      extraTextures.forEach(t => t && t.dispose && t.dispose());
      extraTextures = [];
    }

    function mount3D(vpEl, th) {
      dispose3D();
      const isKeys = state.tab === "keys";
      const isImp = state.keySys === "imperial";
      cleanup3D = mountRefViewport(
        ctx.viewportHost,
        vpEl,
        ({ registerMat }) => {
          const m = createThreadMaterials(registerMat, extraTextures);
          return isKeys ? buildKey3DGroup(state.keyHead, isImp, m) : buildThread3DGroup(th, m);
        },
        isKeys
          ? { yaw: -0.44, pitch: 0.24, pad: 1.18 }
          : { yaw: -0.22, pitch: 0.10, pad: 1.12 }
      );
    }

    function getThreadSizes() {
      if (state.fam === "M") return { list: M_DB.map(r => r[0]), cur: state.szM, key: "szM" };
      if (state.fam === "MF") return { list: MF_DB.map(r => r[0]), cur: state.szMF, key: "szMF" };
      if (state.fam === "GR") return { list: GR_DB.map(r => r[0]), cur: state.szGR, key: "szGR" };
      if (state.fam === "NPT") return { list: NPT_DB.map(r => r[0]), cur: state.szNPT, key: "szNPT" };
      return { list: IMP_DB.map(r => r[0]), cur: state.szIMP, key: "szIMP" };
    }

    function render() {
      const szMeta = getThreadSizes();
      const th = resolveThread({ fam: state.fam, sz: szMeta.cur, uncSub: state.uncSub });
      const wk = resolveWrenchKey({
        sys: state.keySys,
        head: state.keyHead,
        sz: state.keySys === "metric" ? state.keySzM : state.keySzI
      });
      const isInternalHead = state.keyHead === "socket" || state.keyHead === "csk" || state.keyHead === "set";

      container.innerHTML = `
        <div class="tool-screen">
          <div class="top-bar">
            <button class="back-btn" data-back aria-label="Назад">‹</button>
            <div class="top-title">Різьби та ключі</div>
            <div class="top-actions">
              <button class="round-btn" data-calc aria-label="Калькулятор">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/></svg>
              </button>
              <button class="round-btn" data-help aria-label="Довідка">?</button>
            </div>
          </div>

          <div class="ref-screen">
            <div class="ref-tabs">
              <button class="ref-tab ${state.tab === "thread" ? "active" : ""}" data-tab="thread">Різьби та свердла</button>
              <button class="ref-tab ${state.tab === "keys" ? "active" : ""}" data-tab="keys">Ключі та головки</button>
            </div>

            ${
              state.tab === "thread"
                ? `
                  <div class="ref-pills-row">
                    ${[
                      ["M", "Метрична M"],
                      ["MF", "Дрібна MF"],
                      ["GR", "Трубна G/R"],
                      ["NPT", "Конусна NPT"],
                      ["IMP", "Дюймова UNC/UNF"]
                    ].map(([id, lbl]) => `<button class="ref-pill ${state.fam === id ? "active" : ""}" data-fam="${id}">${lbl}</button>`).join("")}
                  </div>
                  <div class="ref-controls-grid">
                    <label class="ref-sel-box"><span class="ref-sel-lbl">Розмір різьби</span>
                      <select class="ref-select" data-sel="${szMeta.key}">
                        ${szMeta.list.map(x => `<option value="${x}" ${x === szMeta.cur ? "selected" : ""}>${x}</option>`).join("")}
                      </select>
                    </label>
                    ${
                      state.fam === "IMP"
                        ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Крок</span>
                            <select class="ref-select" data-sel="uncSub">
                              <option value="UNC" ${state.uncSub === "UNC" ? "selected" : ""}>UNC (основний)</option>
                              <option value="UNF" ${state.uncSub === "UNF" ? "selected" : ""}>UNF (дрібний)</option>
                            </select>
                           </label>`
                        : `<div class="ref-view-bar" style="align-items:flex-end;justify-content:flex-end">
                            <div class="ref-seg-toggle">
                              <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                              <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
                            </div>
                           </div>`
                    }
                  </div>
                  <div class="ref-view-bar">
                    <span class="ref-std-badge">${th.std}</span>
                    ${
                      state.fam === "IMP"
                        ? `<div class="ref-seg-toggle">
                            <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                            <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
                           </div>`
                        : ""
                    }
                  </div>
                  <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-th-vp"></div>` : buildThread2DSVG(th)}</div>
                  <div class="ref-kpi-grid">
                    ${th.cards.map(c => `<div class="ref-kpi"><span class="ref-kpi-k">${c.k}</span><span class="ref-kpi-v ${c.hl || ""}">${c.v}</span></div>`).join("")}
                  </div>
                `
                : `
                  <div class="ref-pills-row">
                    ${BOLT_HEADS.map(h => `<button class="ref-pill ${state.keyHead === h.id ? "active" : ""}" data-head="${h.id}">${h.n}</button>`).join("")}
                  </div>
                  <div class="ref-controls-grid">
                    <label class="ref-sel-box"><span class="ref-sel-lbl">Система</span>
                      <select class="ref-select" data-sel="keySys">
                        <option value="metric" ${state.keySys === "metric" ? "selected" : ""}>Метрична (ISO/DIN)</option>
                        <option value="imperial" ${state.keySys === "imperial" ? "selected" : ""}>Дюймова (ASME)</option>
                      </select>
                    </label>
                    <label class="ref-sel-box"><span class="ref-sel-lbl">Болт / Гвинт</span>
                      <select class="ref-select" data-sel="${state.keySys === "metric" ? "keySzM" : "keySzI"}">
                        ${(state.keySys === "metric" ? M_DB : IMP_DB).map(r => `<option value="${r[0]}" ${r[0] === (state.keySys === "metric" ? state.keySzM : state.keySzI) ? "selected" : ""}>${r[0]}</option>`).join("")}
                      </select>
                    </label>
                  </div>
                  <div class="ref-view-bar">
                    <span class="ref-std-badge">${wk.std} · ${isInternalHead ? "HEX" : "SW"} ${wk.keyLabel}</span>
                    <div class="ref-seg-toggle">
                      <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                      <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
                    </div>
                  </div>
                  <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-th-vp"></div>` : buildKey2DSVG(wk)}</div>
                  <div class="ref-kpi-grid">
                    <div class="ref-kpi"><span class="ref-kpi-k">Розмір під ключ</span><span class="ref-kpi-v gold">${wk.keyLabel}</span></div>
                    <div class="ref-kpi"><span class="ref-kpi-k">Діагональ e / Примітка</span><span class="ref-kpi-v cyan">${wk.eDiagMm ? `e = ${wk.eDiagMm} мм` : wk.alt}</span></div>
                    <div class="ref-kpi"><span class="ref-kpi-k">Альтернатива / Тип</span><span class="ref-kpi-v">${wk.alt}</span></div>
                    <div class="ref-kpi"><span class="ref-kpi-k">Номінал Ød</span><span class="ref-kpi-v">${wk.name} (${wk.d} мм)</span></div>
                  </div>
                `
            }
          </div>
        </div>
      `;

      container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
      container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
      container.querySelector("[data-help]").onclick = () =>
        ctx.helpModal.open("Різьби та ключі", [
          { t: "Різьби та свердла", d: "Метрична основна M (ISO 261), дрібна MF, трубна G/R (ISO 228/7-1), конусна NPT (ASME B1.20.1) та дюймова UNC/UNF." },
          { t: "Ключі та головки", d: "Швидкий підбір розмірів під ключ S для шестигранних ISO 4014 / DIN 933, конструкційних HV / Heavy Hex, внутрішніх шестигранників DIN 912, потайних DIN 7991 та установчих DIN 916." }
        ]);

      container.querySelectorAll("[data-tab]").forEach(b => {
        b.onclick = () => {
          state.tab = b.dataset.tab;
          render();
        };
      });
      container.querySelectorAll("[data-fam]").forEach(b => {
        b.onclick = () => {
          state.fam = b.dataset.fam;
          render();
        };
      });
      container.querySelectorAll("[data-head]").forEach(b => {
        b.onclick = () => {
          state.keyHead = b.dataset.head;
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

      const vpEl = container.querySelector("#ref-th-vp");
      if (vpEl && state.vMode === "3d") mount3D(vpEl, th);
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
