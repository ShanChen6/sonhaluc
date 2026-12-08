import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Logo } from "@/components/brand/Logo";
import { HeroSlider, type HeroSlide } from "@/components/landing/HeroSlider";
import Link from "next/link";
import { PARTS } from "@/data/chapters";
import { PART_INDEX } from "@/data/partIndex";
import { ButtonAnchor, ButtonLink, Seal, SkipLink } from "@/components/ui";

// Tên sử thi của từng phần theo docs/design/v10/gdd-10-phan.md (mục "Danh sách 10 phần").
const EPIC_TITLE: Readonly<Record<number, string>> = {
  1: "Sóng Dậy Bạch Đằng Giang",
  2: "Cờ Lau Dựng Đế Nghiệp",
  3: "Phá Tống Bình Chiêm",
  4: "Chiếu Dời Đô Khai Sáng",
  5: "Nam Quốc Sơn Hà",
  6: "Hào Khí Đông A",
  7: "Hoàng Hôn Triều Trần",
  8: "Bình Ngô Đại Cáo",
  9: "Trường Lũy Trấn Nam",
  10: "Áo Vải Cờ Đào",
};

// Màu nhấn từng phần theo docs/design/art-direction.md (bảng màu 10 phần, đề xuất chưa chốt).
const ACCENT: Readonly<Record<number, string>> = {
  1: "#2c4a6e",
  2: "#7a8a4a",
  3: "#9a4a32",
  4: "#c49a45",
  5: "#3e8a7a",
  6: "#b0331f",
  7: "#5e4a6b",
  8: "#3f6b3a",
  9: "#8a6236",
  10: "#c8493c",
};

const parts = PARTS.map((p) => {
  const chapters = PART_INDEX[p.part] ?? [];
  return {
    ...p,
    epic: EPIC_TITLE[p.part],
    main: chapters.filter((c) => !c.side).length,
    side: chapters.filter((c) => c.side).length,
  };
});
// Một câu giới thiệu mỗi phần cho slide hero.
const BLURB: Readonly<Record<number, string>> = {
  1: "Cắm cọc trên sông Bạch Đằng năm 938, khép lại nghìn năm Bắc thuộc.",
  2: "Cậu bé cờ lau dẹp loạn mười hai sứ quân, dựng nước Đại Cồ Việt.",
  3: "Phá quân Tống ở Chi Lăng và Bạch Đằng, rồi nam chinh Chiêm Thành.",
  4: "Lên ngôi ở Hoa Lư, dời đô ra thành Đại La, đặt tên Thăng Long.",
  5: "Đánh Ung Châu, giữ phòng tuyến sông Như Nguyệt trước quân Tống.",
  6: "Ba lần kháng chiến chống quân Nguyên Mông dưới cờ nhà Trần.",
  7: "Giữ cõi trong những năm cuối nhà Trần, giữa lúc Chiêm Thành mạnh lên.",
  8: "Mười năm khởi nghĩa Lam Sơn, từ núi rừng Thanh Hóa tới thành Đông Quan.",
  9: "Đắp lũy dài ở Quảng Bình, giữ vững đất Đàng Trong.",
  10: "Áo vải cờ đào, đại phá quân Thanh mùa xuân năm Kỷ Dậu 1789.",
};

/** Slide hero: tranh chung rồi mỗi phần một slide. Ảnh phần ở public/brand/hero/phan-N.webp (chưa có thì để trống). */
const slides: HeroSlide[] = [
  {
    key: "chung",
    image: "/brand/hero.webp",
    alt: "Tranh sơn mài dải sông núi Việt Nam từ bắc vào nam: cọc Bạch Đằng, đồng cờ lau, thành Thăng Long, thuyền chiến, đồn trên núi, trại trong rừng, lũy ven biển và cây hoa đào",
    eyebrow: "Mười phần · 931–1789",
    title: "Sơn Hà Lục",
    body: "Tám thế kỷ sử Việt trong một cuốn sách, mỗi phần theo một nhân vật lịch sử.",
    accent: "#d4a24c",
  },
  ...parts.map((p): HeroSlide => {
    const file = `/brand/hero/phan-${p.part}.webp`;
    return {
      key: `phan-${p.part}`,
      image: existsSync(join(process.cwd(), "public", file)) ? file : undefined,
      alt: `Tranh Phần ${p.roman}: ${p.epic}`,
      eyebrow: `Phần ${p.roman} · ${p.years}`,
      title: p.epic ?? p.name,
      subtitle: p.name,
      body: BLURB[p.part] ?? "",
      accent: ACCENT[p.part] ?? "#d4a24c",
    };
  }),
];

