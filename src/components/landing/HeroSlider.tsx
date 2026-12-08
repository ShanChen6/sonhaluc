"use client";

// Hero trang landing dạng slide trượt ngang (Shan 08/12/2026): slide mở đầu là tranh sông núi chung, sau đó mỗi phần
// một slide. Vuốt được nhờ scroll-snap; tự chuyển mỗi 7 giây, dừng khi rê chuột/tiêu điểm vào, khi bấm Tạm dừng và
// không tự chạy nếu người dùng bật giảm chuyển động. Mẫu WAI-ARIA "carousel".

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface HeroSlide {
  readonly key: string;
  /** Ảnh trong public/; không có thì hiện nền màu nhấn và dòng "Tranh đang vẽ". */
  readonly image?: string;
  readonly alt: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly body: string;
  readonly accent: string;
}

const INTERVAL_MS = 7000;

export function HeroSlider({ slides }: { slides: readonly HeroSlide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const n = (i + slides.length) % slides.length;
      el.scrollTo({ left: n * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
    },
    [slides.length, reduced],
  );

  // Slide hiện tại suy ra từ vị trí cuộn (đúng cả khi người dùng vuốt).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const auto = playing && !hovered && !reduced;
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => goTo(index + 1), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [auto, index, goTo]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Các phần của Sơn Hà Lục"
      className="relative mx-auto max-w-[1920px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(false);
      }}
    >
      <div
        ref={track}
        aria-live={auto ? "off" : "polite"}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div
            key={s.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}: ${s.title}`}
            aria-hidden={i !== index}
            inert={i !== index}
            className="relative w-full shrink-0 snap-start"
            style={{ "--phan": s.accent } as React.CSSProperties}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[1916/821] sm:max-h-[min(620px,68vh)]">
              {s.image ? (
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  unoptimized
                  className="object-cover object-[center_45%]"
                />
              ) : (
                <div className="slide-cho absolute inset-0 flex items-start justify-end p-6">
                  <span className="rounded border border-vang-khung/40 px-3 py-1 text-sm text-tren-go-nhat">
                    Tranh đang vẽ
                  </span>
                </div>
              )}
              {/* Mép tranh tan vào nền mực; góc dưới trái tối hơn cho chữ. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-go)_2%,rgb(23_17_14/0.75)_30%,transparent_65%),linear-gradient(to_right,var(--color-go),transparent_10%,transparent_90%,var(--color-go))]"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16">
              <p className="slide-eyebrow">{s.eyebrow}</p>
              <p className="chu-thep-vang mt-2 text-3xl leading-tight font-bold text-balance sm:text-5xl">{s.title}</p>
              {s.subtitle && <p className="mt-1 text-lg text-tren-go sm:text-xl">{s.subtitle}</p>}
              <p className="mt-3 max-w-xl text-tren-go-nhat sm:text-lg">{s.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Điều khiển: tạm dừng, trước/sau, chấm chọn slide. */}
      <div className="absolute inset-x-0 bottom-3 mx-auto flex max-w-6xl items-center gap-2 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="slider-nut"
          aria-label={playing ? "Tạm dừng tự chuyển" : "Tiếp tục tự chuyển"}
          disabled={reduced}
        >
          {playing && !reduced ? (
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              <rect x="3" y="2" width="3.5" height="12" rx="1" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              <path d="M4 2.5v11l9.5-5.5z" />
            </svg>
          )}
        </button>
        <p className="flex-1 text-sm text-tren-go-nhat tabular-nums sm:hidden" aria-hidden="true">
          {index + 1} / {slides.length}
        </p>
        <div className="hidden flex-1 items-center gap-1 sm:flex">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Tới slide ${i + 1}: ${s.title}`}
              aria-current={i === index ? "true" : undefined}
              className="group flex size-6 items-center justify-center sm:size-7"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-vang" : "w-1.5 bg-tren-go-nhat/50 group-hover:bg-tren-go"}`}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(index - 1)} className="slider-nut" aria-label="Slide trước">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-2">
            <path d="M10 3 5 8l5 5" />
          </svg>
        </button>
        <button type="button" onClick={() => goTo(index + 1)} className="slider-nut" aria-label="Slide sau">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-2">
            <path d="m6 3 5 5-5 5" />
          </svg>
        </button>
      </div>
    </section>
  );
}
