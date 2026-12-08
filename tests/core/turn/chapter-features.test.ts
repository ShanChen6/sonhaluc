import assert from "node:assert/strict";
import { test } from "node:test";
import { applyCommand, createBattle, type BattleSetup } from "../../../src/core/turn/battle";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const opts = { seed: 3, morale: 60, playerSupply: 50 };

function withAreas(over: Partial<BattleSetup> = {}): BattleSetup {
  return { ...mkSetup(OPEN_5X5, { type: "reach-tile", unitId: "me", area: "goal" }), areas: { goal: [[4, 4]], hill: [[0, 0]] }, ...over };
}

test("tới vùng mục tiêu thì thắng (reach-tile)", () => {
  const st = withAreas();
  const s = createBattle([mkUnit("me", "player", [2, 4]), mkUnit("e", "enemy", [0, 4])], opts, st);
  const r = applyCommand(st, s, { type: "act", unitId: "me", to: [4, 4], action: { kind: "wait" } });
  assert.ok(r.state.reached.includes("me@goal"));
  assert.equal(r.state.outcome, "victory");
});

test("nhặt vật phẩm khi đi vào ô: cộng collected và Lương thảo, không nhặt lại", () => {
  const st = withAreas({ items: [{ id: "r1", tag: "chest", name: "Rương", at: [1, 1], supply: 10 }] });
  const s = createBattle([mkUnit("me", "player", [0, 1]), mkUnit("e", "enemy", [4, 0])], opts, st);
  const r = applyCommand(st, s, { type: "act", unitId: "me", to: [1, 1], action: { kind: "wait" } });
  assert.equal(r.state.collected.chest, 1);
  assert.equal(r.state.supply.player, 60);
  assert.deepEqual(r.state.taken, ["r1"]);
  assert.ok(r.events.some((e) => e.type === "item" && e.itemId === "r1"));
});

test("viện binh địch xuất hiện đầu lượt địch đúng lượt, né ô đã có quân", () => {
  const reinforcement = mkUnit("v1", "enemy", [4, 0]);
  const st = withAreas({ reinforcements: [{ turn: 1, units: [reinforcement] }] });
  const s = createBattle([mkUnit("me", "player", [0, 4]), mkUnit("e", "enemy", [4, 0])], opts, st);
  const r = applyCommand(st, s, { type: "end-turn" });
  const v1 = r.state.units.find((u) => u.id === "v1");
  assert.ok(v1);
  assert.notDeepEqual(v1.pos, [4, 0]);
  assert.ok(r.events.some((e) => e.type === "reinforce"));
});

test("giữ vùng: holdStreak tăng mỗi lần hết lượt ta, giữ kỷ lục khi rời đi", () => {
  const st = withAreas();
  let s = createBattle([mkUnit("me", "player", [0, 0]), mkUnit("e", "enemy", [4, 0], { stats: { mov: 0 } })], opts, st);
  for (let i = 0; i < 2; i++) {
    s = applyCommand(st, s, { type: "end-turn" }).state;
    s = applyCommand(st, s, { type: "end-turn" }).state;
  }
  assert.equal(s.holdStreak["me@hill"], 2);
  s = applyCommand(st, s, { type: "act", unitId: "me", to: [1, 0], action: { kind: "wait" } }).state;
  s = applyCommand(st, s, { type: "end-turn" }).state;
  assert.equal(s.holdStreak["me@hill#run"], 0);
  assert.equal(s.holdStreak["me@hill"], 2);
});
