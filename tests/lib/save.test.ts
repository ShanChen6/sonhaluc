import assert from "node:assert/strict";
import { test } from "node:test";
import { campaignOf, cleanName, newSave, parseSave, recordClear, renameChapterV6, SAVE_VERSION, withCampaign } from "../../src/lib/save";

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
  const v2 = { version: 2, playerName: "An", cleared: { "p1-ch01": { bestTurns: 9, achieved: [] }, "p4-ch01": { bestTurns: 9, achieved: [] } }, difficulty: {}, progress };
  const s = parseSave(JSON.stringify(v2));
  assert.ok(s);
  assert.deepEqual(Object.keys(s.campaigns).sort(), ["1", "4"]);
  assert.equal(campaignOf(s, 4).inventory.materials, 3);
  assert.equal(campaignOf(s, 2).inventory.materials, 0);
});

test("bản lưu cũ bỏ tiến độ của phần đã làm lại chương (Phần 2 từ v4, Phần 3 từ v5)", () => {
  const pr = { roster: {}, supports: {}, inventory: { convoy: [], materials: 5 } };
  const rec = { bestTurns: 9, achieved: [] };
  const v3 = { version: 3, playerName: "An", cleared: { "p1-ch01": rec, "p1-ch11": rec, "p2-ch03": rec, "p3-ch01": rec }, difficulty: { "1": "easy", "2": "hard" }, campaigns: { "1": pr, "2": pr, "3": pr } };
  const s = parseSave(JSON.stringify(v3));
  assert.ok(s);
  assert.deepEqual(Object.keys(s.cleared), ["p1-ch01"]);
  assert.deepEqual(Object.keys(s.campaigns), ["1"]);
  assert.deepEqual(s.difficulty, { "1": "easy" });
  const v4 = { ...s, version: 4, cleared: { ...s.cleared, "p2-ch07": rec, "p3-ch02": rec } };
  // v6 chèn chương mới vào Phần 2 ở Ch.1: Ch.7 cũ thành Ch.8.
  assert.deepEqual(Object.keys(parseSave(JSON.stringify(v4))!.cleared).sort(), ["p1-ch01", "p2-ch08"]);
  const v5 = { ...s, cleared: { ...s.cleared, "p3-ch02": rec } };
  assert.deepEqual(Object.keys(parseSave(JSON.stringify(v5))!.cleared).sort(), ["p1-ch01", "p3-ch02"]);
});

test("tiến trình mỗi phần độc lập", () => {
  const s = withCampaign(newSave("An"), 2, { roster: {}, supports: {}, inventory: { convoy: [], materials: 7 } });
  assert.equal(campaignOf(s, 2).inventory.materials, 7);
  assert.equal(campaignOf(s, 3).inventory.materials, 0);
  assert.deepEqual(parseSave(JSON.stringify(s)), s);
});

test("parseSave giữ tiền, đồ dùng trong kho và túi đồ nhân vật", () => {
  const raw = {
    version: 5,
    playerName: "Minh",
    cleared: {},
    difficulty: {},
    campaigns: { "1": { roster: { "ngo-quyen": { unitId: "ngo-quyen", level: 2, exp: 0, stats: {}, bag: [{ itemId: "thuoc-tri-thuong", uses: 2 }] } }, supports: {}, inventory: { convoy: [], materials: 0, money: 700, goods: [{ itemId: "luong-kho", uses: 1 }] } } },
  };
  const s = parseSave(JSON.stringify(raw))!;
  assert.equal(s.campaigns["1"]!.inventory.money, 700);
  assert.deepEqual(s.campaigns["1"]!.inventory.goods, [{ itemId: "luong-kho", uses: 1 }]);
  assert.deepEqual(s.campaigns["1"]!.roster["ngo-quyen"]!.bag, [{ itemId: "thuoc-tri-thuong", uses: 2 }]);
});

test("bản lưu trước v6 đổi id chương theo các chương mới chèn vào", () => {
  const rec = { bestTurns: 9, achieved: [] };
  const v5 = { version: 5, playerName: "An", cleared: { "p1-ch01": rec, "p1-ch02": rec, "p6-ch04": rec, "p6-ch05": rec, "p6-ch07": rec, "p6-ch08": rec, "p10-ch03": rec }, difficulty: {}, campaigns: {} };
  const s = parseSave(JSON.stringify(v5))!;
  assert.deepEqual(Object.keys(s.cleared).sort(), ["p1-ch01", "p1-ch03", "p10-ch03", "p6-ch04", "p6-ch06", "p6-ch08", "p6-ch09"]);
  assert.equal(renameChapterV6("p8-ch01"), "p8-ch01");
  assert.equal(renameChapterV6("p8-ch02"), "p8-ch03");
});
