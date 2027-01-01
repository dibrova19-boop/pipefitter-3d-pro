/**
 * База концентричних переходів (EN 10253-2 / ASME B16.9 / ГОСТ 17378)
 * та детермінований солвер порізки переходу з магнітним підсвічуванням стандартних DN.
 * 0 залежностей від DOM і Three.js.
 */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const REDUCER_DB = {
  EN: {
    name: "EN 10253-2",
    sizes: [
      { code: "DN15",  od: 21.3,  wall: 2.0, H: 38 },
      { code: "DN20",  od: 26.9,  wall: 2.3, H: 38 },
      { code: "DN25",  od: 33.7,  wall: 2.6, H: 51 },
      { code: "DN32",  od: 42.4,  wall: 2.6, H: 51 },
      { code: "DN40",  od: 48.3,  wall: 2.6, H: 64 },
      { code: "DN50",  od: 60.3,  wall: 2.9, H: 76 },
      { code: "DN65",  od: 76.1,  wall: 2.9, H: 89 },
      { code: "DN80",  od: 88.9,  wall: 3.2, H: 89 },
      { code: "DN100", od: 114.3, wall: 3.6, H: 102 },
      { code: "DN125", od: 139.7, wall: 4.0, H: 127 },
      { code: "DN150", od: 168.3, wall: 4.5, H: 140 },
      { code: "DN200", od: 219.1, wall: 6.3, H: 152 },
      { code: "DN250", od: 273.0, wall: 6.3, H: 178 },
      { code: "DN300", od: 323.9, wall: 7.1, H: 203 },
      { code: "DN350", od: 355.6, wall: 8.0, H: 330 },
      { code: "DN400", od: 406.4, wall: 8.8, H: 356 },
      { code: "DN450", od: 457.0, wall: 10.0, H: 381 },
      { code: "DN500", od: 508.0, wall: 11.0, H: 508 },
      { code: "DN600", od: 610.0, wall: 12.5, H: 508 }
    ]
  },
  ASME: {
    name: "ASME B16.9",
    sizes: [
      { code: '1/2"',   od: 21.34, wall: 2.77, H: 38.1 },
      { code: '3/4"',   od: 26.67, wall: 2.87, H: 38.1 },
      { code: '1"',     od: 33.40, wall: 3.38, H: 50.8 },
      { code: '1 1/4"', od: 42.16, wall: 3.56, H: 50.8 },
      { code: '1 1/2"', od: 48.26, wall: 3.68, H: 63.5 },
      { code: '2"',     od: 60.33, wall: 3.91, H: 76.2 },
      { code: '2 1/2"', od: 73.03, wall: 5.16, H: 88.9 },
      { code: '3"',     od: 88.90, wall: 5.49, H: 88.9 },
      { code: '4"',     od: 114.30, wall: 6.02, H: 101.6 },
      { code: '5"',     od: 141.30, wall: 6.55, H: 127.0 },
      { code: '6"',     od: 168.28, wall: 7.11, H: 139.7 },
      { code: '8"',     od: 219.08, wall: 8.18, H: 152.4 },
      { code: '10"',    od: 273.05, wall: 9.27, H: 177.8 },
      { code: '12"',    od: 323.85, wall: 9.53, H: 203.2 },
      { code: '14"',    od: 355.60, wall: 9.53, H: 330.2 },
      { code: '16"',    od: 406.40, wall: 9.53, H: 355.6 },
      { code: '18"',    od: 457.20, wall: 9.53, H: 381.0 },
      { code: '20"',    od: 508.00, wall: 9.53, H: 508.0 },
      { code: '24"',    od: 609.60, wall: 9.53, H: 508.0 }
    ]
  },
  GOST: {
    name: "ГОСТ 17378",
    sizes: [
      { code: "DN15",  od: 21.3, wall: 2.5, H: 40 },
      { code: "DN20",  od: 26.9, wall: 2.5, H: 45 },
      { code: "DN25",  od: 32.0, wall: 3.0, H: 50 },
      { code: "DN32",  od: 38.0, wall: 3.0, H: 50 },
      { code: "DN40",  od: 45.0, wall: 3.0, H: 50 },
      { code: "DN50",  od: 57.0, wall: 3.5, H: 60 },
      { code: "DN65",  od: 76.0, wall: 3.5, H: 70 },
      { code: "DN80",  od: 89.0, wall: 4.0, H: 80 },
      { code: "DN100", od: 108.0, wall: 4.0, H: 90 },
      { code: "DN125", od: 133.0, wall: 4.5, H: 110 },
      { code: "DN150", od: 159.0, wall: 5.0, H: 130 },
      { code: "DN200", od: 219.0, wall: 6.0, H: 150 },
      { code: "DN250", od: 273.0, wall: 7.0, H: 175 },
      { code: "DN300", od: 325.0, wall: 8.0, H: 200 },
      { code: "DN350", od: 377.0, wall: 9.0, H: 230 },
      { code: "DN400", od: 426.0, wall: 10.0, H: 260 },
      { code: "DN500", od: 530.0, wall: 10.0, H: 310 }
    ]
  }
};

export function getReducerSizes(std = "EN") {
  return (REDUCER_DB[std] || REDUCER_DB.EN).sizes;
}

export function getIntermediateStandards(D1, D2, std = "EN") {
  const arr = getReducerSizes(std);
  const res = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    const s = arr[i];
    if (s.od < D1 - 0.5 && s.od > D2 + 0.5) {
      res.push({
        code: s.code,
        od: s.od,
        frac: (D1 - s.od) / (D1 - D2)
      });
    }
  }
  return res;
}

export function solveWReducerCut({
  D1,
  D2,
  H,
  wall,
  cutOdMm,
  std = "EN",
  keepSide = "large",
  largeName = "",
  smallName = ""
}) {
  const safeD1 = Math.max(5, Number(D1) || 88.9);
  const safeD2 = Math.max(2, Math.min(safeD1 - 1, Number(D2) || 48.3));
  const safeH = Math.max(10, Number(H) || 89);
  const safeWall = Number(wall) > 0 ? Number(wall) : clamp(safeD1 * 0.045, 1.8, 12);

  const span = Math.max(0.5, safeD1 - safeD2);
  const Dt = clamp(Number(cutOdMm) || (safeD1 + safeD2) * 0.5, safeD2 + span * 0.04, safeD1 - span * 0.04);
  const frac = clamp((safeD1 - Dt) / span, 0.04, 0.96);

  const stds = getIntermediateStandards(safeD1, safeD2, std);
  let matchedStd = null;
  for (const s of stds) {
    if (Math.abs(Dt - s.od) <= 0.25) {
      matchedStd = s;
      break;
    }
  }

  const L1 = safeH * frac;
  const L2 = safeH - L1;
  const circ = Math.PI * Dt;
  const keepLarge = keepSide !== "small";
  const distFromEnd = keepLarge ? L1 : L2;

  const lName = largeName || `Ø${safeD1.toFixed(1)}`;
  const sName = smallName || `Ø${safeD2.toFixed(1)}`;
  const midLabel = matchedStd ? matchedStd.code : `Ø${Dt.toFixed(1)}`;

  return {
    D1: safeD1,
    D2: safeD2,
    H: safeH,
    wall: safeWall,
    Dt,
    frac,
    L1,
    L2,
    circ,
    stds,
    matchedStd,
    keepLarge,
    distFromEnd,
    largeName: lName,
    smallName: sName,
    midLabel,
    pairLarge: `${lName} × ${midLabel}`,
    pairSmall: `${midLabel} × ${sName}`
  };
}
