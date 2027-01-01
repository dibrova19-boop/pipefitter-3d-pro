import * as THREE from "three";
import {
  createSatinMetalTextures,
  createStudioEnvironment,
  addStudioLights,
  createUAMaterials,
  updateMaterialsBumpScale,
  disposeMaterials
} from "./satinMaterial.js";
import { createCADRenderer, clearAndDisposeGroup } from "./viewportUtils.js";

/**
 * Щільне проєкційне кадрування ортографічної камери по хмарі реальних 3D-точок деталі.
 * Обов'язковий стандарт Anti-Frankenstein Contract:
 *   pad = 1.03–1.04 для головного в'юпорта, 1.12 для міні-прев'ю.
 * Ніколи не використовує вільну axis-aligned Box3 сферу, яка стискає похилі 3D-збірки.
 */
export function fitOrthoToPoints(cam, points, yaw, pitch, zoom, aspect, pad = 1.04) {
  const dir = new THREE.Vector3(
    Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch)
  ).normalize();

  const worldUp = Math.abs(dir.y) > 0.98 ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(worldUp, dir).normalize();
  const up = new THREE.Vector3().crossVectors(dir, right).normalize();

  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  let minW = Infinity;
  let maxW = -Infinity;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const u = p.dot(right);
    const v = p.dot(up);
    const w = p.dot(dir);
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
    if (w < minW) minW = w;
    if (w > maxW) maxW = w;
  }

  if (!Number.isFinite(minU)) {
    minU = -50;
    maxU = 50;
    minV = -50;
    maxV = 50;
    minW = -50;
    maxW = 50;
  }

  const centerU = (minU + maxU) * 0.5;
  const centerV = (minV + maxV) * 0.5;
  const centerW = (minW + maxW) * 0.5;

  const target = new THREE.Vector3()
    .addScaledVector(right, centerU)
    .addScaledVector(up, centerV)
    .addScaledVector(dir, centerW);

  const spanU = Math.max(1e-3, maxU - minU);
  const spanV = Math.max(1e-3, maxV - minV);
  const spanW = Math.max(1e-3, maxW - minW);

  const safeZoom = Math.max(0.25, zoom || 1.0);
  const fH = Math.max(spanV * pad, (spanU * pad) / Math.max(0.1, aspect)) / safeZoom;
  const fW = fH * aspect;

  cam.left = -fW * 0.5;
  cam.right = fW * 0.5;
  cam.top = fH * 0.5;
  cam.bottom = -fH * 0.5;

  const dist = Math.max(spanU, spanV, spanW) * 2.5 + 100;
  cam.near = -dist * 4;
  cam.far = dist * 4;

  cam.position.copy(target).addScaledVector(dir, dist);
  cam.up.copy(up);
  cam.lookAt(target);
  cam.updateProjectionMatrix();

  return { target, spanU, spanV, spanW };
}

/**
 * Збирає реальні вершини геометрій групи + опційні точки розмірних ліній для щільного кадрування.
 */
export function collectCloudPoints(group, extraPoints = [], stride = 4) {
  const pts = [];
  if (group) {
    group.updateMatrixWorld(true);
    group.traverse(obj => {
      if (!obj.isMesh || !obj.geometry) return;
      const posAttr = obj.geometry.getAttribute("position");
      if (!posAttr) return;
      const mat = obj.matrixWorld;
      const step = Math.max(1, stride);
      for (let i = 0; i < posAttr.count; i += step) {
        const v = new THREE.Vector3(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)).applyMatrix4(mat);
        pts.push(v);
      }
    });
  }
  for (let i = 0; i < extraPoints.length; i++) {
    if (extraPoints[i]) pts.push(extraPoints[i]);
  }
  return pts;
}

/**
 * Розумний вибір початкового ракурсу камери (smartOutward):
 * оцінює розмах траси по X/Y/Z і повертає оптимальні (yaw, pitch),
 * щоб 3D-вузол завжди був розгорнутий «обличчям» до майстра.
 */
export function smartOutwardView(points) {
  if (!points || !points.length) return { yaw: 0.65, pitch: 0.42 };
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  const dx = maxX - minX;
  const dy = maxY - minY;
  const dz = maxZ - minZ;
  const flatZ = dz < Math.max(dx, dy) * 0.22;
  if (flatZ) return { yaw: 0, pitch: 0.05 };
  const yaw = dx >= dz ? 0.58 : -0.62;
  const pitch = dy > Math.max(dx, dz) * 0.8 ? 0.32 : 0.46;
  return { yaw, pitch };
}

