import "../helpers/content";
import { RULESET } from "../../src/data/rules";
import assert from "node:assert/strict";
import { test } from "node:test";
import { nextEnemyCommand } from "../../src/core/ai/ai";
import { posKey } from "../../src/core/grid/grid";
import { reachable } from "../../src/core/grid/pathfinding";
import type { Condition } from "../../src/core/objectives/objectives";
import { applyCommand, type BattleState } from "../../src/core/turn/battle";
import { emptyProgress, settleVictory } from "../../src/core/progress/campaign";
import { benchFor, canStandAt, chapterById, chapterLabel, chaptersOf, chapterUnlocked, loadedChapters, hasLegacy, loadChapter, openSlots, PARTS, partSealed, partUnlocked, rewardsFor, sceneById, sceneIds, sealsBesides } from "../../src/data/chapters";

test("mỗi chương nạp được, có người phải bảo vệ, không còn quân sư", () => {
  for (const c of loadedChapters()) {
    const { initial, setup } = loadChapter(c.id);
    const s = initial();
    assert.ok(s.units.some((u) => u.faction === "player" && u.isProtected), `${c.id}: có người phải bảo vệ`);
    assert.ok(!s.units.some((u) => u.id.startsWith("quan-su-p")), `${c.id}: không còn quân sư`);
    assert.equal(s.outcome, "ongoing");
    assert.ok(setup.grid.width > 0);
    for (const id of [...sceneIds(c.dialogues.pre), ...sceneIds(c.dialogues.post)]) assert.ok(sceneById(id), `${c.id}: có cảnh ${id}`);
  }
});

/** Vùng mà nhiệm vụ chính yêu cầu tới, kèm đơn vị phải tới (nếu có). */
function primaryTargets(c: Condition, out: { area: string; unitId?: string }[] = []): { area: string; unitId?: string }[] {
  if (c.type === "reach-tile") out.push({ area: c.area, unitId: c.unitId });
  if (c.type === "area-reached" || c.type === "units-in-area") out.push({ area: c.area });
  if (c.type === "all" || c.type === "any") for (const x of c.of) primaryTargets(x, out);
  return out;
}

test("vùng của nhiệm vụ chính đi tới được (sau khi áp mọi thay đổi địa hình của kịch bản)", () => {
  for (const c of loadedChapters()) {
    const { initial, setup } = loadChapter(c.id);
    const s = initial();
    const tiles = [...(s.tiles ?? setup.grid.tiles)];
    for (const ev of setup.script ?? []) for (const e of ev.effects) if (e.type === "set-tiles") for (const [x, y] of e.tiles) tiles[y * setup.grid.width + x] = e.terrain;
    const grid = { ...setup.grid, tiles };
    for (const t of primaryTargets(c.objectives.primary.condition)) {
      const area = setup.areas![t.area]!;
      const spawned = (setup.script ?? []).flatMap((ev) => ev.effects.flatMap((e) => (e.type === "spawn" ? e.units : [])));
      const who = [...s.units, ...spawned].filter((u) => u.faction === "player" && !u.structure && (!t.unitId || u.id === t.unitId));
      assert.ok(who.length > 0, `${c.id}: có quân để tới ${t.area}`);
      const reaches = (u: (typeof who)[number]) => {
        const free = { ...u, stats: { ...u.stats, mov: 999 } };
        const r = reachable(grid, setup.set, [free], free);
        return area.some((p) => r.cost.has(posKey(p)));
      };
      assert.ok(who.some(reaches), `${c.id}: ${t.unitId ?? "một đơn vị ta"} tới được vùng ${t.area}`);
    }
  }
});

test("Ch.8 Bạch Đằng bắt đầu khi nước lên: bãi cọc là cọc ẩn", () => {
  const { initial, setup } = loadChapter("p1-ch09");
  const s = initial();
  assert.equal(s.tide, "high");
  assert.ok(s.tiles?.includes("stake-hidden"));
  assert.ok(!s.tiles?.includes("stake-revealed"));
  assert.ok(setup.environment);
});

