/**
 * Детерміновані солвери просторових 3D Rolling обводів (0 залежностей від DOM і Three.js):
 *  1. solveWRollParAlpha  — Зварний 3D Rolling: Паралельно (α, H, B, труба)
 *  2. solveWRollParAH     — Зварний 3D Rolling: Паралельно (A, H, B, труба — A по краях відводів)
 *  3. solveWRollUpAlpha   — Зварний 3D Rolling: 90° вгору (+Y) (α, H, B, труба — K2 із H)
 *  4. solveWRollUpAH      — Зварний 3D Rolling: 90° вгору (+Y) (A, H, B, труба — парна ітерація K1, K2)
 *  5. solveWRollSideAlpha — Зварний 3D Rolling: 90° вбік (-Z) (α, H, B, труба — K2 із B, β + γ ≠ 90°)
 *  6. solveWRollSideAH    — Зварний 3D Rolling: 90° вбік (-Z) (A, H, B, труба — парна ітерація K1, K2)
 *  7. solveBRollParAlpha  — Гнутий 3D Rolling: Паралельно (α, H, B, опц. R)
 */

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function calcArcs(R, D, rad) {
  return [
    (R + D * 0.5) * rad,
    R * rad,
    Math.max(0, (R - D * 0.5) * rad)
  ];
}

function validatePipe(od, r) {
  const D = Number(od);
  const R = Number(r);
  if (!Number.isFinite(D) || D <= 0) {
    return { ok: false, errCode: "INVALID_OD", err: "Некоректний зовнішній діаметр D." };
  }
  if (!Number.isFinite(R) || R <= 0) {
    return { ok: false, errCode: "INVALID_R", err: "Некоректний радіус відводу R." };
  }
  if (R <= D * 0.5) {
    return {
      ok: false,
      errCode: "R_TOO_SMALL",
      err: `Радіус R (${R.toFixed(1)}) ≤ D/2 (${(D * 0.5).toFixed(1)}). Збільш радіус!`
    };
  }
  return { ok: true, D, R };
}

/**
 * Мінімальна довжина A (face-to-face) для паралельного зварного 3D Rolling при заданих R та L = hypot(H, B).
 */
export function computeRollParMinA(R, L) {
  if (!(R > 0 && L > 0)) return NaN;
  if (L >= 2 * R) return 2 * R;
  return Math.sqrt(Math.max(0, L * (4 * R - L)));
}

/**
 * 1. Зварний 3D Rolling — Паралельно через (α, H, B, труба).
 *    L = √(H² + B²), T = L / sin(α), K = R·tan(α/2), P = T − 2K,
 *    A = T·cos(α) + 2K (по краях відводів face-to-face),
 *    θ = atan2(B, H), γ = arcsin(H / T).
 */
