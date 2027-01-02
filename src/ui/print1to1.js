/**
 * Спільний 100% офлайн-генератор точних 1:1 шаблонів (A4 / A3):
 *  - автоматичний вибір орієнтації (мінімум аркушів),
 *  - розбивка на тайли з нахлестом 10 мм та синіми хрестами суміщення,
 *  - калібрувальна лінійка 100.0 мм на кожному аркуші,
 *  - генерація чистого векторного PDF 1.4 з /PrintScaling /None (без бібліотек і CDN),
 *  - модальне вікно перегляду тайлів, збереження PDF та друку 1:1.
 *
 * Формат вхідної геометрії шаблону (мм):
 *   {
 *     title: string,         // назва шаблону (ASCII-версія у pdfTitle)
 *     pdfTitle: string,
 *     subtitle: string,
 *     pdfSubtitle: string,
 *     filename: string,      // ім'я PDF-файлу
 *     W: number,             // повна ширина розгортки (мм)
 *     H: number,             // повна висота розгортки (мм)
 *     cuts: Array<Array<[number, number]>>,   // полілінії різу (мм, Y вниз від 0..H)
 *     refLines?: Array<[number, number, number, number]>, // сині базові лінії
 *     stations?: Array<{ label: string, x: number, yTop: number, yBot: number, labelY: number }>
 *   }
 */

const PT_PER_MM = 72 / 25.4;

export const PAPER_SIZES = {
  A4: { w: 210, h: 297 },
  A3: { w: 297, h: 420 }
};

export function clipSeg2D(x0, y0, x1, y1, xmin, ymin, xmax, ymax) {
  let t0 = 0;
  let t1 = 1;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const checks = [
    [-dx, x0 - xmin],
    [dx, xmax - x0],
    [-dy, y0 - ymin],
    [dy, ymax - y0]
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-12) {
      if (q < 0) return null;
    } else {
      const ratio = q / p;
      if (p < 0) {
        if (ratio > t1) return null;
        if (ratio > t0) t0 = ratio;
      } else {
        if (ratio < t0) return null;
        if (ratio < t1) t1 = ratio;
      }
    }
  }
  return [x0 + t0 * dx, y0 + t0 * dy, x0 + t1 * dx, y0 + t1 * dy];
}

/**
 * Розбиває один або кілька 1:1 шаблонів на сторінки формату A4 або A3.
 */
export function planTilesForPatterns(patterns, paperKey = "A4") {
  const list = Array.isArray(patterns) ? patterns : [patterns];
  const base = PAPER_SIZES[paperKey] || PAPER_SIZES.A4;
  const margin = 10;
  const overlap = 10;
  const headerH = 14;
  const footerH = 18;

  const evalOrient = (g, pw, ph) => {
    const printW = pw - 2 * margin;
    const printH = ph - 2 * margin - headerH - footerH;
    const stepX = Math.max(20, printW - overlap);
    const stepY = Math.max(20, printH - overlap);
    const cols = g.W <= printW ? 1 : 1 + Math.ceil((g.W - printW) / stepX);
    const rows = g.H <= printH ? 1 : 1 + Math.ceil((g.H - printH) / stepY);
    return { pw, ph, printW, printH, stepX, stepY, cols, rows, total: cols * rows };
  };

  const tiles = [];
  for (const g of list) {
    const land = evalOrient(g, base.h, base.w);
    const port = evalOrient(g, base.w, base.h);
    const best = land.total <= port.total ? land : port;

    for (let row = 0; row < best.rows; row++) {
      for (let col = 0; col < best.cols; col++) {
        tiles.push({
          g,
          paperKey,
          pageW: best.pw,
          pageH: best.ph,
          margin,
          overlap,
          headerH,
          footerH,
          printW: best.printW,
          printH: best.printH,
          row,
          col,
          rows: best.rows,
          cols: best.cols,
          x0: col * best.stepX,
          y0: row * best.stepY
        });
      }
    }
  }
  return tiles;
}

/**
 * Рендерить один тайл у точний SVG (у міліметрах) для прев'ю та браузерного друку 1:1.
 */
