/**
 * Чистий інженерний модуль довідника «Трійники · Переходи» (EN 10253-2, ASME B16.9, ГОСТ 17376/17378, CuNiFer, DIN 2353).
 */

export const TR_MATS = [
  { id: "STEEL", name: "Сталь", color: "#F2B705", stdLocked: null },
  { id: "INOX", name: "INOX", color: "#38BDF8", stdLocked: null },
  { id: "CUNI", name: "CuNi", color: "#F97316", stdLocked: "DIN 86088 / EEMUA 234" },
  { id: "COPPER", name: "Мідь", color: "#E05263", stdLocked: "EN 1057 (пайка/прес)" },
  { id: "ALU", name: "Алюміній", color: "#A78BFA", stdLocked: "ASTM B361 / EN 755" },
  { id: "HYD", name: "Гідравліка", color: "#10B981", stdLocked: "EN 10305-4 / DIN 2353" }
];

export const TR_MAT_MAP = Object.fromEntries(TR_MATS.map(m => [m.id, m]));

const EN_ASME_DB = [
  { dn: 15, nps: '1/2"', odEN: 21.3, odASME: 21.34, odCUNI: 20.0, teeA: 25, teeB: {}, redH: null, redB: [] },
  { dn: 20, nps: '3/4"', odEN: 26.9, odASME: 26.67, odCUNI: 25.0, teeA: 29, teeB: { 15: 29 }, redH: 38, redB: [15] },
  { dn: 25, nps: '1"', odEN: 33.7, odASME: 33.40, odCUNI: 30.0, teeA: 38, teeB: { 20: 38, 15: 38 }, redH: 51, redB: [20, 15] },
  { dn: 32, nps: '1-1/4"', odEN: 42.4, odASME: 42.16, odCUNI: 38.0, teeA: 48, teeB: { 25: 48, 20: 48, 15: 48 }, redH: 51, redB: [25, 20, 15] },
  { dn: 40, nps: '1-1/2"', odEN: 48.3, odASME: 48.26, odCUNI: 44.5, teeA: 57, teeB: { 32: 57, 25: 57, 20: 57, 15: 57 }, redH: 64, redB: [32, 25, 20, 15] },
  { dn: 50, nps: '2"', odEN: 60.3, odASME: 60.33, odCUNI: 57.0, teeA: 64, teeB: { 40: 60, 32: 57, 25: 51, 20: 44 }, redH: 76, redB: [40, 32, 25, 20] },
  { dn: 65, nps: '2-1/2"', odEN: 76.1, odASME: 73.03, odCUNI: 76.1, teeA: 76, teeB: { 50: 70, 40: 67, 32: 64, 25: 57 }, redH: 89, redB: [50, 40, 32, 25] },
  { dn: 80, nps: '3"', odEN: 88.9, odASME: 88.90, odCUNI: 88.9, teeA: 86, teeB: { 65: 83, 50: 76, 40: 73, 32: 70, 25: 67 }, redH: 89, redB: [65, 50, 40, 32] },
  { dn: 100, nps: '4"', odEN: 114.3, odASME: 114.30, odCUNI: 108.0, teeA: 105, teeB: { 80: 98, 65: 95, 50: 89, 40: 86 }, redH: 102, redB: [80, 65, 50, 40] },
  { dn: 125, nps: '5"', odEN: 139.7, odASME: 141.30, odCUNI: 133.0, teeA: 124, teeB: { 100: 117, 80: 111, 65: 108, 50: 105 }, redH: 127, redB: [100, 80, 65, 50] },
  { dn: 150, nps: '6"', odEN: 168.3, odASME: 168.28, odCUNI: 159.0, teeA: 143, teeB: { 125: 137, 100: 130, 80: 124, 65: 121 }, redH: 140, redB: [125, 100, 80, 65] },
  { dn: 200, nps: '8"', odEN: 219.1, odASME: 219.08, odCUNI: 219.1, teeA: 178, teeB: { 150: 168, 125: 162, 100: 156, 80: 152 }, redH: 152, redB: [150, 125, 100, 80] },
  { dn: 250, nps: '10"', odEN: 273.0, odASME: 273.05, odCUNI: 267.0, teeA: 216, teeB: { 200: 203, 150: 194, 125: 191, 100: 184 }, redH: 178, redB: [200, 150, 125, 100] },
  { dn: 300, nps: '12"', odEN: 323.9, odASME: 323.85, odCUNI: 323.9, teeA: 254, teeB: { 250: 241, 200: 229, 150: 219, 125: 216 }, redH: 203, redB: [250, 200, 150, 125] },
  { dn: 350, nps: '14"', odEN: 355.6, odASME: 355.60, odCUNI: 368.0, teeA: 279, teeB: { 300: 270, 250: 257, 200: 248, 150: 238 }, redH: 330, redB: [300, 250, 200, 150] },
  { dn: 400, nps: '16"', odEN: 406.4, odASME: 406.40, odCUNI: 419.1, teeA: 305, teeB: { 350: 305, 300: 295, 250: 283, 200: 273, 150: 264 }, redH: 356, redB: [350, 300, 250, 200] },
  { dn: 450, nps: '18"', odEN: 457.0, odASME: 457.20, odCUNI: 457.2, teeA: 343, teeB: { 400: 330, 350: 330, 300: 321, 250: 308, 200: 298 }, redH: 381, redB: [400, 350, 300, 250] },
  { dn: 500, nps: '20"', odEN: 508.0, odASME: 508.00, odCUNI: 508.0, teeA: 381, teeB: { 450: 368, 400: 356, 350: 356, 300: 346, 250: 333, 200: 324 }, redH: 508, redB: [450, 400, 350, 300] },
  { dn: 600, nps: '24"', odEN: 610.0, odASME: 609.60, odCUNI: 610.0, teeA: 432, teeB: { 500: 432, 450: 419, 400: 406, 350: 406, 300: 397, 250: 384 }, redH: 508, redB: [500, 450, 400, 350] },
  { dn: 700, nps: '28"', odEN: 711.0, odASME: 711.20, odCUNI: 711.0, teeA: 521, teeB: { 600: 508, 500: 483, 450: 470, 400: 457, 350: 457, 300: 448 }, redH: 610, redB: [600, 500, 450, 400] },
  { dn: 800, nps: '32"', odEN: 813.0, odASME: 812.80, odCUNI: 813.0, teeA: 597, teeB: { 700: 572, 600: 559, 500: 533, 450: 521, 400: 508, 350: 508 }, redH: 610, redB: [700, 600, 500, 450] },
  { dn: 900, nps: '36"', odEN: 914.0, odASME: 914.40, odCUNI: 914.0, teeA: 673, teeB: { 800: 635, 700: 622, 600: 610, 500: 584, 450: 572, 400: 559 }, redH: 610, redB: [800, 700, 600, 500] },
  { dn: 1000, nps: '40"', odEN: 1016.0, odASME: 1016.00, odCUNI: null, teeA: 749, teeB: { 900: 711, 800: 699, 700: 673, 600: 660, 500: 635, 450: 622 }, redH: 610, redB: [900, 800, 700, 600] },
  { dn: 1200, nps: '48"', odEN: 1219.0, odASME: 1219.20, odCUNI: null, teeA: 889, teeB: { 1000: 838, 900: 838, 800: 838, 700: 813, 600: 787, 500: 762 }, redH: 711, redB: [1000, 900, 800, 700] }
];

