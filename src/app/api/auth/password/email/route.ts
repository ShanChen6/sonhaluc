// POST /api/auth/password/email {email, password}: ghi, đổi hoặc xóa (email rỗng) email lấy lại mật khẩu của tài
// khoản đang đăng nhập. Phải nhập lại mật khẩu.

import type { NextRequest } from "next/server";
import { json, readJson, sameOrigin, sessionOf, text } from "@/server/http";
import { changeEmail } from "@/server/password";
import { accountStore } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const id = sessionOf(request);
  if (!id) return json({ error: "unauthorized" }, 401);
  const body = await readJson(request);
  const r = await changeEmail(store, id, { email: text(body, "email"), password: text(body, "password") }, Date.now());
  if (!r.ok) return json({ error: r.error }, r.error === "badEmail" ? 400 : r.error === "locked" ? 429 : 401);
  return json({ ok: true });
}
