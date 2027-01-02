import { describe, it, expect } from "vitest";
import {
  solveWRollParAlpha,
  solveWRollParAH,
  solveWRollUpAlpha,
  solveWRollUpAH,
  solveWRollSideAlpha,
  solveWRollSideAH,
  solveBRollParAlpha
} from "../../src/solvers/rolling3dSolver.js";

describe("3D Rolling Offsets Solvers (rolling3dSolver)", () => {
  it("Контрольний еталон #19 (w-roll-side-alpha): DN200 (Ø219.10, R=305), α=55°, H=756, B=951", () => {
    const res = solveWRollSideAlpha({
      od: 219.1,
      r: 305,
      wall: 6.3,
      alpha: 55,
      H: 756,
      B: 951
    });

    expect(res.valid).toBe(true);
    expect(res.overlap).toBe(false);
    expect(res.K1).toBeCloseTo(158.77, 2);
    expect(res.K2).toBeCloseTo(153.84, 2);
    expect(res.T).toBeCloseTo(1341.19, 2);
    expect(res.P).toBeCloseTo(1028.57, 2);
    expect(res.A).toBeCloseTo(928.05, 2);
    expect(res.beta).toBeCloseTo(53.5, 1);
    expect(res.theta).toBeCloseTo(46.5, 1);
    expect(res.gamma).toBeCloseTo(34.3, 1);
    expect(res.arcA[0]).toBeCloseTo(397.94, 2);
    expect(res.arcA[1]).toBeCloseTo(292.78, 2);
    expect(res.arcA[2]).toBeCloseTo(187.62, 2);
  });

  it("Контрольний еталон #20 (w-roll-side-ah): DN100 (Ø114.30, R=152), A=954, H=753, B=654", () => {
    const res = solveWRollSideAH({
      od: 114.3,
      r: 152,
      wall: 4.5,
      A: 954,
      H: 753,
      B: 654
    });

    expect(res.valid).toBe(true);
    expect(res.overlap).toBe(false);
    expect(res.alpha).toBeCloseTo(46.5, 1);
    expect(res.beta).toBeCloseTo(64.4, 1);
    expect(res.K1).toBeCloseTo(65.35, 2);
    expect(res.K2).toBeCloseTo(95.70, 2);
    expect(res.T).toBeCloseTo(1291.67, 2);
    expect(res.P).toBeCloseTo(1130.61, 2);
    expect(res.theta).toBeCloseTo(36.6, 1);
    expect(res.gamma).toBeCloseTo(35.7, 1);
    // β + γ ≠ 90° для бокового виходу (-Z)
    expect(Math.abs(res.beta + res.gamma - 90)).toBeGreaterThan(5);
    expect(res.arcA[0]).toBeCloseTo(169.85, 2);
    expect(res.arcA[1]).toBeCloseTo(123.44, 2);
    expect(res.arcA[2]).toBeCloseTo(77.03, 2);
  });

  it("Взаємна оборотність Паралельного 3D Rolling: α,H,B ↔ A,H,B (точність 0.01 мм)", () => {
    const fwd = solveWRollParAlpha({
      od: 139.7,
      r: 190,
      alpha: 54,
      H: 580,
      B: 508
    });
    expect(fwd.valid).toBe(true);

    const inv = solveWRollParAH({
      od: 139.7,
      r: 190,
      A: fwd.A,
      H: 580,
      B: 508
    });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(54, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.T).toBeCloseTo(fwd.T, 2);
    expect(inv.K).toBeCloseTo(fwd.K, 2);
    expect(inv.theta).toBeCloseTo(fwd.theta, 2);
    expect(inv.gamma).toBeCloseTo(fwd.gamma, 2);
  });

  it("Взаємна оборотність 3D Rolling 90° вгору: α,H,B ↔ A,H,B та тотожність β + γ = 90°", () => {
    const fwd = solveWRollUpAlpha({
      od: 168.3,
      r: 229,
      alpha: 60,
      H: 762,
      B: 628
    });
    expect(fwd.valid).toBe(true);
    expect(fwd.beta + fwd.gamma).toBeCloseTo(90, 4);

    const inv = solveWRollUpAH({
      od: 168.3,
      r: 229,
      A: fwd.A,
      H: 762,
      B: 628
    });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(60, 2);
    expect(inv.beta).toBeCloseTo(fwd.beta, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.T).toBeCloseTo(fwd.T, 2);
    expect(inv.K1).toBeCloseTo(fwd.K1, 2);
    expect(inv.K2).toBeCloseTo(fwd.K2, 2);
  });

  it("Взаємна оборотність 3D Rolling 90° вбік: α,H,B ↔ A,H,B", () => {
    const fwd = solveWRollSideAlpha({
      od: 219.1,
      r: 305,
      alpha: 55,
      H: 756,
      B: 951
    });
    const inv = solveWRollSideAH({
      od: 219.1,
      r: 305,
      A: fwd.A,
      H: 756,
      B: 951
    });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(55, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.T).toBeCloseTo(fwd.T, 2);
  });

  it("solveBRollParAlpha: теоретичний режим без R та режим з R (CLR трубогиба)", () => {
    const noR = solveBRollParAlpha({ alpha: 46, H: 420, B: 500 });
    expect(noR.valid).toBe(true);
    expect(noR.hasR).toBe(false);
    expect(noR.T).toBeCloseTo(Math.hypot(420, 500) / Math.sin((46 * Math.PI) / 180), 2);

    const withR = solveBRollParAlpha({ alpha: 46, H: 420, B: 500, R: 180 });
    expect(withR.valid).toBe(true);
    expect(withR.hasR).toBe(true);
    expect(withR.overlap).toBe(false);
    expect(withR.P).toBeCloseTo(withR.T - 2 * withR.K, 4);
    expect(withR.Ldev + withR.gain).toBeCloseTo(withR.P + 4 * withR.K, 4);
  });
});
