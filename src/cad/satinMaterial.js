import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clamp } from "../data/pipeDatabase.js";

/**
 * Процедурна 3-канальна текстура м'якого поперечного сатину (512×512).
 * Єдиний стандарт проєкту з SRGBColorSpace та anisotropy <= 8.
 */
export function createSatinMetalTextures(maxAniso = 4, repeatU = 1.6, repeatV = 1.55) {
  const w = 512;
  const h = 512;

  const colCv = document.createElement("canvas");
  colCv.width = w;
  colCv.height = h;
  const cCtx = colCv.getContext("2d");

  const roughCv = document.createElement("canvas");
  roughCv.width = w;
  roughCv.height = h;
  const rCtx = roughCv.getContext("2d");

  const bumpCv = document.createElement("canvas");
  bumpCv.width = w;
  bumpCv.height = h;
  const bCtx = bumpCv.getContext("2d");

  cCtx.fillStyle = "#eff2f6";
  cCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = "#a0a0a0";
  rCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, w, h);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < h; y++) {
    const wave = Math.sin(y * 0.55) * 3.2 + Math.sin(y * 1.8) * 1.8;
    const jitter = (rand() - 0.5) * 8;

    const cVal = clamp(Math.round(240 + wave * 0.45 + jitter * 0.42), 226, 254);
    const rVal = clamp(Math.round(158 - wave * 0.75 - jitter * 0.70), 138, 182);
    const bVal = clamp(Math.round(128 + wave * 1.15 + jitter * 1.10), 106, 150);

    cCtx.fillStyle = `rgb(${cVal},${cVal},${cVal})`;
    cCtx.fillRect(0, y, w, 1);

    rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rCtx.fillRect(0, y, w, 1);

    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(0, y, w, 1);
  }

  for (let i = 0; i < 1400; i++) {
    const x = rand() * w;
    const y = Math.floor(rand() * h);
    const len = 70 + rand() * 220;
    const bright = rand() > 0.48;
    const aCol = 0.025 + rand() * 0.045;
    const aRgh = 0.04 + rand() * 0.06;
    const aBmp = 0.05 + rand() * 0.07;

    const drawWrapped = (ctx, fill) => {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, len, 1);
      if (x + len > w) ctx.fillRect(0, y, x + len - w, 1);
    };

    drawWrapped(cCtx, bright ? `rgba(255,255,255,${aCol})` : `rgba(145,158,175,${aCol})`);
    drawWrapped(rCtx, bright ? `rgba(135,135,135,${aRgh})` : `rgba(185,185,185,${aRgh})`);
    drawWrapped(bCtx, bright ? `rgba(210,210,210,${aBmp})` : `rgba(65,65,65,${aBmp})`);
  }

  const setupTex = (canvas, isColor) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatU, repeatV);
    tex.anisotropy = Math.min(8, Math.max(1, maxAniso));
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  const colorTex = setupTex(colCv, true);
  const roughTex = setupTex(roughCv, false);
  const bumpTex = setupTex(bumpCv, false);

  return {
    colorTex,
    roughTex,
    bumpTex,
    setRepeat(u, v) {
      colorTex.repeat.set(u, v);
      roughTex.repeat.set(u, v);
      bumpTex.repeat.set(u, v);
    },
    dispose() {
      colorTex.dispose();
      roughTex.dispose();
      bumpTex.dispose();
    }
  };
}

/**
 * Єдиний офлайн PMREMGenerator + RoomEnvironment (сумісно з renderOnDemand).
 * Забезпечує реалістичні металеві бліки на сатиновій сталі, фасках 37,5° і різьбах.
 */
export function createStudioEnvironment(renderer) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    pmrem.dispose();

    return {
      texture: renderTarget.texture,
      dispose() {
        renderTarget.dispose();
      }
    };
  } catch (_) {
    return { texture: null, dispose() {} };
  }
}

/**
 * Єдине студійне освітлення під RoomEnvironment (чистий сатиновий метал без засвіту).
 */
export function addStudioLights(scene, radius = 1200) {
  const hemi = new THREE.HemisphereLight(0xe2ecf8, 0x162032, 0.95);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 1.55);
  key.position.set(-0.38 * radius, 0.53 * radius, 0.76 * radius);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xcbd5e1, 0.80);
  fill.position.set(0.66 * radius, 0.25 * radius, 0.71 * radius);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0x93c5fd, 0.52);
  rim.position.set(0.35 * radius, -0.74 * radius, 0.57 * radius);
  scene.add(rim);

  return { hemi, key, fill, rim };
}

/**
 * Реальні металеві пресети суднобудівних сплавів для баз даних (без кислотного пластику).
 */
export const REF_METAL_PRESETS = {
  STEEL:  { color: 0xb8c4d2, metalness: 0.80, roughness: 0.30, envMapIntensity: 0.95 },
  CS:     { color: 0xb8c4d2, metalness: 0.80, roughness: 0.30, envMapIntensity: 0.95 },
  INOX:   { color: 0xd8e2ec, metalness: 0.86, roughness: 0.24, envMapIntensity: 1.08 },
  SS:     { color: 0xd8e2ec, metalness: 0.86, roughness: 0.24, envMapIntensity: 1.08 },
  DUPLEX: { color: 0xbecbd9, metalness: 0.85, roughness: 0.26, envMapIntensity: 1.02 },
  CUNI:   { color: 0xc99a7c, metalness: 0.82, roughness: 0.28, envMapIntensity: 0.98 },
  COPPER: { color: 0xc8704e, metalness: 0.84, roughness: 0.26, envMapIntensity: 1.02 },
  ALUM:   { color: 0xd0d8e0, metalness: 0.76, roughness: 0.34, envMapIntensity: 0.90 },
  HYDR:   { color: 0x7d92a8, metalness: 0.82, roughness: 0.30, envMapIntensity: 0.95 }
};

