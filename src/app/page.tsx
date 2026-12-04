import Link from "next/link";

const PARTS = [
  { so: "I", ten: "Nhà Ngô", nam: "938–965" },
  { so: "II", ten: "Đinh – Tiền Lê", nam: "951–982" },
  { so: "III", ten: "Nhà Lý", nam: "1010–1084" },
  { so: "IV", ten: "Nhà Trần", nam: "1258–1288" },
  { so: "V", ten: "Nhà Hồ", nam: "1397–1407" },
  { so: "VI", ten: "Hậu Lê", nam: "1418–1428" },
  { so: "VII", ten: "Tây Sơn", nam: "1771–1789" },
] as const;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-10 px-6 py-16">
      <header className="space-y-4">
        <p className="text-sm tracking-[0.3em] text-dam uppercase">Đang xây dựng</p>
        <h1 className="text-5xl font-bold text-son sm:text-6xl">Sơn Hà Lục</h1>
        <p className="text-lg leading-relaxed">
          Game chiến thuật theo lượt về lịch sử Việt Nam. Bạn là một quân sư của dòng họ giữ cuốn sách <em>Sơn Hà Lục</em>,
          đứng cạnh những người đã giữ nước qua bảy triều đại.
        </p>
      </header>

      <section aria-labelledby="cac-phan">
        <h2 id="cac-phan" className="mb-4 text-xl font-semibold">Bảy phần, tám mươi tư chương</h2>
        <ol className="grid gap-2 sm:grid-cols-2">
          {PARTS.map((p) => (
            <li key={p.so} className="flex items-baseline gap-3 border-b border-dam/30 py-2">
              <span className="w-10 font-bold text-son">{p.so}</span>
              <span className="flex-1">{p.ten}</span>
              <span className="text-sm text-dam">{p.nam}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <Link href="/game" className="btn">
          Vào trận thử
        </Link>
        <span className="text-sm text-dam">Bàn cờ thử lõi chiến đấu, chưa phải chương lịch sử.</span>
      </div>

      <footer className="text-sm text-dam">Bản chơi thử đầu tiên: Phần I, Chương 1 và trận Bạch Đằng.</footer>
    </main>
  );
}
