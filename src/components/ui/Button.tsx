import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "quiet";
export type ButtonSize = "md" | "lg";

interface Look {
  /** primary: hành động chính của màn (đỏ son). secondary: viền mảnh. quiet: chỉ chữ, cho liên kết phụ. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Giãn hết bề ngang khung chứa. */
  block?: boolean;
}

const VARIANT: Record<ButtonVariant, string> = {
  primary: "border border-gold/70 bg-accent font-semibold text-on-accent hover:bg-accent/85",
  secondary: "border border-line/50 text-ink hover:bg-line/10 hover:border-line/80",
  quiet: "text-muted underline underline-offset-4 hover:text-ink",
};

/** Class của nút, dùng khi phải gắn lên phần tử khác (ví dụ <summary>). */
export function buttonClass({ variant = "primary", size = "md", block = false }: Look = {}, className?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded text-center transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
    size === "lg" ? "px-6 py-2 text-lg" : "px-4 py-2",
    block && "w-full",
    VARIANT[variant],
    className,
  );
}

type ButtonProps = Look & ComponentProps<"button">;

/**
 * Nút bấm chung. Mặc định `type="button"` (tránh nộp form ngoài ý muốn).
 * `data-variant` để useArrowFocus tìm nút chính đầu tiên của màn.
 */
export function Button({ variant = "primary", size, block, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} data-variant={variant} className={buttonClass({ variant, size, block }, className)} {...rest} />;
}

type ButtonLinkProps = Look & ComponentProps<typeof Link>;

/** Liên kết trông như nút (đi tới trang khác). Liên kết ra ngoài hoặc tới API dùng `external`. */
export function ButtonLink({ variant = "primary", size, block, className, ...rest }: ButtonLinkProps) {
  return <Link data-variant={variant} className={buttonClass({ variant, size, block }, className)} {...rest} />;
}

/** Như ButtonLink nhưng là thẻ <a> thường: cho đường dẫn tới API (đăng nhập OAuth) hay trang ngoài. */
export function ButtonAnchor({ variant = "primary", size, block, className, ...rest }: Look & ComponentProps<"a">) {
  return <a data-variant={variant} className={buttonClass({ variant, size, block }, className)} {...rest} />;
}

/** Nút chỉ có biểu tượng/ký hiệu: bắt buộc có `label` cho trình đọc màn hình. */
export function IconButton({ label, className, type = "button", ...rest }: { label: string } & Omit<ComponentProps<"button">, "aria-label">) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-11 items-center justify-center rounded border border-line/50 bg-surface/90 text-xl leading-none text-ink shadow-sm transition-colors duration-150 hover:bg-line/10",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...rest}
    />
  );
}
