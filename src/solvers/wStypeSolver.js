/**
 * Детермінований солвер вузла «Котушка + 90° у +Z» (w-stype).
 * Без залежностей від DOM та Three.js.
 *
 * Формули:
 *   ar     = alpha * π / 180
 *   K      = R * tan(ar / 2)
 *   T      = H / sin(ar)
 *   P      = T - K - R
 *   A      = H / tan(ar) + K
 *   arcOut = (R + D / 2) * ar
 *   arcMid = R * ar
 *   arcIn  = max(0, (R - D / 2) * ar)
 */

const D2R = Math.PI / 180;

export function solveWStype({ od, r, wall = 0, alpha, H }) {
  const D = Number(od);
  const R = Number(r);
  const aRaw = Number(alpha);
  const hVal = Number(H);

  if (!Number.isFinite(D) || D <= 0) {
    return { valid: false, errCode: "INVALID_OD", err: "Некоректний зовнішній діаметр D." };
  }
  if (!Number.isFinite(R) || R <= 0) {
    return { valid: false, errCode: "INVALID_R", err: "Некоректний радіус відводу R." };
  }
  if (!Number.isFinite(aRaw) || aRaw <= 0 || aRaw >= 90) {
    return { valid: false, errCode: "INVALID_ALPHA", err: "Введіть коректний кут α° (від 1 до 89,5°)." };
  }
  if (!Number.isFinite(hVal) || hVal <= 0) {
    return { valid: false, errCode: "INVALID_H", err: "Введіть коректну висоту H (> 0 мм)." };
  }

  const clampedAlpha = Math.max(1, Math.min(89.5, aRaw));
  const ar = clampedAlpha * D2R;

  const K = R * Math.tan(ar * 0.5);
  const T = hVal / Math.sin(ar);
  const P = T - K - R;
  const A = hVal / Math.tan(ar) + K;

  const arcOut = (R + D * 0.5) * ar;
  const arcMid = R * ar;
  const arcIn = Math.max(0, (R - D * 0.5) * ar);

  const overlap = P < -0.05;
  const err = overlap
    ? `Відводи перетинаються (P = ${P.toFixed(2).replace(".", ",")} мм). Збільш висоту H або зменш кут α.`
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
    K,
    T,
    P,
    A,
    arcOut,
    arcMid,
    arcIn,
    err
  };
}
