import type { Metadata } from "next";
import chapter from "../../../content/chapters/part-1/p1-ch08.json";
import SaBan3D, { type ProtoUnit } from "@/components/thu-3d/SaBan3D";

export const metadata: Metadata = {
  title: "Thử sa bàn 3D · Sơn Hà Lục",
  robots: { index: false, follow: false },
};

// Bản thử 3D (Shan 08/12/2026): Phần I Chương 8 dựng thành sa bàn nghiêng + cảnh giao chiến. Chỉ để xem cảm giác và đo
// tốc độ; không dùng logic trận thật trong src/core. Hình người, thuyền là khối tạm, không phải asset.

const LABEL: Readonly<Record<string, string>> = {
  "ngo-quyen": "Ngô Quyền",
  "thuy-tuong-1": "Thủy tướng",
  "thuy-tuong-2": "Thủy tướng",
  "nguyen-tat-to": "Nguyễn Tất Tố",
  "duong-tam-kha": "Dương Tam Kha",
  "dinh-cong-tru": "Đinh Công Trứ",
  "no-thu": "Nỏ thủ",
  "tham-1": "Thuyền do thám",
  "tham-2": "Thuyền do thám",
  "tham-3": "Thuyền do thám",
  "tuan-bo-1": "Lính tuần Nam Hán",
  "tuan-bo-2": "Cung thủ Nam Hán",
};

const units: ProtoUnit[] = [
  ...chapter.player.map((u) => ({
    id: u.id,
    name: LABEL[u.id] ?? u.id,
    side: "ta" as const,
    x: u.at[0] ?? 0,
    y: u.at[1] ?? 0,
    amphibious: u.moveType === "amphibious",
    lord: u.id === "ngo-quyen",
  })),
  ...chapter.enemies.map((u) => ({
    id: u.id,
    name: LABEL[u.id] ?? u.id,
    side: "dich" as const,
    x: u.at[0] ?? 0,
    y: u.at[1] ?? 0,
    boat: u.unitId === "thuyen-do-tham",
  })),
];

const stakeAreas = Object.entries(chapter.areas)
  .filter(([k]) => k.startsWith("site-"))
  .map(([, a]) => a.rect as [number, number, number, number]);

export default function Page() {
  return (
    <SaBan3D
      title={`Phần I · Chương ${chapter.number}: ${chapter.title}`}
      rows={chapter.map.rows}
      legend={chapter.map.legend}
      units={units}
      stakeAreas={stakeAreas}
    />
  );
}
