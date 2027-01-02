/**
 * Детермінований солвер врізки вертикального патрубка Ø d у спинку відводу 90° (Ø D, радіус R).
 * 0 залежностей від DOM і Three.js.
 *
 * Перетин вертикального циліндра (x = R − r·cos φ, z = r·sin φ) із тором (R, rMain):
 *   g(φ) = √(rMain² − (r·sin φ)²)
 *   w(φ) = R − r·cos φ
 *   t(φ) = √((R + g(φ))² − w(φ)²)
 *   t0   = √((R + rMain)² − (R − r)²)   — максимальна висота дотику на зовнішній дузі
 *   L    = R + H − t0                   — мінімальна пряма висота патрубка над сідлом
 *   h(φ) = t0 − t(φ),  total(φ) = L + h(φ)
 */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const DIV_STEPS = [8, 12, 16, 24, 32];

export function solveBranchElbow({
  mainOD,
  bendR,
  branchOD,
  H = 260,
  divisions = 16,
  wallMain,
  wallBranch
}) {
  const D = Number(mainOD);
  const R = Number(bendR);
  const rawD = Number(branchOD);

  if (!Number.isFinite(D) || D <= 0) {
    return { valid: false, errCode: "INVALID_MAIN_OD", err: "Некоректний діаметр відводу D." };
  }
  if (!Number.isFinite(R) || R <= 0) {
    return { valid: false, errCode: "INVALID_R", err: "Некоректний радіус відводу R." };
  }
  if (!Number.isFinite(rawD) || rawD <= 0) {
    return { valid: false, errCode: "INVALID_BRANCH_OD", err: "Некоректний діаметр патрубка d." };
  }
  if (R <= D * 0.5) {
    return {
      valid: false,
      errCode: "R_TOO_SMALL",
      err: `Радіус R (${R.toFixed(1)}) ≤ D/2 (${(D * 0.5).toFixed(1)}). Збільш радіус R!`
    };
  }
  if (rawD > D + 1e-6) {
    return {
      valid: false,
      errCode: "BRANCH_EXCEEDS_MAIN",
      err: `Патрубок Ø d (${rawD.toFixed(1)}) більший за відвід Ø D (${D.toFixed(1)}). Обери d ≤ D!`
    };
  }

  const rMain = D * 0.5;
  const rBranch = rawD * 0.5;
  const t0Radicand = Math.max(0, Math.pow(R + rMain, 2) - Math.pow(R - rBranch, 2));
  const t0 = Math.sqrt(t0Radicand);

  const hMin = Math.max(20, Math.ceil((t0 - R + 10) / 5) * 5);
  const hMax = Math.max(600, Math.round((R * 4) / 10) * 10);
  const Hval = clamp(
    Number.isFinite(Number(H)) ? Number(H) : Math.max(hMin, Math.round((hMin + D * 1.1) / 10) * 10),
    hMin,
    hMax
  );

  const L = Math.max(0, R + Hval - t0);
  const n = DIV_STEPS.includes(Number(divisions)) ? Number(divisions) : 16;
  const circ = Math.PI * rawD;
  const stepL = circ / n;

  const evalAtPhi = phi => {
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    const gSq = Math.max(0, rMain * rMain - Math.pow(rBranch * sinP, 2));
    const g = Math.sqrt(gSq);
    const w = R - rBranch * cosP;
    const tSq = Math.max(0, Math.pow(R + g, 2) - w * w);
    const t = Math.sqrt(tSq);
    const hMm = Math.max(0, t0 - t);
    return { g, w, t, hMm, totalMm: L + hMm };
  };

  const points = [];
  let hMaxVal = 0;
  for (let i = 0; i <= n; i++) {
    const phi = (2 * Math.PI * i) / n;
    const ev = evalAtPhi(phi);
    if (ev.hMm > hMaxVal) hMaxVal = ev.hMm;
    points.push({ i, phi, pMm: i * stepL, ...ev });
  }

  const LMax = L + hMaxVal;
  const cosMinAng = clamp((R - rBranch) / Math.max(0.001, R + rMain), -1, 1);
  const minAngleDeg = Math.ceil((Math.acos(cosMinAng) * 180) / Math.PI);

  // Щільна крива для 1:1 шаблону (120 точок)
  const patternCurve = [];
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const ev = evalAtPhi(2 * Math.PI * f);
    patternCurve.push({ x: f * circ, y: ev.totalMm });
  }

  return {
    valid: true,
    err: "",
    D,
    d: rawD,
    R,
    RCalc: R,
    H: Hval,
    hMin,
    hMax,
    wallMain: Number.isFinite(Number(wallMain)) && Number(wallMain) > 0 ? Number(wallMain) : clamp(D * 0.04, 1.5, 16),
    wallBranch: Number.isFinite(Number(wallBranch)) && Number(wallBranch) > 0 ? Number(wallBranch) : clamp(rawD * 0.045, 1.5, 12),
    n,
    circ,
    stepL,
    t0,
    L,
    LMax,
    hMaxVal,
    minAngleDeg,
    points,
    patternCurve
  };
}
