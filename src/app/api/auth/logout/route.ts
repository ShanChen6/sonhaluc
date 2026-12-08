// POST /api/auth/logout: đăng xuất. Bản lưu trên máy giữ nguyên; đăng nhập lại thì đồng bộ với tài khoản.

import type { NextRequest } from "next/server";
import { clearSession, json, sameOrigin } from "@/server/http";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const res = json({ ok: true });
  clearSession(res);
  return res;
}
