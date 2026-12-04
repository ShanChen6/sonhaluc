// Sĩ khí và Lương thảo (combat-spec.md). Hàm thuần: nhận giá trị cũ, trả giá trị mới.

import { terrainAt } from "../grid/grid";
import type { Grid, MoraleEvent, RuleSet, UnitState } from "../types";

export function applyMorale(set: RuleSet, value: number, event: MoraleEvent): number {
  return Math.min(100, Math.max(0, value + set.rules.morale.events[event]));
}

export function upkeepOf(set: RuleSet, u: UnitState): number {
  const t = u.weapon.type === "siege" || u.weapon.type === "firearm" ? "siege" : u.moveType;
  return set.rules.supply.upkeep[t];
}

/** Lương thảo tiêu hao đầu lượt: Σ upkeep × hệ số địa hình, làm tròn. */
export function supplyCost(grid: Grid, set: RuleSet, units: readonly UnitState[]): number {
  let total = 0;
  for (const u of units) {
    if (u.hp <= 0) continue;
    const t = terrainAt(grid, set, u.pos[0], u.pos[1]);
    total += upkeepOf(set, u) * (t.supplyCostMult ?? 1);
  }
  return Math.round(total);
}

export interface SupplyTick {
  supply: number;
  used: number;
  penalty: number;
  /** true nếu lượt này thiếu lương (bị phạt Sĩ khí). */
  starved: boolean;
}

/** Trừ Lương thảo đầu lượt. Thiếu thì về 0, tăng mức phạt ATK/DEF (tối đa) và báo để trừ Sĩ khí. */
export function tickSupply(set: RuleSet, supply: number, penalty: number, cost: number): SupplyTick {
  const s = set.rules.supply;
  if (supply >= cost && supply - cost > 0) return { supply: supply - cost, used: cost, penalty: 0, starved: false };
  if (supply >= cost) return { supply: 0, used: cost, penalty, starved: false };
  return {
    supply: 0,
    used: supply,
    penalty: Math.min(s.outOfSupplyPenaltyMax, penalty + s.outOfSupplyPenaltyPerTurn),
    starved: true,
  };
}