test("giới hạn lượt đang bật: trận mang turnLimit của chương, nhiệm vụ chính giữ số lượt", () => {
  const { setup, objectives } = loadChapter("p1-ch01");
  assert.equal(setup.turnLimit, chapterById("p1-ch01").turnLimit);
  assert.match(objectives.primary.text, new RegExp(`trong ${setup.turnLimit} lượt`));
});

test("enemyScale của chương cộng dồn với độ khó", () => {
  const def = chapterById("p1-ch01");
  const plain = loadChapter("p1-ch01", { def: { ...def, enemyScale: undefined }, difficulty: "normal" }).initial();
  const scaled = loadChapter("p1-ch01", { def: { ...def, enemyScale: { hpMult: 1, atk: -2 } }, difficulty: "hard" }).initial();
  const a = plain.units.find((u) => u.id === "p1-ch01-boss")!;
  const b = scaled.units.find((u) => u.id === "p1-ch01-boss")!;
  assert.equal(b.stats.atk, a.stats.atk - 1);
});

// Người chơi chỉ bấm hết lượt; AI địch phải luôn ra lệnh hợp lệ tới khi trận kết thúc.
for (const c of loadedChapters()) for (const difficulty of ["easy", "normal", "hard"] as const) {
  test(`${c.id} (${difficulty}): AI địch luôn ra lệnh hợp lệ tới hết trận`, () => {
    const loaded = loadChapter(c.id, { difficulty });
    const setup = { ...loaded.setup, turnLimit: c.turnLimit };
    const initial = loaded.initial;
    assert.equal(setup.difficulty, difficulty);
    let s: BattleState = initial();
    let steps = 0;
    while (s.outcome === "ongoing" && steps < 2000) {
      const cmd = s.phase === "player" ? ({ type: "end-turn" } as const) : nextEnemyCommand(setup, s);
      s = applyCommand(setup, s, cmd).state;
      steps++;
    }
    assert.notEqual(s.outcome, "ongoing");
    // Chương giữ thành (thắng khi cầm cự đủ lượt) thì đứng yên vẫn có thể thắng.
    if (c.objectives.primary.condition.type !== "turn-reached") assert.notEqual(s.outcome, "victory", "đứng yên thì không thể thắng");
  });
}

test("tiến trình đã lưu được áp vào đơn vị và cặp Support khi nạp chương", () => {
  const stats = { hp: 40, atk: 12, def: 9, res: 4, dex: 10, spd: 10, lck: 8, mov: 5 };
  const progress = { roster: { "ngo-quyen": { level: 4, exp: 30, stats } }, supports: { "dinh-cong-tru--ngo-quyen": { points: 12, rank: "C" as const } }, inventory: { convoy: [], materials: 0 } };
  const { initial, setup } = loadChapter("p1-ch03", { progress });
  const nq = initial().units.find((u) => u.id === "ngo-quyen")!;
  assert.equal(nq.level, 4);
  assert.equal(nq.hp, 40);
  assert.deepEqual(nq.stats, stats);
  const link = setup.supports?.find((l) => l.id === "dinh-cong-tru--ngo-quyen");
  assert.equal(link?.rank, "C");
  assert.ok(setup.supports?.some((l) => l.id === "duong-tam-kha--ngo-quyen"));
});

