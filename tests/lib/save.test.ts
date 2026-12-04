import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanName, newSave, parseSave, recordClear, SAVE_VERSION } from "../../src/lib/save";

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
