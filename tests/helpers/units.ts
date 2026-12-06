import { gridFromRows } from "../../src/core/grid/grid";
import type { BattleSetup } from "../../src/core/turn/battle";
import type { Faction, Stats, UnitState, WeaponDef } from "../../src/core/types";
import { RULESET, weapon } from "../../src/data/rules";

export const LEGEND: Record<string, string> = {
  ".": "plain",
  f: "forest",
  h: "hill",
  M: "mountain",
  s: "swamp",
  w: "shallow-water",
  R: "river",
  v: "village",
  F: "fort",
  r: "reeds",
};

export const baseStats = (over: Partial<Stats> = {}): Stats => ({ hp: 20, atk: 6, def: 3, res: 1, dex: 5, spd: 5, lck: 2, mov: 5, ...over });

export function mkUnit(
  id: string,
  faction: Faction,
  pos: [number, number],
  opts: Partial<Omit<UnitState, "id" | "faction" | "pos" | "stats" | "weapon">> & { stats?: Partial<Stats>; weaponId?: string; weapon?: WeaponDef } = {},
): UnitState {
  const w = opts.weapon ?? weapon(opts.weaponId ?? "kiem-sat");
  const stats = baseStats(opts.stats);
  const rest = { ...opts };
  delete rest.stats;
  delete rest.weaponId;
  delete rest.weapon;
  return {
    name: id,
    archetypes: [],
    moveType: "foot",
    hp: stats.hp,
    durability: w.durability,
    acted: false,
    ...rest,
    id,
    faction,
    pos,
    stats,
    weapon: w,
  };
}

export function mkSetup(rows: string[], victory: BattleSetup["victory"] = { type: "defeat-all" }, turnLimit?: number): BattleSetup {
  return { grid: gridFromRows(rows, LEGEND), set: RULESET, victory, turnLimit };
}

export const OPEN_5X5 = [".....", ".....", ".....", ".....", "....."];
