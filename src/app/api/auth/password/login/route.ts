// POST /api/auth/password/login {username, password}: đăng nhập bằng tên đăng nhập + mật khẩu.

import type { NextRequest } from "next/server";
import { json, readJson, sameOrigin, setSession, text } from "@/server/http";
import { login } from "@/server/password";
import { accountStore } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const body = await readJson(request);
  const r = await login(store, { username: text(body, "username"), password: text(body, "password") }, Date.now());
  if (!r.ok) return json({ error: r.error }, r.error === "locked" ? 429 : 401);
  const res = json({ ok: true });
  setSession(res, r.accountId);
  return res;
}