test("chọn quân: chỉ nhân vật chủ chốt ngồi ghế dự bị; đổi ô không bắt buộc, ô bắt buộc giữ nguyên; NPC bỏ qua mục đội hình cũ", () => {
  const def = chapterById("p1-ch08");
  const stats = { hp: 21, atk: 7, def: 5, res: 2, dex: 6, spd: 6, lck: 3, mov: 5 };
  const progress = {
    roster: {
      "duong-nhu-ngoc": { unitId: "duong-nhu-ngoc", level: 5, exp: 0, stats },
      // Mục cũ của quân không tên (bản lưu trước khi có hệ NPC): không lên ghế dự bị, không áp vào trận.
      "nghia-binh-9": { unitId: "nghia-binh-ai-chau", level: 5, exp: 0, stats },
      "no-thu": { unitId: "no-thu-ai-chau", level: 9, exp: 0, stats },
    },
    supports: {},
    inventory: { convoy: [], materials: 0 },
  };
  assert.deepEqual(benchFor(def, progress).map((b) => b.id), ["duong-nhu-ngoc"]);
  const slot = openSlots(def).find((p) => p.id === "dinh-cong-tru")!;
  assert.equal(canStandAt(def, slot, "duong-nhu-ngoc"), true);
  assert.equal(canStandAt(def, slot, "thuy-tuong-ven-song"), false, "thuyền không lên bờ");
  const s = loadChapter("p1-ch08", { progress, deploy: { "dinh-cong-tru": "duong-nhu-ngoc", "ngo-quyen": "duong-nhu-ngoc" } }).initial();
  const ids = s.units.filter((u) => u.faction === "player").map((u) => u.id);
  assert.ok(ids.includes("duong-nhu-ngoc") && !ids.includes("dinh-cong-tru"));
  assert.equal(s.units.find((u) => u.id === "duong-nhu-ngoc")!.level, 5);
  assert.ok(ids.includes("ngo-quyen"), "ô bắt buộc không đổi");
  const noThu = s.units.find((u) => u.id === "no-thu")!;
  assert.equal(noThu.transient, true, "quân không tên là NPC");
  assert.notEqual(noThu.level, 9, "NPC giữ cấp chương cấp sẵn");
  assert.equal(s.units.find((u) => u.id === "ngo-quyen")!.transient, undefined);
});

test("vũ khí đã lưu thay vũ khí mặc định, trừ vũ khí chương cấp sẵn", () => {
  const stats = { hp: 26, atk: 8, def: 6, res: 3, dex: 8, spd: 8, lck: 7, mov: 5 };
  const progress = { roster: { "ngo-quyen": { unitId: "ngo-quyen", level: 2, exp: 0, stats, weapon: { weaponId: "giao-sat", durability: 4 } } }, supports: {}, inventory: { convoy: [], materials: 0 } };
  const nq1 = loadChapter("p1-ch01", { progress }).initial().units.find((u) => u.id === "ngo-quyen")!;
  assert.equal(nq1.weapon.id, "giao-sat");
  assert.equal(nq1.durability, 4);
  const nq6 = loadChapter("p1-ch09", { progress }).initial().units.find((u) => u.id === "ngo-quyen")!;
  assert.equal(nq6.weapon.id, "thuyen-chi-huy");
});

test("rewardsFor: thưởng chương và thưởng của nhiệm vụ đã đạt", () => {
  const def = chapterById("p1-ch01");
  const p = RULESET.rules.progress;
  assert.deepEqual(rewardsFor(def, ["main"]), [{ money: p.moneyChapterClear }, def.rewards]);
  const two = rewardsFor(def, ["main", "ruong"]);
  assert.equal(two.length, 3);
  assert.deepEqual(two[0], { money: p.moneyChapterClear + p.moneyObjective }, "tiền thưởng thêm cho nhiệm vụ phụ");
});

test("Phần 3 Lê Hoàn: 12 chương, nhân vật chính có mặt và phải bảo vệ", () => {
  assert.deepEqual(
    PARTS.map((p) => p.hero),
    ["ngo-quyen", "dinh-bo-linh", "le-hoan", "ly-cong-uan", "ly-thuong-kiet", "tran-hung-dao", "tran-khat-chan", "le-loi", "dao-duy-tu", "nguyen-hue"],
  );
  const p3 = loadedChapters().filter((c) => c.part === 3);
  assert.equal(p3.length, 12);
  for (const c of p3) assert.ok(loadChapter(c.id).initial().units.find((u) => u.id === "le-hoan")?.isProtected, `${c.id}: Lê Hoàn`);
});

test("Phần 4 Lý Công Uẩn: 10 chương; Lý Công Uẩn giữ tới Ch.9, Ch.10 giữ Thái tử Phật Mã", () => {
  const p4 = chaptersOf(4);
  assert.equal(p4.length, 10);
  for (const c of p4.slice(0, 9)) assert.ok(loadChapter(c.id).initial().units.find((u) => u.id === "ly-cong-uan")?.isProtected, `${c.id}: Lý Công Uẩn`);
  const last = loadChapter("p4-ch10").initial().units;
  assert.ok(last.find((u) => u.id === "ly-phat-ma")?.isProtected);
  assert.equal(last.some((u) => u.id === "ly-cong-uan"), false, "Thái Tổ đã băng");
  const sealed3 = Object.fromEntries(chaptersOf(3).map((c) => [c.id, { bestTurns: 1, achieved: [] }]));
  assert.equal(hasLegacy("ly-cong-uan-p4", 4, sealed3), true, "Lý Công Uẩn có mặt ở Phần 3");
});

