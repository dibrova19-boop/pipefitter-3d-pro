/**
 * Детермінований солвер врізки патрубка в пряму трубу під кутом (15°–165°) зі зміщенням осі e.
 * 0 залежностей від DOM і Three.js.
 *
 * Формули:
 *   t(φ_g) = (r·cos(φ_g)·cos(β) + √(R² − (e + r·sin(φ_g))²)) / sin(β)
 *   x_hole(φ_g) = −t(φ_g)·cos(β) − r·cos(φ_g)·sin(β)
 *   arc_hole(φ_g) = R·arcsin((e + r·sin(φ_g)) / R)
 *   P0 завжди на гострому боці (носок), P_{n/2} — на тупому боці (п'ятка).
 */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const DIV_STEPS = [8, 12, 16, 24, 32];

export function solveBranchPipe({
  mainOD,
  branchOD,
  tiltDeg = 90,
  offsetE = 0,
  H = 260,
  divisions = 16
}) {
  const D = Number(mainOD);
  const rawD = Number(branchOD);

  if (!Number.isFinite(D) || D <= 0) {
    return { valid: false, errCode: "INVALID_MAIN_OD", err: "Некоректний діаметр магістралі D." };
  }
  if (!Number.isFinite(rawD) || rawD <= 0) {
    return { valid: false, errCode: "INVALID_BRANCH_OD", err: "Некоректний діаметр патрубка d." };
  }
  if (rawD > D + 1e-6) {
    return {
      valid: false,
      errCode: "BRANCH_EXCEEDS_MAIN",
      err: `Патрубок Ø${rawD.toFixed(1)} більший за магістраль Ø${D.toFixed(1)}. Обери d ≤ D!`
    };
  }

  const d = Math.min(rawD, D);
  const R = D * 0.5;
  const r = d * 0.5;

  const tilt = clamp(Number.isFinite(Number(tiltDeg)) ? Number(tiltDeg) : 90, 15, 165);
  const beta = (tilt * Math.PI) / 180;
  const sinB = Math.sin(beta);
  const cosB = Math.cos(beta);
  const isRight = tilt > 90.001;
  const isStraight = Math.abs(tilt - 90) < 0.01;
  const alpha = isRight ? 180 - tilt : tilt;
  const alphaRad = (alpha * Math.PI) / 180;

  const eMaxRaw = Math.max(0, R - r);
  const eMaxSlider = Math.floor(eMaxRaw);
  const e = clamp(Number.isFinite(Number(offsetE)) ? Number(offsetE) : 0, 0, eMaxRaw);

  const n = DIV_STEPS.includes(Number(divisions)) ? Number(divisions) : 16;
  const circ = Math.PI * d;
  const mainCirc = Math.PI * D;
  const stepL = circ / n;

  const tOfGeom = phiG => {
    const z = clamp(e + r * Math.sin(phiG), -R, R);
    const radTerm = Math.sqrt(Math.max(0, R * R - z * z));
    return (r * Math.cos(phiG) * cosB + radTerm) / sinB;
  };
  const x3DOfGeom = phiG => -tOfGeom(phiG) * cosB - r * Math.cos(phiG) * sinB;
  const arcOfGeom = phiG => R * Math.asin(clamp((e + r * Math.sin(phiG)) / R, -1, 1));

  const toGeom = phi => (isRight ? phi + Math.PI : phi);
  const tOfPhi = phi => tOfGeom(toGeom(phi));
  const holeXOfPhi = phi => x3DOfGeom(toGeom(phi));
  const holeArcOfPhi = phi => arcOfGeom(toGeom(phi));

  const tArr = [];
  for (let i = 0; i <= n; i++) {
    tArr.push(tOfPhi((2 * Math.PI * i) / n));
  }
  const tMax = Math.max(...tArr);
  const tMin = Math.min(...tArr);

  const hMin = Math.ceil(tMax + 20);
  const hMax = Math.max(900, Math.ceil((tMax + 500) / 50) * 50);
  const Hval = clamp(Number.isFinite(Number(H)) ? Number(H) : hMin + 80, hMin, hMax);
  const H_vis = clamp(Hval, tMax + d * 0.55, tMax + Math.max(D * 1.45, d * 2.1));

  const Lmin = Hval - tMax;
  const points = [];
  let Lmax = Lmin;
  let saddleDepth = 0;

  for (let i = 0; i <= n; i++) {
    const phi = (2 * Math.PI * i) / n;
    const t = tArr[i];
    const hMm = Math.max(0, tMax - t);
    const totalMm = Lmin + hMm;
    if (totalMm > Lmax) Lmax = totalMm;
    if (hMm > saddleDepth) saddleDepth = hMm;
    points.push({ i, phi, pMm: i * stepL, tMm: t, hMm, totalMm });
  }

  let xMinH = Infinity;
  let xMaxH = -Infinity;
  let aMinH = Infinity;
  let aMaxH = -Infinity;
  for (let k = 0; k <= 180; k++) {
    const phi = (2 * Math.PI * k) / 180;
    const x = holeXOfPhi(phi);
    const arc = holeArcOfPhi(phi);
    if (x < xMinH) xMinH = x;
    if (x > xMaxH) xMaxH = x;
    if (arc < aMinH) aMinH = arc;
    if (arc > aMaxH) aMaxH = arc;
  }

  const holeAll = [];
  for (let i = 0; i <= n; i++) {
    const phi = (2 * Math.PI * i) / n;
    const x = holeXOfPhi(phi);
    const arc = holeArcOfPhi(phi);
    if (x < xMinH) xMinH = x;
    if (x > xMaxH) xMaxH = x;
    if (arc < aMinH) aMinH = arc;
    if (arc > aMaxH) aMaxH = arc;
    holeAll.push({ i, phi, x, arc });
  }
  const holeLen = Math.max(0, xMaxH - xMinH);
  const holeWidth = Math.max(0, aMaxH - aMinH);

  const halfN = Math.floor(n / 2);
  const holeRows = [];
  for (let i = 0; i <= halfN; i++) {
    const phiR = (2 * Math.PI * i) / n;
    const phiL = (2 * Math.PI * (n - i)) / n;
    const xCur = holeAll[i].x;
    const kMm = i === 0 ? null : Math.abs(holeAll[i - 1].x - xCur);
    const rightMm = Math.abs(holeArcOfPhi(phiR));
    const leftMm = Math.abs(holeArcOfPhi(phiL));
    holeRows.push({ i, kMm, leftMm, rightMm, x: xCur });
  }

  // Щільна крива для 1:1 шаблону патрубка (120 точок)
  const patternCurve = [];
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const phi = 2 * Math.PI * f;
    const t = tOfPhi(phi);
    patternCurve.push({ x: f * circ, y: Lmin + Math.max(0, tMax - t) });
  }

  // Щільний контур отвору у магістралі (120 точок, зсунутий до [0..holeLen] × [0..holeWidth])
  const holeCurve = [];
  for (let i = 0; i <= steps; i++) {
    const phi = (2 * Math.PI * i) / steps;
    holeCurve.push({
      x: holeXOfPhi(phi) - xMinH,
      y: holeArcOfPhi(phi) - aMinH
    });
  }

  return {
    valid: true,
    err: "",
    D,
    d,
    R,
    r,
    tiltDeg: tilt,
    beta,
    sinB,
    cosB,
    isRight,
    isStraight,
    alpha,
    alphaRad,
    H: Hval,
    H_vis,
    hMin,
    hMax,
    e,
    eMaxRaw,
    eMaxSlider,
    n,
    circ,
    mainCirc,
    stepL,
    tMax,
    tMin,
    Lmin,
    Lmax,
    saddleDepth,
    points,
    holeAll,
    holeRows,
    holeLen,
    holeWidth,
    xMinH,
    xMaxH,
    aMinH,
    aMaxH,
    patternCurve,
    holeCurve,
    tOfGeom,
    tOfPhi,
    holeXOfPhi,
    holeArcOfPhi,
    wallMain: clamp(D * 0.065, 2.5, D * 0.14),
    wallBranch: clamp(d * 0.072, 2.2, d * 0.14)
  };
}
