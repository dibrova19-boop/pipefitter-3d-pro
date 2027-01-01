import { loadSettings, saveSettings } from "../storage/projectStore.js";

/**
 * Глобальний реактивний стан додатку:
 *  - unit: "mm" | "in"
 *  - std: "EN" | "ASME" | "GOST"
 *  - theme: "dark" | "light" | "sunlight"
 *  - gloveMode: boolean (48px -> 56px зони натискання)
 *  - weldGap: number (зазор зварного шва, мм)
 *  - lang: "uk" | "en" | "pl" | "de" | "no"
 */

const listeners = new Set();

const state = {
  unit: "mm",
  std: "EN",
  theme: "dark",
  gloveMode: false,
  weldGap: 2,
  lang: "uk"
};

function applyDomAttributes() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", state.theme);
  root.setAttribute("data-glove", state.gloveMode ? "on" : "off");
}

export function getGlobalState() {
  return state;
}

export function setGlobalState(patch, { persist = true } = {}) {
  let changed = false;
  for (const [key, val] of Object.entries(patch)) {
    if (key in state && state[key] !== val) {
      state[key] = val;
      changed = true;
    }
  }
  if (changed) {
    applyDomAttributes();
    if (persist) {
      saveSettings({ ...state }).catch(() => {});
    }
    for (const fn of listeners) {
      try {
        fn(state);
      } catch (err) {
        console.error("[state] listener error:", err);
      }
    }
  }
  return state;
}

export async function hydrateGlobalState() {
  const saved = await loadSettings();
  if (saved && typeof saved === "object") {
    setGlobalState(saved, { persist: false });
  } else {
    applyDomAttributes();
  }
  return state;
}

export function subscribeGlobalState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
