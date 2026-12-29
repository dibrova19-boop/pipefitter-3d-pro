/**
 * Глобальний реактивний стан додатку (одиниці, стандарт труб, мова).
 * Перемикачі mm/дюйм і EN/ASME/ГОСТ живуть в інтерактивній базі труб і майбутніх Налаштуваннях.
 */

const listeners = new Set();

const state = {
  unit: "mm",   // "mm" | "in"
  std: "EN",    // "EN" | "ASME" | "GOST"
  lang: "uk"    // "uk" | "en" | "pl" | "de" | "no"
};

export function getGlobalState() {
  return state;
}

export function setGlobalState(patch) {
  let changed = false;
  for (const [key, val] of Object.entries(patch)) {
    if (key in state && state[key] !== val) {
      state[key] = val;
      changed = true;
    }
  }
  if (changed) {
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

export function subscribeGlobalState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
