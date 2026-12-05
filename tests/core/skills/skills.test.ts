import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextEnemyCommand } from "../../../src/core/ai/ai";
import { forecast } from "../../../src/core/combat/combat";
import {
  applyCommand,
  combatContext,
  createBattle,
  unitById,
  visibleEnemies,
  type BattleSetup,
} from "../../../src/core/turn/battle";
import { SKILL, SKILL_NUM, supplyRelief } from "../../../src/core/skills/skills";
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

  it("Đối thoại: chỉ cặp chương khai báo, phải đứng kề; mục tiêu và quân cùng thẻ theo về phe ta", () => {
    const setup: BattleSetup = { ...open, talks: [{ by: "nq", target: "chief", tag: "ban", scene: "p1-ch04-tu-truong" }] };
    const units: Units = [
      mkUnit("nq", "player", [0, 0]),
      mkUnit("other", "player", [4, 0]),
      mkUnit("chief", "enemy", [1, 0], { behavior: "hold", tag: "ban" }),
      mkUnit("guard", "enemy", [3, 3], { behavior: "hold", tag: "ban" }),
      mkUnit("foe", "enemy", [4, 4], { behavior: "hold" }),
    ];
    const s0 = battle(setup, units);
    assert.throws(() => applyCommand(setup, s0, { type: "act", unitId: "other", to: [4, 0], action: { kind: "skill", skill: "talk", targetId: "chief" } }), /không có gì để nói/);
    assert.throws(() => applyCommand(setup, s0, { type: "act", unitId: "nq", to: [0, 1], action: { kind: "skill", skill: "talk", targetId: "chief" } }), /đứng kề/);
    const r = applyCommand(setup, s0, { type: "act", unitId: "nq", to: [0, 0], action: { kind: "skill", skill: "talk", targetId: "chief" } });
    assert.ok(r.events.some((e) => e.type === "scene" && e.id === "p1-ch04-tu-truong"));
    assert.equal(unitById(r.state, "chief").faction, "player");
    assert.equal(unitById(r.state, "guard").faction, "player");
    assert.equal(unitById(r.state, "foe").faction, "enemy");
    assert.equal(unitById(r.state, "chief").transient, true);
    assert.equal(r.state.counters["talk:chief"], 1);
  });

  it("Đối thoại với `join`: người được chiêu hàng vào đội hình lâu dài", () => {
    const setup: BattleSetup = { ...open, talks: [{ by: "nq", target: "to", join: true }] };
    const s0 = battle(setup, [mkUnit("nq", "player", [0, 0]), mkUnit("to", "enemy", [1, 0], { behavior: "hold" }), mkUnit("foe", "enemy", [4, 4], { behavior: "hold" })]);
    const r = applyCommand(setup, s0, { type: "act", unitId: "nq", to: [0, 0], action: { kind: "skill", skill: "talk", targetId: "to" } });
    assert.equal(unitById(r.state, "to").transient, false);
  });

  it("An Dân: hồi HP đồng minh bị thương đứng kề, không quá HP tối đa", () => {
    const units: Units = [
      mkUnit("ngoc", "player", [0, 0], { skills: [SKILL.anDan] }),
      mkUnit("hurt", "player", [1, 0], { hp: 5 }),
      mkUnit("full", "player", [0, 1]),
      mkUnit("foe", "enemy", [4, 4], { behavior: "hold" }),
    ];
    const s0 = battle(open, units);
    assert.throws(() => applyCommand(open, s0, { type: "act", unitId: "ngoc", to: [0, 0], action: { kind: "skill", skill: "heal", targetId: "full" } }), /không bị thương/);
    assert.throws(() => applyCommand(open, s0, { type: "act", unitId: "hurt", to: [1, 0], action: { kind: "skill", skill: "heal", targetId: "ngoc" } }), /không có kỹ năng/);
    const r = applyCommand(open, s0, { type: "act", unitId: "ngoc", to: [0, 0], action: { kind: "skill", skill: "heal", targetId: "hurt" } });
    assert.equal(unitById(r.state, "hurt").hp, 13);
    const max = unitById(r.state, "hurt").stats.hp;
    const s1 = { ...s0, units: s0.units.map((u) => (u.id === "hurt" ? { ...u, hp: max - 2 } : u)) };
    assert.equal(unitById(applyCommand(open, s1, { type: "act", unitId: "ngoc", to: [0, 0], action: { kind: "skill", skill: "heal", targetId: "hurt" } }).state, "hurt").hp, max);
  });
});

