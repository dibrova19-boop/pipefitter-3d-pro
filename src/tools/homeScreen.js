/**
 * Тимчасовий стартовий екран-перемикач із 2 плитками для перевірки інтегрованих модулів.
 * Фінальне головне меню з 3D-іконками та Налаштуваннями буде оформлюватись окремим етапом.
 */
export const homeScreenModule = {
  id: "home",
  title: "PipeFitter 3D Pro",
  hiddenInMenu: true,

  mount(container, ctx) {
    const tools = ctx.getModules().filter(m => !m.hiddenInMenu);

    container.innerHTML = `
      <div class="home-screen">
        <div class="home-header">
          <div class="home-brand">
            <div class="home-brand-title">
              <span class="home-ua-badge"></span>
              <span>PipeFitter 3D Pro</span>
            </div>
            <div class="home-brand-sub">Чисте модульне ядро · Етап 1 (Offline CAD)</div>
          </div>
          <button class="round-btn" data-open-calc title="Науковий калькулятор" aria-label="Науковий калькулятор">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="2" width="16" height="20" rx="2.5"/>
              <line x1="8" y1="6" x2="16" y2="6"/>
              <line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/>
              <line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/>
              <line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="home-grid">
          ${tools
            .map(
              m => `
            <button class="home-tile" data-nav="${m.id}">
              <div class="home-tile-info">
                <span class="home-tile-tag">${m.tag || m.id}</span>
                <span class="home-tile-title">${m.title}</span>
                <span class="home-tile-desc">${m.description || ""}</span>
              </div>
              <span class="home-tile-arrow">›</span>
            </button>
          `
            )
            .join("")}
        </div>

        <div class="home-foot">Three.js (Local ESM) · renderOnDemand · 0 CDN</div>
      </div>
    `;

    container.querySelector("[data-open-calc]").onclick = () => {
      ctx.sciCalc.open();
    };

    container.querySelectorAll("[data-nav]").forEach(btn => {
      btn.onclick = () => ctx.navigate(btn.dataset.nav);
    });

    return {
      unmount() {}
    };
  }
};
