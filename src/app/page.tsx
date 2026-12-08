import Image from "next/image";
import Link from "next/link";
import { PARTS } from "@/data/chapters";
import { PART_INDEX } from "@/data/partIndex";
import { ButtonAnchor, ButtonLink, Seal, SkipLink } from "@/components/ui";

const NAV_LINK = "inline-flex min-h-11 items-center rounded px-3 text-ink/90 transition-colors duration-150 hover:bg-gold/10 hover:text-heading focus-visible:outline-2 focus-visible:outline-focus";
const SECTION_TITLE = "text-3xl font-bold text-heading sm:text-4xl";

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

const parts = PARTS.map((p) => {
  const chapters = PART_INDEX[p.part] ?? [];
  return {
    ...p,
    epic: EPIC_TITLE[p.part],
    main: chapters.filter((c) => !c.side).length,
    side: chapters.filter((c) => c.side).length,
  };
});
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
    <div className="scene-cham min-h-dvh">
      <SkipLink />

      <header className="sticky top-0 z-20 border-b border-vang/20 bg-cham/90 backdrop-blur">
        <nav
          aria-label="Chính"
          className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 sm:px-6"
        >
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 font-bold tracking-wide text-vang-nhat"
          >
            <Image
              src="/icon.png"
              alt=""
              width={36}
              height={36}
              className="size-9"
            />
            Sơn Hà Lục
          </Link>
          <ul className="ml-auto hidden items-center gap-1 text-sm md:flex">
            <li>
              <a href="#cac-phan" className={NAV_LINK}>
                Mười phần
              </a>
            </li>
            <li>
              <a href="#loi-choi" className={NAV_LINK}>
                Lối chơi
              </a>
            </li>
            <li>
              <a href="#su-lieu" className={NAV_LINK}>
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
        {/* Hero: ảnh sách bản đồ đã mang sẵn tên game, nên h1 chỉ dành cho trình đọc màn hình. */}
        <section
          aria-labelledby="ten-game"
          className="mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 sm:pt-10"
        >
          <h1 id="ten-game" className="sr-only">
            Sơn Hà Lục
          </h1>
          <Image
            src="/brand/sach-ban-do.webp"
            alt="Cuốn sách mở ra tấm bản đồ Việt Nam giữa núi non, mây và sóng, bên dưới là dòng chữ Sơn Hà Lục: từ Bạch Đằng đến Đống Đa"
            width={1200}
            height={630}
            priority
            unoptimized
            className="h-auto w-full rounded-lg border border-vang/30 shadow-2xl shadow-black/40"
          />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="text-sm tracking-[0.3em] text-vang uppercase">
              Game chiến thuật theo lượt
            </p>
            <p className="mt-4 text-xl leading-relaxed text-balance sm:text-2xl">
              Cầm quân qua tám thế kỷ sử Việt, từ cọc gỗ Bạch Đằng năm 938 tới
              mùa xuân Đống Đa năm 1789, trên những tấm bản đồ ô vuông mà mỗi
              trận là một câu đố.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/game" size="lg">
                Chơi ngay
              </ButtonLink>
              <ButtonAnchor href="#cac-phan" variant="secondary" size="lg">
                Xem mười phần
              </ButtonAnchor>
            </div>
            <p className="mt-4 text-sm text-giay-cu/75">
              Miễn phí, chơi trên trình duyệt, máy tính hay điện thoại.
            </p>
          </div>

          <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-vang/25 bg-vang/25 sm:grid-cols-4">
            {[
              ["Phần", String(parts.length)],
              ["Chương", String(totalMain)],
              ["Ngoại truyện", String(totalSide)],
              ["Năm", "931–1789"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col-reverse items-center bg-cham px-3 py-4"
              >
                <dt className="text-sm text-giay-cu/75">{label}</dt>
                <dd className="text-2xl font-bold text-vang-nhat tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="cac-phan"
          className="scroll-mt-16 border-t border-vang/20 py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="cac-phan" className={SECTION_TITLE}>
              Mười phần sử thi
            </h2>
            <p className="mt-3 max-w-2xl text-giay-cu/85">
              Mỗi phần theo một nhân vật lịch sử. Mọi phần đều mở sẵn; trong một
              phần, các chương mở lần lượt.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {parts.map((p) => (
                <li key={p.part} className="flex flex-col rounded-lg border border-line/25 bg-cham-nhat/40 p-5 transition-colors duration-150 hover:border-line/60">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-bold text-vang" aria-hidden="true">
                      {p.roman}
                    </span>
                    <span className="text-sm text-giay-cu/75 tabular-nums">
                      {p.years}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg leading-snug font-bold text-vang-nhat">
                    <span className="sr-only">Phần {p.roman}: </span>
                    {p.epic}
                  </h3>
                  <p className="mt-1">{p.name}</p>
                  <p className="mt-auto pt-3 text-sm text-giay-cu/75">
                    {p.main} chương
                    {p.side > 0 ? ` + ${p.side} ngoại truyện` : ""}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="loi-choi"
          className="scroll-mt-16 border-t border-vang/20 py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="loi-choi" className={SECTION_TITLE}>
              Lối chơi
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {FEATURES.map((f, i) => (
                <article key={f.title} className="flex gap-4">
                  <Seal>
                    {i + 1}
                  </Seal>
                  <div>
                    <h3 className="text-lg font-bold text-vang-nhat">
                      {f.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-giay-cu/90">
                      {f.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="su-lieu"
          className="scroll-mt-16 border-t border-vang/20 py-16"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 id="su-lieu" className={SECTION_TITLE}>
              Viết theo sử
            </h2>
            <p className="mt-5 leading-relaxed">
              Cốt truyện được đối chiếu với <cite>Đại Việt sử ký toàn thư</cite>
              , <cite>Hoàng Lê nhất thống chí</cite> và{" "}
              <cite>Đại Nam thực lục</cite>. Lời thoại riêng tư giữa các nhân
              vật là hư cấu, nhưng không bao giờ đổi kết cục của một trận đánh
              hay số phận của một con người mà sử đã chép.
            </p>
            <blockquote className="mt-8 border-l-4 border-son pl-5 text-lg text-vang-nhat italic">
              Truyền thuyết vẫn được kể, như chuyện Lê Lai liều mình cứu chúa
              hay Yết Kiêu lặn đục thuyền giặc, nhưng luôn mang nhãn truyền
              thuyết.
            </blockquote>
          </div>
        </section>

        <section
          aria-labelledby="bat-dau"
          className="border-t border-vang/20 py-16 text-center"
        >
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <h2 id="bat-dau" className={SECTION_TITLE}>
              Mở sách
            </h2>
            <p className="mt-4 text-giay-cu/85">
              Tiến trình được lưu ngay trên trình duyệt. Đăng nhập nếu muốn chơi
              tiếp trên máy khác.
            </p>
            <ButtonLink href="/game" size="lg" className="mt-8">
              Chơi ngay
            </ButtonLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-vang/20 py-8 text-center text-sm text-giay-cu/70">
        <p>
          Sơn Hà Lục đang được phát triển. Hình ảnh trong trận hiện là hình tạm;
          số liệu cân bằng là số tạm.
        </p>
      </footer>
    </div>
  );
}
