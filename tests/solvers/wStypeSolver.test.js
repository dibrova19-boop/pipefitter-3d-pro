import { describe, it, expect } from "vitest";
import { solveWStype } from "../../src/solvers/wStypeSolver.js";

describe("wStypeSolver (Котушка + 90° у +Z)", () => {
  it("matches reference benchmark: DN65, R=95, α=60°, H=555", () => {
    const res = solveWStype({
      od: 76.1,
      r: 95,
      wall: 3.6,
      alpha: 60,
      H: 555
    });

    expect(res.valid).toBe(true);
    expect(res.overlap).toBe(false);
    expect(res.err).toBe("");
    expect(res.alpha).toBeCloseTo(60, 1);
    expect(res.T).toBeCloseTo(640.86, 2);
    expect(res.P).toBeCloseTo(491.01, 2);
    expect(res.A).toBeCloseTo(375.28, 2);
    expect(res.K).toBeCloseTo(54.85, 2);
    expect(res.arcOut).toBeCloseTo(139.33, 2);
    expect(res.arcMid).toBeCloseTo(99.48, 2);
    expect(res.arcIn).toBeCloseTo(59.64, 2);
  });

  it("detects elbow overlap when height H is too small (P < -0.05)", () => {
    const res = solveWStype({
      od: 114.3,
      r: 152,
      wall: 4.5,
      alpha: 45,
      H: 100
    });

    expect(res.valid).toBe(true);
    expect(res.overlap).toBe(true);
    expect(res.P).toBeLessThan(0);
    expect(res.err).toContain("перетинаються");
  });

  it("rejects invalid angle or non-positive height", () => {
    expect(solveWStype({ od: 76.1, r: 95, alpha: 0, H: 555 }).valid).toBe(false);
    expect(solveWStype({ od: 76.1, r: 95, alpha: 90, H: 555 }).valid).toBe(false);
    expect(solveWStype({ od: 76.1, r: 95, alpha: 45, H: 0 }).valid).toBe(false);
    expect(solveWStype({ od: 76.1, r: 95, alpha: 45, H: -10 }).valid).toBe(false);
  });
});
