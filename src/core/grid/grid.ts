import type { Dir, Grid, MoveType, RuleSet, TerrainDef, UnitState } from "../types";

export type Pos = [number, number];

export const key = (x: number, y: number): number => y * 100_000 + x;
export const posKey = (p: Pos): number => key(p[0], p[1]);
export const unKey = (k: number): Pos => [k % 100_000, Math.floor(k / 100_000)];

export function inBounds(grid: Grid, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < grid.width && y < grid.height;
}

export function terrainAt(grid: Grid, set: RuleSet, x: number, y: number): TerrainDef {
  const id = grid.tiles[y * grid.width + x];
  const t = id === undefined ? undefined : set.terrain[id];
  if (!t) throw new Error(`Không có địa hình ở (${x}, ${y}): ${id}`);
  return t;
}

/** Chi phí bước vào ô; null = không đi được. */
export function moveCost(terrain: TerrainDef, moveType: MoveType): number | null {
  const c = terrain.moveCost[moveType];
  return c === undefined ? null : c;
}

export const DIR_STEP: Record<Dir, Pos> = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
export const OPPOSITE: Record<Dir, Dir> = { N: "S", S: "N", E: "W", W: "E" };

export const isBoatType = (m: MoveType): boolean => m === "boat-light" || m === "boat-heavy";

/** Ô nước (sông, nước nông, bãi cọc…); bến đò không tính. */
export const isWaterTile = (t: TerrainDef): boolean => t.tags.includes("water") && t.id !== "ferry";

/** Người (không phải thuyền) đang đứng dưới nước ở ô `t`. */
/** Đứng dưới nước mà không phải thuyền (người bơi hoặc thú nước). */
export const inWater = (u: UnitState, t: TerrainDef): boolean => !isBoatType(u.moveType) && !u.structure && !u.aboard && isWaterTile(t);
/** Người đang bơi: chịu phạt né, đỡ và không phản đòn. Thú nước (`aquatic`) ở trong nhà của nó, không bị phạt. */
export const swimmingIn = (u: UnitState, t: TerrainDef): boolean => u.moveType !== "aquatic" && inWater(u, t);

/**
 * Chi phí bước từ (x, y) sang ô kề `to` có tính dòng chảy: trên ô nước, xuôi dòng bớt `step`, ngược dòng thêm `step`
 * (tối thiểu 1). null = không đi được.
 */
export function stepCost(grid: Grid, set: RuleSet, x: number, y: number, nx: number, ny: number, moveType: MoveType): number | null {
  const t = terrainAt(grid, set, nx, ny);
  const c = moveCost(t, moveType);
  if (c === null || !grid.current || !isWaterTile(t)) return c;
  const [dx, dy] = DIR_STEP[grid.current];
  const k = set.rules.naval?.currentStep ?? 1;
  if (nx - x === dx && ny - y === dy) return Math.max(1, c - k);
  if (nx - x === -dx && ny - y === -dy) return c + k;
  return c;
}

export const manhattan = (a: Pos, b: Pos): number => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

export function neighbors(grid: Grid, x: number, y: number): Pos[] {
  const out: Pos[] = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
    const nx = x + dx;
    const ny = y + dy;
    if (inBounds(grid, nx, ny)) out.push([nx, ny]);
  }
  return out;
}

/** Dựng lưới từ các hàng ký tự và bảng ký tự → id địa hình (tiện cho test và bản đồ dựng tay). */
export function gridFromRows(rows: string[], legend: Record<string, string>): Grid {
  const height = rows.length;
  const width = rows[0]?.length ?? 0;
  const tiles: string[] = [];
  rows.forEach((row, y) => {
    if (row.length !== width) throw new Error(`Hàng ${y} dài ${row.length}, cần ${width}`);
    for (const ch of row) {
      const id = legend[ch];
      if (!id) throw new Error(`Ký tự bản đồ lạ: "${ch}"`);
      tiles.push(id);
    }
  });
  return { width, height, tiles };
}
