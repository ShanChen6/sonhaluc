import type { ReactNode } from "react";
import { cn } from "./cn";

// Thư cuộn treo trên nền gỗ (theo chất thư cuộn đăng nhập của Cờ Lau, Shan 08/12/2026): đinh đồng và dây son treo,
// hai trục gỗ có núm đồng, tờ giấy dó ở giữa, tua son rủ dưới trục dưới. Nội dung trên tờ giấy dùng token nền giấy
// (`scene-giay`) nên ô nhập, nút, chữ tự đổi sang mực trên giấy. Kiểu ở globals.css (`.thu-cuon*`).

/** Ấn son vuông hai chữ xếp dọc ("Sơn / Hà"). Trang trí: ẩn với trình đọc màn hình. */
export function ScrollSeal({ top = "Sơn", bottom = "Hà", className }: { top?: string; bottom?: string; className?: string }) {
  return (
    <svg className={cn("thu-cuon__an", className)} viewBox="0 0 60 60" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <rect x="2.5" y="2.5" width="55" height="55" rx="5" strokeWidth="3" />
        <rect x="8" y="8" width="44" height="44" rx="2" strokeWidth="1" />
      </g>
      <g fill="currentColor" fontFamily="'Noto Serif', serif" fontWeight="800" fontSize="19" textAnchor="middle">
        <text x="30" y="28">
          {top}
        </text>
        <text x="30" y="48">
          {bottom}
        </text>
      </g>
    </svg>
  );
}

function Rod() {
  return (
    <div className="thu-cuon__truc" aria-hidden="true">
      <span className="thu-cuon__num thu-cuon__num--trai" />
      <span className="thu-cuon__num thu-cuon__num--phai" />
    </div>
  );
}

/** Đinh đồng giữa, hai dây son võng xuống hai đầu trục trên. */
function Cords() {
  return (
    <svg className="thu-cuon__day" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">
      <path d="M200 10 Q120 26 30 46" />
      <path d="M200 10 Q282 27 370 46" />
    </svg>
  );
}

/**
 * Thư cuộn treo giữa màn: `title` (h1, gạch đôi bên dưới), `subtitle` (một câu nghiêng như lời đề thư) và ấn son ở góc
 * phải tiêu đề. `children` là nội dung trên tờ giấy.
 */
export function HangingScroll({
  title,
  subtitle,
  titleAs: Title = "h1",
  className,
  children,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Cấp tiêu đề (mặc định h1: thư cuộn là nội dung chính của trang). */
  titleAs?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("thu-cuon", className)}>
      <span className="thu-cuon__dinh" aria-hidden="true" />
      <Cords />
      <Rod />
      <div className="thu-cuon__to scene-giay">
        <header className="thu-cuon__dau">
          <Title className="thu-cuon__tieu-de">{title}</Title>
          {subtitle && <p className="thu-cuon__de">{subtitle}</p>}
          <ScrollSeal />
        </header>
        {children}
      </div>
      <Rod />
      <div className="thu-cuon__tua" aria-hidden="true">
        <span />
        <span />
      </div>
    </div>
  );
}

/** Gạch ngang có chữ ở giữa ("hoặc"). */
export function Divider({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      <span className="h-px flex-1 bg-line/40" />
      {children && <span className="italic">{children}</span>}
      <span className="h-px flex-1 bg-line/40" />
    </div>
  );
}
