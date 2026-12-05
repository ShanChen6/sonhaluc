import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextEnemyCommand } from "../../../src/core/ai/ai";
import { forecast } from "../../../src/core/combat/combat";
import {
  applyCommand,
  combatContext,
  createBattle,
  unitById,
  type BattleSetup,
} from "../../../src/core/turn/battle";
import { SKILL } from "../../../src/core/skills/skills";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

type Units = Parameters<typeof createBattle>[0];
const battle = (setup: BattleSetup, units: Units, morale = 60) =>
  createBattle(units, { seed: 5, morale, playerSupply: 50 }, setup);
const open = mkSetup(OPEN_5X5, { type: "turn-reached", value: 9 });
const dmg = (
  setup: BattleSetup,
  units: Units,
  atk: string,
  to: [number, number],
  def: string,
) => {
  const s = battle(setup, units);
  return forecast(
    combatContext(setup, s),
    unitById(s, atk),
    to,
    unitById(s, def),
  ).attacker.damage;
};

describe("kỹ năng riêng Phần I", () => {
  it("Giữ thành cố thủ: trên đồn nhận ít sát thương hơn, ngoài đồng thì không", () => {
    const setup = mkSetup([".F...", ".....", ".....", ".....", "....."], {
      type: "turn-reached",
      value: 9,
    });
    const on = (skills?: string[]) =>
      dmg(
        setup,
        [
          mkUnit("e", "enemy", [0, 0], { stats: { atk: 15 } }),
          mkUnit("k", "player", [1, 0], { skills }),
        ],
        "e",
        [0, 0],
        "k",
      );
    assert.equal(on([SKILL.giuThanh]), on() - 2);
    const plain = (skills?: string[]) =>
      dmg(
        open,
        [
          mkUnit("e", "enemy", [0, 0], { stats: { atk: 15 } }),
          mkUnit("k", "player", [1, 0], { skills }),
        ],
        "e",
        [0, 0],
        "k",
      );
    assert.equal(plain([SKILL.giuThanh]), plain());
  });

  it("Quân Hoan Châu: mở giao tranh từ đồi thì thêm sát thương; bị đánh thì không", () => {
    const setup = mkSetup(["h....", ".....", ".....", ".....", "....."], {
      type: "turn-reached",
      value: 9,
    });
    const units = (skills?: string[]): Units => [
      mkUnit("t", "player", [0, 0], { skills }),
      mkUnit("e", "enemy", [1, 0], { stats: { hp: 60 } }),
    ];
    assert.equal(
      dmg(setup, units([SKILL.hoanChau]), "t", [0, 0], "e"),
      dmg(setup, units(), "t", [0, 0], "e") + 2,
    );
    const s = battle(setup, units([SKILL.hoanChau]));
    const back = forecast(
      combatContext(setup, s),
      unitById(s, "e"),
      [1, 0],
      unitById(s, "t"),
    ).defender.damage;
    const s2 = battle(setup, units());
    assert.equal(
      back,
      forecast(
        combatContext(setup, s2),
        unitById(s2, "e"),
        [1, 0],
        unitById(s2, "t"),
      ).defender.damage,
    );
  });

  it("Quân Hoan Châu: đồng minh đứng kề giảm Lương thảo tiêu hao", () => {
    const units = (skills?: string[]): Units => [
      mkUnit("t", "player", [0, 0], { skills }),
      mkUnit("a", "player", [1, 0]),
      mkUnit("b", "player", [0, 1]),
      mkUnit("e", "enemy", [4, 4], { behavior: "hold" }),
    ];
    const used = (skills?: string[]) => {
      let s = battle(open, units(skills));
      s = applyCommand(open, s, { type: "end-turn" }).state;
      s = applyCommand(open, s, { type: "end-turn" }).state;
      return 50 - s.supply.player!;
    };
    assert.equal(used([SKILL.hoanChau]), used() - 2);
  });

  it("Càn quét mặt nước: thêm sát thương lên thuyền nhẹ", () => {
    const units = (skills?: string[]): Units => [
      mkUnit("w", "player", [0, 0], { skills }),
      mkUnit("b", "enemy", [1, 0], {
        moveType: "boat-light",
        stats: { hp: 60 },
      }),
    ];
    assert.equal(
      dmg(open, units([SKILL.canQuet]), "w", [0, 0], "b"),
      dmg(open, units(), "w", [0, 0], "b") + 2,
    );
  });

  it("Dòng đích trưởng: đồng minh đứng kề nhận ít sát thương hơn", () => {
    const units = (skills?: string[]): Units => [
      mkUnit("e", "enemy", [0, 0], { stats: { atk: 15 } }),
      mkUnit("a", "player", [1, 0]),
      mkUnit("n", "player", [2, 0], { skills }),
    ];
    assert.equal(
      dmg(open, units([SKILL.dongDich]), "e", [0, 0], "a"),
      dmg(open, units(), "e", [0, 0], "a") - 1,
    );
  });

  it("Che chở dòng chính: địch không nhắm được đồng minh đứng kề Phạm Lệnh Công", () => {
    const units: Units = [
      mkUnit("a", "player", [1, 0]),
      mkUnit("p", "player", [2, 0], {
        skills: [SKILL.cheCho],
        stats: { hp: 99 },
      }),
      mkUnit("e", "enemy", [0, 0], { behavior: "charge" }),
    ];
    let s = battle(open, units);
    s = applyCommand(open, s, { type: "end-turn" }).state;
    assert.throws(
      () =>
        applyCommand(open, s, {
          type: "act",
          unitId: "e",
          to: [0, 0],
          action: { kind: "attack", targetId: "a" },
        }),
      /che chở/,
    );
    const cmd = nextEnemyCommand(open, s);
    assert.ok(
      cmd.type === "act" &&
        (cmd.action.kind !== "attack" || cmd.action.targetId === "p"),
    );
  });

  it("Chiêu dụ: địch thường đứng kề sang phe ta, một lần mỗi trận, cần Sĩ khí từ 60", () => {
    const units: Units = [
      mkUnit("v", "player", [0, 0], { skills: [SKILL.quayGiao] }),
      mkUnit("e", "enemy", [1, 0], { behavior: "hold" }),
      mkUnit("f", "enemy", [0, 2], { behavior: "hold" }),
      mkUnit("boss", "enemy", [4, 4], { behavior: "hold", isBoss: true }),
    ];
    const low = battle(open, units, 50);
    assert.throws(
      () =>
        applyCommand(open, low, {
          type: "act",
          unitId: "v",
          to: [0, 0],
          action: { kind: "skill", skill: "recruit", targetId: "e" },
        }),
      /Sĩ khí/,
    );
    const s = applyCommand(open, battle(open, units), {
      type: "act",
      unitId: "v",
      to: [0, 0],
      action: { kind: "skill", skill: "recruit", targetId: "e" },
    }).state;
    const e = unitById(s, "e");
    assert.equal(e.faction, "player");
    assert.equal(e.acted, true);
    assert.equal(e.transient, true);
    let t = applyCommand(open, s, { type: "end-turn" }).state;
    t = applyCommand(open, t, { type: "end-turn" }).state;
    assert.throws(
      () =>
        applyCommand(open, t, {
          type: "act",
          unitId: "v",
          to: [0, 1],
          action: { kind: "skill", skill: "recruit", targetId: "f" },
        }),
      /đã dùng/,
    );
    assert.throws(
      () =>
        applyCommand(
          open,
          battle(open, [
            units[0]!,
            mkUnit("boss", "enemy", [1, 0], { isBoss: true }),
          ]),
          {
            type: "act",
            unitId: "v",
            to: [0, 0],
            action: { kind: "skill", skill: "recruit", targetId: "boss" },
          },
        ),
      /Không chiêu dụ/,
    );
  });

  it("Ghi vào sử sách: người được ghi tên hạ boss thì Sĩ khí tăng thêm", () => {
    const units = (marked: boolean): Units => [
      mkUnit("q", "player", [0, 4], { skills: marked ? [SKILL.ghiSu] : [] }),
      mkUnit("a", "player", [0, 0], { stats: { atk: 60, dex: 60 } }),
      mkUnit("boss", "enemy", [1, 1], {
        isBoss: true,
        behavior: "hold",
        stats: { hp: 1, spd: 0, lck: 0 },
      }),
      mkUnit("x", "enemy", [4, 4], { behavior: "hold" }),
    ];
    const run = (marked: boolean) => {
      let s = battle(open, units(marked));
      s = applyCommand(open, s, {
        type: "act",
        unitId: "q",
        to: [0, 4],
        action: marked
          ? { kind: "skill", skill: "mark", targetId: "a" }
          : { kind: "wait" },
      }).state;
      return applyCommand(open, s, {
        type: "act",
        unitId: "a",
        to: [0, 1],
        action: { kind: "attack", targetId: "boss" },
      }).state;
    };
    const plain = run(false);
    const marked = run(true);
    assert.equal(marked.marked, "a");
    assert.equal(marked.morale.player, plain.morale.player + 10);
    assert.equal(marked.counters[SKILL.ghiSu], 1);
  });
});
