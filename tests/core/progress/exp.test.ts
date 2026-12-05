import assert from "node:assert/strict";
import { test } from "node:test";
import { chronicleExpBonus, legacyBoost } from "../../../src/core/progress/campaign";
import { combatExp, gainExp, withExpBonus } from "../../../src/core/progress/exp";
import { createRng } from "../../../src/core/rng";
import { RULESET } from "../../../src/data/rules";
import { baseStats, mkUnit } from "../../helpers/units";

const R = RULESET.rules;

test("combatExp: trúng 10 + Δcấp, hạ gục 30 + 2×Δcấp, trượt 1, kẹp 1–100", () => {
  const me = mkUnit("me", "player", [0, 0], { level: 3 });
  const foe = mkUnit("foe", "enemy", [1, 0], { level: 5 });
  assert.equal(combatExp(R, me, foe, { hit: true, killed: false }), 12);
  assert.equal(combatExp(R, me, foe, { hit: true, killed: true }), 34);
  assert.equal(combatExp(R, me, foe, { hit: false, killed: false }), 1);
  const weak = mkUnit("w", "enemy", [1, 0], { level: 1 });
  const vet = mkUnit("v", "player", [0, 0], { level: 20 });
  assert.equal(combatExp(R, vet, weak, { hit: true, killed: false }), 1);
});

test("gainExp: đủ 100 thì lên cấp, growth 100% tăng mọi chỉ số trừ MOV, 0% không tăng", () => {
  const all = mkUnit("a", "player", [0, 0], { level: 1, exp: 90, growth: baseStats({ hp: 100, atk: 100, def: 100, res: 100, dex: 100, spd: 100, lck: 100, mov: 100 }) });
  const r = gainExp(R, all, 15, createRng(1));
  assert.equal(r.unit.level, 2);
  assert.equal(r.unit.exp, 5);
  assert.deepEqual(r.levelUps, [{ hp: 1, atk: 1, def: 1, res: 1, dex: 1, spd: 1, lck: 1 }]);
  assert.equal(r.unit.stats.mov, all.stats.mov);
  assert.equal(r.unit.hp, all.hp + 1);

  const none = mkUnit("n", "player", [0, 0], { level: 1, exp: 0, growth: baseStats({ hp: 0, atk: 0, def: 0, res: 0, dex: 0, spd: 0, lck: 0, mov: 0 }) });
  const r2 = gainExp(R, none, 250, createRng(1));
  assert.equal(r2.unit.level, 3);
  assert.equal(r2.unit.exp, 50);
  assert.deepEqual(r2.levelUps, [{}, {}]);
});

test("gainExp: cùng seed cho cùng kết quả; cấp tối đa thì không lên nữa", () => {
  const u = mkUnit("u", "player", [0, 0], { level: 1, exp: 0, growth: baseStats({ hp: 50, atk: 50, def: 50, res: 50, dex: 50, spd: 50, lck: 50, mov: 0 }) });
  assert.deepEqual(gainExp(R, u, 300, createRng(7)), gainExp(R, u, 300, createRng(7)));
  const top = mkUnit("t", "player", [0, 0], { level: R.progress.maxLevel, exp: 0 });
  const r = gainExp(R, top, 500, createRng(1));
  assert.equal(r.unit.level, R.progress.maxLevel);
  assert.equal(r.levelUps.length, 0);
});

test("Di sản Biên niên: +10% EXP mỗi ấn, trần 30%; Di sản nhân vật cộng vào chỉ số cao nhất", () => {
  const rules = RULESET.rules;
  assert.equal(chronicleExpBonus(rules, 0), 0);
  assert.equal(chronicleExpBonus(rules, 2), 20);
  assert.equal(chronicleExpBonus(rules, 9), 30);
  assert.equal(withExpBonus(30, 20), 36);
  assert.equal(withExpBonus(7), 7);
  const s = baseStats({ atk: 9, def: 9 });
  const b = legacyBoost(s, 1);
  assert.equal(b.atk, s.atk + 1);
  assert.equal(b.def, s.def);
  assert.equal(b.hp, s.hp);
});
