import assert from "node:assert/strict";
import { test } from "node:test";
import { nextEnemyCommand } from "../../src/core/ai/ai";
import { posKey } from "../../src/core/grid/grid";
import { reachable } from "../../src/core/grid/pathfinding";
import type { Condition } from "../../src/core/objectives/objectives";
import { applyCommand, type BattleState } from "../../src/core/turn/battle";
import { AVATAR_CLASSES, benchFor, canStandAt, chapterById, CHAPTERS, classIdOf, loadChapter, openSlots, rewardsFor, sceneById } from "../../src/data/chapters";

test("mỗi chương nạp được, quân sư mang tên người chơi", () => {
  for (const c of CHAPTERS) {
    const { initial, setup } = loadChapter(c.id, { playerName: "Lục Văn" });
    const s = initial();
    const avatar = s.units.find((u) => u.isAvatar);
    assert.ok(avatar, `${c.id}: có quân sư`);
    assert.equal(avatar.name, "Lục Văn");
    assert.equal(s.outcome, "ongoing");
    assert.ok(setup.grid.width > 0);
    for (const id of [c.dialogues.pre, c.dialogues.post]) if (id) assert.ok(sceneById(id), `${c.id}: có cảnh ${id}`);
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
  for (const c of CHAPTERS) {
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

test("Ch.6 bắt đầu khi nước lên: bãi cọc là cọc ẩn", () => {
  const { initial, setup } = loadChapter("p1-ch06");
  const s = initial();
  assert.equal(s.tide, "high");
  assert.ok(s.tiles?.includes("stake-hidden"));
  assert.ok(!s.tiles?.includes("stake-revealed"));
  assert.ok(setup.environment);
});

// Người chơi chỉ bấm hết lượt; AI địch phải luôn ra lệnh hợp lệ tới khi trận kết thúc.
for (const c of CHAPTERS) for (const difficulty of ["easy", "normal", "hard"] as const) {
  test(`${c.id} (${difficulty}): AI địch luôn ra lệnh hợp lệ tới hết trận`, () => {
    const { initial, setup } = loadChapter(c.id, { difficulty });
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
  const { initial, setup } = loadChapter("p1-ch01", { progress });
  const nq = initial().units.find((u) => u.id === "ngo-quyen")!;
  assert.equal(nq.level, 4);
  assert.equal(nq.hp, 40);
  assert.deepEqual(nq.stats, stats);
  const link = setup.supports?.find((l) => l.id === "dinh-cong-tru--ngo-quyen");
  assert.equal(link?.rank, "C");
  assert.ok(setup.supports?.some((l) => l.id === "ngo-quyen--quan-su-p1"));
});

test("chọn quân: đổi ô không bắt buộc bằng đơn vị dự bị; ô bắt buộc và ô không đứng được thì giữ nguyên", () => {
  const def = chapterById("p1-ch01");
  const stats = { hp: 21, atk: 7, def: 5, res: 2, dex: 6, spd: 6, lck: 3, mov: 5 };
  const progress = {
    roster: {
      "nghia-binh-9": { unitId: "nghia-binh-ai-chau", level: 5, exp: 0, stats },
      "thuy-tuong-1": { unitId: "thuy-tuong-ven-song", level: 3, exp: 0, stats },
    },
    supports: {},
    inventory: { convoy: [], materials: 0 },
  };
  assert.deepEqual(benchFor(def, progress).map((b) => b.id).sort(), ["nghia-binh-9", "thuy-tuong-1"]);
  const slot = openSlots(def).find((p) => p.id === "dinh-cong-tru")!;
  assert.equal(canStandAt(def, slot, "nghia-binh-ai-chau"), true);
  assert.equal(canStandAt(def, slot, "thuy-tuong-ven-song"), false, "thuyền không lên bờ");
  const s = loadChapter("p1-ch01", { progress, deploy: { "dinh-cong-tru": "nghia-binh-9", "ngo-quyen": "thuy-tuong-1", "nghia-binh-1": "thuy-tuong-1" } }).initial();
  const ids = s.units.filter((u) => u.faction === "player").map((u) => u.id);
  assert.ok(ids.includes("nghia-binh-9") && !ids.includes("dinh-cong-tru"));
  assert.equal(s.units.find((u) => u.id === "nghia-binh-9")!.level, 5);
  assert.ok(ids.includes("ngo-quyen"), "ô bắt buộc không đổi");
  assert.ok(ids.includes("nghia-binh-1") && !ids.includes("thuy-tuong-1"), "thuyền không đặt lên bờ");
});

test("vũ khí đã lưu thay vũ khí mặc định, trừ vũ khí chương cấp sẵn", () => {
  const stats = { hp: 26, atk: 8, def: 6, res: 3, dex: 8, spd: 8, lck: 7, mov: 5 };
  const progress = { roster: { "ngo-quyen": { unitId: "ngo-quyen", level: 2, exp: 0, stats, weapon: { weaponId: "giao-sat", durability: 4 } } }, supports: {}, inventory: { convoy: [], materials: 0 } };
  const nq1 = loadChapter("p1-ch01", { progress }).initial().units.find((u) => u.id === "ngo-quyen")!;
  assert.equal(nq1.weapon.id, "giao-sat");
  assert.equal(nq1.durability, 4);
  const nq6 = loadChapter("p1-ch06", { progress }).initial().units.find((u) => u.id === "ngo-quyen")!;
  assert.equal(nq6.weapon.id, "thuyen-chi-huy");
});

test("rewardsFor: thưởng chương và thưởng của nhiệm vụ đã đạt", () => {
  const def = chapterById("p1-ch01");
  assert.deepEqual(rewardsFor(def, ["main"]), [def.rewards]);
  assert.equal(rewardsFor(def, ["main", "chests"]).length, 2);
});

test("quân sư chọn nghề đầu phần: đổi chỉ số khởi đầu, vũ khí và binh chủng", () => {
  assert.deepEqual(
    AVATAR_CLASSES.map((c) => c.id),
    ["chap-but", "thu-kiem", "tri-giao"],
  );
  const base = loadChapter("p1-ch01").initial().units.find((u) => u.id === "quan-su-p1")!;
  const progress = { roster: {}, supports: {}, inventory: { convoy: [], materials: 0 }, avatarClass: { "1": "thu-kiem" } };
  const kiem = loadChapter("p1-ch01", { progress }).initial().units.find((u) => u.id === "quan-su-p1")!;
  assert.equal(kiem.weapon.id, "kiem-sat");
  assert.equal(kiem.stats.atk, base.stats.atk + 2);
  assert.equal(kiem.stats.res, base.stats.res - 2);
  assert.equal(classIdOf(progress, "quan-su-p1", "quan-su-p1"), "thu-kiem");
  // Phần II chưa chọn thì vẫn là Chấp Bút.
  assert.equal(classIdOf(progress, "quan-su-p2", "quan-su-p2"), "chap-but");
});
