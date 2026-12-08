import type { Metadata } from "next";
import Link from "next/link";
import ch01 from "../../../content/chapters/part-1/p1-ch01.json";
import ch08 from "../../../content/chapters/part-1/p1-ch08.json";
import terrainFile from "../../../content/terrain/terrain.json";
import partUnits from "../../../content/units/part-1.json";
import enemyUnits from "../../../content/units/enemies-part-1.json";
import SaBan3D, { type ProtoUnit, type TerrainInfo } from "@/components/thu-3d/SaBan3D";

export const metadata: Metadata = {
  title: "Thử sa bàn 3D · Sơn Hà Lục",
  robots: { index: false, follow: false },
};

// Bản thử 3D (Shan 08/12/2026): một chương Phần I dựng thành sa bàn nghiêng + cảnh giao chiến. Mở thẳng trang này,
// không cần chơi tới chương. Mặc định Chương 1; ?chuong=8 là Bạch Đằng (có thủy triều, cọc). Chỉ để xem cảm giác và đo
// tốc độ; không dùng logic trận thật trong src/core. Hình người, thuyền là khối tạm, không phải asset.

interface RawUnit {
  id: string;
  unitId: string;
  at: number[];
  moveType?: string;
}
interface RawChapter {
  number: number;
  title: string;
  map: { rows: string[]; legend: Record<string, string> };
  player: RawUnit[];
  enemies: RawUnit[];
  areas?: Record<string, { rect?: number[] }>;
}

const CHAPTERS: Record<string, RawChapter> = { "1": ch01 as RawChapter, "8": ch08 as RawChapter };

const LABEL: Readonly<Record<string, string>> = {
  "ngo-quyen": "Ngô Quyền",
  "huong-binh-duong-lam": "Hương binh Đường Lâm",
  "thuy-tuong-ven-song": "Thủy tướng",
  "nguyen-tat-to": "Nguyễn Tất Tố",
  "duong-tam-kha": "Dương Tam Kha",
  "dinh-cong-tru": "Đinh Công Trứ",
  "no-thu-ai-chau": "Nỏ thủ",
  "thuyen-do-tham": "Thuyền do thám",
  "linh-tuan-nam-han": "Lính tuần Nam Hán",
  "cung-tuan-nam-han": "Cung thủ Nam Hán",
  "linh-don": "Lính đồn",
  "cung-thu-don": "Cung thủ đồn",
  "linh-dao-don": "Lính đao đồn",
  "linh-khien-don": "Lính khiên đồn",
  "chi-huy-canh-gac": "Chỉ huy canh gác",
  "hao-truong-duong-lam": "Hào trưởng",
};

// Kiểu di chuyển và số bước lấy từ dữ liệu quân thật (content/units), chi phí ô từ content/terrain.
const DEFS = new Map<string, { moveType: string; mov: number }>(
  [...partUnits.units, ...enemyUnits.units].map((u) => [u.id, { moveType: u.moveType, mov: u.stats.mov }]),
);
const TERRAIN: Record<string, TerrainInfo> = Object.fromEntries(
  terrainFile.terrain.map((t) => [
    t.id,
    { name: t.name, moveCost: t.moveCost as Record<string, number | null>, avoid: t.avoid ?? 0, defBonus: t.defBonus ?? 0 },
  ]),
);
const def = (unitId: string) => DEFS.get(unitId) ?? { moveType: "foot", mov: 5 };

const toUnits = (c: RawChapter): ProtoUnit[] => [
  ...c.player.map((u) => ({
    id: u.id,
    name: LABEL[u.unitId] ?? u.unitId,
    side: "ta" as const,
    x: u.at[0] ?? 0,
    y: u.at[1] ?? 0,
    lord: u.id === "ngo-quyen",
    ...def(u.unitId),
    ...(u.moveType ? { moveType: u.moveType } : {}),
  })),
  ...c.enemies.map((u) => ({
    id: u.id,
    name: LABEL[u.unitId] ?? u.unitId,
    side: "dich" as const,
    x: u.at[0] ?? 0,
    y: u.at[1] ?? 0,
    ...def(u.unitId),
  })),
];

export default async function Page({ searchParams }: { searchParams: Promise<{ chuong?: string }> }) {
  const key = (await searchParams).chuong === "8" ? "8" : "1";
  const chapter = CHAPTERS[key]!;
  const stakeAreas = Object.entries(chapter.areas ?? {})
    .filter(([k, a]) => k.startsWith("site-") && a.rect)
    .map(([, a]) => a.rect as [number, number, number, number]);
  return (
    <SaBan3D
      key={key}
      title={`Phần I · Chương ${chapter.number}: ${chapter.title}`}
      rows={chapter.map.rows}
      legend={chapter.map.legend}
      units={toUnits(chapter)}
      stakeAreas={stakeAreas}
      terrain={TERRAIN}
      navLinks={
        <nav aria-label="Chọn chương thử" className="flex gap-2 text-sm">
          {Object.entries(CHAPTERS).map(([k, c]) => (
            <Link
              key={k}
              href={`/thu-3d?chuong=${k}`}
              aria-current={k === key ? "page" : undefined}
              className="flex min-h-11 items-center rounded border border-vien-dong px-3 text-tren-go hover:border-vang-khung aria-[current=page]:border-vang-khung aria-[current=page]:text-vang-nhat"
            >
              Chương {c.number}
            </Link>
          ))}
        </nav>
      }
    />
  );
}
