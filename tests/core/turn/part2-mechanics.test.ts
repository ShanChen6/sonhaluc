import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextEnemyCommand } from "../../../src/core/ai/ai";
import { forecast } from "../../../src/core/combat/combat";
import { gridFromRows } from "../../../src/core/grid/grid";
import { heirloomStat, inheritHeirloom, emptyProgress, withHeirlooms } from "../../../src/core/progress/campaign";
import { SKILL } from "../../../src/core/skills/skills";
import { alive, applyCommand, combatContext, createBattle, evaluateOutcome, unitById, visibleEnemies, type BattleSetup, type Command } from "../../../src/core/turn/battle";
import { evaluate } from "../../../src/core/objectives/objectives";
import type { ScriptEvent } from "../../../src/core/turn/script";
import { RULESET } from "../../../src/data/rules";
import { baseStats, LEGEND, mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

type Units = Parameters<typeof createBattle>[0];
const battle = (setup: BattleSetup, units: Units, morale = 60) => createBattle(units, { seed: 7, morale, playerSupply: 50 }, setup);
const open = (extra: Partial<BattleSetup> = {}): BattleSetup => ({ ...mkSetup(OPEN_5X5, { type: "turn-reached", value: 9 }), ...extra });
const killer = { stats: { atk: 60, dex: 60 } };
const frail = { behavior: "hold" as const, stats: { hp: 1, spd: 0, lck: 0 } };

describe("cơ chế mới Phần II", () => {
  it("chịu hàng ở 0 HP: sang phe ta với nửa máu, tính là đã hạ, không thành đội hình", () => {
    const setup = open({ victory: { type: "defeat-unit", unitId: "boss" } });
    const s0 = battle(setup, [mkUnit("a", "player", [0, 0], killer), mkUnit("boss", "enemy", [1, 1], { ...frail, isBoss: true, onZeroHp: "surrender", stats: { hp: 20, def: 0, spd: 0, lck: 0 } })]);
    const r = applyCommand(setup, s0, { type: "act", unitId: "a", to: [0, 1], action: { kind: "attack", targetId: "boss" } });
    const b = unitById(r.state, "boss");
    assert.equal(b.faction, "player");
    assert.equal(b.surrendered, true);
    assert.equal(b.transient, true);
    assert.equal(b.hp, 10);
    assert.ok(r.events.some((e) => e.type === "defeated" && e.how === "surrendered"));
    assert.equal(r.state.outcome, "victory");
    assert.equal(r.state.counters["down-by:a:boss"], 1);
  });

  it("bãi lau: chỉ đánh được từ ô kề, AI cũng không bắn từ xa", () => {
    const setup: BattleSetup = { grid: gridFromRows([".....", ".....", "..r..", ".....", "....."], { ...LEGEND, r: "reeds" }), set: RULESET, victory: { type: "turn-reached", value: 9 } };
    let s = battle(setup, [mkUnit("a", "player", [2, 2]), mkUnit("bow", "enemy", [2, 0], { weaponId: "cung-go", behavior: "hold" })]);
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.throws(() => applyCommand(setup, s, { type: "act", unitId: "bow", to: [2, 0], action: { kind: "attack", targetId: "a" } }), /nấp trong lau/);
    const cmd = nextEnemyCommand(setup, s);
    assert.ok(cmd.type === "end-turn" || (cmd.type === "act" && cmd.action.kind !== "attack"));
  });

  it("hỏa công: lửa lan sang thuyền địch xuôi chiều gió, mỗi người bắn một lần", () => {
    const setup = open({ fire: { damage: 8, winds: ["e"] } });
    const boat = (id: string, x: number) => mkUnit(id, "enemy", [x, 2], { moveType: "boat-light", behavior: "hold", stats: { hp: 20 } });
    const s0 = battle(setup, [mkUnit("archer", "player", [0, 0], { weaponId: "cung-go" }), boat("b1", 1), boat("b2", 2), boat("b3", 3), mkUnit("b4", "enemy", [4, 3], { moveType: "boat-light", behavior: "hold" })]);
    const r = applyCommand(setup, s0, { type: "act", unitId: "archer", to: [0, 1], action: { kind: "skill", skill: "fire", targetId: "b1" } });
    assert.deepEqual(r.events.find((e) => e.type === "fire")?.type === "fire" ? (r.events.find((e) => e.type === "fire") as { burned: string[] }).burned : [], ["b1", "b2", "b3"]);
    assert.equal(unitById(r.state, "b2").hp, 12);
    assert.equal(unitById(r.state, "b4").hp, unitById(s0, "b4").hp);
    assert.equal(r.state.counters["fire-max"], 3);
    let t = applyCommand(setup, r.state, { type: "end-turn" }).state;
    t = applyCommand(setup, t, { type: "end-turn" }).state;
    assert.throws(() => applyCommand(setup, t, { type: "act", unitId: "archer", to: [0, 1], action: { kind: "skill", skill: "fire", targetId: "b1" } }), /đã dùng/);
  });

  it("mưa đổi tầm nhìn và lộ vị trí; bão cho thuyền rời bàn cờ", () => {
    const script: ScriptEvent[] = [
      { id: "mua", trigger: { turn: 2 }, effects: [{ type: "set-vision", value: 1 }, { type: "reveal", units: ["far"] }] },
      { id: "bao", trigger: { turn: 3 }, effects: [{ type: "remove", units: ["far"], text: "Bão nổi." }] },
    ];
    const setup = open({ vision: 3, script });
    let s = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("far", "enemy", [4, 4], { behavior: "hold" }), mkUnit("mid", "enemy", [2, 1], { behavior: "hold" })]);
    assert.deepEqual([...visibleEnemies(setup, s)!].sort(), ["mid"]);
    s = applyCommand(setup, applyCommand(setup, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
    assert.deepEqual([...visibleEnemies(setup, s)!].sort(), ["far"]);
    s = applyCommand(setup, applyCommand(setup, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
    assert.equal(unitById(s, "far").gone, "retreated");
    assert.equal(alive(s, "enemy").length, 1);
  });

  it("diễn tập: không mất Độ bền", () => {
    const setup = open({ practice: true });
    const s0 = battle(setup, [mkUnit("a", "player", [0, 0]), mkUnit("e", "enemy", [1, 1], { behavior: "hold", stats: { hp: 60 } })]);
    const r = applyCommand(setup, s0, { type: "act", unitId: "a", to: [0, 1], action: { kind: "attack", targetId: "e" } });
    assert.equal(unitById(r.state, "a").durability, unitById(s0, "a").durability);
    assert.equal(unitById(r.state, "e").durability, unitById(s0, "e").durability);
  });

  it("EXP phụ: EXP của quân đồng hành chuyển cho người nhận đã chọn", () => {
    const units = () => [mkUnit("khach", "player", [0, 0], { ...killer, transient: true, level: 1, exp: 0 }), mkUnit("chu", "player", [4, 4], { level: 1, exp: 0 }), mkUnit("e", "enemy", [1, 1], frail), mkUnit("e2", "enemy", [3, 0], { behavior: "hold" })];
    const cmd: Command = { type: "act", unitId: "khach", to: [0, 1], action: { kind: "attack", targetId: "e" } };
    const withHeir = open({ expHeir: "chu" });
    const r = applyCommand(withHeir, battle(withHeir, units()), cmd);
    assert.ok((unitById(r.state, "chu").exp ?? 0) > 0);
    assert.equal(unitById(r.state, "khach").exp ?? 0, 0);
    assert.ok(r.events.some((e) => e.type === "exp" && e.unitId === "chu" && e.from === "khach"));
    const plain = open();
    const r2 = applyCommand(plain, battle(plain, units()), cmd);
    assert.equal(unitById(r2.state, "chu").exp ?? 0, 0);
  });

  it("diễn tập: người cần bảo vệ rời sân không làm thua trận", () => {
    const units = [mkUnit("a", "player", [0, 0], { isProtected: true, hp: 0 }), mkUnit("b", "player", [2, 2]), mkUnit("e", "enemy", [1, 1], { behavior: "hold" })];
    assert.equal(evaluateOutcome(open({ practice: true }), battle(open({ practice: true }), units)), "ongoing");
    assert.equal(evaluateOutcome(open(), battle(open(), units)), "defeat");
  });

  it("hành quân (march): địch đi về vùng đích, không đánh; tới nơi thì kích hoạt sự kiện theo id", () => {
    const valley: [number, number][] = [[0, 4], [1, 4], [2, 4]];
    const setup = open({ areas: { valley }, script: [{ id: "phuc", trigger: { reached: "valley", unitId: "boss" }, effects: [{ type: "counter", name: "phuc-binh", add: 1 }] }] });
    let s = battle(setup, [mkUnit("a", "player", [4, 0]), mkUnit("boss", "enemy", [1, 1], { behavior: "march", goalArea: valley })]);
    s = applyCommand(setup, s, { type: "end-turn" }).state;
    const cmd = nextEnemyCommand(setup, s);
    assert.ok(cmd.type === "act" && cmd.action.kind === "wait");
    s = applyCommand(setup, s, cmd).state;
    assert.equal(s.counters["phuc-binh"], 1);
  });

  it("kỹ năng Phần II: Con trưởng, Thân vệ, Thập đạo, Vạn thắng vương, Nghĩa phụ", () => {
    const setup = open();
    const dmg = (units: Units, atk: string, to: [number, number], def: string, morale = 60) => {
      const s = battle(setup, units, morale);
      return forecast(combatContext(setup, s), unitById(s, atk), to, unitById(s, def)).attacker.damage;
    };
    const foe = () => mkUnit("e", "enemy", [1, 0], { stats: { hp: 60, atk: 15 } });
    assert.equal(
      dmg([mkUnit("lien", "player", [0, 0], { skills: [SKILL.conTruong] }), mkUnit("dinh-bo-linh", "player", [0, 1]), foe()], "lien", [0, 0], "e"),
      dmg([mkUnit("lien", "player", [0, 0]), mkUnit("dinh-bo-linh", "player", [0, 1]), foe()], "lien", [0, 0], "e") + 2,
    );
    assert.equal(
      dmg([mkUnit("at", "player", [0, 0], { skills: [SKILL.thanVe] }), mkUnit("lord", "player", [0, 1], { archetypes: ["lord"] }), foe()], "e", [1, 0], "at"),
      dmg([mkUnit("at", "player", [0, 0]), mkUnit("lord", "player", [0, 1], { archetypes: ["lord"] }), foe()], "e", [1, 0], "at") - 2,
    );
    // Sĩ khí 60 (dưới mức cao 70): Thập đạo bật.
    const hoan = (skills?: string[]) => dmg([mkUnit("hoan", "player", [0, 0], { skills }), foe()], "hoan", [0, 0], "e", 60);
    assert.equal(hoan([SKILL.thapDao]), hoan() + 2);

    const s0 = battle(setup, [mkUnit("linh", "player", [0, 0], { ...killer, skills: [SKILL.vanThang] }), mkUnit("x", "enemy", [1, 1], frail), mkUnit("y", "enemy", [4, 4], { behavior: "hold" })]);
    const plain = battle(setup, [mkUnit("linh", "player", [0, 0], killer), mkUnit("x", "enemy", [1, 1], frail), mkUnit("y", "enemy", [4, 4], { behavior: "hold" })]);
    const hit = (s: typeof s0) => applyCommand(setup, s, { type: "act", unitId: "linh", to: [0, 1], action: { kind: "attack", targetId: "x" } }).state;
    assert.equal(hit(s0).morale.player, hit(plain).morale.player + RULESET.rules.morale.events.defeatUnit);
    assert.equal(hit(s0).counters[SKILL.vanThang], 1);

    let s = battle(setup, [mkUnit("lam", "player", [0, 0], { skills: [SKILL.nghiaPhu] }), mkUnit("y", "enemy", [4, 4], { behavior: "hold" })], 40);
    s = applyCommand(setup, applyCommand(setup, s, { type: "end-turn" }).state, { type: "end-turn" }).state;
    assert.equal(s.morale.player, 43);
  });

  it("báu vật gia truyền: +1 chỉ số cao nhất của quân sư đời trước, chỉ nhận một lần mỗi phần", () => {
    const pr = { ...emptyProgress(), roster: { "quan-su-p1": { unitId: "quan-su-p1", level: 9, exp: 0, stats: baseStats({ res: 12, lck: 11 }) } } };
    assert.equal(heirloomStat(pr.roster["quan-su-p1"].stats), "res");
    const once = inheritHeirloom(pr, 2, "quan-su-p1");
    assert.deepEqual(once.heirlooms, [{ part: 2, stat: "res", from: "quan-su-p1" }]);
    assert.equal(inheritHeirloom(once, 2, "quan-su-p1"), once);
    assert.equal(withHeirlooms(baseStats(), once.heirlooms).res, baseStats().res + 1);
    assert.equal(inheritHeirloom(emptyProgress(), 2, "quan-su-p1").heirlooms, undefined);
  });

  it("điều kiện defeat-unit tính cả đơn vị đã chịu hàng", () => {
    assert.equal(evaluate({ units: [{ id: "b", faction: "player", hp: 5, pos: [0, 0], surrendered: true }] } as never, { type: "defeat-unit", unitId: "b" }), true);
  });
});