const GOST_DB = [
  { dn: 15, nps: '1/2"', od: 21.3, teeA: 25, teeB: {}, redH: null, redB: [] },
  { dn: 20, nps: '3/4"', od: 26.8, teeA: 29, teeB: { 15: 29 }, redH: 38, redB: [15] },
  { dn: 25, nps: '1"', od: 32.0, teeA: 38, teeB: { 20: 36, 15: 35 }, redH: 40, redB: [20, 15] },
  { dn: 32, nps: '1-1/4"', od: 38.0, teeA: 48, teeB: { 25: 45, 20: 42 }, redH: 45, redB: [25, 20] },
  { dn: 40, nps: '1-1/2"', od: 45.0, teeA: 55, teeB: { 32: 52, 25: 50 }, redH: 50, redB: [32, 25] },
  { dn: 50, nps: '2"', od: 57.0, teeA: 64, teeB: { 40: 58, 32: 55, 25: 50 }, redH: 50, redB: [40, 32, 25] },
  { dn: 65, nps: '2-1/2"', od: 76.0, teeA: 76, teeB: { 50: 70, 40: 65, 32: 62 }, redH: 60, redB: [50, 40, 32] },
  { dn: 80, nps: '3"', od: 89.0, teeA: 86, teeB: { 65: 80, 50: 76, 40: 70 }, redH: 60, redB: [65, 50, 40] },
  { dn: 100, nps: '4"', od: 108.0, teeA: 105, teeB: { 80: 98, 65: 95, 50: 89 }, redH: 70, redB: [80, 65, 50] },
  { dn: 125, nps: '5"', od: 133.0, teeA: 124, teeB: { 100: 115, 80: 110, 65: 105, 50: 100 }, redH: 90, redB: [100, 80, 65, 50] },
  { dn: 150, nps: '6"', od: 159.0, teeA: 143, teeB: { 125: 135, 100: 125, 80: 120, 65: 115 }, redH: 110, redB: [125, 100, 80, 65] },
  { dn: 200, nps: '8"', od: 219.0, teeA: 178, teeB: { 150: 165, 125: 160, 100: 155, 80: 150 }, redH: 120, redB: [150, 125, 100, 80] },
  { dn: 250, nps: '10"', od: 273.0, teeA: 216, teeB: { 200: 200, 150: 190, 125: 185, 100: 180 }, redH: 130, redB: [200, 150, 125, 100] },
  { dn: 300, nps: '12"', od: 325.0, teeA: 254, teeB: { 250: 240, 200: 225, 150: 215 }, redH: 140, redB: [250, 200, 150] },
  { dn: 350, nps: '14"', od: 377.0, teeA: 279, teeB: { 300: 265, 250: 255, 200: 245 }, redH: 160, redB: [300, 250, 200] },
  { dn: 400, nps: '16"', od: 426.0, teeA: 305, teeB: { 350: 300, 300: 290, 250: 280, 200: 270 }, redH: 180, redB: [350, 300, 250, 200] },
  { dn: 450, nps: '18"', od: 478.0, teeA: null, teeB: {}, redH: 200, redB: [400, 350, 300] },
  { dn: 500, nps: '20"', od: 530.0, teeA: null, teeB: {}, redH: 220, redB: [450, 400, 350, 300] },
  { dn: 600, nps: '24"', od: 630.0, teeA: null, teeB: {}, redH: null, redB: [] }
];

