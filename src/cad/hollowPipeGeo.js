import * as THREE from "three";
import { clamp } from "../data/pipeDatabase.js";

const D2R = Math.PI / 180;

/**
 * Порожнистий циліндр із рівномірними зварними фасками 37.5° на торцях.
 * Групи матеріалів:
 *   0 — зовнішня сатинова стінка
 *   1 — торцеві кільця (притуплення фаски)
 *   2 — темний внутрішній канал
 *   3 — шліфовані зварні фаски 37.5°
 */
export function createHollowCylinder(
  length,
  od,
  wall,
  radialSegs = 40,
  opts = { bevelStart: true, bevelEnd: true }
) {
  const rOut = od * 0.5;
  const rIn = Math.max(0.35, rOut - wall);
  const h = length * 0.5;
  const vRepeat = Math.max(0.5, length / (od * 1.45));

  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const targetAxial = Math.max(bevDepth * 1.32, od * 0.046);
  const maxAxial = length * 0.25;
  const abS = opts.bevelStart !== false ? Math.min(targetAxial, maxAxial) : 0;
  const abE = opts.bevelEnd !== false ? Math.min(targetAxial, maxAxial) : 0;
  const rLand = rOut - bevDepth;
  const slopeCos = Math.cos(37.5 * D2R);
  const slopeSin = Math.sin(37.5 * D2R);

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();

  const pushVert = (x, y, z, nx, ny, nz, u, v) => {
    pos.push(x, y, z);
    norm.push(nx, ny, nz);
    uvs.push(u, v);
    return pos.length / 3 - 1;
  };

  // Група 0: зовнішня сатинова стінка (між фасками)
  const g0Start = idx.length;
  const outBase = pos.length / 3;
  const y0 = -h + abS;
  const y1 = h - abE;
  const v0 = ((y0 + h) / Math.max(0.1, length)) * vRepeat;
  const v1 = ((y1 + h) / Math.max(0.1, length)) * vRepeat;

  for (let i = 0; i <= radialSegs; i++) {
    const u = i / radialSegs;
    const th = i === radialSegs ? 0 : u * Math.PI * 2;
    const c = Math.cos(th);
    const s = Math.sin(th);
    pushVert(rOut * c, y0, rOut * s, c, 0, s, u, v0);
    pushVert(rOut * c, y1, rOut * s, c, 0, s, u, v1);
  }
  for (let i = 0; i < radialSegs; i++) {
    const a = outBase + i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  geo.addGroup(g0Start, idx.length - g0Start, 0);

  // Група 1: верхній та нижній торці (притуплення фаски)
  const g1Start = idx.length;
  const rTopEnd = abE > 0 ? rLand : rOut;
  const rBotEnd = abS > 0 ? rLand : rOut;

  const topBase = pos.length / 3;
  for (let i = 0; i <= radialSegs; i++) {
    const u = i / radialSegs;
    const th = i === radialSegs ? 0 : u * Math.PI * 2;
    const c = Math.cos(th);
    const s = Math.sin(th);
    pushVert(rTopEnd * c, h, rTopEnd * s, 0, 1, 0, u, 1);
    pushVert(rIn * c, h, rIn * s, 0, 1, 0, u, 0);
  }
  for (let i = 0; i < radialSegs; i++) {
    const a = topBase + i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }

  const botBase = pos.length / 3;
  for (let i = 0; i <= radialSegs; i++) {
    const u = i / radialSegs;
    const th = i === radialSegs ? 0 : u * Math.PI * 2;
    const c = Math.cos(th);
    const s = Math.sin(th);
    pushVert(rBotEnd * c, -h, rBotEnd * s, 0, -1, 0, u, 1);
    pushVert(rIn * c, -h, rIn * s, 0, -1, 0, u, 0);
  }
  for (let i = 0; i < radialSegs; i++) {
    const a = botBase + i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  // Група 2: темний внутрішній канал труби
  const g2Start = idx.length;
  const inBase = pos.length / 3;
  for (let i = 0; i <= radialSegs; i++) {
    const u = i / radialSegs;
    const th = i === radialSegs ? 0 : u * Math.PI * 2;
    const c = Math.cos(th);
    const s = Math.sin(th);
    pushVert(rIn * c, -h, rIn * s, -c, 0, -s, u, 0);
    pushVert(rIn * c, h, rIn * s, -c, 0, -s, u, vRepeat);
  }
  for (let i = 0; i < radialSegs; i++) {
    const a = inBase + i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  geo.addGroup(g2Start, idx.length - g2Start, 2);

  // Група 3: шліфовані зварні фаски 37.5° на торцях труби
  if (abS > 0 || abE > 0) {
    const g3Start = idx.length;
    if (abE > 0) {
      const tb = pos.length / 3;
      for (let i = 0; i <= radialSegs; i++) {
        const u = i / radialSegs;
        const th = i === radialSegs ? 0 : u * Math.PI * 2;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const nx = c * slopeCos;
        const ny = slopeSin;
        const nz = s * slopeCos;
        pushVert(rOut * c, y1, rOut * s, nx, ny, nz, u, v1);
        pushVert(rLand * c, h, rLand * s, nx, ny, nz, u, vRepeat);
      }
      for (let i = 0; i < radialSegs; i++) {
        const a = tb + i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    if (abS > 0) {
      const bb = pos.length / 3;
      for (let i = 0; i <= radialSegs; i++) {
        const u = i / radialSegs;
        const th = i === radialSegs ? 0 : u * Math.PI * 2;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const nx = c * slopeCos;
        const ny = -slopeSin;
        const nz = s * slopeCos;
        pushVert(rLand * c, -h, rLand * s, nx, ny, nz, u, 0);
        pushVert(rOut * c, y0, rOut * s, nx, ny, nz, u, v0);
      }
      for (let i = 0; i < radialSegs; i++) {
        const a = bb + i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    geo.addGroup(g3Start, idx.length - g3Start, 3);
  }

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Порожнистий відвід із рівномірними зварними фасками 37.5° по дузі [uStart, uEnd].
 * Змінний кутовий відступ Δu(v) = arcsin(a / (R + r · cos v)) усуває клиновидність фаски.
 *
 * Групи матеріалів:
 *   0 — зовнішня сатинова оболонка відводу
 *   1 — торцеві кільця (притуплення фаски)
 *   2 — темний внутрішній канал
 *   3 — шліфовані зварні фаски 37.5°
 */
export function createHollowElbow(
  center,
  eU,
  eV,
  eWInput,
  bendR,
  od,
  wall,
  uStart,
  uEnd,
  uSegs = 36,
  vSegs = 40,
  opts = { bevelStart: true, bevelEnd: true }
) {
  const eW = eWInput || new THREE.Vector3().crossVectors(eU, eV).normalize();
  const rOut = od * 0.5;
  const rIn = Math.max(0.35, rOut - wall);
  const totalSpan = Math.max(0.001, uEnd - uStart);
  const vRepeat = Math.max(0.85, (bendR * Math.PI * 0.5) / (od * 1.45));

  const minR = Math.max(0.6, bendR - rOut);
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const targetAxial = Math.max(bevDepth * 1.32, od * 0.046);
  const wantStart = opts.bevelStart !== false;
  const wantEnd = opts.bevelEnd !== false;
  const bothBev = Boolean(wantStart && wantEnd);
  const maxAngAtIntrados = Math.min(0.65, totalSpan * (bothBev ? 0.36 : 0.72));
  const maxAxialSafe = minR * Math.sin(maxAngAtIntrados);
  const abS = wantStart ? Math.min(targetAxial, maxAxialSafe) : 0;
  const abE = wantEnd ? Math.min(targetAxial, maxAxialSafe) : 0;

  const rLand = rOut - bevDepth;
  const slopeCos = Math.cos(37.5 * D2R);
  const slopeSin = Math.sin(37.5 * D2R);

  const uStartOut = cv =>
    abS > 0 ? uStart + Math.asin(clamp(abS / Math.max(0.5, bendR + rOut * cv), 0, 0.92)) : uStart;
  const uEndOut = cv =>
    abE > 0 ? uEnd - Math.asin(clamp(abE / Math.max(0.5, bendR + rOut * cv), 0, 0.92)) : uEnd;
  const uConstStart = () => uStart;
  const uConstEnd = () => uEnd;

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();

  const radDir = new THREE.Vector3();
  const tgDir = new THREE.Vector3();
  const nVec = new THREE.Vector3();
  const pt = new THREE.Vector3();

  const pushArcBand = (u0Fn, u1Fn, r0, r1, steps, nTilt, flipNormal) => {
    const base = pos.length / 3;
    const cols = vSegs + 1;
    for (let iu = 0; iu <= steps; iu++) {
      const f = iu / steps;
      const rCur = r0 + (r1 - r0) * f;

      for (let iv = 0; iv <= vSegs; iv++) {
        const tv = iv / vSegs;
        const vAng = iv === vSegs ? 0 : tv * Math.PI * 2;
        const cv = Math.cos(vAng);
        const sv = Math.sin(vAng);

        const u0 = u0Fn(cv);
        const u1 = u1Fn(cv);
        const uAng = u0 + (u1 - u0) * f;
        const vCoord = (uAng / (Math.PI * 0.5)) * vRepeat;
        const cu = Math.cos(uAng);
        const su = Math.sin(uAng);

        radDir.set(
          eU.x * cu + eV.x * su,
          eU.y * cu + eV.y * su,
          eU.z * cu + eV.z * su
        );
        tgDir.set(
          -eU.x * su + eV.x * cu,
          -eU.y * su + eV.y * cu,
          -eU.z * su + eV.z * cu
        );

        if (nTilt === 0) {
          nVec.set(
            radDir.x * cv + eW.x * sv,
            radDir.y * cv + eW.y * sv,
            radDir.z * cv + eW.z * sv
          );
        } else {
          const rx = radDir.x * cv + eW.x * sv;
          const ry = radDir.y * cv + eW.y * sv;
          const rz = radDir.z * cv + eW.z * sv;
          nVec
            .set(
              rx * slopeCos + tgDir.x * slopeSin * nTilt,
              ry * slopeCos + tgDir.y * slopeSin * nTilt,
              rz * slopeCos + tgDir.z * slopeSin * nTilt
            )
            .normalize();
        }

        pt.copy(center)
          .addScaledVector(radDir, bendR + rCur * cv)
          .addScaledVector(eW, rCur * sv);

        if (flipNormal) nVec.negate();
        pos.push(pt.x, pt.y, pt.z);
        norm.push(nVec.x, nVec.y, nVec.z);
        uvs.push(tv, vCoord);
      }
    }

    const start = idx.length;
    for (let iu = 0; iu < steps; iu++) {
      for (let iv = 0; iv < vSegs; iv++) {
        const a = base + iu * cols + iv;
        const b = base + (iu + 1) * cols + iv;
        const c = a + 1;
        const d = b + 1;
        if (!flipNormal) {
          idx.push(a, b, c, b, d, c);
        } else {
          idx.push(a, c, b, b, c, d);
        }
      }
    }
    return { start, count: idx.length - start };
  };

  const buildEndRing = (uAng, rOutEnd, flipCap) => {
    const cu = Math.cos(uAng);
    const su = Math.sin(uAng);
    radDir.set(
      eU.x * cu + eV.x * su,
      eU.y * cu + eV.y * su,
      eU.z * cu + eV.z * su
    );
    const capN = new THREE.Vector3(
      -eU.x * su + eV.x * cu,
      -eU.y * su + eV.y * cu,
      -eU.z * su + eV.z * cu
    );
    if (!flipCap) capN.negate();

    const base = pos.length / 3;
    for (let iv = 0; iv <= vSegs; iv++) {
      const tv = iv / vSegs;
      const vAng = iv === vSegs ? 0 : tv * Math.PI * 2;
      const cv = Math.cos(vAng);
      const sv = Math.sin(vAng);

      pt.copy(center)
        .addScaledVector(radDir, bendR + rIn * cv)
        .addScaledVector(eW, rIn * sv);
      pos.push(pt.x, pt.y, pt.z);
      norm.push(capN.x, capN.y, capN.z);
      uvs.push(tv, 0);

      pt.copy(center)
        .addScaledVector(radDir, bendR + rOutEnd * cv)
        .addScaledVector(eW, rOutEnd * sv);
      pos.push(pt.x, pt.y, pt.z);
      norm.push(capN.x, capN.y, capN.z);
      uvs.push(tv, 1);
    }

    for (let iv = 0; iv < vSegs; iv++) {
      const iIn0 = base + iv * 2;
      const iOut0 = iIn0 + 1;
      const iIn1 = iIn0 + 2;
      const iOut1 = iIn0 + 3;
      if (!flipCap) {
        idx.push(iIn0, iOut0, iOut1, iIn0, iOut1, iIn1);
      } else {
        idx.push(iIn0, iOut1, iOut0, iIn0, iIn1, iOut1);
      }
    }
  };

  // Група 0: зовнішня сатинова оболонка відводу
  const g0 = pushArcBand(uStartOut, uEndOut, rOut, rOut, uSegs, 0, false);
  geo.addGroup(g0.start, g0.count, 0);

  // Група 1: обидва торцеві кільця (притуплення фаски)
  const g1Start = idx.length;
  buildEndRing(uStart, abS > 0 ? rLand : rOut, false);
  buildEndRing(uEnd, abE > 0 ? rLand : rOut, true);
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  // Група 2: внутрішній канал відводу
  const g2 = pushArcBand(
    uConstStart,
    uConstEnd,
    rIn,
    rIn,
    Math.max(10, Math.round(uSegs * 0.75)),
    0,
    true
  );
  geo.addGroup(g2.start, g2.count, 2);

  // Група 3: рівномірні шліфовані зварні фаски 37.5°
  if (abS > 0 || abE > 0) {
    const g3Start = idx.length;
    if (abS > 0) pushArcBand(uConstStart, uStartOut, rLand, rOut, 2, -1, false);
    if (abE > 0) pushArcBand(uEndOut, uConstEnd, rOut, rLand, 2, 1, false);
    geo.addGroup(g3Start, idx.length - g3Start, 3);
  }

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Гладкий профіль концентричного переходу з циліндричними поясками на обох кінцях.
 */
export function buildReducerProfileFn(R1, R2, H) {
  const c1 = H * 0.16;
  const c2 = H * 0.16;
  const blend = H * 0.09;

  const rawR = x => {
    if (x <= c1) return R1;
    if (x >= H - c2) return R2;
    const t = (x - c1) / Math.max(1e-6, H - c1 - c2);
    return R1 + (R2 - R1) * t;
  };

  return x => {
    const x0 = clamp(x - blend * 0.45, 0, H);
    const x1 = clamp(x, 0, H);
    const x2 = clamp(x + blend * 0.45, 0, H);
    if (x <= c1 - blend * 0.5) return R1;
    if (x >= H - c2 + blend * 0.5) return R2;
    return (rawR(x0) + 2 * rawR(x1) + rawR(x2)) * 0.25;
  };
}

/**
 * Порожнистий сегмент концентричного переходу [xStart, xEnd] із шліфованими V-фасками 37.5°.
 * Групи матеріалів: 0 — зовнішня оболонка, 1 — торці, 2 — внутрішній канал, 3 — фаски 37.5°.
 */
export function createHollowReducerSegment(rFn, xStart, xEnd, H, wall, radialSegs = 44) {
  const len = Math.max(0.05, xEnd - xStart);
  const rStart = rFn(xStart);
  const rEnd = rFn(xEnd);
  const bevDepth = Math.min(wall * 0.62, Math.min(rStart, rEnd) * 0.18, len * 0.18);
  const axialBev = Math.min(Math.max(bevDepth * 1.25, H * 0.022), len * 0.22);
  const slopeCos = Math.cos(37.5 * D2R);
  const slopeSin = Math.sin(37.5 * D2R);

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();
  const cols = radialSegs + 1;
  const uvPitch = Math.max(10, H * 0.85);

  const xBody0 = xStart + axialBev;
  const xBody1 = xEnd - axialBev;
  const steps = Math.max(12, Math.round((len / H) * 28));
  const outerStations = [];
  const eps = Math.max(0.05, H * 0.004);

  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const x = xBody0 + (xBody1 - xBody0) * f;
    const r = rFn(x);
    const xa = clamp(x - eps, 0, H);
    const xb = clamp(x + eps, 0, H);
    const drdx = (rFn(xb) - rFn(xa)) / (xb - xa || 1);
    const nLen = Math.hypot(1, drdx) || 1;
    outerStations.push({ x, r, nx: -drdx / nLen, nr: 1 / nLen });
  }

  const pushRevolved = (stList, flipNormal) => {
    const base = pos.length / 3;
    const start = idx.length;
    const sign = flipNormal ? -1 : 1;
    for (let is = 0; is < stList.length; is++) {
      const st = stList[is];
      const vCoord = st.x / uvPitch;
      for (let iv = 0; iv <= radialSegs; iv++) {
        const tv = iv / radialSegs;
        const vAng = iv === radialSegs ? 0 : tv * Math.PI * 2;
        const cv = Math.cos(vAng);
        const sv = Math.sin(vAng);
        pos.push(st.x, st.r * cv, st.r * sv);
        norm.push(st.nx * sign, st.nr * cv * sign, st.nr * sv * sign);
        uvs.push(tv, vCoord);
      }
    }
    for (let is = 0; is < stList.length - 1; is++) {
      for (let iv = 0; iv < radialSegs; iv++) {
        const a = base + is * cols + iv;
        const b = base + (is + 1) * cols + iv;
        const c = a + 1;
        const d = b + 1;
        if (!flipNormal) idx.push(a, c, b, c, d, b);
        else idx.push(a, b, c, c, b, d);
      }
    }
    return { start, count: idx.length - start };
  };

  const g0 = pushRevolved(outerStations, false);
  geo.addGroup(g0.start, g0.count, 0);

  const g1Start = idx.length;
  const addCapRing = (x, rOuterLand, rInner, outwardX) => {
    const base = pos.length / 3;
    for (let iv = 0; iv <= radialSegs; iv++) {
      const tv = iv / radialSegs;
      const vAng = iv === radialSegs ? 0 : tv * Math.PI * 2;
      const cv = Math.cos(vAng);
      const sv = Math.sin(vAng);
      pos.push(x, rInner * cv, rInner * sv);
      norm.push(outwardX, 0, 0);
      uvs.push(tv, 0);
      pos.push(x, rOuterLand * cv, rOuterLand * sv);
      norm.push(outwardX, 0, 0);
      uvs.push(tv, 1);
    }
    for (let iv = 0; iv < radialSegs; iv++) {
      const i0 = base + iv * 2;
      if (outwardX > 0) idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
      else idx.push(i0, i0 + 3, i0 + 1, i0, i0 + 2, i0 + 3);
    }
  };
  const rLand0 = Math.max(0.6, rStart - bevDepth);
  const rLand1 = Math.max(0.6, rEnd - bevDepth);
  const rIn0 = Math.max(0.4, rStart - wall);
  const rIn1 = Math.max(0.4, rEnd - wall);
  addCapRing(xStart, rLand0, rIn0, -1);
  addCapRing(xEnd, rLand1, rIn1, 1);
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  const innerStations = [];
  for (let i = 0; i <= 10; i++) {
    const f = i / 10;
    const x = xStart + len * f;
    innerStations.push({ x, r: Math.max(0.4, rFn(x) - wall), nx: 0, nr: 1 });
  }
  const g2 = pushRevolved(innerStations, true);
  geo.addGroup(g2.start, g2.count, 2);

  const g3Start = idx.length;
  const rBody0 = outerStations[0].r;
  const rBody1 = outerStations[outerStations.length - 1].r;
  pushRevolved(
    [
      { x: xStart, r: rLand0, nx: -slopeSin, nr: slopeCos },
      { x: xBody0, r: rBody0, nx: -slopeSin, nr: slopeCos }
    ],
    false
  );
  pushRevolved(
    [
      { x: xBody1, r: rBody1, nx: slopeSin, nr: slopeCos },
      { x: xEnd, r: rLand1, nx: slopeSin, nr: slopeCos }
    ],
    false
  );
  geo.addGroup(g3Start, idx.length - g3Start, 3);

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Універсальний генератор безшовної суцільної порожнистої гнутої труби за списком
 * ортонормованих правосторонніх станцій { P, T, N, B, s } (T × N = B, 0° скручування),
 * із шліфованими 37.5° фасками лише на двох відкритих торцях (pStartFace, pEndFace)
 * та фізичним кроком поперечного сатину s / (od * 1.45).
 *
 * Групи матеріалів:
 *   0 — суцільна зовнішня сатинова оболонка
 *   1 — торцеві кільця (притуплення фаски)
 *   2 — темний внутрішній канал
 *   3 — шліфовані 37.5° фаски на двох відкритих торцях
 */
export function createSeamlessSweptPipe(
  stations,
  pStartFace,
  pEndFace,
  axialBev,
  od,
  wall,
  radialSegs = 42
) {
  const rOut = od * 0.5;
  const rIn = Math.max(0.8, rOut - wall);
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const rLand = rOut - bevDepth;
  const slopeCos = Math.cos(37.5 * D2R);
  const slopeSin = Math.sin(37.5 * D2R);

  const pos = [];
  const norm = [];
  const uvs = [];
  const idx = [];
  const geo = new THREE.BufferGeometry();
  const cols = radialSegs + 1;
  const uvPitch = od * 1.45;

  const pushSweptShell = (stList, rVal, flipNormal) => {
    const base = pos.length / 3;
    const start = idx.length;
    const sign = flipNormal ? -1 : 1;

    for (let is = 0; is < stList.length; is++) {
      const st = stList[is];
      const vCoord = st.s / uvPitch;
      for (let iv = 0; iv <= radialSegs; iv++) {
        const tv = iv / radialSegs;
        const vAng = iv === radialSegs ? 0 : tv * Math.PI * 2;
        const cv = Math.cos(vAng);
        const sv = Math.sin(vAng);

        const nx = st.N.x * cv + st.B.x * sv;
        const ny = st.N.y * cv + st.B.y * sv;
        const nz = st.N.z * cv + st.B.z * sv;

        pos.push(st.P.x + rVal * nx, st.P.y + rVal * ny, st.P.z + rVal * nz);
        norm.push(nx * sign, ny * sign, nz * sign);
        uvs.push(tv, vCoord);
      }
    }

    for (let is = 0; is < stList.length - 1; is++) {
      for (let iv = 0; iv < radialSegs; iv++) {
        const a = base + is * cols + iv;
        const b = base + (is + 1) * cols + iv;
        const c = a + 1;
        const d = b + 1;
        if (!flipNormal) idx.push(a, c, b, b, c, d);
        else idx.push(a, b, c, b, d, c);
      }
    }
    return { start, count: idx.length - start };
  };

  // Група 0: суцільна зовнішня сатинова оболонка
  const g0 = pushSweptShell(stations, rOut, false);
  geo.addGroup(g0.start, g0.count, 0);

  // Група 1: торцеві кільця (притуплення фаски)
  const g1Start = idx.length;
  const addCapRing = (P, T, N, B, outwardSign) => {
    const base = pos.length / 3;
    const nx = T.x * outwardSign;
    const ny = T.y * outwardSign;
    const nz = T.z * outwardSign;
    for (let iv = 0; iv <= radialSegs; iv++) {
      const tv = iv / radialSegs;
      const vAng = iv === radialSegs ? 0 : tv * Math.PI * 2;
      const cv = Math.cos(vAng);
      const sv = Math.sin(vAng);
      const rx = N.x * cv + B.x * sv;
      const ry = N.y * cv + B.y * sv;
      const rz = N.z * cv + B.z * sv;
      pos.push(P.x + rIn * rx, P.y + rIn * ry, P.z + rIn * rz);
      norm.push(nx, ny, nz);
      uvs.push(tv, 0);
      pos.push(P.x + rLand * rx, P.y + rLand * ry, P.z + rLand * rz);
      norm.push(nx, ny, nz);
      uvs.push(tv, 1);
    }
    for (let iv = 0; iv < radialSegs; iv++) {
      const i0 = base + iv * 2;
      if (outwardSign > 0) idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
      else idx.push(i0, i0 + 3, i0 + 1, i0, i0 + 2, i0 + 3);
    }
  };

  const stFirst = stations[0];
  const stLast = stations[stations.length - 1];
  const sMax = stLast.s;
  addCapRing(pStartFace, stFirst.T, stFirst.N, stFirst.B, -1);
  addCapRing(pEndFace, stLast.T, stLast.N, stLast.B, 1);
  geo.addGroup(g1Start, idx.length - g1Start, 1);

  // Група 2: темний внутрішній канал на всю довжину гнутої труби
  const innerStations = [
    { P: pStartFace, T: stFirst.T, N: stFirst.N, B: stFirst.B, s: 0 },
    ...stations.slice(1, -1),
    { P: pEndFace, T: stLast.T, N: stLast.N, B: stLast.B, s: sMax + axialBev }
  ];
  const g2 = pushSweptShell(innerStations, rIn, true);
  geo.addGroup(g2.start, g2.count, 2);

  // Група 3: шліфовані 37.5° зварні фаски на обох відкритих торцях
  const g3Start = idx.length;
  const addBevelFrustum = (P0, r0, v0, P1, r1, v1, T, N, B, tiltSign) => {
    const base = pos.length / 3;
    for (let iv = 0; iv <= radialSegs; iv++) {
      const tv = iv / radialSegs;
      const vAng = iv === radialSegs ? 0 : tv * Math.PI * 2;
      const cv = Math.cos(vAng);
      const sv = Math.sin(vAng);
      const rx = N.x * cv + B.x * sv;
      const ry = N.y * cv + B.y * sv;
      const rz = N.z * cv + B.z * sv;
      const nx = rx * slopeCos + T.x * slopeSin * tiltSign;
      const ny = ry * slopeCos + T.y * slopeSin * tiltSign;
      const nz = rz * slopeCos + T.z * slopeSin * tiltSign;
      pos.push(P0.x + r0 * rx, P0.y + r0 * ry, P0.z + r0 * rz);
      norm.push(nx, ny, nz);
      uvs.push(tv, v0);
      pos.push(P1.x + r1 * rx, P1.y + r1 * ry, P1.z + r1 * rz);
      norm.push(nx, ny, nz);
      uvs.push(tv, v1);
    }
    for (let iv = 0; iv < radialSegs; iv++) {
      const a = base + iv * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  };

  addBevelFrustum(
    pStartFace,
    rLand,
    0,
    stFirst.P,
    rOut,
    axialBev / uvPitch,
    stFirst.T,
    stFirst.N,
    stFirst.B,
    -1
  );
  addBevelFrustum(
    stLast.P,
    rOut,
    sMax / uvPitch,
    pEndFace,
    rLand,
    (sMax + axialBev) / uvPitch,
    stLast.T,
    stLast.N,
    stLast.B,
    1
  );
  geo.addGroup(g3Start, idx.length - g3Start, 3);

  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * 1. Безшовний гнутий S-обвід у площині XY (2 згини α°).
 */
export function createSeamlessBentSGeometry(od, wall, bendR, ar, straightP, stubLen, radialSegs = 42) {
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const axialBev = Math.min(Math.max(bevDepth * 1.32, od * 0.046), stubLen * 0.35);

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nDown = new THREE.Vector3(sinA, -cosA, 0);
  const eZ = new THREE.Vector3(0, 0, 1);

  const C1 = new THREE.Vector3(0, bendR, 0);
  const pE1End = new THREE.Vector3(bendR * sinA, bendR * (1 - cosA), 0);
  const pE2Start = pE1End.clone().addScaledVector(t1, straightP);
  const C2 = pE2Start.clone().addScaledVector(nDown, bendR);
  const pE2End = C2.clone().add(new THREE.Vector3(0, bendR, 0));

  const stations = [];
  const pushSt = (x, y, theta, s) => {
    const c = Math.cos(theta);
    const sn = Math.sin(theta);
    stations.push({
      P: new THREE.Vector3(x, y, 0),
      T: new THREE.Vector3(c, sn, 0),
      N: new THREE.Vector3(-sn, c, 0),
      B: eZ,
      s
    });
  };

  let sCur = 0;
  const xStartOut = -stubLen + axialBev;
  pushSt(xStartOut, 0, 0, sCur);
  sCur += 0 - xStartOut;
  pushSt(0, 0, 0, sCur);

  const arcSteps = 28;
  for (let i = 1; i <= arcSteps; i++) {
    const th = (ar * i) / arcSteps;
    sCur += (bendR * ar) / arcSteps;
    pushSt(C1.x + bendR * Math.sin(th), C1.y - bendR * Math.cos(th), th, sCur);
  }

  const diagSteps = 8;
  for (let i = 1; i <= diagSteps; i++) {
    const f = i / diagSteps;
    sCur += straightP / diagSteps;
    pushSt(pE1End.x + t1.x * straightP * f, pE1End.y + t1.y * straightP * f, ar, sCur);
  }

  for (let i = 1; i <= arcSteps; i++) {
    const th = ar * (1 - i / arcSteps);
    sCur += (bendR * ar) / arcSteps;
    pushSt(C2.x - bendR * Math.sin(th), C2.y + bendR * Math.cos(th), th, sCur);
  }

  const rightBodyLen = stubLen - axialBev;
  sCur += rightBodyLen;
  pushSt(pE2End.x + rightBodyLen, pE2End.y, 0, sCur);

  const pLeftEnd = new THREE.Vector3(-stubLen, 0, 0);
  const pRightEnd = new THREE.Vector3(pE2End.x + stubLen, pE2End.y, 0);
  const geo = createSeamlessSweptPipe(stations, pLeftEnd, pRightEnd, axialBev, od, wall, radialSegs);
  return { geo, C1, C2, pE1End, pE2Start, pE2End, pLeftEnd, pRightEnd };
}

/**
 * 2. Безшовний гнутий обвід α° + 90° у +Z (на глядача, 0° скручування фрейма).
 */
export function createSeamlessBent90ZGeometry(od, wall, bendR, ar, straightP, stubLen, radialSegs = 42) {
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const axialBev = Math.min(Math.max(bevDepth * 1.32, od * 0.048), stubLen * 0.35);

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);
  const eZ = new THREE.Vector3(0, 0, 1);

  const C1 = new THREE.Vector3(0, bendR, 0);
  const pE1End = new THREE.Vector3(bendR * sinA, bendR * (1 - cosA), 0);
  const pE2Start = pE1End.clone().addScaledVector(t1, straightP);
  const C2 = pE2Start.clone().add(new THREE.Vector3(0, 0, bendR));
  const V2 = pE2Start.clone().addScaledVector(t1, bendR);
  const pBend2End = V2.clone().add(new THREE.Vector3(0, 0, bendR));
  const pOpenFace = pBend2End.clone().add(new THREE.Vector3(0, 0, axialBev));

  const stations = [];
  let sCur = 0;
  const xStartOut = -stubLen + axialBev;
  stations.push({
    P: new THREE.Vector3(xStartOut, 0, 0),
    T: new THREE.Vector3(1, 0, 0),
    N: new THREE.Vector3(0, 1, 0),
    B: eZ.clone(),
    s: sCur
  });
  sCur += 0 - xStartOut;
  stations.push({
    P: new THREE.Vector3(0, 0, 0),
    T: new THREE.Vector3(1, 0, 0),
    N: new THREE.Vector3(0, 1, 0),
    B: eZ.clone(),
    s: sCur
  });

  const arcSteps1 = 26;
  for (let i = 1; i <= arcSteps1; i++) {
    const th = (ar * i) / arcSteps1;
    sCur += (bendR * ar) / arcSteps1;
    const c = Math.cos(th);
    const sn = Math.sin(th);
    stations.push({
      P: new THREE.Vector3(bendR * sn, bendR * (1 - c), 0),
      T: new THREE.Vector3(c, sn, 0),
      N: new THREE.Vector3(-sn, c, 0),
      B: eZ.clone(),
      s: sCur
    });
  }

  const diagSteps = 8;
  for (let i = 1; i <= diagSteps; i++) {
    const f = i / diagSteps;
    sCur += straightP / diagSteps;
    stations.push({
      P: pE1End.clone().addScaledVector(t1, straightP * f),
      T: t1.clone(),
      N: nUp.clone(),
      B: eZ.clone(),
      s: sCur
    });
  }

  const arcSteps2 = 30;
  const halfPi = Math.PI * 0.5;
  for (let i = 1; i <= arcSteps2; i++) {
    const phi = (halfPi * i) / arcSteps2;
    sCur += (bendR * halfPi) / arcSteps2;
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    stations.push({
      P: C2.clone().addScaledVector(t1, bendR * sp).addScaledVector(eZ, -bendR * cp),
      T: t1.clone().multiplyScalar(cp).addScaledVector(eZ, sp),
      N: nUp.clone(),
      B: eZ.clone().multiplyScalar(cp).addScaledVector(t1, -sp),
      s: sCur
    });
  }

  const pLeftEnd = new THREE.Vector3(-stubLen, 0, 0);
  const geo = createSeamlessSweptPipe(stations, pLeftEnd, pOpenFace, axialBev, od, wall, radialSegs);
  return { geo, C1, C2, pE1End, pE2Start, V2, pOpenFace, pLeftEnd };
}

/**
 * 3. Безшовний гнутий поворот 90° у площині XY (α + β = 90°, вихід строго у +Y).
 */
export function createSeamlessBentTurn90Geometry(od, wall, bendR, ar, straightP, stubLen, radialSegs = 42) {
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const axialBev = Math.min(Math.max(bevDepth * 1.32, od * 0.048), stubLen * 0.35);

  const halfPi = Math.PI * 0.5;
  const br = halfPi - ar;
  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const t1 = new THREE.Vector3(cosA, sinA, 0);
  const nUp = new THREE.Vector3(-sinA, cosA, 0);
  const eZ = new THREE.Vector3(0, 0, 1);

  const C1 = new THREE.Vector3(0, bendR, 0);
  const pE1End = new THREE.Vector3(bendR * sinA, bendR * (1 - cosA), 0);
  const pE2Start = pE1End.clone().addScaledVector(t1, straightP);
  const C2 = pE2Start.clone().addScaledVector(nUp, bendR);
  const pE2End = C2.clone().add(new THREE.Vector3(bendR, 0, 0));

  const K1 = bendR * Math.tan(ar * 0.5);
  const K2 = bendR * Math.tan(br * 0.5);
  const V1 = new THREE.Vector3(K1, 0, 0);
  const V2 = pE2Start.clone().addScaledVector(t1, K2);

  const stations = [];
  const pushSt = (P, theta, s) => {
    const c = Math.cos(theta);
    const sn = Math.sin(theta);
    stations.push({
      P,
      T: new THREE.Vector3(c, sn, 0),
      N: new THREE.Vector3(-sn, c, 0),
      B: eZ,
      s
    });
  };

  let sCur = 0;
  const xStartOut = -stubLen + axialBev;
  pushSt(new THREE.Vector3(xStartOut, 0, 0), 0, sCur);
  sCur += 0 - xStartOut;
  pushSt(new THREE.Vector3(0, 0, 0), 0, sCur);

  const arcSteps1 = 26;
  for (let i = 1; i <= arcSteps1; i++) {
    const th = (ar * i) / arcSteps1;
    sCur += (bendR * ar) / arcSteps1;
    pushSt(new THREE.Vector3(C1.x + bendR * Math.sin(th), C1.y - bendR * Math.cos(th), 0), th, sCur);
  }

  const diagSteps = 8;
  for (let i = 1; i <= diagSteps; i++) {
    const f = i / diagSteps;
    sCur += straightP / diagSteps;
    pushSt(pE1End.clone().addScaledVector(t1, straightP * f), ar, sCur);
  }

  const arcSteps2 = 24;
  for (let i = 1; i <= arcSteps2; i++) {
    const th = ar + (br * i) / arcSteps2;
    sCur += (bendR * br) / arcSteps2;
    pushSt(new THREE.Vector3(C2.x + bendR * Math.sin(th), C2.y - bendR * Math.cos(th), 0), th, sCur);
  }

  const topBodyLen = stubLen - axialBev;
  sCur += topBodyLen;
  pushSt(new THREE.Vector3(pE2End.x, pE2End.y + topBodyLen, 0), halfPi, sCur);

  const pLeftEnd = new THREE.Vector3(-stubLen, 0, 0);
  const pTopEnd = new THREE.Vector3(pE2End.x, pE2End.y + stubLen, 0);
  const geo = createSeamlessSweptPipe(stations, pLeftEnd, pTopEnd, axialBev, od, wall, radialSegs);
  return { geo, C1, C2, V1, V2, pE1End, pE2Start, pE2End, pLeftEnd, pTopEnd };
}

/**
 * 4. Безшовний просторовий гнутий 3D Rolling (паралельний вихід +X у повернутій площині θ).
 */
export function createSeamlessBent3DRollGeometry(
  od,
  wall,
  bendR,
  ar,
  rollTheta,
  straightP,
  stubLen,
  radialSegs = 42
) {
  const bevDepth = Math.min(wall * 0.68, od * 0.052);
  const axialBev = Math.min(Math.max(bevDepth * 1.32, od * 0.048), stubLen * 0.35);

  const sinA = Math.sin(ar);
  const cosA = Math.cos(ar);
  const sinT = Math.sin(rollTheta);
  const cosT = Math.cos(rollTheta);
  const K = bendR * Math.tan(ar * 0.5);

  const vX = new THREE.Vector3(1, 0, 0);
  const uRoll = new THREE.Vector3(0, cosT, -sinT);
  const eBinorm = new THREE.Vector3(0, sinT, cosT);
  const t1 = vX.clone().multiplyScalar(cosA).addScaledVector(uRoll, sinA);
  const nUp = vX.clone().multiplyScalar(-sinA).addScaledVector(uRoll, cosA);
  const nDown = nUp.clone().negate();

  const V1 = new THREE.Vector3(K, 0, 0);
  const C1 = uRoll.clone().multiplyScalar(bendR);
  const pE1End = new THREE.Vector3(bendR * sinA, bendR * (1 - cosA) * cosT, -bendR * (1 - cosA) * sinT);
  const pE2Start = pE1End.clone().addScaledVector(t1, straightP);
  const V2 = pE2Start.clone().addScaledVector(t1, K);
  const C2 = pE2Start.clone().addScaledVector(nDown, bendR);
  const pE2End = C2.clone().addScaledVector(uRoll, bendR);
  const pLeftEnd = new THREE.Vector3(-stubLen, 0, 0);
  const pRightEnd = pE2End.clone().addScaledVector(vX, stubLen);

  const stations = [];
  const pushSt = (P, phi, s) => {
    const c = Math.cos(phi);
    const sn = Math.sin(phi);
    stations.push({
      P,
      T: vX.clone().multiplyScalar(c).addScaledVector(uRoll, sn),
      N: vX.clone().multiplyScalar(-sn).addScaledVector(uRoll, c),
      B: eBinorm,
      s
    });
  };

  let sCur = 0;
  const xStartOut = -stubLen + axialBev;
  pushSt(new THREE.Vector3(xStartOut, 0, 0), 0, sCur);
  sCur += 0 - xStartOut;
  pushSt(new THREE.Vector3(0, 0, 0), 0, sCur);

  const arcSteps = 28;
  for (let i = 1; i <= arcSteps; i++) {
    const phi = (ar * i) / arcSteps;
    sCur += (bendR * ar) / arcSteps;
    const pt = C1.clone()
      .addScaledVector(vX, bendR * Math.sin(phi))
      .addScaledVector(uRoll, -bendR * Math.cos(phi));
    pushSt(pt, phi, sCur);
  }

  const diagSteps = 8;
  for (let i = 1; i <= diagSteps; i++) {
    const f = i / diagSteps;
    sCur += straightP / diagSteps;
    pushSt(pE1End.clone().addScaledVector(t1, straightP * f), ar, sCur);
  }

  for (let i = 1; i <= arcSteps; i++) {
    const phi = ar * (1 - i / arcSteps);
    sCur += (bendR * ar) / arcSteps;
    const pt = C2.clone()
      .addScaledVector(vX, -bendR * Math.sin(phi))
      .addScaledVector(uRoll, bendR * Math.cos(phi));
    pushSt(pt, phi, sCur);
  }

  const rightBodyLen = stubLen - axialBev;
  sCur += rightBodyLen;
  pushSt(pE2End.clone().addScaledVector(vX, rightBodyLen), 0, sCur);

  const geo = createSeamlessSweptPipe(stations, pLeftEnd, pRightEnd, axialBev, od, wall, radialSegs);
  const mid1 = C1.clone()
    .addScaledVector(vX, bendR * Math.sin(ar * 0.5))
    .addScaledVector(uRoll, -bendR * Math.cos(ar * 0.5));
  const mid2 = C2.clone()
    .addScaledVector(vX, -bendR * Math.sin(ar * 0.5))
    .addScaledVector(uRoll, bendR * Math.cos(ar * 0.5));

  return { geo, C1, C2, V1, V2, pE1End, pE2Start, pE2End, pLeftEnd, pRightEnd, nUp, mid1, mid2 };
}


