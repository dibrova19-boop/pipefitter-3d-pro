import { describe, it, expect } from "vitest";
import { solveWElbow } from "../../src/solvers/wElbowSolver.js";

describe("wElbowSolver (Порізка відводу)", () => {
  it("matches reference benchmark: DN15, OD=21.30, R=28, α=63°", () => {
    const res = solveWElbow({
      od: 21.3,
      r: 28,
      wall: 2.6,
      alpha: 63
    });

    expect(res.badR).toBe(false);
    expect(res.alpha).toBeCloseTo(63, 1);
    expect(res.arcOut).toBeCloseTo(42.50, 2);
    expect(res.arcMid).toBeCloseTo(30.79, 2);
    expect(res.arcIn).toBeCloseTo(19.08, 2);
    expect(res.A).toBeCloseTo(17.16, 2);
  });

  it("handles boundary angles 0° and 90° accurately", () => {
    const r0 = solveWElbow({ od: 60.3, r: 76, alpha: 0 });
    expect(r0.arcOut).toBeCloseTo(0, 2);
    expect(r0.arcMid).toBeCloseTo(0, 2);
    expect(r0.arcIn).toBeCloseTo(0, 2);
    expect(r0.A).toBeCloseTo(0, 2);

    const r90 = solveWElbow({ od: 60.3, r: 76, alpha: 90 });
    expect(r90.arcOut).toBeCloseTo((76 + 30.15) * (Math.PI / 2), 2);
    expect(r90.arcMid).toBeCloseTo(76 * (Math.PI / 2), 2);
    expect(r90.arcIn).toBeCloseTo((76 - 30.15) * (Math.PI / 2), 2);
    expect(r90.A).toBeCloseTo(76, 2);
  });

  it("flags badR when R <= D/2 and clamps inner arc to 0", () => {
    const res = solveWElbow({ od: 100, r: 45, alpha: 45 });
    expect(res.badR).toBe(true);
    expect(res.arcIn).toBe(0);
  });
});
