"use client";

import { useEffect } from "react";

const FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function visible(el: HTMLElement) {
  return el.offsetParent !== null || el.getClientRects().length > 0;
}

/**
 * Màn ngoài trận (chọn chương, chuẩn bị, báo cáo…) chơi được bằng bàn phím mà không cần chuột:
 * mũi tên dời tiêu điểm sang nút trước/sau theo thứ tự trên trang, Enter/Space bấm nút (trình duyệt tự làm).
 * Mỗi lần đổi màn (`screenKey`), tiêu điểm đặt vào nút chính đầu tiên (Button variant primary) để Enter đi tiếp ngay.
 */
export function useArrowFocus(enabled: boolean, screenKey: string) {
  useEffect(() => {
    if (!enabled) return;
    const id = requestAnimationFrame(() => {
      const active = document.activeElement as HTMLElement | null;
      if (active && active !== document.body && document.contains(active)) return;
      const first = [...document.querySelectorAll<HTMLElement>(`main [data-variant="primary"]:not([disabled])`)].find(visible) ?? [...document.querySelectorAll<HTMLElement>(`main ${FOCUSABLE}`)].find(visible);
      first?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [enabled, screenKey]);

  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!delta) return;
      const el = e.target as HTMLElement | null;
      // Ô nhập chữ, ô chọn: để mũi tên làm việc của nó.
      if (el && (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA")) return;
      const all = [...document.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(visible);
      if (!all.length) return;
      e.preventDefault();
      const i = el ? all.indexOf(el) : -1;
      const next = i < 0 ? all[delta > 0 ? 0 : all.length - 1]! : all[(i + delta + all.length) % all.length]!;
      next.focus();
      next.scrollIntoView({ block: "nearest" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}
