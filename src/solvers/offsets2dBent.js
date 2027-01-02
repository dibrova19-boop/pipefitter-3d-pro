/**
 * Детерміновані солвери гнутих 2D-обводів (0 залежностей від DOM і Three.js):
 *  1. solveBSpoolAlpha  — Гнутий S-обвід (α, H, опц. R)
 *  2. solveBSpoolAH     — Гнутий S-обвід (A, H, опц. R)
 *  3. solveBZ90Alpha    — Гнутий обвід + 90° у +Z (α, H, опц. R)
 *  4. solveBZ90AH       — Гнутий обвід + 90° у +Z (A, H, опц. R)
 *  5. solveBTurn90Alpha — Гнутий поворот 90°: α + β = 90° (α, H, опц. R)
 *  6. solveBTurn90AH    — Гнутий поворот 90°: α + β = 90° (A, H, опц. R)
 */

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function parseOptionalR(R) {
  if (R === "" || R === null || R === undefined) return { hasR: false, rVal: NaN, invalid: false };
  const n = Number(R);
  if (!Number.isFinite(n)) return { hasR: false, rVal: NaN, invalid: false };
  if (n <= 0) return { hasR: false, rVal: n, invalid: true };
  return { hasR: true, rVal: n, invalid: false };
}

/**
 * Максимально допустимий радіус гнуття CLR без перетину згинів (P >= 0).
 */
export function computeBentMaxR(mode, alphaRad, T, H) {
  if (!Number.isFinite(alphaRad) || alphaRad <= 0 || alphaRad >= Math.PI * 0.5) return NaN;
  if (mode === "spool") {
    if (Number.isFinite(H) && H > 0) {
      return H / (2 * (1 - Math.cos(alphaRad)));
    }
    return Number.isFinite(T) && T > 0 ? T / (2 * Math.tan(alphaRad * 0.5)) : NaN;
  }
  if (mode === "z90") {
    return Number.isFinite(T) && T > 0 ? T / (1 + Math.tan(alphaRad * 0.5)) : NaN;
  }
  if (mode === "turn90") {
    const betaRad = Math.PI * 0.5 - alphaRad;
    return Number.isFinite(T) && T > 0
      ? T / (Math.tan(alphaRad * 0.5) + Math.tan(betaRad * 0.5))
      : NaN;
  }
  return NaN;
}

/**
 * 1. Гнутий S-обвід через (α, H, опц. R).
 *    Без R: T = H / sin(α), A = H / tan(α) (між вершинами згинів V1..V2).
 *    З R:   K = R·tan(α/2), P = T − 2K, Larc = R·α, Ldev = P + 2·Larc, gain = 2·(2K − Larc).
 */
export function solveBSpoolAlpha({ alpha, H, R }) {
  const aRaw = Number(alpha);
  const hVal = Number(H);
  const optR = parseOptionalR(R);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (optR.invalid) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const T = hVal / Math.sin(ar);
  const A = hVal / Math.tan(ar);
  const maxR = computeBentMaxR("spool", ar, T, hVal);

  let K = NaN;
  let P = NaN;
  let Larc = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (optR.hasR) {
    const rVal = optR.rVal;
    K = rVal * Math.tan(ar * 0.5);
    P = T - 2 * K;
    Larc = rVal * ar;
    Ldev = P + 2 * Larc;
    gain = 2 * (2 * K - Larc);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих α і H — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR: optR.hasR,
    overlap,
    alpha: clampedAlpha,
    ar,
    H: hVal,
    R: optR.rVal,
    maxR,
    T,
    A,
    K,
    P,
    Larc,
    Ldev,
    gain,
    err
  };
}

/**
 * 2. Гнутий S-обвід через (A, H, опц. R), де A — відстань між вершинами згинів V1..V2.
 */
export function solveBSpoolAH({ A, H, R }) {
  const aVal = Number(A);
  const hVal = Number(H);
  const optR = parseOptionalR(R);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (optR.invalid) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const T = Math.hypot(aVal, hVal);
  const ar = Math.atan2(hVal, aVal);
  const alpha = ar * R2D;
  const maxR = computeBentMaxR("spool", ar, T, hVal);

  let K = NaN;
  let P = NaN;
  let Larc = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (optR.hasR) {
    const rVal = optR.rVal;
    K = rVal * Math.tan(ar * 0.5);
    P = T - 2 * K;
    Larc = rVal * ar;
    Ldev = P + 2 * Larc;
    gain = 2 * (2 * K - Larc);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих A і H — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR: optR.hasR,
    overlap,
    A: aVal,
    H: hVal,
    R: optR.rVal,
    maxR,
    alpha,
    ar,
    T,
    K,
    P,
    Larc,
    Ldev,
    gain,
    err
  };
}

/**
 * 3. Гнутий обвід + 90° у +Z через (α, H, опц. R).
 *    З R: K1 = R·tan(α/2), K2 = R, P = T − K1 − R, Larc1 = R·α, Larc2 = R·π/2,
 *         Ldev = P + Larc1 + Larc2, gain = (2·K1 − Larc1) + (2·R − Larc2).
 */
