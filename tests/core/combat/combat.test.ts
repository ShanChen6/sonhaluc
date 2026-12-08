import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forecast, moraleMult, moraleTier, resolveCombat, triangleSign, type CombatContext } from "../../../src/core/combat/combat";
import { createRng } from "../../../src/core/rng";
import { RULESET } from "../../../src/data/rules";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

function ctx(rows = OPEN_5X5, morale = 50): CombatContext {
  const s = mkSetup(rows);
  return { grid: s.grid, set: s.set, morale: { player: morale, enemy: 50 }, supplyPenalty: { player: 0, enemy: 0 } };
}

describe("công thức", () => {
  it("HitChance không dưới 5, không vượt 100", () => {
    const blind = mkUnit("a", "player", [0, 0], { stats: { dex: 0 } });
    const ghost = mkUnit("e", "enemy", [1, 0], { stats: { spd: 60, lck: 60 } });
    assert.equal(forecast(ctx(), blind, blind.pos, ghost).attacker.hit, 5);
    const ace = mkUnit("b", "player", [0, 0], { stats: { dex: 60 } });
    const slow = mkUnit("f", "enemy", [1, 0], { stats: { spd: 0, lck: 0 } });
    assert.equal(forecast(ctx(), ace, ace.pos, slow).attacker.hit, 100);
  });

  it("BaseDmg không âm", () => {
    const weak = mkUnit("a", "player", [0, 0], { stats: { atk: 0 } });
    const wall = mkUnit("e", "enemy", [1, 0], { stats: { def: 99 } });
    assert.equal(forecast(ctx(), weak, weak.pos, wall).attacker.damage, 0);
  });

  it("Follow-up: ΔSPD = 3 thì không, ΔSPD = 4 thì có", () => {
    const e = mkUnit("e", "enemy", [1, 0], { stats: { spd: 5 } });
    const a3 = mkUnit("a", "player", [0, 0], { stats: { spd: 8 } });
    const a4 = mkUnit("b", "player", [0, 0], { stats: { spd: 9 } });
    assert.equal(forecast(ctx(), a3, a3.pos, e).attacker.strikes, 1);
    assert.equal(forecast(ctx(), a4, a4.pos, e).attacker.strikes, 2);
  });

  it("Sĩ khí: ranh giới 29/30 và 69/70", () => {
    assert.equal(moraleTier(RULESET, 29), "low");
    assert.equal(moraleTier(RULESET, 30), "normal");
    assert.equal(moraleTier(RULESET, 69), "normal");
    assert.equal(moraleTier(RULESET, 70), "high");
    assert.equal(moraleMult(RULESET, 29), 0.9);
    assert.equal(moraleMult(RULESET, 70), 1.1);
  });

  it("Sĩ khí thấp: −10 Hit và mất Follow-up", () => {
    const a = mkUnit("a", "player", [0, 0], { stats: { spd: 12 } });
    const e = mkUnit("e", "enemy", [1, 0], { stats: { spd: 5 } });
    const normal = forecast(ctx(OPEN_5X5, 50), a, a.pos, e).attacker;
    const low = forecast(ctx(OPEN_5X5, 29), a, a.pos, e).attacker;
    assert.equal(normal.strikes, 2);
    assert.equal(low.strikes, 1);
    assert.equal(normal.hit - low.hit, 10);
  });

  it("khắc chế: kiếm thắng rìu, rìu thắng giáo, giáo thắng kiếm (+1 sát thương, +15 Hit); kỵ binh theo vũ khí", () => {
    const spear = mkUnit("s", "player", [0, 0], { weaponId: "giao-sat" });
    const sword = mkUnit("w", "enemy", [1, 0], { moveType: "cavalry", weaponId: "kiem-sat" });
    const axe = mkUnit("x", "enemy", [1, 0], { weaponId: "dao-phu" });
    assert.equal(triangleSign(RULESET, spear, sword), 1);
    assert.equal(triangleSign(RULESET, sword, spear), -1);
    assert.equal(triangleSign(RULESET, sword, axe), 1);
    assert.equal(triangleSign(RULESET, axe, spear), 1);
    const footSword = mkUnit("v", "enemy", [1, 0], { weaponId: "kiem-sat" });
    const fAdv = forecast(ctx(), spear, spear.pos, footSword).attacker;
    const plainEnemy = mkUnit("p", "enemy", [1, 0], { weaponId: "quat-lenh" });
    const fNone = forecast(ctx(), spear, spear.pos, plainEnemy).attacker;
    assert.equal(fAdv.damage - fNone.damage, 1);
    assert.equal(fAdv.hit - fNone.hit, 15);
  });

  it("lớp vai trò: giáo khắc kỵ binh, rìu khắc khiên binh (×effectiveMult)", () => {
    const stats = { atk: 10, def: 2 };
    const spear = mkUnit("s", "player", [0, 0], { weaponId: "giao-sat", stats });
    const horse = mkUnit("h", "enemy", [1, 0], { moveType: "cavalry", weaponId: "giao-sat", stats });
    const foot = mkUnit("f", "enemy", [1, 0], { weaponId: "giao-sat", stats });
    const onHorse = forecast(ctx(), spear, spear.pos, horse).attacker;
    const onFoot = forecast(ctx(), spear, spear.pos, foot).attacker;
    assert.equal(onHorse.effective, true);
    assert.equal(onFoot.effective, false);
    assert.ok(onHorse.damage > onFoot.damage);
    const axe = mkUnit("x", "player", [0, 0], { weaponId: "dao-phu", stats });
    const shield = mkUnit("k", "enemy", [1, 0], { weaponId: "dao-phu", shield: true, stats });
    const plain = mkUnit("p", "enemy", [1, 0], { weaponId: "dao-phu", stats });
    assert.equal(forecast(ctx(), axe, axe.pos, shield).attacker.effective, true);
    assert.ok(forecast(ctx(), axe, axe.pos, shield).attacker.damage > forecast(ctx(), axe, axe.pos, plain).attacker.damage);
  });

  it("khiên binh: cung nỏ mất một nửa sát thương, kiếm thì không", () => {
    const stats = { atk: 12, def: 2 };
    const bow = mkUnit("b", "player", [0, 0], { weaponId: "cung-go", stats });
    const shield = mkUnit("k", "enemy", [2, 0], { shield: true, stats });
    const plain = mkUnit("p", "enemy", [2, 0], { stats });
    const vsShield = forecast(ctx(), bow, bow.pos, shield).attacker;
    const vsPlain = forecast(ctx(), bow, bow.pos, plain).attacker;
    assert.equal(vsShield.shielded, true);
    assert.equal(vsShield.damage, Math.floor((vsPlain.damage * (100 - RULESET.rules.shield!.rangedReduction)) / 100));
    const sword = mkUnit("w", "player", [1, 0], { stats });
    const near = mkUnit("n", "enemy", [2, 0], { shield: true, stats });
    assert.equal(forecast(ctx(), sword, sword.pos, near).attacker.shielded, false);
  });

  it("địa hình: rừng cộng Avoid và Def cho bên bị đánh", () => {
    const a = mkUnit("a", "player", [0, 0]);
    const ePlain = mkUnit("e", "enemy", [1, 0]);
    const plain = forecast(ctx(["..", ".."]), a, a.pos, ePlain).attacker;
    const forest = forecast(ctx([".f", ".."]), a, a.pos, ePlain).attacker;
    assert.equal(plain.hit - forest.hit, 20);
    assert.equal(plain.damage - forest.damage, 1);
  });

  it("cung không phản đòn khi bị áp sát trong rừng", () => {
    const sword = mkUnit("a", "player", [0, 0]);
    const xbow = mkUnit("e", "enemy", [1, 0], { weaponId: "no-cung" });
    assert.ok(forecast(ctx(["..", ".."]), sword, sword.pos, xbow).defender.canStrike);
    assert.equal(forecast(ctx([".f", ".."]), sword, sword.pos, xbow).defender.strikes, 0);
  });
});

