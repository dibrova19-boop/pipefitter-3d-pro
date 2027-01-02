/**
 * Детермінований солвер сегментного відводу (Miter Bend):
 *  - довільний кут α (10°..180°, для 1 шва до 120°),
 *  - кількість зварних швів welds = 1..12 (сегментів = welds + 1),
 *  - крайні напівсегменти A (endOut/endMid/endIn) і середні сегменти B = 2·A,
 *  - розгортки шаблонів A і B та карта розмітки кілець ±Δ на суцільній трубі.
 * 0 залежностей від DOM і Three.js.
 */

const D2R = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const DIV_STEPS = [8, 12, 16, 24, 32];

export function solveMiter({
  od,
  bendR,
  wall,
  angle = 90,
  welds = 3,
  divisions = 16
}) {
  const D = Number(od);
  const R = Number(bendR);

  if (!Number.isFinite(D) || D <= 0) {
    return { valid: false, errCode: "INVALID_OD", err: "Некоректний діаметр труби D." };
  }
  if (!Number.isFinite(R) || R <= 0) {
    return { valid: false, errCode: "INVALID_R", err: "Некоректний радіус відводу R." };
  }
  if (R <= D * 0.5) {
    return {
      valid: false,
      errCode: "R_TOO_SMALL",
      err: `Радіус R (${R.toFixed(1)}) ≤ D/2 (${(D * 0.5).toFixed(1)}). Збільш радіус R!`
    };
  }

  const wCount = clamp(Math.round(Number(welds) || 3), 1, 12);
  const maxAngle = wCount === 1 ? 120 : 180;
  const alpha = clamp(Number.isFinite(Number(angle)) ? Number(angle) : 90, 10, maxAngle);
  const ar = alpha * D2R;
  const segCount = wCount + 1;
  const midCount = Math.max(0, wCount - 1);
  const n = DIV_STEPS.includes(Number(divisions)) ? Number(divisions) : 16;

  const cutDeg = alpha / (2 * wCount);
  const cutRad = cutDeg * D2R;
  const tanCut = Math.tan(cutRad);
  const axisCutDeg = 90 - cutDeg;

  const endOut = (R + D * 0.5) * tanCut;
  const endMid = R * tanCut;
  const endIn = Math.max(0, (R - D * 0.5) * tanCut);

  const midOut = 2 * endOut;
  const midMid = 2 * endMid;
  const midIn = 2 * endIn;

  const totalPipe = 2 * wCount * endMid;
  const circ = Math.PI * D;
  const stepL = circ / n;
  const waveAmp = D * 0.5 * tanCut;

  const isReturn = alpha >= 175;
  const takeoffA = isReturn ? NaN : R * Math.tan(ar * 0.5);
  const centerToCenter = 2 * R;

  // Точки розгорток A (крайній) / B (середній = 2·A)
  const points = [];
  for (let i = 0; i <= n; i++) {
    const phi = (2 * Math.PI * i) / n;
    const hMm = D * 0.5 * (1 - Math.cos(phi)) * tanCut;
    const totalA = endIn + hMm;
    points.push({ i, phi, pMm: i * stepL, hMm, totalA, totalB: 2 * totalA });
  }

  // Щільні криві 1:1 для шаблонів A та B (120 точок)
  const patternCurveA = [];
  const patternCurveB = [];
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const phi = 2 * Math.PI * f;
    const hMm = D * 0.5 * (1 - Math.cos(phi)) * tanCut;
    const yA = endIn + hMm;
    patternCurveA.push({ x: f * circ, y: yA });
    patternCurveB.push({ x: f * circ, y: 2 * yA });
  }

  // Карта розкрою на суцільній трубі (кільця та відмітки ±Δ)
  const cuts = [];
  for (let k = 1; k <= wCount; k++) {
    const centerX = (2 * k - 1) * endMid;
    const dirSign = k % 2 === 1 ? -1 : 1;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const phi = (2 * Math.PI * i) / n;
      const deltaMm = dirSign * waveAmp * Math.cos(phi);
      pts.push({ i, pMm: i * stepL, deltaMm, absX: centerX + deltaMm });
    }
    cuts.push({
      k,
      centerX,
      dirSign,
      slopeLbl: k % 2 === 1 ? "/" : "\\",
      minX: centerX - waveAmp,
      maxX: centerX + waveAmp,
      pts
    });
  }

  return {
    valid: true,
    err: "",
    D,
    R,
    wall: Number.isFinite(Number(wall)) && Number(wall) > 0 ? Number(wall) : clamp(D * 0.04, 1.5, 16),
    alpha,
    ar,
    maxAngle,
    welds: wCount,
    segCount,
    midCount,
    n,
    cutDeg,
    cutRad,
    tanCut,
    axisCutDeg,
    endOut,
    endMid,
    endIn,
    midOut,
    midMid,
    midIn,
    totalPipe,
    circ,
    stepL,
    waveAmp,
    isReturn,
    takeoffA,
    centerToCenter,
    highAngleWarn: cutDeg > 22.501,
    points,
    patternCurveA,
    patternCurveB,
    cuts
  };
}
