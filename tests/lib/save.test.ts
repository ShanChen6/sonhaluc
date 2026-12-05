import assert from "node:assert/strict";
import { test } from "node:test";
import { campaignOf, cleanName, newSave, parseSave, recordClear, SAVE_VERSION, withCampaign } from "../../src/lib/save";

test("cleanName gọn khoảng trắng, cắt 16 ký tự, rỗng thì null", () => {
  assert.equal(cleanName("  Lục   Văn  "), "Lục Văn");
  assert.equal(cleanName("   "), null);
  assert.equal([...cleanName("Nguyễn Thị Minh Khai Xuân")!].length, 16);
});

test("parseSave bỏ qua dữ liệu hỏng hoặc sai phiên bản", () => {
  assert.equal(parseSave(null), null);
  assert.equal(parseSave("{oops"), null);
  assert.equal(parseSave(JSON.stringify({ version: 0, playerName: "a", cleared: {} })), null);
  const ok = newSave("An");
  assert.deepEqual(parseSave(JSON.stringify(ok)), ok);
  assert.equal(ok.version, SAVE_VERSION);
});

test("recordClear giữ số lượt ít nhất và hợp các nhiệm vụ đã đạt", () => {
  let s = recordClear(newSave("An"), "p1-ch01", 10, ["primary", "secondary-1"]);
  s = recordClear(s, "p1-ch01", 12, ["mastery-1"]);
  assert.deepEqual(s.cleared["p1-ch01"], { bestTurns: 10, achieved: ["mastery-1", "primary", "secondary-1"] });
});

test("bản lưu v1 (M2) được nâng lên bản mới, giữ tên và chương đã thắng", () => {
  const v1 = { version: 1, playerName: "An", cleared: { "p1-ch01": { bestTurns: 9, achieved: ["main"] } } };
  const s = parseSave(JSON.stringify(v1));
  assert.ok(s);
  assert.equal(s.version, SAVE_VERSION);
  assert.equal(s.playerName, "An");
  assert.deepEqual(s.cleared, v1.cleared);
  assert.deepEqual(s.difficulty, {});
  assert.deepEqual(s.campaigns, {});
  assert.deepEqual(campaignOf(s, 1), { roster: {}, supports: {}, inventory: { convoy: [], materials: 0 } });
});

test("parseSave bỏ độ khó không hợp lệ", () => {
  const s = parseSave(JSON.stringify({ ...newSave("An"), difficulty: { "1": "hard", "2": "rat-kho" } }));
  assert.deepEqual(s?.difficulty, { "1": "hard" });
});

test("bản lưu v2 chép tiến trình chung sang từng phần đã chơi", () => {
  const progress = { roster: { "le-hoan": { level: 5, exp: 0, stats: {} } }, supports: {}, inventory: { convoy: [], materials: 3 } };
  const v2 = { version: 2, playerName: "An", cleared: { "p1-ch01": { bestTurns: 9, achieved: [] }, "p2-ch07": { bestTurns: 9, achieved: [] } }, difficulty: {}, progress };
  const s = parseSave(JSON.stringify(v2));
  assert.ok(s);
  assert.deepEqual(Object.keys(s.campaigns).sort(), ["1", "3"]);
  assert.equal(campaignOf(s, 3).inventory.materials, 3);
  assert.equal(campaignOf(s, 2).inventory.materials, 0);
});

test("tiến trình mỗi phần độc lập", () => {
  const s = withCampaign(newSave("An"), 2, { roster: {}, supports: {}, inventory: { convoy: [], materials: 7 } });
  assert.equal(campaignOf(s, 2).inventory.materials, 7);
  assert.equal(campaignOf(s, 3).inventory.materials, 0);
  assert.deepEqual(parseSave(JSON.stringify(s)), s);
});
