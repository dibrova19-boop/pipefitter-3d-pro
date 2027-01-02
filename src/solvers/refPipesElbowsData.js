/**
 * Чистий інженерний модуль довідника «Труби · Відводи · Заглушки» (суднобудівна база без розділів опалення).
 * Стандарти: EN 10220 / 10253-2, ASME B36.10M / B16.9, ГОСТ 8732 / 17375 / 17379, DIN 86019 CuNiFer, EN 1057 Мідь, EN 10305-4 / DIN 2353 Гідравліка.
 */

export const PIPE_REF_MATS = [
  { id: "STEEL", name: "СТАЛЬ", full: "Сталь (CS)", color: "#F2B705", rho: 7.85, stdLocked: null },
  { id: "INOX", name: "INOX", full: "Нержавійка 304/316L", color: "#38BDF8", rho: 7.95, stdLocked: null },
  { id: "CUNI", name: "CuNi", full: "Куніфер 90/10", color: "#F97316", rho: 8.90, stdLocked: "DIN 86019 / EEMUA 234" },
  { id: "COPPER", name: "МІДЬ", full: "Мідь (Cu EN 1057)", color: "#E05263", rho: 8.94, stdLocked: "EN 1057 / ASTM B88" },
  { id: "ALUM", name: "АЛЮМІНІЙ", full: "Алюміній 6061/5083", color: "#A78BFA", rho: 2.70, stdLocked: "EN 755-8 / ASTM B241" },
  { id: "HYDR", name: "ГІДРАВЛ.", full: "Гідравліка EN 10305", color: "#10B981", rho: 7.85, stdLocked: "EN 10305-4 / DIN 2391" }
];

export const PIPE_REF_MAT_MAP = Object.fromEntries(PIPE_REF_MATS.map(m => [m.id, m]));

