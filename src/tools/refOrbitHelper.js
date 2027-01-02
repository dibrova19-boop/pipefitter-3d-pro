import * as THREE from "three";
import { collectCloudPoints } from "../cad/viewportHost.js";
import { createRefMetalMaterial } from "../cad/satinMaterial.js";

/**
 * Спільний хелпер для 3D-в'юпортів суднобудівних довідників.
 * Використовує єдиний WebGLRenderer у viewportHost, renderOnDemand, drag-орбіту та 2× тап скидання.
 */
export function mountRefViewport(viewportHost, stageEl, buildGroupFn, { yaw: initYaw = -0.52, pitch: initPitch = 0.34, pad = 1.14, fixedOrtho = false } = {}) {
  if (!viewportHost || !stageEl) return () => {};

  viewportHost.attach(stageEl);

  const customMats = [];
  const makeMetalMat = matId => {
    const m = createRefMetalMaterial(matId, viewportHost.satin, 200);
    customMats.push(m);
    return m;
  };
  const makeTintedMat = hexColor => {
    const m = viewportHost.mats.pipe.clone();
    m.color.set(hexColor);
    customMats.push(m);
    return m;
  };

  const built = buildGroupFn({
    mats: viewportHost.mats,
    satin: viewportHost.satin,
    makeMetalMat,
    makeTintedMat,
    registerMat: m => {
      if (m) customMats.push(m);
      return m;
    }
  });
  if (built) {
    built.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(built);
    const center = box.getCenter(new THREE.Vector3());
    if (!fixedOrtho) {
      built.position.sub(center);
    }
    viewportHost.group.add(built);

    const size = box.getSize(new THREE.Vector3());
    const span = Math.max(size.x, size.y, size.z, 40);
    viewportHost.setBumpScaleForSpan(span);
    const mainBump = Math.max(0.05, 0.0028 * span);
    customMats.forEach(m => {
      if (m && "bumpScale" in m && m.bumpMap) m.bumpScale = mainBump;
    });
  }

  const pts = collectCloudPoints(viewportHost.group, [], 2);
  let yaw = initYaw;
  let pitch = initPitch;
  let zoom = 1.0;

  function draw() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(180, rect.width || stageEl.clientWidth || 320);
    const h = Math.max(150, rect.height || stageEl.clientHeight || 200);
    viewportHost.renderOrtho(w, h, pts, { yaw, pitch, zoom, pad });
  }

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastTap = 0;

  const onDown = e => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    const now = Date.now();
    if (now - lastTap < 300) {
      yaw = initYaw;
      pitch = initPitch;
      zoom = 1.0;
      draw();
    }
    lastTap = now;
  };

  const onMove = e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw -= dx * 0.011;
    pitch = Math.max(-1.42, Math.min(1.42, pitch + dy * 0.011));
    draw();
  };

  const onUp = () => {
    dragging = false;
  };

  stageEl.style.touchAction = "none";
  stageEl.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);

  let ro = null;
  if (typeof ResizeObserver !== "undefined") {
    ro = new ResizeObserver(() => draw());
    ro.observe(stageEl);
  }

  requestAnimationFrame(draw);

  return function cleanup() {
    stageEl.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    if (ro) ro.disconnect();
    customMats.forEach(m => m.dispose());
  };
}
