// POST /api/auth/password/register {username, password, confirm, email?}: tạo tài khoản bằng tên đăng nhập + mật khẩu,
// hoặc thêm tên đăng nhập vào tài khoản đang đăng nhập bằng Google/GitHub. Có email (tùy chọn, chỉ khi gửi được thư)
// thì gửi thư xác nhận email đó sau khi đăng ký.

import type { NextRequest } from "next/server";
import { deliver, json, readJson, sameOrigin, sessionOf, setSession, siteOrigin, text } from "@/server/http";
import { register } from "@/server/password";
import { normalizeEmail, requestEmailVerify } from "@/server/recovery";
import { newAccountId } from "@/server/session";
import { accountStore, mailer } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const body = await readJson(request);
  const mail = mailer();
  const email = mail ? text(body, "email").trim() : "";
  if (email && !normalizeEmail(email)) return json({ error: "badEmail" }, 400);
  const now = Date.now();
  const r = await register(store, { username: text(body, "username"), password: text(body, "password"), confirm: text(body, "confirm") }, sessionOf(request), now, newAccountId);
  if (!r.ok) return json({ error: r.error }, r.error === "taken" || r.error === "hasPassword" ? 409 : 400);
  let emailSent = false;
  let devLink: string | null = null;
  if (email && mail) {
    const v = await requestEmailVerify(store, r.accountId, email, now, siteOrigin(request));
    emailSent = v.ok && v.mail !== null;
    if (v.ok) devLink = await deliver(mail, v.mail);
  }
  const res = json({ ok: true, emailSent, ...(devLink ? { devLink } : {}) });
  setSession(res, r.accountId);
  return res;
}
