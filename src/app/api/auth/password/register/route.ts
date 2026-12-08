// POST /api/auth/password/register {username, password, confirm, email?}: tạo tài khoản bằng tên đăng nhập + mật khẩu,
// hoặc thêm tên đăng nhập vào tài khoản đang đăng nhập bằng Google/GitHub.

import type { NextRequest } from "next/server";
import { json, readJson, sameOrigin, sessionOf, setSession, text } from "@/server/http";
import { register } from "@/server/password";
import { newAccountId } from "@/server/session";
import { accountStore } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const body = await readJson(request);
  const r = await register(
    store,
    { username: text(body, "username"), password: text(body, "password"), confirm: text(body, "confirm"), email: text(body, "email") },
    sessionOf(request),
    Date.now(),
    newAccountId,
  );
  if (!r.ok) return json({ error: r.error }, r.error === "taken" || r.error === "hasPassword" ? 409 : 400);
  const res = json({ ok: true });
  setSession(res, r.accountId);
  return res;
}
