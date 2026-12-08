/** Liên kết "Bỏ qua tới nội dung": ẩn cho tới khi được Tab tới. Đặt đầu trang có thanh điều hướng. */
export function SkipLink({ href = "#noi-dung", children = "Bỏ qua tới nội dung" }: { href?: string; children?: React.ReactNode }) {
  return (
    <a
      href={href}
      className="sr-only rounded bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus-visible:outline-2 focus-visible:outline-focus"
    >
      {children}
    </a>
  );
}
