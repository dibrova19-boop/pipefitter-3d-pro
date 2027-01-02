import * as THREE from "three";
import { collectCloudPoints } from "../cad/viewportHost.js";
import {
  ROUTE_NOTCHES,
  DIR_META,
  clamp,
  createDefaultRouteState,
  applyMagneticSnap,
  buildPipeArcs,
  solveRouteBundle,
  autoFixBundleInversion,
  fitRouteToCorridor,
  findOptimalPipeSplit
} from "../solvers/pipeRoute3dSolver.js";

const STORAGE_KEY = "pf3d_mod5_v6_state";
const DIR_ORDER = ["+Y", "+X", "-Z", "-Y", "-X", "+Z"];
const AXIS_TIPS = [
  { id: "+X", l: "X", v: [1, 0, 0], c: "#ef4444", yaw: Math.PI * 0.5, pitch: 0 },
  { id: "-X", l: "-X", v: [-1, 0, 0], c: "#991b1b", yaw: -Math.PI * 0.5, pitch: 0 },
  { id: "+Y", l: "Y", v: [0, 1, 0], c: "#22c55e", yaw: 0, pitch: 1.48 },
  { id: "-Y", l: "-Y", v: [0, -1, 0], c: "#166534", yaw: 0, pitch: -1.48 },
  { id: "+Z", l: "Z", v: [0, 0, 1], c: "#3b82f6", yaw: 0, pitch: 0 },
  { id: "-Z", l: "-Z", v: [0, 0, -1], c: "#1d4ed8", yaw: Math.PI, pitch: 0 }
];

const fmt0 = v => Math.round(Number(v) || 0);
const fmt1 = v => (Number(v) || 0).toFixed(1).replace(".", ",");

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultRouteState();
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.segments) && parsed.segments.length > 0) {
      return Object.assign(createDefaultRouteState(), parsed);
    }
  } catch (_) {}
  return createDefaultRouteState();
}

function addCylSegment(parent, p1, p2, radius, mat, userData) {
  const v1 = new THREE.Vector3(...p1);
  const v2 = new THREE.Vector3(...p2);
  const len = v1.distanceTo(v2);
  if (len < 0.4) return null;
  const geo = new THREE.CylinderGeometry(radius, radius, len, 24, 1, true);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(v1).add(v2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
  if (userData) Object.assign(mesh.userData, userData);
  parent.add(mesh);
  return mesh;
}

function addPipeEndCap(parent, pos, outDir, oR, wall, rimMat, boreMat) {
  const iR = Math.max(1.2, oR - Math.max(1.5, Math.min(wall || 2.5, oR * 0.35)));
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...outDir).normalize());
  const rim = new THREE.Mesh(new THREE.RingGeometry(iR, oR, 24), rimMat);
  rim.position.set(...pos);
  rim.quaternion.copy(q);
  parent.add(rim);
  const bore = new THREE.Mesh(new THREE.CircleGeometry(iR * 0.99, 24), boreMat);
  bore.position.set(...pos);
  bore.quaternion.copy(q);
  parent.add(bore);
}

function addGroupMarkerRing(parent, p1, p2, oR, ringMat) {
  const v1 = new THREE.Vector3(...p1);
  const v2 = new THREE.Vector3(...p2);
  const len = v1.distanceTo(v2);
  if (len < 16) return;
  const dir = v2.clone().sub(v1).normalize();
  const offset = Math.min(len * 0.25, Math.max(18, oR * 2.2));
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(oR * 1.07, oR * 1.07, Math.max(5, oR * 0.45), 24), ringMat);
  ring.position.copy(v1).addScaledVector(dir, offset);
  ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  parent.add(ring);
}

function addArcTube(parent, pts, radius, mat, userData) {
  if (!pts || pts.length < 2) return null;
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
  const geo = new THREE.TubeGeometry(curve, Math.max(12, pts.length * 2), radius, 22, false);
  const mesh = new THREE.Mesh(geo, mat);
  if (userData) Object.assign(mesh.userData, userData);
  parent.add(mesh);
  return mesh;
}

function addCoupling3D(parent, pos, dir, oR, lGap, isWeld, mats) {
  const grp = new THREE.Group();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...dir).normalize());
  grp.position.set(...pos);
  grp.quaternion.copy(q);

  if (isWeld) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(oR * 1.15, Math.max(2, oR * 0.16), 10, 24), mats.gold);
    ring.rotation.x = Math.PI / 2;
    grp.add(ring);
  } else {
    // 3D-модель гідравлічної муфти з двома шестигранними гайками
    const bodyLen = Math.max(lGap, oR * 1.4);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(oR * 1.42, oR * 1.42, bodyLen, 6), mats.gold);
    grp.add(body);
    const nutH = Math.max(6, oR * 0.48);
    const nutGeo = new THREE.CylinderGeometry(oR * 1.62, oR * 1.62, nutH, 6);
    const n1 = new THREE.Mesh(nutGeo, mats.cyan);
    n1.position.y = bodyLen * 0.5 + nutH * 0.55;
    const n2 = new THREE.Mesh(nutGeo, mats.cyan);
    n2.position.y = -(bodyLen * 0.5 + nutH * 0.55);
    grp.add(n1, n2);
  }
  parent.add(grp);
}

function makeSpriteLabel(text, color = "#4ade80", scale = 36) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.font = "900 32px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(8,14,24,0.88)";
  ctx.strokeText(text, 128, 32);
  ctx.fillStyle = color;
  ctx.fillText(text, 128, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scale * 3.2, scale * 0.8, 1);
  sp.renderOrder = 999;
  return sp;
}

