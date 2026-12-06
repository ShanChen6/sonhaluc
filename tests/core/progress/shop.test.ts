import assert from "node:assert/strict";
import { test } from "node:test";
import { applyRoster, emptyProgress, settleVictory, type Progress } from "../../../src/core/progress/campaign";
import { buy, equipFromBag, sell, toBag, toConvoy } from "../../../src/core/progress/shop";
import { applyCommand, createBattle, type BattleState } from "../../../src/core/turn/battle";
import { item, RULESET, shopFor, weapon } from "../../../src/data/rules";
import { baseStats, mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const rich = (money = 1000): Progress => ({
  ...emptyProgress(),
  roster: { u: { unitId: "u", level: 1, exp: 0, stats: baseStats(), weapon: { weaponId: "kiem-sat", durability: 30 } } },
  inventory: { convoy: [], materials: 0, money },
});

test("cửa hàng: mua trừ tiền, đồ vào đúng kho; thiếu tiền thì không đổi", () => {
  let pr = buy(rich(), { id: "giao-sat", kind: "weapon", price: 400 }, { durability: 40 });
  pr = buy(pr, { id: "thuoc-tri-thuong", kind: "item", price: 300 }, { uses: 3 });
  pr = buy(pr, { id: "vat-lieu-ren", kind: "material", price: 250 });
  assert.equal(pr.inventory.money, 50);
  assert.deepEqual(pr.inventory.convoy, [{ weaponId: "giao-sat", durability: 40 }]);
  assert.deepEqual(pr.inventory.goods, [{ itemId: "thuoc-tri-thuong", uses: 3 }]);
  assert.equal(pr.inventory.materials, 1);
  assert.equal(buy(pr, { id: "binh-phu", kind: "promotion", price: 3000 }), pr);
  // Bán lại: nửa giá theo phần còn lại.
  const sold = sell({ ...pr, inventory: { ...pr.inventory, convoy: [{ weaponId: "giao-sat", durability: 20 }] } }, "convoy", 0, 400, 50, 40);
  assert.equal(sold.inventory.money, 150);
  assert.deepEqual(sold.inventory.convoy, []);
});

test("cửa hàng theo thời: hỏa khí từ Phần 7, hỏa hổ chỉ Phần 10, vật phẩm thăng cấp nửa sau phần, không bán Thiên Mệnh Ấn", () => {
  const ids = (part: number, ch: number) => shopFor(part, ch, 10).map((e) => e.id);
  assert.ok(!ids(1, 10).includes("hoa-sung"));
  assert.ok(ids(7, 1).includes("hoa-sung") && !ids(7, 1).includes("hoa-ho"));
  assert.ok(ids(10, 1).includes("hoa-ho"));
  assert.ok(!ids(3, 5).includes("binh-phu") && ids(3, 6).includes("binh-phu"));
  for (let p = 1; p <= 10; p++) assert.ok(!ids(p, 10).includes("thien-menh-an"));
});

test("túi đồ: tối đa bagSize - 1 ô ngoài vũ khí đang cầm; cất về kho; cầm vũ khí trong túi", () => {
  const size = RULESET.rules.progress.bagSize;
  let pr: Progress = { ...rich(), inventory: { convoy: [{ weaponId: "giao-sat", durability: 40 }], materials: 0, goods: Array.from({ length: size }, () => ({ itemId: "thuoc-tri-thuong", uses: 3 })) } };
  pr = toBag(pr, "u", "convoy", 0, size);
  for (let i = 0; i < size; i++) pr = toBag(pr, "u", "goods", 0, size);
  assert.equal(pr.roster.u!.bag!.length, size - 1);
  assert.equal(pr.inventory.goods!.length, 2);
  pr = equipFromBag(pr, "u", 0);
  assert.equal(pr.roster.u!.weapon!.weaponId, "giao-sat");
  assert.deepEqual(pr.roster.u!.bag![0], { weaponId: "kiem-sat", durability: 30 });
  pr = toConvoy(pr, "u", 0);
  assert.deepEqual(pr.inventory.convoy, [{ weaponId: "kiem-sat", durability: 30 }]);
});

test("trong trận: đổi vũ khí không mất lượt; dùng thuốc hồi HP, không hết lượt, hết lần thì bỏ khỏi túi; túi còn lại ghi về đội hình", () => {
  const pr: Progress = { ...rich(), roster: { u: { ...rich().roster.u!, bag: [{ weaponId: "cung-go", durability: 10 }, { itemId: "thuoc-tri-thuong", uses: 1 }] } } };
  const [u] = applyRoster([mkUnit("u", "player", [0, 0])], pr.roster, weapon, new Set(), item);
  assert.equal(u!.bag!.length, 2);
  const setup = mkSetup(OPEN_5X5);
  const start: BattleState = createBattle([{ ...u!, hp: 5 }, mkUnit("e", "enemy", [4, 4])], { seed: 1, morale: 50, playerSupply: 10 });
  let s = applyCommand(setup, start, { type: "swap", unitId: "u", index: 0 }).state;
  let me = s.units.find((x) => x.id === "u")!;
  assert.equal(me.weapon.id, "cung-go");
  assert.equal(me.acted, false);
  const r = applyCommand(setup, s, { type: "free", unitId: "u", to: [0, 0], action: { kind: "item", index: 1 } });
  s = r.state;
  me = s.units.find((x) => x.id === "u")!;
  assert.equal(me.hp, 15);
  assert.equal(me.acted, false, "dùng đồ không hết lượt");
  assert.equal(me.moved, true);
  assert.equal(me.bag!.length, 1);
  assert.ok(r.events.some((e) => e.type === "use-item"));
  const report = settleVictory(RULESET.rules, pr, setup, start, { ...s, outcome: "victory" });
  assert.deepEqual(report.progress.roster.u!.bag, [{ weaponId: "kiem-sat", durability: 30 }]);
  assert.equal(report.progress.roster.u!.weapon!.weaponId, "cung-go");
});

test("dùng đồ: đầy máu không uống thuốc; lương khô cộng Lương thảo; khao quân một lần mỗi trận", () => {
  const setup = mkSetup(OPEN_5X5);
  const bag = [
    { kind: "item" as const, item: item("thuoc-tri-thuong"), uses: 3 },
    { kind: "item" as const, item: item("luong-kho"), uses: 1 },
    { kind: "item" as const, item: item("ruou-khao-quan"), uses: 1 },
    { kind: "item" as const, item: item("ruou-khao-quan"), uses: 1 },
  ];
  const s = createBattle([mkUnit("u", "player", [0, 0], { bag }), mkUnit("v", "player", [1, 0], { bag }), mkUnit("e", "enemy", [4, 4])], { seed: 1, morale: 50, playerSupply: 10 });
  assert.throws(() => applyCommand(setup, s, { type: "free", unitId: "u", to: [0, 0], action: { kind: "item", index: 0 } }), /đầy máu/);
  assert.equal(applyCommand(setup, s, { type: "free", unitId: "u", to: [0, 0], action: { kind: "item", index: 1 } }).state.supply.player, 15);
  const s2 = applyCommand(setup, s, { type: "free", unitId: "u", to: [0, 0], action: { kind: "item", index: 2 } }).state;
  assert.equal(s2.morale.player, 55);
  assert.throws(() => applyCommand(setup, s2, { type: "free", unitId: "v", to: [1, 0], action: { kind: "item", index: 3 } }), /một lần/);
});

test("trao đổi đồ với đồng đội kề bên không hết lượt; đi rồi thì chốt chỗ đứng, vẫn đánh được", () => {
  const setup = mkSetup(OPEN_5X5);
  const potion = { kind: "item" as const, item: item("thuoc-tri-thuong"), uses: 3 };
  let s = createBattle([mkUnit("u", "player", [0, 0], { bag: [potion] }), mkUnit("v", "player", [2, 1]), mkUnit("npc", "player", [0, 2], { transient: true }), mkUnit("e", "enemy", [4, 1])], { seed: 1, morale: 50, playerSupply: 10 });
  assert.throws(() => applyCommand(setup, s, { type: "free", unitId: "u", to: [0, 1], action: { kind: "trade", withId: "npc", give: 0 } }), /chủ chốt/);
  assert.throws(() => applyCommand(setup, s, { type: "free", unitId: "u", to: [0, 0], action: { kind: "trade", withId: "v", give: 0 } }), /kề/);
  s = applyCommand(setup, s, { type: "free", unitId: "u", to: [1, 1], action: { kind: "trade", withId: "v", give: 0 } }).state;
  const u = s.units.find((x) => x.id === "u")!;
  assert.deepEqual(u.pos, [1, 1]);
  assert.equal(u.bag!.length, 0);
  assert.equal(s.units.find((x) => x.id === "v")!.bag!.length, 1);
  assert.equal(u.acted, false);
  assert.throws(() => applyCommand(setup, s, { type: "act", unitId: "u", to: [3, 1], action: { kind: "wait" } }), /không đi tiếp/);
  s = applyCommand(setup, s, { type: "act", unitId: "u", to: [1, 1], action: { kind: "wait" } }).state;
  assert.equal(s.units.find((x) => x.id === "u")!.acted, true);
  s = applyCommand(setup, applyCommand(setup, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
  assert.equal(s.units.find((x) => x.id === "u")!.moved, undefined, "sang lượt mới thì đi lại được");
});
