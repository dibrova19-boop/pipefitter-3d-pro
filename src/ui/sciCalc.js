const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;

const FN_KEYS = [
  { id: "MC", lbl: "MC" },
  { id: "MR", lbl: "MR" },
  { id: "M+", lbl: "M+" },
  { id: "PI", lbl: "π" },
  { id: "E", lbl: "e" },
  { id: "SHIFT", lbl: "SHIFT", cls: "shift" },
  { id: "sin", lbl: "sin", sub: "sin⁻¹" },
  { id: "cos", lbl: "cos", sub: "cos⁻¹" },
  { id: "tan", lbl: "tan", sub: "tan⁻¹" },
  { id: "ln", lbl: "ln", sub: "eˣ" },
  { id: "log", lbl: "log", sub: "10ˣ" },
  { id: "sqrt", lbl: "√", sub: "∛" },
  { id: "sq", lbl: "x²", sub: "x³" },
  { id: "pow", lbl: "xʸ", sub: "ʸ√x" },
  { id: "fact", lbl: "x!", sub: "x⁻¹" },
  { id: "%", lbl: "%" },
  { id: "(", lbl: "(" },
  { id: ")", lbl: ")" },
  { id: "BS", lbl: "BS" },
  { id: "CA", lbl: "C/AC", cls: "red" }
];

const NUM_KEYS = [
  { id: "7", lbl: "7", cls: "white" },
  { id: "8", lbl: "8", cls: "white" },
  { id: "9", lbl: "9", cls: "white" },
  { id: "/", lbl: "÷", cls: "blue" },
  { id: "4", lbl: "4", cls: "white" },
  { id: "5", lbl: "5", cls: "white" },
  { id: "6", lbl: "6", cls: "white" },
  { id: "*", lbl: "×", cls: "blue" },
  { id: "1", lbl: "1", cls: "white" },
  { id: "2", lbl: "2", cls: "white" },
  { id: "3", lbl: "3", cls: "white" },
  { id: "-", lbl: "−", cls: "blue" },
  { id: "PM", lbl: "±", cls: "white" },
  { id: "0", lbl: "0", cls: "white" },
  { id: ".", lbl: ".", cls: "white" },
  { id: "+", lbl: "+", cls: "blue" },
  { id: "ANS", lbl: "ANS", cls: "ans" },
  { id: "=", lbl: "=", cls: "blue eq" }
];

/**
 * Спільний повноекранний науковий калькулятор у делікатних прозорих синьо-жовтих тонах UA.
 * 1-в-1 із затвердженого еталона 01_w-stype_pilot.html.
 */
