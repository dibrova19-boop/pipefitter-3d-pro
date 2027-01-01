import { describe, it, expect } from "vitest";
import {
  solveWS0,
  solveWS0Z90,
  solveWSpoolAlpha,
  solveWSpoolAH,
  solveWTurn90Alpha,
  solveWTurn90AH
} from "../../src/solvers/offsets2dWelded.js";
import { solveWReducerCut } from "../../src/solvers/wReducerCutSolver.js";

describe("offsets2dWelded solvers", () => {
  it("solveWS0: DN100 (OD=114.3, R=152), H=120 -> exact S=0 geometry", () => {
    const res = solveWS0({ od: 114.3, r: 152, wall: 4.5, H: 120 });
    expect(res.valid).toBe(true);
    // cos(alpha) = 1 - 120 / 304 = 0.605263 -> alpha = 52.7525°
    expect(res.alpha).toBeCloseTo(52.75, 2);
    expect(res.A).toBeCloseTo(241.99, 2);
    expect(res.arcMid).toBeCloseTo(139.95, 2);
    // Rejects H > 2R
    expect(solveWS0({ od: 114.3, r: 152, H: 310 }).valid).toBe(false);
  });

  it("solveWS0Z90: DN125 (OD=139.7, R=190), H=245 -> matches benchmark A=263.01, α=56.8°", () => {
    const res = solveWS0Z90({ od: 139.7, r: 190, wall: 5.0, H: 245 });
    expect(res.valid).toBe(true);
    expect(res.alpha).toBeCloseTo(56.81, 1);
    expect(res.A).toBeCloseTo(263.01, 2);
    expect(res.Z).toBe(190);
  });

  it("solveWSpoolAlpha & solveWSpoolAH: round-trip consistency to 0.01 mm", () => {
    const fwd = solveWSpoolAlpha({ od: 88.9, r: 114, wall: 4.0, alpha: 45, H: 500 });
    expect(fwd.valid).toBe(true);
    expect(fwd.overlap).toBe(false);

    const inv = solveWSpoolAH({ od: 88.9, r: 114, wall: 4.0, A: fwd.A, H: 500 });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(45, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.T).toBeCloseTo(fwd.T, 2);
    expect(inv.K).toBeCloseTo(fwd.K, 2);
  });

  it("solveWTurn90Alpha & solveWTurn90AH: round-trip consistency and α + β = 90°", () => {
    const fwd = solveWTurn90Alpha({ od: 88.9, r: 114, wall: 4.0, alpha: 52, H: 450 });
    expect(fwd.valid).toBe(true);
    expect(fwd.alpha + fwd.beta).toBeCloseTo(90, 5);

    const inv = solveWTurn90AH({ od: 88.9, r: 114, wall: 4.0, A: fwd.A, H: 450 });
    expect(inv.valid).toBe(true);
    expect(inv.alpha).toBeCloseTo(52, 2);
    expect(inv.beta).toBeCloseTo(38, 2);
    expect(inv.P).toBeCloseTo(fwd.P, 2);
    expect(inv.T).toBeCloseTo(fwd.T, 2);
  });
});

describe("wReducerCutSolver", () => {
  it("DN80 x DN40 (EN: 88.9 -> 48.3, H=89) cut at DN65 (76.1) snaps to DN65 and computes O, L1, L2", () => {
    const res = solveWReducerCut({
      D1: 88.9,
      D2: 48.3,
      H: 89,
      wall: 3.2,
      cutOdMm: 76.1,
      std: "EN",
      keepSide: "large",
      largeName: "DN80",
      smallName: "DN40"
    });

    expect(res.matchedStd).not.toBeNull();
    expect(res.matchedStd.code).toBe("DN65");
    expect(res.circ).toBeCloseTo(Math.PI * 76.1, 2);
    expect(res.L1).toBeCloseTo(89 * ((88.9 - 76.1) / (88.9 - 48.3)), 2);
    expect(res.L1 + res.L2).toBeCloseTo(89, 2);
  });
});