describe("kỹ năng riêng Phần 4", () => {
  it("Thần Lực Băng Sơn: đánh địch Phòng thủ cao hơn thì thêm sát thương", () => {
    const hit = (def: number, skills?: string[]) =>
      dmg(open, [mkUnit("h", "player", [0, 0], { skills, stats: { atk: 16, def: 4 } }), mkUnit("e", "enemy", [1, 0], { stats: { def } })], "h", [0, 0], "e");
    assert.equal(hit(6, [SKILL.banSon]), hit(6) + SKILL_NUM.banSonDamage);
    assert.equal(hit(3, [SKILL.banSon]), hit(3), "địch giáp mỏng hơn thì không cộng");
  });

  it("Khai Thiên: mở giao tranh với tướng địch thì thêm sát thương", () => {
    const hit = (isBoss: boolean, skills?: string[]) =>
      dmg(open, [mkUnit("m", "player", [0, 0], { skills, stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0], { isBoss })], "m", [0, 0], "e");
    assert.equal(hit(true, [SKILL.khaiThien]), hit(true) + SKILL_NUM.khaiThienDamage);
    assert.equal(hit(false, [SKILL.khaiThien]), hit(false));
  });

  it("Thiên Đô Chiếu: mỗi đồng minh trong 2 ô bớt 1 Lương thảo", () => {
    const units = [
      mkUnit("u", "player", [0, 0], { skills: [SKILL.thienDo] }),
      mkUnit("a", "player", [1, 1]),
      mkUnit("b", "player", [0, 2]),
      mkUnit("c", "player", [3, 3]),
    ];
    assert.equal(supplyRelief(units, "player"), 2);
  });

  it("Sấm Ký: trận sương mù thấy địch xa hơn tầm nhìn chung", () => {
    const setup = { ...open, vision: 2 };
    const seen = (skills?: string[]) => visibleEnemies(setup, battle(setup, [mkUnit("v", "player", [0, 0], { skills }), mkUnit("e", "enemy", [4, 0])]))!.has("e");
    assert.equal(seen(), false);
    assert.equal(seen([SKILL.samKy]), true);
  });
});

