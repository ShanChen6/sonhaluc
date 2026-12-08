// Ước lượng số lượt tối thiểu để tới mục tiêu chính của từng chương (đi thẳng, không đánh), so với giới hạn lượt.
// Dùng khi chỉnh giới hạn lượt cho bản đồ lớn: giới hạn nên bằng khoảng 2 lần số lượt đi thẳng cộng thời gian giao tranh.
//   pnpm exec tsx scripts/turns.ts
import "../tests/helpers/content";
import type { Condition } from "../src/core/objectives/objectives";
import { distanceField } from "../src/core/grid/pathfinding";
import { posKey, type Pos } from "../src/core/grid/grid";
import { boardOf } from "../src/core/turn/battle";
import { loadedChapters, loadChapter } from "../src/data/chapters";

function targetsOf(c: Condition, units: Map<string, Pos>, areas: Record<string, Pos[]>): Pos[] {
  switch (c.type) {
    case "defeat-unit":
      return units.has(c.unitId) ? [units.get(c.unitId)!] : [];
    case "reach-tile":
    case "units-in-area":
    case "area-reached":
      return areas[c.area] ?? [];
    case "all":
    case "any":
      return c.of.flatMap((x) => targetsOf(x, units, areas));
    default:
      return [];
  }
}

for (const def of loadedChapters()) {
  const loaded = loadChapter(def.id, {});
  const s = loaded.initial();
  const units = new Map(s.units.map((u) => [u.id, u.pos] as [string, Pos]));
  const goal = targetsOf(def.objectives.primary.condition, units, loaded.setup.areas ?? {});
  const players = s.units.filter((u) => u.faction === "player" && !u.structure && !u.passive);
  if (!goal.length || !players.length) {
    console.log(`${def.id.padEnd(9)} (không có đích đo được)  giới hạn ${def.turnLimit}`);
    continue;
  }
  const lord = players.find((u) => u.isProtected) ?? players[0]!;
  // Không tính quân chặn đường: chỉ địa hình.
  const field = distanceField(boardOf(loaded.setup, s), loaded.setup.set, { ...lord }, goal);
  const d = field.get(posKey(lord.pos));
  const turns = d === undefined ? "∞" : String(Math.ceil(d / lord.stats.mov));
  console.log(`${def.id.padEnd(9)} đi thẳng ${turns.padStart(2)} lượt (${lord.id})  giới hạn ${String(def.turnLimit).padStart(2)}  ${def.map.rows[0]!.length}×${def.map.rows.length}`);
}
