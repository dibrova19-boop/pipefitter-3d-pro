/**
 * Єдиний вертикальний стек сповіщень (#hud-alerts-stack).
 * Гарантує відсутність накладань банерів один на одного або на елементи керування.
 */
export function createHudAlerts(parentEl) {
  const stack = document.createElement("div");
  stack.id = "hud-alerts-stack";
  stack.className = "hud-alerts-stack";
  parentEl.appendChild(stack);

  const items = new Map();

  function render() {
    stack.innerHTML = "";
    for (const entry of items.values()) {
      const el = document.createElement("div");
      el.className = `hud-alert-item is-${entry.level || "info"}`;
      el.dataset.alertId = entry.id;

      const textSpan = document.createElement("span");
      textSpan.textContent = entry.text;
      if (typeof entry.onClick === "function") {
        textSpan.style.cursor = "pointer";
        textSpan.onclick = entry.onClick;
      }
      el.appendChild(textSpan);

      if (entry.actionLabel && typeof entry.onAction === "function") {
        const btn = document.createElement("button");
        btn.className = "hud-alert-action";
        btn.textContent = entry.actionLabel;
        btn.onclick = e => {
          e.stopPropagation();
          entry.onAction();
        };
        el.appendChild(btn);
      }

      stack.appendChild(el);
    }
  }

  return {
    el: stack,
    set(id, { text, level = "info", actionLabel = "", onAction = null, onClick = null }) {
      if (!text) {
        items.delete(id);
      } else {
        items.set(id, { id, text, level, actionLabel, onAction, onClick });
      }
      render();
    },
    remove(id) {
      if (items.delete(id)) render();
    },
    clear() {
      items.clear();
      render();
    },
    destroy() {
      items.clear();
      if (stack.parentElement) stack.parentElement.removeChild(stack);
    }
  };
}
