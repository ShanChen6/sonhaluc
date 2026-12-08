import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn";

const CONTROL =
  "min-h-11 rounded border border-line/50 bg-raised px-3 py-2 text-ink placeholder:text-muted/80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus aria-invalid:border-accent-text";

/**
 * Ô nhập chữ có nhãn luôn hiện, gợi ý dưới ô và lỗi ngay tại ô (role="alert").
 * Lỗi thay chỗ gợi ý để bố cục không nhảy.
 */
export function TextField({
  label,
  hint,
  error,
  className,
  id,
  ...rest
}: { label: ReactNode; hint?: ReactNode; error?: ReactNode } & ComponentProps<"input">) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = `${inputId}-note`;
  const note = error ?? hint;
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={inputId} className="font-semibold">
        {label}
      </label>
      <input id={inputId} className={CONTROL} aria-invalid={error ? true : undefined} aria-describedby={note ? noteId : undefined} {...rest} />
      {note && (
        <p id={noteId} className={cn("text-sm", error ? "text-accent-text" : "text-muted")} role={error ? "alert" : undefined}>
          {note}
        </p>
      )}
    </div>
  );
}

export interface Option {
  value: string;
  label: string;
}

/**
 * Ô chọn có nhãn. `inline`: nhãn bên trái (hàng "Ô 1 ▸ …"). `hideLabel`: nhãn chỉ cho trình đọc màn hình.
 */
export function SelectField({
  label,
  options,
  inline = false,
  hideLabel = false,
  className,
  id,
  ...rest
}: { label: ReactNode; options: Option[]; inline?: boolean; hideLabel?: boolean } & ComponentProps<"select">) {
  const auto = useId();
  const selectId = id ?? auto;
  return (
    <div className={cn("flex gap-2", inline ? "flex-wrap items-center" : "flex-col gap-1", className)}>
      <label htmlFor={selectId} className={cn(hideLabel ? "sr-only" : inline ? "min-w-16 text-sm text-muted" : "font-semibold")}>
        {label}
      </label>
      <select id={selectId} className={cn(CONTROL, "px-2", inline && "flex-1")} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * Ô chọn dùng như menu hành động: hiện `placeholder` ("Đổi vũ khí…"), chọn một mục thì gọi `onPick`
 * rồi trở về placeholder. `label` là tên cho trình đọc màn hình.
 */
export function ActionSelect({
  label,
  placeholder,
  options,
  onPick,
  className,
  ...rest
}: { label: string; placeholder: string; options: Option[]; onPick: (value: string) => void } & Omit<ComponentProps<"select">, "value" | "onChange">) {
  return (
    <select aria-label={label} className={cn(CONTROL, "px-2", className)} value="" onChange={(e) => e.target.value !== "" && onPick(e.target.value)} {...rest}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