describe("kỹ năng riêng Phần 5", () => {
  it("Tiên Phát Chế Nhân: ba lượt đầu cả đội +1 Di chuyển, lượt 4 thì hết", () => {
    const setup = mkSetup(["........", "........", "........"], { type: "turn-reached", value: 9 });
    let s = battle(setup, [
      mkUnit("k", "player", [0, 0], { skills: [SKILL.tienPhat], stats: { mov: 3 } }),
      mkUnit("a", "player", [0, 2], { stats: { mov: 3 } }),
      mkUnit("e", "enemy", [7, 2], { behavior: "hold" }),
    ]);
    assert.equal(unitById(s, "a").movBonus, SKILL_NUM.tienPhatMove);
    s = applyCommand(setup, s, { type: "act", unitId: "a", to: [4, 2], action: { kind: "wait" } }).state;
    while (s.turn < 4) s = applyCommand(setup, s, { type: "end-turn" }).state;
    assert.equal(s.turn, 4);
    assert.equal(unitById(s, "a").movBonus, undefined);
  });

  it("Sơn Cước Mãnh Tướng: trên đồi đánh mạnh hơn và chịu đòn ít hơn", () => {
    const setup = mkSetup(["h....", ".....", ".....", ".....", "....."], { type: "turn-reached", value: 9 });
    const out = (skills?: string[]) => dmg(setup, [mkUnit("t", "player", [0, 0], { skills, stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0])], "t", [0, 0], "e");
    assert.equal(out([SKILL.sonCuoc]), out() + SKILL_NUM.sonCuocDamage);
    const taken = (skills?: string[]) => dmg(setup, [mkUnit("e", "enemy", [1, 0], { stats: { atk: 15 } }), mkUnit("t", "player", [0, 0], { skills })], "e", [1, 0], "t");
    assert.equal(taken([SKILL.sonCuoc]), taken() - SKILL_NUM.sonCuocReduce);
    assert.equal(dmg(open, [mkUnit("t", "player", [0, 0], { skills: [SKILL.sonCuoc], stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0])], "t", [0, 0], "e"), dmg(open, [mkUnit("t", "player", [0, 0], { stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0])], "t", [0, 0], "e"), "đất bằng thì không cộng");
  });

  it("Bóng Ma Rừng Động Giáp: bắn từ rừng thì địch không phản đòn", () => {
    const setup = mkSetup(["f.....", "......"], { type: "turn-reached", value: 9 });
    const counter = (skills: string[] | undefined, from: [number, number]) => {
      const s = battle(setup, [mkUnit("p", "player", from, { skills, weaponId: "kiem-sat" }), mkUnit("e", "enemy", [from[0] + 1, from[1]])]);
      return forecast(combatContext(setup, s), unitById(s, "p"), from, unitById(s, "e")).defender.canStrike;
    };
    assert.equal(counter([SKILL.bongMa], [0, 0]), false);
    assert.equal(counter(undefined, [0, 0]), true);
    assert.equal(counter([SKILL.bongMa], [0, 1]), true, "ngoài rừng thì vẫn bị phản đòn");
  });

  it("Bá Chủ Sông Nước: đánh thuyền còn nổi thì đẩy lùi 1 ô", () => {
    const setup = mkSetup(["RRRRR", "RRRRR"], { type: "turn-reached", value: 9 });
    const s0 = battle(setup, [
      mkUnit("k", "player", [0, 0], { skills: [SKILL.baChu], moveType: "boat-light", weaponId: "thuyen-nhe", stats: { atk: 8 } }),
      mkUnit("b", "enemy", [2, 0], { moveType: "boat-light", weaponId: "thuyen-nhe", stats: { hp: 60, def: 2 }, behavior: "hold" }),
    ]);
    const s = applyCommand(setup, s0, { type: "act", unitId: "k", to: [1, 0], action: { kind: "attack", targetId: "b" } }).state;
    assert.ok(unitById(s, "b").hp > 0);
    assert.deepEqual(unitById(s, "b").pos, [3, 0]);
    assert.equal(s.counters[SKILL.baChu], 1);
  });

  it("Phiên Thần Biên Giới: Hoàng Kim Mãn đứng kề Lưu Kỷ thì chịu đòn ít hơn", () => {
    const taken = (partner: boolean) =>
      dmg(
        open,
        [
          mkUnit("e", "enemy", [0, 0], { stats: { atk: 15 } }),
          mkUnit("hoang-kim-man", "player", [1, 0], { skills: [SKILL.phienThan] }),
          mkUnit(partner ? "luu-ky" : "linh", "player", [2, 0], { skills: [SKILL.phienThan] }),
        ],
        "e",
        [0, 0],
        "hoang-kim-man",
      );
    assert.equal(taken(true), taken(false) - SKILL_NUM.phienThanReduce);
  });
});

