/**
 * Офлайн-сховище PipeFitter 3D Pro (IndexedDB + fallback localStorage).
 * Зберігає:
 *  - settings (глобальні налаштування: тема, Glove Mode, одиниці, стандарт, зазор шва)
 *  - drafts (автозбережений активний стан модулів при змінах / visibilitychange / pagehide)
 *  - projects (збережені проєкти майстра + відмітки ✓ Готово)
 * Підтримує експорт / імпорт повної резервної копії у .json.
 */

const DB_NAME = "pipefitter_3d_pro_db";
const DB_VERSION = 1;
const STORES = ["settings", "drafts", "projects"];
const LS_FALLBACK_KEY = "pf3d_fallback_store_v1";

let dbPromise = null;
const flushCallbacks = new Set();

function openDB() {
  if (dbPromise) return dbPromise;
  if (typeof indexedDB === "undefined") {
    dbPromise = Promise.resolve(null);
    return dbPromise;
  }
  dbPromise = new Promise(resolve => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        for (const name of STORES) {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: "id" });
          }
        }
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
  return dbPromise;
}

function readFallback() {
  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    return raw ? JSON.parse(raw) : { settings: {}, drafts: {}, projects: {} };
  } catch (_) {
    return { settings: {}, drafts: {}, projects: {} };
  }
}

function writeFallback(data) {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(data));
  } catch (_) {}
}

async function idbGet(storeName, id) {
  const db = await openDB();
  if (!db) {
    const fb = readFallback();
    return fb[storeName]?.[id] || null;
  }
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
}

async function idbPut(storeName, record) {
  const db = await openDB();
  if (!db) {
    const fb = readFallback();
    fb[storeName] = fb[storeName] || {};
    fb[storeName][record.id] = record;
    writeFallback(fb);
    return true;
  }
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (_) {
      resolve(false);
    }
  });
}

async function idbDelete(storeName, id) {
  const db = await openDB();
  if (!db) {
    const fb = readFallback();
    if (fb[storeName]) delete fb[storeName][id];
    writeFallback(fb);
    return true;
  }
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (_) {
      resolve(false);
    }
  });
}

async function idbGetAll(storeName) {
  const db = await openDB();
  if (!db) {
    const fb = readFallback();
    return Object.values(fb[storeName] || {});
  }
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    } catch (_) {
      resolve([]);
    }
  });
}

export async function loadSettings() {
  const rec = await idbGet("settings", "global");
  return rec ? rec.data : null;
}

export async function saveSettings(data) {
  return idbPut("settings", { id: "global", updatedAt: Date.now(), data });
}

export async function loadDraft(moduleId) {
  const rec = await idbGet("drafts", moduleId);
  return rec ? rec.data : null;
}

export async function saveDraft(moduleId, data) {
  return idbPut("drafts", { id: moduleId, updatedAt: Date.now(), data });
}

export async function listProjects() {
  const rows = await idbGetAll("projects");
  return rows.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export async function saveProject({ id, name, moduleId, payload, done = false }) {
  const pid = id || `proj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id: pid,
    name: String(name || "Без назви").trim(),
    moduleId: moduleId || "unknown",
    done: Boolean(done),
    updatedAt: Date.now(),
    payload: payload || {}
  };
  await idbPut("projects", record);
  return record;
}

export async function deleteProject(id) {
  return idbDelete("projects", id);
}

export async function toggleProjectDone(id) {
  const rec = await idbGet("projects", id);
  if (!rec) return null;
  rec.done = !rec.done;
  rec.updatedAt = Date.now();
  await idbPut("projects", rec);
  return rec;
}

export async function exportBackupJSON() {
  const [settings, drafts, projects] = await Promise.all([
    idbGetAll("settings"),
    idbGetAll("drafts"),
    idbGetAll("projects")
  ]);
  return JSON.stringify(
    {
      app: "PipeFitter 3D Pro",
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      settings,
      drafts,
      projects
    },
    null,
    2
  );
}

export async function importBackupJSON(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || parsed.app !== "PipeFitter 3D Pro") {
    throw new Error("Невірний формат файлу резервної копії.");
  }
  let importedCount = 0;
  for (const storeName of STORES) {
    const items = Array.isArray(parsed[storeName]) ? parsed[storeName] : [];
    for (const item of items) {
      if (item && item.id) {
        await idbPut(storeName, item);
        if (storeName === "projects") importedCount++;
      }
    }
  }
  return { importedProjects: importedCount };
}

/**
 * Реєстрація колбеку автозбереження при блокуванні екрана (visibilitychange / pagehide).
 */
export function registerAutosave(fn) {
  flushCallbacks.add(fn);
  return () => flushCallbacks.delete(fn);
}

function flushAll() {
  for (const fn of flushCallbacks) {
    try {
      fn();
    } catch (_) {}
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushAll();
  });
}
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", flushAll);
}
