"use client";

import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "./cn";

export interface Tab<V extends string> {
  value: V;
  label: ReactNode;
  testId?: string;
}

/**
 * Thanh tab theo mẫu WAI-ARIA: mũi tên trái/phải đổi tab, Home/End về đầu/cuối,
 * chỉ tab đang chọn nằm trong thứ tự Tab. Nội dung tab đặt trong `children` (một tabpanel).
 */
export function Tabs<V extends string>({
  label,
  tabs,
  value,
  onChange,
  children,
  className,
}: {
  /** Tên của nhóm tab cho trình đọc màn hình. */
  label: string;
  tabs: Tab<V>[];
  value: V;
  onChange: (v: V) => void;
  children: ReactNode;
  className?: string;
}) {
  const base = useId();
  const list = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.value === value);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    // Chặn useArrowFocus (dời tiêu điểm cả trang) khi đang ở trong thanh tab.
    e.stopPropagation();
    const t = tabs[(next + tabs.length) % tabs.length]!;
    onChange(t.value);
    list.current?.querySelector<HTMLElement>(`[data-tab="${t.value}"]`)?.focus();
  };
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div ref={list} role="tablist" aria-label={label} className="flex gap-1 border-b border-line/40" onKeyDown={onKey}>
        {tabs.map((t) => {
          const on = t.value === value;
          return (
            <button
              key={t.value}
              type="button"
              role="tab"
              id={`${base}-tab-${t.value}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              data-tab={t.value}
              data-testid={t.testId}
              onClick={() => onChange(t.value)}
              className={cn(
                "-mb-px min-h-11 rounded-t border-b-2 px-4 font-semibold transition-colors duration-150",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                on ? "border-accent-text text-heading" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${value}`}>
        {children}
      </div>
    </div>
  );
}
