import assert from "node:assert/strict";
import { test } from "node:test";
import { forecast } from "../../../src/core/combat/combat";
import { availableConversations, emptyProgress, rankUp, settleVictory } from "../../../src/core/progress/campaign";
import { nextRankReady, pairId, supportBonus, type SupportLink } from "../../../src/core/progress/support";
import { applyCommand, combatContext, createBattle } from "../../../src/core/turn/battle";
import { RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const R = RULESET.rules;
const link = (a: string, b: string, rank: SupportLink["rank"]): SupportLink => ({ id: pairId(a, b), a, b, rank });

test("pairId không phụ thuộc thứ tự", () => {
  assert.equal(pairId("ngo-quyen", "dinh-cong-tru"), "dinh-cong-tru--ngo-quyen");
  assert.equal(pairId("dinh-cong-tru", "ngo-quyen"), "dinh-cong-tru--ngo-quyen");
});

test("supportBonus: cộng theo bậc khi bạn đồng hành trong 2 ô, tối đa 3 cặp ưu tiên bậc cao", () => {
  const me = mkUnit("me", "player", [2, 2]);
  const units = [me, mkUnit("a", "player", [2, 3]), mkUnit("b", "player", [4, 2]), mkUnit("c", "player", [0, 2]), mkUnit("d", "player", [2, 0]), mkUnit("far", "player", [4, 4])];
  assert.deepEqual(supportBonus(R, [link("me", "a", "A")], units, me, me.pos), R.support.bonus.A);
  assert.deepEqual(supportBonus(R, [link("me", "far", "A")], units, me, me.pos), { hit: 0, avoid: 0, crit: 0, reduce: 0 });
  assert.deepEqual(supportBonus(R, [link("me", "a", null)], units, me, me.pos), { hit: 0, avoid: 0, crit: 0, reduce: 0 });
  const four = [link("me", "a", "C"), link("me", "b", "A"), link("me", "c", "B"), link("me", "d", "C")];
  // A + B + C (bỏ một C).
  assert.deepEqual(supportBonus(R, four, units, me, me.pos), { hit: 30, avoid: 30, crit: 15, reduce: 1 });
});

test("Support vào dự báo: +Hit cho bên đánh, +Avoid và giảm sát thương cho bên bị đánh", () => {
  const setup = mkSetup(OPEN_5X5);
  const me = mkUnit("me", "player", [1, 1]);
  const pal = mkUnit("pal", "player", [0, 1]);
  const foe = mkUnit("foe", "enemy", [2, 1]);
  const s = createBattle([me, pal, foe], { seed: 1, morale: 50, playerSupply: 50 }, setup);
  const base = forecast(combatContext(setup, s), me, me.pos, foe);
  const withA = forecast(combatContext({ ...setup, supports: [link("me", "pal", "A")] }, s), me, me.pos, foe);
  assert.equal(withA.attacker.hit, Math.min(100, base.attacker.hit + 15));
  assert.equal(withA.defender.damage, Math.max(0, base.defender.damage - 1));
});

test("điểm Support trong trận: kề nhau khi hết lượt +1, cùng đánh một mục tiêu +2", () => {
  const setup = { ...mkSetup(OPEN_5X5), supports: [link("a", "b", null)] };
  const foe = mkUnit("foe", "enemy", [2, 2], { stats: { hp: 60, def: 20 } });
  let s = createBattle([mkUnit("a", "player", [1, 2]), mkUnit("b", "player", [2, 3]), foe], { seed: 1, morale: 50, playerSupply: 50 }, setup);
  s = applyCommand(setup, s, { type: "act", unitId: "a", to: [1, 2], action: { kind: "attack", targetId: "foe" } }).state;
  s = applyCommand(setup, s, { type: "act", unitId: "b", to: [2, 3], action: { kind: "attack", targetId: "foe" } }).state;
  assert.equal(s.supportPoints["a--b"], 2);
  // a (1,2) và b (2,3) không kề nhau: hết lượt không thêm điểm.
  s = applyCommand(setup, s, { type: "end-turn" }).state;
  assert.equal(s.supportPoints["a--b"], 2);
});

test("trận cộng EXP cho đơn vị ta sau giao tranh", () => {
  const setup = mkSetup(OPEN_5X5);
  let s = createBattle([mkUnit("a", "player", [1, 2], { level: 1, exp: 0 }), mkUnit("foe", "enemy", [2, 2], { stats: { hp: 60 } })], { seed: 1, morale: 50, playerSupply: 50 }, setup);
  const r = applyCommand(setup, s, { type: "act", unitId: "a", to: [1, 2], action: { kind: "attack", targetId: "foe" } });
  s = r.state;
  const ev = r.events.find((e) => e.type === "exp");
  assert.ok(ev && ev.type === "exp" && ev.unitId === "a");
  assert.equal(s.units.find((u) => u.id === "a")!.exp, ev.amount);
  assert.ok(!r.events.some((e) => e.type === "exp" && e.unitId === "foe"), "địch không nhận EXP");
});

test("settleVictory, availableConversations, rankUp", () => {
  const setup = { ...mkSetup(OPEN_5X5), supports: [link("a", "b", null)] };
  const initial = createBattle([mkUnit("a", "player", [0, 0], { level: 1, exp: 90 }), mkUnit("b", "player", [0, 1]), mkUnit("e", "enemy", [4, 4])], { seed: 1, morale: 50, playerSupply: 50 }, setup);
  const final = { ...initial, supportPoints: { "a--b": 8 } };
  const rep = settleVictory(R, emptyProgress(), setup, initial, final);
  assert.equal(rep.progress.roster.a!.level, 2, "EXP hoàn thành chương đủ lên cấp");
  assert.equal(rep.progress.supports["a--b"]!.points, 8 + R.support.pointsChapterClear);
  const pairs = [{ id: "a--b", conversations: [{ rank: "C" as const, chapterRange: [1, 2] as const }] }];
  assert.deepEqual(availableConversations(R, pairs, rep.progress, 1), [{ pairId: "a--b", rank: "C" }]);
  assert.deepEqual(availableConversations(R, pairs, rep.progress, 6), [], "ngoài khoảng chương");
  const after = rankUp(rep.progress, { pairId: "a--b", rank: "C" });
  assert.equal(after.supports["a--b"]!.rank, "C");
  assert.deepEqual(availableConversations(R, pairs, after, 1), [], "đã xem C, chưa đủ điểm B");
  assert.equal(nextRankReady(R, "C", 25), "B");
  assert.equal(nextRankReady(R, "A", 999), null);
});
