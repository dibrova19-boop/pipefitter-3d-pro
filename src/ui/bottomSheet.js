/**
 * Універсальний Bottom Sheet поверх 3D (translateY, не стискає 3D-в'юпорт).
 * Керування Android-рисочкою: тап або свайп вниз/вгору без текстових кнопок.
 */
export function createBottomSheet(parentEl, { bodyHtml = "", initiallyCollapsed = false, onToggle } = {}) {
  const wrap = document.createElement("div");
  wrap.className = `bs-wrap${initiallyCollapsed ? " collapsed" : ""}`;
  wrap.innerHTML = `
    <div class="bs-handle-bar" data-bs-handle aria-label="Згорнути або розгорнути панель">
      <span class="bs-pill"></span>
    </div>
    <div class="bs-body" data-bs-body>${bodyHtml}</div>
  `;

  parentEl.appendChild(wrap);

  const handle = wrap.querySelector("[data-bs-handle]");
  const body = wrap.querySelector("[data-bs-body]");
  let collapsed = Boolean(initiallyCollapsed);
  let startY = 0;
  let moved = false;

  function setCollapsed(next) {
    collapsed = Boolean(next);
    wrap.classList.toggle("collapsed", collapsed);
    if (typeof onToggle === "function") onToggle(collapsed);
  }

  handle.addEventListener(
    "touchstart",
    e => {
      startY = e.touches[0].clientY;
      moved = false;
    },
    { passive: true }
  );

  handle.addEventListener(
    "touchmove",
    e => {
      const dy = e.touches[0].clientY - startY;
      if (Math.abs(dy) > 16) {
        moved = true;
        if (dy > 24 && !collapsed) setCollapsed(true);
        else if (dy < -24 && collapsed) setCollapsed(false);
      }
    },
    { passive: true }
  );

  handle.addEventListener("click", () => {
    if (!moved) setCollapsed(!collapsed);
    moved = false;
  });

  return {
    el: wrap,
    body,
    isCollapsed: () => collapsed,
    setCollapsed,
    setBody(html) {
      body.innerHTML = html;
    },
    destroy() {
      if (wrap.parentElement) wrap.parentElement.removeChild(wrap);
    }
  };
}
