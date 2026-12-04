// Thủy triều và cọc ngầm (architecture.md, mục Mô-đun môi trường).
// Bản đồ gốc dùng id "ảo" (ví dụ `stake-field`, `tidal-flat`); mỗi lượt các ô này được thay bằng
// địa hình thật theo con nước. Nước lên: cọc ẩn dưới mặt sông. Nước rút: cọc lộ, thuyền lớn đang
// đứng trên cọc bị mắc (mất máu, không đi được tới khi nước lên lại).

import type { Grid, MoveType } from "../types";

export type Tide = "high" | "low";

export interface TideRule {
  kind: "tide";
  /** Lặp theo lượt, bắt đầu từ `startTurn`. Ví dụ ["high","high","high","low","low"]. */
  pattern: Tide[];
  startTurn: number;
  /** id ô gốc → id địa hình theo con nước. */
  overrides: Record<string, Record<Tide, string>>;
  /** id ô gốc là bãi cọc. */
  trapTile: string;
  /** Nhóm di chuyển bị mắc cọc khi nước rút. */
  trapMoveTypes: MoveType[];
  /** % HP tối đa mất khi mắc cọc. */
  trapDamagePct: number;
}

export function tideAt(rule: TideRule, turn: number): Tide {
  const n = rule.pattern.length;
  const i = (((turn - rule.startTurn) % n) + n) % n;
  return rule.pattern[i] ?? "high";
}

/** Số lượt còn lại tới lần đổi con nước tiếp theo (tính từ `turn`). */
export function turnsUntilChange(rule: TideRule, turn: number): number {
  const now = tideAt(rule, turn);
  for (let d = 1; d <= rule.pattern.length; d++) if (tideAt(rule, turn + d) !== now) return d;
  return Infinity;
}

/** Lưới địa hình thật theo con nước. */
export function tilesFor(rule: TideRule, base: Grid, tide: Tide): string[] {
  return base.tiles.map((id) => rule.overrides[id]?.[tide] ?? id);
}
