// POST /api/auth/email {email, password}: thêm/đổi email của tài khoản đang đăng nhập (gửi thư xác nhận tới email đó)
// hoặc xóa email (email rỗng). Phải nhập lại mật khẩu.

import type { NextRequest } from "next/server";
import { deliver, json, readJson, sameOrigin, sessionOf, siteOrigin, text } from "@/server/http";
import { changeEmail } from "@/server/recovery";
import { accountStore, mailer } from "@/server/store";

const STATUS: Record<string, number> = { badEmail: 400, tooMany: 429, locked: 429, noPassword: 400 };

export async function POST(request: NextRequest) {
  const store = accountStore();
  const mail = mailer();
  if (!store || !mail) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const id = sessionOf(request);
  if (!id) return json({ error: "unauthorized" }, 401);
  const body = await readJson(request);
  const r = await changeEmail(store, id, { email: text(body, "email"), password: text(body, "password") }, Date.now(), siteOrigin(request));
  if (!r.ok) return json({ error: r.error }, STATUS[r.error] ?? 401);
  const devLink = await deliver(mail, r.mail);
  return json({ ok: true, removed: r.removed, sent: r.mail !== null, ...(devLink ? { devLink } : {}) });
}