const totalMain = parts.reduce((n, p) => n + p.main, 0);
const totalSide = parts.reduce((n, p) => n + p.side, 0);

const FEATURES = [
  {
    title: "Binh chủng thuần Việt",
    body: "Kiếm, thương, cung, thủy binh, mưu sĩ, rồi hỏa khí ở các phần sau. Tam giác binh khí quyết định ai khắc ai, và mỗi binh chủng thăng cấp theo hai nhánh: công phá hay phòng thủ.",
  },
  {
    title: "Bản đồ là câu đố",
    body: "Triều lên triều rút ở Bạch Đằng, cọc gỗ, sương mù, cổng thành, thuyền và đá lở. Nhiều chương thắng bằng cách đọc địa hình chứ không phải bằng đánh tràn.",
  },
  {
    title: "Đúng người, đúng trận",
    body: "Nhân vật lịch sử đứng đúng thời, đúng phe, đúng trận như sử chép. Chi tiết truyền thuyết hay hư cấu đều được ghi nhãn rõ, kèm ghi chú đối chiếu trong Thư viện.",
  },
  {
    title: "Chơi phần nào trước cũng được",
    body: "Mười phần là mười chiến dịch độc lập. Hoàn thành một phần để lại dấu trong cuốn Sơn Hà Lục, cho các phần khác chút lợi thế nhỏ, không bắt buộc.",
  },
] as const;