const COPPER_ODS = [15, 18, 22, 28, 35, 42, 54, 64, 76.1, 88.9, 108, 133, 159, 219.1, 267];

const HYD_DB = [
  { id: "HY6L", label: "Ø6L", series: "L (≤315 bar)", od: 6, thread: "M12×1,5", s2: 14 },
  { id: "HY6S", label: "Ø6S", series: "S (≤630 bar)", od: 6, thread: "M14×1,5", s2: 17 },
  { id: "HY8L", label: "Ø8L", series: "L (≤315 bar)", od: 8, thread: "M14×1,5", s2: 17 },
  { id: "HY10L", label: "Ø10L", series: "L (≤315 bar)", od: 10, thread: "M16×1,5", s2: 19 },
  { id: "HY12L", label: "Ø12L", series: "L (≤315 bar)", od: 12, thread: "M18×1,5", s2: 22 },
  { id: "HY16S", label: "Ø16S", series: "S (≤400 bar)", od: 16, thread: "M24×1,5", s2: 30 },
  { id: "HY20S", label: "Ø20S", series: "S (≤400 bar)", od: 20, thread: "M30×2", s2: 36 },
  { id: "HY25S", label: "Ø25S", series: "S (≤400 bar)", od: 25, thread: "M36×2", s2: 46 },
  { id: "HY30S", label: "Ø30S", series: "S (≤400 bar)", od: 30, thread: "M42×2", s2: 50 },
  { id: "HY38S", label: "Ø38S", series: "S (≤315 bar)", od: 38, thread: "M52×2", s2: 60 },
  { id: "HY42L", label: "Ø42L", series: "L (≤160 bar)", od: 42, thread: "M52×2", s2: 60 }
];

