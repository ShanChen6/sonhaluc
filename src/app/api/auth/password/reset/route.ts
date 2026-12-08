// POST /api/auth/password/reset {token, password, confirm}: đặt mật khẩu mới bằng đường dẫn trong thư, rồi đăng nhập.

import type { NextRequest } from "next/server";
import { json, readJson, sameOrigin, setSession, text } from "@/server/http";
import { resetPassword } from "@/server/recovery";
import { accountStore } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const body = await readJson(request);
  const r = await resetPassword(store, { token: text(body, "token"), password: text(body, "password"), confirm: text(body, "confirm") }, Date.now());
  if (!r.ok) return json({ error: r.error }, r.error === "expired" ? 410 : 400);
  const res = json({ ok: true });
  setSession(res, r.accountId);
  return res;
}