export function renderTileToSVG(tile, pageIdx, totalPages) {
  const { g, pageW, pageH, margin, overlap, headerH, printW, printH, row, col, rows, cols, x0, y0 } =
    tile;
  const boxX = margin;
  const boxY = margin + headerH;
  const clipId = `cp1to1_${pageIdx}_${row}_${col}`;
  const toSvgX = gx => boxX + (gx - x0);
  const toSvgY = gy => boxY + (gy - y0);

  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${pageW}mm" height="${pageH}mm" viewBox="0 0 ${pageW} ${pageH}">
    <defs><clipPath id="${clipId}"><rect x="${boxX}" y="${boxY}" width="${printW}" height="${printH}"/></clipPath></defs>
    <rect x="0" y="0" width="${pageW}" height="${pageH}" fill="#ffffff"/>
    <rect x="${boxX}" y="${boxY}" width="${printW}" height="${printH}" fill="none" stroke="#94a3b8" stroke-width="0.35" stroke-dasharray="2,2"/>`;

  out += `<text x="${boxX}" y="${margin + 4.5}" font-family="Inter, Arial, sans-serif" font-size="3.4" font-weight="800" fill="#0f172a">${g.title}</text>`;
  out += `<text x="${pageW - margin}" y="${margin + 4.5}" font-family="monospace" font-size="3.4" font-weight="800" fill="#0f172a" text-anchor="end">R${row + 1}-C${col + 1} (${pageIdx + 1}/${totalPages}) · 1:1</text>`;
  out += `<text x="${boxX}" y="${margin + 9.2}" font-family="monospace" font-size="2.7" fill="#475569">${g.subtitle}</text>`;

  const cross = (cx, cy) =>
    `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="2.2" fill="none" stroke="#0057b7" stroke-width="0.35"/>` +
    `<line x1="${(cx - 3.5).toFixed(2)}" y1="${cy.toFixed(2)}" x2="${(cx + 3.5).toFixed(2)}" y2="${cy.toFixed(2)}" stroke="#0057b7" stroke-width="0.35"/>` +
    `<line x1="${cx.toFixed(2)}" y1="${(cy - 3.5).toFixed(2)}" x2="${cx.toFixed(2)}" y2="${(cy + 3.5).toFixed(2)}" stroke="#0057b7" stroke-width="0.35"/>`;

  const halfOv = overlap * 0.5;
  if (col < cols - 1) {
    const sx = boxX + printW - halfOv;
    out += `<line x1="${(boxX + printW - overlap).toFixed(2)}" y1="${boxY}" x2="${(boxX + printW - overlap).toFixed(2)}" y2="${(boxY + printH).toFixed(2)}" stroke="#cbd5e1" stroke-width="0.3" stroke-dasharray="1.5,1.5"/>`;
    out +=
      cross(sx, boxY + halfOv) +
      cross(sx, boxY + printH * 0.5) +
      cross(sx, boxY + printH - halfOv);
  }
  if (col > 0) {
    const sx = boxX + halfOv;
    out +=
      cross(sx, boxY + halfOv) +
      cross(sx, boxY + printH * 0.5) +
      cross(sx, boxY + printH - halfOv);
  }
  if (row < rows - 1) {
    const sy = boxY + printH - halfOv;
    out += cross(boxX + halfOv, sy) + cross(boxX + printW - halfOv, sy);
  }
  if (row > 0) {
    const sy = boxY + halfOv;
    out += cross(boxX + halfOv, sy) + cross(boxX + printW - halfOv, sy);
  }

  out += `<g clip-path="url(#${clipId})">`;

  if (g.refLines) {
    for (const rl of g.refLines) {
      out += `<line x1="${toSvgX(rl[0]).toFixed(2)}" y1="${toSvgY(rl[1]).toFixed(2)}" x2="${toSvgX(rl[2]).toFixed(2)}" y2="${toSvgY(rl[3]).toFixed(2)}" stroke="#2563eb" stroke-width="0.35" stroke-dasharray="4,2"/>`;
    }
  }

  if (g.stations) {
    for (const st of g.stations) {
      const sx = toSvgX(st.x);
      if (sx < boxX - 2 || sx > boxX + printW + 2) continue;
      out += `<line x1="${sx.toFixed(2)}" y1="${toSvgY(st.yTop).toFixed(2)}" x2="${sx.toFixed(2)}" y2="${toSvgY(st.yBot).toFixed(2)}" stroke="#94a3b8" stroke-width="0.25" stroke-dasharray="1.5,1.5"/>`;
      if (st.label) {
        out += `<text x="${(sx + 0.8).toFixed(2)}" y="${(toSvgY(st.labelY) - 1.2).toFixed(2)}" font-family="monospace" font-size="2.5" fill="#334155">${st.label}</text>`;
      }
    }
  }

  for (const poly of g.cuts) {
    if (!poly || poly.length < 2) continue;
    const dStr = poly
      .map((pt, i) => `${i === 0 ? "M" : "L"}${toSvgX(pt[0]).toFixed(2)},${toSvgY(pt[1]).toFixed(2)}`)
      .join(" ");
    out += `<path d="${dStr}" fill="none" stroke="#dc2626" stroke-width="0.65" stroke-linejoin="round"/>`;
  }
  out += `</g>`;

  // Обов'язкова калібрувальна лінійка 100.0 мм
  const rX = boxX + 2;
  const rY = pageH - margin - 6;
  const rLen = Math.min(100, printW - 10);
  out += `<line x1="${rX}" y1="${rY}" x2="${rX + rLen}" y2="${rY}" stroke="#0f172a" stroke-width="0.5"/>`;
  for (let mm = 0; mm <= rLen + 0.01; mm += 10) {
    const tickH = mm % 50 === 0 ? 3.5 : 2.0;
    out += `<line x1="${rX + mm}" y1="${rY - tickH}" x2="${rX + mm}" y2="${rY + 1}" stroke="#0f172a" stroke-width="0.35"/>`;
  }
  out += `<text x="${rX}" y="${rY + 4.8}" font-family="monospace" font-size="2.9" font-weight="800" fill="#0f172a">КАЛІБРОВКА: ${rLen.toFixed(1)} mm (1:1)</text>`;
  out += `</svg>`;
  return out;
}

/**
 * Генерує точний векторний PDF 1.4 у масштабі 1:1 (/PrintScaling /None) без зовнішніх бібліотек.
 */
export function generateExactPdfBytes(tiles) {
  const esc = s => String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const pt = mm => (mm * PT_PER_MM).toFixed(2);
  const objs = [];
  const addObj = body => {
    objs.push(body);
    return objs.length;
  };

  const catalogId = addObj("");
  const pagesId = addObj("");
  const fontId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageIds = [];

  tiles.forEach((tile, idx) => {
    const { g, pageW, pageH, margin, overlap, headerH, printW, printH, row, col, rows, cols, x0, y0 } =
      tile;
    const boxX = margin;
    const boxYTop = margin + headerH;
    const toPdfX = gx => (boxX + (gx - x0)) * PT_PER_MM;
    const toPdfY = gy => (pageH - (boxYTop + (gy - y0))) * PT_PER_MM;
    const py = yTopMm => (pageH - yTopMm) * PT_PER_MM;

    const cmds = [];
    cmds.push("0.55 0.60 0.68 RG 0.5 w [3 3] 0 d");
    cmds.push(`${pt(boxX)} ${py(boxYTop + printH).toFixed(2)} ${pt(printW)} ${pt(printH)} re S [] 0 d`);

    const hdr1 = `${g.pdfTitle || "PATTERN 1:1"} | R${row + 1}-C${col + 1} (${idx + 1}/${tiles.length}) | 1:1`;
    const hdr2 = `${g.pdfSubtitle || ""} | PRINT 100% (ACTUAL SIZE)`;
    cmds.push("0.06 0.09 0.16 rg");
    cmds.push(`BT /F1 8.5 Tf ${pt(boxX)} ${py(margin + 4.5).toFixed(2)} Td (${esc(hdr1)}) Tj ET`);
    cmds.push(`BT /F1 7.0 Tf ${pt(boxX)} ${py(margin + 9.0).toFixed(2)} Td (${esc(hdr2)}) Tj ET`);

    const drawCross = (cxMm, cyTopMm) => {
      const cx = cxMm * PT_PER_MM;
      const cy = py(cyTopMm);
      const s = 3.5 * PT_PER_MM;
      cmds.push("0.0 0.34 0.72 RG 0.6 w");
      cmds.push(`${(cx - s).toFixed(2)} ${cy.toFixed(2)} m ${(cx + s).toFixed(2)} ${cy.toFixed(2)} l S`);
      cmds.push(`${cx.toFixed(2)} ${(cy - s).toFixed(2)} m ${cx.toFixed(2)} ${(cy + s).toFixed(2)} l S`);
    };

    const halfOv = overlap * 0.5;
    if (col < cols - 1) {
      const sx = boxX + printW - halfOv;
      drawCross(sx, boxYTop + halfOv);
      drawCross(sx, boxYTop + printH * 0.5);
      drawCross(sx, boxYTop + printH - halfOv);
    }
    if (col > 0) {
      const sx = boxX + halfOv;
      drawCross(sx, boxYTop + halfOv);
      drawCross(sx, boxYTop + printH * 0.5);
      drawCross(sx, boxYTop + printH - halfOv);
    }
    if (row < rows - 1) {
      drawCross(boxX + halfOv, boxYTop + printH - halfOv);
      drawCross(boxX + printW - halfOv, boxYTop + printH - halfOv);
    }
    if (row > 0) {
      drawCross(boxX + halfOv, boxYTop + halfOv);
      drawCross(boxX + printW - halfOv, boxYTop + halfOv);
    }

    const xmin = x0;
    const xmax = x0 + printW;
    const ymin = y0;
    const ymax = y0 + printH;

    if (g.refLines) {
      for (const rl of g.refLines) {
        const seg = clipSeg2D(rl[0], rl[1], rl[2], rl[3], xmin, ymin, xmax, ymax);
        if (seg) {
          cmds.push("0.15 0.39 0.92 RG 0.6 w [6 3] 0 d");
          cmds.push(
            `${toPdfX(seg[0]).toFixed(2)} ${toPdfY(seg[1]).toFixed(2)} m ${toPdfX(seg[2]).toFixed(2)} ${toPdfY(seg[3]).toFixed(2)} l S [] 0 d`
          );
        }
      }
    }

    if (g.stations) {
      cmds.push("0.55 0.62 0.70 RG 0.4 w [2 2] 0 d");
      for (const st of g.stations) {
        if (st.x < xmin - 0.01 || st.x > xmax + 0.01) continue;
        const seg = clipSeg2D(st.x, st.yTop, st.x, st.yBot, xmin, ymin, xmax, ymax);
        if (!seg) continue;
        cmds.push(
          `${toPdfX(seg[0]).toFixed(2)} ${toPdfY(seg[1]).toFixed(2)} m ${toPdfX(seg[2]).toFixed(2)} ${toPdfY(seg[3]).toFixed(2)} l S`
        );
        if (st.label && st.labelY >= ymin && st.labelY <= ymax) {
          cmds.push(
            `BT /F1 6.5 Tf ${(toPdfX(st.x) + 1.5).toFixed(2)} ${(toPdfY(st.labelY) + 2.0).toFixed(2)} Td (${esc(st.label)}) Tj ET`
          );
        }
      }
    }

    cmds.push("0.82 0.12 0.12 RG 1.35 w [] 0 d");
    for (const poly of g.cuts) {
      for (let i = 0; i < poly.length - 1; i++) {
        const seg = clipSeg2D(poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1], xmin, ymin, xmax, ymax);
        if (!seg) continue;
        cmds.push(
          `${toPdfX(seg[0]).toFixed(2)} ${toPdfY(seg[1]).toFixed(2)} m ${toPdfX(seg[2]).toFixed(2)} ${toPdfY(seg[3]).toFixed(2)} l S`
        );
      }
    }

    // Калібрувальна лінійка 100.0 мм
    const rX = boxX + 2;
    const rY = pageH - margin - 6;
    const rLen = Math.min(100, printW - 10);
    cmds.push("0.06 0.09 0.16 RG 0.9 w [] 0 d");
    cmds.push(`${pt(rX)} ${py(rY).toFixed(2)} m ${pt(rX + rLen)} ${py(rY).toFixed(2)} l S`);
    for (let mm = 0; mm <= rLen + 0.01; mm += 10) {
      const th = mm % 50 === 0 ? 3.5 : 2.0;
      cmds.push(`${pt(rX + mm)} ${py(rY - th).toFixed(2)} m ${pt(rX + mm)} ${py(rY + 1).toFixed(2)} l S`);
    }
    cmds.push(
      `BT /F1 7.2 Tf ${pt(rX)} ${py(rY + 4.8).toFixed(2)} Td (${esc(`CALIBRATION RULER: ${rLen.toFixed(1)} mm`)}) Tj ET`
    );

    const stream = cmds.join("\n");
    const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const wPt = pt(pageW);
    const hPt = pt(pageH);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${wPt} ${hPt}] /CropBox [0 0 ${wPt} ${hPt}] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  });

  objs[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R /ViewerPreferences << /PrintScaling /None >> >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objs.forEach((body, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objs.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return new TextEncoder().encode(pdf);
}

function downloadBlob(bytes, filename, mime) {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Створює спільне модальне вікно друку 1:1 (A4 / A3 + PDF 1.4 + SVG прев'ю тайлів).
 */
export function createPrint1to1Modal(modalRoot) {
  const bg = document.createElement("div");
  bg.className = "modal-bg";
  bg.id = "pf-print-modal";
  bg.innerHTML = `
    <div class="modal-sheet" style="max-height:90dvh">
      <div class="sheet-handle-bar"><div class="sheet-handle-pill"></div></div>
      <div class="db-hdr">
        <span class="db-title">Друк шаблону 1:1 (A4 / A3)</span>
        <button class="round-btn" data-pr-close aria-label="Закрити">✕</button>
      </div>
      <div class="pr-controls">
        <div class="mode-switch-pills" style="flex:1">
          <button class="mode-switch-pill active" data-paper="A4">A4 (<span data-a4-cnt>1</span>)</button>
          <button class="mode-switch-pill" data-paper="A3">A3 (<span data-a3-cnt>1</span>)</button>
        </div>
        <div class="pr-badge">100% · Лінійка 100.0 мм</div>
      </div>
      <div class="pr-meta" data-pr-meta></div>
      <div class="pr-tiles-grid" data-pr-grid></div>
      <div class="pr-actions">
        <button class="btn-gloss primary" data-pr-pdf style="height:40px;font-size:12px">⬇ Зберегти PDF 1:1</button>
        <button class="btn-gloss" data-pr-print style="height:40px;font-size:12px;background:#1e293b">🖨 Друк</button>
      </div>
    </div>
  `;
  modalRoot.appendChild(bg);

  let paper = "A4";
  let currentPatterns = [];
  let currentFilename = "pipefitter_pattern_1to1.pdf";

  const close = () => bg.classList.remove("open");
  bg.querySelector("[data-pr-close]").onclick = close;
  bg.onclick = e => {
    if (e.target === bg) close();
  };

  function render() {
    if (!currentPatterns.length) return;
    const a4Tiles = planTilesForPatterns(currentPatterns, "A4");
    const a3Tiles = planTilesForPatterns(currentPatterns, "A3");
    bg.querySelector("[data-a4-cnt]").textContent = `${a4Tiles.length} стор.`;
    bg.querySelector("[data-a3-cnt]").textContent = `${a3Tiles.length} стор.`;
    bg.querySelectorAll("[data-paper]").forEach(b => {
      b.classList.toggle("active", b.dataset.paper === paper);
    });

    const tiles = paper === "A3" ? a3Tiles : a4Tiles;
    const first = currentPatterns[0];
    bg.querySelector("[data-pr-meta]").innerHTML = `
      <b>${first.title}</b><br/>
      <span>${first.subtitle} · Формат ${paper} (${tiles.length} арк.)</span>
    `;
    bg.querySelector("[data-pr-grid]").innerHTML = tiles
      .map(
        (t, i) => `
        <div class="pr-tile-thumb">
          ${renderTileToSVG(t, i, tiles.length)}
          <span>R${t.row + 1}-C${t.col + 1} (${i + 1}/${tiles.length})</span>
        </div>`
      )
      .join("");
  }

  bg.querySelectorAll("[data-paper]").forEach(b => {
    b.onclick = () => {
      paper = b.dataset.paper;
      render();
    };
  });

  bg.querySelector("[data-pr-pdf]").onclick = () => {
    if (!currentPatterns.length) return;
    const tiles = planTilesForPatterns(currentPatterns, paper);
    const bytes = generateExactPdfBytes(tiles);
    downloadBlob(bytes, currentFilename, "application/pdf");
  };

  bg.querySelector("[data-pr-print]").onclick = () => {
    if (!currentPatterns.length) return;
    const tiles = planTilesForPatterns(currentPatterns, paper);
    const w = window.open("", "_blank");
    if (!w) return;
    const svgs = tiles.map((t, i) => `<div class="pg">${renderTileToSVG(t, i, tiles.length)}</div>`).join("");
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      @page{margin:0} body{margin:0;background:#fff} .pg{page-break-after:always;line-height:0}
      .pg:last-child{page-break-after:auto} svg{display:block}
    </style></head><body>${svgs}<script>window.onload=()=>window.print();<\/script></body></html>`);
    w.document.close();
  };

  return {
    open({ patterns, filename }) {
      currentPatterns = Array.isArray(patterns) ? patterns : [patterns];
      currentFilename = filename || "pipefitter_pattern_1to1.pdf";
      paper = "A4";
      render();
      bg.classList.add("open");
    },
    close
  };
}
