import assert from "node:assert/strict";
import { test } from "node:test";
import { nextEnemyCommand } from "../../src/core/ai/ai";
import { applyCommand, type BattleState } from "../../src/core/turn/battle";
import { CHAPTERS, loadChapter, sceneById } from "../../src/data/chapters";

test("mỗi chương nạp được, quân sư mang tên người chơi", () => {
  for (const c of CHAPTERS) {
    const { initial, setup } = loadChapter(c.id, "Lục Văn");
    const s = initial();
    const avatar = s.units.find((u) => u.isAvatar);
    assert.ok(avatar, `${c.id}: có quân sư`);
    assert.equal(avatar.name, "Lục Văn");
    assert.equal(s.outcome, "ongoing");
    assert.ok(setup.grid.width > 0);
    for (const id of [c.dialogues.pre, c.dialogues.post]) if (id) assert.ok(sceneById(id), `${c.id}: có cảnh ${id}`);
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
for (const c of CHAPTERS) {
  test(`${c.id}: AI địch luôn ra lệnh hợp lệ tới hết trận`, () => {
    const { initial, setup } = loadChapter(c.id);
    let s: BattleState = initial();
    let steps = 0;
    while (s.outcome === "ongoing" && steps < 2000) {
      const cmd = s.phase === "player" ? ({ type: "end-turn" } as const) : nextEnemyCommand(setup, s);
      s = applyCommand(setup, s, cmd).state;
      steps++;
    }
    assert.notEqual(s.outcome, "ongoing");
    assert.notEqual(s.outcome, "victory", "đứng yên thì không thể thắng");
  });
}
