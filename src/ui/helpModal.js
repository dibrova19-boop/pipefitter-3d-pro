/**
 * Універсальне модальне вікно довідки (?) за зразком еталона 02_w-elbow_cut_pilot.html.
 */
export function createHelpModal(modalRoot) {
  const wrap = document.createElement("div");
  wrap.className = "modal-bg center";
  wrap.id = "shared-help-modal";
  wrap.innerHTML = `
    <div class="help-dialog">
      <div class="help-title" data-help-title>Довідка</div>
      <div class="help-scroll" data-help-body></div>
      <div class="help-foot">
        <button class="btn-pri" data-help-ok>OK</button>
      </div>
    </div>
  `;

  modalRoot.appendChild(wrap);

  const titleEl = wrap.querySelector("[data-help-title]");
  const bodyEl = wrap.querySelector("[data-help-body]");

  function close() {
    wrap.classList.remove("open");
  }

  function open({ title = "Довідка", bodyHtml = "" } = {}) {
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    wrap.classList.add("open");
    bodyEl.scrollTop = 0;
  }

  wrap.querySelector("[data-help-ok]").onclick = close;
  wrap.onclick = e => {
    if (e.target === wrap) close();
  };

  return { open, close };
}
