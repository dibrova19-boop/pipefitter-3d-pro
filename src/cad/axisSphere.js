/**
 * Патентно-чиста інтерактивна 3D-сфера осей (X, -X, Y, -Y, Z, -Z + ISO).
 * БЕЗ ViewCube (не копіює кубічний гизмо конкурентів).
 * Розташовується у правому верхньому куті 3D-в'юпорта.
 */

const AXES = [
  { id: "+X", lbl: "X",  vec: [1, 0, 0],  col: "#ef4444", yaw: Math.PI * 0.5,  pitch: 0 },
  { id: "-X", lbl: "-X", vec: [-1, 0, 0], col: "#991b1b", yaw: -Math.PI * 0.5, pitch: 0 },
  { id: "+Y", lbl: "Y",  vec: [0, 1, 0],  col: "#22c55e", yaw: 0,              pitch: 1.48 },
  { id: "-Y", lbl: "-Y", vec: [0, -1, 0], col: "#166534", yaw: 0,              pitch: -1.48 },
  { id: "+Z", lbl: "Z",  vec: [0, 0, 1],  col: "#3b82f6", yaw: 0,              pitch: 0 },
  { id: "-Z", lbl: "-Z", vec: [0, 0, -1], col: "#1d4ed8", yaw: Math.PI,        pitch: 0 }
];

export function createAxisSphere(parentEl, { onSelectView } = {}) {
  const host = document.createElement("div");
  host.className = "axis-sphere-host";
  host.innerHTML = `
    <svg class="axis-sphere-svg" viewBox="0 0 68 68" aria-label="3D-сфера осей"></svg>
    <button class="axis-iso-btn" data-iso>ISO</button>
  `;
  parentEl.appendChild(host);

  const svg = host.querySelector(".axis-sphere-svg");
  host.querySelector("[data-iso]").onclick = () => {
    if (typeof onSelectView === "function") {
      onSelectView({ yaw: 0.65, pitch: 0.45, id: "ISO" });
    }
  };

  function update(yaw = 0, pitch = 0) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const cx = 34;
    const cy0 = 34;
    const R = 21;

    // Проєктуємо 6 полюсів осей у систему камери (yaw, pitch)
    const projected = AXES.map(a => {
      const [x, y, z] = a.vec;
      // Rotate around Y by -yaw
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Rotate around X by pitch
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      return {
        ...a,
        sx: cx + x1 * R,
        sy: cy0 - y2 * R,
        depth: z2
      };
    }).sort((a, b) => a.depth - b.depth);

    let out = `<circle cx="${cx}" cy="${cy0}" r="29" fill="rgba(15,23,42,0.58)" stroke="rgba(148,163,184,0.28)" stroke-width="1.2"/>`;
    for (const p of projected) {
      const isFront = p.depth >= -0.05;
      const rDot = isFront ? 8.5 : 6.2;
      const op = isFront ? 1 : 0.48;
      if (isFront) {
        out += `<line x1="${cx}" y1="${cy0}" x2="${p.sx.toFixed(1)}" y2="${p.sy.toFixed(1)}" stroke="${p.col}" stroke-width="1.8" stroke-opacity="0.75"/>`;
      }
      out += `<g data-axis="${p.id}" style="cursor:pointer" opacity="${op}">
        <circle cx="${p.sx.toFixed(1)}" cy="${p.sy.toFixed(1)}" r="${rDot}" fill="${p.col}" stroke="#0f172a" stroke-width="1.2"/>
        <text x="${p.sx.toFixed(1)}" y="${(p.sy + 0.5).toFixed(1)}" fill="#ffffff" font-family="JetBrains Mono,monospace" font-size="${p.lbl.length > 1 ? 6.8 : 8}" font-weight="800" text-anchor="middle" dominant-baseline="middle">${p.lbl}</text>
      </g>`;
    }
    svg.innerHTML = out;

    svg.querySelectorAll("[data-axis]").forEach(g => {
      g.onclick = () => {
        const ax = AXES.find(a => a.id === g.dataset.axis);
        if (ax && typeof onSelectView === "function") {
          onSelectView({ yaw: ax.yaw, pitch: ax.pitch, id: ax.id });
        }
      };
    });
  }

  update(0.65, 0.45);

  return {
    el: host,
    update,
    destroy() {
      if (host.parentElement) host.parentElement.removeChild(host);
    }
  };
}
