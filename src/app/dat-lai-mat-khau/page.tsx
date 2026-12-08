import type { Metadata } from "next";
import { ResetPage } from "@/components/auth/RecoverPages";

export const metadata: Metadata = {
  title: "Đặt mật khẩu mới · Sơn Hà Lục",
  robots: { index: false, follow: false },
  // Mã đặt lại nằm trong địa chỉ trang: không gửi theo Referer sang trang khác.
  referrer: "no-referrer",
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const t = (await searchParams).t;
  return <ResetPage token={typeof t === "string" ? t : ""} />;
}
