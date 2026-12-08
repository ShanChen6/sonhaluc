import assert from "node:assert/strict";
import { test } from "node:test";
import { forecast } from "../../../src/core/combat/combat";
import { posKey } from "../../../src/core/grid/grid";
import { reachable } from "../../../src/core/grid/pathfinding";
import { nextEnemyCommand } from "../../../src/core/ai/ai";
import { applyCommand, combatContext, createBattle, type BattleState } from "../../../src/core/turn/battle";
import type { Pos } from "../../../src/core/grid/grid";
import { RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit } from "../../helpers/units";

const OPEN = ["........", "........", "........", "........", "........"];
const area = (x0: number, y0: number, x1: number, y1: number): Pos[] => {
  const out: Pos[] = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y]);
  return out;
};

/** Chạy hết lượt địch (gồm thú hoang), trả về trạng thái mới. */
function enemyPhase(setup: ReturnType<typeof mkSetup>, s: BattleState): BattleState {
  for (let i = 0; i < 20; i++) {
    const cmd = nextEnemyCommand(setup, s);
    s = applyCommand(setup, s, cmd).state;
    if (cmd.type === "end-turn" || s.outcome !== "ongoing") break;
  }
  return s;
}

test("thú hoang đi trong lượt địch và đánh người trong lãnh thổ", () => {
  const setup = mkSetup(OPEN, { type: "turn-reached", value: 9 });
  const tiger = mkUnit("ho", "wild", [5, 2], { weaponId: "nanh-vuot-ho", archetypes: ["beast"], territory: area(3, 0, 7, 4) });
  const s0 = createBattle([mkUnit("p", "player", [3, 2], { stats: { hp: 60 } }), tiger], { seed: 3, morale: 50, playerSupply: 20 }, setup);
  let s = applyCommand(setup, s0, { type: "end-turn" }).state;
  assert.equal(s.phase, "enemy");
  s = enemyPhase(setup, s);
  const p = s.units.find((u) => u.id === "p")!;
  assert.ok(p.hp < p.stats.hp, "hổ đã vồ người trong lãnh thổ");
});

test("thú hoang không ra khỏi lãnh thổ, ai đứng ngoài thì an toàn", () => {
  const setup = mkSetup(OPEN, { type: "turn-reached", value: 9 });
  const tiger = mkUnit("ho", "wild", [6, 2], { weaponId: "nanh-vuot-ho", territory: area(5, 0, 7, 4) });
  const s0 = createBattle([mkUnit("p", "player", [2, 2]), tiger], { seed: 3, morale: 50, playerSupply: 20 }, setup);
  let s = applyCommand(setup, s0, { type: "end-turn" }).state;
  s = enemyPhase(setup, s);
  const p = s.units.find((u) => u.id === "p")!;
  const t = s.units.find((u) => u.id === "ho")!;
  assert.equal(p.hp, p.stats.hp);
  assert.deepEqual(t.pos, [6, 2]);
});

test("quân địch và thú hoang đánh nhau", () => {
  const setup = mkSetup(OPEN, { type: "turn-reached", value: 9 });
  const boar = mkUnit("lon", "wild", [4, 2], { weaponId: "nanh-lon-rung", territory: area(3, 1, 6, 3) });
  const foe = mkUnit("e", "enemy", [5, 2]);
  const s0 = createBattle([mkUnit("p", "player", [0, 0]), boar, foe], { seed: 5, morale: 50, playerSupply: 20 }, setup);
  let s = applyCommand(setup, s0, { type: "end-turn" }).state;
  s = enemyPhase(setup, s);
  const b = s.units.find((u) => u.id === "lon")!;
  const e = s.units.find((u) => u.id === "e")!;
  assert.ok(b.hp < b.stats.hp || e.hp < e.stats.hp);
});

test("giáo khắc chế thú lớn; thú ngoài vòng Kiếm Rìu Giáo", () => {
  const setup = mkSetup(OPEN);
  const tiger = mkUnit("ho", "wild", [3, 2], { weaponId: "nanh-vuot-ho", archetypes: ["beast"] });
  const spear = mkUnit("g", "player", [2, 2], { weaponId: "giao-sat" });
  const sword = mkUnit("k", "player", [3, 1], { weaponId: "kiem-sat" });
  const s = createBattle([tiger, spear, sword], { seed: 1, morale: 50, playerSupply: 20 });
  const ctx = combatContext(setup, s);
  assert.equal(forecast(ctx, spear, [2, 2], tiger).attacker.effective, true);
  assert.equal(forecast(ctx, sword, [3, 1], tiger).attacker.effective, false);
});

test("đuổi được thú có lương: phe ta thêm Lương thảo và bộ đếm food", () => {
  const setup = mkSetup(OPEN, { type: "turn-reached", value: 9 });
  const boar = mkUnit("lon", "wild", [3, 2], { weaponId: "nanh-lon-rung", food: 3, onZeroHp: "retreat", stats: { hp: 1, def: 0, spd: 0 } });
  const s0 = createBattle([mkUnit("p", "player", [2, 2], { stats: { atk: 20, dex: 30 } }), boar], { seed: 1, morale: 50, playerSupply: 20 }, setup);
  const s = applyCommand(setup, s0, { type: "act", unitId: "p", to: [2, 2], action: { kind: "attack", targetId: "lon" } }).state;
  assert.equal(s.units.find((u) => u.id === "lon")!.gone, "retreated");
  assert.equal(s.supply.player, 23);
  assert.equal(s.counters.food, 3);
  assert.equal(s.morale.player, 50, "đuổi thú không đổi Sĩ khí");
});

test("thú nước chỉ bơi, không lên bờ, không bị phạt bơi", () => {
  const setup = mkSetup(["..RRR", "..RRR"]);
  const croc = mkUnit("sau", "wild", [3, 0], { moveType: "aquatic", weaponId: "ham-ca-sau" });
  const r = reachable(setup.grid, RULESET, [croc], croc);
  assert.ok(r.cost.has(posKey([4, 1])));
  assert.ok(!r.cost.has(posKey([1, 0])));
  const man = mkUnit("p", "player", [1, 0]);
  const s = createBattle([croc, man], { seed: 1, morale: 50, playerSupply: 20 });
  assert.equal(forecast(combatContext(setup, s), man, [2, 0], croc).defender.canStrike, true);
});

test("thú hoang không có lãnh thổ thì không chủ động tấn công", () => {
  const setup = mkSetup(OPEN, { type: "turn-reached", value: 9 });
  const tiger = mkUnit("ho", "wild", [5, 2], { weaponId: "nanh-vuot-ho" });
  const s0 = createBattle([mkUnit("p", "player", [3, 2], { stats: { hp: 60 } }), tiger], { seed: 3, morale: 50, playerSupply: 20 }, setup);
  let s = applyCommand(setup, s0, { type: "end-turn" }).state;
  s = enemyPhase(setup, s);
  assert.equal(s.units.find((u) => u.id === "p")!.hp, 60);
  assert.deepEqual(s.units.find((u) => u.id === "ho")!.pos, [5, 2]);
});
