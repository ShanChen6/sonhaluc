import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn";

/**
 * Một khối có tiêu đề trong màn (Đội hình, Cửa hàng…). Tự nối aria-labelledby với tiêu đề
 * để trình đọc màn hình gọi đúng tên vùng.
 */
export function Section({
  title,
  description,
  level = 2,
  boxed = false,
  tone = "default",
  className,
  children,
  ...rest
}: {
  title: ReactNode;
  description?: ReactNode;
  level?: 2 | 3;
  /** Bọc khung viền (khối nổi bật như "Trận đang dở"). */
  boxed?: boolean;
  tone?: "default" | "accent";
} & Omit<ComponentProps<"section">, "title">) {
  const id = useId();
  const H = level === 2 ? "h2" : "h3";
  return (
    <section
      aria-labelledby={id}
      className={cn("flex flex-col gap-2", boxed && "rounded-lg border bg-raised/60 p-4", boxed && (tone === "accent" ? "border-accent-text" : "border-line/35"), className)}
      {...rest}
    >
      <H id={id} className={cn("font-semibold text-heading", level === 2 ? "text-xl" : "text-lg")}>
        {title}
      </H>
      {description && <p className="text-sm text-muted">{description}</p>}
      {children}
    </section>
  );
}
