import assert from "node:assert/strict";
import { test } from "node:test";
import { planSync } from "../../src/lib/cloud";

const srv = (revision: number, data: unknown) => ({ revision, data });

test("planSync: lần đầu đăng nhập gắn bản trên máy vào tài khoản trống", () => {
  assert.deepEqual(planSync('{"a":1}', null, undefined, false), { kind: "upload", base: null });
  // Slot trên server đã bị xóa (data null) vẫn tính là trống, ghi kèm revision cũ.
  assert.deepEqual(planSync('{"a":1}', srv(3, null), undefined, false), { kind: "upload", base: 3 });
});

test("planSync: máy trống thì kéo bản trên tài khoản về", () => {
  assert.deepEqual(planSync(null, srv(2, { a: 1 }), undefined, false), { kind: "download" });
});

test("planSync: hai bên giống nhau thì không làm gì", () => {
  assert.deepEqual(planSync('{"a":1}', srv(2, { a: 1 }), undefined, true), { kind: "none" });
  assert.deepEqual(planSync(null, null, undefined, false), { kind: "none" });
});

test("planSync: chỉ máy đổi thì đẩy lên, chỉ server đổi thì kéo về, cả hai đổi thì hỏi", () => {
  assert.deepEqual(planSync('{"a":2}', srv(2, { a: 1 }), 2, true), { kind: "upload", base: 2 });
  assert.deepEqual(planSync('{"a":1}', srv(3, { a: 2 }), 2, false), { kind: "download" });
  assert.deepEqual(planSync('{"a":3}', srv(3, { a: 2 }), 2, true), { kind: "conflict" });
  // Bản chơi khách khác bản đã có trên tài khoản: hỏi, không tự ghi đè.
  assert.deepEqual(planSync('{"a":3}', srv(3, { a: 2 }), undefined, false), { kind: "conflict" });
});

test("planSync: máy đã xóa (trận dở đánh xong) thì xóa trên server", () => {
  assert.deepEqual(planSync(null, srv(4, { a: 1 }), 4, true), { kind: "upload", base: 4 });
});

test("planSync: thứ tự khóa khác (jsonb của Postgres) vẫn tính là giống nhau", () => {
  assert.deepEqual(planSync('{"a":1,"b":{"c":2,"d":3}}', srv(2, { b: { d: 3, c: 2 }, a: 1 }), undefined, true), { kind: "none" });
});