export function createSciCalc(modalRoot) {
  const overlay = document.createElement("div");
  overlay.className = "calc-overlay";
  overlay.id = "shared-sci-calc";
  overlay.innerHTML = `
    <div class="calc-shell">
      <div class="calc-hdr">
        <button class="round-btn" data-calc-close title="Закрити">‹</button>
        <div class="calc-brand"><span class="ua-dot"></span><span>PIPEFITTER CALC</span></div>
      </div>
      <div class="calc-lcd">
        <div class="calc-lcd-top">
          <span data-calc-ind>DEG</span>
          <span data-calc-mem></span>
        </div>
        <div class="calc-lcd-expr" data-calc-expr></div>
        <div class="calc-lcd-val" data-calc-val>0</div>
      </div>
      <div class="calc-pad-fn" data-calc-fn></div>
      <div class="calc-pad-num" data-calc-num></div>
    </div>
  `;

  modalRoot.appendChild(overlay);

  const fnBox = overlay.querySelector("[data-calc-fn]");
  const numBox = overlay.querySelector("[data-calc-num]");
  const exprEl = overlay.querySelector("[data-calc-expr]");
  const valEl = overlay.querySelector("[data-calc-val]");
  const indEl = overlay.querySelector("[data-calc-ind]");
  const memEl = overlay.querySelector("[data-calc-mem]");

  fnBox.innerHTML = FN_KEYS.map(k => {
    const inner =
      k.id === "BS"
        ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>`
        : `${k.sub ? `<span class="sub">${k.sub}</span>` : ""}<span>${k.lbl}</span>`;
    return `<button class="ckey ${k.cls || ""}" data-ck="${k.id}">${inner}</button>`;
  }).join("");

  numBox.innerHTML = NUM_KEYS.map(
    k => `<button class="ckey ${k.cls || ""}" data-ck="${k.id}">${k.lbl}</button>`
  ).join("");

  const state = {
    expr: "",
    val: "0",
    ans: 0,
    mem: 0,
    shift: false
  };

  function formatResult(n) {
    if (!Number.isFinite(n)) return "Error";
    const rounded = Math.abs(n) < 1e-12 ? 0 : Number(n.toPrecision(11));
    return String(rounded);
  }

  function evalSafe(raw) {
    const fnMap = {
      sin: x => Math.sin(x * D2R),
      cos: x => Math.cos(x * D2R),
      tan: x => Math.tan(x * D2R),
      asin: x => Math.asin(x) * R2D,
      acos: x => Math.acos(x) * R2D,
      atan: x => Math.atan(x) * R2D,
      ln: x => Math.log(x),
      log: x => Math.log10(x),
      sqrt: x => Math.sqrt(x),
      cbrt: x => Math.cbrt(x),
      exp: x => Math.exp(x),
      fact: x => {
        const n = Math.round(x);
        if (n < 0 || n > 170) return NaN;
        let f = 1;
        for (let i = 2; i <= n; i++) f *= i;
        return f;
      }
    };

    let s = raw
      .replace(/π/g, `(${Math.PI})`)
      .replace(/\be\b/g, `(${Math.E})`)
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/\^/g, "**");

    const open = (s.match(/\(/g) || []).length;
    const close = (s.match(/\)/g) || []).length;
    if (open > close) s += ")".repeat(open - close);

    const exec = new Function(
      "sin",
      "cos",
      "tan",
      "asin",
      "acos",
      "atan",
      "ln",
      "log",
      "sqrt",
      "cbrt",
      "exp",
      "fact",
      `"use strict"; return (${s});`
    );

    return exec(
      fnMap.sin,
      fnMap.cos,
      fnMap.tan,
      fnMap.asin,
      fnMap.acos,
      fnMap.atan,
      fnMap.ln,
      fnMap.log,
      fnMap.sqrt,
      fnMap.cbrt,
      fnMap.exp,
      fnMap.fact
    );
  }

  function syncUI() {
    exprEl.textContent = state.expr;
    valEl.textContent = state.val;
    indEl.textContent = state.shift ? "SHIFT · DEG" : "DEG";
    memEl.textContent = state.mem !== 0 ? `M=${formatResult(state.mem)}` : "";
    const shBtn = fnBox.querySelector('[data-ck="SHIFT"]');
    if (shBtn) shBtn.classList.toggle("on", state.shift);
  }

  function press(k) {
    const sh = state.shift;
    if (k === "SHIFT") {
      state.shift = !state.shift;
      syncUI();
      return;
    }
    if (k === "CA") {
      state.expr = "";
      state.val = "0";
      state.shift = false;
      syncUI();
      return;
    }
    if (k === "BS") {
      state.expr = state.expr.slice(0, -1);
      state.val = state.expr || "0";
      syncUI();
      return;
    }
    if (k === "MC") {
      state.mem = 0;
      syncUI();
      return;
    }
    if (k === "MR") {
      state.expr += String(state.mem);
      state.val = state.expr;
      syncUI();
      return;
    }
    if (k === "M+") {
      const cur = parseFloat(state.val);
      if (Number.isFinite(cur)) state.mem += cur;
      syncUI();
      return;
    }
    if (k === "ANS") {
      state.expr += String(state.ans);
      state.val = state.expr;
      syncUI();
      return;
    }
    if (k === "PI") {
      state.expr += "π";
      state.val = state.expr;
      syncUI();
      return;
    }
    if (k === "E") {
      state.expr += "e";
      state.val = state.expr;
      syncUI();
      return;
    }
    if (k === "PM") {
      if (!state.expr) state.expr = "-";
      else if (state.expr.startsWith("-")) state.expr = state.expr.slice(1);
      else state.expr = "-" + state.expr;
      state.val = state.expr || "0";
      syncUI();
      return;
    }
    if (k === "=") {
      if (!state.expr) return;
      try {
        const res = evalSafe(state.expr);
        const txt = formatResult(res);
        if (txt !== "Error") {
          state.ans = res;
          state.val = txt;
          state.expr = txt;
        } else {
          state.val = "Error";
        }
      } catch (_) {
        state.val = "Error";
      }
      state.shift = false;
      syncUI();
      return;
    }

    const opMap = { "/": "÷", "*": "×", "-": "−", "+": "+", "%": "/100" };
    if (opMap[k]) {
      state.expr += opMap[k];
    } else if (k === "sin" || k === "cos" || k === "tan") {
      state.expr += sh ? `a${k}(` : `${k}(`;
    } else if (k === "ln") {
      state.expr += sh ? "exp(" : "ln(";
    } else if (k === "log") {
      state.expr += sh ? "10^" : "log(";
    } else if (k === "sqrt") {
      state.expr += sh ? "cbrt(" : "sqrt(";
    } else if (k === "sq") {
      state.expr += sh ? "^3" : "^2";
    } else if (k === "pow") {
      state.expr += sh ? "^(1/" : "^";
    } else if (k === "fact") {
      state.expr = sh ? `1/(${state.expr || state.val})` : `fact(${state.expr || state.val})`;
    } else {
      state.expr += k;
    }

    if (sh) state.shift = false;
    state.val = state.expr || "0";
    syncUI();
  }

  overlay.querySelectorAll("[data-ck]").forEach(btn => {
    btn.onclick = () => press(btn.dataset.ck);
  });

  function open() {
    overlay.classList.add("open");
    syncUI();
  }

  function close() {
    overlay.classList.remove("open");
  }

  overlay.querySelector("[data-calc-close]").onclick = close;
  syncUI();

  return { open, close };
}
