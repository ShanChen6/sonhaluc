import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { MemoryAccountStore, signIn, type AccountStore } from "../../src/server/accounts";
import { DrizzleAccountStore, type Db } from "../../src/server/db/accounts";
import { DrizzleSaveStore } from "../../src/server/db/saves";
import { completeLogin, decodePending, encodePending, newPendingLogin } from "../../src/server/oauth";
import { firstLink, realMailer } from "../../src/server/mail";
import { login, LOCK_MS, MAX_FAILURES, register } from "../../src/server/password";
import { changeEmail, confirmEmail, MAX_MAILS_PER_HOUR, requestEmailVerify, requestPasswordReset, RESET_TTL_MS, resetPassword, VERIFY_TTL_MS } from "../../src/server/recovery";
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

    test("email: chỉ lưu sau khi bấm đường dẫn xác nhận; mỗi email một tài khoản; đổi/xóa phải nhập mật khẩu", async () => {
      const store = await make();
      const base = { password: "mat-khau-1", confirm: "mat-khau-1" };
      const tokenOf = (mail: { text: string } | null) => new URL(firstLink(mail as never)!).searchParams.get("t")!;
      const a = await register(store, { ...base, username: "hoa" }, null, 1, newId);
      const b = await register(store, { ...base, username: "hoa2" }, null, 1, newId);
      assert.ok(a.ok && b.ok);
      assert.deepEqual(await requestEmailVerify(store, a.accountId, "khong-phai-email", 2, "https://shl.test"), { ok: false, error: "badEmail" });
      const va = await requestEmailVerify(store, a.accountId, "  Hoa@Gmail.COM ", 2, "https://shl.test");
      assert.ok(va.ok && va.mail);
      assert.equal(va.mail.to, "hoa@gmail.com");
      assert.match(va.mail.text, /https:\/\/shl\.test\/api\/auth\/email\/verify\?t=/);
      // Chưa bấm thì chưa có email.
      assert.equal((await store.get(a.accountId))?.email, null);
      // Hết 24 giờ thì đường dẫn hỏng.
      assert.deepEqual(await confirmEmail(store, tokenOf(va.mail), 2 + VERIFY_TTL_MS), { ok: false, error: "badToken" });
      const va2 = await requestEmailVerify(store, a.accountId, "hoa@gmail.com", 3, "https://shl.test");
      assert.ok(va2.ok);
      assert.deepEqual(await confirmEmail(store, tokenOf(va2.mail), 4), { ok: true, accountId: a.accountId });
      assert.equal((await store.get(a.accountId))?.email, "hoa@gmail.com");
      assert.deepEqual(await confirmEmail(store, tokenOf(va2.mail), 4), { ok: false, error: "badToken" });
      // Email đang có thì không gửi gì.
      assert.deepEqual(await requestEmailVerify(store, a.accountId, "hoa@gmail.com", 5, "https://shl.test"), { ok: true, mail: null });

      // Tài khoản khác xin cùng email: thư vẫn gửi (không lộ), tới bước xác nhận mới báo trùng.
      assert.deepEqual(await changeEmail(store, b.accountId, { email: "hoa@gmail.com", password: "sai" }, 6, "https://shl.test"), { ok: false, error: "wrong" });
      const vb = await changeEmail(store, b.accountId, { email: "hoa@gmail.com", password: "mat-khau-1" }, 6, "https://shl.test");
      assert.ok(vb.ok && vb.mail);
      assert.deepEqual(await confirmEmail(store, tokenOf(vb.mail), 7), { ok: false, error: "emailTaken" });
      assert.equal(await store.accountByEmail("hoa@gmail.com"), a.accountId);

      // Xóa email; giới hạn 3 thư xác nhận một giờ (đếm các mã còn trong sổ: mã đã dùng không tính).
      assert.deepEqual(await changeEmail(store, a.accountId, { email: "", password: "mat-khau-1" }, 8, "https://shl.test"), { ok: true, mail: null, removed: true });
      assert.equal((await store.get(a.accountId))?.email, null);
      assert.equal(await store.accountByEmail("hoa@gmail.com"), null);
      for (let i = 0; i < MAX_MAILS_PER_HOUR; i++) assert.ok((await requestEmailVerify(store, b.accountId, `b${i}@vi.vn`, 9, "https://shl.test")).ok);
      assert.deepEqual(await requestEmailVerify(store, b.accountId, "b9@vi.vn", 9, "https://shl.test"), { ok: false, error: "tooMany" });
      // Tài khoản chỉ có Google không có email lấy lại mật khẩu.
      const g = await signIn(store, { provider: "google", subject: "g-hoa", name: "Hoa" }, null, 10, newId);
      assert.deepEqual(await requestEmailVerify(store, g, "g@vi.vn", 10, "https://shl.test"), { ok: false, error: "noPassword" });
    });

    test("lấy lại mật khẩu: thư tới email đã xác nhận, đường dẫn dùng một lần, 30 phút, đổi email thì hỏng", async () => {
      const store = await make();
      const o = "https://shl.test";
      const tokenOf = (mail: { text: string } | null) => new URL(firstLink(mail as never)!).searchParams.get("t")!;
      const r = await register(store, { username: "lan.reset", password: "mat-khau-1", confirm: "mat-khau-1" }, null, 1, newId);
      assert.ok(r.ok);
      // Chưa xác nhận email: không gửi gì (route vẫn trả lời như nhau).
      await requestEmailVerify(store, r.accountId, "lan@vi.vn", 1, o);
      assert.equal(await requestPasswordReset(store, { login: "lan.reset" }, 2, o), null);
      assert.equal(await requestPasswordReset(store, { login: "khongco" }, 2, o), null);
      const v = await requestEmailVerify(store, r.accountId, "lan@vi.vn", 3, o);
      assert.ok(v.ok);
      await confirmEmail(store, tokenOf(v.mail), 3);

      const byName = await requestPasswordReset(store, { login: "LAN.RESET" }, 10, o);
      assert.equal(byName?.to, "lan@vi.vn");
      assert.match(byName!.text, /https:\/\/shl\.test\/dat-lai-mat-khau\?t=/);
      const byEmail = await requestPasswordReset(store, { login: "Lan@VI.vn" }, 11, o);
      assert.ok(byEmail);
      assert.equal(await requestPasswordReset(store, { login: "la@vi.vn" }, 11, o), null);

      // Mật khẩu mới sai dạng thì đường dẫn vẫn còn.
      const t1 = tokenOf(byName);
      assert.deepEqual(await resetPassword(store, { token: t1, password: "ngan", confirm: "ngan" }, 20), { ok: false, error: "badPassword" });
      assert.deepEqual(await resetPassword(store, { token: t1, password: "mat-khau-2", confirm: "mat-khau-3" }, 20), { ok: false, error: "mismatch" });
      // Đang bị khóa vì sai nhiều lần: đặt lại xong mở khóa luôn.
      for (let i = 0; i < MAX_FAILURES; i++) await login(store, { username: "lan.reset", password: "sai" }, 15);
      assert.deepEqual(await login(store, { username: "lan.reset", password: "mat-khau-1" }, 16), { ok: false, error: "locked" });
      assert.deepEqual(await resetPassword(store, { token: t1, password: "mat-khau-2", confirm: "mat-khau-2" }, 20), { ok: true, accountId: r.accountId });
      assert.deepEqual(await login(store, { username: "lan.reset", password: "mat-khau-2" }, 21), { ok: true, accountId: r.accountId });
      // Dùng lại, hay dùng đường dẫn khác gửi trước đó: hết hiệu lực.
      assert.deepEqual(await resetPassword(store, { token: t1, password: "mat-khau-3", confirm: "mat-khau-3" }, 22), { ok: false, error: "expired" });
      assert.deepEqual(await resetPassword(store, { token: tokenOf(byEmail), password: "mat-khau-3", confirm: "mat-khau-3" }, 22), { ok: false, error: "expired" });

      // Hết hạn sau 30 phút.
      const late = await requestPasswordReset(store, { login: "lan.reset" }, 30, o);
      assert.deepEqual(await resetPassword(store, { token: tokenOf(late), password: "mat-khau-4", confirm: "mat-khau-4" }, 30 + RESET_TTL_MS), { ok: false, error: "expired" });
      // Đổi sang email khác: đường dẫn gửi tới email cũ hỏng.
      const old = await requestPasswordReset(store, { login: "lan.reset" }, 40, o);
      assert.ok(old);
      const v2 = await requestEmailVerify(store, r.accountId, "lan.moi@vi.vn", 41, o);
      await confirmEmail(store, tokenOf(v2.ok ? v2.mail : null), 42);
      assert.deepEqual(await resetPassword(store, { token: tokenOf(old), password: "mat-khau-5", confirm: "mat-khau-5" }, 43), { ok: false, error: "expired" });
      // Quá 3 thư một giờ thì thôi gửi.
      for (let i = 0; i < MAX_MAILS_PER_HOUR; i++) assert.ok(await requestPasswordReset(store, { login: "lan.reset" }, 44, o));
      assert.equal(await requestPasswordReset(store, { login: "lan.reset" }, 45, o), null);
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

test("gửi thư: SMTP khi có SMTP_HOST + SMTP_FROM (như Cờ Lau), không thì không", () => {
  assert.equal(realMailer({}), null);
  assert.equal(realMailer({ SMTP_HOST: "smtp.gmail.com" }), null);
  assert.ok(realMailer({ SMTP_HOST: "smtp.gmail.com", SMTP_PORT: "465", SMTP_USER: "a@gmail.com", SMTP_PASS: "abcd efgh ijkl mnop", SMTP_FROM: "Sơn Hà Lục <a@gmail.com>" }));
});
