import assert from "node:assert/strict";
import { test } from "node:test";
import { moveBudget, reachable } from "../../../src/core/grid/pathfinding";
import { alive, applyCommand, boatsFor, createBattle, type BattleState } from "../../../src/core/turn/battle";
import { RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit } from "../../helpers/units";

// Bờ trái 2 cột, sông bên phải.
const ROWS = ["..RRR", "..RRR", "..RRR", "..RRR", "..RRR"];
const setup = mkSetup(ROWS);
const start = (): BattleState =>
  createBattle(
    [
      mkUnit("bo", "player", [0, 0]),
      mkUnit("bo2", "player", [0, 2]),
      mkUnit("thuyen", "player", [2, 0], { moveType: "boat-light" }),
      mkUnit("e", "enemy", [4, 4], { moveType: "boat-light" }),
    ],
    { seed: 1, morale: 50, playerSupply: 20 },
  );

test("bộ binh không xuống sông được; lên thuyền đứng kề thì rời bàn cờ, hết lượt", () => {
  const s0 = start();
  const bo = s0.units.find((u) => u.id === "bo")!;
  assert.ok(![...reachable(setup.grid, RULESET, s0.units, bo).cost.keys()].some((k) => k % 100_000 >= 2));
  assert.deepEqual(boatsFor(setup, s0, bo, [1, 0]).map((b) => b.id), ["thuyen"]);
  const r = applyCommand(setup, s0, { type: "act", unitId: "bo", to: [1, 0], action: { kind: "board", boatId: "thuyen" } });
  const me = r.state.units.find((u) => u.id === "bo")!;
  assert.equal(me.aboard, "thuyen");
  assert.ok(me.acted);
  assert.ok(!alive(r.state).some((u) => u.id === "bo"));
  // Thuyền nhẹ chỉ một chỗ.
  assert.throws(() => applyCommand(setup, r.state, { type: "act", unitId: "bo2", to: [1, 0], action: { kind: "board", boatId: "thuyen" } }));
});

test("thuyền chở người đi chậm hơn; thả người xuống bờ kề ô thuyền dừng", () => {
  let s = applyCommand(setup, start(), { type: "act", unitId: "bo", to: [1, 0], action: { kind: "board", boatId: "thuyen" } }).state;
  const boat = s.units.find((u) => u.id === "thuyen")!;
  assert.equal(moveBudget(RULESET, s.units, boat), boat.stats.mov - RULESET.rules.boarding!.movPenalty);
  s = applyCommand(setup, s, { type: "act", unitId: "thuyen", to: [2, 4], action: { kind: "drop", passengerId: "bo", at: [1, 4] } }).state;
  const me = s.units.find((u) => u.id === "bo")!;
  assert.equal(me.aboard, undefined);
  assert.deepEqual(me.pos, [1, 4]);
  // Không thả xuống sông được.
  const s2 = applyCommand(setup, start(), { type: "act", unitId: "bo", to: [1, 0], action: { kind: "board", boatId: "thuyen" } }).state;
  assert.throws(() => applyCommand(setup, s2, { type: "act", unitId: "thuyen", to: [2, 1], action: { kind: "drop", passengerId: "bo", at: [3, 1] } }));
});

test("thuyền chìm: người trên thuyền rơi xuống nước, bơi chậm, lên bờ thì đi lại như cũ", () => {
  let s = applyCommand(setup, start(), { type: "act", unitId: "bo", to: [1, 0], action: { kind: "board", boatId: "thuyen" } }).state;
  s = { ...s, units: s.units.map((u) => (u.id === "thuyen" ? { ...u, hp: 0 } : u)) };
  const r = applyCommand(setup, s, { type: "act", unitId: "bo2", to: [0, 2], action: { kind: "wait" } });
  const me = r.state.units.find((u) => u.id === "bo")!;
  assert.equal(me.aboard, undefined);
  assert.deepEqual(me.pos, [2, 0]);
  assert.equal(me.swimming, "foot");
  assert.equal(me.moveType, "amphibious");
  assert.ok(r.events.some((e) => e.type === "overboard"));
  // Sang lượt sau bơi vào bờ (sông sâu 4 điểm/ô nên chỉ nhích được ít) rồi đi lại bằng chân.
  let t = applyCommand(setup, r.state, { type: "end-turn" }).state;
  while (t.phase !== "player") t = applyCommand(setup, t, { type: "end-turn" }).state;
  t = applyCommand(setup, t, { type: "act", unitId: "bo", to: [1, 0], action: { kind: "wait" } }).state;
  const back = t.units.find((u) => u.id === "bo")!;
  assert.equal(back.moveType, "foot");
  assert.equal(back.swimming, undefined);
});