export function solveBZ90Alpha({ alpha, H, R }) {
  const aRaw = Number(alpha);
  const hVal = Number(H);
  const optR = parseOptionalR(R);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (optR.invalid) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const ar = clampedAlpha * D2R;
  const T = hVal / Math.sin(ar);
  const A = hVal / Math.tan(ar);
  const maxR = computeBentMaxR("z90", ar, T, hVal);

  let K1 = NaN;
  let K2 = NaN;
  let P = NaN;
  let Larc1 = NaN;
  let Larc2 = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (optR.hasR) {
    const rVal = optR.rVal;
    K1 = rVal * Math.tan(ar * 0.5);
    K2 = rVal;
    P = T - K1 - K2;
    Larc1 = rVal * ar;
    Larc2 = rVal * Math.PI * 0.5;
    Ldev = P + Larc1 + Larc2;
    gain = (2 * K1 - Larc1) + (2 * rVal - Larc2);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих α і H — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR: optR.hasR,
    overlap,
    alpha: clampedAlpha,
    ar,
    H: hVal,
    R: optR.rVal,
    maxR,
    T,
    A,
    K1,
    K2,
    P,
    Larc1,
    Larc2,
    Ldev,
    gain,
    err
  };
}

/**
 * 4. Гнутий обвід + 90° у +Z через (A, H, опц. R).
 */
export function solveBZ90AH({ A, H, R }) {
  const aVal = Number(A);
  const hVal = Number(H);
  const optR = parseOptionalR(R);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (optR.invalid) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const T = Math.hypot(aVal, hVal);
  const ar = Math.atan2(hVal, aVal);
  const alpha = ar * R2D;
  const maxR = computeBentMaxR("z90", ar, T, hVal);

  let K1 = NaN;
  let K2 = NaN;
  let P = NaN;
  let Larc1 = NaN;
  let Larc2 = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (optR.hasR) {
    const rVal = optR.rVal;
    K1 = rVal * Math.tan(ar * 0.5);
    K2 = rVal;
    P = T - K1 - K2;
    Larc1 = rVal * ar;
    Larc2 = rVal * Math.PI * 0.5;
    Ldev = P + Larc1 + Larc2;
    gain = (2 * K1 - Larc1) + (2 * rVal - Larc2);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих A і H — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR: optR.hasR,
    overlap,
    A: aVal,
    H: hVal,
    R: optR.rVal,
    maxR,
    alpha,
    ar,
    T,
    K1,
    K2,
    P,
    Larc1,
    Larc2,
    Ldev,
    gain,
    err
  };
}

/**
 * 5. Гнутий поворот 90° у площині (α + β = 90°) через (α, H, опц. R).
 */
export function solveBTurn90Alpha({ alpha, H, R }) {
  const aRaw = Number(alpha);
  const hVal = Number(H);
  const optR = parseOptionalR(R);

  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 0,5 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (optR.invalid) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const clampedAlpha = clamp(aRaw, 0.5, 89.5);
  const beta = 90 - clampedAlpha;
  const ar = clampedAlpha * D2R;
  const br = beta * D2R;

  const T = hVal / Math.sin(ar);
  const A = hVal / Math.tan(ar);
  const maxR = computeBentMaxR("turn90", ar, T, hVal);

  let K1 = NaN;
  let K2 = NaN;
  let P = NaN;
  let Larc1 = NaN;
  let Larc2 = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (optR.hasR) {
    const rVal = optR.rVal;
    K1 = rVal * Math.tan(ar * 0.5);
    K2 = rVal * Math.tan(br * 0.5);
    P = T - K1 - K2;
    Larc1 = rVal * ar;
    Larc2 = rVal * br;
    Ldev = P + Larc1 + Larc2;
    gain = 2 * (K1 + K2) - (Larc1 + Larc2);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих α і H — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR: optR.hasR,
    overlap,
    alpha: clampedAlpha,
    beta,
    ar,
    br,
    H: hVal,
    R: optR.rVal,
    maxR,
    T,
    A,
    K1,
    K2,
    P,
    Larc1,
    Larc2,
    Ldev,
    gain,
    err
  };
}

/**
 * 6. Гнутий поворот 90° у площині (α + β = 90°) через (A, H, опц. R).
 */
export function solveBTurn90AH({ A, H, R }) {
  const aVal = Number(A);
  const hVal = Number(H);
  const optR = parseOptionalR(R);

  if (!Number.isFinite(aVal) || aVal <= 0) {
    return { valid: false, errCode: "INVALID_A", err: "Введіть коректну довжину A (> 0)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0)." };
  }
  if (optR.invalid) {
    return { valid: false, errCode: "INVALID_R", err: "Радіус гнуття R має бути > 0 (або залиште поле порожнім)." };
  }

  const T = Math.hypot(aVal, hVal);
  const ar = Math.atan2(hVal, aVal);
  const br = Math.PI * 0.5 - ar;
  const alpha = ar * R2D;
  const beta = br * R2D;
  const maxR = computeBentMaxR("turn90", ar, T, hVal);

  let K1 = NaN;
  let K2 = NaN;
  let P = NaN;
  let Larc1 = NaN;
  let Larc2 = NaN;
  let Ldev = NaN;
  let gain = NaN;
  let overlap = false;
  let err = "";

  if (optR.hasR) {
    const rVal = optR.rVal;
    K1 = rVal * Math.tan(ar * 0.5);
    K2 = rVal * Math.tan(br * 0.5);
    P = T - K1 - K2;
    Larc1 = rVal * ar;
    Larc2 = rVal * br;
    Ldev = P + Larc1 + Larc2;
    gain = 2 * (K1 + K2) - (Larc1 + Larc2);
    overlap = P < -0.05;
    if (overlap) {
      err = `Згини перетинаються (P = ${P.toFixed(2).replace(".", ",")}). Макс. R для цих A і H — ${maxR.toFixed(2).replace(".", ",")}.`;
    }
  }

  return {
    valid: true,
    hasR: optR.hasR,
    overlap,
    A: aVal,
    H: hVal,
    R: optR.rVal,
    maxR,
    alpha,
    beta,
    ar,
    br,
    T,
    K1,
    K2,
    P,
    Larc1,
    Larc2,
    Ldev,
    gain,
    err
  };
}
