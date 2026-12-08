import type { Metadata } from "next";
import { ButtonLink, HangingScroll, Screen } from "@/components/ui";

// Kết quả bấm đường dẫn xác nhận email (/api/auth/email/verify chuyển về đây).

export const metadata: Metadata = {
  title: "Xác nhận email · Sơn Hà Lục",
  robots: { index: false, follow: false },
};

const RESULT: Record<string, { title: string; text: string }> = {
  ok: { title: "Đã xác nhận email", text: "Email đã được lưu vào tài khoản. Khi quên mật khẩu, bạn xin thư đặt lại ở trang đăng nhập." },
  trung: { title: "Email đã có chủ", text: "Email này đã thuộc một tài khoản Sơn Hà Lục khác. Mỗi email chỉ gắn với một tài khoản." },
  "het-han": { title: "Đường dẫn hết hạn", text: "Đường dẫn đã dùng rồi hoặc quá 24 giờ. Vào màn Tài khoản trong game để gửi thư xác nhận mới." },
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const k = (await searchParams)["ket-qua"];
  const r = RESULT[typeof k === "string" ? k : ""] ?? RESULT["het-han"]!;
  return (
    <Screen width="normal" className="items-center gap-4 py-6 sm:py-10" data-testid="verify-page">
      <HangingScroll title={r.title} subtitle={r.text}>
        <div className="mt-5">
          <ButtonLink href="/game" size="lg" block>
            Vào chơi
          </ButtonLink>
        </div>
      </HangingScroll>
    </Screen>
  );
}