describe("kỹ năng riêng Phần 6", () => {
  const atkOn = (units: ReturnType<typeof mkUnit>[], from: [number, number] = [0, 0]) => dmg(open, units, "p", from, "e");

  it("Hịch Tướng Sĩ: quân ta trong 2 ô quanh Trần Hưng Đạo gây thêm sát thương", () => {
    const base = atkOn([mkUnit("p", "player", [0, 0], { stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0])]);
    const near = atkOn([mkUnit("p", "player", [0, 0], { stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0]), mkUnit("h", "player", [0, 2], { skills: [SKILL.hichTuong] })]);
    const far = atkOn([mkUnit("p", "player", [0, 0], { stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0]), mkUnit("h", "player", [4, 2], { skills: [SKILL.hichTuong] })]);
    assert.equal(near, base + SKILL_NUM.hichTuongDamage);
    assert.equal(far, base);
  });

  it("Đục thuyền và Phá Cường Địch cộng sát thương đúng mục tiêu", () => {
    const setup = mkSetup(["RRRRR", "RRRRR"], { type: "turn-reached", value: 9 });
    const vsBoat = (skills?: string[]) =>
      dmg(setup, [mkUnit("p", "player", [0, 0], { skills, moveType: "boat-light", weaponId: "thuyen-nhe", stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0], { moveType: "boat-heavy", weaponId: "thuyen-nhe" })], "p", [0, 0], "e");
    assert.equal(vsBoat([SKILL.ducThuyen]), vsBoat() + SKILL_NUM.ducThuyenDamage);
    const vsLevel = (lv: number) => atkOn([mkUnit("p", "player", [0, 0], { skills: [SKILL.phaCuong], level: 5, stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0], { level: lv })]);
    assert.equal(vsLevel(9), vsLevel(5) + SKILL_NUM.phaCuongDamage);
  });

  it("Song Kiếm Đông A: Trần Quang Khải đứng kề Trần Hưng Đạo thì đánh mạnh hơn", () => {
    const out = (partner: string) => atkOn([mkUnit("p", "player", [0, 0], { skills: [SKILL.songKiem], stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0]), mkUnit(partner, "player", [0, 1])]);
    assert.equal(out("tran-hung-dao"), out("linh") + SKILL_NUM.songKiemDamage);
  });

  it("Chiêu Văn: quân về hàng đứng kề Trần Nhật Duật đánh mạnh hơn", () => {
    const out = (transient: boolean) => atkOn([mkUnit("p", "player", [0, 0], { transient, stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0]), mkUnit("d", "player", [0, 1], { skills: [SKILL.chieuVan] })]);
    assert.equal(out(true), out(false) + SKILL_NUM.chieuVanDamage);
  });

  it("Hoành Sóc: địch đứng ngay sau mục tiêu cũng mất HP", () => {
    const setup = mkSetup(["......", "......"], { type: "turn-reached", value: 9 });
    const s0 = battle(setup, [
      mkUnit("p", "player", [0, 0], { skills: [SKILL.hoanhSoc], stats: { atk: 8 } }),
      mkUnit("e", "enemy", [2, 0], { stats: { hp: 60 }, behavior: "hold" }),
      mkUnit("b", "enemy", [3, 0], { stats: { hp: 30 }, behavior: "hold" }),
    ]);
    const s = applyCommand(setup, s0, { type: "act", unitId: "p", to: [1, 0], action: { kind: "attack", targetId: "e" } }).state;
    assert.equal(unitById(s, "b").hp, 30 - SKILL_NUM.hoanhSocDamage);
    assert.equal(s.counters[SKILL.hoanhSoc], 1);
  });

  it("Tượng Binh Xung Kích: húc kỵ binh lùi 1 ô; Phục Kích Đường Biển: từ lau sậy địch không phản đòn", () => {
    const setup = mkSetup(["r.....", "......"], { type: "turn-reached", value: 9 });
    const s0 = battle(setup, [
      mkUnit("p", "player", [1, 1], { skills: [SKILL.tuongBinh], stats: { atk: 8 } }),
      mkUnit("e", "enemy", [3, 1], { moveType: "cavalry", stats: { hp: 60, def: 2 }, behavior: "hold" }),
    ]);
    const s = applyCommand(setup, s0, { type: "act", unitId: "p", to: [2, 1], action: { kind: "attack", targetId: "e" } }).state;
    assert.deepEqual(unitById(s, "e").pos, [4, 1]);
    const counter = (skills: string[] | undefined, from: [number, number]) => {
      const st = battle(setup, [mkUnit("p", "player", from, { skills }), mkUnit("e", "enemy", [from[0] + 1, from[1]])]);
      return forecast(combatContext(setup, st), unitById(st, "p"), from, unitById(st, "e")).defender.canStrike;
    };
    assert.equal(counter([SKILL.phucKich], [0, 0]), false);
    assert.equal(counter([SKILL.phucKich], [0, 1]), true);
  });
});

