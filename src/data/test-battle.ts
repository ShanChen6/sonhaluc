// Trận thử của M1: bản đồ dựng tay để kiểm chứng lõi chiến đấu. Không phải chương lịch sử nào,
// nên các đơn vị chỉ mang tên binh chủng (không gán nhân vật lịch sử vào trận không có thật).

import { createBattle, type BattleSetup, type BattleState } from "../core/turn/battle";
import { gridFromRows } from "../core/grid/grid";
import type { Archetype, Behavior, Faction, MoveType, Stats, UnitState } from "../core/types";
import { RULESET, weapon } from "./rules";

const LEGEND: Record<string, string> = {
  ".": "plain",
  "=": "road",
  f: "forest",
  h: "hill",
  M: "mountain",
  s: "swamp",
  w: "shallow-water",
  R: "river",
  v: "village",
  F: "fort",
};

// 14 × 10. Phe ta xuất phát góc trái dưới, đồn địch góc phải trên.
const ROWS = [
  "..ff..hhM..fFF",
  ".fff...hM..fFF",
  "..f.....=====.",
  "...ww...=..f..",
  "v..wRRR.=..ff.",
  "...wRRR.=.....",
  "..hhwwR==..s..",
  "..h...=....ss.",
  ".==========...",
  "v.......f...hh",
];

function stats(hp: number, atk: number, def: number, res: number, dex: number, spd: number, lck: number, mov: number): Stats {
  return { hp, atk, def, res, dex, spd, lck, mov };
}

interface Spec {
  id: string;
  name: string;
  label: string;
  faction: Faction;
  archetypes: Archetype[];
  moveType?: MoveType;
  stats: Stats;
  weaponId: string;
  pos: [number, number];
  isProtected?: boolean;
  isAvatar?: boolean;
  isBoss?: boolean;
  behavior?: Behavior;
  guardArea?: [number, number][];
}

function unit(s: Spec): UnitState {
  const w = weapon(s.weaponId);
  return {
    id: s.id,
    name: s.name,
    label: s.label,
    faction: s.faction,
    archetypes: s.archetypes,
    moveType: s.moveType ?? "foot",
    stats: s.stats,
    hp: s.stats.hp,
    weapon: w,
    durability: w.durability,
    pos: s.pos,
    acted: false,
    isProtected: s.isProtected,
    isAvatar: s.isAvatar,
    isBoss: s.isBoss,
    behavior: s.behavior,
    guardArea: s.guardArea,
  };
}

function area(x0: number, y0: number, x1: number, y1: number): [number, number][] {
  const out: [number, number][] = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y]);
  return out;
}

const FORT_AREA = area(9, 0, 13, 4);

export const TEST_UNITS: UnitState[] = [
  unit({ id: "quan-su", name: "Quân sư", label: "QS", faction: "player", archetypes: ["tactician"], stats: stats(18, 4, 3, 6, 7, 7, 8, 5), weaponId: "quat-lenh", pos: [1, 8], isProtected: true, isAvatar: true }),
  unit({ id: "chu-tuong", name: "Chủ tướng", label: "Tướng", faction: "player", archetypes: ["lord"], stats: stats(24, 7, 5, 2, 7, 8, 6, 5), weaponId: "kiem-sat", pos: [2, 8], isProtected: true }),
  unit({ id: "giao-binh", name: "Giáo binh", label: "Giáo", faction: "player", archetypes: ["vanguard"], stats: stats(22, 7, 6, 1, 5, 5, 3, 5), weaponId: "giao-sat", pos: [3, 7] }),
  unit({ id: "ky-binh", name: "Kỵ binh", label: "Kỵ", faction: "player", archetypes: ["flanker"], moveType: "cavalry", stats: stats(21, 7, 5, 1, 6, 9, 4, 7), weaponId: "giao-ky", pos: [1, 9] }),
  unit({ id: "cung-thu", name: "Cung thủ", label: "Cung", faction: "player", archetypes: ["ranged"], stats: stats(17, 6, 3, 2, 8, 6, 4, 5), weaponId: "cung-go", pos: [0, 7] }),

  unit({ id: "linh-giao-1", name: "Lính giáo", label: "Giáo", faction: "enemy", archetypes: ["vanguard"], stats: stats(18, 6, 4, 0, 4, 4, 1, 5), weaponId: "giao-sat", pos: [8, 6], behavior: "charge" }),
  unit({ id: "linh-dao-1", name: "Lính đao", label: "Đao", faction: "enemy", archetypes: ["vanguard"], stats: stats(19, 7, 4, 0, 3, 4, 1, 5), weaponId: "dao-phu", pos: [9, 7], behavior: "charge" }),
  unit({ id: "ky-dich", name: "Kỵ binh địch", label: "Kỵ", faction: "enemy", archetypes: ["flanker"], moveType: "cavalry", stats: stats(19, 7, 4, 0, 5, 7, 2, 7), weaponId: "giao-ky", pos: [12, 5], behavior: "in-range" }),
  unit({ id: "cung-dich", name: "Cung thủ địch", label: "Cung", faction: "enemy", archetypes: ["ranged"], stats: stats(15, 5, 2, 1, 6, 5, 1, 5), weaponId: "cung-go", pos: [11, 3], behavior: "guard-area", guardArea: FORT_AREA }),
  unit({ id: "linh-gac", name: "Lính gác đồn", label: "Gác", faction: "enemy", archetypes: ["wall"], stats: stats(20, 6, 6, 0, 4, 3, 1, 4), weaponId: "giao-sat", pos: [11, 2], behavior: "guard-area", guardArea: FORT_AREA }),
  unit({ id: "chi-huy", name: "Chỉ huy đồn", label: "Huy", faction: "enemy", archetypes: ["lord"], stats: stats(26, 8, 6, 2, 6, 5, 3, 4), weaponId: "kiem-sat", pos: [12, 0], isBoss: true, behavior: "hold" }),
];

export const TEST_SETUP: BattleSetup = {
  grid: gridFromRows(ROWS, LEGEND),
  set: RULESET,
  victory: { type: "defeat-unit", unitId: "chi-huy" },
  turnLimit: 20,
};

export function newTestBattle(seed = 2026): BattleState {
  return createBattle(TEST_UNITS, { seed, morale: RULESET.rules.morale.start, playerSupply: 120 });
}