export const DN_REF_DB = [
  { dn: 10, nps: '3/8"', od: { EN: 17.2, ASME: 17.15, GOST: 17.0, CUNI: 16.0 }, rad: { EN: [null, 25.0, 35.0], ASME: [null, 38.1, null], GOST: [null, 25.0, null] }, cap: { EN: 25, ASME: 25, GOST: 20 }, inox: true, alu: false, wEN: [1.8, 2.0, 2.3], wINOX: [1.6, 2.0], wGOST: [2.0, 2.5], wCUNI: [[1.0, "DIN PN10"], [1.5, "DIN PN14"], [2.0, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 10S"], [2.31, "SCH 40 (STD)"], [3.20, "SCH 80 (XS)"]] },
  { dn: 15, nps: '1/2"', od: { EN: 21.3, ASME: 21.34, GOST: 21.3, CUNI: 20.0 }, rad: { EN: [null, 28.0, 42.5], ASME: [null, 38.1, null], GOST: [null, 28.0, null] }, cap: { EN: 25, ASME: 25, GOST: 25 }, inox: true, alu: true, wEN: [1.8, 2.0, 2.6, 2.9, 3.2], wINOX: [1.6, 2.0, 2.6], wGOST: [2.0, 2.5, 2.8, 3.2], wCUNI: [[1.0, "DIN PN10"], [1.5, "DIN PN14"], [2.0, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 5S"], [2.11, "SCH 10S"], [2.77, "SCH 40 (STD)"], [3.73, "SCH 80 (XS)"], [4.78, "SCH 160"], [7.47, "XXS"]] },
  { dn: 20, nps: '3/4"', od: { EN: 26.9, ASME: 26.67, GOST: 26.8, CUNI: 25.0 }, rad: { EN: [25.0, 28.5, 57.5], ASME: [null, 38.1, null], GOST: [null, 29.0, null] }, cap: { EN: 25, ASME: 25, GOST: 25 }, inox: true, alu: true, wEN: [2.0, 2.3, 2.6, 2.9, 3.2], wINOX: [1.6, 2.0, 2.6], wGOST: [2.0, 2.5, 2.8, 3.2], wCUNI: [[1.0, "DIN PN10"], [1.5, "DIN PN14"], [2.0, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 5S"], [2.11, "SCH 10S"], [2.87, "SCH 40 (STD)"], [3.91, "SCH 80 (XS)"], [5.56, "SCH 160"], [7.82, "XXS"]] },
  { dn: 25, nps: '1"', od: { EN: 33.7, ASME: 33.40, GOST: 32.0, CUNI: 30.0 }, rad: { EN: [25.0, 38.0, 72.5], ASME: [25.4, 38.1, null], GOST: [null, 38.0, null] }, cap: { EN: 38, ASME: 38, GOST: 25 }, inox: true, alu: true, wEN: [2.3, 2.6, 3.2, 4.0], wINOX: [1.6, 2.0, 2.6], wGOST: [2.5, 3.0, 3.5, 4.0], wCUNI: [[1.5, "DIN PN10/14"], [2.5, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 5S"], [2.77, "SCH 10S"], [3.38, "SCH 40 (STD)"], [4.55, "SCH 80 (XS)"], [6.35, "SCH 160"], [9.09, "XXS"]] },
  { dn: 32, nps: '1-1/4"', od: { EN: 42.4, ASME: 42.16, GOST: 42.0, CUNI: 38.0 }, rad: { EN: [32.0, 47.5, 92.5], ASME: [31.8, 47.6, null], GOST: [null, 48.0, null] }, cap: { EN: 38, ASME: 38, GOST: 28 }, inox: true, alu: true, wEN: [2.6, 3.2, 4.0], wINOX: [1.6, 2.0, 2.6], wGOST: [2.5, 3.0, 3.5, 4.0], wCUNI: [[1.5, "DIN PN10/14"], [2.5, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 5S"], [2.77, "SCH 10S"], [3.56, "SCH 40 (STD)"], [4.85, "SCH 80 (XS)"], [6.35, "SCH 160"], [9.70, "XXS"]] },
  { dn: 40, nps: '1-1/2"', od: { EN: 48.3, ASME: 48.26, GOST: 48.0, CUNI: 44.5 }, rad: { EN: [38.0, 57.0, 107.5], ASME: [38.1, 57.2, null], GOST: [null, 60.0, null] }, cap: { EN: 38, ASME: 38, GOST: 30 }, inox: true, alu: true, wEN: [2.6, 3.2, 4.0], wINOX: [1.6, 2.0, 2.6], wGOST: [2.5, 3.0, 3.5, 4.0], wCUNI: [[1.5, "DIN PN10/14"], [2.5, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 5S"], [2.77, "SCH 10S"], [3.68, "SCH 40 (STD)"], [5.08, "SCH 80 (XS)"], [7.14, "SCH 160"], [10.15, "XXS"]] },
  { dn: 50, nps: '2"', od: { EN: 60.3, ASME: 60.33, GOST: 57.0, CUNI: 57.0 }, rad: { EN: [51.0, 76.0, 135.0], ASME: [50.8, 76.2, null], GOST: [null, 75.0, null] }, cap: { EN: 38, ASME: 38, GOST: 35 }, inox: true, alu: true, wEN: [2.9, 3.6, 4.5], wINOX: [2.0, 2.6, 2.9], wGOST: [3.0, 3.5, 4.0, 5.0], wCUNI: [[1.5, "DIN PN10/14"], [2.5, "EEMUA 16/20b"]], wASME: [[1.65, "SCH 5S"], [2.77, "SCH 10S"], [3.91, "SCH 40 (STD)"], [5.54, "SCH 80 (XS)"], [8.74, "SCH 160"], [11.07, "XXS"]] },
  { dn: 65, nps: '2-1/2"', od: { EN: 76.1, ASME: 73.03, GOST: 76.0, CUNI: 76.1 }, rad: { EN: [63.0, 95.0, 175.0], ASME: [63.5, 95.3, null], GOST: [null, 100.0, null] }, cap: { EN: 38, ASME: 38, GOST: 40 }, inox: true, alu: true, wEN: [2.9, 3.6, 5.0], wINOX: [2.0, 2.6, 2.9], wGOST: [3.0, 3.5, 4.0, 5.0], wCUNI: [[2.0, "DIN PN10/14"], [2.5, "EEMUA 16/20b"]], wASME: [[2.11, "SCH 5S"], [3.05, "SCH 10S"], [5.16, "SCH 40 (STD)"], [7.01, "SCH 80 (XS)"], [9.53, "SCH 160"], [14.02, "XXS"]] },
  { dn: 80, nps: '3"', od: { EN: 88.9, ASME: 88.90, GOST: 89.0, CUNI: 88.9 }, rad: { EN: [76.0, 114.5, 205.0], ASME: [76.2, 114.3, null], GOST: [null, 120.0, null] }, cap: { EN: 51, ASME: 51, GOST: 45 }, inox: true, alu: true, wEN: [3.2, 4.0, 5.6], wINOX: [2.0, 2.6, 3.2], wGOST: [3.5, 4.0, 5.0, 6.0], wCUNI: [[2.0, "DIN PN10"], [2.5, "DIN PN14 / EEMUA"]], wASME: [[2.11, "SCH 5S"], [3.05, "SCH 10S"], [5.49, "SCH 40 (STD)"], [7.62, "SCH 80 (XS)"], [11.13, "SCH 160"], [15.24, "XXS"]] },
  { dn: 100, nps: '4"', od: { EN: 114.3, ASME: 114.30, GOST: 108.0, CUNI: 108.0 }, rad: { EN: [102.0, 152.5, 270.0], ASME: [101.6, 152.4, null], GOST: [null, 150.0, null] }, cap: { EN: 64, ASME: 64, GOST: 55 }, inox: true, alu: true, wEN: [3.6, 4.5, 6.3], wINOX: [2.0, 2.6, 3.6], wGOST: [4.0, 4.5, 5.0, 6.0], wCUNI: [[2.5, "DIN PN10/14"], [3.0, "EEMUA 16/20b"]], wASME: [[2.11, "SCH 5S"], [3.05, "SCH 10S"], [6.02, "SCH 40 (STD)"], [8.56, "SCH 80 (XS)"], [13.49, "SCH 160"], [17.12, "XXS"]] },
  { dn: 125, nps: '5"', od: { EN: 139.7, ASME: 141.30, GOST: 133.0, CUNI: 133.0 }, rad: { EN: [127.0, 190.5, 330.0], ASME: [127.0, 190.5, null], GOST: [null, 190.0, null] }, cap: { EN: 76, ASME: 76, GOST: 65 }, inox: true, alu: true, wEN: [4.0, 5.0, 6.3], wINOX: [2.0, 2.6, 4.0], wGOST: [4.0, 5.0, 6.0, 8.0], wCUNI: [[2.5, "DIN PN10/14"], [3.0, "EEMUA 16/20b"]], wASME: [[2.77, "SCH 5S"], [3.40, "SCH 10S"], [6.55, "SCH 40 (STD)"], [9.53, "SCH 80 (XS)"], [15.88, "SCH 160"], [19.05, "XXS"]] },
  { dn: 150, nps: '6"', od: { EN: 168.3, ASME: 168.28, GOST: 159.0, CUNI: 159.0 }, rad: { EN: [152.0, 228.5, 390.0], ASME: [152.4, 228.6, null], GOST: [null, 225.0, null] }, cap: { EN: 89, ASME: 89, GOST: 75 }, inox: true, alu: true, wEN: [4.5, 5.6, 7.1], wINOX: [2.6, 3.2, 4.5], wGOST: [4.5, 5.0, 6.0, 8.0], wCUNI: [[2.5, "DIN PN10/14"], [3.0, "EEMUA 16b"], [3.5, "EEMUA 20b"]], wASME: [[2.77, "SCH 5S"], [3.40, "SCH 10S"], [7.11, "SCH 40 (STD)"], [10.97, "SCH 80 (XS)"], [18.26, "SCH 160"], [21.95, "XXS"]] },
  { dn: 200, nps: '8"', od: { EN: 219.1, ASME: 219.08, GOST: 219.0, CUNI: 219.1 }, rad: { EN: [203.0, 305.0, 510.0], ASME: [203.2, 304.8, null], GOST: [null, 300.0, null] }, cap: { EN: 102, ASME: 102, GOST: 100 }, inox: true, alu: true, wEN: [6.3, 8.0, 10.0], wINOX: [2.6, 3.2, 4.0], wGOST: [6.0, 7.0, 8.0, 10.0], wCUNI: [[3.0, "DIN PN10"], [3.5, "DIN PN14"], [4.0, "EEMUA 16b"], [4.5, "EEMUA 20b"]], wASME: [[2.77, "SCH 5S"], [3.76, "SCH 10S"], [6.35, "SCH 20"], [7.04, "SCH 30"], [8.18, "SCH 40 (STD)"], [12.70, "SCH 80 (XS)"], [23.01, "SCH 160"], [22.23, "XXS"]] },
  { dn: 250, nps: '10"', od: { EN: 273.0, ASME: 273.05, GOST: 273.0, CUNI: 267.0 }, rad: { EN: [254.0, 381.0, 650.0], ASME: [254.0, 381.0, null], GOST: [null, 375.0, null] }, cap: { EN: 127, ASME: 127, GOST: 125 }, inox: true, alu: true, wEN: [6.3, 8.8, 10.0], wINOX: [3.0, 4.0, 5.0], wGOST: [6.0, 8.0, 10.0], wCUNI: [[3.0, "DIN PN10"], [4.0, "DIN PN14"], [4.5, "EEMUA 16b"], [5.5, "EEMUA 20b"]], wASME: [[3.40, "SCH 5S"], [4.19, "SCH 10S"], [6.35, "SCH 20"], [7.80, "SCH 30"], [9.27, "SCH 40 (STD)"], [12.70, "XS (окремо)"], [15.09, "SCH 80"], [28.58, "SCH 160"], [25.40, "XXS"]] },
  { dn: 300, nps: '12"', od: { EN: 323.9, ASME: 323.85, GOST: 325.0, CUNI: 323.9 }, rad: { EN: [305.0, 457.0, 775.0], ASME: [304.8, 457.2, null], GOST: [null, 450.0, null] }, cap: { EN: 152, ASME: 152, GOST: 150 }, inox: true, alu: true, wEN: [7.1, 8.8, 10.0], wINOX: [3.0, 4.0, 5.0], wGOST: [7.0, 8.0, 10.0], wCUNI: [[4.0, "DIN PN10"], [5.0, "DIN PN14"], [5.5, "EEMUA 16b"], [7.0, "EEMUA 20b"]], wASME: [[3.96, "SCH 5S"], [4.57, "SCH 10S"], [6.35, "SCH 20"], [8.38, "SCH 30"], [9.53, "STD (окремо)"], [10.31, "SCH 40"], [12.70, "XS"], [17.48, "SCH 80"], [33.32, "SCH 160"], [25.40, "XXS"]] },
  { dn: 350, nps: '14"', od: { EN: 355.6, ASME: 355.60, GOST: 377.0, CUNI: 368.0 }, rad: { EN: [356.0, 533.5, null], ASME: [355.6, 533.4, null], GOST: [null, 525.0, null] }, cap: { EN: 165, ASME: 165, GOST: 175 }, inox: true, alu: false, wEN: [8.0, 10.0, 12.5], wINOX: [3.0, 4.0, 5.0], wGOST: [8.0, 10.0, 12.0], wCUNI: [[4.0, "DIN PN10"], [5.5, "DIN PN14"], [6.5, "EEMUA 16b"], [8.0, "EEMUA 20b"]], wASME: [[3.96, "SCH 5S"], [4.78, "SCH 10S"], [6.35, "SCH 10"], [7.92, "SCH 20"], [9.53, "STD (SCH 30)"], [11.13, "SCH 40"], [12.70, "XS"], [19.05, "SCH 80"]] },
  { dn: 400, nps: '16"', od: { EN: 406.4, ASME: 406.40, GOST: 426.0, CUNI: 419.1 }, rad: { EN: [406.0, 609.5, null], ASME: [406.4, 609.6, null], GOST: [null, 600.0, null] }, cap: { EN: 178, ASME: 178, GOST: 200 }, inox: true, alu: false, wEN: [8.8, 10.0, 12.5], wINOX: [3.6, 4.5, 6.0], wGOST: [8.0, 10.0, 12.0], wCUNI: [[4.0, "DIN PN10"], [6.0, "DIN PN14"], [7.0, "EEMUA 16b"], [9.0, "EEMUA 20b"]], wASME: [[4.19, "SCH 5S"], [4.78, "SCH 10S"], [6.35, "SCH 10"], [7.92, "SCH 20"], [9.53, "STD (SCH 30)"], [12.70, "SCH 40 / XS"], [21.44, "SCH 80"]] },
  { dn: 450, nps: '18"', od: { EN: 457.0, ASME: 457.20, GOST: 478.0, CUNI: 457.2 }, rad: { EN: [null, 686.0, null], ASME: [457.2, 685.8, null], GOST: [null, 675.0, null] }, cap: { EN: 203, ASME: 203, GOST: 225 }, inox: true, alu: false, wEN: [10.0, 12.5], wINOX: [4.0, 5.0], wGOST: [10.0, 12.0], wCUNI: [[6.5, "DIN PN10/14"], [8.0, "EEMUA 16b"], [9.5, "EEMUA 20b"]], wASME: [[4.19, "SCH 5S"], [4.78, "SCH 10S"], [6.35, "SCH 10"], [7.92, "SCH 20"], [9.53, "STD"], [11.13, "SCH 30"], [12.70, "XS"], [14.27, "SCH 40"], [23.83, "SCH 80"]] },
  { dn: 500, nps: '20"', od: { EN: 508.0, ASME: 508.00, GOST: 530.0, CUNI: 508.0 }, rad: { EN: [null, 762.0, null], ASME: [508.0, 762.0, null], GOST: [null, 750.0, null] }, cap: { EN: 229, ASME: 229, GOST: 250 }, inox: true, alu: false, wEN: [11.0, 12.5, 14.2], wINOX: [4.0, 5.0, 6.0], wGOST: [10.0, 12.0, 14.0], wCUNI: [[6.5, "DIN PN10/14"], [8.5, "EEMUA 16b"], [11.0, "EEMUA 20b"]], wASME: [[4.78, "SCH 5S"], [5.54, "SCH 10S"], [6.35, "SCH 10"], [9.53, "STD (SCH 20)"], [12.70, "XS (SCH 30)"], [15.09, "SCH 40"], [26.19, "SCH 80"]] },
  { dn: 600, nps: '24"', od: { EN: 610.0, ASME: 609.60, GOST: 630.0, CUNI: 610.0 }, rad: { EN: [null, 914.5, null], ASME: [609.6, 914.4, null], GOST: [null, 900.0, null] }, cap: { EN: 267, ASME: 267, GOST: 300 }, inox: true, alu: false, wEN: [12.5, 14.2, 16.0], wINOX: [4.5, 5.6, 6.3], wGOST: [10.0, 12.0, 14.0], wCUNI: [[9.0, "DIN PN10/14"], [10.5, "EEMUA 16b"], [13.0, "EEMUA 20b"]], wASME: [[5.54, "SCH 5S"], [6.35, "SCH 10S / 10"], [9.53, "STD (SCH 20)"], [12.70, "XS"], [14.27, "SCH 30"], [17.48, "SCH 40"], [30.96, "SCH 80"]] },
  { dn: 700, nps: '28"', od: { EN: 711.0, ASME: 711.20, GOST: 720.0, CUNI: 711.0 }, rad: { EN: [null, 1067.0, null], ASME: [711.2, 1066.8, null], GOST: [null, 1050.0, null] }, cap: { EN: 267, ASME: 267, GOST: 350 }, inox: false, alu: false, wEN: [12.5, 14.2, 16.0], wINOX: [], wGOST: [10.0, 12.0, 14.0, 16.0], wCUNI: [[12.0, "EEMUA 16b"], [15.0, "EEMUA 20b"]], wASME: [[7.92, "SCH 10"], [9.53, "STD"], [12.70, "XS (SCH 20)"], [15.88, "SCH 30"]] },
  { dn: 800, nps: '32"', od: { EN: 813.0, ASME: 812.80, GOST: 820.0, CUNI: 813.0 }, rad: { EN: [null, 1219.0, null], ASME: [812.8, 1219.2, null], GOST: [null, 1200.0, null] }, cap: { EN: 267, ASME: 267, GOST: 400 }, inox: false, alu: false, wEN: [12.5, 14.2, 16.0, 17.5], wINOX: [], wGOST: [10.0, 12.0, 14.0, 16.0], wCUNI: [[13.5, "EEMUA 16b"], [17.0, "EEMUA 20b"]], wASME: [[7.92, "SCH 10"], [9.53, "STD"], [12.70, "XS (SCH 20)"], [15.88, "SCH 30"], [17.48, "SCH 40"]] },
  { dn: 900, nps: '36"', od: { EN: 914.0, ASME: 914.40, GOST: 920.0, CUNI: 914.0 }, rad: { EN: [null, 1372.0, null], ASME: [914.4, 1371.6, null], GOST: [null, 1350.0, null] }, cap: { EN: 267, ASME: 267, GOST: 450 }, inox: false, alu: false, wEN: [12.5, 14.2, 16.0, 20.0], wINOX: [], wGOST: [12.0, 14.0, 16.0], wCUNI: [[15.5, "EEMUA 16b"], [19.0, "EEMUA 20b"]], wASME: [[7.92, "SCH 10"], [9.53, "STD"], [12.70, "XS (SCH 20)"], [15.88, "SCH 30"], [19.05, "SCH 40"]] },
  { dn: 1000, nps: '40"', od: { EN: 1016.0, ASME: 1016.00, GOST: 1020.0, CUNI: null }, rad: { EN: [null, 1524.0, null], ASME: [1016.0, 1524.0, null], GOST: [null, 1500.0, null] }, cap: { EN: 305, ASME: 305, GOST: 500 }, inox: false, alu: false, wEN: [14.2, 16.0, 20.0], wINOX: [], wGOST: [12.0, 14.0, 16.0, 18.0], wCUNI: [], wASME: [[9.53, "STD"], [12.70, "XS"], [15.88, "SCH 30"]] },
  { dn: 1200, nps: '48"', od: { EN: 1219.0, ASME: 1219.20, GOST: 1220.0, CUNI: null }, rad: { EN: [null, 1829.0, null], ASME: [1219.2, 1828.8, null], GOST: [null, 1800.0, null] }, cap: { EN: 343, ASME: 343, GOST: 600 }, inox: false, alu: false, wEN: [16.0, 17.5, 20.0], wINOX: [], wGOST: [14.0, 16.0, 18.0, 20.0], wCUNI: [], wASME: [[9.53, "STD"], [12.70, "XS"]] },
  { dn: 1400, nps: '56"', od: { EN: null, ASME: null, GOST: 1420.0, CUNI: null }, rad: { EN: [null, null, null], ASME: [null, null, null], GOST: [null, 2100.0, null] }, cap: { EN: null, ASME: null, GOST: 700 }, inox: false, alu: false, wEN: [], wINOX: [], wGOST: [16.0, 18.7, 21.6, 25.8], wCUNI: [], wASME: [] }
];

export const COPPER_REF_DB = [
  { id: "CU10", label: "Ø10", sub: "EN 1057", od: 10.0, walls: [1.0] },
  { id: "CU12", label: "Ø12", sub: "EN 1057", od: 12.0, walls: [1.0] },
  { id: "CU15", label: "Ø15", sub: "EN 1057", od: 15.0, walls: [1.0, 1.2] },
  { id: "CU18", label: "Ø18", sub: "EN 1057", od: 18.0, walls: [1.0, 1.2] },
  { id: "CU22", label: "Ø22", sub: "EN 1057", od: 22.0, walls: [1.0, 1.2, 1.5] },
  { id: "CU28", label: "Ø28", sub: "EN 1057", od: 28.0, walls: [1.2, 1.5] },
  { id: "CU35", label: "Ø35", sub: "EN 1057", od: 35.0, walls: [1.2, 1.5] },
  { id: "CU42", label: "Ø42", sub: "EN 1057", od: 42.0, walls: [1.2, 1.5] },
  { id: "CU54", label: "Ø54", sub: "EN 1057", od: 54.0, walls: [1.5, 2.0] },
  { id: "CU64", label: "Ø64", sub: "EN 1057", od: 64.0, walls: [2.0] },
  { id: "CU76", label: "Ø76,1", sub: "EN 1057", od: 76.1, walls: [2.0] },
  { id: "CU88", label: "Ø88,9", sub: "EN 1057", od: 88.9, walls: [2.0] },
  { id: "CU108", label: "Ø108", sub: "EN 1057", od: 108.0, walls: [2.5] },
  { id: "CU133", label: "Ø133", sub: "EN 1057", od: 133.0, walls: [2.5, 3.0] },
  { id: "CU159", label: "Ø159", sub: "EN 1057", od: 159.0, walls: [3.0] },
  { id: "CU219", label: "Ø219", sub: "EN 1057", od: 219.0, walls: [3.0] },
  { id: "CU267", label: "Ø267", sub: "EN 1057", od: 267.0, walls: [3.0] }
];

export const HYD_REF_DB = [
  { id: "HY6", label: "Ø6", sub: "L / S", od: 6.0, sw: 14, thread: "M12×1,5", walls: [[1.0, "Серія L (≤315 bar)"], [1.5, "Серія S (≤630 bar)"]] },
  { id: "HY8", label: "Ø8", sub: "L / S", od: 8.0, sw: 17, thread: "M14×1,5", walls: [[1.0, "Серія L"], [1.5, "Серія L/S"], [2.0, "Серія S"]] },
  { id: "HY10", label: "Ø10", sub: "L / S", od: 10.0, sw: 19, thread: "M16×1,5", walls: [[1.0, "Серія L"], [1.5, "Серія L/S"], [2.0, "Серія S"]] },
  { id: "HY12", label: "Ø12", sub: "L / S", od: 12.0, sw: 22, thread: "M18×1,5", walls: [[1.5, "Серія L"], [2.0, "Серія L/S"], [2.5, "Серія S"]] },
  { id: "HY15", label: "Ø15", sub: "L", od: 15.0, sw: 27, thread: "M22×1,5", walls: [[1.5, "Серія L"], [2.0, "Серія L"]] },
  { id: "HY16", label: "Ø16", sub: "S", od: 16.0, sw: 30, thread: "M24×1,5", walls: [[2.0, "Серія S"], [2.5, "Серія S"], [3.0, "Серія S"]] },
  { id: "HY18", label: "Ø18", sub: "L", od: 18.0, sw: 32, thread: "M26×1,5", walls: [[1.5, "Серія L"], [2.0, "Серія L"]] },
  { id: "HY20", label: "Ø20", sub: "S", od: 20.0, sw: 36, thread: "M30×2", walls: [[2.0, "Серія S"], [2.5, "Серія S"], [3.0, "Серія S"]] },
  { id: "HY22", label: "Ø22", sub: "L", od: 22.0, sw: 36, thread: "M30×2", walls: [[2.0, "Серія L"], [2.5, "Серія L"]] },
  { id: "HY25", label: "Ø25", sub: "S", od: 25.0, sw: 46, thread: "M36×2", walls: [[2.5, "Серія S"], [3.0, "Серія S"], [4.0, "Серія S"]] },
  { id: "HY28", label: "Ø28", sub: "L", od: 28.0, sw: 41, thread: "M36×2", walls: [[2.0, "Серія L"], [2.5, "Серія L"], [3.0, "Серія L"]] },
  { id: "HY30", label: "Ø30", sub: "S", od: 30.0, sw: 50, thread: "M42×2", walls: [[3.0, "Серія S"], [4.0, "Серія S"], [5.0, "Серія S"]] },
  { id: "HY35", label: "Ø35", sub: "L", od: 35.0, sw: 50, thread: "M45×2", walls: [[2.5, "Серія L"], [3.0, "Серія L"]] },
  { id: "HY38", label: "Ø38", sub: "S", od: 38.0, sw: 60, thread: "M52×2", walls: [[3.0, "Серія S"], [4.0, "Серія S"], [5.0, "Серія S"]] },
  { id: "HY42", label: "Ø42", sub: "L", od: 42.0, sw: 60, thread: "M52×2", walls: [[3.0, "Серія L"], [4.0, "Серія L"]] }
];

const ELBOW_STD_LBL = { EN: "EN 10253-2", ASME: "ASME B16.9", GOST: "ГОСТ 17375" };
const CAP_STD_LBL = { EN: "EN 10253-2 Еліптична", ASME: "ASME B16.9 Cap", GOST: "ГОСТ 17379 Еліптична" };
const fmt1 = v => Number(v).toFixed(1).replace(".", ",");

export function getRefPipeList(mat = "STEEL", std = "EN") {
  if (mat === "COPPER") {
    return COPPER_REF_DB.map(c => ({
      id: c.id, label: c.label, sub: c.sub, od: c.od, dn: null,
      walls: c.walls.map(s => ({ lbl: `EN 1057 × ${fmt1(s)}`, s })),
      rads: { "2D": null, "3D": Math.round(c.od * 1.5 * 10) / 10, "5D": null },
      capH: Math.max(12, Math.round(c.od * 0.65))
    }));
  }
  if (mat === "HYDR") {
    return HYD_REF_DB.map(h => ({
      id: h.id, label: h.label, sub: h.sub, od: h.od, dn: null, sw: h.sw, thread: h.thread,
      walls: h.walls.map(([s, tag]) => ({ lbl: `EN 10305-4 × ${fmt1(s)} (${tag})`, s })),
      rads: { "2D": null, "3D": Math.round(h.od * 2.0 * 10) / 10, "5D": null },
      capH: Math.max(14, Math.round(h.od * 0.9 + 6))
    }));
  }

  const list = [];
  for (const row of DN_REF_DB) {
    if (mat === "INOX" && !row.inox) continue;
    if (mat === "ALUM" && !row.alu) continue;
    const od = mat === "CUNI" ? row.od.CUNI : mat === "ALUM" ? row.od.EN : row.od[std];
    if (!od) continue;

    let walls = [];
    if (mat === "CUNI") {
      walls = row.wCUNI.map(([s, tag]) => ({ lbl: `${tag} × ${fmt1(s)}`, s }));
    } else if (mat === "INOX") {
      if (std === "ASME") {
        walls = row.wASME
          .filter(([, t]) => t.includes("S") || t.includes("STD") || t.includes("40") || t.includes("80"))
          .slice(0, 4)
          .map(([s, tag]) => ({ lbl: `${tag.replace(" (STD)", "S").replace(" (XS)", "S")} (B36.19M)`, s }));
      } else if (std === "GOST") {
        walls = row.wINOX.map(s => ({ lbl: `ГОСТ 9941 × ${fmt1(s)}`, s }));
      } else {
        walls = row.wINOX.map(s => ({ lbl: `ISO 1127 × ${fmt1(s)}`, s }));
      }
    } else if (mat === "ALUM") {
      walls = row.wEN.map(s => ({ lbl: `EN 755-8 × ${fmt1(s)}`, s }));
    } else {
      if (std === "ASME") walls = row.wASME.map(([s, tag]) => ({ lbl: tag, s }));
      else if (std === "GOST") walls = row.wGOST.map(s => ({ lbl: `${row.dn >= 700 ? "ГОСТ 10704" : "ГОСТ 8732"} × ${fmt1(s)}`, s }));
      else walls = row.wEN.map(s => ({ lbl: `EN 10220 × ${fmt1(s)}`, s }));
    }
    if (!walls.length) walls = [{ lbl: "Стандарт × 3,0", s: 3.0 }];

    const stdKey = mat === "CUNI" || mat === "ALUM" ? "EN" : std;
    const rArr = row.rad[stdKey] || row.rad.EN;
    const capH = row.cap[stdKey] || row.cap.EN || Math.round(od * 0.5);

    list.push({
      id: String(row.dn),
      label: `DN${row.dn}`,
      sub: `NPS ${row.nps}`,
      od,
      dn: row.dn,
      walls,
      rads: { "2D": rArr[0], "3D": rArr[1], "5D": rArr[2] },
      capH
    });
  }
  return list;
}

export function getWallStdLabel(mat, std, dn) {
  if (mat === "CUNI") return "DIN 86019 / EEMUA 234";
  if (mat === "COPPER") return "EN 1057";
  if (mat === "HYDR") return "EN 10305-4 / DIN 2391";
  if (mat === "ALUM") return "EN 755-8 / ASTM B241";
  if (mat === "INOX") return std === "ASME" ? "ASME B36.19M" : std === "GOST" ? "ГОСТ 9941" : "ISO 1127";
  if (std === "ASME") return "ASME B36.10M";
  if (std === "GOST") return dn && dn >= 700 ? "ГОСТ 10704" : "ГОСТ 8732";
  return "EN 10220";
}

export function resolvePipeElbowCap({ mat = "STEEL", std = "EN", sizeId = "100", wallIdx = 0, radType = "3D", hydClrMult = 2 } = {}) {
  const matInfo = PIPE_REF_MAT_MAP[mat] || PIPE_REF_MATS[0];
  const list = getRefPipeList(mat, std);
  const item = list.find(x => x.id === String(sizeId)) || list.find(x => x.id === "100") || list[0];
  const wIdx = Math.max(0, Math.min(wallIdx, item.walls.length - 1));
  const wallObj = item.walls[wIdx];
  const s = wallObj.s;
  const od = item.od;
  const idMm = Math.max(0.5, od - 2 * s);

  // Маса 1 м (кг/м): π · s · (OD - s) · rho / 1000
  const weightKgM = (Math.PI * s * (od - s) * matInfo.rho) / 1000;
  // Внутрішній об'єм (л/м): π · (ID/2)² / 1000
  const volLM = (Math.PI * (idMm * 0.5) * (idMm * 0.5)) / 1000;
  // Зовнішня площа пофарбування (м²/м)
  const areaM2M = (Math.PI * od) / 1000;

  let activeRadType = radType;
  let R = item.rads[activeRadType];
  if (!R) {
    activeRadType = "3D";
    R = item.rads["3D"] || Math.round(od * 1.5);
  }
  if (mat === "HYDR") {
    R = Math.round(od * hydClrMult * 10) / 10;
  }

  // Дуги 90° відводу
  const arcOut = (Math.PI / 2) * (R + od * 0.5);
  const arcMid = (Math.PI / 2) * R;
  const arcIn = (Math.PI / 2) * Math.max(0, R - od * 0.5);

  return {
    matInfo,
    item,
    list,
    wallIdx: wIdx,
    wallObj,
    od,
    s,
    idMm: +idMm.toFixed(2),
    weightKgM: +weightKgM.toFixed(2),
    volLM: +volLM.toFixed(2),
    areaM2M: +areaM2M.toFixed(3),
    radType: activeRadType,
    R,
    arcOut: +arcOut.toFixed(1),
    arcMid: +arcMid.toFixed(1),
    arcIn: +arcIn.toFixed(1),
    capH: item.capH,
    wallStdLabel: getWallStdLabel(mat, std, item.dn),
    elbowStdLabel: mat === "HYDR" ? "EN 10305-4 (Гнуття)" : mat === "CUNI" ? "DIN 86019 / EEMUA" : (ELBOW_STD_LBL[std] || ELBOW_STD_LBL.EN),
    capStdLabel: mat === "HYDR" ? "DIN 2353 Заглушка VKA" : (CAP_STD_LBL[std] || CAP_STD_LBL.EN)
  };
}
