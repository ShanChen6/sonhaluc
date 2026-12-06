import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyMorale, supplyCost, tickSupply } from "../../../src/core/resources/resources";
import { RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit } from "../../helpers/units";

describe("Sĩ khí", () => {
  it("cộng trừ theo sự kiện và kẹp trong 0–100", () => {
    assert.equal(applyMorale(RULESET, 50, "defeatCommander"), 60);
    assert.equal(applyMorale(RULESET, 95, "defeatCommander"), 100);
    assert.equal(applyMorale(RULESET, 10, "keyUnitLost"), 0);
  });
});

describe("Lương thảo", () => {
  it("upkeep theo binh chủng nhân hệ số địa hình", () => {
    const setup = mkSetup([".h"]);
    const foot = mkUnit("a", "player", [0, 0]);
    const cavOnHill = mkUnit("b", "player", [1, 0], { moveType: "cavalry" });
    assert.equal(supplyCost(setup.grid, setup.set, [foot, cavOnHill]), 1 + 3);
  });

  it("thiếu lương: về 0, phạt tăng dần tới mức tối đa", () => {
    let t = tickSupply(RULESET, 2, 0, 5);
    assert.deepEqual(t, { supply: 0, used: 2, penalty: 1, starved: true });
    t = tickSupply(RULESET, 0, 3, 5);
    assert.equal(t.penalty, 3);
    const ok = tickSupply(RULESET, 10, 2, 4);
    assert.deepEqual(ok, { supply: 6, used: 4, penalty: 0, starved: false });
  });
});
