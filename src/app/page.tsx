import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const PARTS = [
  { so: "I", ten: "Ngô Quyền", nam: "931–944" },
  { so: "II", ten: "Đinh Bộ Lĩnh", nam: "thuở cờ lau – 968" },
  { so: "III", ten: "Lê Hoàn", nam: "974–982" },
  { so: "IV", ten: "Nhà Lý", nam: "1010–1084" },
  { so: "V", ten: "Nhà Trần", nam: "1258–1288" },
  { so: "VI", ten: "Nhà Hồ", nam: "1397–1407" },
  { so: "VII", ten: "Hậu Lê", nam: "1418–1428" },
  { so: "VIII", ten: "Tây Sơn", nam: "1771–1789" },
] as const;

export default function Home() {
  return (
    <div className="scene-cham min-h-dvh">
      <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-10 px-6 py-12">
        <header className="space-y-5 text-center">
          <h1>
            <Logo priority className="mx-auto h-auto w-full max-w-xl" />
          </h1>
          <p className="text-sm tracking-[0.3em] text-vang uppercase">Đang xây dựng</p>
          <p className="text-lg leading-relaxed">
            Game chiến thuật theo lượt về lịch sử Việt Nam. Mỗi phần theo một nhân vật lịch sử, từ Ngô Quyền ở Bạch Đằng
            tới Quang Trung ở Đống Đa, qua những trận đánh mà sử đã chép.
          </p>
        </header>

        <section aria-labelledby="cac-phan">
          <h2 id="cac-phan" className="mb-4 text-xl font-semibold text-vang-nhat">
            Tám phần
          </h2>
          <ol className="grid gap-2 sm:grid-cols-2">
            {PARTS.map((p) => (
              <li key={p.so} className="flex items-baseline gap-3 border-b border-vang/25 py-2">
                <span className="w-10 font-bold text-vang">{p.so}</span>
                <span className="flex-1">{p.ten}</span>
                <span className="text-sm text-giay-cu/70">{p.nam}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/game" className="btn">
            Chơi thử
          </Link>
          <span className="text-sm text-giay-cu/70">Phần I: Chương 1 và trận Bạch Đằng (Chương 6).</span>
        </div>

        <footer className="text-sm text-giay-cu/60">Hình ảnh trong trận hiện là hình tạm; số liệu cân bằng là số tạm.</footer>
      </main>
    </div>
  );
}
