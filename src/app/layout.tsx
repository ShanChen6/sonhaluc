import type { Metadata, Viewport } from "next";
import "./globals.css";

const DESCRIPTION =
  "Game chiến thuật theo lượt về lịch sử Việt Nam: mỗi phần theo một nhân vật lịch sử, từ Ngô Quyền đến Quang Trung.";

// icon.png, apple-icon.png và opengraph-image.jpg trong app/ được Next.js tự gắn vào <head>.
export const metadata: Metadata = {
  title: "Sơn Hà Lục",
  description: DESCRIPTION,
  openGraph: { title: "Sơn Hà Lục", description: DESCRIPTION, locale: "vi_VN", type: "website", siteName: "Sơn Hà Lục" },
  twitter: { card: "summary_large_image", title: "Sơn Hà Lục", description: DESCRIPTION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#162a31",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
