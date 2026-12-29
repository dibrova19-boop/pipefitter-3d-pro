/**
 * Детермінований солвер вузла «Порізка відводу» (w-elbow).
 * Без залежностей від DOM та Three.js.
 *
 * Формули:
 *   ar     = alpha * π / 180
 *   arcOut = (R + D / 2) * ar
 *   arcMid = R * ar
 *   arcIn  = max(0, (R - D / 2) * ar)
 *   A      = R * tan(ar / 2)
 */

const D2R = Math.PI / 180;

export function solveWElbow({ od, r, wall = 0, alpha }) {
  const D = Math.max(1, Number(od) || 0);
  const R = Math.max(1, Number(r) || 0);
  const safeAlpha = Math.max(0, Math.min(90, Number.isFinite(Number(alpha)) ? Number(alpha) : 0));
  const ar = safeAlpha * D2R;

  const badR = R <= D * 0.5;
  const arcOut = (R + D * 0.5) * ar;
  const arcMid = R * ar;
  const arcIn = Math.max(0, (R - D * 0.5) * ar);
  const A = R * Math.tan(ar * 0.5);

  return {
    D,
    R,
    wall: Number(wall) || 0,
    alpha: safeAlpha,
    ar,
    arcOut,
    arcMid,
    arcIn,
    A,
    badR
  };
}
