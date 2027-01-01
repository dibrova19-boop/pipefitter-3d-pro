# PipeFitter 3D Pro — Архітектура додатку

## 1. Цільовий стек та платформи
- **Frontend:** `Vite 6` + `Vanilla JS (ESM)` + локальний `Three.js` (0 зовнішніх CDN, 100% офлайн).
- **Тестування:** `Vitest` (unit-тести всіх чистих солверів у `src/solvers/`, точність `0.01 мм` і `0.1°`).
- **Мобільна збірка:** `Capacitor 8` (`@capacitor/core@^8.6.1`, Android 16 / API 36, `base: './'`, edge-to-edge `--safe-area-inset-*`).
- **Цільовий пристрій:** Android-смартфон `360–430px` (робота однією рукою в цеху), адаптація під планшети `>= 600dp`.

---

## 2. Структура репозиторію

```text
pipefitter-3d-pro/
├── docs/
│   ├── ARCHITECTURE.md         # цей документ
│   ├── DESIGN_SYSTEM.md        # токени, 3 теми, шрифти, HUD, z-index
│   ├── MODULE_AUDIT.md         # повний аудит 30 унікальних модулів
│   └── STATUS.md               # чеклист етапів, теги, поточний стан
├── _legacy_prototypes/         # 30 дедуплікованих HTML-прототипів (read-only джерело)
├── approved-pilots/            # затверджені еталони пілотів
├── public/fonts/               # локальні офлайн WOFF2 (Inter, JetBrains Mono)
├── src/
│   ├── main.js                 # точка входу: ініт сховища, viewportHost, модалок, роутера
│   ├── styles/
│   │   ├── tokens.css          # 3 теми (Dark Graphite CAD, Light UA-CAD, High-Contrast Sunlight) + Glove Mode
│   │   ├── theme.css           # базова оболонка 100dvh, safe-area, Thumb Zone, сітка меню
│   │   ├── modals.css          # база труб, налаштування, довідка, збережені проєкти, муфта
│   │   ├── sciCalc.css         # науковий калькулятор UA
│   │   └── route3d.css         # стилі Модуля №5 (бічні ручки, пульт, Картка труби)
│   ├── core/
│   │   ├── state.js            # глобальні налаштування (unit, std, theme, gloveMode, lang, weldGap)
│   │   └── router.js           # реєстр модулів, переходи, гарантований unmount() + автозбереження
│   ├── storage/
│   │   └── projectStore.js     # IndexedDB + автозбереження (visibilitychange/pagehide) + JSON backup
│   ├── data/
│   │   ├── pipeDatabase.js     # суднобудівна база труб DN10–DN1200 (EN/ASME/ГОСТ, СТАЛЬ/INOX/CUNI)
│   │   └── fittingsData.js     # таблиці фланців, трійників, переходів, заглушок, різьб і ключів
│   ├── cad/
│   │   ├── satinMaterial.js    # 512×512 поперечний сатин, студійна envMap + світло, матеріали UA
│   │   ├── hollowPipeGeo.js    # порожнистий циліндр, відвід, перехід, врізки, сегменти з фасками 37.5°
│   │   ├── viewportUtils.js    # WebGLRenderer (WebGL2, ACESFilmic 0.98, SRGBColorSpace, contextlost)
│   │   ├── viewportHost.js     # ЄДИНИЙ WebGLRenderer на додаток + fitOrthoToPoints + smartOutward
│   │   └── axisSphere.js       # патентно-чиста 3D-сфера осей (X,-X,Y,-Y,Z,-Z + ISO), без ViewCube
│   ├── solvers/                # 100% чиста математика (0 залежностей від DOM і Three.js)
│   │   ├── wElbowSolver.js
│   │   ├── wReducerCutSolver.js
│   │   ├── offsets2dWelded.js  # w-stype, w-s0, w-s0-z90, w-spool-alpha/ah, w-turn90-alpha/ah
│   │   ├── offsets2dBent.js    # b-spool-alpha/ah, b-z90-alpha/ah, b-turn90-alpha/ah
│   │   ├── rolling3dSolver.js  # усі 6 зварних + гнутий 3D Rolling
│   │   ├── branchMiterSolver.js# врізка в трубу, врізка у відвід, сегментний відвід + розгортки 1:1
│   │   └── route3dSolver.js    # Модуль №5: Bishop RMF, пачка, габарити/підгін, колізії, автоподіл + L_gap
│   ├── ui/
│   │   ├── calcLayout.js       # єдина оболонка 2D/3D калькуляторів (Anti-Frankenstein Contract)
│   │   ├── bottomSheet.js      # універсальний Bottom Sheet поверх 3D з Android-рисочкою
│   │   ├── hudAlerts.js        # єдиний вертикальний стек сповіщень #hud-alerts-stack
│   │   ├── pipeDbModal.js      # спільна інтерактивна база труб
│   │   ├── sciCalc.js          # спільний науковий калькулятор UA
│   │   ├── helpModal.js        # спільне вікно довідки (?)
│   │   ├── settingsModal.js    # ⚙ Налаштування (тема, Glove Mode, mm/in, EN/ASME/ГОСТ, зазор, бекап JSON)
│   │   └── print1to1.js        # спільний генератор друку 1:1 A4 із калібрувальною лінійкою 100.0 мм
│   └── tools/                  # екрани модулів (тонкий UI-шар, що підключає solvers + cad + ui)
└── tests/
    └── solvers/                # контрольні Vitest-тести на всі солвери
```

---

## 3. Ключові інженерні інваріанти

### 3.1. Один WebGL-контекст і `renderOnDemand`
- У додатку існує **рівно один `WebGLRenderer`** (`src/cad/viewportHost.js`), щоб Android WebView (Mali / Adreno) не знищував контексти при перемиканні модулів.
- **0% GPU у спокої:** рендеринг викликається виключно по подіях вводу, жестах обертання/зуму, resize або під час анімації камери (`requestAnimationFrame` автоматично зупиняється після завершення інтерполяції).
- Цільовий бюджет: `pixelRatio ≤ 2`, `100–150` draw calls, обов'язковий `clearAndDisposeGroup()` при кожній перебудові сцени або `unmount()`.

### 3.2. Щільне проєкційне кадрування (`fitOrthoToPoints`)
- Усі 2D та 3D калькулятори використовують `fitOrthoToPoints()` по реальній хмарі 3D-вершин деталі та розмірних ліній (`pad = 1.03–1.04` у головному в'юпорті, `1.12` у міні-прев'ю).
- Для 3D-траси (Модуль №5) додатково підтримується `smartOutward` (автоматичний вибір ракурсу камери) та інтерактивна 3D-сфера осей.

### 3.3. Офлайн-сховище (`IndexedDB` + JSON Backup)
- `src/storage/projectStore.js` зберігає:
  1. Глобальні налаштування (`settings`).
  2. Активний чернетковий стан кожного модуля (`drafts`), автоматично оновлюваний при змінах, `visibilitychange` та `pagehide`.
  3. Іменовані проєкти майстра (`projects`), включно з пачками Модуля №5 та відмітками `✓ Готово`.
- Повний експорт та імпорт бази проєктів у файл `.json` (100% офлайн).