/**
 * Єдиний спільний 3D CAD Host на весь додаток (EXACTLY ONE WebGLRenderer).
 * Забезпечує renderOnDemand, pixelRatio <= 2, SRGBColorSpace, спільні текстури сатину
 * та студійне середовище без перестворення WebGL-контексту між екранами.
 */
export function createViewportHost() {
  const canvas = document.createElement("canvas");
  canvas.className = "vp-canvas-layer";

  let rendererWrap = null;
  let renderer = null;
  let scene = null;
  let orthoCam = null;
  let group = null;
  let envWrap = null;
  let satin = null;
  let mats = null;
  let ok = false;
  let onRestoredCb = null;

  try {
    rendererWrap = createCADRenderer(canvas, {
      preserveDrawingBuffer: true,
      onContextLost: () => {
        ok = false;
      },
      onContextRestored: () => {
        ok = true;
        if (typeof onRestoredCb === "function") onRestoredCb();
      }
    });
    renderer = rendererWrap.renderer;

    scene = new THREE.Scene();
    orthoCam = new THREE.OrthographicCamera(-50, 50, 50, -50, -4000, 4000);

    envWrap = createStudioEnvironment(renderer);
    if (envWrap.texture) scene.environment = envWrap.texture;

    addStudioLights(scene, 1200);

    const maxAniso = renderer.capabilities ? renderer.capabilities.getMaxAnisotropy() : 4;
    satin = createSatinMetalTextures(maxAniso, 1.6, 1.55);
    mats = createUAMaterials(satin, 688);

    group = new THREE.Group();
    scene.add(group);
    ok = true;
  } catch (_) {
    ok = false;
  }

  return {
    get ok() {
      return ok;
    },
    canvas,
    renderer,
    scene,
    orthoCam,
    group,
    satin,
    mats,

    /**
     * Монтує єдиний canvas у контейнер поточного екрана та очищає попередню геометрію.
     */
    attach(stageEl, opts = {}) {
      clearAndDisposeGroup(group);
      onRestoredCb = opts.onRestored || null;
      if (satin && opts.satinRepeat) {
        satin.setRepeat(opts.satinRepeat[0], opts.satinRepeat[1]);
      } else if (satin) {
        satin.setRepeat(1.6, 1.55);
      }
      if (stageEl && canvas.parentElement !== stageEl) {
        stageEl.insertBefore(canvas, stageEl.firstChild || null);
      }
      canvas.classList.remove("hidden");
    },

    /**
     * Від'єднує canvas і звільняє геометрії поточного екрана (без знищення WebGLRenderer).
     */
    detach() {
      onRestoredCb = null;
      clearAndDisposeGroup(group);
      if (canvas.parentElement) {
        canvas.parentElement.removeChild(canvas);
      }
    },

    clearGeometry() {
      clearAndDisposeGroup(group);
    },

    setBumpScaleForSpan(span) {
      updateMaterialsBumpScale(mats, span);
    },

    renderOrtho(w, h, points, { yaw = 0, pitch = 0, zoom = 1.0, pad = 1.04 } = {}) {
      if (!ok || !renderer) return null;
      const safeW = Math.max(120, Math.round(w));
      const safeH = Math.max(120, Math.round(h));
      renderer.setSize(safeW, safeH, false);

      const frame = fitOrthoToPoints(orthoCam, points, yaw, pitch, zoom, safeW / safeH, pad);
      renderer.clear();
      renderer.render(scene, orthoCam);
      return { w: safeW, h: safeH, cam: orthoCam, frame };
    },

    /**
     * Робить статичний знімок (для міні-прев'ю) на тому ж єдиному WebGLRenderer.
     */
    captureOrthoSnapshot(w, h, points, { yaw = 0, pitch = 0.04, zoom = 1.0, pad = 1.12 } = {}) {
      if (!ok || !renderer) return null;
      const safeW = Math.max(160, Math.round(w));
      const safeH = Math.max(120, Math.round(h));
      renderer.setSize(safeW, safeH, false);

      fitOrthoToPoints(orthoCam, points, yaw, pitch, zoom, safeW / safeH, pad);
      renderer.clear();
      renderer.render(scene, orthoCam);

      return {
        img: canvas.toDataURL("image/png"),
        w: safeW,
        h: safeH,
        cam: orthoCam
      };
    },

    projectPoint(vec3, w, h) {
      const p = vec3.clone().project(orthoCam);
      return [(p.x * 0.5 + 0.5) * w, (-p.y * 0.5 + 0.5) * h];
    },

    dispose() {
      this.detach();
      disposeMaterials(mats);
      if (satin) satin.dispose();
      if (envWrap) envWrap.dispose();
      if (rendererWrap) rendererWrap.dispose();
      ok = false;
    }
  };
}
