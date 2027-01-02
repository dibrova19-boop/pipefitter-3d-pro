/**
 * Легкий реєстр модулів та роутер екранів.
 * Гарантує виклик unmount() (включаючи .dispose() WebGL-ресурсів) при кожній зміні екрана.
 */

const registry = new Map();
let activeRouteId = null;
let activeCleanup = null;
let mountRoot = null;
let sharedContext = null;

export function registerModule(mod) {
  if (!mod || !mod.id || typeof mod.mount !== "function") {
    throw new Error("Invalid module definition: requires { id, mount }");
  }
  registry.set(mod.id, mod);
}

export function getRegisteredModules() {
  return Array.from(registry.values());
}

export function getActiveRouteId() {
  return activeRouteId;
}

export function initRouter(rootEl, ctx = {}) {
  mountRoot = rootEl;
  sharedContext = ctx;
}

export function navigate(id, params = {}) {
  if (!mountRoot) {
    throw new Error("Router is not initialized. Call initRouter(rootEl, ctx) first.");
  }
  const mod = registry.get(id);
  if (!mod) {
    throw new Error(`Module "${id}" is not registered.`);
  }

  if (typeof activeCleanup === "function") {
    try {
      activeCleanup();
    } catch (err) {
      console.error(`[router] cleanup failed for "${activeRouteId}":`, err);
    }
    activeCleanup = null;
  }

  mountRoot.innerHTML = "";
  activeRouteId = id;

  const instance = mod.mount(mountRoot, {
    ...sharedContext,
    params,
    navigate,
    router: { go: navigate },
    getModules: getRegisteredModules
  });

  if (instance && typeof instance.unmount === "function") {
    activeCleanup = () => instance.unmount();
  } else if (typeof instance === "function") {
    activeCleanup = instance;
  }
}
