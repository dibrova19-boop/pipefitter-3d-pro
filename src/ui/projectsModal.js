import {
  listProjects,
  saveProject,
  deleteProject,
  toggleProjectDone
} from "../storage/projectStore.js";

/**
 * Модальне вікно «💾 Збережені проєкти» (100% офлайн IndexedDB).
 */
export function createProjectsModal(modalRoot) {
  const wrap = document.createElement("div");
  wrap.className = "modal-bg";
  wrap.id = "shared-projects-modal";
  wrap.innerHTML = `
    <div class="db-sheet" style="height:auto;max-height:82dvh">
      <div class="db-hdr">
        <div class="db-title">Збережені проєкти (Офлайн)</div>
        <button class="round-btn" data-pr-close style="width:32px;height:32px;font-size:15px">✕</button>
      </div>

      <div style="display:flex;gap:6px">
        <input class="db-search-inp" data-pr-name type="text" placeholder="Назва (напр. Палуба 2)..." style="padding-left:10px" />
        <button class="btn-pri" data-pr-save style="height:36px;padding:0 14px;font-size:12px;flex-shrink:0">Зберегти</button>
      </div>

      <div data-pr-list style="display:flex;flex-direction:column;gap:7px;overflow-y:auto;min-height:100px;max-height:54dvh"></div>
    </div>
  `;

  modalRoot.appendChild(wrap);

  const listEl = wrap.querySelector("[data-pr-list]");
  const nameInp = wrap.querySelector("[data-pr-name]");
  let activeContext = null;

  async function renderList() {
    const rows = await listProjects();
    if (!rows.length) {
      listEl.innerHTML = `<div style="padding:24px 10px;text-align:center;color:#94a3b8;font-size:12px">Поки що немає збережених проєктів. Введіть назву вище та натисніть «Зберегти».</div>`;
      return;
    }

    listEl.innerHTML = rows
      .map(
        p => `
      <div class="proj-card" data-pid="${p.id}">
        <div class="proj-meta">
          <div class="proj-name">${p.done ? "✓ " : ""}${p.name}</div>
          <div class="proj-sub">${p.moduleId} · ${new Date(p.updatedAt).toLocaleString("uk-UA")}</div>
        </div>
        <div style="display:flex;gap:5px;flex-shrink:0">
          <button class="seg-sm ${p.done ? "active" : ""}" data-act="done" title="Готово" style="border:1px solid #354965">✓</button>
          <button class="seg-sm" data-act="load" style="border:1px solid #2589e8;color:#60a5fa">Відкр.</button>
          <button class="seg-sm" data-act="del" title="Видалити" style="border:1px solid #7f1d1d;color:#f87171">✕</button>
        </div>
      </div>
    `
      )
      .join("");

    listEl.querySelectorAll(".proj-card").forEach(card => {
      const id = card.dataset.pid;
      card.querySelector('[data-act="done"]').onclick = async () => {
        await toggleProjectDone(id);
        renderList();
      };
      card.querySelector('[data-act="del"]').onclick = async () => {
        await deleteProject(id);
        renderList();
      };
      card.querySelector('[data-act="load"]').onclick = () => {
        const proj = rows.find(r => r.id === id);
        if (proj && activeContext && typeof activeContext.onLoad === "function") {
          close();
          activeContext.onLoad(proj);
        }
      };
    });
  }

  function close() {
    wrap.classList.remove("open");
  }

  async function open(ctx = {}) {
    activeContext = ctx;
    nameInp.value = "";
    await renderList();
    wrap.classList.add("open");
  }

  wrap.querySelector("[data-pr-close]").onclick = close;
  wrap.onclick = e => {
    if (e.target === wrap) close();
  };

  wrap.querySelector("[data-pr-save]").onclick = async () => {
    const title = nameInp.value.trim() || `Проєкт ${new Date().toLocaleTimeString("uk-UA")}`;
    const payload =
      activeContext && typeof activeContext.getSnapshot === "function"
        ? activeContext.getSnapshot()
        : {};
    await saveProject({
      name: title,
      moduleId: activeContext?.moduleId || "home",
      payload
    });
    nameInp.value = "";
    renderList();
  };

  return { open, close };
}
