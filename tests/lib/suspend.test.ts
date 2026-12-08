import "../helpers/content";
import assert from "node:assert/strict";
import { test } from "node:test";
import { nextEnemyCommand } from "../../src/core/ai/ai";
import { applyCommand, replay } from "../../src/core/turn/battle";
import { loadChapter } from "../../src/data/chapters";
import { fingerprintOf, parseSuspended } from "../../src/lib/suspend";

test("parseSuspended bỏ dữ liệu hỏng, sai phiên bản hoặc thiếu trường", () => {
  assert.equal(parseSuspended(null), null);
  assert.equal(parseSuspended("{oops"), null);
  assert.equal(parseSuspended(JSON.stringify({ version: 2, chapterId: "p1-ch01", part: 1 })), null);
  assert.equal(parseSuspended(JSON.stringify({ version: 1, chapterId: "p1-ch01", part: 1, lootSeed: 1, log: [] })), null);
  const ok = { version: 1, chapterId: "p1-ch01", part: 1, fingerprint: "x", progress: { roster: {}, supports: {}, inventory: { convoy: [], materials: 0 } }, deploy: {}, lootSeed: 7, turn: 2, log: [] };
  assert.deepEqual(parseSuspended(JSON.stringify(ok)), ok);
});

test("fingerprintOf đổi khi nội dung đổi, giữ nguyên khi không đổi", () => {
  assert.equal(fingerprintOf({ a: 1 }), fingerprintOf({ a: 1 }));
  assert.notEqual(fingerprintOf({ a: 1 }), fingerprintOf({ a: 2 }));
});

test("chạy lại nhật ký lệnh ra đúng trạng thái trận lúc rời đi (cả lượt địch)", () => {
  const loaded = loadChapter("p1-ch01");
  let s = loaded.initial(12345);
  s = applyCommand(loaded.setup, s, { type: "end-turn" }).state;
  for (let i = 0; i < 200 && s.phase === "enemy" && s.outcome === "ongoing"; i++) s = applyCommand(loaded.setup, s, nextEnemyCommand(loaded.setup, s)).state;
  const back = replay(loaded.setup, loaded.initial(12345), JSON.parse(JSON.stringify(s.log)));
  assert.deepEqual(back, s);
});
