"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "./cn";

/**
 * Hộp thoại modal dựng trên <dialog> gốc của trình duyệt: tự giữ tiêu điểm bên trong, Esc để đóng,
 * phần sau lớp phủ không bấm được. `dismissible={false}`: bắt buộc chọn một nút (Esc không đóng).
 * Nút nào cần nhận tiêu điểm đầu tiên thì đặt `autoFocus`.
 */
export function Dialog({
  open,
  title,
  onClose,
  dismissible = true,
  actions,
  className,
  children,
  ...rest
}: {
  open: boolean;
  title: ReactNode;
  onClose?: () => void;
  dismissible?: boolean;
  /** Hàng nút cuối hộp. */
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
  "data-testid"?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        if (dismissible) onClose?.();
      }}
      onClick={(e) => {
        // Bấm ra lớp phủ (ngoài khung) thì đóng, nếu được phép.
        if (dismissible && e.target === e.currentTarget) onClose?.();
      }}
      className={cn(
        "m-auto w-[min(28rem,calc(100%-2rem))] rounded-lg border border-line/40 bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/60",
        className,
      )}
      {...rest}
    >
      {open && (
        <div className="flex flex-col gap-4 p-6">
          <h2 id={titleId} className="text-xl font-bold text-heading">
            {title}
          </h2>
          {children}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}
