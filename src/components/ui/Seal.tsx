import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Dấu ấn đỏ son vuông có một chữ (số La Mã của phần, chữ đầu tính năng). Trang trí: ẩn với trình đọc màn hình. */
export function Seal({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-11 shrink-0 items-center justify-center rounded border-2 border-accent bg-accent/15 text-lg font-bold text-heading", className)}
      {...rest}
    />
  );
}
