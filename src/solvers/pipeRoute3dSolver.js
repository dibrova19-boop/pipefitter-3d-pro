/**
 * Чистий детермінований 3D-движок Модуля №5 («3D-траса · Пачка труб · Відводи»).
 * 0 залежностей від DOM та Three.js.
 *
 * Включає:
 * - Bishop RMF (N0 = +Y; при вертикальному старті N0 = -Z) + intersectLines3D
 * - Пачка M×N (до 12×12), опорна труба TL/TR/BL/BR, StepAudit MaxErr
 * - Y-B-C (Гнуття) та котушки/відводи з Gap (Відводи), групи та ряди
 * - Перевірка підлоги H_станка (P0→Pn, Pn→P0, підказка «через ВЕРХ»)
 * - Блок §5.Б.1: Оцінка коридору (Ліміт X/Y/Z + Зазор) та тап-підгін вибраних сегментів
 * - Блок §5.Б.2: Валідація вивороту внутрішніх труб пачки + ⚡ Виправити + 2-фазна 3D-колізія гілок (AABB -> dist < OD)
 * - Блок §5.Б.3: Автоподіл труби на 2 частини при minY < 0 з обох боків + муфта L_gap (16 мм / 2 мм зварка)
 */

export const ROUTE_NOTCHES = [-180, -135, -90, -45, 0, 45, 90, 135, 180];

export const GROUP_COLORS = [
  "#38bdf8", "#4ade80", "#facc15", "#f472b6", "#c084fc", "#fb923c",
  "#2dd4bf", "#f87171", "#a3e635", "#60a5fa", "#e879f9", "#fbbf24",
  "#34d399", "#fb7185", "#818cf8", "#22d3ee", "#bef264", "#fdba74",
  "#5eead4", "#fca5a5", "#93c5fd", "#d8b4fe", "#fde047", "#86efac"
];

export const ROW_COLORS = [
  "#38bdf8", "#4ade80", "#facc15", "#fb923c", "#f472b6", "#c084fc", "#2dd4bf", "#f87171"
];

export const DIR_VECS = {
  "+X": [1, 0, 0], "-X": [-1, 0, 0],
  "+Y": [0, 1, 0], "-Y": [0, -1, 0],
  "+Z": [0, 0, 1], "-Z": [0, 0, -1]
};

export const DIR_META = {
  "+Y": { arr: "↑", txt: "Вгору", xyz: "+Y", col: "#22c55e" },
  "+X": { arr: "→", txt: "Вправо", xyz: "+X", col: "#ef4444" },
  "-Z": { arr: "↗", txt: "Від себе", xyz: "−Z", col: "#38bdf8" },
  "-Y": { arr: "↓", txt: "Вниз", xyz: "−Y", col: "#16a34a" },
  "-X": { arr: "←", txt: "Вліво", xyz: "−X", col: "#dc2626" },
  "+Z": { arr: "↙", txt: "На себе", xyz: "+Z", col: "#2563eb" }
};

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rad = d => (d * Math.PI) / 180;
const deg = r => (r * 180) / Math.PI;
const vAdd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const vSub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const vScale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const vDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const vCross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0]
];
const vLen = a => Math.hypot(a[0], a[1], a[2]);
const vNorm = a => {
  const l = vLen(a);
  return l > 1e-9 ? [a[0] / l, a[1] / l, a[2] / l] : [1, 0, 0];
};
const vDist = (a, b) => vLen(vSub(a, b));

export function rotAxis(v, k, ang) {
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  const kv = vCross(k, v);
  const dk = vDot(k, v);
  return [
    v[0] * c + kv[0] * s + k[0] * dk * (1 - c),
    v[1] * c + kv[1] * s + k[1] * dk * (1 - c),
    v[2] * c + kv[2] * s + k[2] * dk * (1 - c)
  ];
}

export function createDefaultRouteState() {
  return {
    mode: "BEND", // "BEND" | "WELD"
    bundleEnabled: false,
    bundleM: 3,
    bundleN: 2,
    stepX: 45,
    stepY: 45,
    anchor: "TL", // "TL" | "TR" | "BL" | "BR"
    od: 28,
    wall: 2,
    clr: 55,
    clampL: 65,
    gap: 1.5,
    stock: 6000,
    hMachine: 1000,
    segments: [{ dir: "+X", len: 500, ang1: 0, ang2: 0 }],
    activeSeg: 0,
    selectedTube: 0,
    focusMode: false,
    soloMode: false,
    xray: false,
    showXYZ: false,
    showBBox3D: false,
    activeTab: "route", // "route" | "dims" | "cut"
    dockCollapsed: false,
    cutView: "groups", // "groups" | "rows"
    angleLock: true,
    magnetOn: true,
    corridor: { x: 0, y: 0, z: 0, clearance: 20 },
    doneMap: {},
    revMap: {},
    splitMap: {} // tubeId -> { segIdx, lGap, jointType: "coupling" | "weld", view: "both" | "p1" | "p2" }
  };
}

