/**
 * Детерміновані солвери зварних 2D-обводів (0 залежностей від DOM і Three.js):
 *  1. solveWS0          — S-обвід впритул (S = 0, два відводи без котушки, ввід H)
 *  2. solveWS0Z90       — S = 0 + 90° у +Z (без котушки, ввід H)
 *  3. solveWSpoolAlpha  — S-обвід із котушкою (α, H)
 *  4. solveWSpoolAH     — S-обвід із котушкою (A, H)
 *  5. solveWTurn90Alpha — Поворот 90° із котушкою (α, H)
 *  6. solveWTurn90AH    — Поворот 90° із котушкою (A, H)
 */

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function calcArcs(R, D, rad) {
  return {
    arcOut: (R + D * 0.5) * rad,
    arcMid: R * rad,
    arcIn: Math.max(0, (R - D * 0.5) * rad)
  };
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
 * Мінімальна довжина A для S-обводу з котушкою при заданих R та H.
 */
export function computeSpoolMinA(R, H) {
  if (!(R > 0 && H > 0)) return NaN;
  if (H <= 2 * R) {
    return Math.sqrt(Math.max(0, 4 * R * H - H * H));
  }
  return 2 * R;
}

/**
 * 1. S-обвід впритул (S = 0, два однакові підрізні відводи без котушки).
 */
export function solveWS0({ od, r, wall = 0, H }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;
  const hVal = Number(H);
  const maxH = 2 * R;

  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (hVal > maxH + 1e-6) {
    return {
      valid: false,
      errCode: "H_EXCEEDS_2R",
      maxH,
      err: `H (${hVal.toFixed(2)}) > 2R (${maxH.toFixed(2)}). Для цієї висоти потрібна котушка!`
    };
  }

  const cosA = clamp(1 - hVal / maxH, -1, 1);
  const ar = Math.acos(cosA);
  const alpha = ar * R2D;
  const A = maxH * Math.sin(ar);
  const K = R * Math.tan(ar * 0.5);
  const arcs = calcArcs(R, D, ar);

  return {
    valid: true,
    D,
    R,
    wall: Number(wall) || 0,
    H: hVal,
    maxH,
    alpha,
    ar,
    A,
    K,
    ...arcs,
    err: ""
  };
}

/**
 * 2. S = 0 + 90° у +Z (нижній підрізний відвід α впритул до відводу 90° у +Z).
 * H = R*(1 - cos α) + R*sin α -> α = 45° + arcsin((H - R) / (R*√2))
 */
export function solveWS0Z90({ od, r, wall = 0, H }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;
  const hVal = Number(H);
  const maxH = 2 * R;

  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (hVal > maxH + 1e-6) {
    return {
      valid: false,
      errCode: "H_EXCEEDS_2R",
      maxH,
      err: `H (${hVal.toFixed(2)}) > 2R (${maxH.toFixed(2)}). Для цієї висоти потрібна котушка!`
    };
  }

  const M = Math.hypot(R, R);
  const ratio = clamp((hVal - R) / M, -1, 1);
  const ar = Math.atan2(R, R) + Math.asin(ratio);
  const alpha = clamp(ar * R2D, 0.05, 90);
  const A = R * Math.sin(ar) + R * Math.cos(ar);
  const K = R * Math.tan(ar * 0.5);
  const arcs = calcArcs(R, D, ar);

  return {
    valid: true,
    D,
    R,
    wall: Number(wall) || 0,
    H: hVal,
    maxH,
    alpha,
    ar,
    A,
    K,
    Z: R,
    ...arcs,
    err: ""
  };
}

/**
 * 3. S-обвід із котушкою через (α, H).
 */
export function solveWSpoolAlpha({ od, r, wall = 0, alpha, H }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;
  const aRaw = Number(alpha);
  const hVal = Number(H);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const K = R * Math.tan(ar * 0.5);
  const T = hVal / Math.sin(ar);
  const P = T - 2 * K;
  const A = hVal / Math.tan(ar) + 2 * K;
  const minH = 2 * R * (1 - Math.cos(ar));
  const arcs = calcArcs(R, D, ar);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")} мм). Збільш H (мін. ${minH.toFixed(2).replace(".", ",")}) або зменш α.`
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
    minH,
    K,
    T,
    P,
    A,
    ...arcs,
    err
  };
}

/**
 * 4. S-обвід із котушкою через (A, H).
 */