export function createRefMetalMaterial(matId, satin, sceneSpan = 200) {
  const key = String(matId || "STEEL").toUpperCase();
  const p = REF_METAL_PRESETS[key] || REF_METAL_PRESETS.STEEL;
  const mainBump = Math.max(0.05, 0.0028 * sceneSpan);
  return new THREE.MeshStandardMaterial({
    color: p.color,
    map: satin ? satin.colorTex : null,
    metalness: p.metalness,
    roughness: p.roughness,
    roughnessMap: satin ? satin.roughTex : null,
    bumpMap: satin ? satin.bumpTex : null,
    bumpScale: mainBump,
    envMapIntensity: p.envMapIntensity
  });
}

/**
 * Фабрика затверджених суцільних металевих матеріалів із поперечним сатином 512×512.
 * Холодна шліфована сталь (#b8c4d2 / #cfd8e3), приглушені металіки #0057B7 і #d99b00,
 * яскраві 37,5° V-фаски (#f2f7fc) і темні порожнисті торці.
 */
export function createUAMaterials(satin, sceneSpan = 688) {
  const mainBump = Math.max(0.06, 0.0030 * sceneSpan);
  const bevelBump = Math.max(0.03, 0.0016 * sceneSpan);

  return {
    // Straight Pipe (Brushed Satin Steel)
    pipe: new THREE.MeshStandardMaterial({
      color: 0xc2cddb,
      map: satin.colorTex,
      metalness: 0.80,
      roughness: 0.32,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: mainBump,
      envMapIntensity: 0.95
    }),
    // Lower / Active Elbow (Muted Metallic Gold #d99b00)
    elbowBot: new THREE.MeshStandardMaterial({
      color: 0xd99b00,
      map: satin.colorTex,
      metalness: 0.75,
      roughness: 0.34,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: mainBump,
      envMapIntensity: 0.92
    }),
    // Upper / Cutoff Elbow (Muted Metallic Blue #0057B7)
    elbowTop: new THREE.MeshStandardMaterial({
      color: 0x0057b7,
      map: satin.colorTex,
      metalness: 0.74,
      roughness: 0.34,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: mainBump,
      envMapIntensity: 0.92
    }),
    // Machined 37.5° Weld Bevel (#f2f7fc)
    bevel: new THREE.MeshStandardMaterial({
      color: 0xf2f7fc,
      map: satin.colorTex,
      metalness: 0.84,
      roughness: 0.24,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: bevelBump,
      envMapIntensity: 1.15
    }),
    // Торцеві кільця (притуплення фаски)
    rim: new THREE.MeshStandardMaterial({
      color: 0xdce6f2,
      map: satin.colorTex,
      metalness: 0.82,
      roughness: 0.26,
      envMapIntensity: 1.05
    }),
    // Порожнистий темний внутрішній канал #0d1522
    bore: new THREE.MeshStandardMaterial({
      color: 0x0d1522,
      metalness: 0.22,
      roughness: 0.88
    }),
    // Темний корінь стику на дні V-фаски #0a1019
    seam: new THREE.MeshStandardMaterial({
      color: 0x0a1019,
      metalness: 0.28,
      roughness: 0.85
    }),
    // Кольорові дуги розмітки
    tubeR: new THREE.MeshBasicMaterial({ color: 0xf05a5b }),
    tubeG: new THREE.MeshBasicMaterial({ color: 0x22c55e }),
    tubeB: new THREE.MeshBasicMaterial({ color: 0x2563eb }),
    // Референсний 3D-куб для просторових 3D Rolling обводів (A × H × B строго по торцях)
    boxEdge: new THREE.LineBasicMaterial({
      color: 0x8ab4e8,
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    }),
    boxDiag: new THREE.LineDashedMaterial({
      color: 0x94bce8,
      transparent: true,
      opacity: 0.40,
      dashSize: 20,
      gapSize: 12,
      depthWrite: false
    }),
    boxFloor: new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    boxWall: new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.058,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  };
}

/**
 * Динамічне оновлення bumpScale відповідно до габариту поточної сцени.
 */
export function updateMaterialsBumpScale(mats, sceneSpan) {
  if (!mats || !Number.isFinite(sceneSpan) || sceneSpan <= 0) return;
  const mainBump = Math.max(0.06, 0.0032 * sceneSpan);
  const bevelBump = Math.max(0.03, 0.00172 * sceneSpan);
  if (mats.pipe) mats.pipe.bumpScale = mainBump;
  if (mats.elbowBot) mats.elbowBot.bumpScale = mainBump;
  if (mats.elbowTop) mats.elbowTop.bumpScale = mainBump;
  if (mats.bevel) mats.bevel.bumpScale = bevelBump;
}

/**
 * Безпечне звільнення всіх матеріалів.
 */
export function disposeMaterials(mats) {
  if (!mats) return;
  for (const key of Object.keys(mats)) {
    const m = mats[key];
    if (m && typeof m.dispose === "function") {
      m.dispose();
    }
  }
}
