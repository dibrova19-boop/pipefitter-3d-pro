/**
 * Єдина спільна оболонка екрана калькулятора (Anti-Frankenstein Unification Contract):
 * 1. top-bar (36px): [‹] + центрований заголовок + [Calc] + [?]. Жодних mm/in чи EN/ASME/ГОСТ.
 * 2. work-row (1fr 39%, gap 8px): зліва preview-card (карусель), справа inputs-col + Розрахувати / ⌫.
 * 3. vp-box (flex: 1, min-height: 0, border-radius: 16px): чистий 3D-в'юпорт, 0 кнопок поверх canvas.
 */

const CALC_ICON_SVG = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2.5"/>
    <line x1="8" y1="6" x2="16" y2="6"/>
    <line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/>
    <line x1="8" y1="14" x2="8.01" y2="14"/><line x1="12" y1="14" x2="12.01" y2="14"/><line x1="16" y1="14" x2="16.01" y2="14"/>
    <line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16.01" y2="18"/>
  </svg>
`;

const CLEAR_ICON_SVG = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/>
    <line x1="18" y1="9" x2="12" y2="15"/>
    <line x1="12" y1="9" x2="18" y2="15"/>
  </svg>
`;

export function mountCalcLayout(
  container,
  {
    title = "",
    inputsHtml = "",
    hintText = "1 палець — обертання · 2 пальці — зум · 2× тап — центр",
    showCalcBtn = true,
    onBack,
    onOpenCalc,
    onHelp,
    onCalculate,
    onClear,
    onSlideStep
  } = {}
) {
  container.innerHTML = `
    <div class="top-bar">
      <button class="round-btn" data-cl-back title="Назад">‹</button>
      <div class="top-title">${title}</div>
      <div class="top-actions">
        ${showCalcBtn ? `<button class="round-btn" data-cl-calc title="Калькулятор" aria-label="Калькулятор">${CALC_ICON_SVG}</button>` : ""}
        <button class="round-btn" data-cl-help title="Довідка" style="font-size:15px">?</button>
      </div>
    </div>

    <div class="work-row">
      <div class="preview-card" data-cl-preview-card>
        <div class="preview-stage" data-cl-preview-stage></div>
        <div class="preview-readout" data-cl-preview-readout></div>
        <div class="car-nav">
          <button class="nav-arrow" data-cl-prev aria-label="Попередній">‹</button>
          <div class="nav-dots" data-cl-dots></div>
          <button class="nav-arrow" data-cl-next aria-label="Наступний">›</button>
        </div>
      </div>

      <div class="inputs-col" data-cl-inputs>
        ${inputsHtml}
        <div class="actions-row">
          <button class="btn-gloss primary" data-cl-run>Розрахувати</button>
          <button class="btn-gloss btn-clear-icon" data-cl-clear title="Скинути" aria-label="Скинути">${CLEAR_ICON_SVG}</button>
        </div>
      </div>
    </div>

    <div class="vp-box" data-cl-vp-box>
      <svg class="vp-svg-layer" data-cl-vp-svg></svg>
      <div class="vp-err" data-cl-vp-err></div>
      <div class="vp-hint">${hintText}</div>
    </div>
  `;

  const previewCard = container.querySelector("[data-cl-preview-card]");
  const previewStage = container.querySelector("[data-cl-preview-stage]");
  const previewReadout = container.querySelector("[data-cl-preview-readout]");
  const carDots = container.querySelector("[data-cl-dots]");
  const vpBox = container.querySelector("[data-cl-vp-box]");
  const vpSvg = container.querySelector("[data-cl-vp-svg]");
  const vpErr = container.querySelector("[data-cl-vp-err]");

  container.querySelector("[data-cl-back]").onclick = () => onBack && onBack();
  const calcBtn = container.querySelector("[data-cl-calc]");
  if (calcBtn) calcBtn.onclick = () => onOpenCalc && onOpenCalc();
  container.querySelector("[data-cl-help]").onclick = () => onHelp && onHelp();
  container.querySelector("[data-cl-run]").onclick = () => onCalculate && onCalculate();
  container.querySelector("[data-cl-clear]").onclick = () => onClear && onClear();
  container.querySelector("[data-cl-prev]").onclick = () => onSlideStep && onSlideStep(-1);
  container.querySelector("[data-cl-next]").onclick = () => onSlideStep && onSlideStep(1);

  let swipeStartX = 0;
  previewCard.addEventListener(
    "touchstart",
    e => {
      swipeStartX = e.touches[0].clientX;
    },
    { passive: true }
  );
  previewCard.addEventListener(
    "touchend",
    e => {
      const dx = e.changedTouches[0].clientX - swipeStartX;
      if (Math.abs(dx) > 32 && onSlideStep) onSlideStep(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  return {
    previewCard,
    previewStage,
    previewReadout,
    carDots,
    vpBox,
    vpSvg,
    vpErr,
    setError(msg) {
      if (msg) {
        vpErr.textContent = "⚠ " + msg;
        vpErr.classList.add("show");
      } else {
        vpErr.classList.remove("show");
      }
    }
  };
}
