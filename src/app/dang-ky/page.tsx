import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/AuthPages";

export const metadata: Metadata = {
  title: "Đăng ký · Sơn Hà Lục",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AuthPage mode="register" />;
}
