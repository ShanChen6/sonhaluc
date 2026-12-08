// Lấy lại mật khẩu qua email: người chơi nhập tên đăng nhập hoặc email, server gửi đường dẫn /dat-lai-mat-khau?t=…
// tới email của tài khoản. Token ngẫu nhiên 32 byte, chỉ lưu SHA-256, sống 30 phút, dùng một lần. Server không bao
// giờ cho biết tên hay email có trong sổ không (trả lời giống nhau), để không ai dò được danh sách người chơi.

import { createHash, randomBytes } from "node:crypto";
import type { AccountStore } from "./accounts";
import type { Mail, Mailer } from "./mail";
import { hashPassword, normalizeUsername, parseEmail, PASSWORD_MAX, PASSWORD_MIN, USERNAME_PATTERN } from "./password";

export const RESET_TTL_MS = 30 * 60 * 1000;
/** Mỗi tên đăng nhập tối đa ngần này thư trong một giờ (chống dùng server để gửi thư rác). */
export const RESETS_PER_HOUR = 3;
/** Một email gắn nhiều tài khoản thì một thư liệt kê tối đa ngần này tên. */
const MAX_PER_EMAIL = 5;
const HOUR_MS = 60 * 60 * 1000;

export const RESET_PATH = "/dat-lai-mat-khau";

export const hashToken = (token: string): string => createHash("sha256").update(token).digest("base64url");

/** Thư gửi đi (để test kiểm), hoặc null nếu không gửi gì: tên/email không có, chưa ghi email, hay gửi quá nhiều. */
export async function requestReset(store: AccountStore, mailer: Mailer, input: { login: string }, now: number, origin: string): Promise<Mail | null> {
  const raw = input.login.trim();
  let to: string | null = null;
  let usernames: string[] = [];
  if (raw.includes("@")) {
    to = parseEmail(raw) ?? null;
    if (to) usernames = await store.usernamesByEmail(to, MAX_PER_EMAIL);
  } else {
    const username = normalizeUsername(raw);
    const rec = USERNAME_PATTERN.test(username) ? await store.getPassword(username) : null;
    to = rec ? ((await store.get(rec.accountId))?.email ?? null) : null;
    if (to) usernames = [username];
  }
  if (!to) return null;

  const links: { username: string; url: string }[] = [];
  for (const username of usernames) {
    if ((await store.countResets(username, now - HOUR_MS)) >= RESETS_PER_HOUR) continue;
    const token = randomBytes(32).toString("base64url");
    await store.addReset({ tokenHash: hashToken(token), username, createdAt: now, expiresAt: now + RESET_TTL_MS, usedAt: null });
    links.push({ username, url: `${origin}${RESET_PATH}?t=${token}` });
  }
  if (!links.length) return null;

  const mail = resetMail(to, links);
  await mailer.send(mail);
  return mail;
}

function resetMail(to: string, links: readonly { username: string; url: string }[]): Mail {
  const minutes = RESET_TTL_MS / 60_000;
  const text = [
    "Có người (chắc là bạn) vừa xin đặt lại mật khẩu Sơn Hà Lục.",
    "",
    ...links.flatMap((l) => [`Tên đăng nhập: ${l.username}`, `Đặt mật khẩu mới: ${l.url}`, ""]),
    `Đường dẫn dùng được một lần, trong ${minutes} phút. Nếu bạn không xin thì cứ bỏ qua thư này, mật khẩu cũ vẫn giữ nguyên.`,
  ].join("\n");
  // Tên đăng nhập chỉ có [a-z0-9_.] và đường dẫn là base64url: không cần thoát HTML.
  const html = `<div style="font-family:Georgia,serif;font-size:16px;line-height:1.6;color:#1f1a14">
<p>Có người (chắc là bạn) vừa xin đặt lại mật khẩu <b>Sơn Hà Lục</b>.</p>
${links.map((l) => `<p>Tên đăng nhập: <b>${l.username}</b><br><a href="${l.url}" style="color:#8a2b1d;font-weight:bold">Đặt mật khẩu mới</a></p>`).join("\n")}
<p style="color:#6b5a48;font-size:14px">Đường dẫn dùng được một lần, trong ${minutes} phút. Nếu bạn không xin thì cứ bỏ qua thư này, mật khẩu cũ vẫn giữ nguyên.</p>
</div>`;
  return { to, subject: "Đặt lại mật khẩu Sơn Hà Lục", text, html };
}

export type ResetError = "badPassword" | "mismatch" | "expired";

export type ResetResult = { readonly ok: true; readonly accountId: string } | { readonly ok: false; readonly error: ResetError };

/** Đặt mật khẩu mới bằng đường dẫn trong thư. Thành công thì mở khóa tên, hủy các đường dẫn khác và đăng nhập luôn. */
export async function resetPassword(store: AccountStore, input: { token: string; password: string; confirm: string }, now: number): Promise<ResetResult> {
  // Kiểm mật khẩu trước khi dùng token: gõ sai thì đường dẫn vẫn còn.
  if (input.password.length < PASSWORD_MIN || input.password.length > PASSWORD_MAX) return { ok: false, error: "badPassword" };
  if (input.password !== input.confirm) return { ok: false, error: "mismatch" };
  if (!input.token) return { ok: false, error: "expired" };
  const username = await store.consumeReset(hashToken(input.token), now);
  const rec = username ? await store.getPassword(username) : null;
  if (!username || !rec) return { ok: false, error: "expired" };
  await store.updatePassword(username, { hash: await hashPassword(input.password), failedCount: 0, lockedUntil: null });
  await store.expireResets(username, now);
  return { ok: true, accountId: rec.accountId };
}
