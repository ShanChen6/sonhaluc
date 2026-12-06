import Image from "next/image";

/** Logo đầy đủ: huy hiệu núi sông + chữ (ảnh Shan tạo, 06/12/2026). Nền trong suốt. */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo.webp"
      alt="Sơn Hà Lục"
      width={1200}
      height={983}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
