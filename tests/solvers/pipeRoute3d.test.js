import { describe, it, expect } from "vitest";
import {
  createDefaultRouteState,
  solveRouteBundle,
  autoFixBundleInversion,
  fitRouteToCorridor,
  findOptimalPipeSplit
} from "../../src/solvers/pipeRoute3dSolver.js";

describe("Stage 6: Module #5 (3D-траса · Пачка труб · Відводи)", () => {
  it("Clean start: 1 pipe +X 500 mm, StepAudit 0.00 mm", () => {
    const s = createDefaultRouteState();
    const sol = solveRouteBundle(s);
    expect(sol.tubes.length).toBe(1);
    expect(sol.tubes[0].ybc.cutLen).toBeCloseTo(500, 2);
    expect(sol.stepAudit.maxErrX).toBeLessThan(0.01);
    expect(sol.stepAudit.maxErrY).toBeLessThan(0.01);
    expect(sol.inversion.ok).toBe(true);
    expect(sol.collisions.length).toBe(0);
  });

  it("Bundle 9x8: catches inner-pipe inversion and autoFix resolves it with StepAudit < 0.01 mm", () => {
    const s = createDefaultRouteState();
    s.bundleEnabled = true;
    s.bundleM = 9;
    s.bundleN = 8;
    s.stepX = 45;
    s.stepY = 45;
    // Short middle segment on downward U-turn causes inner rows of 9x8 bundle (anchor TL) to invert
    s.segments = [
      { dir: "+X", len: 500, ang1: 0, ang2: 0 },
      { dir: "-Y", len: 180, ang1: 0, ang2: 0 },
      { dir: "-X", len: 500, ang1: 0, ang2: 0 }
    ];
    const solBefore = solveRouteBundle(s);
    expect(solBefore.tubes.length).toBe(72);
    expect(solBefore.inversion.ok).toBe(false);
    expect(solBefore.inversion.badSegIndices).toContain(1);

    const fixed = autoFixBundleInversion(s);
    expect(fixed.changed).toBe(true);
    const solAfter = solveRouteBundle(fixed.state);
    expect(solAfter.inversion.ok).toBe(true);
    expect(solAfter.stepAudit.maxErrX).toBeLessThan(0.01);
    expect(solAfter.stepAudit.maxErrY).toBeLessThan(0.01);
  });

  it("Bundle 9x8: 2-phase 3D branch collision detection catches self-intersecting loop", () => {
    const s = createDefaultRouteState();
    s.bundleEnabled = true;
    s.bundleM = 9;
    s.bundleN = 8;
    s.stepX = 45;
    s.stepY = 45;
    // Loop back directly into segment 0
    s.segments = [
      { dir: "+X", len: 900, ang1: 0, ang2: 0 },
      { dir: "-Z", len: 600, ang1: 0, ang2: 0 },
      { dir: "-X", len: 600, ang1: 0, ang2: 0 },
      { dir: "+Z", len: 600, ang1: 0, ang2: 0 }
    ];
    const sol = solveRouteBundle(s);
    expect(sol.collisions.length).toBeGreaterThan(0);
    expect(sol.collisions[0].dist).toBeLessThan(s.od);
  });

  it("Tab 2. Габарити: tap-to-fit shortens ONLY selected segment, respects clearance and StepAudit < 0.01 mm", () => {
    const s = createDefaultRouteState();
    s.bundleEnabled = true;
    s.bundleM = 3;
    s.bundleN = 2;
    s.segments = [
      { dir: "+X", len: 800, ang1: 0, ang2: 0 },
      { dir: "+Y", len: 600, ang1: 0, ang2: 0 },
      { dir: "+X", len: 700, ang1: 0, ang2: 0 }
    ];
    // Limit X to 1200 mm with 20 mm clearance on each side
    s.corridor = { x: 1200, y: 0, z: 0, clearance: 20 };

    const snapshot = s.segments.map(seg => ({ ...seg }));
    // Fit ONLY segment #2 (leave #0 and #1 untouched!)
    const fitRes = fitRouteToCorridor(s, [2]);
    expect(fitRes.changed).toBe(true);
    expect(fitRes.state.segments[0].len).toBe(snapshot[0].len);
    expect(fitRes.state.segments[1].len).toBe(snapshot[1].len);
    expect(fitRes.state.segments[2].len).toBeLessThan(snapshot[2].len);
    expect(fitRes.afterCorr.ok).toBe(true);

    const solFit = solveRouteBundle(fitRes.state);
    expect(solFit.stepAudit.maxErrX).toBeLessThan(0.01);
    expect(solFit.stepAudit.maxErrY).toBeLessThan(0.01);
  });

  it("Auto-split on floor collision (minY < 0 from both ends) with hydraulic coupling L_gap = 16 mm", () => {
    const s = createDefaultRouteState();
    s.hMachine = 1000;
    // Tall 3D loop that hits the floor (minY < 0) from BOTH P0->Pn and Pn->P0
    s.segments = [
      { dir: "+X", len: 1300, ang1: 0, ang2: 0 },
      { dir: "+Y", len: 1300, ang1: 0, ang2: 0 },
      { dir: "-Z", len: 1300, ang1: 0, ang2: 0 },
      { dir: "-Y", len: 1300, ang1: 0, ang2: 0 },
      { dir: "-X", len: 1300, ang1: 0, ang2: 0 }
    ];
    const sol = solveRouteBundle(s);
    const t = sol.tubes[0];
    expect(t.bothEndsHitFloor).toBe(true);
    expect(t.fcFwd.minClear).toBeLessThan(0);
    expect(t.fcRev.minClear).toBeLessThan(0);

    const split = findOptimalPipeSplit(t.Q, s.clr, s.hMachine, 16, s.gap, false);
    expect(split.possible).toBe(true);
    expect(split.best.ok).toBe(true);
    expect(split.best.lGap).toBe(16);
    expect(split.best.part1.fc.minClear).toBeGreaterThanOrEqual(0);
    expect(split.best.part2.fc.minClear).toBeGreaterThanOrEqual(0);
    // Deducted L_gap = 16 mm compared to original uncut length
    expect(split.best.part1.cutLen + split.best.part2.cutLen).toBeCloseTo(t.ybc.cutLen - 16, 0);
  });

  it("180° reversal guard: #2 →500 followed by #3 ←500 clamps safely with warning and zero Infinity/NaN/1e18", () => {
    const s = createDefaultRouteState();
    s.segments = [
      { dir: "+X", len: 500, ang1: 0, ang2: 0 },
      { dir: "-X", len: 500, ang1: 0, ang2: 0 }
    ];
    const sol = solveRouteBundle(s);
    const t = sol.tubes[0];
    expect(sol.reversalWarnings.length).toBeGreaterThan(0);
    expect(sol.reversalWarnings[0].angleDeg).toBeGreaterThanOrEqual(175);
    expect(Number.isFinite(t.ybc.cutLen)).toBe(true);
    expect(t.ybc.cutLen).toBeGreaterThan(0);
    expect(t.ybc.cutLen).toBeLessThan(1e5);
    expect(Number.isFinite(t.ybc.bends[0].SB)).toBe(true);
    expect(t.ybc.bends[0].SB).toBeLessThan(500);
  });
});