describe("kỹ năng riêng Phần 7", () => {
  it("Hỏa Lôi Xung Thiên: địch sát bốn phía mục tiêu mất HP, còn ít nhất 1", () => {
    const setup = mkSetup(["......", "......", "......"], { type: "turn-reached", value: 9 });
    const s0 = battle(setup, [
      mkUnit("p", "player", [0, 1], { skills: [SKILL.hoaLoi], stats: { atk: 8 } }),
      mkUnit("e", "enemy", [2, 1], { stats: { hp: 60 }, behavior: "hold" }),
      mkUnit("a", "enemy", [2, 0], { stats: { hp: 30 }, behavior: "hold" }),
      mkUnit("b", "enemy", [3, 1], { stats: { hp: 30 }, hp: 1, behavior: "hold" }),
      mkUnit("c", "enemy", [3, 2], { stats: { hp: 30 }, behavior: "hold" }),
    ]);
    const s = applyCommand(setup, s0, { type: "act", unitId: "p", to: [1, 1], action: { kind: "attack", targetId: "e" } }).state;
    assert.equal(unitById(s, "a").hp, 30 - SKILL_NUM.hoaLoiDamage);
    assert.equal(unitById(s, "b").hp, 1);
    assert.equal(unitById(s, "c").hp, 30, "chéo góc thì không trúng");
    assert.equal(s.counters[SKILL.hoaLoi], 1);
  });

  it("Khí Tiết Đốn Sơn: còn nửa HP trở xuống thì đánh mạnh hơn và chịu ít hơn", () => {
    const atk = (hp: number) => dmg(open, [mkUnit("p", "player", [0, 0], { skills: [SKILL.khiTiet], hp, stats: { hp: 30, atk: 14 } }), mkUnit("e", "enemy", [1, 0])], "p", [0, 0], "e");
    assert.equal(atk(15), atk(16) + SKILL_NUM.khiTietBonus);
    const taken = (hp: number) => dmg(open, [mkUnit("e", "enemy", [1, 0], { stats: { atk: 14 } }), mkUnit("p", "player", [0, 0], { skills: [SKILL.khiTiet], hp, stats: { hp: 30 } })], "e", [1, 0], "p");
    assert.equal(taken(15), taken(30) - SKILL_NUM.khiTietBonus);
  });

  it("Song Vệ: Trần Khát Chân nhận ít sát thương hơn khi Ngưu Tất hoặc Tổ Thu đứng kề", () => {
    const taken = (guard: string[] | undefined, id = "tran-khat-chan") =>
      dmg(open, [mkUnit("e", "enemy", [1, 0], { stats: { atk: 14 } }), mkUnit(id, "player", [0, 0]), mkUnit("g", "player", [0, 1], { skills: guard })], "e", [1, 0], id);
    assert.equal(taken([SKILL.songVe]), taken(undefined) - SKILL_NUM.songVeReduce);
    assert.equal(taken([SKILL.songVe], "linh"), taken(undefined, "linh"));
  });

  it("Thần Cơ Pháo: đánh công trình, thuyền lớn gây thêm sát thương", () => {
    const vs = (skills: string[] | undefined, structure: boolean) =>
      dmg(open, [mkUnit("p", "player", [0, 0], { skills, stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0], { structure, passive: structure })], "p", [0, 0], "e");
    assert.equal(vs([SKILL.thanCo], true), vs(undefined, true) + SKILL_NUM.thanCoDamage);
    assert.equal(vs([SKILL.thanCo], false), vs(undefined, false));
  });
});

