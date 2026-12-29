/**
 * Інтерактивна база труб і відводів (DN10–DN1200).
 * Стандарти: EN 10253 / ASME B16.9 / ГОСТ 17375.
 * Матеріали: СТАЛЬ (carbon), INOX (ss), CUNI (cu).
 * 1-в-1 із затвердженого еталона 02_w-elbow_cut_pilot.html.
 */

export const MAT_COLORS = {
  carbon: "#f59e0b",
  ss: "#6366f1",
  cu: "#10b981"
};

export const ELBOW_DB = [
  // ── EN 10253-2 (Сталь — вуглецева, Серія 1) ──
  { std: "EN", mat: "carbon", dn: 10,   nps: '3/8"',   label: '3/8" EN 10253',      od: 17.2,   wall: 2.3,  r2d: 18,   r3d: 25,   r5d: 45 },
  { std: "EN", mat: "carbon", dn: 15,   nps: '1/2"',   label: '1/2" EN 10253',      od: 21.3,   wall: 2.6,  r2d: 22,   r3d: 28,   r5d: 42.5 },
  { std: "EN", mat: "carbon", dn: 20,   nps: '3/4"',   label: '3/4" EN 10253',      od: 26.9,   wall: 2.6,  r2d: 25,   r3d: 29,   r5d: 57.5 },
  { std: "EN", mat: "carbon", dn: 25,   nps: '1"',     label: '1" EN 10253',        od: 33.7,   wall: 3.2,  r2d: 25,   r3d: 38,   r5d: 72.5 },
  { std: "EN", mat: "carbon", dn: 32,   nps: '1 1/4"', label: '1 1/4" EN 10253',    od: 42.4,   wall: 3.2,  r2d: 32,   r3d: 48,   r5d: 92.5 },
  { std: "EN", mat: "carbon", dn: 40,   nps: '1 1/2"', label: '1 1/2" EN 10253',    od: 48.3,   wall: 3.6,  r2d: 38,   r3d: 57,   r5d: 107.5 },
  { std: "EN", mat: "carbon", dn: 50,   nps: '2"',     label: '2" EN 10253',        od: 60.3,   wall: 3.6,  r2d: 51,   r3d: 76,   r5d: 135 },
  { std: "EN", mat: "carbon", dn: 65,   nps: '2 1/2"', label: '2 1/2" EN 10253',    od: 76.1,   wall: 3.6,  r2d: 63,   r3d: 95,   r5d: 175 },
  { std: "EN", mat: "carbon", dn: 80,   nps: '3"',     label: '3" EN 10253',        od: 88.9,   wall: 4.0,  r2d: 76,   r3d: 114,  r5d: 205 },
  { std: "EN", mat: "carbon", dn: 100,  nps: '4"',     label: '4" EN 10253',        od: 114.3,  wall: 4.5,  r2d: 102,  r3d: 152,  r5d: 270 },
  { std: "EN", mat: "carbon", dn: 125,  nps: '5"',     label: '5" EN 10253',        od: 139.7,  wall: 5.0,  r2d: 127,  r3d: 190,  r5d: 330 },
  { std: "EN", mat: "carbon", dn: 150,  nps: '6"',     label: '6" EN 10253',        od: 168.3,  wall: 5.6,  r2d: 152,  r3d: 229,  r5d: 390 },
  { std: "EN", mat: "carbon", dn: 200,  nps: '8"',     label: '8" EN 10253',        od: 219.1,  wall: 6.3,  r2d: 203,  r3d: 305,  r5d: 510 },
  { std: "EN", mat: "carbon", dn: 250,  nps: '10"',    label: '10" EN 10253',       od: 273.0,  wall: 6.3,  r2d: 254,  r3d: 381,  r5d: 650 },
  { std: "EN", mat: "carbon", dn: 300,  nps: '12"',    label: '12" EN 10253',       od: 323.9,  wall: 7.1,  r2d: 305,  r3d: 457,  r5d: 775 },
  { std: "EN", mat: "carbon", dn: 350,  nps: '14"',    label: '14" EN 10253',       od: 355.6,  wall: 8.0,  r2d: 356,  r3d: 533,  r5d: 890 },
  { std: "EN", mat: "carbon", dn: 400,  nps: '16"',    label: '16" EN 10253',       od: 406.4,  wall: 8.8,  r2d: 406,  r3d: 610,  r5d: 1016 },
  { std: "EN", mat: "carbon", dn: 450,  nps: '18"',    label: '18" EN 10253',       od: 457.0,  wall: 10.0, r2d: 457,  r3d: 686,  r5d: 1143 },
  { std: "EN", mat: "carbon", dn: 500,  nps: '20"',    label: '20" EN 10253',       od: 508.0,  wall: 11.0, r2d: 508,  r3d: 762,  r5d: 1270 },
  { std: "EN", mat: "carbon", dn: 600,  nps: '24"',    label: '24" EN 10253',       od: 610.0,  wall: 12.5, r2d: 610,  r3d: 914,  r5d: 1524 },
  { std: "EN", mat: "carbon", dn: 700,  nps: '28"',    label: '28" EN 10253',       od: 711.0,  wall: 14.2, r2d: 711,  r3d: 1067, r5d: 1778 },
  { std: "EN", mat: "carbon", dn: 800,  nps: '32"',    label: '32" EN 10253',       od: 813.0,  wall: 16.0, r2d: 813,  r3d: 1219, r5d: 2032 },
  { std: "EN", mat: "carbon", dn: 900,  nps: '36"',    label: '36" EN 10253',       od: 914.0,  wall: 17.5, r2d: 914,  r3d: 1372, r5d: 2286 },
  { std: "EN", mat: "carbon", dn: 1000, nps: '40"',    label: '40" EN 10253',       od: 1016.0, wall: 20.0, r2d: 1016, r3d: 1524, r5d: 2540 },
  { std: "EN", mat: "carbon", dn: 1200, nps: '48"',    label: '48" EN 10253',       od: 1219.0, wall: 22.2, r2d: 1219, r3d: 1829, r5d: 3048 },

  // ── EN INOX (DIN 11850 / EN 10357 / EN 10253-4 316L) ──
  { std: "EN", mat: "ss",     dn: 10,   nps: 'DN10',   label: 'DIN 11850 R1',       od: 12.0,   wall: 1.5,  r2d: 18,   r3d: 26,   r5d: 35 },
  { std: "EN", mat: "ss",     dn: 10,   nps: 'DN10',   label: 'EN 10357-A Харч.',   od: 13.0,   wall: 1.5,  r2d: 18,   r3d: 26,   r5d: 35 },
  { std: "EN", mat: "ss",     dn: 15,   nps: 'DN15',   label: 'DIN 11850 R1',       od: 18.0,   wall: 1.5,  r2d: 22,   r3d: 35,   r5d: 50 },
  { std: "EN", mat: "ss",     dn: 15,   nps: 'DN15',   label: 'EN 10357-A Харч.',   od: 19.0,   wall: 1.5,  r2d: 22,   r3d: 35,   r5d: 50 },
  { std: "EN", mat: "ss",     dn: 25,   nps: '1" SS',  label: 'EN 10253-4 316L',    od: 33.7,   wall: 2.0,  r2d: 25,   r3d: 38,   r5d: 72.5 },
  { std: "EN", mat: "ss",     dn: 40,   nps: '1.5" SS',label: 'EN 10253-4 316L',    od: 48.3,   wall: 2.0,  r2d: 38,   r3d: 57,   r5d: 107.5 },
  { std: "EN", mat: "ss",     dn: 50,   nps: '2" SS',  label: 'EN 10253-4 316L',    od: 60.3,   wall: 2.0,  r2d: 51,   r3d: 76,   r5d: 135 },
  { std: "EN", mat: "ss",     dn: 65,   nps: '2.5" SS',label: 'EN 10253-4 316L',    od: 76.1,   wall: 2.0,  r2d: 63,   r3d: 95,   r5d: 175 },
  { std: "EN", mat: "ss",     dn: 80,   nps: '3" SS',  label: 'EN 10253-4 316L',    od: 88.9,   wall: 2.0,  r2d: 76,   r3d: 114,  r5d: 205 },
  { std: "EN", mat: "ss",     dn: 100,  nps: '4" SS',  label: 'EN 10253-4 316L',    od: 114.3,  wall: 2.6,  r2d: 102,  r3d: 152,  r5d: 270 },
  { std: "EN", mat: "ss",     dn: 150,  nps: '6" SS',  label: 'EN 10253-4 316L',    od: 168.3,  wall: 3.0,  r2d: 152,  r3d: 229,  r5d: 390 },
  { std: "EN", mat: "ss",     dn: 200,  nps: '8" SS',  label: 'EN 10253-4 316L',    od: 219.1,  wall: 3.0,  r2d: 203,  r3d: 305,  r5d: 510 },

  // ── EN CuNiFer / Мідь (DIN 86019 / EN 1057 — суднобудування) ──
  { std: "EN", mat: "cu",     dn: 10,   nps: 'Ø12',    label: 'EN 1057 Мідь',       od: 12.0,   wall: 1.0,  r2d: 14,   r3d: 18,   r5d: 30 },
  { std: "EN", mat: "cu",     dn: 12,   nps: 'Ø15',    label: 'EN 1057 Мідь',       od: 15.0,   wall: 1.0,  r2d: 16,   r3d: 20,   r5d: 38 },
  { std: "EN", mat: "cu",     dn: 12,   nps: 'Ø16',    label: 'DIN 86019 CuNi',     od: 16.0,   wall: 1.5,  r2d: 16,   r3d: 22,   r5d: 40 },
  { std: "EN", mat: "cu",     dn: 15,   nps: 'Ø20',    label: 'DIN 86019 CuNi',     od: 20.0,   wall: 1.5,  r2d: 20,   r3d: 25,   r5d: 50 },
  { std: "EN", mat: "cu",     dn: 25,   nps: 'Ø30',    label: 'DIN 86019 CuNi',     od: 30.0,   wall: 1.5,  r2d: 30,   r3d: 45,   r5d: 75 },
  { std: "EN", mat: "cu",     dn: 32,   nps: 'Ø38',    label: 'DIN 86019 CuNi',     od: 38.0,   wall: 1.5,  r2d: 38,   r3d: 57,   r5d: 95 },
  { std: "EN", mat: "cu",     dn: 50,   nps: 'Ø57',    label: 'DIN 86019 CuNi',     od: 57.0,   wall: 2.0,  r2d: 57,   r3d: 85.5, r5d: 142.5 },
  { std: "EN", mat: "cu",     dn: 65,   nps: 'Ø76',    label: 'DIN 86019 CuNi',     od: 76.1,   wall: 2.0,  r2d: 76,   r3d: 114,  r5d: 190 },
  { std: "EN", mat: "cu",     dn: 80,   nps: 'Ø89',    label: 'DIN 86019 CuNi',     od: 88.9,   wall: 2.5,  r2d: 89,   r3d: 133,  r5d: 222 },
  { std: "EN", mat: "cu",     dn: 100,  nps: 'Ø108',   label: 'DIN 86019 CuNi',     od: 108.0,  wall: 2.5,  r2d: 108,  r3d: 162,  r5d: 270 },
  { std: "EN", mat: "cu",     dn: 150,  nps: 'Ø159',   label: 'DIN 86019 CuNi',     od: 159.0,  wall: 3.0,  r2d: 159,  r3d: 238.5,r5d: 397.5 },

  // ── ASME B16.9 (SR = 1.0D / LR = 1.5D / 2.5D) ──
  { std: "ASME", mat: "carbon", dn: 15,  nps: '1/2"',   label: 'ASME B16.9 Sch40',   od: 21.34,  wall: 2.77, r2d: 25.4, r3d: 38.1, r5d: 63.5 },
  { std: "ASME", mat: "carbon", dn: 20,  nps: '3/4"',   label: 'ASME B16.9 Sch40',   od: 26.67,  wall: 2.87, r2d: 25.4, r3d: 38.1, r5d: 76.2 },
  { std: "ASME", mat: "carbon", dn: 25,  nps: '1"',     label: 'ASME B16.9 Sch40',   od: 33.40,  wall: 3.38, r2d: 25.4, r3d: 38.1, r5d: 76.2 },
  { std: "ASME", mat: "carbon", dn: 32,  nps: '1 1/4"', label: 'ASME B16.9 Sch40',   od: 42.16,  wall: 3.56, r2d: 31.8, r3d: 47.6, r5d: 95.3 },
  { std: "ASME", mat: "carbon", dn: 40,  nps: '1 1/2"', label: 'ASME B16.9 Sch40',   od: 48.26,  wall: 3.68, r2d: 38.1, r3d: 57.2, r5d: 114.3 },
  { std: "ASME", mat: "carbon", dn: 50,  nps: '2"',     label: 'ASME B16.9 Sch40',   od: 60.33,  wall: 3.91, r2d: 50.8, r3d: 76.2, r5d: 152.4 },
  { std: "ASME", mat: "carbon", dn: 65,  nps: '2 1/2"', label: 'ASME B16.9 Sch40',   od: 73.03,  wall: 5.16, r2d: 63.5, r3d: 95.3, r5d: 190.5 },
  { std: "ASME", mat: "carbon", dn: 80,  nps: '3"',     label: 'ASME B16.9 Sch40',   od: 88.90,  wall: 5.49, r2d: 76.2, r3d: 114.3,r5d: 228.6 },
  { std: "ASME", mat: "carbon", dn: 100, nps: '4"',     label: 'ASME B16.9 Sch40',   od: 114.30, wall: 6.02, r2d: 101.6,r3d: 152.4,r5d: 304.8 },
  { std: "ASME", mat: "carbon", dn: 125, nps: '5"',     label: 'ASME B16.9 Sch40',   od: 141.30, wall: 6.55, r2d: 127.0,r3d: 190.5,r5d: 381.0 },
  { std: "ASME", mat: "carbon", dn: 150, nps: '6"',     label: 'ASME B16.9 Sch40',   od: 168.28, wall: 7.11, r2d: 152.4,r3d: 228.6,r5d: 457.2 },
  { std: "ASME", mat: "carbon", dn: 200, nps: '8"',     label: 'ASME B16.9 Sch40',   od: 219.08, wall: 8.18, r2d: 203.2,r3d: 304.8,r5d: 609.6 },
  { std: "ASME", mat: "carbon", dn: 250, nps: '10"',    label: 'ASME B16.9 Sch40',   od: 273.05, wall: 9.27, r2d: 254.0,r3d: 381.0,r5d: 762.0 },
  { std: "ASME", mat: "carbon", dn: 300, nps: '12"',    label: 'ASME B16.9 Sch40',   od: 323.85, wall: 9.53, r2d: 304.8,r3d: 457.2,r5d: 914.4 },
  { std: "ASME", mat: "ss",     dn: 50,  nps: '2" 10S', label: 'ASME B36.19 316L',   od: 60.33,  wall: 2.77, r2d: 50.8, r3d: 76.2, r5d: 152.4 },
  { std: "ASME", mat: "ss",     dn: 80,  nps: '3" 10S', label: 'ASME B36.19 316L',   od: 88.90,  wall: 3.05, r2d: 76.2, r3d: 114.3,r5d: 228.6 },
  { std: "ASME", mat: "ss",     dn: 100, nps: '4" 10S', label: 'ASME B36.19 316L',   od: 114.30, wall: 3.05, r2d: 101.6,r3d: 152.4,r5d: 304.8 },

  // ── ГОСТ 17375 / 30753 ──
  { std: "GOST", mat: "carbon", dn: 15,  nps: '1/2"',   label: 'ГОСТ 17375 (3D)',    od: 21.3,   wall: 2.8,  r2d: 22,   r3d: 28,   r5d: 45 },
  { std: "GOST", mat: "carbon", dn: 25,  nps: '1"',     label: 'ГОСТ 17375 (3D)',    od: 32.0,   wall: 3.0,  r2d: 32,   r3d: 45,   r5d: 80 },
  { std: "GOST", mat: "carbon", dn: 32,  nps: '1 1/4"', label: 'ГОСТ 17375 (3D)',    od: 38.0,   wall: 3.0,  r2d: 38,   r3d: 55,   r5d: 95 },
  { std: "GOST", mat: "carbon", dn: 40,  nps: '1 1/2"', label: 'ГОСТ 17375 (3D)',    od: 45.0,   wall: 3.5,  r2d: 45,   r3d: 65,   r5d: 115 },
  { std: "GOST", mat: "carbon", dn: 50,  nps: '2"',     label: 'ГОСТ 17375 (3D)',    od: 57.0,   wall: 3.5,  r2d: 57,   r3d: 75,   r5d: 145 },
  { std: "GOST", mat: "carbon", dn: 65,  nps: '2 1/2"', label: 'ГОСТ 17375 (3D)',    od: 76.0,   wall: 4.0,  r2d: 76,   r3d: 100,  r5d: 190 },
  { std: "GOST", mat: "carbon", dn: 80,  nps: '3"',     label: 'ГОСТ 17375 (3D)',    od: 89.0,   wall: 4.0,  r2d: 89,   r3d: 120,  r5d: 225 },
  { std: "GOST", mat: "carbon", dn: 100, nps: '4"',     label: 'ГОСТ 17375 (3D)',    od: 108.0,  wall: 4.0,  r2d: 108,  r3d: 150,  r5d: 270 },
  { std: "GOST", mat: "carbon", dn: 125, nps: '5"',     label: 'ГОСТ 17375 (3D)',    od: 133.0,  wall: 4.5,  r2d: 133,  r3d: 190,  r5d: 335 },
  { std: "GOST", mat: "carbon", dn: 150, nps: '6"',     label: 'ГОСТ 17375 (3D)',    od: 159.0,  wall: 5.0,  r2d: 159,  r3d: 225,  r5d: 400 },
  { std: "GOST", mat: "carbon", dn: 200, nps: '8"',     label: 'ГОСТ 17375 (3D)',    od: 219.0,  wall: 6.0,  r2d: 200,  r3d: 300,  r5d: 550 },
  { std: "GOST", mat: "carbon", dn: 250, nps: '10"',    label: 'ГОСТ 17375 (3D)',    od: 273.0,  wall: 7.0,  r2d: 250,  r3d: 375,  r5d: 685 },
  { std: "GOST", mat: "carbon", dn: 300, nps: '12"',    label: 'ГОСТ 17375 (3D)',    od: 325.0,  wall: 8.0,  r2d: 300,  r3d: 450,  r5d: 815 }
];

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function parseNum(v) {
  if (v === "" || v === null || v === undefined) return NaN;
  const n = parseFloat(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}

export function getRowRadius(row, radType = "3D") {
  if (!row) return NaN;
  if (radType === "2D") return row.r2d;
  if (radType === "5D") return row.r5d;
  return row.r3d;
}

export function formatLength(valMm, unit = "mm", dec = 2) {
  if (!Number.isFinite(valMm)) return "—";
  const v = unit === "in" ? valMm / 25.4 : valMm;
  return v.toFixed(dec).replace(".", ",");
}

export function formatNumber(val, dec = 2) {
  if (!Number.isFinite(val)) return "—";
  return val.toFixed(dec).replace(".", ",");
}

export function formatAngle(deg) {
  if (!Number.isFinite(deg)) return "—";
  const rounded = Math.round(deg * 10) / 10;
  return (Math.abs(rounded - Math.round(rounded)) < 0.01
    ? String(Math.round(rounded))
    : rounded.toFixed(1).replace(".", ",")) + "°";
}

export function getUnitLabel(unit = "mm") {
  return unit === "in" ? "in" : "mm";
}

export function buildPipeSelection(row, radType = "3D") {
  const r = getRowRadius(row, radType);
  return {
    isManual: false,
    row,
    radType,
    dn: row.dn,
    nps: row.nps,
    od: row.od,
    r,
    wall: row.wall,
    mat: row.mat,
    std: row.std,
    dnLabel: row.std === "ASME" ? `NPS ${row.nps}` : `DN${row.dn}`,
    stdLabel: `${row.std === "GOST" ? "ГОСТ" : row.std} · ${radType}`
  };
}

export function buildManualPipeSelection(od, r) {
  const safeOd = Math.max(1, od);
  const safeR = Math.max(1, r);
  return {
    isManual: true,
    row: null,
    radType: "MANUAL",
    dn: null,
    nps: "",
    od: safeOd,
    r: safeR,
    wall: clamp(safeOd * 0.08, 1.5, 16),
    mat: "carbon",
    std: "MANUAL",
    dnLabel: "Вручну",
    stdLabel: "Власні Ø та R"
  };
}
