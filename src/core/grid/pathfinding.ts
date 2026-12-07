import type { Grid, RuleSet, UnitState } from "../types";
import { inBounds, key, manhattan, moveCost, neighbors, posKey, stepCost, terrainAt, unKey, type Pos } from "./grid";

export interface Reach {
  /** Chi phí tới từng ô đứng được (đã trừ ô có đơn vị khác). */
  cost: Map<number, number>;
  /** Ô trước đó trên đường đi ngắn nhất, để vẽ đường và hoạt cảnh. */
  prev: Map<number, number>;
}

function occupancy(units: readonly UnitState[]): Map<number, UnitState> {
  const m = new Map<number, UnitState>();
  for (const u of units) if (u.hp > 0 && !u.aboard) m.set(posKey(u.pos), u);
  return m;
}

/**
 * Vùng đi của `mover` (Dijkstra theo chi phí địa hình).
 * Đi xuyên qua đồng đội được, không xuyên qua địch; không dừng trên ô đã có người.
 */
/** Số ô đi được: chỉ số Đi + thưởng, trừ phần chậm lại vì chở quân (thuyền), tối thiểu 1. */
export function moveBudget(set: RuleSet, units: readonly UnitState[], mover: UnitState): number {
  if (mover.stuck) return 0;
  const base = mover.stats.mov + (mover.movBonus ?? 0);
  const load = units.filter((u) => u.aboard === mover.id && u.hp > 0).length;
  return load ? Math.max(1, base - load * (set.rules.boarding?.movPenalty ?? 1)) : base;
}

export function reachable(grid: Grid, set: RuleSet, units: readonly UnitState[], mover: UnitState, budget = moveBudget(set, units, mover)): Reach {
  const occ = occupancy(units);
  const best = new Map<number, number>();
  const prev = new Map<number, number>();
  const start = posKey(mover.pos);
  best.set(start, 0);
  // Bản đồ nhỏ (≤ vài trăm ô): hàng đợi mảng sắp xếp là đủ, không cần heap.
  const queue: [number, number][] = [[0, start]];
  while (queue.length > 0) {
    queue.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const [c, k] = queue.shift()!;
    if (c > (best.get(k) ?? Infinity)) continue;
    const [x, y] = unKey(k);
    for (const [nx, ny] of neighbors(grid, x, y)) {
      const step = stepCost(grid, set, x, y, nx, ny, mover.moveType);
      if (step === null) continue;
      const nk = key(nx, ny);
      const other = occ.get(nk);
      if (other && other.faction !== mover.faction) continue;
      const nc = c + step;
      if (nc > budget || nc >= (best.get(nk) ?? Infinity)) continue;
      best.set(nk, nc);
      prev.set(nk, k);
      queue.push([nc, nk]);
    }
  }
  const cost = new Map<number, number>();
  for (const [k, c] of best) {
    const other = occ.get(k);
    if (!other || other.id === mover.id) cost.set(k, c);
  }
  return { cost, prev };
}

/** Đường đi từ vị trí hiện tại tới `to` (gồm cả hai đầu), hoặc null nếu không tới được. */
export function pathTo(reach: Reach, from: Pos, to: Pos): Pos[] | null {
  const target = posKey(to);
  if (!reach.cost.has(target)) return null;
  const start = posKey(from);
  const path: Pos[] = [];
  let k: number | undefined = target;
  while (k !== undefined) {
    path.push(unKey(k));
    if (k === start) break;
    k = reach.prev.get(k);
  }
  return path.reverse();
}

/** Các ô nằm trong tầm vũ khí khi đứng ở `from`. */
export function tilesInRange(grid: Grid, from: Pos, range: readonly [number, number]): Pos[] {
  const [min, max] = range;
  const out: Pos[] = [];
  for (let dy = -max; dy <= max; dy++) {
    for (let dx = -max; dx <= max; dx++) {
      const d = Math.abs(dx) + Math.abs(dy);
      if (d < min || d > max) continue;
      const x = from[0] + dx;
      const y = from[1] + dy;
      if (inBounds(grid, x, y)) out.push([x, y]);
    }
  }
  return out;
}

export const inRange = (from: Pos, to: Pos, range: readonly [number, number]): boolean => {
  const d = manhattan(from, to);
  return d >= range[0] && d <= range[1];
};

/** Vùng đánh: mọi ô bị đe dọa khi đi xong rồi đánh (không gồm ô đứng được). */
export function attackTiles(grid: Grid, reach: Reach, range: readonly [number, number]): Set<number> {
  const out = new Set<number>();
  for (const k of reach.cost.keys()) {
    for (const p of tilesInRange(grid, unKey(k), range)) out.add(posKey(p));
  }
  return out;
}

/**
 * Bản đồ khoảng cách (theo chi phí di chuyển của `mover`) tới ô gần nhất trong `targets`,
 * bỏ qua đơn vị đứng chắn. AI dùng để tiến về phía địch khi chưa đánh tới.
 */
export function distanceField(grid: Grid, set: RuleSet, mover: UnitState, targets: readonly Pos[]): Map<number, number> {
  const dist = new Map<number, number>();
  const queue: [number, number][] = [];
  for (const t of targets) {
    dist.set(posKey(t), 0);
    queue.push([0, posKey(t)]);
  }
  while (queue.length > 0) {
    queue.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const [c, k] = queue.shift()!;
    if (c > (dist.get(k) ?? Infinity)) continue;
    const [x, y] = unKey(k);
    // Đi ngược: chi phí bước từ (nx, ny) vào (x, y) là chi phí của ô (x, y).
    const here = moveCost(terrainAt(grid, set, x, y), mover.moveType);
    const step = c === 0 ? 1 : here;
    if (step === null) continue;
    for (const [nx, ny] of neighbors(grid, x, y)) {
      if (moveCost(terrainAt(grid, set, nx, ny), mover.moveType) === null) continue;
      const nk = key(nx, ny);
      const nc = c + step;
      if (nc >= (dist.get(nk) ?? Infinity)) continue;
      dist.set(nk, nc);
      queue.push([nc, nk]);
    }
  }
  return dist;
}
