import * as THREE from "three";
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
 * М'яка розсіяна студійна envMap (equirectangular -> PMREM).
 */
export function createStudioEnvironment(renderer) {
  try {
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ctx = envCanvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, "#1c2636");
    grad.addColorStop(0.22, "#46566c");
    grad.addColorStop(0.36, "#b4c0cf");
    grad.addColorStop(0.50, "#607085");
    grad.addColorStop(0.68, "#8c9bb0");
    grad.addColorStop(0.84, "#364457");
    grad.addColorStop(1.0, "#161e2b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = "rgba(226,232,240,0.42)";
    ctx.fillRect(0, 54, 512, 28);
    ctx.fillStyle = "rgba(186,214,240,0.28)";
    ctx.fillRect(0, 142, 512, 22);

    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const renderTarget = pmrem.fromEquirectangular(envTex);
    envTex.dispose();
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
 * Єдине студійне освітлення (Unified Studio Lighting Direction):
 * - Hemisphere (0xf1f5f9, 0x1e293b, 0.90)
 * - Key (0xf8fafc, 1.08) from top-left-front (-0.38, +0.53, +0.76)
 * - Fill (0xcbd5e1, 0.58) from right-front (+0.66, +0.25, +0.71)
 * - Rim (0xfef3c7, 0.34) from bottom-right-front (+0.35, -0.74, +0.57)
 */
export function addStudioLights(scene, radius = 1200) {
  // Компенсація фізичного освітлення Three.js r155+ для 1:1 відповідності експозиції r128
  const LIGHT_MULT = 2.6;

  const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x1e293b, 0.90 * LIGHT_MULT);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf8fafc, 1.08 * LIGHT_MULT);
  key.position.set(-0.38 * radius, 0.53 * radius, 0.76 * radius);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xcbd5e1, 0.58 * LIGHT_MULT);
  fill.position.set(0.66 * radius, 0.25 * radius, 0.71 * radius);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xfef3c7, 0.34 * LIGHT_MULT);
  rim.position.set(0.35 * radius, -0.74 * radius, 0.57 * radius);
  scene.add(rim);

  return { hemi, key, fill, rim };
}

/**
 * Фабрика затверджених суцільних металевих матеріалів UA зі масштабованим bumpScale.
 * Відповідає Anti-Frankenstein Unification Contract.
 */
export function createUAMaterials(satin, sceneSpan = 688) {
  const mainBump = Math.max(0.06, 0.0032 * sceneSpan);
  const bevelBump = Math.max(0.03, 0.00172 * sceneSpan);

  return {
    // Straight Pipe (Satin Steel): високий контраст проти яскравих фасок
    pipe: new THREE.MeshStandardMaterial({
      color: 0xb8c4d2,
      map: satin.colorTex,
      metalness: 0.46,
      roughness: 0.58,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: mainBump,
      envMapIntensity: 0.60
    }),
    // Lower / Active Elbow (UA Yellow Satin)
    elbowBot: new THREE.MeshStandardMaterial({
      color: 0xf4bc14,
      map: satin.colorTex,
      metalness: 0.34,
      roughness: 0.58,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: mainBump,
      envMapIntensity: 0.62
    }),
    // Upper / Cutoff Elbow (UA Blue Satin, solid opaque)
    elbowTop: new THREE.MeshStandardMaterial({
      color: 0x1a7ae8,
      map: satin.colorTex,
      metalness: 0.34,
      roughness: 0.56,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: mainBump,
      envMapIntensity: 0.62
    }),
    // Machined 37.5° Weld Bevel (чіткий відблиск шліфованої фаски)
    bevel: new THREE.MeshStandardMaterial({
      color: 0xf2f7fc,
      map: satin.colorTex,
      metalness: 0.52,
      roughness: 0.30,
      roughnessMap: satin.roughTex,
      bumpMap: satin.bumpTex,
      bumpScale: bevelBump,
      envMapIntensity: 0.94
    }),
    // Торцеві кільця (притуплення фаски)
    rim: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: satin.colorTex,
      metalness: 0.44,
      roughness: 0.52,
      envMapIntensity: 0.58
    }),
    // Порожнистий темний внутрішній канал #101824
    bore: new THREE.MeshStandardMaterial({
      color: 0x101824,
      metalness: 0.18,
      roughness: 0.92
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
