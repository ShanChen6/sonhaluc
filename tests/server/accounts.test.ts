import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { MemoryAccountStore, signIn, type AccountStore } from "../../src/server/accounts";
import { DrizzleAccountStore, type Db } from "../../src/server/db/accounts";
import { DrizzleSaveStore } from "../../src/server/db/saves";
import { completeLogin, decodePending, encodePending, newPendingLogin } from "../../src/server/oauth";
import { login, LOCK_MS, MAX_FAILURES, register } from "../../src/server/password";
import { MemorySaveStore, validSaveData, type SaveStore } from "../../src/server/saves";
import { signSession, verifySession } from "../../src/server/session";
import { newSave } from "../../src/lib/save";

async function pg(): Promise<Db> {
  const db = drizzle(new PGlite());
  await migrate(db, { migrationsFolder: "drizzle" });
  return db as unknown as Db;
}

let n = 0;
const newId = () => `a_${++n}`;

test("cookie phiên: chữ ký đúng mới nhận, sửa id hay khóa khác đều bị từ chối", () => {
  const v = signSession("a_1", "k");
  assert.equal(verifySession(v, "k"), "a_1");
  assert.equal(verifySession(v, "khac"), null);
  assert.equal(verifySession(v.replace("a_1", "a_2"), "k"), null);
  assert.equal(verifySession(undefined, "k"), null);
  assert.equal(verifySession("khongcodau", "k"), null);
});

for (const [name, make] of [
  ["bộ nhớ", async () => new MemoryAccountStore()],
  ["Postgres (PGlite)", async () => new DrizzleAccountStore(await pg())],
] as [string, () => Promise<AccountStore>][]) {
  describe(`tài khoản: ${name}`, () => {
    test("OAuth: lần đầu tạo tài khoản, lần sau vào lại đúng tài khoản; đang đăng nhập thì liên kết thêm", async () => {
      const store = await make();
      const g = { provider: "google" as const, subject: "g1", name: "Lan" };
      const id = await signIn(store, g, null, 1, newId);
      assert.equal(await signIn(store, { ...g, name: "Lan mới" }, null, 2, newId), id);
      assert.equal((await store.get(id))?.name, "Lan mới");
      assert.equal(await signIn(store, { provider: "github", subject: "77", name: "lan" }, id, 3, newId), id);
      assert.deepEqual((await store.get(id))?.providers, ["github", "google"]);
      // Cookie trỏ tới tài khoản không còn: tạo tài khoản mới thay vì gắn vào id lạ.
      const other = await signIn(store, { provider: "github", subject: "99", name: "B" }, "a_khong_co", 4, newId);
      assert.notEqual(other, "a_khong_co");
    });

    test("tên đăng nhập + mật khẩu: đăng ký, trùng tên, sai, khóa sau nhiều lần sai", async () => {
      const store = await make();
      assert.deepEqual(await register(store, { username: "A", password: "1234567", confirm: "1234567" }, null, 1, newId), { ok: false, error: "badUsername" });
      assert.deepEqual(await register(store, { username: "lan.ng", password: "1234567", confirm: "1234567" }, null, 1, newId), { ok: false, error: "badPassword" });
      assert.deepEqual(await register(store, { username: "lan.ng", password: "12345678", confirm: "x2345678" }, null, 1, newId), { ok: false, error: "mismatch" });
      const r = await register(store, { username: "Lan.Ng", password: "mat-khau-1", confirm: "mat-khau-1" }, null, 1, newId);
      assert.ok(r.ok);
      assert.equal((await store.get(r.accountId))?.username, "lan.ng");
      assert.deepEqual(await register(store, { username: "lan.ng", password: "mat-khau-2", confirm: "mat-khau-2" }, null, 1, newId), { ok: false, error: "taken" });
      assert.deepEqual(await register(store, { username: "lan2", password: "mat-khau-2", confirm: "mat-khau-2" }, r.accountId, 1, newId), { ok: false, error: "hasPassword" });
      assert.deepEqual(await login(store, { username: "LAN.NG", password: "mat-khau-1" }, 2), { ok: true, accountId: r.accountId });
      assert.deepEqual(await login(store, { username: "khongco", password: "x" }, 2), { ok: false, error: "wrong" });
      for (let i = 1; i < MAX_FAILURES; i++) assert.deepEqual(await login(store, { username: "lan.ng", password: "sai" }, 3), { ok: false, error: "wrong" });
      assert.deepEqual(await login(store, { username: "lan.ng", password: "sai" }, 3), { ok: false, error: "locked" });
      assert.deepEqual(await login(store, { username: "lan.ng", password: "mat-khau-1" }, 4), { ok: false, error: "locked" });
      assert.deepEqual(await login(store, { username: "lan.ng", password: "mat-khau-1" }, 4 + LOCK_MS), { ok: true, accountId: r.accountId });
    });

    test("thêm tên đăng nhập vào tài khoản Google giữ nguyên tài khoản", async () => {
      const store = await make();
      const id = await signIn(store, { provider: "google", subject: "g9", name: "Minh" }, null, 1, newId);
      const r = await register(store, { username: "minh", password: "mat-khau-1", confirm: "mat-khau-1" }, id, 2, newId);
      assert.deepEqual(r, { ok: true, accountId: id });
      const a = await store.get(id);
      assert.equal(a?.name, "Minh");
      assert.equal(a?.username, "minh");
    });
  });
}

