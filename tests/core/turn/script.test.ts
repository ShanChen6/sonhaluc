import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextEnemyCommand } from "../../../src/core/ai/ai";
import { forecast } from "../../../src/core/combat/combat";
import { alive, applyCommand, boardOf, combatContext, createBattle, unitById, visibleEnemies, type BattleSetup } from "../../../src/core/turn/battle";
import type { ScriptEvent } from "../../../src/core/turn/script";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const battle = (setup: BattleSetup, units: Parameters<typeof createBattle>[0]) => createBattle(units, { seed: 3, morale: 60, playerSupply: 50 }, setup);
const withScript = (script: ScriptEvent[], extra: Partial<BattleSetup> = {}): BattleSetup => ({ ...mkSetup(OPEN_5X5, { type: "turn-reached", value: 9 }), script, ...extra });
const endRound = (setup: BattleSetup, s: ReturnType<typeof battle>) => applyCommand(setup, applyCommand(setup, s, { type: "end-turn" }).state, { type: "end-turn" }).state;

describe("kịch bản trong trận", () => {
  it("sự kiện lượt 1 chạy ngay khi tạo trận: cảnh hội thoại và đổi phe", () => {
    const setup = withScript([{ id: "t1", trigger: { turn: 1 }, effects: [{ type: "scene", id: "x-t1" }, { type: "set-faction", units: ["e"], faction: "player" }] }]);
    const s = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4]), mkUnit("f", "enemy", [4, 0])]);
    assert.deepEqual(s.scenes, ["x-t1"]);
    assert.equal(unitById(s, "e").faction, "player");
    assert.equal(unitById(s, "e").acted, false);
  });

  it("đổi địa hình theo lượt: cổng đóng thì không đi qua được", () => {
    const setup = withScript([{ id: "gate", trigger: { turn: 2 }, effects: [{ type: "set-tiles", tiles: [[2, 2]], terrain: "gate-closed" }] }]);
    const s1 = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4])]);
    assert.equal(boardOf(setup, s1).tiles[2 * 5 + 2], "plain");
    const s2 = endRound(setup, s1);
    assert.equal(s2.turn, 2);
    assert.equal(boardOf(setup, s2).tiles[2 * 5 + 2], "gate-closed");
    assert.equal(s2.fired.includes("gate"), true);
  });

  it("sự kiện lặp mỗi lượt trừ Lương thảo", () => {
    const setup = withScript([{ id: "drain", trigger: { turn: 2, every: 1 }, effects: [{ type: "supply", value: -5 }] }]);
    let s = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4], { behavior: "hold" })]);
    s = endRound(setup, s);
    s = endRound(setup, s);
    // Mỗi lượt ta: upkeep 1 (bộ binh) + 5 hao vì vây.
    assert.equal(s.supply.player, 50 - 3 * 1 - 2 * 5 + 1);
  });

  it("về 0 HP thì rút lui (không gục hẳn), sự kiện đưa lại thì quay về đủ máu", () => {
    const setup = withScript([{ id: "back", trigger: { turn: 2, phase: "enemy" }, effects: [{ type: "spawn", units: [mkUnit("boss", "enemy", [4, 4], { onZeroHp: "retreat", behavior: "hold", stats: { hp: 1 } })] }] }]);
    const s0 = battle(setup, [mkUnit("a", "player", [0, 0], { stats: { atk: 60, dex: 60 } }), mkUnit("boss", "enemy", [1, 1], { onZeroHp: "retreat", behavior: "hold", stats: { hp: 1, spd: 0, lck: 0 } })]);
    const r = applyCommand(setup, s0, { type: "act", unitId: "a", to: [0, 1], action: { kind: "attack", targetId: "boss" } });
    assert.ok(r.events.some((e) => e.type === "defeated" && e.how === "retreated"));
    assert.equal(unitById(r.state, "boss").gone, "retreated");
    assert.equal(alive(r.state, "enemy").length, 0);
    let s = applyCommand(setup, r.state, { type: "end-turn" }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    const back = unitById(s, "boss");
    assert.equal(back.gone, undefined);
    assert.equal(back.hp, back.stats.hp);
  });

  it("hành vi flee: tới vùng đích thì rời bản đồ và tăng bộ đếm", () => {
    const exit: [number, number][] = [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]];
    const setup = withScript([], { areas: { exit } });
    let s = battle(setup, [mkUnit("a", "player", [0, 4]), mkUnit("boat", "enemy", [2, 0], { behavior: "flee", goalArea: exit, tag: "tiep-te" })]);
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    const cmd = nextEnemyCommand(setup, s);
    assert.equal(cmd.type, "act");
    s = applyCommand(setup, s, cmd).state;
    assert.equal(unitById(s, "boat").gone, "escaped");
    assert.equal(s.counters["escaped:tiep-te"], 1);
  });

  it("công trình bị động: không phản đòn, không hành động; gục thì tăng down:<tag>", () => {
    const setup = withScript([]);
    const s0 = battle(setup, [
      mkUnit("a", "player", [0, 0], { stats: { atk: 30, dex: 60 } }),
      mkUnit("tower", "enemy", [1, 1], { structure: true, passive: true, tag: "cong", stats: { hp: 10, mov: 0 } }),
      mkUnit("e", "enemy", [4, 4], { behavior: "hold" }),
    ]);
    assert.equal(forecast(combatContext(setup, s0), unitById(s0, "a"), [0, 1], unitById(s0, "tower")).defender.canStrike, false);
    const s1 = applyCommand(setup, s0, { type: "act", unitId: "a", to: [0, 1], action: { kind: "attack", targetId: "tower" } }).state;
    assert.equal(s1.counters["down:cong"], 1);
    const s2 = applyCommand(setup, s1, { type: "end-turn" }).state;
    const cmd = nextEnemyCommand(setup, s2);
    assert.ok(cmd.type === "end-turn" || cmd.unitId !== "tower");
  });

  it("đứng trong vùng đủ lượt (cộng dồn) kích hoạt sự kiện theo bộ đếm", () => {
    const site: [number, number][] = [[0, 0]];
    const setup = withScript([{ id: "build", trigger: { counter: "presence:site", atLeast: 2 }, effects: [{ type: "counter", name: "built", add: 1 }] }], { areas: { site } });
    let s = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [4, 4], { behavior: "hold" })]);
    s = endRound(setup, s);
    assert.equal(s.counters.built, undefined);
    s = endRound(setup, s);
    assert.equal(s.counters.built, 1);
  });

  it("điều kiện của sự kiện: chỉ cộng khi hai đơn vị đứng kề lúc mục tiêu gục", () => {
    const setup = withScript([{ id: "ke", trigger: { defeated: "boss" }, if: { type: "adjacent", a: "a", b: "b" }, effects: [{ type: "counter", name: "ke", add: 1 }] }]);
    const s0 = battle(setup, [mkUnit("a", "player", [0, 0], { stats: { atk: 60, dex: 60 } }), mkUnit("b", "player", [0, 2]), mkUnit("boss", "enemy", [1, 1], { stats: { hp: 1, spd: 0, lck: 0 } })]);
    const s1 = applyCommand(setup, s0, { type: "act", unitId: "a", to: [0, 1], action: { kind: "attack", targetId: "boss" } }).state;
    assert.equal(s1.counters.ke, 1);
  });

  it("trận đêm: chỉ thấy địch trong bán kính quanh quân ta", () => {
    const setup = withScript([], { vision: 2 });
    const s = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("near", "enemy", [1, 1]), mkUnit("far", "enemy", [4, 4])]);
    assert.deepEqual([...visibleEnemies(setup, s)!], ["near"]);
    assert.equal(visibleEnemies(withScript([]), s), null);
  });
});