describe("giao tranh", () => {
  it("cùng seed cho cùng kết quả", () => {
    const a = mkUnit("a", "player", [0, 0]);
    const e = mkUnit("e", "enemy", [1, 0]);
    const r1 = resolveCombat(ctx(), a, a.pos, e, createRng(99));
    const r2 = resolveCombat(ctx(), a, a.pos, e, createRng(99));
    assert.deepEqual(r1, r2);
  });

  it("mỗi đòn đã ra tay trừ Độ bền, kể cả trượt", () => {
    const a = mkUnit("a", "player", [0, 0], { stats: { dex: 0 } });
    const e = mkUnit("e", "enemy", [1, 0], { stats: { spd: 60, hp: 99 } });
    const r = resolveCombat(ctx(), a, a.pos, e, createRng(1));
    const aStrikes = r.strikes.filter((s) => s.by === "attacker").length;
    assert.equal(r.attackerDurability, a.durability - aStrikes);
  });

  it("vũ khí còn Độ bền 1: đánh xong gãy, đòn tiếp theo yếu đi", () => {
    const a = mkUnit("a", "player", [0, 0], { stats: { dex: 60, spd: 20, atk: 10 }, durability: 1 });
    const e = mkUnit("e", "enemy", [1, 0], { stats: { hp: 99, def: 0, spd: 0, lck: 0 } });
    const r = resolveCombat(ctx(), a, a.pos, e, createRng(5));
    const mine = r.strikes.filter((s) => s.by === "attacker");
    assert.equal(mine.length, 2);
    assert.equal(r.attackerDurability, 0);
    assert.ok(mine[0]!.damage > mine[1]!.damage, `${mine[0]!.damage} > ${mine[1]!.damage}`);
    assert.equal(mine[1]!.crit, false);
  });

  it("bên bị hạ thì không phản đòn", () => {
    const a = mkUnit("a", "player", [0, 0], { stats: { atk: 50, dex: 60 } });
    const e = mkUnit("e", "enemy", [1, 0], { stats: { hp: 5, spd: 0, lck: 0 } });
    const r = resolveCombat(ctx(), a, a.pos, e, createRng(3));
    assert.equal(r.defenderHp, 0);
    assert.equal(r.strikes.length, 1);
  });
});
