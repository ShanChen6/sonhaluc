import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyCommand, CommandError, createBattle, replay, unitById } from "../../../src/core/turn/battle";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const battle = (units: Parameters<typeof createBattle>[0], seed = 1, playerSupply = 50) =>
  createBattle(units, { seed, morale: 50, playerSupply });

describe("lệnh act", () => {
  it("đi rồi chờ: đổi vị trí và đánh dấu đã hành động", () => {
    const setup = mkSetup(OPEN_5X5);
    const s0 = battle([mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4])]);
    const { state, events } = applyCommand(setup, s0, { type: "act", unitId: "a", to: [2, 1], action: { kind: "wait" } });
    assert.deepEqual(unitById(state, "a").pos, [2, 1]);
    assert.equal(unitById(state, "a").acted, true);
    assert.equal(events[0]?.type, "move");
    assert.deepEqual(unitById(s0, "a").pos, [0, 0], "không sửa trạng thái cũ");
  });

  it("từ chối lệnh sai luật", () => {
    const setup = mkSetup(OPEN_5X5);
    const s0 = battle([mkUnit("a", "player", [0, 0], { stats: { mov: 2 } }), mkUnit("e", "enemy", [4, 4])]);
    assert.throws(() => applyCommand(setup, s0, { type: "act", unitId: "a", to: [4, 0], action: { kind: "wait" } }), CommandError);
    assert.throws(() => applyCommand(setup, s0, { type: "act", unitId: "e", to: [4, 3], action: { kind: "wait" } }), CommandError);
    assert.throws(
      () => applyCommand(setup, s0, { type: "act", unitId: "a", to: [1, 0], action: { kind: "attack", targetId: "e" } }),
      CommandError,
    );
    const s1 = applyCommand(setup, s0, { type: "act", unitId: "a", to: [0, 0], action: { kind: "wait" } }).state;
    assert.throws(() => applyCommand(setup, s1, { type: "act", unitId: "a", to: [0, 1], action: { kind: "wait" } }), CommandError);
  });

  it("hạ địch: Sĩ khí ta +2, địch −4; hạ chỉ huy là thắng", () => {
    const setup = mkSetup(OPEN_5X5, { type: "defeat-unit", unitId: "boss" });
    const s0 = battle([
      mkUnit("a", "player", [0, 0], { stats: { atk: 60, dex: 60 } }),
      mkUnit("e", "enemy", [2, 0], { stats: { hp: 1, spd: 0, lck: 0 } }),
      mkUnit("boss", "enemy", [4, 4], { isBoss: true, stats: { hp: 1, spd: 0, lck: 0 } }),
      mkUnit("b", "player", [3, 3], { stats: { atk: 60, dex: 60 } }),
    ]);
    const s1 = applyCommand(setup, s0, { type: "act", unitId: "a", to: [1, 0], action: { kind: "attack", targetId: "e" } }).state;
    assert.equal(s1.morale.player, 52);
    assert.equal(s1.morale.enemy, 46);
    assert.equal(s1.outcome, "ongoing");
    const r = applyCommand(setup, s1, { type: "act", unitId: "b", to: [4, 3], action: { kind: "attack", targetId: "boss" } });
    assert.equal(r.state.outcome, "victory");
    assert.equal(r.state.morale.player, 62);
    assert.throws(() => applyCommand(setup, r.state, { type: "end-turn" }), CommandError);
  });

  it("đơn vị được bảo vệ gục là thua", () => {
    const setup = mkSetup(OPEN_5X5);
    const s0 = battle([
      mkUnit("lord", "player", [0, 0], { isProtected: true, hp: 1, stats: { spd: 0, lck: 0 } }),
      mkUnit("x", "player", [4, 0]),
      mkUnit("e", "enemy", [1, 0], { stats: { atk: 60, dex: 60 } }),
    ]);
    const s1 = applyCommand(setup, s0, { type: "end-turn" }).state;
    const s2 = applyCommand(setup, s1, { type: "act", unitId: "e", to: [1, 0], action: { kind: "attack", targetId: "lord" } }).state;
    assert.equal(s2.outcome, "defeat");
  });

  it("bước vào vùng canh gác thì đánh thức địch", () => {
    const setup = mkSetup(OPEN_5X5);
    const s0 = battle([mkUnit("a", "player", [0, 0]), mkUnit("g", "enemy", [4, 4], { behavior: "guard-area", guardArea: [[2, 2]] })]);
    const s1 = applyCommand(setup, s0, { type: "act", unitId: "a", to: [2, 2], action: { kind: "wait" } }).state;
    assert.equal(unitById(s1, "g").triggered, true);
  });
});

describe("vòng lặp lượt", () => {
  it("kết thúc lượt: ta → địch → ta (lượt 2), làm mới hành động, trừ Lương thảo", () => {
    const setup = mkSetup(OPEN_5X5);
    let s = battle([mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4])], 1, 10);
    s = applyCommand(setup, s, { type: "act", unitId: "a", to: [0, 1], action: { kind: "wait" } }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.equal(s.phase, "enemy");
    const r = applyCommand(setup, s, { type: "end-turn" });
    s = r.state;
    assert.equal(s.phase, "player");
    assert.equal(s.turn, 2);
    assert.equal(unitById(s, "a").acted, false);
    assert.equal(s.supply.player, 9);
    assert.equal(s.supplyUsed, 1);
    assert.equal(s.supply.enemy, null, "phe địch không dùng Lương thảo");
  });

  it("hết lương: Sĩ khí −5 và phạt ATK/DEF", () => {
    const setup = mkSetup(OPEN_5X5);
    let s = battle([mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4])], 1, 0);
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.equal(s.morale.player, 45);
    assert.equal(s.supplyPenalty.player, 1);
  });

  it("làng hồi máu đầu lượt", () => {
    const setup = mkSetup(["v...."]);
    let s = battle([mkUnit("a", "player", [0, 0], { hp: 5 }), mkUnit("e", "enemy", [4, 0])]);
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.equal(unitById(s, "a").hp, 6);
  });

  it("vượt giới hạn lượt là thua", () => {
    const setup = mkSetup(OPEN_5X5, { type: "defeat-all" }, 1);
    let s = battle([mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4])]);
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.equal(s.outcome, "defeat");
  });

  it("phát lại cùng chuỗi lệnh cho cùng trạng thái", () => {
    const setup = mkSetup(OPEN_5X5);
    const s0 = battle([mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [2, 0], { stats: { hp: 40 } })], 77);
    let s = applyCommand(setup, s0, { type: "act", unitId: "a", to: [1, 0], action: { kind: "attack", targetId: "e" } }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.deepEqual(replay(setup, s0, s.log), s);
  });
});
