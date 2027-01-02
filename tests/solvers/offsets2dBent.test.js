import { describe, it, expect } from "vitest";
import {
  solveBSpoolAlpha,
  solveBSpoolAH,
  solveBZ90Alpha,
  solveBZ90AH,
  solveBTurn90Alpha,
  solveBTurn90AH
} from "../../src/solvers/offsets2dBent.js";

describe("Bent 2D Offsets Solvers (offsets2dBent)", () => {
  it("solveBSpoolAlpha & solveBSpoolAH: еталон 25° · H=56 без R та взаємна оборотність з R", () => {
    const noR = solveBSpoolAlpha({ alpha: 25, H: 56 });
    expect(noR.valid).toBe(true);
    expect(noR.hasR).toBe(false);
    expect(noR.T).toBeCloseTo(132.51, 2);
    expect(noR.A).toBeCloseTo(120.09, 2);

    const withR = solveBSpoolAlpha({ alpha: 45, H: 400, R: 150 });
    expect(withR.valid).toBe(true);
    expect(withR.hasR).toBe(true);
    expect(withR.overlap).toBe(false);
    // Перевірка фундаментальної тотожності розгортки: Ldev + gain === T + 2*K? Ні: T_sum_tangents = P + 4K = Ldev + gain
    expect(withR.Ldev + withR.gain).toBeCloseTo(withR.P + 4 * withR.K, 4);

    const inv = solveBSpoolAH({ A: withR.A, H: 400, R: 150 });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(45, 2);
    expect(inv.T).toBeCloseTo(withR.T, 2);
    expect(inv.P).toBeCloseTo(withR.P, 2);
    expect(inv.Ldev).toBeCloseTo(withR.Ldev, 2);
  });

  it("solveBZ90Alpha & solveBZ90AH: взаємна оборотність та перевірка K2 = R", () => {
    const fwd = solveBZ90Alpha({ alpha: 40, H: 500, R: 160 });
    expect(fwd.valid).toBe(true);
    expect(fwd.hasR).toBe(true);
    expect(fwd.K2).toBeCloseTo(160, 4);
    expect(fwd.P).toBeCloseTo(fwd.T - fwd.K1 - 160, 4);
    expect(fwd.Ldev + fwd.gain).toBeCloseTo(fwd.P + 2 * fwd.K1 + 2 * 160, 4);

    const inv = solveBZ90AH({ A: fwd.A, H: 500, R: 160 });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(40, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.Ldev).toBeCloseTo(fwd.Ldev, 2);
  });

  it("solveBTurn90Alpha & solveBTurn90AH: сума кутів α + β = 90° та сумарна дуга π·R/2", () => {
    const fwd = solveBTurn90Alpha({ alpha: 36.5, H: 420, R: 140 });
    expect(fwd.valid).toBe(true);
    expect(fwd.alpha + fwd.beta).toBeCloseTo(90, 4);
    expect(fwd.Larc1 + fwd.Larc2).toBeCloseTo(140 * Math.PI * 0.5, 4);

    const inv = solveBTurn90AH({ A: fwd.A, H: 420, R: 140 });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(36.5, 2);
    expect(inv.beta).toBeCloseTo(53.5, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.K1).toBeCloseTo(fwd.K1, 2);
    expect(inv.K2).toBeCloseTo(fwd.K2, 2);
  });

  it("фіксує перетин згинів (overlap), коли R перевищує maxR", () => {
    const base = solveBSpoolAlpha({ alpha: 45, H: 100 });
    const bad = solveBSpoolAlpha({ alpha: 45, H: 100, R: base.maxR + 25 });
    expect(bad.valid).toBe(true);
    expect(bad.overlap).toBe(true);
    expect(bad.P).toBeLessThan(0);
    expect(bad.err.length).toBeGreaterThan(0);
  });
});
