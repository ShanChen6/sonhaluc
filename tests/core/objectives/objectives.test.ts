import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, type ObjectiveView } from "../../../src/core/objectives/objectives";

const view = (over: Partial<ObjectiveView> = {}): ObjectiveView => ({
  turn: 5,
  units: [
    { id: "a", faction: "player", hp: 10 },
    { id: "b", faction: "enemy", hp: 0 },
    { id: "c", faction: "enemy", hp: 4 },
  ],
  morale: { player: 70 },
  counters: { "stake-trap": 3 },
  reached: ["a@rally"],
  holdStreak: { "a@mound": 2 },
  collected: { chest: 1 },
  ...over,
});

test("evaluate: từng loại điều kiện", () => {
  const v = view();
  assert.equal(evaluate(v, { type: "defeat-unit", unitId: "b" }), true);
  assert.equal(evaluate(v, { type: "defeat-unit", unitId: "c" }), false);
  assert.equal(evaluate(v, { type: "defeat-all" }), false);
  assert.equal(evaluate(v, { type: "reach-tile", unitId: "a", area: "rally" }), true);
  assert.equal(evaluate(v, { type: "protect-unit", unitId: "a" }), true);
  assert.equal(evaluate(v, { type: "collect", itemTag: "chest", count: 2 }), false);
  assert.equal(evaluate(v, { type: "counter-at-least", counter: "stake-trap", value: 3 }), true);
  assert.equal(evaluate(v, { type: "counter-at-least", counter: "khac", value: 1 }), false);
  assert.equal(evaluate(v, { type: "morale-at-least", value: 75 }), false);
  assert.equal(evaluate(v, { type: "turns-at-most", value: 5 }), true);
  assert.equal(evaluate(v, { type: "no-unit-lost" }), true);
  assert.equal(evaluate(v, { type: "unit-action", unitId: "a", action: "stand-on", area: "mound", turns: 2 }), true);
  assert.equal(evaluate(v, { type: "unit-action", unitId: "a", action: "stand-on", area: "mound", turns: 3 }), false);
});

test("evaluate: all / any lồng nhau", () => {
  const v = view();
  const yes = { type: "defeat-unit", unitId: "b" } as const;
  const no = { type: "defeat-all" } as const;
  assert.equal(evaluate(v, { type: "all", of: [yes, no] }), false);
  assert.equal(evaluate(v, { type: "any", of: [no, { type: "all", of: [yes, yes] }] }), true);
});

test("no-unit-lost sai khi có quân ta gục", () => {
  assert.equal(evaluate(view({ units: [{ id: "a", faction: "player", hp: 0 }] }), { type: "no-unit-lost" }), false);
});
