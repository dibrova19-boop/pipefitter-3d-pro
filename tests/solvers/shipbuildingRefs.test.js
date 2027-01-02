import { describe, it, expect } from "vitest";
import {
  resolveFlange,
  resolveStubEnd,
  calcFlangeTorque,
  calcGasketAndBolts
} from "../../src/solvers/refFlangeData.js";
import { resolvePipeElbowCap } from "../../src/solvers/refPipesElbowsData.js";
import { resolveTeeReducer } from "../../src/solvers/refTeesReducersData.js";
import { resolveThread, resolveWrenchKey } from "../../src/solvers/refThreadsKeysData.js";

describe("Stage 5: Shipbuilding Reference Solvers", () => {
  it("refFlangeData: resolves EN 1092-1 PN16 DN100 WN flange, torque and gasket/bolts", () => {
    const f = resolveFlange({ fMat: "STEEL", fStd: "EN", fPn: "PN16", fType: "wn", fDn: 100 });
    expect(f.D).toBe(220);
    expect(f.K).toBe(180);
    expect(f.n).toBe(8);
    expect(f.b).toBe("M16");
    expect(f.C).toBe(20);
    expect(f.H).toBe(52);
    expect(f.note).toBeNull();

    const tq = calcFlangeTorque(f, { mG: "8.8", mMu: 1 });
    expect(tq.torqueNm).toBe(211);
    expect(tq.seq).toEqual([1, 5, 3, 7, 2, 6, 4, 8]);
    expect(tq.pass30).toBe(63);

    const gb = calcGasketAndBolts(f, { gF: "IBC", gT: 2.0, wsh: 0 });
    expect(gb.d1).toBe(115);
    expect(gb.d2).toBe(162);
    expect(gb.qty).toBe(8);
    expect(gb.ordBolt).toBe("65 mm");
  });

  it("refFlangeData: resolves ASME B16.5 Cl.150 DN100 & DIN 86037-2 CuNi stub end", () => {
    const f = resolveFlange({ fMat: "STEEL", fStd: "ASME", fPn: "Cl.150", fType: "wn", fDn: 100 });
    expect(f.D).toBe(228.6);
    expect(f.b).toBe('5/8"');
    const tq = calcFlangeTorque(f, { iG: "B7", iK: 1 });
    expect(tq.torqueNm).toBe(151);

    const st = resolveStubEnd({ sMat: "CUNI", sType: "DIN86037", sPn: "PN10/14", sDn: 100 });
    expect(st.od).toBe(108);
    expect(st.dA).toBe(158);
    expect(st.note).toBeNull();
  });

  it("refPipesElbowsData: resolves EN DN100 steel pipe weight/volume & CuNi/Hydraulics", () => {
    const res = resolvePipeElbowCap({ mat: "STEEL", std: "EN", sizeId: "100", wallIdx: 0, radType: "3D" });
    expect(res.od).toBe(114.3);
    expect(res.s).toBe(3.6);
    expect(res.idMm).toBeCloseTo(107.1, 1);
    expect(res.weightKgM).toBeCloseTo(9.83, 1);
    expect(res.R).toBe(152.5);
    expect(res.capH).toBe(64);

    const hyd = resolvePipeElbowCap({ mat: "HYDR", sizeId: "HY16", hydClrMult: 2 });
    expect(hyd.od).toBe(16);
    expect(hyd.R).toBe(32);
    expect(hyd.item.sw).toBe(30);
    expect(hyd.item.thread).toBe("M24×1,5");
  });

  it("refTeesReducersData: resolves reducing tee DN125×100, eccentric reducer & honest unsupported flags", () => {
    const tee = resolveTeeReducer({ cat: "tees", teeType: "reducing", std: "EN", mat: "STEEL", mainId: "125", branchId: "100" });
    expect(tee.D1).toBe(139.7);
    expect(tee.D2).toBe(114.3);
    expect(tee.A).toBe(124);
    expect(tee.C).toBe(117);
    expect(tee.unsupported).toBeNull();

    const red = resolveTeeReducer({ cat: "reducers", redType: "eccentric", std: "EN", mat: "STEEL", mainId: "100", branchId: "80" });
    expect(red.redH).toBe(102);
    expect(red.ecc).toBeCloseTo((114.3 - 88.9) / 2, 2);

    const cu = resolveTeeReducer({ cat: "tees", mat: "COPPER", mainId: "CU22" });
    expect(cu.unsupported).toBe("copper");
  });

  it("refThreadsKeysData: resolves M16, G 1/2, NPT 1/2 and wrench keys ISO vs DIN", () => {
    const m16 = resolveThread({ fam: "M", sz: "M16" });
    expect(m16.P).toBe(2);
    expect(m16.drill).toBe("14,0 мм");

    const gHalf = resolveThread({ fam: "GR", sz: '1/2"' });
    expect(gHalf.isPipe).toBe(true);
    expect(gHalf.d).toBeCloseTo(20.955, 3);

    const nptHalf = resolveThread({ fam: "NPT", sz: '1/2"' });
    expect(nptHalf.isTaper).toBe(true);

    const keyM12 = resolveWrenchKey({ sys: "metric", head: "hex", sz: "M12" });
    expect(keyM12.keyNumMm).toBe(18);
    expect(keyM12.alt).toContain("19");

    const keyImp = resolveWrenchKey({ sys: "imperial", head: "hv", sz: '3/4"' });
    expect(keyImp.keyLabel).toContain('1-1/4"');
  });
});
