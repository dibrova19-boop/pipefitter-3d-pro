import { getGlobalState, subscribeGlobalState } from "../core/state.js";

/**
 * Візуальне суднобудівне головне меню PipeFitter 3D Pro (сітка плиток 2×N + візуальні підменю).
 * - 12 чистих суднобудівних плиток без «Опалення» і побутових конвертерів.
 * - Підменю «Обводи 2D» та «Просторові 3D» із вкладками «Зварний | Гнутий» та 2 колонками схем (без дублювання).
 * - Підменю «Розгортки» (сітка 3×4) та «Інструменти» (сітка 3×2).
 * - Точне збереження та відновлення позиції скролу і активного підменю при поверненні через ‹.
 */

// Збережений стан навігації меню між переходами в модулі (не скидається при натисканні ‹)
const menuNavState = {
  view: "main", // main | offsets2d | rolling3d | patterns | tools
  offsets2dTab: "welded", // welded | bent
  rolling3dTab: "welded", // welded | bent
  scrollByView: {
    main: 0,
    offsets2d: 0,
    rolling3d: 0,
    patterns: 0,
    tools: 0
  }
};

/**
 * Чисті векторні CAD-ілюстрації вузлів для плиток меню (офлайн SVG).
 */
const CAD_ICONS = {
  route3d: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-st" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dbe4ef"/><stop offset="50%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient>
        <linearGradient id="g-gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5c542"/><stop offset="100%" stop-color="#b47b08"/></linearGradient>
        <linearGradient id="g-bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
      </defs>
      <path d="M14 54 L46 54 Q56 54 56 44 L56 26 Q56 16 66 16 L104 16" fill="none" stroke="url(#g-st)" stroke-width="8" stroke-linecap="round"/>
      <path d="M22 62 L54 62 Q64 62 64 52 L64 34 Q64 24 74 24 L108 24" fill="none" stroke="url(#g-bl)" stroke-width="6.5" stroke-linecap="round" opacity="0.9"/>
      <path d="M10 46 L38 46 Q48 46 48 36 L48 18 Q48 8 58 8 L96 8" fill="none" stroke="url(#g-gd)" stroke-width="6.5" stroke-linecap="round" opacity="0.92"/>
      <circle cx="104" cy="16" r="3" fill="#0b1220" stroke="#e2e8f0" stroke-width="1.2"/>
      <circle cx="108" cy="24" r="2.6" fill="#0b1220" stroke="#7dd3fc" stroke-width="1.1"/>
      <circle cx="96" cy="8" r="2.6" fill="#0b1220" stroke="#fde047" stroke-width="1.1"/>
    </svg>`,

  offsets2d: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <path d="M14 56 L34 56 Q46 56 54 46 L68 28 Q76 18 88 18 L106 18" fill="none" stroke="#94a3b8" stroke-width="11" stroke-linecap="butt"/>
      <path d="M34 56 Q46 56 54 46" fill="none" stroke="#d99b00" stroke-width="11"/>
      <path d="M68 28 Q76 18 88 18" fill="none" stroke="#0057b7" stroke-width="11"/>
      <path d="M14 56 L34 56 Q46 56 54 46 L68 28 Q76 18 88 18 L106 18" fill="none" stroke="#f8fafc" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>
      <line x1="18" y1="18" x2="18" y2="56" stroke="#f05a5b" stroke-width="1.3"/>
      <text x="23" y="40" fill="#f05a5b" font-family="JetBrains Mono,monospace" font-size="10" font-weight="800">H</text>
      <text x="86" y="48" fill="#60a5fa" font-family="JetBrains Mono,monospace" font-size="10" font-weight="800">α°</text>
    </svg>`,

  rolling3d: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <polygon points="24,20 78,20 98,10 44,10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.65"/>
      <polygon points="24,60 78,60 98,50 44,50" fill="rgba(56,189,248,0.05)" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/>
      <line x1="24" y1="20" x2="24" y2="60" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/>
      <line x1="98" y1="10" x2="98" y2="50" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/>
      <path d="M12 60 L26 60 Q38 60 46 50 L74 22 Q82 14 94 14 L108 14" fill="none" stroke="#b8c4d2" stroke-width="10" stroke-linecap="round"/>
      <path d="M26 60 Q38 60 46 50" fill="none" stroke="#d99b00" stroke-width="10"/>
      <path d="M74 22 Q82 14 94 14" fill="none" stroke="#0057b7" stroke-width="10"/>
      <text x="58" y="69" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="800">A×H×B</text>
    </svg>`,

  elbowCut: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <path d="M30 62 A 44 44 0 0 1 74 18" fill="none" stroke="#0057b7" stroke-width="18" opacity="0.88"/>
      <path d="M30 62 A 44 44 0 0 1 56 22" fill="none" stroke="#d99b00" stroke-width="18"/>
      <line x1="48" y1="10" x2="68" y2="36" stroke="#f8fafc" stroke-width="2" stroke-dasharray="4 2"/>
      <path d="M30 62 A 44 44 0 0 1 74 18" fill="none" stroke="#f8fafc" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.65"/>
      <text x="84" y="48" fill="#f5b041" font-family="JetBrains Mono,monospace" font-size="11" font-weight="900">α°</text>
    </svg>`,

  reducerCut: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <polygon points="18,16 32,16 64,26 64,48 32,58 18,58" fill="#d99b00" fill-opacity="0.85" stroke="#e2e8f0" stroke-width="1.4"/>
      <polygon points="64,26 88,30 102,30 102,44 88,44 64,48" fill="#0057b7" fill-opacity="0.82" stroke="#93c5fd" stroke-width="1.3"/>
      <line x1="64" y1="12" x2="64" y2="62" stroke="#f8fafc" stroke-width="1.8" stroke-dasharray="4 2"/>
      <text x="64" y="71" text-anchor="middle" fill="#fde047" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="800">DN → Ø</text>
    </svg>`,

  patterns: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <rect x="14" y="42" width="92" height="22" rx="2" fill="#94a3b8" fill-opacity="0.45" stroke="#cbd5e1" stroke-width="1.5"/>
      <path d="M46 10 L74 10 L74 44 Q60 52 46 44 Z" fill="#d99b00" fill-opacity="0.85" stroke="#fde047" stroke-width="1.5"/>
      <path d="M18 60 Q36 52 54 60 T90 60" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="92" y="24" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="10" font-weight="900">1:1</text>
    </svg>`,

  flange: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <circle cx="44" cy="37" r="26" fill="#94a3b8" fill-opacity="0.32" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="44" cy="37" r="19" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2"/>
      <circle cx="44" cy="37" r="11" fill="#0d1829" stroke="#e2e8f0" stroke-width="1.6"/>
      <circle cx="44" cy="18" r="2.3" fill="#0d1829" stroke="#f5b041" stroke-width="1.2"/>
      <circle cx="44" cy="56" r="2.3" fill="#0d1829" stroke="#f5b041" stroke-width="1.2"/>
      <circle cx="25" cy="37" r="2.3" fill="#0d1829" stroke="#f5b041" stroke-width="1.2"/>
      <circle cx="63" cy="37" r="2.3" fill="#0d1829" stroke="#f5b041" stroke-width="1.2"/>
      <polygon points="82,15 92,15 92,24 106,28 106,46 92,50 92,59 82,59" fill="#b8c4d2" fill-opacity="0.72" stroke="#e2e8f0" stroke-width="1.4"/>
    </svg>`,

  pipesElbows: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <circle cx="34" cy="38" r="21" fill="#94a3b8" fill-opacity="0.34" stroke="#cbd5e1" stroke-width="2.2"/>
      <circle cx="34" cy="38" r="14" fill="#0d1829" stroke="#94a3b8" stroke-width="1.4"/>
      <line x1="48" y1="38" x2="55" y2="38" stroke="#f5b041" stroke-width="2"/>
      <path d="M68 58 A 32 32 0 0 1 100 26" fill="none" stroke="#b8c4d2" stroke-width="14"/>
      <path d="M68 58 A 32 32 0 0 1 100 26" fill="none" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="3 2"/>
    </svg>`,

  teesReducers: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <rect x="14" y="38" width="54" height="20" rx="2" fill="#b8c4d2" fill-opacity="0.7" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="33" y="16" width="16" height="24" rx="1" fill="#0057b7" fill-opacity="0.75" stroke="#93c5fd" stroke-width="1.4"/>
      <polygon points="78,22 86,22 104,31 110,31 110,49 104,49 86,58 78,58" fill="#b8c4d2" fill-opacity="0.6" stroke="#cbd5e1" stroke-width="1.4"/>
    </svg>`,

  threadsKeys: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <polygon points="22,22 36,22 36,52 22,52" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.4"/>
      <path d="M36 27 L44 23 L50 27 L56 23 L62 27 L68 23 L74 27 L80 23 L86 27 L92 25 L92 49 L86 47 L80 51 L74 47 L68 51 L62 47 L56 51 L50 47 L44 51 L36 47 Z" fill="#cbd5e1" fill-opacity="0.82" stroke="#f8fafc" stroke-width="1.3"/>
      <polygon points="98,20 110,27 110,47 98,54 86,47 86,27" fill="none" stroke="#f5b041" stroke-width="1.6" opacity="0.85"/>
    </svg>`,

  branchPipe: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <rect x="14" y="40" width="92" height="22" rx="2" fill="#94a3b8" fill-opacity="0.55" stroke="#e2e8f0" stroke-width="1.4"/>
      <path d="M46 12 L74 12 L74 42 Q60 50 46 42 Z" fill="#d99b00" fill-opacity="0.88" stroke="#fde047" stroke-width="1.4"/>
    </svg>`,

  branchElbow: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <path d="M22 62 A 42 42 0 0 1 64 20" fill="none" stroke="#94a3b8" stroke-width="18"/>
      <path d="M52 12 L72 12 L68 38 L52 36 Z" fill="#d99b00" stroke="#fde047" stroke-width="1.3"/>
    </svg>`,

  miter: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <path d="M22 60 L40 60 L64 44 L82 20 L82 10" fill="none" stroke="#b8c4d2" stroke-width="16" stroke-linejoin="miter"/>
      <line x1="36" y1="50" x2="46" y2="66" stroke="#f5b041" stroke-width="1.8"/>
      <line x1="58" y1="36" x2="72" y2="50" stroke="#f5b041" stroke-width="1.8"/>
      <line x1="72" y1="18" x2="90" y2="24" stroke="#f5b041" stroke-width="1.8"/>
    </svg>`,

  tools: `
    <svg viewBox="0 0 120 74" class="tile-cad-svg" aria-hidden="true">
      <rect x="22" y="12" width="34" height="50" rx="5" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8"/>
      <rect x="28" y="18" width="22" height="10" rx="2" fill="#38bdf8" fill-opacity="0.35"/>
      <circle cx="31" cy="36" r="2.2" fill="#e2e8f0"/><circle cx="39" cy="36" r="2.2" fill="#e2e8f0"/><circle cx="47" cy="36" r="2.2" fill="#f5b041"/>
      <circle cx="31" cy="45" r="2.2" fill="#e2e8f0"/><circle cx="39" cy="45" r="2.2" fill="#e2e8f0"/><circle cx="47" cy="45" r="2.2" fill="#f5b041"/>
      <circle cx="31" cy="54" r="2.2" fill="#e2e8f0"/><circle cx="39" cy="54" r="2.2" fill="#e2e8f0"/><circle cx="47" cy="54" r="2.2" fill="#38c172"/>
      <circle cx="84" cy="37" r="16" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="6 4"/>
      <circle cx="84" cy="37" r="6" fill="#0d1829" stroke="#f5b041" stroke-width="2"/>
    </svg>`,

  // Схеми підменю 2D та 3D
  wSpool: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M12 52 L32 52 Q44 52 52 42 L68 24 Q76 14 88 14 L108 14" fill="none" stroke="#b8c4d2" stroke-width="10"/>
      <path d="M32 52 Q44 52 52 42" fill="none" stroke="#d99b00" stroke-width="10"/>
      <path d="M68 24 Q76 14 88 14" fill="none" stroke="#0057b7" stroke-width="10"/>
      <text x="60" y="65" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α, H | A, H</text>
    </svg>`,

  wS0: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M16 52 L42 52 Q58 52 60 35 Q62 18 78 18 L104 18" fill="none" stroke="#b8c4d2" stroke-width="10"/>
      <path d="M42 52 Q58 52 60 35" fill="none" stroke="#d99b00" stroke-width="10"/>
      <path d="M60 35 Q62 18 78 18" fill="none" stroke="#0057b7" stroke-width="10"/>
      <text x="60" y="65" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">S=0 | S=0 +90°</text>
    </svg>`,

  wStype: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M14 54 L34 54 Q46 54 54 44 L70 24 Q78 16 90 18" fill="none" stroke="#b8c4d2" stroke-width="10"/>
      <path d="M34 54 Q46 54 54 44" fill="none" stroke="#d99b00" stroke-width="10"/>
      <circle cx="88" cy="18" r="8" fill="#0057b7" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="88" cy="18" r="4.2" fill="#0d1829"/>
      <text x="60" y="66" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">+90° у +Z</text>
    </svg>`,

  wTurn90: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M16 54 L40 54 Q52 54 62 44 L76 30 Q84 22 84 10" fill="none" stroke="#b8c4d2" stroke-width="10"/>
      <path d="M40 54 Q52 54 62 44" fill="none" stroke="#d99b00" stroke-width="10"/>
      <path d="M76 30 Q84 22 84 10" fill="none" stroke="#0057b7" stroke-width="10"/>
      <text x="60" y="66" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α+β=90°</text>
    </svg>`,

  bSpool: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M12 52 L34 52 C48 52 50 44 60 33 C70 22 72 14 86 14 L108 14" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round"/>
      <text x="60" y="65" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α, H | A, H</text>
    </svg>`,

  bZ90: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M14 54 L38 54 C52 54 56 44 74 22" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round"/>
      <circle cx="80" cy="18" r="8" fill="#0284c7" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="80" cy="18" r="4.2" fill="#0d1829"/>
      <text x="60" y="66" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α, H | A, H</text>
    </svg>`,

  bTurn90: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <path d="M16 54 L42 54 C56 54 64 46 74 34 C82 24 84 18 84 10" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round"/>
      <text x="60" y="66" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α, H | A, H</text>
    </svg>`,

  rollPar: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <rect x="24" y="14" width="68" height="38" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.55"/>
      <path d="M12 52 L30 52 Q42 52 50 42 L72 22 Q80 14 92 14 L108 14" fill="none" stroke="#b8c4d2" stroke-width="9"/>
      <path d="M30 52 Q42 52 50 42" fill="none" stroke="#d99b00" stroke-width="9"/>
      <path d="M72 22 Q80 14 92 14" fill="none" stroke="#0057b7" stroke-width="9"/>
      <text x="60" y="65" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α,H,B | A,H,B</text>
    </svg>`,

  rollUp: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <rect x="24" y="14" width="68" height="38" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.55"/>
      <path d="M12 52 L32 52 Q44 52 54 42 L74 26 Q84 18 84 8" fill="none" stroke="#b8c4d2" stroke-width="9"/>
      <path d="M32 52 Q44 52 54 42" fill="none" stroke="#d99b00" stroke-width="9"/>
      <path d="M74 26 Q84 18 84 8" fill="none" stroke="#22c55e" stroke-width="9"/>
      <text x="60" y="65" text-anchor="middle" fill="#38c172" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">Вихід +Y (90°)</text>
    </svg>`,

  rollSide: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <rect x="24" y="14" width="68" height="38" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.55"/>
      <path d="M12 52 L32 52 Q44 52 54 42 L78 24" fill="none" stroke="#b8c4d2" stroke-width="9"/>
      <path d="M32 52 Q44 52 54 42" fill="none" stroke="#d99b00" stroke-width="9"/>
      <circle cx="82" cy="22" r="7.5" fill="#0057b7" stroke="#e2e8f0" stroke-width="1.4"/>
      <circle cx="82" cy="22" r="3.8" fill="#0d1829"/>
      <text x="60" y="65" text-anchor="middle" fill="#60a5fa" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">Вихід -Z (90°)</text>
    </svg>`,

  rollBent: `
    <svg viewBox="0 0 120 70" class="tile-cad-svg" aria-hidden="true">
      <rect x="24" y="14" width="68" height="38" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 2" opacity="0.55"/>
      <path d="M12 52 L34 52 C48 52 52 44 62 32 C72 20 76 14 90 14 L108 14" fill="none" stroke="#38bdf8" stroke-width="9" stroke-linecap="round"/>
      <text x="60" y="65" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">α, H, B + R</text>
    </svg>`
};

// 11 головних суднобудівних плиток (сітка 2×N, без «Опалення» і побутових конвертерів)
const MAIN_TILES = [
  { kind: "nav", id: "pipe-route-3d", title: "3D-траса · Пачка", sub: "Модуль №5 · M×N", icon: "route3d", accent: "gold" },
  { kind: "sub", view: "offsets2d", title: "Обводи 2D", sub: "Зварні · Гнуті", icon: "offsets2d", accent: "sky" },
  { kind: "sub", view: "rolling3d", title: "Просторові 3D", sub: "Rolling A×H×B", icon: "rolling3d", accent: "sky" },
  { kind: "nav", id: "w-elbow", title: "Порізка відводу", sub: "Дуги 0–90° · 37,5°", icon: "elbowCut" },
  { kind: "nav", id: "w-reducer-cut", title: "Порізка переходу", sub: "Зріз DN · Коло O", icon: "reducerCut" },
  { kind: "sub", view: "patterns", title: "Розгортки 1:1", sub: "Врізки · Сегменти", icon: "patterns" },
  { kind: "nav", id: "ref-flange", title: "Фланцевий вузол", sub: "EN · ASME · ГОСТ", icon: "flange" },
  { kind: "nav", id: "ref-pipes-elbows", title: "Труби · Відводи", sub: "Сталь · INOX · CuNi", icon: "pipesElbows" },
  { kind: "nav", id: "ref-tees-reducers", title: "Трійники · Переходи", sub: "3D/2D · Стандарти", icon: "teesReducers" },
  { kind: "nav", id: "ref-threads-wrenches", title: "Різьби та ключі", sub: "M · G/R · NPT · SW", icon: "threadsKeys" },
  { kind: "sub", view: "tools", title: "Інструменти", sub: "Калькулятор · Проєкти", icon: "tools" }
];

// Підменю «Обводи 2D» — по ОДНІЙ картці на кожну об'єднану пару вкладок
const OFFSETS_2D_ITEMS = {
  welded: [
    { id: "w-spool-alpha", title: "S-обвід із котушкою", sub: "Вкладки α, H | A, H", icon: "wSpool" },
    { id: "w-s0", title: "S-обвід впритул", sub: "Вкладки S=0 | S=0 +90°", icon: "wS0" },
    { id: "w-stype", title: "Котушка + 90° у +Z", sub: "Відвід α° + P + 90°", icon: "wStype" },
    { id: "w-turn90-alpha", title: "Поворот 90°", sub: "Вкладки α, H | A, H", icon: "wTurn90" }
  ],
  bent: [
    { id: "b-spool-alpha", title: "Гнутий S-обвід", sub: "Вкладки α, H | A, H", icon: "bSpool" },
    { id: "b-z90-alpha", title: "Гнутий + 90° у +Z", sub: "Вкладки α, H | A, H", icon: "bZ90" },
    { id: "b-turn90-alpha", title: "Гнутий поворот 90°", sub: "Вкладки α, H | A, H", icon: "bTurn90" }
  ]
};

// Підменю «Просторові 3D» — по ОДНІЙ картці на кожну об'єднану пару вкладок
const ROLLING_3D_ITEMS = {
  welded: [
    { id: "w-roll-par-alpha", title: "3D Паралельно", sub: "Вкладки α,H,B | A,H,B", icon: "rollPar" },
    { id: "w-roll-up-alpha", title: "3D 90° вгору (+Y)", sub: "Вкладки α,H,B | A,H,B", icon: "rollUp" },
    { id: "w-roll-side-alpha", title: "3D 90° вбік (-Z)", sub: "Вкладки α,H,B | A,H,B", icon: "rollSide" }
  ],
  bent: [
    { id: "b-roll-par-alpha", title: "Гнутий 3D-обвід", sub: "α, H, B + опц. R", icon: "rollBent" }
  ]
};

// Підменю «Розгортки» — сітка 3 колонки (активні розгортки 1:1 + швидкі переходи до підрізок)
const PATTERNS_ITEMS = [
  { id: "w-branch-pipe", title: "Врізка в трубу", sub: "1:1 A4", icon: "branchPipe" },
  { id: "w-branch-elbow", title: "Врізка у відвід", sub: "37,5° · 1:1", icon: "branchElbow" },
  { id: "w-miter", title: "Сегментний відвід", sub: "Крій 1:1", icon: "miter" },
  { id: "w-elbow", title: "Порізка відводу", sub: "0–90°", icon: "elbowCut" },
  { id: "w-reducer-cut", title: "Порізка переходу", sub: "DN · O", icon: "reducerCut" },
  { id: "pipe-route-3d", title: "Карта крою 3D", sub: "Модуль №5", icon: "route3d" }
];

// Підменю «Інструменти» — сітка 3×2
const TOOLS_ITEMS = [
  { action: "calc", title: "Калькулятор", sub: "sin · cos · √", glyph: "∑" },
  { action: "projects", title: "Проєкти", sub: "Збережені", glyph: "💾" },
  { action: "pipedb", title: "База труб", sub: "DN · NPS · Ø", glyph: "Ø" },
  { action: "settings", title: "Налаштування", sub: "EN · ASME · ГОСТ", glyph: "⚙" },
  { action: "ref-flange", title: "Фланці", sub: "Момент · Болти", glyph: "◎" },
  { action: "ref-threads-wrenches", title: "Різьби · SW", sub: "Свердла · Ключі", glyph: "🔧" }
];

export const homeScreenModule = {
  id: "home",
  title: "PipeFitter 3D Pro",
  hiddenInMenu: true,

  mount(container, ctx) {
    const registeredIds = new Set(ctx.getModules().map(m => m.id));
    let scrollEl = null;

    function saveCurrentScroll() {
      if (scrollEl) {
        menuNavState.scrollByView[menuNavState.view] = scrollEl.scrollTop;
      }
    }

    function restoreCurrentScroll() {
      const target = menuNavState.scrollByView[menuNavState.view] || 0;
      if (scrollEl && target > 0) {
        requestAnimationFrame(() => {
          if (scrollEl) scrollEl.scrollTop = target;
        });
      }
    }

    function renderMainBody() {
      return `
        <div class="home-tile-grid-2">
          ${MAIN_TILES.map(tile => {
            const attr = tile.kind === "sub" ? `data-sub="${tile.view}"` : `data-nav="${tile.id}"`;
            const accentCls = tile.accent ? `is-${tile.accent}` : "";
            return `
              <button class="cad-tile ${accentCls}" ${attr}>
                <div class="cad-tile-art">${CAD_ICONS[tile.icon] || ""}</div>
                <div class="cad-tile-meta">
                  <span class="cad-tile-title">${tile.title}</span>
                  <span class="cad-tile-sub">${tile.sub}</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    function renderTabbedSubBody(tabKey, itemsMap) {
      const activeTab = menuNavState[tabKey];
      const items = itemsMap[activeTab] || [];
      return `
        <div class="home-seg-tabs">
          <button class="home-seg-tab ${activeTab === "welded" ? "active" : ""}" data-tab-key="${tabKey}" data-tab-val="welded">Зварний</button>
          <button class="home-seg-tab ${activeTab === "bent" ? "active" : ""}" data-tab-key="${tabKey}" data-tab-val="bent">Гнутий</button>
        </div>
        <div class="home-tile-grid-2">
          ${items
            .map(item => {
              const ready = registeredIds.has(item.id);
              return `
                <button class="cad-tile ${ready ? "" : "is-soon"}" ${ready ? `data-nav="${item.id}"` : "disabled"}>
                  <div class="cad-tile-art">${CAD_ICONS[item.icon] || ""}</div>
                  <div class="cad-tile-meta">
                    <span class="cad-tile-title">${item.title}</span>
                    <span class="cad-tile-sub">${item.sub}</span>
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    function renderPatternsBody() {
      return `
        <div class="home-tile-grid-3">
          ${PATTERNS_ITEMS.map(item => {
            const ready = registeredIds.has(item.id);
            return `
              <button class="cad-tile cad-tile--compact ${ready ? "" : "is-soon"}" ${ready ? `data-nav="${item.id}"` : "disabled"}>
                <div class="cad-tile-art">${CAD_ICONS[item.icon] || ""}</div>
                <div class="cad-tile-meta">
                  <span class="cad-tile-title">${item.title}</span>
                  <span class="cad-tile-sub">${item.sub}</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    function renderToolsBody() {
      return `
        <div class="home-tile-grid-3">
          ${TOOLS_ITEMS.map(item => `
            <button class="cad-tile cad-tile--tool" data-tool-action="${item.action}">
              <div class="cad-tool-glyph">${item.glyph}</div>
              <div class="cad-tile-meta">
                <span class="cad-tile-title">${item.title}</span>
                <span class="cad-tile-sub">${item.sub}</span>
              </div>
            </button>
          `).join("")}
        </div>
      `;
    }

    function getSubTitle(view) {
      if (view === "offsets2d") return "Обводи 2D";
      if (view === "rolling3d") return "Просторові 3D";
      if (view === "patterns") return "Розгортки 1:1";
      if (view === "tools") return "Інструменти";
      return "PipeFitter 3D Pro";
    }

    function render() {
      const s = getGlobalState();
      const stdTxt = s.std === "GOST" ? "ГОСТ" : s.std;
      const isMain = menuNavState.view === "main";

      let bodyHtml = "";
      if (isMain) bodyHtml = renderMainBody();
      else if (menuNavState.view === "offsets2d") bodyHtml = renderTabbedSubBody("offsets2dTab", OFFSETS_2D_ITEMS);
      else if (menuNavState.view === "rolling3d") bodyHtml = renderTabbedSubBody("rolling3dTab", ROLLING_3D_ITEMS);
      else if (menuNavState.view === "patterns") bodyHtml = renderPatternsBody();
      else if (menuNavState.view === "tools") bodyHtml = renderToolsBody();

      container.innerHTML = `
        <div class="home-screen">
          ${
            isMain
              ? `
                <div class="home-header">
                  <div class="home-brand">
                    <div class="home-brand-title">
                      <span class="home-ua-badge"></span>
                      <span>PipeFitter 3D Pro</span>
                    </div>
                    <div class="home-brand-sub">${stdTxt} · ${s.unit} · Gap ${s.weldGap}мм · Офлайн</div>
                  </div>
                  <div class="top-actions">
                    <button class="round-btn" data-open-proj title="Збережені проєкти" aria-label="Проєкти" style="font-size:16px">💾</button>
                    <button class="round-btn" data-open-calc title="Науковий калькулятор" aria-label="Калькулятор">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2.5"/>
                        <line x1="8" y1="6" x2="16" y2="6"/>
                        <line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/>
                        <line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/>
                        <line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/>
                      </svg>
                    </button>
                    <button class="round-btn" data-open-settings title="Налаштування" aria-label="Налаштування" style="font-size:17px">⚙</button>
                  </div>
                </div>
              `
              : `
                <div class="top-bar">
                  <button class="round-btn" data-sub-back aria-label="Назад">‹</button>
                  <div class="top-title">${getSubTitle(menuNavState.view)}</div>
                  <div class="top-actions">
                    <button class="round-btn" data-open-calc title="Калькулятор" aria-label="Калькулятор">
                      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2.5"/>
                        <line x1="8" y1="6" x2="16" y2="6"/>
                        <line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/>
                        <line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/>
                      </svg>
                    </button>
                    <button class="round-btn" data-open-settings title="Налаштування" aria-label="Налаштування" style="font-size:16px">⚙</button>
                  </div>
                </div>
              `
          }
          <div class="home-scroll" id="home-scroll-el">
            ${bodyHtml}
          </div>
        </div>
      `;

      scrollEl = container.querySelector("#home-scroll-el");
      if (scrollEl) {
        scrollEl.addEventListener(
          "scroll",
          () => {
            menuNavState.scrollByView[menuNavState.view] = scrollEl.scrollTop;
          },
          { passive: true }
        );
      }

      const calcBtn = container.querySelector("[data-open-calc]");
      if (calcBtn) calcBtn.onclick = () => ctx.sciCalc.open();

      const setBtn = container.querySelector("[data-open-settings]");
      if (setBtn) setBtn.onclick = () => ctx.settingsModal.open();

      const projBtn = container.querySelector("[data-open-proj]");
      if (projBtn) {
        projBtn.onclick = () =>
          ctx.projectsModal.open({
            moduleId: "home",
            getSnapshot: () => ({ globalState: getGlobalState() }),
            onLoad: proj => {
              if (proj.moduleId && registeredIds.has(proj.moduleId)) {
                saveCurrentScroll();
                ctx.navigate(proj.moduleId, { loadedProject: proj });
              }
            }
          });
      }

      const subBack = container.querySelector("[data-sub-back]");
      if (subBack) {
        subBack.onclick = () => {
          saveCurrentScroll();
          menuNavState.view = "main";
          render();
        };
      }

      container.querySelectorAll("[data-sub]").forEach(btn => {
        btn.onclick = () => {
          saveCurrentScroll();
          menuNavState.view = btn.dataset.sub;
          render();
        };
      });

      container.querySelectorAll("[data-tab-key]").forEach(btn => {
        btn.onclick = () => {
          saveCurrentScroll();
          menuNavState[btn.dataset.tabKey] = btn.dataset.tabVal;
          render();
        };
      });

      container.querySelectorAll("[data-nav]").forEach(btn => {
        btn.onclick = () => {
          saveCurrentScroll();
          ctx.navigate(btn.dataset.nav);
        };
      });

      container.querySelectorAll("[data-tool-action]").forEach(btn => {
        btn.onclick = () => {
          const act = btn.dataset.toolAction;
          if (act === "calc") ctx.sciCalc.open();
          else if (act === "settings") ctx.settingsModal.open();
          else if (act === "projects") {
            ctx.projectsModal.open({
              moduleId: "home",
              getSnapshot: () => ({ globalState: getGlobalState() }),
              onLoad: proj => {
                if (proj.moduleId && registeredIds.has(proj.moduleId)) {
                  saveCurrentScroll();
                  ctx.navigate(proj.moduleId, { loadedProject: proj });
                }
              }
            });
          } else if (act === "pipedb") {
            ctx.pipeDbModal.open({});
          } else if (registeredIds.has(act)) {
            saveCurrentScroll();
            ctx.navigate(act);
          }
        };
      });

      restoreCurrentScroll();
    }

    const unsub = subscribeGlobalState(render);
    render();

    return {
      unmount() {
        saveCurrentScroll();
        unsub();
      }
    };
  }
};
