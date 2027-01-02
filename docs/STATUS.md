# PipeFitter 3D Pro — Статус проєкту та план етапів

- **Поточна гілка:** `main` (старий код збережено в `legacy-backup`)
- **Останній стабільний тег:** `v0.7-capacitor-android` (**УСІ 7 ЕТАПІВ ВИКОНАНО!** 30/30 модулів + Capacitor 8 + Android 16 / API 36 + GitHub Actions APK workflow + 100% офлайн-аудит `0` CDN + `Vitest` 37/37 PASS + `360×800` QA PASS)
- **Наступний етап:** Готово до `git push origin main --tags` та автоматичної збірки Android 16 APK через GitHub Actions (`.github/workflows/android-apk.yml`).

---

## Дорожня карта етапів і Git-тегів

| Етап / Тег | Зміст робіт | Критерій приймання | Статус |
|---|---|---|---|
| **Етап 0** | Дедуплікація 36 файлів -> 30 унікальних прототипів у `_legacy_prototypes/`, створення `docs/MODULE_AUDIT.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `STATUS.md` | Аудит і план погоджені користувачем | **Виконано** |
| **Етап 1 (`v0.1-shell`)** | Єдина мобільна оболонка Android (`360×800`), локальні WOFF2 шрифти (`Inter`, `JetBrains Mono`), 3 теми (`Dark Graphite`, `Light UA-CAD`, `Sunlight`) + `Glove Mode`, суднобудівне головне меню (без «Опалення»), `⚙ Налаштування`, `💾 IndexedDB + JSON backup`, `#hud-alerts-stack`, `Bottom Sheet` із Android-рисочкою, 3D-сфера осей (без ViewCube), `docs/PROJECT_CONTEXT.txt` | `360×800` перевірка, 0 JS/WebGL помилок, тег `v0.1-shell` | **Виконано (`v0.1-shell`)** |
| **Етап 2 (`v0.2-offsets-welded`)** | Інтеграція решти зварних 2D-модулів: `w-reducer-cut`, `w-s0`, `w-s0-z90`, `w-spool-alpha`, `w-spool-ah`, `w-turn90-alpha`, `w-turn90-ah` + повне покриття `Vitest` | Усі 9 базових/зварних 2D-модулів працюють на `viewportHost` + `calcLayout`, `Vitest` 11/11 PASS, тег `v0.2-offsets-welded` | **Виконано (`v0.2-offsets-welded`)** |
| **Етап 3 (`v0.3-bent-and-rolling`)** | Інтеграція 6 гнутих 2D-обводів (`b-spool-*`, `b-z90-*`, `b-turn90-*`) та всіх 7 просторових 3D Rolling (`w-roll-par-*`, `w-roll-up-*`, `w-roll-side-*`, `b-roll-par-alpha`) + контрольні тести `Vitest` | Усі 13 модулів із `fitOrthoToPoints` і 3D-кубом `A×H×B`, контрольні точки DN200/DN100 PASS (`Vitest` 21/21), `360×800` QA PASS, тег `v0.3-bent-and-rolling` | **Виконано (`v0.3-bent-and-rolling`)** |
| **Етап 4 (`v0.4-branches-miter`)** | Інтеграція врізок і сегментного відводу (`w-branch-pipe`, `w-branch-elbow`, `w-miter`) + спільний генератор розгорток і друку 1:1 A4/A3 (`100.0 мм` лінійка, офлайн PDF 1.4) | Коректні 3D-перетини, V-фаски 37.5°, друк 1:1, `Vitest` 27/27 PASS, `360×800` QA PASS, тег `v0.4-branches-miter` | **Виконано (`v0.4-branches-miter`)** |
| **Етап 5 (`v0.5-shipbuilding-refs`)** | Інтеграція суднобудівних довідників: Фланцевий вузол (`ref-flange`), Труби/Відводи/Заглушки (`ref-pipes-elbows`), Трійники/Переходи (`ref-tees-reducers`), Різьби та ключі (`ref-threads-wrenches`) | 3D-моделі + 2D SVG + суднобудівна база без «Опалення», `Vitest` 32/32 PASS, `360×800` QA PASS, тег `v0.5-shipbuilding-refs` | **Виконано (`v0.5-shipbuilding-refs`)** |
| **Етап 6 (`v0.6-module5`)** | Інтеграція **Модуля №5** (3D-траса · Пачка · Відводи) + реалізація всіх 3 незавершених блоків ТЗ §5.Б: (1) `2. Габарити` (`👁 3D-бокс`, коридор, `⤢ Підігнати трасу` тапом по 3D + `↺ Відкатити`), (2) валідація вивороту внутрішніх труб (`⚡ Виправити`) + 3D-колізії гілок (`AABB -> dist < OD`), (3) автоподіл труби при `minY < 0` + модалка гідравлічної муфти `L_gap` + 3D-модель муфти + `Обидві / Ч1 / Ч2` | Інженерні тести пачки `9×8`, підгін (`StepAudit < 0.01 мм`), автоподіл з обох боків PASS (`Vitest` 37/37), `360×800` QA PASS, тег `v0.6-module5` | **Виконано (`v0.6-module5`)** |
| **Етап 7 (`v0.7-capacitor-android`)** | Ініціалізація `Capacitor 8` (`@capacitor/core@^8`), конфігурація Android 16 (API 36), `edge-to-edge`, GitHub Actions workflow для APK, офлайн-аудит (`0` CDN) і фінальна збірка | Чистий `npm run build` + `npx cap sync android` (`compileSdkVersion = 36`, `targetSdkVersion = 36`), `Vitest` 37/37 PASS, фінальний тег `v0.7-capacitor-android` | **Виконано (`v0.7-capacitor-android`)** |