export const UNSUPPORTED_META = {
  hydraulic: { cls: "grn", ico: "🔧", title: "НЕМАЄ ПРИВАРНИХ ФІТИНГІВ (DIN 2353)", desc: "Метрична гідравліка EN 10305-4 збирається на 24° обтискних фітингах DIN 2353 / ISO 8434-1 (серії L/S), а не на стикових приварних трійниках чи переходах." },
  copper: { cls: "", ico: "⛔", title: "ПРИВАРНИХ СТИКОВИХ ФІТИНГІВ НЕ ІСНУЄ", desc: "Для мідних труб EN 1057 не випускаються стикові приварні трійники й переходи. Застосовуйте капілярну пайку (EN 1254-1) або прес-фітинги (EN 1254-7)." },
  gost_tee_large: { cls: "amb", ico: "⚠️", title: "ПОЗА ГОСТ 17376-2001 (Б/Ш)", desc: "Безшовні штамповані трійники ГОСТ 17376 закінчуються на DN400 (Ø426 мм). Понад DN400 застосовуються штампозварні ОСТ 36-24." },
  gost_red_large: { cls: "amb", ico: "⚠️", title: "ПОЗА ГОСТ 17378-2001 (Б/Ш)", desc: "Безшовні переходи ГОСТ 17378 закінчуються на DN500 (Ø530 мм). Для DN600+ застосовуються зварні листові переходи ОСТ 36-22." },
  cuni_large: { cls: "amb", ico: "⚠️", title: "ПОЗА DIN 86088 / EEMUA 234", desc: "Серійні суднобудівні фітинги CuNi 90/10 стандартизовані до DN600 (Ø610 мм). Понад DN600 — спецвиготовлення або сідлова врізка." },
  alu_large: { cls: "amb", ico: "⚠️", title: "ПОЗА ASTM B361 / EN 755", desc: "Стандартні приварні алюмінієві фітинги серійно випускаються до DN300." },
  min_size: { cls: "amb", ico: "⚠️", title: "НЕМАЄ МЕНШОГО ДІАМЕТРА D₂", desc: "Обраний діаметр є мінімальним у цьому стандарті. Оберіть більший D₁ або рівнопрохідний режим." }
};

export function getTeeReducerMainList(cat = "tees", mat = "STEEL", std = "EN") {
  if (mat === "COPPER") {
    return COPPER_ODS.map(od => ({
      id: `CU${od}`, label: `Ø${String(od).replace(".", ",")}`, nps: "EN 1057", od, dn: null,
      teeA: null, teeB: {}, redH: null, redB: [], unsupported: "copper"
    }));
  }
  if (mat === "HYD") {
    return HYD_DB.map(h => ({
      id: h.id, label: h.label, nps: h.series, od: h.od, dn: null,
      hyd: h, teeA: null, teeB: {}, redH: null, redB: [], unsupported: "hydraulic"
    }));
  }
  if (mat === "CUNI") {
    return EN_ASME_DB.filter(r => r.odCUNI !== null).map(r => ({
      id: String(r.dn), label: `DN${r.dn}`, nps: r.nps, od: r.odCUNI, dn: r.dn,
      teeA: r.dn <= 600 ? r.teeA : null, teeB: r.dn <= 600 ? r.teeB : {},
      redH: r.dn <= 600 ? r.redH : null, redB: r.dn <= 600 ? r.redB : [],
      unsupported: r.dn > 600 ? "cuni_large" : null
    }));
  }
  if (mat === "ALU") {
    return EN_ASME_DB.filter(r => r.dn <= 600).map(r => ({
      id: String(r.dn), label: `DN${r.dn}`, nps: r.nps, od: r.odEN, dn: r.dn,
      teeA: r.dn <= 300 ? r.teeA : null, teeB: r.dn <= 300 ? r.teeB : {},
      redH: r.dn <= 300 ? r.redH : null, redB: r.dn <= 300 ? r.redB : [],
      unsupported: r.dn > 300 ? "alu_large" : null
    }));
  }
  if (std === "GOST") {
    return GOST_DB.map(r => {
      let unsup = null;
      if (cat === "tees" && r.teeA === null) unsup = "gost_tee_large";
      if (cat === "reducers" && r.redH === null && r.dn > 15) unsup = "gost_red_large";
      return {
        id: String(r.dn), label: `DN${r.dn}`, nps: r.nps, od: r.od, dn: r.dn,
        teeA: r.teeA, teeB: r.teeB, redH: r.redH, redB: r.redB, unsupported: unsup
      };
    });
  }
  return EN_ASME_DB.map(r => ({
    id: String(r.dn), label: `DN${r.dn}`, nps: r.nps,
    od: std === "ASME" ? r.odASME : r.odEN,
    dn: r.dn, teeA: r.teeA, teeB: r.teeB, redH: r.redH, redB: r.redB, unsupported: null
  }));
}

