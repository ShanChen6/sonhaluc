import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export type Scene = "cham" | "giay";
export type ScreenWidth = "narrow" | "normal" | "wide";

const WIDTH: Record<ScreenWidth, string> = {
  narrow: "max-w-xl px-6",
  normal: "max-w-2xl px-5",
  wide: "max-w-6xl px-4 sm:px-6",
};

/**
 * Khung một màn ngoài trận: nền (chàm hoặc giấy), <main> căn giữa, bề ngang đọc dễ.
 * `centered`: nội dung đứng giữa theo chiều dọc (màn ít nội dung như đặt tên, chọn độ khó).
 */
export function Screen({
  scene = "cham",
  width = "normal",
  centered = false,
  className,
  children,
  ...rest
}: { scene?: Scene; width?: ScreenWidth; centered?: boolean } & ComponentProps<"main">) {
  return (
    <div className={cn("min-h-dvh", scene === "cham" ? "scene-cham" : "scene-giay")}>
      <main className={cn("mx-auto flex min-h-dvh flex-col gap-6 py-8", WIDTH[width], centered && "justify-center py-12", className)} {...rest}>
        {children}
      </main>
    </div>
  );
}

/** Tiêu đề màn: dòng nhỏ phía trên (eyebrow), tiêu đề h1, thông tin phụ bên phải, đoạn mô tả. */
export function ScreenHeader({
  eyebrow,
  title,
  meta,
  children,
  size = "lg",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Thông tin nằm cùng hàng tiêu đề (tên người chơi, độ khó…). */
  meta?: ReactNode;
  /** Đoạn mô tả dưới tiêu đề. */
  children?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <header className="flex flex-col gap-2">
      {eyebrow && <p className="text-sm text-muted">{eyebrow}</p>}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className={cn("font-bold text-balance text-heading", size === "lg" ? "text-3xl" : "text-2xl")}>{title}</h1>
        {meta && <span className="text-sm text-muted">{meta}</span>}
      </div>
      {children && <div className="leading-relaxed">{children}</div>}
    </header>
  );
}

/** Hàng nút cuối màn hoặc cuối khối. */
export function Actions({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap items-center gap-2", className)} {...rest} />;
}

/** Màn chờ nạp nội dung. */
export function LoadingScreen({ label = "Đang mở sách…", scene = "cham" }: { label?: string; scene?: Scene }) {
  return (
    <div className={cn("min-h-dvh", scene === "cham" ? "scene-cham" : "scene-giay")}>
      <main className="flex min-h-dvh items-center justify-center text-muted" role="status">
        {label}
      </main>
    </div>
  );
}
