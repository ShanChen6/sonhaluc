import assert from "node:assert/strict";
import { test } from "node:test";
import { tideAt, tilesFor, turnsUntilChange, type TideRule } from "../../../src/core/environment/tide";
import { gridFromRows } from "../../../src/core/grid/grid";
import { applyCommand, boardOf, combatContext, createBattle, HIEU_LENH, type BattleSetup } from "../../../src/core/turn/battle";
import { RULESET } from "../../../src/data/rules";
import { mkUnit } from "../../helpers/units";

const RULE: TideRule = {
  kind: "tide",
  pattern: ["high", "low"],
  startTurn: 1,
  overrides: { "stake-field": { high: "stake-hidden", low: "stake-revealed" }, "tidal-flat": { high: "shallow-water", low: "mudflat" } },
  trapTile: "stake-field",
  trapMoveTypes: ["boat-heavy"],
  trapDamagePct: 40,
};

function setup(over: Partial<BattleSetup> = {}): BattleSetup {
  return {
    grid: gridFromRows(["..T..", "RRSRR", "RRRRR"], { ".": "plain", R: "river", S: "stake-field", T: "tidal-flat" }),
    set: RULESET,
    victory: { type: "defeat-unit", unitId: "boss" },
    environment: RULE,
    ...over,
  };
}

const boat = (id: string, pos: [number, number], weaponId = "lau-thuyen") => mkUnit(id, "enemy", pos, { moveType: "boat-heavy", weaponId, stats: { hp: 30 } });

test("tideAt lặp theo pattern, turnsUntilChange đếm tới lần đổi", () => {
  const r: TideRule = { ...RULE, pattern: ["high", "high", "high", "low", "low"] };
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((t) => tideAt(r, t)), ["high", "high", "high", "low", "low", "high"]);
  assert.equal(turnsUntilChange(r, 1), 3);
  assert.equal(turnsUntilChange(r, 4), 2);
});

test("tilesFor thay ô gốc bằng địa hình theo con nước", () => {
  const g = setup().grid;
  assert.equal(tilesFor(RULE, g, "high")[2], "shallow-water");
  assert.equal(tilesFor(RULE, g, "low")[7], "stake-revealed");
});

test("nước rút: thuyền lớn trên bãi cọc mất 40% HP, bị mắc, cộng bộ đếm stake-trap", () => {
  const st = setup();
  const s0 = createBattle([mkUnit("me", "player", [0, 0]), boat("boss", [2, 1]), boat("b2", [0, 1])], { seed: 1, morale: 60, playerSupply: 50 }, st);
  assert.equal(s0.tide, "high");
  assert.equal(boardOf(st, s0).tiles[7], "stake-hidden");
  let s = applyCommand(st, s0, { type: "end-turn" }).state;
  const r = applyCommand(st, s, { type: "end-turn" });
  s = r.state;
  assert.equal(s.tide, "low");
  const boss = s.units.find((u) => u.id === "boss")!;
  assert.equal(boss.hp, 30 - 12);
  assert.equal(boss.stuck, true);
  assert.equal(s.units.find((u) => u.id === "b2")!.stuck, undefined, "thuyền ngoài bãi cọc không bị mắc");
  assert.equal(s.counters["stake-trap"], 1);
  assert.ok(r.events.some((e) => e.type === "trapped" && e.unitId === "boss"));
  // Lượt sau nước lên lại: hết mắc.
  s = applyCommand(st, applyCommand(st, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
  assert.equal(s.tide, "high");
  assert.equal(s.units.find((u) => u.id === "boss")!.stuck, false);
});

test("đơn vị mắc cọc không đi được", () => {
  const st = setup();
  let s = createBattle([mkUnit("me", "player", [0, 0]), boat("boss", [2, 1])], { seed: 1, morale: 60, playerSupply: 50 }, st);
  s = applyCommand(st, applyCommand(st, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
  s = applyCommand(st, s, { type: "end-turn" }).state; // sang lượt địch, boss đang mắc
  assert.throws(() => applyCommand(st, s, { type: "act", unitId: "boss", to: [3, 1], action: { kind: "wait" } }));
});

test("Hiệu lệnh: đổi con nước thì Sĩ khí +5 và đếm khi có quân ta trong 2 ô", () => {
  const st = setup();
  const lord = mkUnit("lord", "player", [0, 0], { skills: [HIEU_LENH.id] });
  let s = createBattle([lord, mkUnit("ally", "player", [1, 0]), boat("boss", [4, 2])], { seed: 1, morale: 60, playerSupply: 50 }, st);
  s = applyCommand(st, applyCommand(st, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
  assert.equal(s.morale.player, 65);
  assert.equal(s.counters[HIEU_LENH.id], 1);
});

test("Hiệu lệnh: giảm 2 sát thương từ lâu thuyền khi chủ tướng đứng trong 2 ô quanh mục tiêu", () => {
  const st = setup();
  const lord = mkUnit("lord", "player", [0, 0], { skills: [HIEU_LENH.id] });
  const target = mkUnit("t", "player", [1, 0]);
  const s = createBattle([lord, target, boat("boss", [1, 1])], { seed: 1, morale: 60, playerSupply: 50 }, st);
  const ctx = combatContext(st, s);
  assert.equal(ctx.reduction?.(s.units[2]!, target, [1, 0]), HIEU_LENH.reduceVsBoatWar);
  const far = mkUnit("far", "player", [4, 0]);
  assert.equal(ctx.reduction?.(s.units[2]!, far, [4, 0]), 0);
});
