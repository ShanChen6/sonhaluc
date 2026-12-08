import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyProgress, settleVictory } from "../../../src/core/progress/campaign";
import { applyCommand, createBattle, visitAt, type BattleSetup, type BattleState } from "../../../src/core/turn/battle";
import { LOOT_DEFS, RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit } from "../../helpers/units";

// Làng ở (1,0); ô (3,0) có đồ đặt sẵn trên đồng bằng.
const ROWS = [".v...", ".....", ".....", ".....", "....."];
const setup = (): BattleSetup => ({ ...mkSetup(ROWS), lootDefs: LOOT_DEFS, finds: [{ id: "kho", at: [3, 0], name: "Kho lúa", loot: { item: "luong-kho" } }] });
const start = (lootSeed: number, bag = 0): BattleState =>
  createBattle([mkUnit("u", "player", [0, 0], { bag: Array.from({ length: bag }, () => ({ kind: "item" as const, item: LOOT_DEFS.items["thuoc-tri-thuong"]!, uses: 1 })) }), mkUnit("e", "enemy", [4, 4])], { seed: 1, morale: 50, playerSupply: 10, lootSeed });

test("đồ đặt sẵn: ghé là chắc chắn nhận, vào túi; không hết lượt; mỗi ô chỉ ghé một lần", () => {
  const st = setup();
  const r = applyCommand(st, start(7), { type: "free", unitId: "u", to: [3, 0], action: { kind: "visit" } });
  const u = r.state.units.find((x) => x.id === "u")!;
  const last = u.bag?.at(-1);
  assert.equal(last?.kind === "item" ? last.item.id : undefined, "luong-kho");
  assert.ok(!u.acted && u.moved);
  assert.ok(r.events.some((e) => e.type === "visit" && e.label === "Kho lúa"));
  assert.equal(visitAt(st, r.state, [3, 0]), undefined);
  assert.throws(() => applyCommand(st, r.state, { type: "free", unitId: "u", to: [3, 0], action: { kind: "visit" } }));
  // Vẫn đánh hoặc chờ được tại chỗ.
  applyCommand(st, r.state, { type: "act", unitId: "u", to: [3, 0], action: { kind: "wait" } });
});

test("ô thường không ghé được", () => {
  assert.throws(() => applyCommand(setup(), start(1), { type: "free", unitId: "u", to: [0, 1], action: { kind: "visit" } }));
});

test("đồ ngẫu nhiên ở làng: theo seed của lần vào trận, có lần có lần không; cùng seed thì như nhau", () => {
  const outcome = (seed: number) => {
    const r = applyCommand(setup(), start(seed), { type: "free", unitId: "u", to: [1, 0], action: { kind: "visit" } });
    const ev = r.events.find((e) => e.type === "visit");
    return ev && ev.type === "visit" ? JSON.stringify(ev.loot ?? null) : "?";
  };
  const seen = new Set(Array.from({ length: 40 }, (_, i) => outcome(i + 1)));
  assert.ok(seen.has("null"), "có lần không có gì");
  assert.ok(seen.size > 2, "có nhiều loại đồ");
  assert.equal(outcome(5), outcome(5));
  // Seed giao tranh không đổi theo lootSeed.
  assert.equal(start(1).rngState, start(2).rngState);
});

test("túi đầy hoặc tiền/vật liệu: về kho chung khi thắng trận", () => {
  const st = setup();
  const cap = RULESET.rules.progress.bagSize - 1;
  const s0 = start(3, cap);
  const r = applyCommand(st, s0, { type: "free", unitId: "u", to: [3, 0], action: { kind: "visit" } });
  assert.deepEqual(r.state.found.goods, [{ itemId: "luong-kho", uses: LOOT_DEFS.items["luong-kho"]!.uses }]);
  const ev = r.events.find((e) => e.type === "visit");
  assert.ok(ev && ev.type === "visit" && ev.stored);
  const final = { ...r.state, found: { ...r.state.found, money: 50, materials: 1 } };
  const rep = settleVictory(RULESET.rules, emptyProgress(), st, s0, final);
  assert.equal(rep.progress.inventory.money, 50);
  assert.equal(rep.progress.inventory.materials, 1);
  assert.deepEqual(rep.progress.inventory.goods, [{ itemId: "luong-kho", uses: 1 }]);
  assert.deepEqual(rep.rewards.goods, { "luong-kho": 1 });
});

test("rương: bước vào là nhặt, chắc chắn có món đồ hiếm; vật phẩm thăng cấp về kho khi thắng", () => {
  const st: BattleSetup = {
    ...setup(),
    items: [
      { id: "r1", tag: "ruong", name: "Rương binh khí", at: [0, 2], loot: { weapon: "dao-phu" } },
      { id: "r2", tag: "ruong", name: "Rương trong động", at: [0, 3], loot: { promo: "binh-phu" } },
    ],
  };
  const s0 = start(1);
  let r = applyCommand(st, s0, { type: "act", unitId: "u", to: [0, 2], action: { kind: "wait" } });
  const last = r.state.units.find((x) => x.id === "u")!.bag?.at(-1);
  assert.equal(last?.kind === "weapon" ? last.weapon.id : undefined, "dao-phu");
  r = applyCommand(st, { ...r.state, units: r.state.units.map((x) => ({ ...x, acted: false })) }, { type: "act", unitId: "u", to: [0, 3], action: { kind: "wait" } });
  assert.deepEqual(r.state.found.promos, { "binh-phu": 1 });
  const rep = settleVictory(RULESET.rules, emptyProgress(), st, s0, r.state);
  assert.equal(rep.progress.inventory.items?.["binh-phu"], 1);
});
