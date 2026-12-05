// EXP và lên cấp (combat-spec.md mục "Lên cấp & thăng cấp"). Mọi ngẫu nhiên qua Rng có seed.

import type { Rng } from "../rng";
import type { Rules, Stats, UnitState } from "../types";

export const STAT_KEYS = ["hp", "atk", "def", "res", "dex", "spd", "lck", "mov"] as const satisfies readonly (keyof Stats)[];
/** MOV không tăng theo cấp. */
const GROW_KEYS = STAT_KEYS.filter((k) => k !== "mov");

export type StatGains = Partial<Record<keyof Stats, number>>;

/** EXP cho một giao tranh, nhìn từ phía `me` (đơn vị ta) với đối thủ `foe`. */
export function combatExp(rules: Rules, me: UnitState, foe: UnitState, opts: { hit: boolean; killed: boolean }): number {
  const p = rules.progress;
  const delta = (foe.level ?? 1) - (me.level ?? 1);
  const raw = opts.killed ? p.expKill + p.expKillLevelMult * delta : opts.hit ? p.expHit + delta : p.expMiss;
  return Math.min(p.expMax, Math.max(p.expMin, raw));
}

export interface ExpResult {
  unit: UnitState;
  /** Mỗi phần tử là chỉ số tăng của một lần lên cấp. */
  levelUps: StatGains[];
}

/** Cộng EXP; đủ `expPerLevel` thì lên cấp, mỗi chỉ số tăng 1 với xác suất growth%. HP hiện tại tăng theo HP tối đa. */
export function gainExp(rules: Rules, unit: UnitState, amount: number, rng: Rng): ExpResult {
  const p = rules.progress;
  let level = unit.level ?? 1;
  if (level >= p.maxLevel) return { unit: { ...unit, level, exp: 0 }, levelUps: [] };
  let exp = (unit.exp ?? 0) + amount;
  const stats = { ...unit.stats };
  let hp = unit.hp;
  const levelUps: StatGains[] = [];
  while (exp >= p.expPerLevel && level < p.maxLevel) {
    exp -= p.expPerLevel;
    level += 1;
    const gains: StatGains = {};
    for (const k of GROW_KEYS) {
      if (rng.roll(unit.growth?.[k] ?? 0)) {
        stats[k] += 1;
        gains[k] = 1;
        if (k === "hp") hp += 1;
      }
    }
    levelUps.push(gains);
  }
  if (level >= p.maxLevel) exp = 0;
  return { unit: { ...unit, level, exp, stats, hp }, levelUps };
}

/** Cộng % EXP của Di sản Biên niên (làm tròn xuống). */
export const withExpBonus = (amount: number, bonus = 0): number => Math.floor((amount * (100 + bonus)) / 100);
