import assert from "node:assert/strict";
import { test } from "node:test";
import { forecast } from "../../../src/core/combat/combat";
import { reachable } from "../../../src/core/grid/pathfinding";
import { posKey } from "../../../src/core/grid/grid";
import { applyCommand, boardOf, combatContext, createBattle, grappleTargets, sabotageTargets, type BattleSetup } from "../../../src/core/turn/battle";
import { RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit } from "../../helpers/units";

// Bờ trái 1 cột, sông sâu 6 cột, chảy về phía đông.
const ROWS = [".RRRRRR", ".RRRRRR", ".RRRRRR"];

test("người lội nước bơi chậm: sông sâu 4 điểm mỗi ô", () => {
  const setup = mkSetup(ROWS);
  const swimmer = mkUnit("s", "player", [1, 1], { moveType: "amphibious", stats: { mov: 5 } });
  const r = reachable(setup.grid, RULESET, [swimmer], swimmer);
  assert.ok(r.cost.has(posKey([2, 1])));
  assert.ok(!r.cost.has(posKey([3, 1])));
});

test("dòng chảy: xuôi dòng đi xa hơn ngược dòng", () => {
  const setup: BattleSetup = { ...mkSetup(ROWS), current: "E" };
  const boat = mkUnit("b", "player", [3, 1], { moveType: "boat-light", stats: { mov: 2 } });
  const s = createBattle([boat], { seed: 1, morale: 50, playerSupply: 20 });
  const r = reachable(boardOf(setup, s), RULESET, s.units, boat);
  assert.ok(r.cost.has(posKey([5, 1])), "xuôi dòng: 2 ô");
  assert.ok(r.cost.has(posKey([2, 1])) && !r.cost.has(posKey([1, 1])), "ngược dòng: 1 ô");
});

test("dòng chảy đảo chiều khi triều lên", () => {
  const setup: BattleSetup = {
    ...mkSetup(ROWS),
    current: "E",
    environment: { kind: "tide", pattern: ["high", "low"], startTurn: 1, overrides: {}, trapTile: "x", trapMoveTypes: [], trapDamagePct: 0 },
  };
  const s = createBattle([mkUnit("b", "player", [3, 1], { moveType: "boat-light" })], { seed: 1, morale: 50, playerSupply: 20 }, setup);
  assert.equal(s.tide, "high");
  assert.equal(boardOf(setup, s).current, "W");
});

test("người dưới nước khó né, không đánh trả", () => {
  const setup = mkSetup(ROWS);
  const swimmer = mkUnit("s", "enemy", [1, 1], { moveType: "amphibious" });
  const landed = mkUnit("l", "enemy", [0, 1]);
  const boat = mkUnit("b", "player", [2, 1], { moveType: "boat-light", weaponId: "thuyen-nhe" });
  const s = createBattle([swimmer, landed, boat], { seed: 1, morale: 50, playerSupply: 20 });
  const ctx = combatContext(setup, s);
  const fc = forecast(ctx, boat, [2, 1], swimmer);
  assert.equal(fc.defender.canStrike, false);
  const dry = forecast(ctx, boat, [1, 0], landed);
  assert.ok(fc.attacker.hit > dry.attacker.hit - 30);
});

test("đục thuyền: người dưới nước kề thuyền địch, sát thương cố định, không bị đánh trả", () => {
  const setup = mkSetup(ROWS);
  const s = createBattle(
    [mkUnit("s", "player", [2, 1], { moveType: "amphibious" }), mkUnit("e", "enemy", [4, 1], { moveType: "boat-heavy", weaponId: "lau-thuyen" })],
    { seed: 1, morale: 50, playerSupply: 20 },
  );
  const sw = s.units.find((u) => u.id === "s")!;
  assert.deepEqual(sabotageTargets(setup, s, sw, [3, 1]).map((t) => t.id), ["e"]);
  assert.equal(sabotageTargets(setup, s, sw, [2, 1]).length, 0);
  const hp0 = s.units.find((u) => u.id === "e")!.hp;
  const r = applyCommand(setup, s, { type: "act", unitId: "s", to: [3, 1], action: { kind: "sabotage", targetId: "e" } });
  assert.equal(r.state.units.find((u) => u.id === "e")!.hp, hp0 - RULESET.rules.naval!.sabotageDamage);
  assert.equal(r.state.units.find((u) => u.id === "s")!.hp, sw.hp);
});

test("áp mạn: người trên thuyền đánh sang thuyền địch kề bên, hạ được thì cướp thuyền", () => {
  const setup = mkSetup(ROWS);
  const s0 = createBattle(
    [
      mkUnit("bo", "player", [0, 0], { stats: { atk: 30, dex: 60 } }),
      mkUnit("tau", "player", [1, 0], { moveType: "boat-heavy" }),
      mkUnit("e", "enemy", [3, 0], { moveType: "boat-light", weaponId: "thuyen-nhe", stats: { hp: 5, def: 0, spd: 0, lck: 0 }, tag: "ho-tong" }),
    ],
    { seed: 2, morale: 50, playerSupply: 20 },
  );
  let s = applyCommand(setup, s0, { type: "act", unitId: "bo", to: [0, 0], action: { kind: "board", boatId: "tau" } }).state;
  const tau = s.units.find((u) => u.id === "tau")!;
  assert.equal(grappleTargets(setup, s, tau, [1, 0]).length, 0);
  assert.deepEqual(grappleTargets(setup, s, tau, [2, 0]).map((t) => t.id), ["e"]);
  s = applyCommand(setup, s, { type: "act", unitId: "tau", to: [2, 0], action: { kind: "grapple", targetId: "e" } }).state;
  const e = s.units.find((u) => u.id === "e")!;
  assert.equal(e.faction, "player");
  assert.ok(e.hp > 0);
  assert.equal(s.counters["down:ho-tong"], 1);
});

test("AI địch: thuyền chở lính áp mạn thuyền ta kề bên", async () => {
  const { nextEnemyCommand } = await import("../../../src/core/ai/ai");
  const setup = mkSetup(ROWS);
  let s = createBattle(
    [
      mkUnit("ta", "player", [2, 1], { moveType: "boat-light", weaponId: "thuyen-nhe", stats: { hp: 6, def: 0 } }),
      mkUnit("lau", "enemy", [5, 1], { moveType: "boat-heavy", weaponId: "lau-thuyen", stats: { atk: 0 } }),
      mkUnit("linh", "enemy", [5, 1], { aboard: "lau", stats: { atk: 20, dex: 40 } }),
    ],
    { seed: 3, morale: 50, playerSupply: 20 },
  );
  s = applyCommand(setup, s, { type: "end-turn" }).state;
  const cmd = nextEnemyCommand(setup, s);
  assert.equal(cmd.type, "act");
  if (cmd.type === "act") {
    assert.equal(cmd.unitId, "lau");
    assert.deepEqual(cmd.action, { kind: "grapple", targetId: "ta" });
  }
});
