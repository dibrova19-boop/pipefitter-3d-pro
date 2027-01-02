import { describe, it, expect } from "vitest";
import { solveBranchPipe } from "../../src/solvers/branchPipeSolver.js";
import { solveBranchElbow } from "../../src/solvers/branchElbowSolver.js";
import { solveMiter } from "../../src/solvers/miterSolver.js";

describe("Stage 4 Solvers: Branch Pipe, Branch Elbow, Miter Bend", () => {
  it("solveBranchPipe: пряма врізка 90° без зміщення (DN150 Ø168.3 / DN100 Ø114.3)", () => {
    const res = solveBranchPipe({
      mainOD: 168.3,
      branchOD: 114.3,
      tiltDeg: 90,
      offsetE: 0,
      H: 260,
      divisions: 16
    });

    expect(res.valid).toBe(true);
    expect(res.isStraight).toBe(true);
    expect(res.circ).toBeCloseTo(Math.PI * 114.3, 2);
    // У верхній точці (φ = 0) t = R = 84.15; збоку (φ = 90°) t = sqrt(84.15² - 57.15²) = 61.766
    expect(res.tMax).toBeCloseTo(84.15, 2);
    expect(res.tMin).toBeCloseTo(Math.sqrt(84.15 * 84.15 - 57.15 * 57.15), 2);
    expect(res.saddleDepth).toBeCloseTo(res.tMax - res.tMin, 2);
    expect(res.Lmin).toBeCloseTo(260 - 84.15, 2);
    expect(res.holeLen).toBeCloseTo(114.3, 2);
    expect(res.points.length).toBe(17);
  });

  it("solveBranchPipe: похила врізка 45° і дзеркальна 135° мають ідентичну глибину сідла та довжину отвору", () => {
    const left = solveBranchPipe({ mainOD: 219.1, branchOD: 114.3, tiltDeg: 45, offsetE: 20, H: 400, divisions: 16 });
    const right = solveBranchPipe({ mainOD: 219.1, branchOD: 114.3, tiltDeg: 135, offsetE: 20, H: 400, divisions: 16 });

    expect(left.valid).toBe(true);
    expect(right.valid).toBe(true);
    expect(left.alpha).toBeCloseTo(45, 2);
    expect(right.alpha).toBeCloseTo(45, 2);
    expect(left.saddleDepth).toBeCloseTo(right.saddleDepth, 2);
    expect(left.holeLen).toBeCloseTo(right.holeLen, 2);
    expect(left.holeWidth).toBeCloseTo(right.holeWidth, 2);
  });

  it("solveBranchPipe: відхиляє патрубок більший за магістраль (d > D)", () => {
    const bad = solveBranchPipe({ mainOD: 100, branchOD: 120 });
    expect(bad.valid).toBe(false);
    expect(bad.errCode).toBe("BRANCH_EXCEEDS_MAIN");
  });

  it("solveBranchElbow: DN150 (Ø168.3, R=229) + патрубок DN80 (Ø88.9), H=260", () => {
    const res = solveBranchElbow({
      mainOD: 168.3,
      bendR: 229,
      branchOD: 88.9,
      H: 260,
      divisions: 16
    });

    expect(res.valid).toBe(true);
    const rMain = 168.3 * 0.5;
    const rBr = 88.9 * 0.5;
    const expectedT0 = Math.sqrt(Math.pow(229 + rMain, 2) - Math.pow(229 - rBr, 2));
    expect(res.t0).toBeCloseTo(expectedT0, 2);
    expect(res.L).toBeCloseTo(229 + 260 - expectedT0, 2);
    // Симетрія ліво/право (φ = 90° і φ = 270°)
    expect(res.points[4].totalMm).toBeCloseTo(res.points[12].totalMm, 4);
    expect(res.LMax).toBeGreaterThan(res.L);
  });

  it("solveMiter: 90° відвід із 3 швів (4 сегменти), DN150 Ø168.3, R=229", () => {
    const res = solveMiter({
      od: 168.3,
      bendR: 229,
      angle: 90,
      welds: 3,
      divisions: 16
    });

    expect(res.valid).toBe(true);
    expect(res.segCount).toBe(4);
    expect(res.midCount).toBe(2);
    expect(res.cutDeg).toBeCloseTo(15.0, 2);
    expect(res.axisCutDeg).toBeCloseTo(75.0, 2);
    const tan15 = Math.tan((15 * Math.PI) / 180);
    expect(res.endOut).toBeCloseTo((229 + 84.15) * tan15, 2);
    expect(res.endMid).toBeCloseTo(229 * tan15, 2);
    expect(res.endIn).toBeCloseTo((229 - 84.15) * tan15, 2);
    expect(res.midMid).toBeCloseTo(2 * res.endMid, 4);
    expect(res.totalPipe).toBeCloseTo(6 * res.endMid, 2);
    expect(res.takeoffA).toBeCloseTo(229, 2);
    expect(res.cuts.length).toBe(3);
    // Хвиля на крайньому сегменті: P0 = endIn, P_{n/2} = endOut
    expect(res.points[0].totalA).toBeCloseTo(res.endIn, 2);
    expect(res.points[8].totalA).toBeCloseTo(res.endOut, 2);
  });

  it("solveMiter: попереджає при cutDeg > 22.5° (наприклад 90° за 1 шов)", () => {
    const res = solveMiter({ od: 114.3, bendR: 152, angle: 90, welds: 1 });
    expect(res.valid).toBe(true);
    expect(res.cutDeg).toBeCloseTo(45, 2);
    expect(res.highAngleWarn).toBe(true);
  });
});