export function solveWRollParAlpha({ od, r, wall = 0, alpha, H, B }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;

  const aRaw = Number(alpha);
  const hVal = Number(H);
  const bVal = Number(B);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal < 0 || !Number.isFinite(bVal) || bVal < 0 || Math.hypot(hVal, bVal) <= 0) {
    return { valid: false, errCode: "INVALID_HB", err: "Введіть коректні зміщення H і B (√(H²+B²) > 0)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const L = Math.hypot(hVal, bVal);
  const T = L / Math.sin(ar);
  const K = R * Math.tan(ar * 0.5);
  const P = T - 2 * K;
  const A = T * Math.cos(ar) + 2 * K;
  const theta = Math.atan2(bVal, hVal) * R2D;
  const gamma = Math.asin(clamp(hVal / T, -1, 1)) * R2D;
  const [arcOut, arcMid, arcIn] = calcArcs(R, D, ar);

  const minL = 2 * R * (1 - Math.cos(ar));
  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Збільш H/B (мін. √(H²+B²) = ${minL.toFixed(2).replace(".", ",")}) або зменш α.`
    : "";

  return {
    valid: true,
    overlap,
    D,
    R,
    wall: Number(wall) || 0,
    alpha: clampedAlpha,
    ar,
    H: hVal,
    B: bVal,
    L,
    minL,
    T,
    K,
    P,
    A,
    theta,
    gamma,
    arcOut,
    arcMid,
    arcIn,
    arcA: [arcOut, arcMid, arcIn],
    err
  };
}

/**
 * 2. Зварний 3D Rolling — Паралельно через (A, H, B, труба) за формулою по краях відводів:
 *    L = √(H² + B²), P = √(A² + L² − 4RL), t = L / (A + P), α = 2·atan(t), K = R·t, T = P + 2K.
 */
export function solveWRollParAH({ od, r, wall = 0, A, H, B }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;

  const aVal = Number(A);
  const hVal = Number(H);
  const bVal = Number(B);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal < 0 || !Number.isFinite(bVal) || bVal < 0 || Math.hypot(hVal, bVal) <= 0) {
    return { valid: false, errCode: "INVALID_HB", err: "Введіть коректні зміщення H і B (√(H²+B²) > 0)." };
  }

  const L = Math.hypot(hVal, bVal);
  const minA = computeRollParMinA(R, L);
  const disc = aVal * aVal + L * L - 4 * R * L;
  if (disc < -1e-6) {
    return {
      valid: false,
      errCode: "A_TOO_SMALL",
      minA,
      err: `Замала довжина A (мін. ${minA.toFixed(2).replace(".", ",")}). Збільш A або зменш H/B.`
    };
  }

  const P = Math.sqrt(Math.max(0, disc));
  const denom = aVal + P;
  if (denom <= 1e-9) {
    return { valid: false, errCode: "DEGENERATE", err: "Некоректні вхідні параметри A, H, B." };
  }

  const t = L / denom;
  if (t > 1 + 1e-6) {
    return {
      valid: false,
      errCode: "ALPHA_OVER_90",
      minA,
      err: `Кут α > 90°! Для L > 2R довжина A має бути ≥ 2R (${(2 * R).toFixed(2).replace(".", ",")}).`
    };
  }

  const tClamped = Math.min(t, 1.0);
  const ar = 2 * Math.atan(tClamped);
  const alpha = ar * R2D;
  const K = R * tClamped;
  const T = P + 2 * K;
  const theta = Math.atan2(bVal, hVal) * R2D;
  const gamma = Math.asin(clamp(hVal / T, -1, 1)) * R2D;
  const [arcOut, arcMid, arcIn] = calcArcs(R, D, ar);

  return {
    valid: true,
    overlap: false,
    D,
    R,
    wall: Number(wall) || 0,
    A: aVal,
    H: hVal,
    B: bVal,
    L,
    minA,
    alpha,
    ar,
    T,
    K,
    P,
    theta,
    gamma,
    arcOut,
    arcMid,
    arcIn,
    arcA: [arcOut, arcMid, arcIn],
    err: ""
  };
}

/**
 * 3. Зварний 3D Rolling — 90° вгору (+Y) через (α, H, B, труба).
 *    Верхній синій відвід виходить вертикально вгору (+Y), тому K2 віднімається з H (h = H − K2),
 *    γ = 90° − β, θ = atan2(B, h).
 */
export function solveWRollUpAlpha({ od, r, wall = 0, alpha, H, B }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;

  const aRaw = Number(alpha);
  const hVal = Number(H);
  const bVal = Number(B);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (!Number.isFinite(bVal) || bVal < 0) {
    return { valid: false, errCode: "INVALID_B", err: "Введіть коректне зміщення B (≥ 0)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const K1 = R * Math.tan(ar * 0.5);

  let K2 = 0;
  let h = hVal;
  let T = 0;
  let br = 0;
  let failedH = false;

  for (let i = 0; i < 70; i++) {
    h = hVal - K2;
    if (h <= 1e-6) {
      failedH = true;
      break;
    }
    T = Math.hypot(h, bVal) / sinA;
    br = Math.acos(clamp(h / T, -1, 1));
    const nextK2 = R * Math.tan(br * 0.5);
    if (Math.abs(nextK2 - K2) < 1e-10) {
      K2 = nextK2;
      break;
    }
    K2 = nextK2;
  }

  if (failedH || !Number.isFinite(T) || h <= 1e-6) {
    return {
      valid: false,
      errCode: "H_BELOW_K2",
      err: `Висота H (${hVal.toFixed(2).replace(".", ",")}) менша за виліт верхнього відводу K2. Збільш H!`
    };
  }

  h = hVal - K2;
  T = Math.hypot(h, bVal) / sinA;
  br = Math.acos(clamp(h / T, -1, 1));

  const beta = br * R2D;
  const gamma = 90 - beta;
  const theta = Math.atan2(bVal, h) * R2D;
  const P = T - K1 - K2;
  const A = K1 + T * cosA;

  const arcA = calcArcs(R, D, ar);
  const arcB = calcArcs(R, D, br);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Збільш H/B або зменш кут α.`
    : "";

  return {
    valid: true,
    overlap,
    D,
    R,
    wall: Number(wall) || 0,
    alpha: clampedAlpha,
    beta,
    ar,
    br,
    H: hVal,
    B: bVal,
    h,
    T,
    K1,
    K2,
    P,
    A,
    theta,
    gamma,
    arcA,
    arcB,
    err
  };
}

/**
 * 4. Зварний 3D Rolling — 90° вгору (+Y) через (A, H, B, труба).
 *    Парна ітерація по K1 (із A) та K2 (із H):
 *    a = A − K1, h = H − K2, T = √(a² + h² + B²),
 *    K1 = R·√((T − a)/(T + a)), K2 = R·√((T − h)/(T + h)).
 */
export function solveWRollUpAH({ od, r, wall = 0, A, H, B }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;

  const aVal = Number(A);
  const hVal = Number(H);
  const bVal = Number(B);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (!Number.isFinite(bVal) || bVal < 0) {
    return { valid: false, errCode: "INVALID_B", err: "Введіть коректне зміщення B (≥ 0)." };
  }

  let K1 = 0;
  let K2 = 0;
  let a = aVal;
  let h = hVal;
  let T = 0;
  let failed = false;

  for (let i = 0; i < 80; i++) {
    a = aVal - K1;
    h = hVal - K2;
    if (a <= 1e-6 || h <= 1e-6) {
      failed = true;
      break;
    }
    T = Math.sqrt(a * a + h * h + bVal * bVal);
    if (T <= 1e-6) {
      failed = true;
      break;
    }
    const nextK1 = R * Math.sqrt(Math.max(0, (T - a) / (T + a)));
    const nextK2 = R * Math.sqrt(Math.max(0, (T - h) / (T + h)));
    if (Math.abs(nextK1 - K1) < 1e-10 && Math.abs(nextK2 - K2) < 1e-10) {
      K1 = nextK1;
      K2 = nextK2;
      break;
    }
    K1 = nextK1;
    K2 = nextK2;
  }

  if (failed || !Number.isFinite(T) || a <= 1e-6 || h <= 1e-6) {
    return {
      valid: false,
      errCode: "DIM_TOO_SMALL",
      err: `Замалі габарити A або H відносно радіуса R (${R.toFixed(2).replace(".", ",")}). Збільш A або H!`
    };
  }

  a = aVal - K1;
  h = hVal - K2;
  T = Math.sqrt(a * a + h * h + bVal * bVal);
  const ar = 2 * Math.atan(K1 / R);
  const br = 2 * Math.atan(K2 / R);
  const alpha = ar * R2D;
  const beta = br * R2D;
  const gamma = 90 - beta;
  const theta = Math.atan2(bVal, h) * R2D;
  const P = T - K1 - K2;

  const arcA = calcArcs(R, D, ar);
  const arcB = calcArcs(R, D, br);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Збільш A, H або B.`
    : "";

  return {
    valid: true,
    overlap,
    D,
    R,
    wall: Number(wall) || 0,
    A: aVal,
    H: hVal,
    B: bVal,
    a,
    h,
    alpha,
    beta,
    ar,
    br,
    T,
    K1,
    K2,
    P,
    theta,
    gamma,
    arcA,
    arcB,
    err
  };
}

/**
 * 5. Зварний 3D Rolling — 90° вбік (-Z) через (α, H, B, труба).
 *    Верхній синій відвід виходить горизонтально вглиб (-Z вздовж B),
 *    тому K2 віднімається з B (b = B − K2, H чиста, β + γ ≠ 90°!).
 *    Контроль #19: DN200 (OD=219.10, R=305), α=55°, H=756, B=951 ->
 *    K1=158.77, K2=153.84, T=1341.19, P=1028.57, A=928.05, β=53.5°, θ=46.5°, γ=34.3°.
 */
export function solveWRollSideAlpha({ od, r, wall = 0, alpha, H, B }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;

  const aRaw = Number(alpha);
  const hVal = Number(H);
  const bVal = Number(B);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal < 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (≥ 0)." };
  }
  if (!Number.isFinite(bVal) || bVal <= 0) {
    return { valid: false, errCode: "INVALID_B", err: "Введіть коректне зміщення B (> 0)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const K1 = R * Math.tan(ar * 0.5);

  let K2 = 0;
  let b = bVal;
  let T = 0;
  let br = 0;
  let failedB = false;

  for (let i = 0; i < 70; i++) {
    b = bVal - K2;
    if (b <= 1e-6) {
      failedB = true;
      break;
    }
    T = Math.hypot(b, hVal) / sinA;
    br = Math.acos(clamp(b / T, -1, 1));
    const nextK2 = R * Math.tan(br * 0.5);
    if (Math.abs(nextK2 - K2) < 1e-10) {
      K2 = nextK2;
      break;
    }
    K2 = nextK2;
  }

  if (failedB || !Number.isFinite(T) || b <= 1e-6) {
    return {
      valid: false,
      errCode: "B_BELOW_K2",
      err: `Зміщення B (${bVal.toFixed(2).replace(".", ",")}) менше за виліт бокового відводу K2. Збільш B!`
    };
  }

  b = bVal - K2;
  T = Math.hypot(b, hVal) / sinA;
  br = Math.acos(clamp(b / T, -1, 1));

  const beta = br * R2D;
  const theta = Math.atan2(b, hVal) * R2D;
  const gamma = Math.asin(clamp(hVal / T, -1, 1)) * R2D;
  const P = T - K1 - K2;
  const A = K1 + T * cosA;

  const arcA = calcArcs(R, D, ar);
  const arcB = calcArcs(R, D, br);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Збільш H/B або зменш кут α.`
    : "";

  return {
    valid: true,
    overlap,
    D,
    R,
    wall: Number(wall) || 0,
    alpha: clampedAlpha,
    beta,
    ar,
    br,
    H: hVal,
    B: bVal,
    b,
    T,
    K1,
    K2,
    P,
    A,
    theta,
    gamma,
    arcA,
    arcB,
    err
  };
}

/**
 * 6. Зварний 3D Rolling — 90° вбік (-Z) через (A, H, B, труба).
 *    Парна ітерація по K1 (із A) та K2 (із B), H чиста, β + γ ≠ 90°!
 *    Контроль #20: DN100 (OD=114.30, R=152), A=954, H=753, B=654 ->
 *    α=46.5°, β=64.4°, K1=65.35, K2=95.70, T=1291.67, P=1130.62, θ=36.6°, γ=35.7°.
 */
export function solveWRollSideAH({ od, r, wall = 0, A, H, B }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;

  const aVal = Number(A);
  const hVal = Number(H);
  const bVal = Number(B);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal < 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (≥ 0)." };
  }
  if (!Number.isFinite(bVal) || bVal <= 0) {
    return { valid: false, errCode: "INVALID_B", err: "Введіть коректне зміщення B (> 0)." };
  }

  let K1 = 0;
  let K2 = 0;
  let a = aVal;
  let b = bVal;
  let T = 0;
  let failed = false;

  for (let i = 0; i < 80; i++) {
    a = aVal - K1;
    b = bVal - K2;
    if (a <= 1e-6 || b <= 1e-6) {
      failed = true;
      break;
    }
    T = Math.sqrt(a * a + hVal * hVal + b * b);
    if (T <= 1e-6) {
      failed = true;
      break;
    }
    const nextK1 = R * Math.sqrt(Math.max(0, (T - a) / (T + a)));
    const nextK2 = R * Math.sqrt(Math.max(0, (T - b) / (T + b)));
    if (Math.abs(nextK1 - K1) < 1e-10 && Math.abs(nextK2 - K2) < 1e-10) {
      K1 = nextK1;
      K2 = nextK2;
      break;
    }
    K1 = nextK1;
    K2 = nextK2;
  }

  if (failed || !Number.isFinite(T) || a <= 1e-6 || b <= 1e-6) {
    return {
      valid: false,
      errCode: "DIM_TOO_SMALL",
      err: `Замалі габарити A або B відносно радіуса R (${R.toFixed(2).replace(".", ",")}). Збільш A або B!`
    };
  }

  a = aVal - K1;
  b = bVal - K2;
  T = Math.sqrt(a * a + hVal * hVal + b * b);
  const ar = 2 * Math.atan(K1 / R);
  const br = 2 * Math.atan(K2 / R);
  const alpha = ar * R2D;
  const beta = br * R2D;
  const theta = Math.atan2(b, hVal) * R2D;
  const gamma = Math.asin(clamp(hVal / T, -1, 1)) * R2D;
  const P = T - K1 - K2;

  const arcA = calcArcs(R, D, ar);
  const arcB = calcArcs(R, D, br);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Збільш A, H або B.`
    : "";

  return {
    valid: true,
    overlap,
    D,
    R,
    wall: Number(wall) || 0,
    A: aVal,
    H: hVal,
    B: bVal,
    a,
    b,
    alpha,
    beta,
    ar,
    br,
    T,
    K1,
    K2,
    P,
    theta,
    gamma,
    arcA,
    arcB,
    err
  };
}

/**
 * 7. Гнутий 3D Rolling — Паралельно через (α, H, B, опц. R).
 *    Без R (між вершинами згинів V1..V2): L = √(H²+B²), T = L / sin(α), A = T·cos(α), θ = atan2(B, H), γ = arcsin(H / T).
 *    З опційним R: K = R·tan(α/2), P = T − 2K, Larc = R·α, Ldev = P + 2·Larc, gain = 2·(2K − Larc).
 */
export function solveBRollParAlpha({ alpha, H, B, R }) {
  const aRaw = Number(alpha);
  const hVal = Number(H);
  const bVal = Number(B);

  const hasR = R !== "" && R !== null && R !== undefined && Number.isFinite(Number(R)) && Number(R) > 0;
  const invalidR = R !== "" && R !== null && R !== undefined && Number.isFinite(Number(R)) && Number(R) <= 0;

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal < 0 || !Number.isFinite(bVal) || bVal < 0 || Math.hypot(hVal, bVal) <= 0) {
    return { valid: false, errCode: "INVALID_HB", err: "Введіть коректні зміщення H і B (√(H²+B²) > 0)." };
  }
  if (invalidR) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const L = Math.hypot(hVal, bVal);
  const T = L / Math.sin(ar);
  const A = T * Math.cos(ar);
  const theta = Math.atan2(bVal, hVal) * R2D;
  const gamma = Math.asin(clamp(hVal / T, -1, 1)) * R2D;
  const maxR = L / (2 * (1 - Math.cos(ar)));

  let rVal = NaN;
  let K = NaN;
  let P = NaN;
  let Larc = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (hasR) {
    rVal = Number(R);
    K = rVal * Math.tan(ar * 0.5);
    P = T - 2 * K;
    Larc = rVal * ar;
    Ldev = P + 2 * Larc;
    gain = 2 * (2 * K - Larc);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих даних — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR,
    overlap,
    alpha: clampedAlpha,
    ar,
    H: hVal,
    B: bVal,
    R: rVal,
    maxR,
    L,
    T,
    A,
    theta,
    gamma,
    K,
    P,
    Larc,
    Ldev,
    gain,
    err
  };
}
