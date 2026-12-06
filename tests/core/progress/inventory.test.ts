import assert from "node:assert/strict";
import { test } from "node:test";
import { applyPromotion, emptyProgress, equip, repair, settleVictory, type Progress } from "../../../src/core/progress/campaign";
import { promotedStats, promotionTargets, requirementMet, type ClassDef } from "../../../src/core/progress/classes";
import { createBattle } from "../../../src/core/turn/battle";
import { RULESET, weapon } from "../../../src/data/rules";
import { baseStats, mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const BASE: ClassDef = { id: "a", name: "A", tier: 1, weaponTypes: ["sword"], promotesTo: [{ classId: "b", minLevel: 10 }, { classId: "b2", minLevel: 10, item: "binh-phu" }] };
const STORY: ClassDef = { id: "c", name: "C", tier: 1, weaponTypes: ["sword"], promotesTo: [{ classId: "d", minLevel: 1, requires: "cleared:p1-ch08" }] };

const withUnit = (over: Partial<Progress["inventory"]> = {}): Progress => ({
  ...emptyProgress(),
  roster: { u: { unitId: "u", level: 1, exp: 0, stats: baseStats(), weapon: { weaponId: "kiem-sat", durability: 3 } } },
  inventory: { convoy: [{ weaponId: "giao-sat", durability: 20 }], materials: 2, ...over },
});

const ids = (xs: { classId: string }[]) => xs.map((x) => x.classId);

test("thăng cấp: đủ cấp, đủ điều kiện cốt truyện, nhánh cần vật phẩm thì phải có", () => {
  assert.deepEqual(ids(promotionTargets(BASE, 9, new Set())), []);
  assert.deepEqual(ids(promotionTargets(BASE, 10, new Set())), ["b"]);
  assert.deepEqual(ids(promotionTargets(BASE, 10, new Set(), { "binh-phu": 1 })), ["b", "b2"]);
  assert.deepEqual(ids(promotionTargets(STORY, 5, new Set(["p1-ch06"]))), []);
  assert.deepEqual(ids(promotionTargets(STORY, 5, new Set(["p1-ch08"]))), ["d"]);
  const OWN: ClassDef = { id: "e", name: "E", tier: 1, weaponTypes: ["axe"], promotesTo: [{ classId: "f", minLevel: 1, units: ["dinh-bo-linh"] }, { classId: "g", minLevel: 1 }] };
  assert.deepEqual(ids(promotionTargets(OWN, 1, new Set(), {}, "dinh-bo-linh")), ["f", "g"]);
  assert.deepEqual(ids(promotionTargets(OWN, 1, new Set(), {}, "duong-tam-kha")), ["g"]);
  assert.deepEqual(ids(promotionTargets(OWN, 1, new Set())), ["g"]);
  const pr = { ...withUnit(), inventory: { convoy: [], materials: 0, items: { "binh-phu": 1 } } };
  const up = applyPromotion(pr, "u", "b2", baseStats(), "binh-phu");
  assert.equal(up.roster.u!.classId, "b2");
  assert.equal(up.inventory.items!["binh-phu"], 0);
  assert.equal(applyPromotion(up, "u", "b2", baseStats(), "binh-phu"), up);
  assert.equal(requirementMet("la:gi", new Set()), false);
  const to: ClassDef = { id: "b", name: "B", tier: 2, weaponTypes: ["sword"], promotionBonus: { hp: 3, mov: 1 } };
  const st = promotedStats(baseStats(), to);
  assert.equal(st.hp, baseStats().hp + 3);
  assert.equal(st.mov, baseStats().mov + 1);
});


test("đổi vũ khí: lấy từ kho, cất vũ khí cũ vào kho", () => {
  const p = equip(withUnit(), "u", 0, { weaponId: "kiem-sat", durability: 3 });
  assert.deepEqual(p.roster.u!.weapon, { weaponId: "giao-sat", durability: 20 });
  assert.deepEqual(p.inventory.convoy, [{ weaponId: "kiem-sat", durability: 3 }]);
});

test("sửa vũ khí: tốn vật liệu, về Độ bền tối đa; thiếu vật liệu thì không đổi", () => {
  const max = weapon("kiem-sat").durability;
  const p = repair(withUnit(), "u", { weaponId: "kiem-sat", durability: 3 }, max, 1);
  assert.equal(p.roster.u!.weapon!.durability, max);
  assert.equal(p.inventory.materials, 1);
  const broke = withUnit({ materials: 0 });
  assert.equal(repair(broke, "u", { weaponId: "kiem-sat", durability: 3 }, max, 1), broke);
});

test("applyPromotion đổi binh chủng và chỉ số", () => {
  const p = applyPromotion(withUnit(), "u", "b", baseStats({ hp: 99 }));
  assert.equal(p.roster.u!.classId, "b");
  assert.equal(p.roster.u!.stats.hp, 99);
});

test("settleVictory: giữ Độ bền vũ khí sau trận, nhận thưởng; vũ khí chương cấp sẵn không ghi đè", () => {
  const setup = mkSetup(OPEN_5X5);
  const a = mkUnit("a", "player", [0, 0], { level: 1, exp: 0 });
  const boat = mkUnit("boat", "player", [1, 0], { level: 1, exp: 0, weaponId: "thuyen-nhe" });
  const initial = createBattle([a, boat, mkUnit("e", "enemy", [4, 4])], { seed: 1, morale: 50, playerSupply: 50 }, setup);
  const final = { ...initial, units: initial.units.map((u) => (u.id === "a" ? { ...u, durability: 5 } : u)) };
  const start: Progress = { ...emptyProgress(), roster: { boat: { unitId: "b", level: 1, exp: 0, stats: baseStats(), weapon: { weaponId: "giao-sat", durability: 7 } } } };
  const rep = settleVictory(RULESET.rules, start, setup, initial, final, {
    fixedWeapon: new Set(["boat"]),
    unitIdOf: (id) => id,
    rewards: [{ materials: 2, money: 300 }, { materials: 1, weapons: ["cung-go"] }],
    weaponOf: weapon,
  });
  assert.deepEqual(rep.progress.roster.a!.weapon, { weaponId: "kiem-sat", durability: 5 });
  assert.deepEqual(rep.progress.roster.boat!.weapon, { weaponId: "giao-sat", durability: 7 });
  assert.equal(rep.progress.roster.a!.unitId, "a");
  assert.equal(rep.progress.inventory.materials, 3);
  assert.deepEqual(rep.progress.inventory.convoy, [{ weaponId: "cung-go", durability: weapon("cung-go").durability }]);
  assert.deepEqual(rep.rewards, { money: 300, materials: 3, weapons: ["cung-go"] });
  assert.equal(rep.progress.inventory.money, 300);
});