describe("kỹ năng riêng Phần 8", () => {
  it("Thuận Thiên Kiếm Khí: cộng nửa Phòng thủ của địch vào sát thương", () => {
    const vs = (skills: string[] | undefined, def: number) =>
      dmg(open, [mkUnit("p", "player", [0, 0], { skills, stats: { atk: 16 } }), mkUnit("e", "enemy", [1, 0], { stats: { def } })], "p", [0, 0], "e");
    assert.equal(vs([SKILL.thuanThien], 7), vs(undefined, 7) + 3);
    assert.equal(vs([SKILL.thuanThien], 1), vs(undefined, 1));
  });

  it("Đột Kích Thần Tốc: mở giao tranh từ rừng thì gây thêm sát thương", () => {
    const setup = mkSetup(["f.....", "......"], { type: "turn-reached", value: 9 });
    const out = (skills: string[] | undefined, from: [number, number]) =>
      dmg(setup, [mkUnit("p", "player", from, { skills, stats: { atk: 14 } }), mkUnit("e", "enemy", [from[0] + 1, from[1]])], "p", from, "e");
    assert.equal(out([SKILL.dotKich], [0, 0]), out(undefined, [0, 0]) + SKILL_NUM.dotKichDamage);
    assert.equal(out([SKILL.dotKich], [0, 1]), out(undefined, [0, 1]), "ngoài rừng thì không cộng");
  });

  it("Song Tiên Phong: Đinh Lễ đứng kề Lý Triện thì gây thêm sát thương", () => {
    const out = (partner: string | undefined) =>
      dmg(open, [mkUnit("dinh-le", "player", [0, 0], { skills: [SKILL.songTien], stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0]), ...(partner ? [mkUnit(partner, "player", [0, 1])] : [])], "dinh-le", [0, 0], "e");
    assert.equal(out("ly-trien"), out(undefined) + SKILL_NUM.songTienDamage);
    assert.equal(out("linh"), out(undefined));
  });

  it("Bắn Chặn Sơn Cước: địch đứng trên đồi, núi chịu thêm sát thương", () => {
    const setup = mkSetup([".h....", "......"], { type: "turn-reached", value: 9 });
    const vs = (skills: string[] | undefined, at: [number, number]) =>
      dmg(setup, [mkUnit("p", "player", [0, at[1]], { skills, stats: { atk: 14 } }), mkUnit("e", "enemy", at)], "p", [0, at[1]], "e");
    assert.equal(vs([SKILL.banChan], [1, 0]), vs(undefined, [1, 0]) + SKILL_NUM.banChanDamage);
    assert.equal(vs([SKILL.banChan], [1, 1]), vs(undefined, [1, 1]));
  });
});

describe("kỹ năng riêng Phần 9", () => {
  it("Hổ Trướng Khu Cơ: hỏa khí đứng trong 2 ô quanh Đào Duy Từ gây thêm sát thương", () => {
    const shot = (lordAt: [number, number] | undefined, weaponId = "hoa-sung") =>
      dmg(open, [mkUnit("p", "player", [0, 0], { weaponId, stats: { atk: 14 } }), mkUnit("e", "enemy", [1, 0]), ...(lordAt ? [mkUnit("d", "player", lordAt, { skills: [SKILL.hoTruong] })] : [])], "p", [0, 0], "e");
    assert.equal(shot([0, 2]), shot(undefined) + SKILL_NUM.hoTruongDamage);
    assert.equal(shot([0, 4]), shot(undefined), "xa quá 2 ô thì không cộng");
    assert.equal(shot([0, 2], "kiem-sat"), shot(undefined, "kiem-sat"), "binh khí thường thì không cộng");
  });

  it("Xung Phong Vượt Lũy: đánh địch đứng trong đồn gây thêm sát thương", () => {
    const setup = mkSetup([".F....", "......"], { type: "turn-reached", value: 9 });
    const vs = (skills: string[] | undefined, at: [number, number]) =>
      dmg(setup, [mkUnit("p", "player", [0, at[1]], { skills, stats: { atk: 14 } }), mkUnit("e", "enemy", at)], "p", [0, at[1]], "e");
    assert.equal(vs([SKILL.xungPhong], [1, 0]), vs(undefined, [1, 0]) + SKILL_NUM.xungPhongDamage);
    assert.equal(vs([SKILL.xungPhong], [1, 1]), vs(undefined, [1, 1]));
  });
});

describe("kỹ năng riêng Phần 10", () => {
  it("Hành Quân Thần Tốc: bản thân +2 Di chuyển, đồng minh đứng kề +1, đứng xa thì không", () => {
    const setup = mkSetup(["........", "........", "........"], { type: "turn-reached", value: 9 });
    const s = battle(setup, [
      mkUnit("h", "player", [0, 0], { skills: [SKILL.thanToc] }),
      mkUnit("a", "player", [1, 0]),
      mkUnit("b", "player", [5, 2]),
      mkUnit("e", "enemy", [7, 2], { behavior: "hold" }),
    ]);
    assert.equal(unitById(s, "h").movBonus, SKILL_NUM.thanTocSelf);
    assert.equal(unitById(s, "a").movBonus, SKILL_NUM.thanTocAlly);
    assert.equal(unitById(s, "b").movBonus, undefined);
  });
});