test("chiến dịch độc lập: mọi phần có chương đều mở, chương đầu mỗi phần mở sẵn", () => {
  for (const p of PARTS) {
    assert.equal(partUnlocked(p.part), true);
    assert.equal(chapterUnlocked(chaptersOf(p.part)[0]!.id, {}), true);
    if (chaptersOf(p.part).length > 1) assert.equal(chapterUnlocked(chaptersOf(p.part)[1]!.id, {}), false);
  }
  assert.equal(partUnlocked(11), false);
});

test("Di sản: Ấn Biên niên của phần khác cộng % EXP, nhân vật đi trọn phần trước được cộng chỉ số một lần", () => {
  const rec = { bestTurns: 1, achieved: [] };
  const cleared = Object.fromEntries(chaptersOf(2).map((c) => [c.id, rec]));
  assert.equal(partSealed(2, cleared), true);
  assert.equal(sealsBesides(3, cleared), 1);
  assert.equal(sealsBesides(2, cleared), 0);
  assert.equal(hasLegacy("le-hoan", 3, cleared), true);
  assert.equal(hasLegacy("le-hoan", 3, {}), false);
  assert.equal(hasLegacy("le-hoan", 2, cleared), false);

  const id = chaptersOf(3)[0]!.id;
  const plain = loadChapter(id);
  const boosted = loadChapter(id, { cleared });
  assert.equal(boosted.setup.expBonus, 10);
  assert.equal(plain.setup.expBonus, undefined);
  const hero = (l: typeof plain) => l.initial().units.find((u) => u.id === "le-hoan")!;
  const sum = (u: ReturnType<typeof hero>) => Object.values(u.stats).reduce((a, b) => a + b, 0);
  assert.equal(sum(hero(boosted)) - sum(hero(plain)), 1);
  assert.ok(boosted.legacy.has("le-hoan"));
  // Đã nhận rồi thì không cộng lần nữa.
  const again = loadChapter(id, { cleared, progress: { roster: { "le-hoan": { level: 1, exp: 0, stats: hero(boosted).stats, legacy: true } }, supports: {}, inventory: { convoy: [], materials: 0 } } });
  assert.equal(again.legacy.has("le-hoan"), false);
  assert.equal(sum(hero(again)), sum(hero(boosted)));
});

test("Phần 5 Lý Thường Kiệt: 11 chương; Lý Thường Kiệt giữ mọi chương trừ Ch.6, Ch.6 giữ Thân Cảnh Phúc", () => {
  const p5 = chaptersOf(5);
  assert.equal(p5.length, 11);
  for (const c of p5) {
    const units = loadChapter(c.id).initial().units;
    const key = c.id === "p5-ch07" ? "than-canh-phuc" : "ly-thuong-kiet";
    assert.ok(units.find((u) => u.id === key)?.isProtected, `${c.id}: ${key}`);
  }
  const ch10 = loadChapter("p5-ch11").initial().units;
  assert.ok(ch10.find((u) => u.id === "su-gia")?.isProtected, "sứ giả cần bảo vệ");
  const ch4 = loadedChapters().find((c) => c.id === "p5-ch05")!;
  assert.ok(ch4.player.some((p) => p.id === "luu-ky") && ch4.player.some((p) => p.id === "hoang-kim-man"), "hai phiên thần còn ở Ch.4");
  assert.equal(chaptersOf(5).slice(5).some((c) => c.player.some((p) => p.id === "luu-ky" || p.id === "hoang-kim-man")), false, "sau Ch.4 hai người đã hàng Tống");
});

