// Nạp luật chơi từ content/ (JSON) thành RuleSet cho src/core. Từ M2 thêm kiểm tra bằng schema Zod.

import constants from "../../content/rules/constants.json";
import triangle from "../../content/rules/triangle.json";
import terrainFile from "../../content/terrain/terrain.json";
import weaponFile from "../../content/weapons/weapons.json";
import type { RuleSet, Rules, TerrainDef, TriangleClass, WeaponDef } from "../core/types";

export const RULESET: RuleSet = {
  rules: constants as unknown as Rules,
  terrain: Object.fromEntries((terrainFile.terrain as TerrainDef[]).map((t) => [t.id, t])),
  triangle: triangle.pairs as [TriangleClass, TriangleClass][],
};

const WEAPONS: Record<string, WeaponDef> = Object.fromEntries((weaponFile.weapons as WeaponDef[]).map((w) => [w.id, w]));

export function weapon(id: string): WeaponDef {
  const w = WEAPONS[id];
  if (!w) throw new Error(`Không có vũ khí ${id}`);
  return w;
}
