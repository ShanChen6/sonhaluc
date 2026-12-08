import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

/** Khung nội dung có viền nhẹ (một đơn vị trong đội hình, một mặt hàng…). `as` đổi thẻ (li trong danh sách). */
export function Card({ as: Tag = "div", compact = false, className, ...rest }: { as?: "div" | "li" | "article"; compact?: boolean } & ComponentProps<"div">) {
  return <Tag className={cn("rounded-lg border border-line/30 bg-raised/60", compact ? "p-2 text-sm" : "p-3", className)} {...(rest as object)} />;
}

/**
 * Một lựa chọn lớn dạng thẻ (chương, độ khó, phần). Cả thẻ là một nút.
 * `status` nằm góc phải dòng tiêu đề (Đã thắng, Khoá…); `disabled` vẫn đọc được tiêu đề.
 */
export function ChoiceCard({
  title,
  description,
  status,
  selected,
  className,
  type = "button",
  ...rest
}: {
  title: ReactNode;
  description?: ReactNode;
  status?: ReactNode;
  /** Lựa chọn đang được chọn (aria-pressed). */
  selected?: boolean;
} & Omit<ComponentProps<"button">, "title" | "children">) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "flex w-full flex-col gap-1 rounded-lg border bg-raised/60 p-4 text-left transition-colors duration-150",
        selected ? "border-accent-text" : "border-line/40 hover:border-accent-text",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        "disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-line/40",
        className,
      )}
      {...rest}
    >
      <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-lg font-semibold">{title}</span>
        {status}
      </span>
      {description && <span className="text-sm text-muted">{description}</span>}
    </button>
  );
}