test("Phần 6 Trần Hưng Đạo: 15 chương + ngoại truyện; ngoại truyện không tính vào Ấn Biên niên", () => {
  const p6 = chaptersOf(6);
  assert.equal(p6.length, 16);
  assert.deepEqual(
    p6.filter((c) => c.side).map((c) => c.id),
    ["p6-ch16"],
  );
  const lead: Record<string, string> = { "p6-ch05": "nguyen-thuyen", "p6-ch08": "tran-binh-trong", "p6-ch10": "tran-quang-khai", "p6-ch12": "tran-khanh-du", "p6-ch13": "yet-kieu", "p6-ch16": "huyen-tran" };
  for (const c of p6) {
    const key = lead[c.id] ?? "tran-hung-dao";
    const u = loadChapter(c.id).initial().units.find((x) => x.id === key);
    assert.ok(u && u.faction === "player", `${c.id}: ${key}`);
    if (key === "tran-hung-dao" || key === "tran-binh-trong" || key === "huyen-tran" || key === "nguyen-thuyen") assert.ok(u.isProtected, `${c.id}: ${key} cần bảo vệ`);
  }
  const ids = Object.fromEntries(p6.slice(0, 15).map((c) => [c.id, {}]));
  assert.ok(partSealed(6, ids), "thắng Ch.15 là có Ấn Biên niên");
  assert.equal(chapterLabel(p6[15]!), "Ngoại truyện");
  assert.equal(p6.slice(11).some((c) => c.player.some((p) => p.id === "tran-quoc-toan")), false, "Quốc Toản chỉ có mặt tới năm 1285");
});

test("Phần 7 Trần Khát Chân: 11 chương; Nguyên Trừng chỉ Ch.5–7; Nguyên Hãn là khách cần bảo vệ", () => {
  const p7 = chaptersOf(7);
  assert.equal(p7.length, 11);
  for (const c of p7) assert.ok(loadChapter(c.id).initial().units.find((u) => u.id === "tran-khat-chan")?.isProtected, `${c.id}: Trần Khát Chân`);
  assert.deepEqual(
    p7.filter((c) => c.player.some((p) => p.id === "ho-nguyen-trung")).map((c) => c.number),
    [5, 6, 7],
  );
  for (const id of ["p7-ch09", "p7-ch11"]) {
    const han = loadChapter(id).initial().units.find((u) => u.id === "tran-nguyen-han");
    assert.ok(han?.isProtected && han.transient, `${id}: Nguyên Hãn`);
  }
  assert.ok(partSealed(7, Object.fromEntries(p7.map((c) => [c.id, {}]))));
});

test("Phần 8 Lê Lợi & Nguyễn Trãi: 13 chương; Lý Triện, Đinh Lễ không có mặt sau năm 1427", () => {
  const p8 = chaptersOf(8);
  assert.equal(p8.length, 13);
  for (const c of p8) assert.ok(loadChapter(c.id).initial().units.some((u) => u.faction === "player" && u.isProtected), `${c.id}: cần người phải bảo vệ`);
  const has = (id: string) => p8.filter((c) => c.player.some((p) => p.id === id)).map((c) => c.number);
  assert.deepEqual(has("ly-trien"), [6, 7, 8]);
  assert.deepEqual(has("dinh-le"), [4, 6, 7, 8]);
  assert.deepEqual(has("le-loi"), [1, 2, 3, 4, 5, 6, 8, 13], "Lê Lợi không ở Tốt Động, Chi Lăng, Lê Hoa, Xương Giang");
  assert.ok(partSealed(8, Object.fromEntries(p8.map((c) => [c.id, {}]))));
});

test("Phần 9 Đào Duy Từ: 11 chương; Đào Duy Từ mất năm 1634, Hữu Tiến tới sau năm 1631", () => {
  const p9 = chaptersOf(9);
  assert.equal(p9.length, 11);
  for (const c of p9) assert.ok(loadChapter(c.id).initial().units.some((u) => u.faction === "player" && u.isProtected), `${c.id}: cần người phải bảo vệ`);
  const has = (id: string) => p9.filter((c) => c.player.some((p) => p.id === id)).map((c) => c.number);
  assert.deepEqual(has("dao-duy-tu"), [1, 2, 3, 5, 6, 7, 8, 9]);
  assert.deepEqual(has("nguyen-huu-tien"), [7, 8, 9, 10, 11]);
  assert.ok(chaptersOf(9).find((c) => c.number === 3)?.practice, "Ch.3 là diễn tập");
  assert.ok(partSealed(9, Object.fromEntries(p9.map((c) => [c.id, {}]))));
});

