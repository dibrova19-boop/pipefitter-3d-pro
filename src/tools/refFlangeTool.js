import * as THREE from "three";
import { mountRefViewport } from "./refOrbitHelper.js";
import {
  FLANGE_MATS,
  F_STDS,
  F_TYPES,
  S_STDS,
  getFlangeList,
  resolveFlange,
  getStubList,
  resolveStubEnd,
  calcFlangeTorque,
  calcGasketAndBolts
} from "../solvers/refFlangeData.js";

const fmt = (v, d = 1) => (v !== null && v !== undefined && Number.isFinite(Number(v)) ? Number(v).toFixed(d).replace(".", ",") : "—");

function buildFlangeMeshGroup(f, mats, isBlind, isWn) {
  const grp = new THREE.Group();
  const rD = f.D * 0.5;
  const rK = f.K * 0.5;
  const rH = Math.max(2, f.h * 0.5);
  const rB = Math.max(2, (f.B || f.od) * 0.5);
  const rRF = Math.max(rB + 2, (f.d1 || f.D * 0.68) * 0.5);
  const hRF = f.hrf || 0;
  const C = Math.max(8, f.C || 18);
  const bodyT = Math.max(4, f.rfIn ? C - hRF : C);

  const shape = new THREE.Shape();
  shape.absarc(0, 0, rD, 0, Math.PI * 2, false);
  if (!isBlind) {
    const bore = new THREE.Path();
    bore.absarc(0, 0, rB, 0, Math.PI * 2, true);
    shape.holes.push(bore);
  }
  const stA = Math.PI / f.n;
  for (let i = 0; i < f.n; i++) {
    const a = stA + (i * Math.PI * 2) / f.n;
    const hole = new THREE.Path();
    hole.absarc(Math.cos(a) * rK, Math.sin(a) * rK, rH, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const diskGeo = new THREE.ExtrudeGeometry(shape, { depth: bodyT, bevelEnabled: true, bevelThickness: 0.9, bevelSize: 0.9, bevelSegments: 2, curveSegments: 48 });
  const diskMesh = new THREE.Mesh(diskGeo, mats.main);
  diskMesh.position.z = -bodyT * 0.5;
  grp.add(diskMesh);

  if (hRF > 0.2) {
    const rfShape = new THREE.Shape();
    rfShape.absarc(0, 0, rRF, 0, Math.PI * 2, false);
    if (!isBlind) {
      const rfHole = new THREE.Path();
      rfHole.absarc(0, 0, rB, 0, Math.PI * 2, true);
      rfShape.holes.push(rfHole);
    }
    const rfGeo = new THREE.ExtrudeGeometry(rfShape, { depth: hRF, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.35, bevelSegments: 1, curveSegments: 48 });
    const rfMesh = new THREE.Mesh(rfGeo, mats.rf);
    rfMesh.position.z = bodyT * 0.5;
    grp.add(rfMesh);
  }

  if (isWn && f.H > C + 2) {
    const neckLen = f.H - C;
    const rNeckBase = Math.max(f.od * 0.5 + 2, (f.N || f.od * 1.2) * 0.5);
    const rPipe = f.od * 0.5;
    const bevLen = Math.min(neckLen * 0.26, Math.max(2.2, (rPipe - rB) * 0.8));
    const coneLen = Math.max(2, neckLen - bevLen);
    const neckGeo = new THREE.CylinderGeometry(rPipe, rNeckBase, coneLen, 48, 1, false);
    neckGeo.rotateX(-Math.PI / 2);
    const neckMesh = new THREE.Mesh(neckGeo, mats.main);
    neckMesh.position.z = -bodyT * 0.5 - coneLen * 0.5;
    grp.add(neckMesh);

    const bevGeo = new THREE.CylinderGeometry(Math.max(rB, rPipe - bevLen * 0.82), rPipe, bevLen, 48);
    bevGeo.rotateX(-Math.PI / 2);
    const bevMesh = new THREE.Mesh(bevGeo, mats.bevel);
    bevMesh.position.z = -bodyT * 0.5 - coneLen - bevLen * 0.5;
    grp.add(bevMesh);

    const boreGeo = new THREE.CylinderGeometry(rB, rB, neckLen + 2, 40, 1, true);
    boreGeo.rotateX(-Math.PI / 2);
    const boreMesh = new THREE.Mesh(boreGeo, mats.bore);
    boreMesh.position.z = -bodyT * 0.5 - neckLen * 0.5;
    grp.add(boreMesh);
  }

  return grp;
}

function buildStubMeshGroup(st, mats) {
  const grp = new THREE.Group();
  const rA = st.dA * 0.5;
  const rOD = st.od * 0.5;
  const rIn = Math.max(2, rOD - (st.e || 2.5));
  const C = Math.max(2.5, st.C || 5);
  const H = Math.max(C, st.H || C);

  const collarShape = new THREE.Shape();
  collarShape.absarc(0, 0, rA, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
  collarShape.holes.push(hole);

  const collarGeo = new THREE.ExtrudeGeometry(collarShape, { depth: C, bevelEnabled: true, bevelThickness: 0.5, bevelSize: 0.5, bevelSegments: 2, curveSegments: 48 });
  const collarMesh = new THREE.Mesh(collarGeo, mats.main);
  collarMesh.position.z = H * 0.5 - C;
  grp.add(collarMesh);

  if (H > C + 1) {
    const sleeveLen = H - C;
    const bevLen = Math.min(sleeveLen * 0.25, 2.5);
    const sleeveShape = new THREE.Shape();
    sleeveShape.absarc(0, 0, rOD, 0, Math.PI * 2, false);
    const sHole = new THREE.Path();
    sHole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
    sleeveShape.holes.push(sHole);
    const sleeveGeo = new THREE.ExtrudeGeometry(sleeveShape, { depth: Math.max(1, sleeveLen - bevLen), bevelEnabled: false, curveSegments: 48 });
    const sleeveMesh = new THREE.Mesh(sleeveGeo, mats.main);
    sleeveMesh.position.z = -H * 0.5 + bevLen;
    grp.add(sleeveMesh);

    const bevGeo = new THREE.CylinderGeometry(rOD, Math.max(rIn, rOD - bevLen * 0.8), bevLen, 48);
    bevGeo.rotateX(Math.PI / 2);
    const bevMesh = new THREE.Mesh(bevGeo, mats.bevel);
    bevMesh.position.z = -H * 0.5 + bevLen * 0.5;
    grp.add(bevMesh);
  }

  return grp;
}

function buildFlange2DSVG(f) {
  const isBlind = f.fType === "bl";
  const isWn = f.fType === "wn" && f.H > f.C;
  const matCol = f.mat.id === "STEEL" ? "#b8c4d2" : f.mat.c;
  const rD = 58;
  const sc = rD / (f.D * 0.5);
  const rK = f.K * 0.5 * sc;
  const rH = Math.max(2.6, f.h * 0.5 * sc);
  const rB = Math.max(6, (f.B || f.od) * 0.5 * sc);
  const rRF = Math.max(rB + 3, (f.d1 || f.D * 0.68) * 0.5 * sc);
  const cx = 86;
  const cy = 98;
  const stA = Math.PI / f.n;
  let holes = "";
  for (let i = 0; i < f.n; i++) {
    const a = stA + (i * Math.PI * 2) / f.n;
    holes += `<circle cx="${(cx + Math.cos(a) * rK).toFixed(1)}" cy="${(cy + Math.sin(a) * rK).toFixed(1)}" r="${rH.toFixed(1)}" fill="#0d1829" stroke="#cbd5e1" stroke-width="1"/>`;
  }
  const rfPx = f.hrf > 0 ? Math.max(2.5, Math.min(6, f.hrf * sc * 1.4)) : 0;
  const cPx = Math.max(8, Math.min(24, f.C * sc));
  const totPx = isWn ? Math.max(cPx + 18, Math.min(72, f.H * sc)) : cPx;
  const sx = 204;
  const rP = Math.max(8, f.od * 0.5 * sc);
  const rN = Math.min(rD - 4, Math.max(rP + 4, (f.N || f.od * 1.2) * 0.5 * sc));

  const sidePath = isWn
    ? `<polygon points="${sx + rfPx},${cy - rD} ${sx + cPx},${cy - rD} ${sx + cPx},${cy - rN} ${sx + totPx},${cy - rP} ${sx + totPx},${cy + rP} ${sx + cPx},${cy + rN} ${sx + cPx},${cy + rD} ${sx + rfPx},${cy + rD}" fill="${matCol}" fill-opacity="0.26" stroke="${matCol}" stroke-width="1.6"/>`
    : `<rect x="${sx + rfPx}" y="${cy - rD}" width="${Math.max(4, cPx - rfPx)}" height="${rD * 2}" fill="${matCol}" fill-opacity="0.26" stroke="${matCol}" stroke-width="1.6"/>`;

  return `
    <svg class="ref-svg-stage" viewBox="0 0 340 196">
      <defs>
        <marker id="flAS" markerWidth="5" markerHeight="5" refX="1" refY="2.5" orient="auto"><path d="M5,.5 L0,2.5 L5,4.5 Z" fill="#f5b041"/></marker>
        <marker id="flAE" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,.5 L5,2.5 L0,4.5 Z" fill="#f5b041"/></marker>
        <marker id="flBS" markerWidth="5" markerHeight="5" refX="1" refY="2.5" orient="auto"><path d="M5,.5 L0,2.5 L5,4.5 Z" fill="#38bdf8"/></marker>
        <marker id="flBE" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,.5 L5,2.5 L0,4.5 Z" fill="#38bdf8"/></marker>
      </defs>
      <circle cx="${cx}" cy="${cy}" r="${rD}" fill="${matCol}" fill-opacity="0.20" stroke="${matCol}" stroke-width="1.7"/>
      ${rfPx > 0 ? `<circle cx="${cx}" cy="${cy}" r="${rRF.toFixed(1)}" fill="${matCol}" fill-opacity="0.16" stroke="#e2e8f0" stroke-width="0.9"/>` : ""}
      <circle cx="${cx}" cy="${cy}" r="${rK.toFixed(1)}" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="4 3"/>
      ${!isBlind ? `<circle cx="${cx}" cy="${cy}" r="${rB.toFixed(1)}" fill="#0d1829" stroke="#e2e8f0" stroke-width="1.3"/>` : ""}
      ${holes}
      ${rfPx > 0 ? `<rect x="${sx}" y="${(cy - rRF).toFixed(1)}" width="${rfPx.toFixed(1)}" height="${(rRF * 2).toFixed(1)}" fill="#f2f7fc" fill-opacity="0.45" stroke="#e2e8f0" stroke-width="1"/>` : ""}
      ${sidePath}
      <line x1="${cx - rD}" y1="24" x2="${cx + rD}" y2="24" stroke="#f5b041" stroke-width="1.2" marker-start="url(#flAS)" marker-end="url(#flAE)"/>
      <text x="${cx}" y="17" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">ØD = ${fmt(f.D, 1)}</text>
      <line x1="${cx - rK}" y1="172" x2="${cx + rK}" y2="172" stroke="#38bdf8" stroke-width="1.1" marker-start="url(#flBS)" marker-end="url(#flBE)"/>
      <text x="${cx}" y="187" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="800">K = ${fmt(f.K, 1)} · ${f.n}×Ø${fmt(f.h, 0)}</text>
      <line x1="${sx}" y1="24" x2="${sx + totPx}" y2="24" stroke="#f5b041" stroke-width="1.2" marker-start="url(#flAS)" marker-end="url(#flAE)"/>
      <text x="${sx + totPx * 0.5}" y="17" text-anchor="middle" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="800">${isWn ? `H=${fmt(f.H, 0)} · C=${fmt(f.C, 0)}` : `C = ${fmt(f.C, 0)}`}</text>
      ${rfPx > 0 && f.d1 ? `<text x="${sx - 12}" y="${cy}" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800" transform="rotate(-90 ${sx - 12} ${cy})">RF Ø${fmt(f.d1, 0)}</text>` : ""}
      <text x="${sx + totPx * 0.5}" y="187" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700">Болт ${f.b}</text>
    </svg>
  `;
}

function buildTorqueStarSVG(n, seq, step) {
  const cx = 135;
  const cy = 102;
  const rO = 84;
  const rK = 65;
  const rI = 34;
  const stA = -Math.PI / 2 + Math.PI / n;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = stA + (i * Math.PI * 2) / n;
    pts.push([cx + Math.cos(a) * rK, cy + Math.sin(a) * rK]);
  }
  const maxIdx = step < 0 ? seq.length - 1 : Math.min(step, seq.length - 1);
  let lines = "";
  for (let k = 0; k < maxIdx; k++) {
    const p1 = pts[seq[k] - 1];
    const p2 = pts[seq[k + 1] - 1];
    if (p1 && p2) {
      lines += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="#38bdf8" stroke-opacity="${k === maxIdx - 1 ? 0.95 : 0.32}" stroke-width="${k === maxIdx - 1 ? 2.2 : 1.1}"/>`;
    }
  }
  let bolts = "";
  for (let i = 0; i < n; i++) {
    const order = seq.indexOf(i + 1) + 1;
    const active = step >= 0 && order === step + 1;
    const done = step >= 0 && order <= step + 1;
    const fill = active ? "#f5b041" : done ? "#1a7ae8" : "#1e293b";
    const stroke = active ? "#fde047" : "#94a3b8";
    bolts += `<circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="${active ? 11.5 : 9.5}" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 2 : 1.2}"/>
      <text x="${pts[i][0].toFixed(1)}" y="${(pts[i][1] + 3.5).toFixed(1)}" text-anchor="middle" fill="${active ? "#0b1220" : "#f8fafc"}" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="900">${order}</text>`;
  }

  return `
    <svg class="ref-svg-stage" viewBox="0 0 270 204">
      <circle cx="${cx}" cy="${cy}" r="${rO}" fill="rgba(242,183,5,0.08)" stroke="#334155" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy}" r="${rK}" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="4 3"/>
      <circle cx="${cx}" cy="${cy}" r="${rI}" fill="#0b1220" stroke="#475569" stroke-width="1.2"/>
      ${lines}
      ${bolts}
      <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="10" font-weight="800">${n} болт.</text>
    </svg>
  `;
}

export const refFlangeModule = {
  id: "ref-flange",
  title: "Фланцевий вузол",

  mount(container, ctx) {
    const state = {
      tab: "flange", // flange | stub | torque | gasket
      fMat: "STEEL",
      fStd: "EN",
      fType: "wn",
      fPn: "PN16",
      fDn: 100,
      sMat: "INOX",
      sStd: "EN",
      sType: "EN37",
      sPn: "PN16",
      sDn: 80,
      vMode: "3d",
      step: -1,
      mG: "8.8",
      mMu: 1,
      iG: "B7",
      iK: 1,
      gF: "IBC",
      gT: 2.0,
      wsh: 0
    };

    let cleanup3D = null;

    function applyMaterial(m) {
      if (state.tab === "stub") {
        state.sMat = m;
        if (m === "INOX") { state.sStd = "EN"; state.sType = "EN37"; state.sPn = "PN16"; }
        else if (m === "CUNI") { state.sStd = "DIN86037"; state.sType = "DIN86037"; state.sPn = "PN10/14"; }
        else if (m === "STEEL") { state.sStd = "EN"; state.sType = "EN32"; state.sPn = "PN16"; }
      } else {
        state.fMat = m;
        if (m === "CUNI") { state.fStd = "DIN86037"; state.fType = "lj"; state.fPn = "PN10"; }
        else if ((m === "STEEL" || m === "INOX") && (state.fStd === "DIN86037" || state.fStd === "DIN86029")) {
          state.fStd = "EN"; state.fType = "wn"; state.fPn = "PN16";
        }
      }
    }

    function dispose3D() {
      if (cleanup3D) {
        cleanup3D();
        cleanup3D = null;
      }
    }

    function mount3D(vpEl, data, isStub) {
      dispose3D();
      const matId = isStub ? state.sMat : state.fMat;
      cleanup3D = mountRefViewport(ctx.viewportHost, vpEl, ({ mats, makeMetalMat, registerMat }) => {
        const mainMat = makeMetalMat(matId);
        const rfMat = registerMat(mainMat.clone());
        rfMat.color.lerp(new THREE.Color(0xffffff), 0.16);
        rfMat.roughness = Math.max(0.20, rfMat.roughness - 0.06);
        const localMats = {
          main: mainMat,
          rf: rfMat,
          bevel: mats.bevel,
          bore: mats.bore
        };
        return isStub
          ? buildStubMeshGroup(data, localMats)
          : buildFlangeMeshGroup(data, localMats, data.fType === "bl", data.fType === "wn");
      });
    }

    function render() {
      const f = resolveFlange(state);
      const st = resolveStubEnd(state);
      const tq = calcFlangeTorque(f, state);
      const gb = calcGasketAndBolts(f, state);
      const fList = getFlangeList(state.fStd, state.fPn, state.fType);
      const sList = getStubList(state.sType, state.sPn);
      const activeMat = state.tab === "stub" ? state.sMat : state.fMat;
      const activeNote = state.tab === "stub" ? st.note : f.note;

      let bodyHtml = "";
      if (state.tab === "flange") {
        bodyHtml = `
          <div class="ref-controls-grid cols-3">
            <label class="ref-sel-box"><span class="ref-sel-lbl">Стандарт</span>
              <select class="ref-select" data-sel="fStd">${Object.entries(F_STDS).map(([k, v]) => `<option value="${k}" ${k === state.fStd ? "selected" : ""}>${v.n}</option>`).join("")}</select>
            </label>
            <label class="ref-sel-box"><span class="ref-sel-lbl">Тиск / Клас</span>
              <select class="ref-select" data-sel="fPn">${F_STDS[state.fStd].pns.map(p => `<option value="${p}" ${p === state.fPn ? "selected" : ""}>${p}</option>`).join("")}</select>
            </label>
            <label class="ref-sel-box"><span class="ref-sel-lbl">Тип</span>
              <select class="ref-select" data-sel="fType">${Object.entries(F_TYPES).map(([k, v]) => `<option value="${k}" ${k === state.fType ? "selected" : ""}>${v}</option>`).join("")}</select>
            </label>
          </div>
          <div class="ref-controls-grid">
            <label class="ref-sel-box"><span class="ref-sel-lbl">Номінал DN / NPS</span>
              <select class="ref-select" data-sel="fDn">${fList.map(x => `<option value="${x.dn}" ${x.dn === f.dn ? "selected" : ""}>DN${x.dn} (${x.nps}) · Ø${fmt(x.od, 1)}</option>`).join("")}</select>
            </label>
            <div class="ref-view-bar" style="align-items:flex-end;justify-content:flex-end">
              <div class="ref-seg-toggle">
                <button class="ref-seg-btn ${state.vMode === "3d" ? "active" : ""}" data-vmode="3d">3D</button>
                <button class="ref-seg-btn ${state.vMode === "2d" ? "active" : ""}" data-vmode="2d">2D</button>
              </div>
            </div>
          </div>
          ${activeNote ? `<div class="ref-note ${activeNote.cls}"><div class="ref-note-t">${activeNote.t}</div><div class="ref-note-d">${activeNote.d}</div>${activeNote.switchTo ? `<button class="ref-note-btn" data-switch-note>Застосувати рекомендований</button>` : ""}</div>` : ""}
          <div class="ref-vp-wrap">${state.vMode === "3d" ? `<div class="ref-vp-stage" id="ref-fl-vp"></div>` : buildFlange2DSVG(f)}</div>
          <div class="ref-kpi-grid cols-3">
            <div class="ref-kpi"><span class="ref-kpi-k">Зовн. D</span><span class="ref-kpi-v gold">${fmt(f.D, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Коло болтів K</span><span class="ref-kpi-v cyan">${fmt(f.K, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Болти n×Øh</span><span class="ref-kpi-v">${f.n}×Ø${fmt(f.h, 1)} (${f.b})</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Товщ. C / H</span><span class="ref-kpi-v">${fmt(f.C, 1)} / ${f.H ? fmt(f.H, 1) : "—"} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Дзеркало d₁×h</span><span class="ref-kpi-v">${fmt(f.d1, 1)} × ${fmt(f.hrf, 1)}</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Труба Ø / Отв. B</span><span class="ref-kpi-v">${fmt(f.od, 1)} / ${fmt(f.B, 1)}</span></div>
          </div>
        `;
      } else if (state.tab === "stub") {
        const sStdCfg = S_STDS[state.sStd] || S_STDS.EN;
        bodyHtml = `
          <div class="ref-controls-grid cols-3">
            <label class="ref-sel-box"><span class="ref-sel-lbl">Стандарт</span>
              <select class="ref-select" data-sel="sStd">${Object.entries(S_STDS).map(([k, v]) => `<option value="${k}" ${k === state.sStd ? "selected" : ""}>${v.n}</option>`).join("")}</select>
            </label>
            <label class="ref-sel-box"><span class="ref-sel-lbl">Тип юбки</span>
              <select class="ref-select" data-sel="sType">${sStdCfg.types.map(([k, lbl]) => `<option value="${k}" ${k === state.sType ? "selected" : ""}>${lbl}</option>`).join("")}</select>
            </label>
            <label class="ref-sel-box"><span class="ref-sel-lbl">DN</span>
              <select class="ref-select" data-sel="sDn">${sList.map(x => `<option value="${x.dn}" ${x.dn === st.dn ? "selected" : ""}>DN${x.dn} (${x.nps})</option>`).join("")}</select>
            </label>
          </div>
          ${activeNote ? `<div class="ref-note ${activeNote.cls}"><div class="ref-note-t">${activeNote.t}</div><div class="ref-note-d">${activeNote.d}</div>${activeNote.switchTo ? `<button class="ref-note-btn" data-switch-note>Застосувати рекомендований</button>` : ""}</div>` : ""}
          <div class="ref-vp-wrap"><div class="ref-vp-stage" id="ref-fl-vp"></div></div>
          <div class="ref-kpi-grid cols-3">
            <div class="ref-kpi"><span class="ref-kpi-k">Борт dA</span><span class="ref-kpi-v gold">${fmt(st.dA, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Труба ØOD</span><span class="ref-kpi-v cyan">${fmt(st.od, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Висота H</span><span class="ref-kpi-v">${st.H ? fmt(st.H, 1) : "Плоске"} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Товщина C/F</span><span class="ref-kpi-v">${fmt(st.C, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Стінка e</span><span class="ref-kpi-v">${fmt(st.e, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Радіус R</span><span class="ref-kpi-v">${st.R ? fmt(st.R, 1) + " мм" : "—"}</span></div>
          </div>
        `;
      } else if (state.tab === "torque") {
        bodyHtml = `
          <div class="ref-controls-grid">
            ${
              !tq.imp
                ? `<label class="ref-sel-box"><span class="ref-sel-lbl">Клас болта (${f.b})</span>
                    <select class="ref-select" data-sel="mG">${["8.8", "10.9", "A2-70", "A4-80"].map(g => `<option value="${g}" ${g === state.mG ? "selected" : ""}>${g}</option>`).join("")}</select>
                   </label>
                   <label class="ref-sel-box"><span class="ref-sel-lbl">Тертя μ</span>
                    <select class="ref-select" data-sel="mMu">
                      <option value="0" ${state.mMu === 0 ? "selected" : ""}>μ=0,12 (змащ.)</option>
                      <option value="1" ${state.mMu === 1 ? "selected" : ""}>μ=0,14 (норм.)</option>
                      <option value="2" ${state.mMu === 2 ? "selected" : ""}>μ=0,16 (сухий)</option>
                    </select>
                   </label>`
                : `<label class="ref-sel-box"><span class="ref-sel-lbl">Шпилька (${f.b})</span>
                    <select class="ref-select" data-sel="iG">${["B7", "B8", "B8M"].map(g => `<option value="${g}" ${g === state.iG ? "selected" : ""}>ASTM A193 ${g}</option>`).join("")}</select>
                   </label>
                   <label class="ref-sel-box"><span class="ref-sel-lbl">Коеф. K</span>
                    <select class="ref-select" data-sel="iK">
                      <option value="0" ${state.iK === 0 ? "selected" : ""}>K=0,16 (MoS₂)</option>
                      <option value="1" ${state.iK === 1 ? "selected" : ""}>K=0,18 (мастило)</option>
                      <option value="2" ${state.iK === 2 ? "selected" : ""}>K=0,20 (сухий)</option>
                    </select>
                   </label>`
            }
          </div>
          ${tq.warn ? `<div class="ref-note amb"><div class="ref-note-t">${tq.warn}</div></div>` : ""}
          <div class="ref-vp-wrap">${buildTorqueStarSVG(f.n, tq.seq, state.step)}</div>
          <div class="ref-step-bar">
            <button class="ref-step-btn" data-step="prev">◀ Крок</button>
            <span class="ref-step-lbl">${state.step < 0 ? `Уся зірка (${f.n} болт.)` : `Болт №${tq.seq[state.step]} (${state.step + 1}/${f.n})`}</span>
            <button class="ref-step-btn" data-step="next">Крок ▶</button>
          </div>
          <div class="ref-kpi-grid cols-3">
            <div class="ref-kpi"><span class="ref-kpi-k">Прохід 1 (30%)</span><span class="ref-kpi-v">${tq.pass30 ?? "—"} Н·м</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Прохід 2 (60%)</span><span class="ref-kpi-v cyan">${tq.pass60 ?? "—"} Н·м</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Фінал (100%)</span><span class="ref-kpi-v gold">${tq.pass100 ?? "—"} Н·м</span></div>
          </div>
          <div class="ref-kpi"><span class="ref-kpi-k">Ключ під гайку (${f.b})</span><span class="ref-kpi-v">${tq.keySpec}</span></div>
        `;
      } else {
        bodyHtml = `
          <div class="ref-controls-grid cols-3">
            <label class="ref-sel-box"><span class="ref-sel-lbl">Прокладка</span>
              <select class="ref-select" data-sel="gF">
                <option value="IBC" ${state.gF === "IBC" ? "selected" : ""}>IBC (у болти)</option>
                <option value="FF" ${state.gF === "FF" ? "selected" : ""}>FF (повна)</option>
                <option value="SWG" ${state.gF === "SWG" ? "selected" : ""}>SWG (спірал.)</option>
              </select>
            </label>
            <label class="ref-sel-box"><span class="ref-sel-lbl">Товщ. t (мм)</span>
              <select class="ref-select" data-sel="gT">${[1.5, 2.0, 3.0, 4.5].map(t => `<option value="${t}" ${t === state.gT ? "selected" : ""}>${fmt(t, 1)} мм</option>`).join("")}</select>
            </label>
            <label class="ref-sel-box"><span class="ref-sel-lbl">Шайби</span>
              <select class="ref-select" data-sel="wsh">
                <option value="0" ${state.wsh === 0 ? "selected" : ""}>Без шайб</option>
                <option value="2" ${state.wsh === 2 ? "selected" : ""}>2 шайби</option>
              </select>
            </label>
          </div>
          <div class="ref-kpi-grid">
            <div class="ref-kpi"><span class="ref-kpi-k">Прокладка d₁ × d₂</span><span class="ref-kpi-v gold">${gb.d1} × ${gb.d2} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Товщина / Тип</span><span class="ref-kpi-v cyan">${fmt(gb.gT, 1)} мм · ${gb.gF}</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Болт (замовлення)</span><span class="ref-kpi-v gold">${gb.boltName} × ${gb.ordBolt}</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Шпилька (2 гайки)</span><span class="ref-kpi-v cyan">${gb.boltName} × ${gb.ordStud}</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Розрахункова L болта</span><span class="ref-kpi-v">${fmt(gb.rawBoltMm, 1)} мм</span></div>
            <div class="ref-kpi"><span class="ref-kpi-k">Комплект на 1 стик</span><span class="ref-kpi-v">${gb.qty} шт.</span></div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="tool-screen">
          <div class="top-bar">
            <button class="back-btn" data-back aria-label="Назад">‹</button>
            <div class="top-title">Фланцевий вузол</div>
            <div class="top-actions">
              <button class="round-btn" data-calc aria-label="Калькулятор">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/><line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/></svg>
              </button>
              <button class="round-btn" data-help aria-label="Довідка">?</button>
            </div>
          </div>

          <div class="ref-screen">
            <div class="ref-tabs">
              <button class="ref-tab ${state.tab === "flange" ? "active" : ""}" data-tab="flange">Фланець</button>
              <button class="ref-tab ${state.tab === "stub" ? "active" : ""}" data-tab="stub">Бортшайба</button>
              <button class="ref-tab ${state.tab === "torque" ? "active" : ""}" data-tab="torque">Затяжка</button>
              <button class="ref-tab ${state.tab === "gasket" ? "active" : ""}" data-tab="gasket">Прокл.+Болт</button>
            </div>

            <div class="ref-pills-row">
              ${FLANGE_MATS.map(m => `<button class="ref-pill ${m.id === activeMat ? "active" : ""}" data-mat="${m.id}"><span class="dot" style="background:${m.c}"></span>${m.n}</button>`).join("")}
            </div>

            ${bodyHtml}
          </div>
        </div>
      `;

      container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
      container.querySelector("[data-calc]").onclick = () => ctx.sciCalc.open();
      container.querySelector("[data-help]").onclick = () =>
        ctx.helpModal.open("Фланцевий вузол", [
          { t: "Стандарти", d: "EN 1092-1 (PN6–PN40), ASME B16.5 (Cl.150–600), ГОСТ 33259, DIN 86037 / 86029 (судновий CuNiFer 90/10) та EEMUA 145/234." },
          { t: "Зіркова затяжка ASME PCC-1", d: "Вкладка «Затяжка» показує точний порядок обходу 4–32 болтів і 3 проходи (30% / 60% / 100%) за VDI 2230 та ASTM A193." },
          { t: "Прокладки й довжина болтів", d: "Автоматичний підбір IBC/FF/SWG прокладки та довжини болта/шпильки з урахуванням шайб і висоти гайки." }
        ]);

      container.querySelectorAll("[data-tab]").forEach(b => {
        b.onclick = () => {
          state.tab = b.dataset.tab;
          state.step = -1;
          render();
        };
      });
      container.querySelectorAll("[data-mat]").forEach(b => {
        b.onclick = () => {
          applyMaterial(b.dataset.mat);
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
          const k = sel.dataset.sel;
          const v = sel.value;
          if (k === "fDn" || k === "sDn" || k === "mMu" || k === "iK" || k === "wsh") state[k] = Number(v);
          else if (k === "gT") state[k] = Number(v);
          else state[k] = v;
          if (k === "fStd") state.fPn = F_STDS[v].pns[0];
          if (k === "sStd") {
            state.sType = S_STDS[v].types[0][0];
            state.sPn = S_STDS[v].pns[0];
          }
          render();
        };
      });

      const swBtn = container.querySelector("[data-switch-note]");
      if (swBtn && activeNote?.switchTo) {
        swBtn.onclick = () => {
          Object.assign(state, activeNote.switchTo);
          render();
        };
      }

      container.querySelectorAll("[data-step]").forEach(b => {
        b.onclick = () => {
          if (b.dataset.step === "next") state.step = state.step < f.n - 1 ? state.step + 1 : -1;
          else state.step = state.step <= -1 ? f.n - 1 : state.step - 1;
          render();
        };
      });

      const vpEl = container.querySelector("#ref-fl-vp");
      if (vpEl && state.vMode === "3d") {
        if (state.tab === "flange") mount3D(vpEl, f, false);
        else if (state.tab === "stub") mount3D(vpEl, st, true);
      } else {
        ctx.viewportHost.detach();
      }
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