export default function Home() {
  return (
    <div className="scene-go min-h-dvh">
      <SkipLink />

      <header className="sticky top-0 z-20 border-b border-vang-khung/40 bg-go-lo/95 shadow-[0_8px_24px_-12px_black] backdrop-blur">
        <nav aria-label="Chính" className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 sm:px-6">
          <Link href="/" className="flex min-h-11 items-center gap-2 font-bold tracking-wide chu-thep-vang">
            <Image src="/icon.png" alt="" width={36} height={36} className="size-9" />
            Sơn Hà Lục
          </Link>
          <ul className="ml-auto hidden items-center gap-1 text-sm md:flex">
            <li>
              <a href="#cac-phan" className="nav-link">
                Mười phần
              </a>
            </li>
            <li>
              <a href="#loi-choi" className="nav-link">
                Lối chơi
              </a>
            </li>
            <li>
              <a href="#su-lieu" className="nav-link">
                Sử liệu
              </a>
            </li>
          </ul>
          <ButtonLink href="/game" className="ml-auto md:ml-2">
            Vào game
          </ButtonLink>
        </nav>
      </header>

      <main id="noi-dung">
        {/* Hero: tranh sông núi mười phần (Shan tạo, prompt docs/design/art/prompts/nhan-dien.md mục 4) trải ngang,
            huy hiệu và chữ đặt bên dưới, chồng lên mép tranh. */}
        <section aria-labelledby="ten-game" className="pb-16">
          <HeroSlider slides={slides} />

          <div className="relative mx-auto mt-10 max-w-3xl px-4 text-center sm:px-6">
            <h1 id="ten-game" className="mx-auto w-full max-w-[16rem] sm:max-w-[18rem]">
              <Logo priority className="h-auto w-full drop-shadow-[0_12px_30px_rgb(0_0_0/0.75)]" />
            </h1>
            <p className="kicker mt-6">Game chiến thuật theo lượt</p>
            <p className="chu-thep-vang mt-3 text-3xl leading-tight font-bold text-balance sm:text-4xl">
              Từ Bạch Đằng đến Đống Đa
            </p>
            <p className="mt-5 text-lg leading-relaxed text-pretty sm:text-xl">
              Cầm quân qua tám thế kỷ sử Việt, từ cọc gỗ Bạch Đằng năm 938 tới mùa xuân Đống Đa năm 1789, trên những tấm
              bản đồ ô vuông mà mỗi trận là một câu đố.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/game" size="lg">
                Chơi ngay
              </ButtonLink>
              <ButtonAnchor href="#cac-phan" variant="secondary" size="lg">
                Xem mười phần
              </ButtonAnchor>
            </div>
            <p className="mt-4 text-sm text-tren-go-nhat">Miễn phí, chơi trên trình duyệt, máy tính hay điện thoại.</p>
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-sm border-[1.5px] border-vien-go bg-vien-go shadow-xl shadow-black/40 sm:grid-cols-4">
              {[
                ["Phần", String(parts.length)],
                ["Chương", String(totalMain)],
                ["Ngoại truyện", String(totalSide)],
                ["Năm", "931–1789"],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse items-center bg-go-panel px-3 py-4">
                  <dt className="text-sm text-tren-go-nhat">{label}</dt>
                  <dd className="text-2xl font-bold text-vang-nhat tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="cac-phan" className="scroll-mt-16 px-3 py-4 sm:px-6">
          <div className="khung-go mx-auto max-w-6xl px-5 py-10 sm:px-10 md:py-14">
            <p className="kicker">Mười cuộc trường chinh</p>
            <h2 id="cac-phan" className="section-title mt-2">
              Mười phần sử thi
            </h2>
            <p className="mt-3 max-w-2xl text-tren-go-nhat">
              Mỗi phần theo một nhân vật lịch sử. Mọi phần đều mở sẵn; trong một phần, các chương mở lần lượt.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {parts.map((p) => (
                <li key={p.part} className="part-card" style={{ "--phan": ACCENT[p.part] } as React.CSSProperties}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-bold text-vang" aria-hidden="true">
                      {p.roman}
                    </span>
                    <span className="text-sm text-tren-go-nhat tabular-nums">{p.years}</span>
                  </div>
                  <h3 className="mt-2 text-lg leading-snug font-bold text-vang-nhat">
                    <span className="sr-only">Phần {p.roman}: </span>
                    {p.epic}
                  </h3>
                  <p className="mt-1">{p.name}</p>
                  <p className="mt-auto pt-3 text-sm text-tren-go-nhat">
                    {p.main} chương
                    {p.side > 0 ? ` + ${p.side} ngoại truyện` : ""}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="loi-choi" className="scroll-mt-16 px-3 py-4 sm:px-6">
          <div className="khung-go mx-auto max-w-6xl px-5 py-10 sm:px-10 md:py-14">
            <p className="kicker">Trên bàn cờ</p>
            <h2 id="loi-choi" className="section-title mt-2">
              Lối chơi
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {FEATURES.map((f, i) => (
                <article key={f.title} className="flex gap-4">
                  <Seal>{i + 1}</Seal>
                  <div>
                    <h3 className="text-lg font-bold text-vang-nhat">{f.title}</h3>
                    <p className="mt-2 leading-relaxed text-tren-go">{f.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="su-lieu" className="scroll-mt-16 px-3 py-4 sm:px-6">
          <div className="khung-go mx-auto max-w-6xl p-3 sm:p-5">
            <div className="trang-giay px-5 py-10 sm:px-10 md:py-12">
              <p className="kicker">Sử sách làm gốc</p>
              <h2 id="su-lieu" className="section-title mt-2">
                Viết theo sử
              </h2>
              <p className="mt-5 max-w-3xl leading-relaxed">
                Cốt truyện được đối chiếu với ba bộ sử: <cite>Đại Việt sử ký toàn thư</cite>,{" "}
                <cite>Hoàng Lê nhất thống chí</cite> và <cite>Đại Nam thực lục</cite>. Lời thoại riêng tư giữa các nhân
                vật là hư cấu, nhưng không bao giờ đổi kết cục của một trận đánh hay số phận của một con người mà sử đã
                chép.
              </p>
              <blockquote className="mt-8 max-w-3xl border-l-4 border-son pl-5 text-lg italic">
                Truyền thuyết vẫn được kể, như chuyện Lê Lai liều mình cứu chúa hay Yết Kiêu lặn đục thuyền giặc, nhưng
                luôn mang nhãn truyền thuyết.
              </blockquote>
            </div>
          </div>
        </section>

        <section aria-labelledby="bat-dau" className="px-3 py-4 pb-16 text-center sm:px-6">
          <div className="khung-go mx-auto max-w-6xl px-5 py-12 sm:px-10 md:py-16">
            <p className="kicker">Cuốn sách đang chờ</p>
            <h2 id="bat-dau" className="section-title mt-2">
              Mở sách
            </h2>
            <p className="mt-4 text-tren-go-nhat">
              Tiến trình được lưu ngay trên trình duyệt. Đăng nhập nếu muốn chơi tiếp trên máy khác.
            </p>
            <ButtonLink href="/game" size="lg" className="mt-8">
              Chơi ngay
            </ButtonLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-vang-khung/25 py-8 text-center text-sm text-tren-go-nhat">
        <p>Sơn Hà Lục đang được phát triển. Hình ảnh trong trận hiện là hình tạm; số liệu cân bằng là số tạm.</p>
      </footer>
    </div>
  );
}