export function resolveTeeReducer({
  cat = "tees",
  teeType = "reducing",
  redType = "concentric",
  std = "EN",
  mat = "STEEL",
  mainId = "125",
  branchId = "100"
} = {}) {
  const list = getTeeReducerMainList(cat, mat, std);
  const main = list.find(x => x.id === String(mainId)) || list.find(x => x.id === "125") || list[Math.min(4, list.length - 1)] || list[0];
  const isTee = cat === "tees";
  let unsupported = main.unsupported;
  let secondList = [];
  let second = null;

  if (!unsupported) {
    if (isTee) {
      const keys = Object.keys(main.teeB || {}).map(Number).sort((a, b) => b - a);
      secondList = keys.map(dn2 => {
        const r2 = list.find(x => x.dn === dn2);
        return { id: String(dn2), dn: dn2, label: `DN${dn2}`, nps: r2 ? r2.nps : "", od: r2 ? r2.od : dn2, C: main.teeB[dn2] };
      });
      if (teeType === "reducing") {
        if (secondList.length === 0) unsupported = "min_size";
        else second = secondList.find(b => b.id === String(branchId)) || secondList[0];
      }
    } else {
      const keys = (main.redB || []).slice().sort((a, b) => b - a);
      secondList = keys.map(dn2 => {
        const r2 = list.find(x => x.dn === dn2);
        return { id: String(dn2), dn: dn2, label: `DN${dn2}`, nps: r2 ? r2.nps : "", od: r2 ? r2.od : dn2, H: main.redH };
      });
      if (secondList.length === 0) unsupported = "min_size";
      else second = secondList.find(b => b.id === String(branchId)) || secondList[0];
    }
  }

  const D1 = main.od;
  const D2 = isTee && teeType === "equal" ? D1 : second ? second.od : D1 * 0.72;
  const A = main.teeA || Math.round(D1 * 0.9);
  const L = 2 * A;
  const C = isTee && teeType === "equal" ? A : second && second.C ? second.C : A;
  const teeH = +(C + D1 * 0.5).toFixed(1);
  const hOut = +Math.max(0, C - D1 * 0.5).toFixed(1);

  const redH = main.redH || Math.round(D1 * 0.85);
  const deltaD = +(Math.max(0, D1 - D2)).toFixed(2);
  const ecc = redType === "eccentric" ? +(deltaD * 0.5).toFixed(2) : 0;
  const coneLen = Math.max(1, redH * 0.68);
  const coneDeg = +(Math.atan((redType === "eccentric" ? deltaD : deltaD * 0.5) / coneLen) * (180 / Math.PI)).toFixed(1);

  let stdLabel = mat === "INOX" ? "EN 10253-4" : "EN 10253-2";
  if (mat === "CUNI") stdLabel = "DIN 86088 / EEMUA";
  else if (mat === "COPPER") stdLabel = "EN 1057";
  else if (mat === "ALU") stdLabel = "ASTM B361";
  else if (mat === "HYD") stdLabel = "EN 10305-4 / DIN 2353";
  else if (std === "ASME") stdLabel = "ASME B16.9";
  else if (std === "GOST") stdLabel = isTee ? "ГОСТ 17376" : "ГОСТ 17378";

  return {
    mat: TR_MAT_MAP[mat] || TR_MATS[0],
    list,
    main,
    second: isTee && teeType === "equal" ? { id: main.id, dn: main.dn, label: main.label, nps: main.nps, od: D1, C: A } : second,
    secondList,
    unsupported,
    unsupportedMeta: unsupported ? UNSUPPORTED_META[unsupported] : null,
    stdLabel,
    D1, D2, A, L, C, teeH, hOut,
    redH, deltaD, ecc, coneDeg
  };
}
