// Nạp luật chơi từ content/ (JSON) thành RuleSet cho src/core. Từ M2 thêm kiểm tra bằng schema Zod.

import constants from "../../content/rules/constants.json";
import triangle from "../../content/rules/triangle.json";
import terrainFile from "../../content/terrain/terrain.json";
import weaponFile from "../../content/weapons/weapons.json";
import itemFile from "../../content/items/items.json";
import shopFile from "../../content/shop/shop.json";
import { PROMOTION_ITEMS, type PromotionItem } from "../core/progress/classes";
import type { ShopEntry } from "../core/progress/shop";
import type { ItemDef, RuleSet, Rules, TerrainDef, TriangleClass, WeaponDef } from "../core/types";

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

const ITEMS: Record<string, ItemDef> = Object.fromEntries((itemFile.items as ItemDef[]).map((it) => [it.id, it]));

/** Tra đồ dùng và vũ khí cho đồ ghé được trong trận (`BattleSetup.lootDefs`). */
export const LOOT_DEFS = { items: ITEMS, weapons: WEAPONS };

export function item(id: string): ItemDef {
  const it = ITEMS[id];
  if (!it) throw new Error(`Không có đồ dùng ${id}`);
  return it;
}

interface StockRow {
  id: string;
  price: number;
  /** Bán từ phần nào tới phần nào (mặc định mọi phần). */
  parts?: [number, number];
  /** Chỉ bán từ nửa sau phần. */
  fromHalf?: boolean;
}

export const STOCK: readonly StockRow[] = shopFile.stock as StockRow[];

const kindOf = (id: string): ShopEntry["kind"] => (id === "vat-lieu-ren" ? "material" : id in PROMOTION_ITEMS ? "promotion" : id in ITEMS ? "item" : "weapon");

/** Hàng bán ở chương số `chapter` của phần `part` (phần có `count` chương). */
export function shopFor(part: number, chapter: number, count: number): ShopEntry[] {
  return STOCK.filter((r) => (!r.parts || (r.parts[0] <= part && part <= r.parts[1])) && (!r.fromHalf || chapter > count / 2)).map((r) => ({ id: r.id, kind: kindOf(r.id), price: r.price }));
}

/** Tên hiển thị của một mặt hàng. */
export function goodsName(id: string): string {
  if (id === "vat-lieu-ren") return "Vật liệu rèn";
  if (id in PROMOTION_ITEMS) return PROMOTION_ITEMS[id as PromotionItem];
  if (id in ITEMS) return ITEMS[id]!.name;
  return weapon(id).name;
}
