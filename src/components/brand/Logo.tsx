import Image from "next/image";

/** Logo đầy đủ (sách bản đồ + chữ). Chữ trong SVG đã đổi thành path nên không phụ thuộc font. */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo.svg"
      alt="Sơn Hà Lục"
      width={880}
      height={650}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
