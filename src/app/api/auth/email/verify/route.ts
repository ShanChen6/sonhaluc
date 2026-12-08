// GET /api/auth/email/verify?t=…: đường dẫn trong thư xác nhận email. Không đăng nhập hộ; chuyển sang trang
// /xac-nhan-email báo kết quả.

import { NextResponse, type NextRequest } from "next/server";
import { confirmEmail } from "@/server/recovery";
import { accountStore } from "@/server/store";

export async function GET(request: NextRequest) {
  const store = accountStore();
  const url = new URL("/xac-nhan-email", request.nextUrl.origin);
  const r = store ? await confirmEmail(store, request.nextUrl.searchParams.get("t") ?? "", Date.now()) : ({ ok: false, error: "badToken" } as const);
  url.searchParams.set("ket-qua", r.ok ? "ok" : r.error === "emailTaken" ? "trung" : "het-han");
  return NextResponse.redirect(url, 303);
}