test("Phần 10 Quang Trung: 12 chương; Nguyễn Huệ vắng Ch.7, 11; ba tướng chưa có ghi chép không ra trận", () => {
  const p10 = chaptersOf(10);
  assert.equal(p10.length, 12);
  for (const c of p10) assert.ok(loadChapter(c.id).initial().units.some((u) => u.faction === "player" && u.isProtected), `${c.id}: cần người phải bảo vệ`);
  const has = (id: string) => p10.filter((c) => c.player.some((p) => p.id === id)).map((c) => c.number);
  assert.deepEqual(has("nguyen-hue"), [1, 2, 3, 4, 5, 6, 8, 9, 10, 12]);
  assert.deepEqual(has("ngo-thi-nham"), [7, 8]);
  for (const id of ["bui-thi-xuan", "tran-quang-dieu", "vo-van-dung"]) assert.deepEqual(has(id), [], `${id} không ra trận`);
  assert.ok(partSealed(10, Object.fromEntries(p10.map((c) => [c.id, {}]))));
});

test("PART_INDEX (luôn nạp sẵn) khớp đúng chương, thứ tự và ngoại truyện của từng phần", async () => {
  const { PART_INDEX } = await import("../../src/data/partIndex");
  for (const p of PARTS) {
    const expected = chaptersOf(p.part).map((c) => ({ id: c.id, ...(c.side ? { side: true } : {}) }));
    assert.deepEqual(PART_INDEX[p.part], expected, `Phần ${p.part}: sửa src/data/partIndex.ts cho khớp`);
  }
});

test("độ khó đổi chỉ số quân địch (Shan chốt 08/12/2026): Dễ ít máu, sức yếu hơn; Khó ngược lại; phe ta không đổi", () => {
  const units = (difficulty: "easy" | "normal" | "hard") => loadChapter("p1-ch01", { difficulty }).initial().units;
  const [easy, normal, hard] = [units("easy"), units("normal"), units("hard")];
  const foe = normal.find((u) => u.faction === "enemy" && !u.structure && !u.passive)!;
  const of = (list: typeof normal) => list.find((u) => u.id === foe.id)!;
  assert.ok(of(easy).stats.hp < foe.stats.hp && of(hard).stats.hp > foe.stats.hp);
  assert.equal(of(easy).hp, of(easy).stats.hp);
  assert.ok(of(easy).stats.atk < foe.stats.atk && of(hard).stats.atk > foe.stats.atk);
  const me = normal.find((u) => u.faction === "player")!;
  assert.deepEqual(hard.find((u) => u.id === me.id)!.stats, me.stats);
});

test("gục ở trận thắng = bị thương: trận sau vào trận thiếu HP, thắng trận sau không gục thì lành", () => {
  const loaded = loadChapter("p1-ch01");
  const s0 = loaded.initial();
  const hero = s0.units.find((u) => u.faction === "player" && !u.transient && !u.structure)!;
  const fell = { ...s0, outcome: "victory" as const, units: s0.units.map((u) => (u.id === hero.id ? { ...u, hp: 0 } : u)) };
  const rep = settleVictory(RULESET.rules, emptyProgress(), loaded.setup, s0, fell);
  assert.equal(rep.progress.roster[hero.id]?.wounded, true);
  assert.equal(rep.units.find((u) => u.unitId === hero.id)?.wounded, true);
  const next = loadChapter("p1-ch01", { progress: rep.progress }).initial().units.find((u) => u.id === hero.id)!;
  assert.equal(next.hp, Math.round((next.stats.hp * RULESET.rules.wounded!.hpPercent) / 100));
  const again = loadChapter("p1-ch01", { progress: rep.progress });
  const a0 = again.initial();
  const healed = settleVictory(RULESET.rules, rep.progress, again.setup, a0, { ...a0, outcome: "victory" });
  assert.equal(healed.progress.roster[hero.id]?.wounded, undefined);
});
