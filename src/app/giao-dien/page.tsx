import type { Metadata } from "next";
import Showcase from "./Showcase";

export const metadata: Metadata = {
  title: "Bộ giao diện · Sơn Hà Lục",
  robots: { index: false, follow: false },
};

/** Mẫu sống của bộ component dùng chung (src/components/ui), trên cả nền chàm và nền giấy. */
export default function Page() {
  return <Showcase />;
}