export function applyMagneticSnap(val, magnetOn = true) {
  if (!magnetOn) return Math.round(val);
  for (let i = 0; i < ROUTE_NOTCHES.length; i++) {
    if (Math.abs(val - ROUTE_NOTCHES[i]) <= 4) return ROUTE_NOTCHES[i];
  }
  return Math.round(val);
}

export function segDirection(seg) {
  const base = DIR_VECS[seg.dir] || [1, 0, 0];
  let v = base.slice();
  if (Math.abs(seg.ang1 || 0) > 1e-4) {
    const ax1 = Math.abs(base[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0];
    v = rotAxis(v, ax1, rad(seg.ang1));
  }
  if (Math.abs(seg.ang2 || 0) > 1e-4) {
    const ref = Math.abs(v[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const ax2 = vNorm(vCross(v, ref));
    v = rotAxis(v, ax2, rad(seg.ang2));
  }
  return vNorm(v);
}

export function intersectLines3D(p1, d1, p2, d2) {
  const w0 = vSub(p1, p2);
  const a = vDot(d1, d1);
  const b = vDot(d1, d2);
  const c = vDot(d2, d2);
  const d = vDot(d1, w0);
  const e = vDot(d2, w0);
  const denom = a * c - b * b;
  if (Math.abs(denom) < 1e-7) return vScale(vAdd(p1, p2), 0.5);
  const sc = (b * e - c * d) / denom;
  const tc = (a * e - b * d) / denom;
  return vScale(vAdd(vAdd(p1, vScale(d1, sc)), vAdd(p2, vScale(d2, tc))), 0.5);
}

export function computeYBC(Q, clr, gap = 0, isWeld = false) {
  const n = Q.length;
  const segDirs = [];
  const segLens = [];
  for (let i = 0; i < n - 1; i++) {
    const dv = vSub(Q[i + 1], Q[i]);
    const l = vLen(dv);
    segLens.push(l);
    segDirs.push(l > 1e-6 ? vScale(dv, 1 / l) : [1, 0, 0]);
  }
  const bends = [];
  const reversalWarnings = [];
  let prevPlaneN = null;
  for (let k = 1; k < n - 1; k++) {
    const t1 = segDirs[k - 1];
    const t2 = segDirs[k];
    const C = deg(Math.acos(clamp(vDot(t1, t2), -1, 1)));
    if (C < 0.5) continue;

    let effC = C;
    let isReversal = false;
    if (C >= 175) {
      isReversal = true;
      effC = 174;
      reversalWarnings.push({
        k,
        segIdx: k,
        angleDeg: +C.toFixed(1),
        msg: `Розворот на ${C.toFixed(0)}° у вузлі #${k + 1}: неможливий згин впритул (обмежено для безпеки)`
      });
    }

    const rawSb = clr * Math.tan(rad(effC) * 0.5);
    const maxSafeSb = Math.max(0, Math.min(segLens[k - 1] || 0, segLens[k] || 0) * 0.45);
    const sb = isReversal ? Math.min(rawSb, maxSafeSb) : rawSb;
    const ba = clr * rad(effC);

    const cr = vCross(t1, t2);
    let planeN;
    if (vLen(cr) > 1e-6) {
      planeN = vNorm(cr);
    } else {
      const fallbackRef = Math.abs(t1[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      planeN = vNorm(vCross(t1, fallbackRef));
    }
    let B = 0;
    if (prevPlaneN) {
      const cosB = clamp(vDot(prevPlaneN, planeN), -1, 1);
      const sinB = vDot(t1, vCross(prevPlaneN, planeN));
      B = deg(Math.atan2(sinB, cosB));
    }
    prevPlaneN = planeN;
    bends.push({ k, idx: bends.length + 1, C, effC, isReversal, B, SB: sb, BA: ba, planeN });
  }

  const spools = [];
  let theoreticalLen = 0;
  let totalGain = 0;
  for (let i = 0; i < segLens.length; i++) theoreticalLen += segLens[i];

  const sbAt = new Array(n).fill(0);
  bends.forEach(b => {
    sbAt[b.k] = b.SB;
    totalGain += 2 * b.SB - b.BA;
  });

  const rawCutLen = theoreticalLen - totalGain;
  const cutLen = Number.isFinite(rawCutLen) ? Math.max(0, rawCutLen) : Math.max(0, theoreticalLen);
  for (let i = 0; i < segLens.length; i++) {
    const gSub = isWeld ? ((i > 0 && sbAt[i] > 0 ? gap : 0) + (i < n - 2 && sbAt[i + 1] > 0 ? gap : 0)) : 0;
    const sp = segLens[i] - sbAt[i] - sbAt[i + 1] - gSub;
    spools.push(Number.isFinite(sp) ? Math.max(0, sp) : 0);
  }

  let M = 0;
  bends.forEach(b => {
    b.Y = spools[b.k - 1];
    M += b.Y;
    b.M = M;
    M += b.BA;
  });

  return {
    Q,
    segDirs,
    segLens,
    bends,
    spools,
    theoreticalLen,
    cutLen,
    totalGain: Number.isFinite(totalGain) ? totalGain : 0,
    endStraight: spools[spools.length - 1] || 0,
    sbAt,
    reversalWarnings
  };
}

export function simulateFloorCheck(Q, clr, hMachine) {
  if (!hMachine || hMachine <= 0) return { status: "off", minClear: 9999, worstBend: -1, rotHints: {} };
  const ybc = computeYBC(Q, clr, 0, false);
  if (ybc.bends.length === 0) return { status: "ok", minClear: hMachine, worstBend: -1, rotHints: {} };

  let minClear = hMachine;
  let worstBend = -1;
  const rotHints = {};

  for (let bi = 0; bi < ybc.bends.length; bi++) {
    const b = ybc.bends[bi];
    const k = b.k;
    const xAxis = vNorm(ybc.segDirs[k - 1]);
    const yAxis = vNorm(b.planeN);
    const orig = Q[k];

    for (let j = 0; j <= k; j++) {
      const yWorld = hMachine + vDot(vSub(Q[j], orig), yAxis);
      if (yWorld < minClear) {
        minClear = yWorld;
        worstBend = b.idx;
      }
    }

    if (Math.abs(b.B) > 25 && bi > 0) {
      let minPos = hMachine;
      let minNeg = hMachine;
      const bRad = rad(b.B);
      const altRad = bRad > 0 ? bRad - 2 * Math.PI : bRad + 2 * Math.PI;
      for (let s = 1; s < 12; s++) {
        const f = s / 12;
        const yA = rotAxis(yAxis, xAxis, -bRad * (1 - f));
        const yB = rotAxis(yAxis, xAxis, -altRad * (1 - f));
        for (let j = 0; j <= k; j++) {
          const rel = vSub(Q[j], orig);
          minPos = Math.min(minPos, hMachine + vDot(rel, yA));
          minNeg = Math.min(minNeg, hMachine + vDot(rel, yB));
        }
      }
      if (minPos < 50 && minNeg > minPos + 40) rotHints[b.idx] = "↻ Крутити через ВЕРХ";
    }
  }

  const status = minClear < 0 ? "err" : minClear < 50 ? "warn" : "ok";
  return { status, minClear, worstBend, rotHints };
}

export function buildPipeArcs(Q, clr) {
  const n = Q.length;
  const arcs = new Array(n).fill(null);
  const sb = new Array(n).fill(0);
  const dirs = [];
  const lens = [];
  for (let i = 0; i < n - 1; i++) {
    const dv = vSub(Q[i + 1], Q[i]);
    const l = vLen(dv);
    lens.push(l);
    dirs.push(l > 1e-6 ? vScale(dv, 1 / l) : [1, 0, 0]);
  }
  for (let k = 1; k < n - 1; k++) {
    const ang = Math.acos(clamp(vDot(dirs[k - 1], dirs[k]), -1, 1));
    if (ang > 0.01) sb[k] = clr * Math.tan(ang * 0.5);
  }
  const effSB = sb.slice();
  for (let i = 0; i < n - 1; i++) {
    const s1 = effSB[i];
    const s2 = effSB[i + 1];
    if (s1 + s2 > lens[i] * 0.96 && s1 + s2 > 1e-6) {
      const sc = (lens[i] * 0.96) / (s1 + s2);
      effSB[i] *= sc;
      effSB[i + 1] *= sc;
    }
  }
  for (let k = 1; k < n - 1; k++) {
    if (effSB[k] < 0.2) continue;
    const t1 = dirs[k - 1];
    const t2 = dirs[k];
    const ang = Math.acos(clamp(vDot(t1, t2), -1, 1));
    const rEff = effSB[k] / Math.tan(ang * 0.5);
    const aStart = vSub(Q[k], vScale(t1, effSB[k]));
    const aEnd = vAdd(Q[k], vScale(t2, effSB[k]));
    const pN = vNorm(vCross(t1, t2));
    const in1 = vNorm(vCross(pN, t1));
    const center = vAdd(aStart, vScale(in1, rEff));
    const pts = [];
    for (let s = 0; s <= 14; s++) pts.push(vAdd(center, rotAxis(vScale(in1, -rEff), pN, (s / 14) * ang)));
    arcs[k] = { aStart, aEnd, pts, apex: pts[7], t1, t2, effSB: effSB[k] };
  }
  return { arcs, effSB, dirs, lens };
}

/* =========================================================================
   БЛОК §5.Б.2: ВАЛІДАЦІЯ ВИВОРОТУ ВНУТРІШНІХ ТРУБ ПАЧКИ + 3D-КОЛІЗІЇ ГІЛОК
   ========================================================================= */

export function validateBundleInversion(sol, state) {
  const segCount = sol.T.length;
  const sbBase = new Array(segCount + 1).fill(0);
  for (let k = 1; k < segCount; k++) {
    const ang = Math.acos(clamp(vDot(sol.T[k - 1], sol.T[k]), -1, 1));
    if (ang > 0.01) sbBase[k] = state.clr * Math.tan(ang * 0.5);
  }
  const minStraight = state.mode === "WELD" ? Math.max(4, state.gap * 2) : 6;
  const issues = [];

  for (let i = 0; i < segCount; i++) {
    const reqLen = sbBase[i] + sbBase[i + 1] + minStraight;
    let worstProj = Infinity;
    let worstTubeId = null;

    for (let ti = 0; ti < sol.tubes.length; ti++) {
      const t = sol.tubes[ti];
      const dv = vSub(t.Q[i + 1], t.Q[i]);
      // Проєкція вздовж напрямку сегмента: від'ємна = фізичний виворіт внутрішньої труби!
      const proj = vDot(dv, sol.T[i]);
      if (proj < worstProj) {
        worstProj = proj;
        worstTubeId = t.id;
      }
    }

    if (worstProj < reqLen - 0.5) {
      issues.push({
        segIdx: i,
        worstTubeId,
        worstProj: +worstProj.toFixed(1),
        reqLen: +reqLen.toFixed(1),
        inverted: worstProj <= 0,
        neededDelta: Math.ceil(reqLen - worstProj + 2)
      });
    }
  }

  return {
    ok: issues.length === 0,
    issues,
    badSegIndices: issues.map(x => x.segIdx)
  };
}

export function autoFixBundleInversion(state) {
  const next = {
    ...state,
    segments: state.segments.map(s => ({ ...s }))
  };
  let changed = false;
  for (let pass = 0; pass < 4; pass++) {
    const sol = solveRouteBundle(next);
    const inv = validateBundleInversion(sol, next);
    if (inv.ok) break;
    inv.issues.forEach(iss => {
      next.segments[iss.segIdx].len = clamp(
        Math.round(next.segments[iss.segIdx].len + iss.neededDelta),
        10,
        20000
      );
      changed = true;
    });
  }
  return { state: next, changed };
}

/**
 * Точна 3D-відстань між двома відрізками [p1,q1] та [p2,q2] + середина найближчих точок.
 */
export function segSegDist3D(p1, q1, p2, q2) {
  const d1 = vSub(q1, p1);
  const d2 = vSub(q2, p2);
  const r = vSub(p1, p2);
  const a = vDot(d1, d1);
  const e = vDot(d2, d2);
  const f = vDot(d2, r);
  const EPS = 1e-8;
  let s = 0;
  let t = 0;

  if (a <= EPS && e <= EPS) {
    return { dist: vDist(p1, p2), mid: vScale(vAdd(p1, p2), 0.5) };
  }
  if (a <= EPS) {
    t = clamp(f / e, 0, 1);
  } else {
    const c = vDot(d1, r);
    if (e <= EPS) {
      s = clamp(-c / a, 0, 1);
    } else {
      const b = vDot(d1, d2);
      const denom = a * e - b * b;
      s = denom !== 0 ? clamp((b * f - c * e) / denom, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = clamp(-c / a, 0, 1);
      } else if (t > 1) {
        t = 1;
        s = clamp((b - c) / a, 0, 1);
      }
    }
  }
  const c1 = vAdd(p1, vScale(d1, s));
  const c2 = vAdd(p2, vScale(d2, t));
  return { dist: vDist(c1, c2), mid: vScale(vAdd(c1, c2), 0.5) };
}

/**
 * Двофазна перевірка 3D-самоперетину несусідніх гілок пачки (AABB → точна дистанція dist < OD).
 */
export function detectBundleCollisions(sol, od) {
  const segCount = sol.T.length;
  if (segCount < 3) return [];

  const pad = od;
  // Фаза 1: AABB для кожного сегмента всієї пачки
  const segBoxes = [];
  for (let i = 0; i < segCount; i++) {
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;
    for (let ti = 0; ti < sol.tubes.length; ti++) {
      const p1 = sol.tubes[ti].Q[i];
      const p2 = sol.tubes[ti].Q[i + 1];
      if (p1[0] < minX) minX = p1[0]; if (p1[0] > maxX) maxX = p1[0];
      if (p1[1] < minY) minY = p1[1]; if (p1[1] > maxY) maxY = p1[1];
      if (p1[2] < minZ) minZ = p1[2]; if (p1[2] > maxZ) maxZ = p1[2];
      if (p2[0] < minX) minX = p2[0]; if (p2[0] > maxX) maxX = p2[0];
      if (p2[1] < minY) minY = p2[1]; if (p2[1] > maxY) maxY = p2[1];
      if (p2[2] < minZ) minZ = p2[2]; if (p2[2] > maxZ) maxZ = p2[2];
    }
    segBoxes.push({ minX: minX - pad, maxX: maxX + pad, minY: minY - pad, maxY: maxY + pad, minZ: minZ - pad, maxZ: maxZ + pad });
  }

  const hits = [];
  const sampleTubes = sol.tubes.length <= 24
    ? sol.tubes
    : // Для великих пачок (до 12×12) перевіряємо всі периметрові труби + опорну (гарантує швидкість < 5мс)
      sol.tubes.filter(t => t.c === 0 || t.c === sol.M - 1 || t.r === 0 || t.r === sol.N - 1 || t.isAnchor);

  for (let i = 0; i < segCount; i++) {
    for (let j = i + 2; j < segCount; j++) {
      const bi = segBoxes[i];
      const bj = segBoxes[j];
      if (bi.maxX < bj.minX || bj.maxX < bi.minX) continue;
      if (bi.maxY < bj.minY || bj.maxY < bi.minY) continue;
      if (bi.maxZ < bj.minZ || bj.maxZ < bi.minZ) continue;

      // Фаза 2: точна 3D-відстань між відрізками
      let worst = null;
      for (let a = 0; a < sampleTubes.length; a++) {
        const ta = sampleTubes[a];
        const a1 = ta.Q[i];
        const a2 = ta.Q[i + 1];
        for (let b = 0; b < sampleTubes.length; b++) {
          const tb = sampleTubes[b];
          const res = segSegDist3D(a1, a2, tb.Q[j], tb.Q[j + 1]);
          if (res.dist < od - 0.5 && (!worst || res.dist < worst.dist)) {
            worst = {
              segA: i,
              segB: j,
              tubeA: ta.id,
              tubeB: tb.id,
              dist: +res.dist.toFixed(1),
              midpoint: res.mid
            };
          }
        }
      }
      if (worst) hits.push(worst);
    }
  }
  return hits;
}

/* =========================================================================
   БЛОК §5.Б.1: ОЦІНКА КОРИДОРУ + ТАП-ПІДГІН ВИБРАНИХ ВІДРІЗКІВ
   ========================================================================= */

export function evaluateCorridor(sol, corridor = {}) {
  const lx = Number(corridor.x) || 0;
  const ly = Number(corridor.y) || 0;
  const lz = Number(corridor.z) || 0;
  const cl = Math.max(0, Number(corridor.clearance) || 0);
  const needX = sol.env.dx + 2 * cl;
  const needY = sol.env.dy + 2 * cl;
  const needZ = sol.env.dz + 2 * cl;
  const overX = lx > 0 ? Math.max(0, needX - lx) : 0;
  const overY = ly > 0 ? Math.max(0, needY - ly) : 0;
  const overZ = lz > 0 ? Math.max(0, needZ - lz) : 0;
  const active = lx > 0 || ly > 0 || lz > 0;
  const ok = overX <= 0.1 && overY <= 0.1 && overZ <= 0.1;
  return {
    active,
    ok,
    lx, ly, lz, clearance: cl,
    needX: +needX.toFixed(1),
    needY: +needY.toFixed(1),
    needZ: +needZ.toFixed(1),
    overX: +overX.toFixed(1),
    overY: +overY.toFixed(1),
    overZ: +overZ.toFixed(1)
  };
}

/**
 * Підганяє ТІЛЬКИ вибрані користувачем сегменти (selectedSegIndices), не змінюючи кути, R, OD і крок пачки.
 * Зупиняється на фізичному мінімумі (без вивороту жодної внутрішньої труби).
 */
export function fitRouteToCorridor(state, selectedSegIndices = []) {
  const chosen = Array.from(new Set(selectedSegIndices)).filter(
    i => i >= 0 && i < state.segments.length
  );
  const beforeSol = solveRouteBundle(state);
  const beforeCorr = evaluateCorridor(beforeSol, state.corridor);

  if (!chosen.length || !beforeCorr.active || beforeCorr.ok) {
    return {
      state,
      changed: false,
      hitMinLimit: false,
      beforeCorr,
      afterCorr: beforeCorr
    };
  }

  const next = {
    ...state,
    segments: state.segments.map(s => ({ ...s }))
  };

  let changed = false;
  let hitMinLimit = false;

  for (let iter = 0; iter < 60; iter++) {
    const sol = solveRouteBundle(next);
    const corr = evaluateCorridor(sol, next.corridor);
    if (corr.ok) break;

    let stepApplied = false;
    for (let ci = 0; ci < chosen.length; ci++) {
      const idx = chosen[ci];
      const dir = sol.T[idx];
      // Визначаємо найбільше перевищення по осі, на яку впливає сегмент idx
      const contrib =
        Math.abs(dir[0]) * corr.overX +
        Math.abs(dir[1]) * corr.overY +
        Math.abs(dir[2]) * corr.overZ;
      if (contrib < 0.2) continue;

      const delta = Math.max(1, Math.min(contrib * 0.65, next.segments[idx].len - 20));
      const candidateLen = Math.max(20, Math.round(next.segments[idx].len - delta));
      if (candidateLen >= next.segments[idx].len) {
        hitMinLimit = true;
        continue;
      }

      const prevLen = next.segments[idx].len;
      next.segments[idx].len = candidateLen;
      const testSol = solveRouteBundle(next);
      const testInv = validateBundleInversion(testSol, next);
      if (!testInv.ok) {
        // Відкат на фізичний мінімум
        next.segments[idx].len = prevLen;
        hitMinLimit = true;
      } else {
        changed = true;
        stepApplied = true;
      }
    }
    if (!stepApplied) break;
  }

  const afterSol = solveRouteBundle(next);
  const afterCorr = evaluateCorridor(afterSol, next.corridor);
  return {
    state: next,
    changed,
    hitMinLimit,
    beforeCorr,
    afterCorr
  };
}

/* =========================================================================
   БЛОК §5.Б.3: АВТОПОДІЛ ТРУБИ НА 2 ЧАСТИНИ ПРИ minY < 0 + МУФТА L_gap
   ========================================================================= */

export function buildSplitParts(Q, segIdx, clr, gap, isWeld, lGap = 16, hMachine = 1000) {
  const n = Q.length;
  if (segIdx < 0 || segIdx >= n - 1) return null;
  const pA = Q[segIdx];
  const pB = Q[segIdx + 1];
  const dv = vSub(pB, pA);
  const segLen = vLen(dv);
  const dir = segLen > 1e-6 ? vScale(dv, 1 / segLen) : [1, 0, 0];
  const mid = vScale(vAdd(pA, pB), 0.5);
  const halfGap = Math.max(0, lGap * 0.5);

  const cutEnd1 = vSub(mid, vScale(dir, halfGap));
  const cutStart2 = vAdd(mid, vScale(dir, halfGap));

  const Q1Raw = Q.slice(0, segIdx + 1).concat([cutEnd1]);
  const Q2Raw = [cutStart2].concat(Q.slice(segIdx + 1));

  const fc1Fwd = simulateFloorCheck(Q1Raw, clr, hMachine);
  const fc1Rev = simulateFloorCheck(Q1Raw.slice().reverse(), clr, hMachine);
  const rev1 = fc1Rev.minClear > fc1Fwd.minClear + 1;
  const Q1 = rev1 ? Q1Raw.slice().reverse() : Q1Raw;
  const fc1 = rev1 ? fc1Rev : fc1Fwd;

  const fc2Fwd = simulateFloorCheck(Q2Raw, clr, hMachine);
  const fc2Rev = simulateFloorCheck(Q2Raw.slice().reverse(), clr, hMachine);
  const rev2 = fc2Rev.minClear > fc2Fwd.minClear + 1;
  const Q2 = rev2 ? Q2Raw.slice().reverse() : Q2Raw;
  const fc2 = rev2 ? fc2Rev : fc2Fwd;

  const ybc1 = computeYBC(Q1, clr, gap, isWeld);
  const ybc2 = computeYBC(Q2, clr, gap, isWeld);

  const minClear = Math.min(fc1.minClear, fc2.minClear);
  return {
    segIdx,
    lGap,
    cutPoint: mid,
    cutDir: dir,
    segLen: +segLen.toFixed(1),
    ok: fc1.status !== "err" && fc2.status !== "err",
    minClear: +minClear.toFixed(1),
    part1: { Q: Q1, Qraw: Q1Raw, rev: rev1, fc: fc1, ybc: ybc1, cutLen: +ybc1.cutLen.toFixed(1) },
    part2: { Q: Q2, Qraw: Q2Raw, rev: rev2, fc: fc2, ybc: ybc2, cutLen: +ybc2.cutLen.toFixed(1) }
  };
}

export function findOptimalPipeSplit(Q, clr, hMachine, lGap = 16, gap = 0, isWeld = false) {
  const candidates = [];
  for (let i = 0; i < Q.length - 1; i++) {
    const segLen = vDist(Q[i], Q[i + 1]);
    if (segLen < lGap + 20) continue;
    const sp = buildSplitParts(Q, i, clr, gap, isWeld, lGap, hMachine);
    if (sp) candidates.push(sp);
  }
  const passing = candidates.filter(c => c.ok).sort((a, b) => b.minClear - a.minClear);
  if (passing.length > 0) {
    return {
      possible: true,
      needsTwoJoints: false,
      best: passing[0],
      candidates
    };
  }
  const fallback = candidates.slice().sort((a, b) => b.minClear - a.minClear)[0] || null;
  return {
    possible: false,
    needsTwoJoints: true,
    best: fallback,
    candidates
  };
}

/* =========================================================================
   ГОЛОВНИЙ СОЛВЕР ПАЧКИ
   ========================================================================= */

export function solveRouteBundle(state) {
  const segs = state.segments && state.segments.length ? state.segments : [{ dir: "+X", len: 500, ang1: 0, ang2: 0 }];
  const P = [[0, 0, 0]];
  const T = [];
  for (let i = 0; i < segs.length; i++) {
    const d = segDirection(segs[i]);
    T.push(d);
    P.push(vAdd(P[i], vScale(d, Math.max(10, Number(segs[i].len) || 100))));
  }

  const frames = [];
  const T0 = T[0];
  let N0 = [0, 1, 0];
  if (Math.abs(vDot(T0, N0)) > 0.96) N0 = [0, 0, -1];
  const B0 = vNorm(vCross(T0, N0));
  N0 = vNorm(vCross(B0, T0));
  frames.push({ T: T0, N: N0, B: B0 });

  for (let i = 1; i < T.length; i++) {
    const prev = frames[i - 1];
    const t1 = prev.T;
    const t2 = T[i];
    const cr = vCross(t1, t2);
    const cl = vLen(cr);
    if (cl < 1e-6) {
      frames.push({ T: t2, N: prev.N, B: prev.B });
    } else {
      const ax = vScale(cr, 1 / cl);
      const ang = Math.acos(clamp(vDot(t1, t2), -1, 1));
      const N = vNorm(rotAxis(prev.N, ax, ang));
      frames.push({ T: t2, N, B: vNorm(vCross(t2, N)) });
    }
  }

  const M = state.bundleEnabled ? clamp(state.bundleM || 1, 1, 12) : 1;
  const N = state.bundleEnabled ? clamp(state.bundleN || 1, 1, 12) : 1;
  const ancC = state.anchor === "TR" || state.anchor === "BR" ? M - 1 : 0;
  const ancR = state.anchor === "BL" || state.anchor === "BR" ? N - 1 : 0;

  const tubes = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < M; c++) {
      const u = (c - ancC) * state.stepX;
      const v = (ancR - r) * state.stepY;
      const Q = [vAdd(P[0], vAdd(vScale(frames[0].B, u), vScale(frames[0].N, v)))];
      for (let k = 1; k < P.length - 1; k++) {
        const p1 = vAdd(P[k], vAdd(vScale(frames[k - 1].B, u), vScale(frames[k - 1].N, v)));
        const p2 = vAdd(P[k], vAdd(vScale(frames[k].B, u), vScale(frames[k].N, v)));
        Q.push(intersectLines3D(p1, frames[k - 1].T, p2, frames[k].T));
      }
      const lf = frames[frames.length - 1];
      Q.push(vAdd(P[P.length - 1], vAdd(vScale(lf.B, u), vScale(lf.N, v))));

      const id = `C${c + 1}-R${r + 1}`;
      const isRev = Boolean(state.revMap && state.revMap[id]);
      const Qwork = isRev ? Q.slice().reverse() : Q;
      const ybc = computeYBC(Qwork, state.clr, state.gap, state.mode === "WELD");
      const fcFwd = simulateFloorCheck(Q, state.clr, state.hMachine);
      const fcRev = simulateFloorCheck(Q.slice().reverse(), state.clr, state.hMachine);
      const fcAct = isRev ? fcRev : fcFwd;

      let floorVerdict = "ok";
      let bothEndsHitFloor = false;
      if (state.hMachine > 0 && state.mode === "BEND" && ybc.bends.length > 0) {
        if (fcFwd.status === "err" && fcRev.status === "err") {
          floorVerdict = "err";
          bothEndsHitFloor = true;
        } else if (fcAct.status === "err") {
          floorVerdict = "rev";
        } else if (fcAct.status === "warn") {
          floorVerdict = "warn";
        }
      }

      const splitCfg = state.splitMap && state.splitMap[id];
      const splitData = splitCfg
        ? buildSplitParts(Q, splitCfg.segIdx, state.clr, state.gap, state.mode === "WELD", splitCfg.lGap, state.hMachine)
        : null;

      const sig =
        Math.round(ybc.cutLen * 2) +
        "|" +
        ybc.bends.map(b => `${Math.round(b.Y)}:${Math.round(b.C)}:${Math.round(b.B)}`).join(",");

      tubes.push({
        idx: tubes.length,
        c,
        r,
        id,
        isAnchor: c === ancC && r === ancR,
        Q,
        Qwork,
        isRev,
        ybc,
        fcFwd,
        fcRev,
        fcAct,
        floorVerdict,
        bothEndsHitFloor,
        splitCfg,
        splitData,
        sig,
        rowColor: ROW_COLORS[r % ROW_COLORS.length]
      });
    }
  }

  const gMap = new Map();
  const groups = [];
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  tubes.forEach(t => {
    let g = gMap.get(t.sig);
    if (!g) {
      const gi = groups.length;
      const name = gi < 26 ? letters[gi] : `G${gi + 1}`;
      g = { idx: gi, name, color: GROUP_COLORS[gi % GROUP_COLORS.length], tubes: [], cutLen: t.ybc.cutLen };
      gMap.set(t.sig, g);
      groups.push(g);
    }
    t.groupIdx = g.idx;
    t.groupName = g.name;
    t.groupColor = g.color;
    g.tubes.push(t);
  });

  let maxErrX = 0;
  let maxErrY = 0;
  const perpDist = (a, b, dir) => {
    const dv = vSub(b, a);
    const proj = vDot(dv, dir);
    return vLen(vSub(dv, vScale(dir, proj)));
  };
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < M; c++) {
      const t = tubes[r * M + c];
      for (let i = 0; i < segs.length; i++) {
        const p1 = t.Q[i];
        const dir = T[i];
        if (c + 1 < M) maxErrX = Math.max(maxErrX, Math.abs(perpDist(p1, tubes[r * M + c + 1].Q[i], dir) - state.stepX));
        if (r + 1 < N) maxErrY = Math.max(maxErrY, Math.abs(perpDist(p1, tubes[(r + 1) * M + c].Q[i], dir) - state.stepY));
      }
    }
  }

  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  tubes.forEach(t =>
    t.Q.forEach(p => {
      if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1];
      if (p[2] < minZ) minZ = p[2]; if (p[2] > maxZ) maxZ = p[2];
    })
  );

  const sol = {
    P,
    T,
    frames,
    tubes,
    groups,
    M,
    N,
    ancC,
    ancR,
    bounds: { minX, maxX, minY, maxY, minZ, maxZ },
    env: { dx: maxX - minX + state.od, dy: maxY - minY + state.od, dz: maxZ - minZ + state.od },
    stepAudit: { maxErrX, maxErrY }
  };

  sol.inversion = validateBundleInversion(sol, state);
  sol.collisions = detectBundleCollisions(sol, state.od);
  sol.corridorCheck = evaluateCorridor(sol, state.corridor);
  sol.reversalWarnings = (tubes[0] && tubes[0].ybc && tubes[0].ybc.reversalWarnings) || [];

  return sol;
}
