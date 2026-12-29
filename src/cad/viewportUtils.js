import * as THREE from "three";

/**
 * Створює WebGLRenderer для renderOnDemand (0% GPU у спокої),
 * із ACESFilmicToneMapping (0.98), SRGBColorSpace та обробкою webglcontextlost.
 */
export function createCADRenderer(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: Boolean(opts.preserveDrawingBuffer)
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const onContextLost = e => {
    e.preventDefault();
    if (typeof opts.onContextLost === "function") opts.onContextLost(e);
  };

  const onContextRestored = e => {
    if (typeof opts.onContextRestored === "function") opts.onContextRestored(e);
  };

  canvas.addEventListener("webglcontextlost", onContextLost, false);
  canvas.addEventListener("webglcontextrestored", onContextRestored, false);

  return {
    renderer,
    dispose() {
      canvas.removeEventListener("webglcontextlost", onContextLost, false);
      canvas.removeEventListener("webglcontextrestored", onContextRestored, false);
      renderer.dispose();
    }
  };
}

/**
 * Рекурсивно звільняє геометрії всіх нащадків групи та очищає її.
 */
export function clearAndDisposeGroup(group) {
  if (!group) return;
  while (group.children.length) {
    const ch = group.children.pop();
    if (ch.children && ch.children.length) {
      clearAndDisposeGroup(ch);
    }
    if (ch.geometry && typeof ch.geometry.dispose === "function") {
      ch.geometry.dispose();
    }
  }
}
