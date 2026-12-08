import type { Metadata } from "next";
import { ForgotPage } from "@/components/auth/RecoverPages";

export const metadata: Metadata = {
  title: "Quên mật khẩu · Sơn Hà Lục",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ForgotPage />;
}
