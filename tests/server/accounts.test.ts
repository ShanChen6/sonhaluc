import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { MemoryAccountStore, signIn, type AccountStore } from "../../src/server/accounts";
import { DrizzleAccountStore, type Db } from "../../src/server/db/accounts";
import { DrizzleSaveStore } from "../../src/server/db/saves";
import { completeLogin, decodePending, encodePending, newPendingLogin } from "../../src/server/oauth";
import { MemoryMailer, realMailer } from "../../src/server/mail";
import { changeEmail, login, LOCK_MS, MAX_FAILURES, register } from "../../src/server/password";
import { RESET_TTL_MS, RESETS_PER_HOUR, requestReset, resetPassword } from "../../src/server/reset";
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

    test("email: ghi khi đăng ký (tùy chọn), sai dạng thì từ chối, đổi phải nhập đúng mật khẩu", async () => {
      const store = await make();
      const base = { password: "mat-khau-1", confirm: "mat-khau-1" };
      assert.deepEqual(await register(store, { ...base, username: "hoa", email: "khong-phai-email" }, null, 1, newId), { ok: false, error: "badEmail" });
      const r = await register(store, { ...base, username: "hoa", email: "  Hoa@Gmail.COM " }, null, 1, newId);
      assert.ok(r.ok);
      assert.equal((await store.get(r.accountId))?.email, "hoa@gmail.com");
      const r2 = await register(store, { ...base, username: "hoa2" }, null, 1, newId);
      assert.ok(r2.ok);
      assert.equal((await store.get(r2.accountId))?.email, null);
      assert.deepEqual(await changeEmail(store, r2.accountId, { email: "hoa@gmail.com", password: "sai" }, 2), { ok: false, error: "wrong" });
      assert.deepEqual(await changeEmail(store, r2.accountId, { email: "hoa@gmail.com", password: "mat-khau-1" }, 2), { ok: true, accountId: r2.accountId });
      assert.deepEqual(await store.usernamesByEmail("hoa@gmail.com", 5), ["hoa", "hoa2"]);
      assert.deepEqual(await changeEmail(store, r2.accountId, { email: "", password: "mat-khau-1" }, 3), { ok: true, accountId: r2.accountId });
      assert.equal((await store.get(r2.accountId))?.email, null);
      // Tài khoản chỉ có Google (không có mật khẩu) không ghi email được.
      const g = await signIn(store, { provider: "google", subject: "g-hoa", name: "Hoa" }, null, 4, newId);
      assert.deepEqual(await changeEmail(store, g, { email: "a@b.vn", password: "x" }, 4), { ok: false, error: "wrong" });
    });

    test("lấy lại mật khẩu: thư tới đúng email, đường dẫn dùng một lần, hết hạn sau 30 phút, giới hạn số thư", async () => {
      const store = await make();
      const mailer = new MemoryMailer();
      const r = await register(store, { username: "lan.reset", password: "mat-khau-1", confirm: "mat-khau-1", email: "lan@vi.vn" }, null, 1, newId);
      assert.ok(r.ok);
      await register(store, { username: "khong.email", password: "mat-khau-1", confirm: "mat-khau-1" }, null, 1, newId);
      const tokenOf = (text: string) => /[?&]t=([\w-]+)/.exec(text)![1]!;

      // Tên không có, tài khoản chưa ghi email, email lạ: không gửi gì (và route vẫn trả lời như nhau).
      assert.equal(await requestReset(store, mailer, { login: "khongco" }, 10, "https://shl.test"), null);
      assert.equal(await requestReset(store, mailer, { login: "khong.email" }, 10, "https://shl.test"), null);
      assert.equal(await requestReset(store, mailer, { login: "la@vi.vn" }, 10, "https://shl.test"), null);
      assert.equal(mailer.outbox.length, 0);

      const byName = await requestReset(store, mailer, { login: "LAN.RESET" }, 10, "https://shl.test");
      assert.equal(byName?.to, "lan@vi.vn");
      assert.match(byName!.text, /https:\/\/shl\.test\/dat-lai-mat-khau\?t=/);
      const byEmail = await requestReset(store, mailer, { login: "Lan@VI.vn" }, 11, "https://shl.test");
      assert.equal(mailer.outbox.length, 2);

      // Mật khẩu mới sai dạng thì đường dẫn vẫn còn.
      const t1 = tokenOf(byName!.text);
      assert.deepEqual(await resetPassword(store, { token: t1, password: "ngan", confirm: "ngan" }, 20), { ok: false, error: "badPassword" });
      assert.deepEqual(await resetPassword(store, { token: t1, password: "mat-khau-2", confirm: "mat-khau-3" }, 20), { ok: false, error: "mismatch" });
      // Đang bị khóa vì sai nhiều lần: đặt lại xong mở khóa luôn.
      for (let i = 0; i < MAX_FAILURES; i++) await login(store, { username: "lan.reset", password: "sai" }, 15);
      assert.deepEqual(await login(store, { username: "lan.reset", password: "mat-khau-1" }, 16), { ok: false, error: "locked" });
      assert.deepEqual(await resetPassword(store, { token: t1, password: "mat-khau-2", confirm: "mat-khau-2" }, 20), { ok: true, accountId: r.accountId });
      assert.deepEqual(await login(store, { username: "lan.reset", password: "mat-khau-2" }, 21), { ok: true, accountId: r.accountId });
      // Dùng lại, hay dùng đường dẫn khác gửi trước đó: hết hiệu lực.
      assert.deepEqual(await resetPassword(store, { token: t1, password: "mat-khau-3", confirm: "mat-khau-3" }, 22), { ok: false, error: "expired" });
      assert.deepEqual(await resetPassword(store, { token: tokenOf(byEmail!.text), password: "mat-khau-3", confirm: "mat-khau-3" }, 22), { ok: false, error: "expired" });
      assert.deepEqual(await resetPassword(store, { token: "bia", password: "mat-khau-3", confirm: "mat-khau-3" }, 22), { ok: false, error: "expired" });

      // Quá 3 thư một giờ thì thôi gửi; hết hạn sau 30 phút.
      const hour = 60 * 60 * 1000;
      const late = await requestReset(store, mailer, { login: "lan.reset" }, 12 + hour, "https://shl.test");
      assert.ok(late);
      assert.deepEqual(await resetPassword(store, { token: tokenOf(late.text), password: "mat-khau-4", confirm: "mat-khau-4" }, 12 + hour + RESET_TTL_MS), { ok: false, error: "expired" });
      for (let i = 1; i < RESETS_PER_HOUR; i++) assert.ok(await requestReset(store, mailer, { login: "lan.reset" }, 13 + hour, "https://shl.test"));
      assert.equal(await requestReset(store, mailer, { login: "lan.reset" }, 14 + hour, "https://shl.test"), null);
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

test("gửi thư: Gmail khi có GMAIL_USER + GMAIL_APP_PASSWORD, Resend khi có RESEND_API_KEY + MAIL_FROM, không thì không", () => {
  assert.equal(realMailer({}), null);
  assert.equal(realMailer({ RESEND_API_KEY: "k" }), null);
  assert.ok(realMailer({ RESEND_API_KEY: "k", MAIL_FROM: "Sơn Hà Lục <thu@vi.vn>" }));
  assert.ok(realMailer({ GMAIL_USER: "a@gmail.com", GMAIL_APP_PASSWORD: "abcd efgh ijkl mnop" }));
});