for (const [name, make] of [
  ["bộ nhớ", async () => new MemorySaveStore()],
  ["Postgres (PGlite)", async () => new DrizzleSaveStore(await pg())],
] as [string, () => Promise<SaveStore>][]) {
  test(`bản lưu (${name}): ghi kèm revision, lệch thì trả bản hiện tại`, async () => {
    const store = await make();
    const save = newSave("Lan");
    assert.equal(await store.get("a_1", "campaign"), null);
    assert.deepEqual(await store.put("a_1", "campaign", save, null, 10), { ok: true, revision: 1 });
    assert.deepEqual(await store.put("a_1", "campaign", save, null, 11), { ok: false, current: { revision: 1, data: save, updatedAt: 10 } });
    const next = { ...save, playerName: "Lan 2" };
    assert.deepEqual(await store.put("a_1", "campaign", next, 1, 12), { ok: true, revision: 2 });
    assert.equal((await store.put("a_1", "campaign", save, 1, 13)).ok, false);
    assert.deepEqual(await store.get("a_1", "campaign"), { revision: 2, data: next, updatedAt: 12 });
    // Slot và tài khoản tách nhau; null là xóa slot.
    assert.equal(await store.get("a_2", "campaign"), null);
    assert.deepEqual(await store.put("a_1", "suspend", null, null, 14), { ok: true, revision: 1 });
    assert.deepEqual(await store.get("a_1", "suspend"), { revision: 1, data: null, updatedAt: 14 });
  });
}

test("server chỉ nhận bản lưu đúng hình dạng và không quá lớn", () => {
  assert.ok(validSaveData("campaign", newSave("Lan")));
  assert.ok(validSaveData("suspend", null));
  assert.ok(!validSaveData("campaign", { hello: 1 }));
  assert.ok(!validSaveData("suspend", newSave("Lan")));
  assert.ok(!validSaveData("campaign", { ...newSave("Lan"), junk: "x".repeat(600 * 1024) }));
});

test("OAuth: state lệch thì từ chối; đúng thì đổi mã, đọc hồ sơ, tạo tài khoản", async () => {
  const store = new MemoryAccountStore();
  const pending = newPendingLogin("github");
  assert.deepEqual(decodePending(encodePending(pending)), pending);
  assert.equal(decodePending("rác"), null);
  const calls: string[] = [];
  const fetcher = (async (url: string | URL) => {
    calls.push(String(url));
    if (String(url).includes("access_token")) return Response.json({ access_token: "t" });
    return Response.json({ id: 42, login: "lan", name: null });
  }) as typeof fetch;
  const base = { provider: "github" as const, pending, code: "c", current: null, creds: { clientId: "i", clientSecret: "s" }, redirect: "http://x/cb", store, now: 1, newId, fetcher };
  assert.equal(await completeLogin({ ...base, state: "sai" }), null);
  assert.equal(calls.length, 0);
  const id = await completeLogin({ ...base, state: pending.state });
  assert.ok(id);
  assert.equal((await store.get(id!))?.name, "lan");
  assert.deepEqual((await store.get(id!))?.providers, ["github"]);
});
