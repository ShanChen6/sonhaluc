import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

/** Đoạn ghi chú nổi bật có gạch đỏ son bên trái (ghi chú lịch sử, trang Thư viện mới, lỗi). */
export function Callout({ title, className, children, ...rest }: { title?: ReactNode } & Omit<ComponentProps<"div">, "title">) {
  return (
    <div className={cn("rounded-r border-l-4 border-accent bg-raised/70 p-3 text-sm leading-relaxed", className)} {...rest}>
      {title && <p className="mb-1 font-semibold text-heading">{title}</p>}
      {children}
    </div>
  );
}