export const pipeRoute3dModule = {
  id: "pipe-route-3d",
  title: "Модуль №5: 3D-траса",

  mount(container, ctx) {
    let S = loadSavedState();
    let SOL = solveRouteBundle(S);

    // UI transient state
    let drawer = null; // null | "bundle" | "angle"
    let fitMode = false;
    let fitSelectedSegs = [];
    let fitBackupSegs = null;
    let inspectorOpen = false;
    let inspStepIdx = 0;
    let inspShowLabels = true;
    let splitModalOpen = false;
    let splitDraft = { jointType: "coupling", lGap: 16, segIdx: 0 };

    // Camera state (renderOnDemand on single viewportHost)
    let yaw = 0.62;
    let pitch = 0.42;
    let zoom = 1.0;
    let cloudPts = [];
    let pickables = [];
    let customMats = [];
    let stageEl = null;
    let axisCanvas = null;
    let axisNodes = [];
    let ro = null;

    const save = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
      } catch (_) {}
    };

    function disposeCustom() {
      customMats.forEach(m => {
        if (m.map) m.map.dispose();
        if (m.dispose) m.dispose();
      });
      customMats = [];
      pickables = [];
    }

    function mkMat(hex, opacity = 1) {
      const m = ctx.viewportHost.mats.pipe.clone();
      m.color.set(hex);
      m.transparent = opacity < 1;
      m.opacity = opacity;
      customMats.push(m);
      return m;
    }

    function drawAxisSphere() {
      if (!axisCanvas) return;
      const g = axisCanvas.getContext("2d");
      const w = 136;
      const h = 136;
      const cx = 68;
      const cy = 68;
      const len = 42;
      g.clearRect(0, 0, w, h);

      const dir = new THREE.Vector3(
        Math.sin(yaw) * Math.cos(pitch),
        Math.sin(pitch),
        Math.cos(yaw) * Math.cos(pitch)
      ).normalize();
      const worldUp = Math.abs(dir.y) > 0.98 ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
      const right = new THREE.Vector3().crossVectors(worldUp, dir).normalize();
      const up = new THREE.Vector3().crossVectors(dir, right).normalize();

      axisNodes = AXIS_TIPS.map(a => {
        const v = new THREE.Vector3(...a.v);
        const sx = cx + v.dot(right) * len;
        const sy = cy - v.dot(up) * len;
        const sz = v.dot(dir);
        return { ...a, sx, sy, sz };
      }).sort((a, b) => a.sz - b.sz);

      axisNodes.forEach(n => {
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(n.sx, n.sy);
        g.strokeStyle = n.c;
        g.lineWidth = n.sz > 0 ? 2.6 : 1.3;
        g.stroke();

        g.beginPath();
        g.arc(n.sx, n.sy, n.sz > 0 ? 11 : 8, 0, Math.PI * 2);
        g.fillStyle = n.c;
        g.fill();

        g.fillStyle = "#ffffff";
        g.font = "900 11px 'JetBrains Mono', monospace";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(n.l, n.sx, n.sy);
      });
    }

    function render3DFrame() {
      if (!stageEl || !ctx.viewportHost.ok) return;
      const rect = stageEl.getBoundingClientRect();
      const w = Math.max(200, rect.width || stageEl.clientWidth || 340);
      const h = Math.max(160, rect.height || stageEl.clientHeight || 280);
      ctx.viewportHost.renderOrtho(w, h, cloudPts, { yaw, pitch, zoom, pad: 1.12 });
      drawAxisSphere();
    }

    function rebuild3DScene() {
      if (!stageEl) return;
      disposeCustom();
      ctx.viewportHost.attach(stageEl);

      const grp = new THREE.Group();
      const oR = Math.max(6, S.od * 0.5);
      const op = S.xray ? 0.34 : 1.0;

      const mSteel = mkMat("#c2cddb", op);
      const mSelSteel = mkMat("#dce6f2", op);
      const mWeldElbow = mkMat("#94a9c2", op);
      const mDim = mkMat("#334155", S.xray ? 0.18 : 0.40);
      const mGold = mkMat("#d99b00", 1);
      const mCyan = mkMat("#38bdf8", 1);
      const mRed = mkMat("#ef4444", 0.92);
      const mRim = ctx.viewportHost.mats.bevel;
      const mBore = ctx.viewportHost.mats.bore;

      if (inspectorOpen) {
        // Повноекранна 3D «Картка труби» на єдиному viewportHost
        const t = SOL.tubes[clamp(S.selectedTube, 0, SOL.tubes.length - 1)];
        const sp = t.splitData;
        const view = t.splitCfg ? (t.splitCfg.view || "both") : "both";
        const drawList = sp
          ? view === "p1"
            ? [{ Q: sp.part1.Qraw, mat: mSteel, lbl: "Ч1" }]
            : view === "p2"
            ? [{ Q: sp.part2.Qraw, mat: mSelSteel, lbl: "Ч2" }]
            : [{ Q: sp.part1.Qraw, mat: mSteel, lbl: "Ч1" }, { Q: sp.part2.Qraw, mat: mSelSteel, lbl: "Ч2" }]
          : [{ Q: t.Qwork, mat: mSteel, lbl: "" }];

        drawList.forEach(part => {
          const { arcs } = buildPipeArcs(part.Q, S.clr);
          const n = part.Q.length;
          for (let i = 0; i < n - 1; i++) {
            const p1 = arcs[i] ? arcs[i].aEnd : part.Q[i];
            const p2 = arcs[i + 1] ? arcs[i + 1].aStart : part.Q[i + 1];
            addCylSegment(grp, p1, p2, oR, part.mat);
            if (i === 0) {
              const d0 = [p1[0] - p2[0], p1[1] - p2[1], p1[2] - p2[2]];
              addPipeEndCap(grp, p1, d0, oR, S.wall, mRim, mBore);
            }
            if (i === n - 2) {
              const d1 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
              addPipeEndCap(grp, p2, d1, oR, S.wall, mRim, mBore);
            }
            if (inspShowLabels) {
              const mid = [(p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5 + oR * 2.2, (p1[2] + p2[2]) * 0.5];
              const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]);
              if (len > 15) {
                const spLbl = makeSpriteLabel(`${fmt0(len)}`, "#4ade80", Math.max(24, oR * 1.4));
                spLbl.position.set(...mid);
                customMats.push(spLbl.material);
                grp.add(spLbl);
              }
            }
          }
          for (let k = 1; k < n - 1; k++) {
            if (arcs[k]) addArcTube(grp, arcs[k].pts, oR, S.mode === "WELD" ? mWeldElbow : part.mat);
          }
          if (inspShowLabels) {
            const p0Lbl = makeSpriteLabel(`${part.lbl ? part.lbl + " " : ""}P0`, "#4ade80", Math.max(22, oR * 1.3));
            p0Lbl.position.set(part.Q[0][0], part.Q[0][1] + oR * 2.4, part.Q[0][2]);
            customMats.push(p0Lbl.material);
            grp.add(p0Lbl);
          }
        });

        if (sp && view === "both") {
          addCoupling3D(grp, sp.cutPoint, sp.cutDir, oR, sp.lGap, t.splitCfg.jointType === "weld", { gold: mGold, cyan: mCyan });
          if (inspShowLabels) {
            const cLbl = makeSpriteLabel(`-${sp.lGap} мм`, "#f5b041", Math.max(26, oR * 1.5));
            cLbl.position.set(sp.cutPoint[0], sp.cutPoint[1] + oR * 3.4, sp.cutPoint[2]);
            customMats.push(cLbl.material);
            grp.add(cLbl);
          }
        }
      } else {
        // Головна 3D-сцена траси / пачки: сатинові металеві труби + порожнисті торці + маркувальні кільця груп
        const badSet = new Set(SOL.inversion.badSegIndices);
        const fitSet = new Set(fitSelectedSegs);
        const ringMatCache = new Map();
        const getGroupRingMat = hex => {
          if (!ringMatCache.has(hex)) {
            const rm = new THREE.MeshStandardMaterial({ color: hex, metalness: 0.45, roughness: 0.38 });
            customMats.push(rm);
            ringMatCache.set(hex, rm);
          }
          return ringMatCache.get(hex);
        };

        SOL.tubes.forEach(t => {
          const isSel = t.idx === S.selectedTube;
          if (S.soloMode && !isSel) return;
          const dimThis = S.focusMode && !isSel;
          const baseMat = dimThis ? mDim : isSel ? mSelSteel : mSteel;
          const elbowMat = dimThis ? mDim : S.mode === "WELD" ? mWeldElbow : baseMat;
          const ringMat = getGroupRingMat(t.isAnchor ? "#f5b041" : t.groupColor || "#38bdf8");

          const { arcs } = buildPipeArcs(t.Q, S.clr);
          const n = t.Q.length;
          for (let i = 0; i < n - 1; i++) {
            const p1 = arcs[i] ? arcs[i].aEnd : t.Q[i];
            const p2 = arcs[i + 1] ? arcs[i + 1].aStart : t.Q[i + 1];
            const segMat =
              fitMode && fitSet.has(i)
                ? mGold
                : badSet.has(i)
                ? mRed
                : i === S.activeSeg && isSel && !dimThis
                ? mSelSteel
                : baseMat;
            const m = addCylSegment(grp, p1, p2, oR, segMat, { tubeIdx: t.idx, segIdx: i });
            if (m) pickables.push(m);

            // Порожнисті торці на початку (P0) та кінці (Pn)
            if (i === 0) {
              const d0 = [p1[0] - p2[0], p1[1] - p2[1], p1[2] - p2[2]];
              addPipeEndCap(grp, p1, d0, oR, S.wall, mRim, mBore);
              addGroupMarkerRing(grp, p1, p2, oR, ringMat);
            }
            if (i === n - 2) {
              const d1 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
              addPipeEndCap(grp, p2, d1, oR, S.wall, mRim, mBore);
            }
            // Акуратне маркувальне кільце на активному сегменті
            if (i === S.activeSeg && isSel && !dimThis) {
              addGroupMarkerRing(grp, p2, p1, oR, mGold);
            }
          }
          for (let k = 1; k < n - 1; k++) {
            if (arcs[k]) {
              const em = addArcTube(grp, arcs[k].pts, oR, elbowMat, { tubeIdx: t.idx, segIdx: k });
              if (em) pickables.push(em);
            }
          }
        });

        // 3D-бокс габаритів (+OD) та коридор (Блок §5.Б.1)
        if (S.showBBox3D || SOL.corridorCheck.active) {
          const b = SOL.bounds;
          const pad = S.od * 0.5;
          const dx = Math.max(10, b.maxX - b.minX + S.od);
          const dy = Math.max(10, b.maxY - b.minY + S.od);
          const dz = Math.max(10, b.maxZ - b.minZ + S.od);
          const cx = (b.minX + b.maxX) * 0.5;
          const cy = (b.minY + b.maxY) * 0.5;
          const cz = (b.minZ + b.maxZ) * 0.5;

          const boxGeo = new THREE.BoxGeometry(dx, dy, dz);
          const edges = new THREE.EdgesGeometry(boxGeo);
          const lineColor = SOL.corridorCheck.active
            ? SOL.corridorCheck.ok
              ? 0x22c55e
              : 0xef4444
            : 0x38bdf8;
          const lineMat = new THREE.LineBasicMaterial({ color: lineColor });
          customMats.push(lineMat);
          const wire = new THREE.LineSegments(edges, lineMat);
          wire.position.set(cx, cy, cz);
          grp.add(wire);
          boxGeo.dispose();

          if (S.showBBox3D) {
            const lbl = makeSpriteLabel(`ΔX ${fmt0(dx)} · ΔY ${fmt0(dy)} · ΔZ ${fmt0(dz)}`, "#38bdf8", Math.max(26, dx * 0.04));
            lbl.position.set(cx, b.maxY + pad + Math.max(30, dy * 0.12), cz);
            customMats.push(lbl.material);
            grp.add(lbl);
          }
        }

        // Червоні 3D-маркери колізій пачки (Блок §5.Б.2)
        SOL.collisions.forEach(col => {
          const sph = new THREE.Mesh(new THREE.SphereGeometry(oR * 1.9, 18, 14), mRed);
          sph.position.set(...col.midpoint);
          grp.add(sph);
        });
      }

      grp.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(grp);
      const center = box.getCenter(new THREE.Vector3());
      grp.position.sub(center);
      ctx.viewportHost.group.add(grp);

      const sz = box.getSize(new THREE.Vector3());
      ctx.viewportHost.setBumpScaleForSpan(Math.max(sz.x, sz.y, sz.z, 100));
      cloudPts = collectCloudPoints(ctx.viewportHost.group, [], 3);
      render3DFrame();
    }

    function bindViewportPointers(el) {
      let dragging = false;
      let moved = false;
      let lx = 0;
      let ly = 0;
      let lastTap = 0;

      el.style.touchAction = "none";
      el.onpointerdown = e => {
        dragging = true;
        moved = false;
        lx = e.clientX;
        ly = e.clientY;
      };
      el.onpointermove = e => {
        if (!dragging) return;
        const dx = e.clientX - lx;
        const dy = e.clientY - ly;
        if (Math.hypot(dx, dy) > 4) moved = true;
        lx = e.clientX;
        ly = e.clientY;
        yaw -= dx * 0.01;
        pitch = clamp(pitch + dy * 0.01, -1.48, 1.48);
        render3DFrame();
      };
      el.onpointerup = e => {
        dragging = false;
        if (moved) return;
        const rect = el.getBoundingClientRect();
        const ndc = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        const rc = new THREE.Raycaster();
        rc.setFromCamera(ndc, ctx.viewportHost.orthoCam);
        const hits = rc.intersectObjects(pickables, false);
        const now = Date.now();
        if (hits.length > 0) {
          const ud = hits[0].object.userData;
          if (fitMode && ud.segIdx !== undefined) {
            const idx = ud.segIdx;
            if (fitSelectedSegs.includes(idx)) fitSelectedSegs = fitSelectedSegs.filter(x => x !== idx);
            else fitSelectedSegs.push(idx);
            render();
            return;
          }
          if (ud.tubeIdx !== undefined) {
            if (now - lastTap < 340 && S.selectedTube === ud.tubeIdx) {
              inspectorOpen = true;
              inspStepIdx = 0;
              render();
              return;
            }
            S.selectedTube = ud.tubeIdx;
            if (ud.segIdx !== undefined) S.activeSeg = ud.segIdx;
            lastTap = now;
            render();
            return;
          }
        }
        if (now - lastTap < 320) {
          yaw = 0.62;
          pitch = 0.42;
          zoom = 1.0;
          render3DFrame();
        }
        lastTap = now;
      };
    }

    function render() {
      SOL = solveRouteBundle(S);
      save();

      const selTube = SOL.tubes[clamp(S.selectedTube, 0, SOL.tubes.length - 1)];
      const curSeg = S.segments[clamp(S.activeSeg, 0, S.segments.length - 1)];
      const inv = SOL.inversion;
      const cols = SOL.collisions;
      const corr = SOL.corridorCheck;

      // Build unified vertical #hud-alerts-stack
      const alertsHtml = [];
      if (!inspectorOpen) {
        if (SOL.reversalWarnings && SOL.reversalWarnings.length > 0) {
          alertsHtml.push(`
            <div class="m5-alert is-warn">
              <span>⚠️ ${SOL.reversalWarnings[0].msg}</span>
            </div>
          `);
        }
        if (!inv.ok) {
          const listTxt = inv.badSegIndices.map(i => `#${i + 1}`).join(", ");
          alertsHtml.push(`
            <div class="m5-alert">
              <span>⛔ Виворіт / короткі: ${listTxt}</span>
              <button class="m5-alert-btn" data-autofix>⚡ Виправити</button>
            </div>
          `);
        }
        if (cols.length > 0) {
          const c0 = cols[0];
          alertsHtml.push(`
            <div class="m5-alert" data-focus-col="0" style="cursor:pointer">
              <span>⛔ Перетин пачки: #${c0.segA + 1} × #${c0.segB + 1} (${c0.dist} мм)</span>
              <span style="font-size:10px;opacity:.9">🎯</span>
            </div>
          `);
        }
        if (selTube) {
          alertsHtml.push(`
            <div class="m5-alert is-info" data-open-card style="cursor:pointer">
              <span>🔍 Картка ${selTube.id} (Гр.${selTube.groupName} · L=${fmt0(selTube.ybc.cutLen)} мм) →</span>
            </div>
          `);
        }
      }

      // Build Pipe Card Inspector Bottom Bar
      let bottomHtml = "";
      if (inspectorOpen && selTube) {
        const sp = selTube.splitData;
        const view = selTube.splitCfg ? (selTube.splitCfg.view || "both") : "both";
        const activeYbc = sp
          ? view === "p2"
            ? sp.part2.ybc
            : sp.part1.ybc
          : selTube.ybc;
        const steps = activeYbc.bends.length
          ? activeYbc.bends.map(b => ({
              t: `Згин #${b.idx}: Y=${fmt1(b.Y)} · B=${fmt1(b.B)}° · C=${fmt1(b.C)}°`,
              sub: `M=${fmt1(b.M)} мм · R=${S.clr}`
            }))
          : [{ t: `Пряма труба L = ${fmt1(activeYbc.cutLen)} мм`, sub: `Згинів немає` }];
        inspStepIdx = clamp(inspStepIdx, 0, steps.length - 1);
        const st = steps[inspStepIdx];

        const fc = selTube.fcAct;
        const floorTxt =
          selTube.bothEndsHitFloor
            ? `⛔ Підлога з обох боків (minY=${fmt0(fc.minClear)} мм)`
            : fc.status === "err"
            ? `⚠️ Б'ється в підлогу (${fmt0(fc.minClear)} мм) — спробуй реверс`
            : `✓ Підлога OK (+${fmt0(fc.minClear)} мм, H=${S.hMachine})`;

        bottomHtml = `
          <div class="m5-card-bar">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              <strong style="font-size:12px">Картка ${selTube.id} · L=${fmt0(selTube.ybc.cutLen)} мм</strong>
              <div style="display:flex;gap:4px">
                <button class="m5-mini-btn" data-toggle-labels>${inspShowLabels ? "Aa ✓" : "Aa"}</button>
                <button class="m5-mini-btn" data-rev-tube>⇄ ${selTube.isRev ? "Pn→P0" : "P0→Pn"}</button>
                <button class="m5-mini-btn" data-close-card>✕</button>
              </div>
            </div>

            ${
              sp
                ? `<div class="ref-tabs">
                    <button class="ref-tab ${view === "both" ? "active" : ""}" data-sp-view="both">Обидві (-${sp.lGap}мм)</button>
                    <button class="ref-tab ${view === "p1" ? "active" : ""}" data-sp-view="p1">Частина 1 (${fmt0(sp.part1.cutLen)})</button>
                    <button class="ref-tab ${view === "p2" ? "active" : ""}" data-sp-view="p2">Частина 2 (${fmt0(sp.part2.cutLen)})</button>
                   </div>`
                : ""
            }

            <div class="m5-alert ${selTube.bothEndsHitFloor ? "" : fc.status === "err" ? "is-warn" : "is-info"}" style="position:static">
              <span>${floorTxt}</span>
              ${
                selTube.bothEndsHitFloor || sp
                  ? `<button class="m5-alert-btn" data-open-split>✂ Поділити на 2 частини</button>`
                  : ""
              }
            </div>

            <div class="ref-step-bar">
              <button class="ref-step-btn" data-istep="prev">◀</button>
              <div style="text-align:center;min-width:0">
                <div class="ref-step-lbl">${st.t}</div>
                <div style="font-size:10px;color:var(--text-dim)">${st.sub}</div>
              </div>
              <button class="ref-step-btn" data-istep="next">▶</button>
            </div>
          </div>
        `;
      } else if (fitMode) {
        // Slim hint bar (~85% pure 3D) for Tap-to-Fit mode (§5.Б.1)
        bottomHtml = `
          <div class="m5-card-bar">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              <span style="font-size:11.5px;font-weight:800;color:#fde047">⤢ Тапніть по прямих у 3D (${fitSelectedSegs.length} вибр.)</span>
              <div style="display:flex;gap:5px">
                <button class="m5-mini-btn gold" data-run-fit ${fitSelectedSegs.length ? "" : "disabled"}>✓ Підігнати</button>
                <button class="m5-mini-btn" data-exit-fit>Готово</button>
              </div>
            </div>
            <div class="m5-seg-strip">
              ${S.segments.map((sg, i) => `<button class="m5-seg-chip ${fitSelectedSegs.includes(i) ? "is-fit" : ""}" data-fit-seg="${i}">#${i + 1} ${DIR_META[sg.dir].arr} ${sg.len}</button>`).join("")}
            </div>
          </div>
        `;
      } else {
        // Еталонний нижній пульт: #dock-handle зверху → контент вкладки → вкладки 1. Траса | 2. Габарити | 3. Крій у самому низу
        let tabBody = "";
        if (S.activeTab === "route") {
          tabBody = `
            <div class="m5-dir-row-6">
              ${DIR_ORDER.map(d => {
                const m = DIR_META[d];
                const isUpDown = d === "+Y" || d === "-Y";
                const col = isUpDown ? "#4ade80" : m.col;
                return `<button class="m5-dir-btn-lbl ${curSeg.dir === d ? "active" : ""}" data-dir="${d}" style="--dir-col:${col}">
                  <span class="m5-dir-arr">${S.showXYZ ? m.xyz : m.arr}</span>
                  <span class="m5-dir-txt">${m.txt}</span>
                </button>`;
              }).join("")}
            </div>
            <div class="m5-seg-bar">
              <div class="m5-seg-strip" style="flex:1">
                ${S.segments.map((sg, i) => `<button class="m5-seg-chip ${i === S.activeSeg ? "active" : ""} ${inv.badSegIndices.includes(i) ? "is-bad" : ""}" data-sel-seg="${i}">#${i + 1} ${DIR_META[sg.dir].arr}${sg.len}</button>`).join("")}
              </div>
              <button class="m5-seg-util ${S.showXYZ ? "active" : ""}" data-toggle-xyz title="XYZ / Стрілки">XYZ</button>
              <button class="m5-seg-util is-del" data-del-seg ${S.segments.length <= 1 ? "disabled" : ""} title="Видалити сегмент">×</button>
            </div>
            <div class="m5-len-row">
              <button class="m5-mini-btn" data-dlen="-50">−50</button>
              <input type="number" class="m5-num-inp" data-len-inp value="${curSeg.len}" />
              <button class="m5-mini-btn" data-dlen="50">+50</button>
              <button class="m5-mini-btn primary" style="flex:1" data-add-seg>+ Додати</button>
            </div>
          `;
        } else if (S.activeTab === "dims") {
          tabBody = `
            <div class="ref-kpi-grid cols-3">
              <div class="ref-kpi"><span class="ref-kpi-k">Габарит ΔX</span><span class="ref-kpi-v ${corr.overX > 0 ? "" : "gold"}" style="${corr.overX > 0 ? "color:#f87171" : ""}">${fmt0(SOL.env.dx)} мм</span></div>
              <div class="ref-kpi"><span class="ref-kpi-k">Габарит ΔY</span><span class="ref-kpi-v ${corr.overY > 0 ? "" : "cyan"}" style="${corr.overY > 0 ? "color:#f87171" : ""}">${fmt0(SOL.env.dy)} мм</span></div>
              <div class="ref-kpi"><span class="ref-kpi-k">Габарит ΔZ</span><span class="ref-kpi-v" style="${corr.overZ > 0 ? "color:#f87171" : ""}">${fmt0(SOL.env.dz)} мм</span></div>
            </div>
            <div class="ref-controls-grid" style="grid-template-columns:repeat(4,minmax(0,1fr))">
              <label class="ref-sel-box"><span class="ref-sel-lbl">Ліміт X</span><input type="number" class="ref-select" data-corr="x" value="${S.corridor.x || ""}" placeholder="—"/></label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">Ліміт Y</span><input type="number" class="ref-select" data-corr="y" value="${S.corridor.y || ""}" placeholder="—"/></label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">Ліміт Z</span><input type="number" class="ref-select" data-corr="z" value="${S.corridor.z || ""}" placeholder="—"/></label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">Зазор</span><input type="number" class="ref-select" data-corr="clearance" value="${S.corridor.clearance ?? 20}"/></label>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:5px">
              <button class="m5-mini-btn ${S.showBBox3D ? "primary" : ""}" data-toggle-bbox>👁 3D-бокс</button>
              <button class="m5-mini-btn gold" data-enter-fit>⤢ Підігнати трасу</button>
              ${fitBackupSegs ? `<button class="m5-mini-btn" data-rollback-fit>↺ Відкатити</button>` : `<span style="font-family:var(--font-mono);font-size:10px;color:var(--text-dim)">Err: ${SOL.stepAudit.maxErrX.toFixed(2)}/${SOL.stepAudit.maxErrY.toFixed(2)}</span>`}
            </div>
          `;
        } else {
          const rows =
            S.cutView === "groups"
              ? SOL.groups.map(g => {
                  const key = `G:${g.name}`;
                  const done = Boolean(S.doneMap[key]);
                  return `<div class="m5-cut-row ${done ? "is-done" : ""}" data-open-tube="${g.tubes[0].idx}">
                    <span><input type="checkbox" data-done="${key}" ${done ? "checked" : ""}/> <b>Гр.${g.name}</b> ×${g.tubes.length} · L=${fmt0(g.cutLen)} мм</span>
                    <span style="color:#38bdf8;font-weight:800">Картка →</span>
                  </div>`;
                })
              : SOL.tubes.map(t => {
                  const key = `T:${t.id}`;
                  const done = Boolean(S.doneMap[key]);
                  return `<div class="m5-cut-row ${done ? "is-done" : ""}" data-open-tube="${t.idx}">
                    <span><input type="checkbox" data-done="${key}" ${done ? "checked" : ""}/> <b>${t.id}</b> · L=${fmt0(t.ybc.cutLen)} мм (${t.ybc.bends.length} зг.)</span>
                    <span style="color:#38bdf8;font-weight:800">Картка →</span>
                  </div>`;
                });
          const totalLen = SOL.tubes.reduce((acc, t) => acc + t.ybc.cutLen, 0);
          tabBody = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              <div class="ref-seg-toggle">
                <button class="ref-seg-btn ${S.cutView === "groups" ? "active" : ""}" data-cutview="groups">По групах</button>
                <button class="ref-seg-btn ${S.cutView === "rows" ? "active" : ""}" data-cutview="rows">По рядах</button>
              </div>
              <span style="font-family:var(--font-mono);font-size:10.5px;color:#f5b041">Σ ${(totalLen / 1000).toFixed(2)} м (${Math.ceil(totalLen / S.stock)} хл.)</span>
            </div>
            <div class="m5-cut-list">${rows.join("")}</div>
          `;
        }

        bottomHtml = `
          <div class="m5-dock ${S.dockCollapsed ? "collapsed" : ""}">
            <button class="m5-pill-handle" id="dock-handle" data-toggle-dock aria-label="Згорнути панель"></button>
            <div class="m5-dock-body" style="display:flex;flex-direction:column;gap:6px">${tabBody}</div>
            <div class="ref-tabs">
              <button class="ref-tab ${S.activeTab === "route" ? "active" : ""}" data-tab="route">1. Траса</button>
              <button class="ref-tab ${S.activeTab === "dims" ? "active" : ""}" data-tab="dims">2. Габарити</button>
              <button class="ref-tab ${S.activeTab === "cut" ? "active" : ""}" data-tab="cut">3. Крій (${SOL.tubes.length})</button>
            </div>
          </div>
        `;
      }

      // Side drawers (ПАЧКА / КУТ)
      let drawerHtml = "";
      if (drawer === "bundle") {
        drawerHtml = `
          <div class="m5-sheet">
            <div class="m5-sheet-hdr">
              <span class="m5-sheet-title">ПАЧКА ТРУБ (${SOL.M}×${SOL.N}) · Опора ${S.anchor}</span>
              <button class="m5-mini-btn" data-close-drawer>✕</button>
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <button class="m5-mini-btn ${S.bundleEnabled ? "primary" : ""}" data-toggle-bundle>${S.bundleEnabled ? "Пачка: УВІМК" : "Пачка: ВИМК"}</button>
              <button class="m5-mini-btn ${S.xray ? "primary" : ""}" data-toggle-xray>X-RAY</button>
              <button class="m5-mini-btn ${S.focusMode ? "primary" : ""}" data-toggle-focus>🎯 Фокус</button>
              <button class="m5-mini-btn ${S.soloMode ? "primary" : ""}" data-toggle-solo>👁 Соло</button>
            </div>
            <div class="ref-controls-grid" style="grid-template-columns:repeat(4,minmax(0,1fr))">
              <label class="ref-sel-box"><span class="ref-sel-lbl">M (1–12)</span><input type="number" class="ref-select" data-bparam="bundleM" min="1" max="12" value="${S.bundleM}"/></label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">N (1–12)</span><input type="number" class="ref-select" data-bparam="bundleN" min="1" max="12" value="${S.bundleN}"/></label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">Крок X</span><input type="number" class="ref-select" data-bparam="stepX" value="${S.stepX}"/></label>
              <label class="ref-sel-box"><span class="ref-sel-lbl">Крок Y</span><input type="number" class="ref-select" data-bparam="stepY" value="${S.stepY}"/></label>
            </div>
            <div style="display:flex;gap:5px">
              ${["TL", "TR", "BL", "BR"].map(a => `<button class="m5-mini-btn ${S.anchor === a ? "gold" : ""}" style="flex:1" data-anchor="${a}">★ ${a}</button>`).join("")}
            </div>
            <div class="m5-matrix" style="grid-template-columns:repeat(${SOL.M},minmax(34px,1fr))">
              ${SOL.tubes.map(t => `<button class="m5-cell ${t.idx === S.selectedTube ? "active" : ""}" data-pick-tube="${t.idx}">${t.isAnchor ? "★" : ""}${t.id}</button>`).join("")}
            </div>
          </div>
        `;
      } else if (drawer === "angle") {
        drawerHtml = `
          <div class="m5-sheet">
            <div class="m5-sheet-hdr">
              <span class="m5-sheet-title">КУТ СЕГМЕНТА #${S.activeSeg + 1}</span>
              <div style="display:flex;gap:5px">
                <button class="m5-mini-btn ${S.magnetOn ? "gold" : ""}" data-toggle-mag>🧲 Магніт</button>
                <button class="m5-mini-btn ${S.angleLock ? "primary" : ""}" data-toggle-lock>${S.angleLock ? "🔒 Кут 2" : "🔓 Кут 2"}</button>
                <button class="m5-mini-btn" data-close-drawer>✕</button>
              </div>
            </div>
            <label style="font-size:11px;font-weight:800">Кут 1: <span style="color:#f5b041">${curSeg.ang1 || 0}°</span>
              <input type="range" min="-180" max="180" value="${curSeg.ang1 || 0}" data-ang="ang1" style="width:100%"/>
            </label>
            <div class="ref-pills-row">
              ${ROUTE_NOTCHES.map(n => `<button class="ref-pill ${(curSeg.ang1 || 0) === n ? "active" : ""}" data-notch1="${n}" style="${n === 0 ? "color:#f5b041;border-color:#f5b041" : ""}">${n}°</button>`).join("")}
            </div>
            ${
              !S.angleLock
                ? `<label style="font-size:11px;font-weight:800">Кут 2: <span style="color:#38bdf8">${curSeg.ang2 || 0}°</span>
                    <input type="range" min="-180" max="180" value="${curSeg.ang2 || 0}" data-ang="ang2" style="width:100%"/>
                   </label>`
                : ""
            }
          </div>
        `;
      }

      // Auto-Split + Hydraulic Coupling Modal (§5.Б.3)
      let splitModalHtml = "";
      if (splitModalOpen && selTube) {
        const analysis = findOptimalPipeSplit(selTube.Q, S.clr, S.hMachine, splitDraft.lGap, S.gap, S.mode === "WELD");
        if (analysis.best && !analysis.candidates.some(c => c.segIdx === splitDraft.segIdx)) {
          splitDraft.segIdx = analysis.best.segIdx;
        }
        splitModalHtml = `
          <div class="m5-modal-backdrop" data-close-split-bg>
            <div class="m5-modal-card">
              <div class="m5-sheet-hdr">
                <span class="m5-sheet-title">✂ Поділ труби ${selTube.id} на 2 частини</span>
                <button class="m5-mini-btn" data-close-split>✕</button>
              </div>
              <div class="ref-note amb">
                <div class="ref-note-t">⚠️ Увага: гідравліку зазвичай НЕ варять!</div>
                <div class="ref-note-d">Гідравлічні труби з'єднують різьбовою муфтою/скруткою (DIN 2353), тому від загальної довжини треба відняти монтажний розмір муфти <b>L_gap</b>.</div>
              </div>
              <div class="ref-tabs">
                <button class="ref-tab ${splitDraft.jointType === "coupling" ? "active" : ""}" data-jtype="coupling">🔩 Муфта (Гідравліка)</button>
                <button class="ref-tab ${splitDraft.jointType === "weld" ? "active" : ""}" data-jtype="weld">🔥 Зварний стик</button>
              </div>
              <div style="display:flex;align-items:center;gap:6px">
                <span class="ref-sel-lbl" style="white-space:nowrap">L_gap (мм):</span>
                <input type="number" class="m5-num-inp" style="width:68px" data-lgap-inp value="${splitDraft.lGap}"/>
                <div class="ref-pills-row" style="flex:1">
                  ${[10, 14, 16, 20, 24, 30].map(g => `<button class="ref-pill ${splitDraft.lGap === g ? "active" : ""}" data-lgap-chip="${g}">${g}</button>`).join("")}
                </div>
              </div>
              ${
                analysis.needsTwoJoints
                  ? `<div class="ref-note"><div class="ref-note-t">⛔ Одного стику недостатньо</div><div class="ref-note-d">Навіть після розрізу на 2 частини труба перевищує H_станка=${S.hMachine} мм — потрібно 2 стики.</div></div>`
                  : ""
              }
              <div style="display:flex;flex-direction:column;gap:4px">
                ${analysis.candidates.map(c => `
                  <button class="m5-cut-row ${c.segIdx === splitDraft.segIdx ? "is-fit" : ""}" style="${c.segIdx === splitDraft.segIdx ? "border-color:#f5b041" : ""}" data-sp-seg="${c.segIdx}">
                    <span><b>Відрізок #${c.segIdx + 1}</b> (L=${fmt0(c.segLen)} мм)</span>
                    <span style="color:${c.ok ? "#4ade80" : "#f87171"};font-family:var(--font-mono)">Ч1:${fmt0(c.part1.fc.minClear)} · Ч2:${fmt0(c.part2.fc.minClear)}</span>
                  </button>
                `).join("")}
              </div>
              <div style="display:flex;gap:6px">
                <button class="m5-mini-btn primary" style="flex:1" data-apply-split>✓ Застосувати поділ (-${splitDraft.lGap} мм)</button>
                ${selTube.splitCfg ? `<button class="m5-mini-btn" data-clear-split>Скасувати</button>` : ""}
              </div>
            </div>
          </div>
        `;
      }

      const showEdgeHandles = S.activeTab === "route" && !inspectorOpen && !fitMode && !drawer;

      container.innerHTML = `
        <div class="tool-screen">
          <div class="m5-top-hdr">
            <button class="back-btn m5-top-btn" data-back aria-label="Назад">‹</button>
            <div class="m5-hdr-pills">
              <div class="ref-seg-toggle m5-mini-seg">
                <button class="ref-seg-btn ${S.mode === "BEND" ? "active" : ""}" data-mode="BEND">Гнуття</button>
                <button class="ref-seg-btn ${S.mode === "WELD" ? "active" : ""}" data-mode="WELD">Відводи</button>
              </div>
              <div class="ref-seg-toggle m5-mini-seg">
                <button class="ref-seg-btn ${!S.bundleEnabled ? "active" : ""}" data-bmode="single">1 тр.</button>
                <button class="ref-seg-btn ${S.bundleEnabled ? "active" : ""}" data-bmode="bundle">Пачка</button>
              </div>
            </div>
            <div class="m5-hdr-acts">
              <button class="round-btn m5-top-btn" data-proj aria-label="Проєкти" style="font-size:14px">💾</button>
              <button class="round-btn m5-top-btn" data-settings aria-label="Налаштування" style="font-size:15px">⚙</button>
              <button class="round-btn m5-top-btn" data-help aria-label="Довідка" style="font-size:14px">?</button>
            </div>
          </div>

          <div class="m5-root">
            <div class="m5-vp-area">
              <div class="m5-stage" id="m5-stage"></div>
              <div class="m5-sub-hud">
                <button class="m5-hud-chip" data-pick-pipe>Ø${S.od} · R${S.clr} · L${fmt0(selTube ? selTube.ybc.cutLen : 0)}</button>
                <button class="m5-hud-chip ${S.xray ? "active" : ""}" data-toggle-xray>X-RAY</button>
                <button class="m5-hud-chip" data-reset-route title="Скинути трасу">↺</button>
              </div>
              <div class="m5-alerts-stack" id="hud-alerts-stack">${alertsHtml.join("")}</div>
              <div class="m5-axis-box">
                <canvas class="m5-axis-cv" id="m5-axis-cv" width="136" height="136"></canvas>
                <button class="m5-iso-btn" data-iso>ISO</button>
              </div>
              ${
                showEdgeHandles
                  ? `<button class="m5-edge-tab left" data-open-drawer="bundle" aria-label="Пачка">ПАЧКА</button>
                     <button class="m5-edge-tab right" data-open-drawer="angle" aria-label="Кут">КУТ</button>`
                  : ""
              }
              ${drawerHtml}
            </div>
            ${bottomHtml}
            ${splitModalHtml}
          </div>
        </div>
      `;

      // Bind top bar & sub-bar
      container.querySelector("[data-back]").onclick = () => ctx.navigate("home");
      container.querySelector("[data-proj]").onclick = () =>
        ctx.projectsModal.open({
          moduleId: "pipe-route-3d",
          getSnapshot: () => ({ routeState: S }),
          onLoad: p => {
            if (p.data?.routeState) {
              S = Object.assign(createDefaultRouteState(), p.data.routeState);
              render();
            }
          }
        });
      const setBtn = container.querySelector("[data-settings]");
      if (setBtn) setBtn.onclick = () => ctx.settingsModal.open();
      container.querySelector("[data-help]").onclick = () =>
        ctx.helpModal.open("Модуль №5: 3D-траса · Пачка · Відводи", [
          { t: "Пачка M×N (до 12×12)", d: "Точна 3D-математика Bishop RMF + intersectLines3D, кути опори TL/TR/BL/BR, X-RAY, Фокус, Соло." },
          { t: "2. Габарити та підгін", d: "3D-бокс (+OD), ліміти X/Y/Z + зазор, інтерактивний режим «⤢ Підігнати трасу» тапом по 3D-відрізках із відкатом." },
          { t: "Анти-виворіт та автоподіл", d: "Автовиправлення вивороту внутрішніх труб (⚡ Виправити), 3D-колізії гілок та автоподіл труби на 2 частини з гідравлічною муфтою L_gap." }
        ]);

      container.querySelectorAll("[data-bmode]").forEach(b => {
        b.onclick = () => {
          S.bundleEnabled = b.dataset.bmode === "bundle";
          render();
        };
      });
      const pickPipeBtn = container.querySelector("[data-pick-pipe]");
      if (pickPipeBtn) {
        pickPipeBtn.onclick = () =>
          ctx.pipeDbModal.open({
            onSelect: item => {
              if (item && item.od) {
                S.od = Number(item.od);
                S.clr = item.r ? Math.round(item.r) : Math.round(S.od * 2);
                render();
              }
            }
          });
      }
      const resetRouteBtn = container.querySelector("[data-reset-route]");
      if (resetRouteBtn) {
        resetRouteBtn.onclick = () => {
          S = createDefaultRouteState();
          fitBackupSegs = null;
          fitSelectedSegs = [];
          drawer = null;
          render();
        };
      }

      // Axis sphere clicks
      axisCanvas = container.querySelector("#m5-axis-cv");
      if (axisCanvas) {
        axisCanvas.onclick = e => {
          const r = axisCanvas.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * 136;
          const py = ((e.clientY - r.top) / r.height) * 136;
          for (let i = axisNodes.length - 1; i >= 0; i--) {
            if (Math.hypot(px - axisNodes[i].sx, py - axisNodes[i].sy) <= 15) {
              yaw = axisNodes[i].yaw;
              pitch = axisNodes[i].pitch;
              render3DFrame();
              return;
            }
          }
        };
      }
      container.querySelector("[data-iso]").onclick = () => {
        yaw = 0.62;
        pitch = 0.42;
        zoom = 1.0;
        render3DFrame();
      };

      // Alerts actions
      const fixBtn = container.querySelector("[data-autofix]");
      if (fixBtn) {
        fixBtn.onclick = () => {
          const res = autoFixBundleInversion(S);
          S = res.state;
          render();
        };
      }
      const colEl = container.querySelector("[data-focus-col]");
      if (colEl) {
        colEl.onclick = () => {
          zoom = 1.45;
          render3DFrame();
        };
      }
      const cardBtn = container.querySelector("[data-open-card]");
      if (cardBtn) {
        cardBtn.onclick = () => {
          inspectorOpen = true;
          inspStepIdx = 0;
          render();
        };
      }

      // Dock controls (#dock-handle supports both tap and vertical swipe)
      const dockToggle = container.querySelector("#dock-handle");
      if (dockToggle) {
        let swipeY0 = 0;
        let swiped = false;
        dockToggle.addEventListener("pointerdown", e => {
          swipeY0 = e.clientY;
          swiped = false;
        });
        dockToggle.addEventListener("pointerup", e => {
          const dy = e.clientY - swipeY0;
          if (Math.abs(dy) > 18) {
            swiped = true;
            S.dockCollapsed = dy > 0;
            render();
          }
        });
        dockToggle.onclick = () => {
          if (swiped) {
            swiped = false;
            return;
          }
          S.dockCollapsed = !S.dockCollapsed;
          render();
        };
      }

      container.querySelectorAll("[data-tab]").forEach(b => {
        b.onclick = () => { S.activeTab = b.dataset.tab; S.dockCollapsed = false; drawer = null; render(); };
      });
      container.querySelectorAll("[data-mode]").forEach(b => {
        b.onclick = () => { S.mode = b.dataset.mode; render(); };
      });
      container.querySelectorAll("[data-sel-seg]").forEach(b => {
        b.onclick = () => { S.activeSeg = Number(b.dataset.selSeg); render(); };
      });
      const addSeg = container.querySelector("[data-add-seg]");
      if (addSeg) {
        addSeg.onclick = () => {
          const prev = S.segments[S.segments.length - 1];
          const nextDir = prev.dir === "+X" ? "+Y" : prev.dir === "+Y" ? "-Z" : "+X";
          S.segments.push({ dir: nextDir, len: 500, ang1: 0, ang2: 0 });
          S.activeSeg = S.segments.length - 1;
          render();
        };
      }
      const delSeg = container.querySelector("[data-del-seg]");
      if (delSeg) {
        delSeg.onclick = () => {
          if (S.segments.length <= 1) return;
          S.segments.splice(S.activeSeg, 1);
          S.activeSeg = clamp(S.activeSeg, 0, S.segments.length - 1);
          render();
        };
      }
      container.querySelectorAll("[data-dir]").forEach(b => {
        b.onclick = () => { S.segments[S.activeSeg].dir = b.dataset.dir; render(); };
      });
      const xyzBtn = container.querySelector("[data-toggle-xyz]");
      if (xyzBtn) xyzBtn.onclick = () => { S.showXYZ = !S.showXYZ; render(); };
      container.querySelectorAll("[data-dlen]").forEach(b => {
        b.onclick = () => {
          S.segments[S.activeSeg].len = clamp(S.segments[S.activeSeg].len + Number(b.dataset.dlen), 10, 20000);
          render();
        };
      });
      const lenInp = container.querySelector("[data-len-inp]");
      if (lenInp) {
        lenInp.onchange = () => {
          S.segments[S.activeSeg].len = clamp(Math.round(Number(lenInp.value) || 100), 10, 20000);
          render();
        };
      }

      // Tab 2: Габарити & Tap-to-Fit (§5.Б.1)
      container.querySelectorAll("[data-corr]").forEach(inp => {
        inp.onchange = () => {
          S.corridor[inp.dataset.corr] = Math.max(0, Number(inp.value) || 0);
          render();
        };
      });
      const bboxBtn = container.querySelector("[data-toggle-bbox]");
      if (bboxBtn) bboxBtn.onclick = () => { S.showBBox3D = !S.showBBox3D; render(); };
      const enterFit = container.querySelector("[data-enter-fit]");
      if (enterFit) {
        enterFit.onclick = () => {
          fitBackupSegs = S.segments.map(s => ({ ...s }));
          fitSelectedSegs = [S.activeSeg];
          fitMode = true;
          render();
        };
      }
      const rbBtn = container.querySelector("[data-rollback-fit]");
      if (rbBtn) {
        rbBtn.onclick = () => {
          if (fitBackupSegs) {
            S.segments = fitBackupSegs.map(s => ({ ...s }));
            fitBackupSegs = null;
            render();
          }
        };
      }
      container.querySelectorAll("[data-fit-seg]").forEach(b => {
        b.onclick = () => {
          const i = Number(b.dataset.fitSeg);
          if (fitSelectedSegs.includes(i)) fitSelectedSegs = fitSelectedSegs.filter(x => x !== i);
          else fitSelectedSegs.push(i);
          render();
        };
      });
      const runFit = container.querySelector("[data-run-fit]");
      if (runFit) {
        runFit.onclick = () => {
          const res = fitRouteToCorridor(S, fitSelectedSegs);
          S = res.state;
          fitMode = false;
          render();
        };
      }
      const exitFit = container.querySelector("[data-exit-fit]");
      if (exitFit) exitFit.onclick = () => { fitMode = false; render(); };

      // Tab 3: Крій
      container.querySelectorAll("[data-cutview]").forEach(b => {
        b.onclick = () => { S.cutView = b.dataset.cutview; render(); };
      });
      container.querySelectorAll("[data-done]").forEach(chk => {
        chk.onclick = e => {
          e.stopPropagation();
          S.doneMap[chk.dataset.done] = chk.checked;
          render();
        };
      });
      container.querySelectorAll("[data-open-tube]").forEach(row => {
        row.onclick = () => {
          S.selectedTube = Number(row.dataset.openTube);
          inspectorOpen = true;
          inspStepIdx = 0;
          render();
        };
      });

      // Drawers (ПАЧКА / КУТ)
      container.querySelectorAll("[data-open-drawer]").forEach(b => {
        b.onclick = () => { drawer = b.dataset.openDrawer; render(); };
      });
      const closeDrw = container.querySelector("[data-close-drawer]");
      if (closeDrw) closeDrw.onclick = () => { drawer = null; render(); };
      const tBun = container.querySelector("[data-toggle-bundle]");
      if (tBun) tBun.onclick = () => { S.bundleEnabled = !S.bundleEnabled; render(); };
      container.querySelectorAll("[data-toggle-xray]").forEach(btn => {
        btn.onclick = () => { S.xray = !S.xray; render(); };
      });
      const tFoc = container.querySelector("[data-toggle-focus]");
      if (tFoc) tFoc.onclick = () => { S.focusMode = !S.focusMode; render(); };
      const tSolo = container.querySelector("[data-toggle-solo]");
      if (tSolo) tSolo.onclick = () => { S.soloMode = !S.soloMode; render(); };
      container.querySelectorAll("[data-bparam]").forEach(inp => {
        inp.onchange = () => {
          const k = inp.dataset.bparam;
          const v = Number(inp.value) || 1;
          S[k] = k === "bundleM" || k === "bundleN" ? clamp(Math.round(v), 1, 12) : clamp(Math.round(v), 20, 500);
          S.bundleEnabled = true;
          render();
        };
      });
      container.querySelectorAll("[data-anchor]").forEach(b => {
        b.onclick = () => { S.anchor = b.dataset.anchor; render(); };
      });
      container.querySelectorAll("[data-pick-tube]").forEach(b => {
        b.onclick = () => { S.selectedTube = Number(b.dataset.pickTube); render(); };
      });

      const tMag = container.querySelector("[data-toggle-mag]");
      if (tMag) tMag.onclick = () => { S.magnetOn = !S.magnetOn; render(); };
      const tLock = container.querySelector("[data-toggle-lock]");
      if (tLock) tLock.onclick = () => { S.angleLock = !S.angleLock; render(); };
      container.querySelectorAll("[data-ang]").forEach(inp => {
        inp.oninput = () => {
          S.segments[S.activeSeg][inp.dataset.ang] = applyMagneticSnap(Number(inp.value), S.magnetOn);
          SOL = solveRouteBundle(S);
          rebuild3DScene();
        };
        inp.onchange = () => render();
      });
      container.querySelectorAll("[data-notch1]").forEach(b => {
        b.onclick = () => { S.segments[S.activeSeg].ang1 = Number(b.dataset.notch1); render(); };
      });

      // Inspector controls
      const closeCard = container.querySelector("[data-close-card]");
      if (closeCard) closeCard.onclick = () => { inspectorOpen = false; render(); };
      const lblToggle = container.querySelector("[data-toggle-labels]");
      if (lblToggle) lblToggle.onclick = () => { inspShowLabels = !inspShowLabels; render(); };
      const revBtn = container.querySelector("[data-rev-tube]");
      if (revBtn && selTube) {
        revBtn.onclick = () => {
          S.revMap[selTube.id] = !S.revMap[selTube.id];
          render();
        };
      }
      container.querySelectorAll("[data-istep]").forEach(b => {
        b.onclick = () => {
          inspStepIdx += b.dataset.istep === "next" ? 1 : -1;
          render();
        };
      });
      container.querySelectorAll("[data-sp-view]").forEach(b => {
        b.onclick = () => {
          if (selTube && S.splitMap[selTube.id]) {
            S.splitMap[selTube.id].view = b.dataset.spView;
            render();
          }
        };
      });

      // Auto-Split modal controls (§5.Б.3)
      const openSplit = container.querySelector("[data-open-split]");
      if (openSplit && selTube) {
        openSplit.onclick = () => {
          const ex = S.splitMap[selTube.id];
          splitDraft = ex ? { ...ex } : { jointType: "coupling", lGap: 16, segIdx: 0 };
          splitModalOpen = true;
          render();
        };
      }
      const closeSplit = container.querySelector("[data-close-split]");
      if (closeSplit) closeSplit.onclick = () => { splitModalOpen = false; render(); };
      container.querySelectorAll("[data-jtype]").forEach(b => {
        b.onclick = () => {
          splitDraft.jointType = b.dataset.jtype;
          splitDraft.lGap = splitDraft.jointType === "weld" ? 2 : 16;
          render();
        };
      });
      const lgapInp = container.querySelector("[data-lgap-inp]");
      if (lgapInp) lgapInp.onchange = () => { splitDraft.lGap = clamp(Number(lgapInp.value) || 0, 0, 120); render(); };
      container.querySelectorAll("[data-lgap-chip]").forEach(b => {
        b.onclick = () => { splitDraft.lGap = Number(b.dataset.lgapChip); render(); };
      });
      container.querySelectorAll("[data-sp-seg]").forEach(b => {
        b.onclick = () => { splitDraft.segIdx = Number(b.dataset.spSeg); render(); };
      });
      const applySplit = container.querySelector("[data-apply-split]");
      if (applySplit && selTube) {
        applySplit.onclick = () => {
          S.splitMap[selTube.id] = {
            segIdx: splitDraft.segIdx,
            lGap: splitDraft.lGap,
            jointType: splitDraft.jointType,
            view: "both"
          };
          splitModalOpen = false;
          render();
        };
      }
      const clearSplit = container.querySelector("[data-clear-split]");
      if (clearSplit && selTube) {
        clearSplit.onclick = () => {
          delete S.splitMap[selTube.id];
          splitModalOpen = false;
          render();
        };
      }

      // Mount single viewportHost into #m5-stage
      stageEl = container.querySelector("#m5-stage");
      if (stageEl) {
        bindViewportPointers(stageEl);
        if (ro) ro.disconnect();
        if (typeof ResizeObserver !== "undefined") {
          ro = new ResizeObserver(() => render3DFrame());
          ro.observe(stageEl);
        }
        rebuild3DScene();
      }
    }

    render();

    return {
      unmount() {
        if (ro) {
          ro.disconnect();
          ro = null;
        }
        ctx.viewportHost.detach();
        disposeCustom();
      }
    };
  }
};