export function solveWSpoolAH({ od, r, wall = 0, A, H }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;
  const aVal = Number(A);
  const hVal = Number(H);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }

  const minA = computeSpoolMinA(R, hVal);
  const disc = aVal * aVal + hVal * hVal - 4 * R * hVal;
  if (disc < -1e-6) {
    return {
      valid: false,
      errCode: "A_TOO_SMALL",
      minA,
      err: `Замала довжина A (мін. ${minA.toFixed(2).replace(".", ",")}). Збільш A або використай S=0.`
    };
  }

  const root = Math.sqrt(Math.max(0, disc));
  const denom = aVal + root;
  if (denom <= 1e-9) {
    return { valid: false, errCode: "DEGENERATE", err: "Некоректні вхідні параметри A і H." };
  }

  const t = hVal / denom;
  if (t > 1 + 1e-6) {
    return {
      valid: false,
      errCode: "ALPHA_OVER_90",
      minA,
      err: `Кут α > 90°! Для H > 2R довжина A має бути ≥ 2R (${(2 * R).toFixed(2).replace(".", ",")}).`
    };
  }

  const tClamped = Math.min(t, 1.0);
  const ar = 2 * Math.atan(tClamped);
  const alpha = ar * R2D;
  const K = R * tClamped;
  const T = hVal / Math.sin(ar);
  const P = Math.max(0, T - 2 * K);
  const arcs = calcArcs(R, D, ar);

  return {
    valid: true,
    D,
    R,
    wall: Number(wall) || 0,
    A: aVal,
    H: hVal,
    minA,
    alpha,
    ar,
    K,
    T,
    P,
    ...arcs,
    err: ""
  };
}

/**
 * 5. Поворот 90° у площині з котушкою через (α, H): β = 90° − α.
 */
export function solveWTurn90Alpha({ od, r, wall = 0, alpha, H }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;
  const aRaw = Number(alpha);
  const hVal = Number(H);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const beta = 90 - clampedAlpha;
  const ar = clampedAlpha * D2R;
  const br = beta * D2R;

  const K1 = R * Math.tan(ar * 0.5);
  const K2 = R * Math.tan(br * 0.5);
  const T = (hVal - K2) / Math.sin(ar);
  const P = T - K1 - K2;
  const A = K1 + T * Math.cos(ar);

  const arcsA = calcArcs(R, D, ar);
  const arcsB = calcArcs(R, D, br);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")} мм). Мінімальна висота H = ${R.toFixed(2).replace(".", ",")}.`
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
    minH: R,
    K1,
    K2,
    T,
    P,
    A,
    arcA: [arcsA.arcOut, arcsA.arcMid, arcsA.arcIn],
    arcB: [arcsB.arcOut, arcsB.arcMid, arcsB.arcIn],
    err
  };
}

/**
 * 6. Поворот 90° у площині з котушкою через (A, H):
 *    aNet = A - R, hNet = H - R, α = atan2(hNet, aNet), β = 90° - α, P = hypot(aNet, hNet).
 */
export function solveWTurn90AH({ od, r, wall = 0, A, H }) {
  const p = validatePipe(od, r);
  if (!p.ok) return { valid: false, errCode: p.errCode, err: p.err };
  const { D, R } = p;
  const aVal = Number(A);
  const hVal = Number(H);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }

  const aNet = aVal - R;
  const hNet = hVal - R;
  if (aNet <= 1e-6 || hNet <= 1e-6) {
    return {
      valid: false,
      errCode: "DIM_BELOW_R",
      minDim: R,
      err: `Габарити A і H мають бути більшими за радіус R (${R.toFixed(2).replace(".", ",")}).`
    };
  }

  const ar = Math.atan2(hNet, aNet);
  const br = Math.PI * 0.5 - ar;
  const alpha = ar * R2D;
  const beta = br * R2D;

  const P = Math.hypot(aNet, hNet);
  const K1 = R * Math.tan(ar * 0.5);
  const K2 = R * Math.tan(br * 0.5);
  const T = P + K1 + K2;

  const arcsA = calcArcs(R, D, ar);
  const arcsB = calcArcs(R, D, br);

  return {
    valid: true,
    D,
    R,
    wall: Number(wall) || 0,
    A: aVal,
    H: hVal,
    minDim: R,
    alpha,
    beta,
    ar,
    br,
    K1,
    K2,
    T,
    P,
    arcA: [arcsA.arcOut, arcsA.arcMid, arcsA.arcIn],
    arcB: [arcsB.arcOut, arcsB.arcMid, arcsB.arcIn],
    err: ""
  };
}
