import { getGlobalState, subscribeGlobalState } from "../core/state.js";

/**
 * Чисте суднобудівне головне меню PipeFitter 3D Pro (без розділів «Опалення» і зайвих конвертерів).
 * Адаптовано під Android 360–430px (однією рукою) та планшети >= 600dp.
 */

const MENU_SECTIONS = [
  {
    title: "Порізка фітингів (2)",
    items: [
      { id: "w-elbow", title: "Порізка відводу", desc: "Дуги 0–90°, фаски 37.5°, 3D / 2D", tag: "v0.1" },
      { id: "w-reducer-cut", title: "Порізка переходу", desc: "Магнітний зріз DN, коло O, 3D / 2D", tag: "v0.2" }
    ]
  },
  {
    title: "Обводи 2D — Зварні (7)",
    items: [
      { id: "w-stype", title: "Котушка + 90° у +Z", desc: "Відвід α° + котушка P + 90° у +Z", tag: "v0.1" },
      { id: "w-s0", title: "S-обвід впритул (S=0)", desc: "Два відводи без котушки (H ≤ 2R)", tag: "v0.2" },
      { id: "w-s0-z90", title: "S=0 + 90° у +Z", desc: "Відвід α° впритул до 90° у +Z", tag: "v0.2" },
      { id: "w-spool-alpha", title: "S-обвід із котушкою (α, H)", desc: "Паралельний обвід за кутом α° і H", tag: "v0.2" },
      { id: "w-spool-ah", title: "S-обвід із котушкою (A, H)", desc: "Паралельний обвід за габаритами A, H", tag: "v0.2" },
      { id: "w-turn90-alpha", title: "Поворот 90° (α, H)", desc: "Два підрізні відводи α° + β° з котушкою", tag: "v0.2" },
      { id: "w-turn90-ah", title: "Поворот 90° (A, H)", desc: "Поворот 90° за габаритами A та H", tag: "v0.2" }
    ]
  },
  {
    title: "Гнуті 2D та 3D Rolling",
    items: [
      { id: "b-spool-alpha", title: "Гнуті 2D-обводи (6 режимів)", desc: "S-обвід, +90° у +Z, Поворот 90°", tag: "v0.3" },
      { id: "w-roll-par-alpha", title: "3D Rolling Offsets (7 режимів)", desc: "Паралельно, 90° вгору, 90° вбік", tag: "v0.3" }
    ]
  },
  {
    title: "Врізки, Сегменти та Розгортки 1:1",
    items: [
      { id: "w-branch-pipe", title: "Врізка в пряму трубу", desc: "Розгортка 1:1 A4 + лінійка 100 мм", tag: "v0.4" },
      { id: "w-branch-elbow", title: "Врізка у відвід", desc: "V-фаски 37.5° + розгортка 1:1", tag: "v0.4" },
      { id: "w-miter", title: "Відвід із сегментів", desc: "Карта розкрою + друк 1:1", tag: "v0.4" }
    ]
  },
  {
    title: "Суднобудівні довідники",
    items: [
      { id: "ref-flange", title: "Фланцевий вузол", desc: "EN 1092-1 / ASME B16.5 / ГОСТ, болти", tag: "v0.5" },
      { id: "ref-pipes-elbows", title: "Труби · Відводи · Заглушки", desc: "Сталь, INOX, CuNiFer (DIN 86019)", tag: "v0.5" },
      { id: "ref-tees-reducers", title: "Трійники · Переходи", desc: "3D-вузли та розміри стандартів", tag: "v0.5" },
      { id: "ref-threads-wrenches", title: "Різьби та ключі", desc: "Метричні, трубні G/NPT, ключі", tag: "v0.5" }
    ]
  },
  {
    title: "3D-траса · Пачка труб · Відводи",
    items: [
      { id: "pipe-route-3d", title: "Модуль №5: 3D-траса", desc: "Пачка M×N, Габарити, Колізії, Картка труби", tag: "v0.6" }
    ]
  }
];

export const homeScreenModule = {
  id: "home",
  title: "PipeFitter 3D Pro",
  hiddenInMenu: true,

  mount(container, ctx) {
    const registeredIds = new Set(ctx.getModules().map(m => m.id));

    function render() {
      const s = getGlobalState();
      const stdTxt = s.std === "GOST" ? "ГОСТ" : s.std;

      container.innerHTML = `
        <div class="home-screen">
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

          <div class="home-scroll">
            ${MENU_SECTIONS.map(sec => {
              const tiles = sec.items
                .map(item => {
                  const ready = registeredIds.has(item.id);
                  return `
                    <button class="home-tile ${ready ? "" : "is-soon"}" ${ready ? `data-nav="${item.id}"` : "disabled"}>
                      <div class="home-tile-info">
                        <span class="home-tile-title">${item.title}</span>
                        <span class="home-tile-desc">${item.desc}</span>
                      </div>
                      ${
                        ready
                          ? `<span class="home-tile-arrow">›</span>`
                          : `<span class="home-badge-soon">${item.tag}</span>`
                      }
                    </button>
                  `;
                })
                .join("");

              return `
                <div style="display:flex;flex-direction:column;gap:7px">
                  <div class="home-section-hdr"><span>${sec.title}</span></div>
                  <div class="home-grid-2">${tiles}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;

      container.querySelector("[data-open-calc]").onclick = () => ctx.sciCalc.open();
      container.querySelector("[data-open-settings]").onclick = () => ctx.settingsModal.open();
      container.querySelector("[data-open-proj]").onclick = () =>
        ctx.projectsModal.open({
          moduleId: "home",
          getSnapshot: () => ({ globalState: getGlobalState() }),
          onLoad: proj => {
            if (proj.moduleId && registeredIds.has(proj.moduleId)) {
              ctx.navigate(proj.moduleId, { loadedProject: proj });
            }
          }
        });

      container.querySelectorAll("[data-nav]").forEach(btn => {
        btn.onclick = () => ctx.navigate(btn.dataset.nav);
      });
    }

    const unsub = subscribeGlobalState(render);
    render();

    return {
      unmount() {
        unsub();
      }
    };
  }
};
