// Binh chủng và thăng cấp (GDD mục 3.3, combat-spec.md mục "Lên cấp & thăng cấp").

import type { Stats, WeaponType } from "../types";

/** Vật phẩm thăng cấp (cay-thang-cap.md mục 1.1). */
export const PROMOTION_ITEMS = {
  "binh-phu": "Binh Phù",
  "chien-ma-lenh": "Chiến Mã Lệnh",
  "an-trien": "Ấn Triện",
  "thien-menh-an": "Thiên Mệnh Ấn",
} as const;
export type PromotionItem = keyof typeof PROMOTION_ITEMS;

export interface PromotionPath {
  classId: string;
  minLevel: number;
  /** "cleared:<id chương>" (thăng theo cốt truyện). */
  requires?: string;
  item?: PromotionItem;
  /** Chỉ những nhân vật này (id UnitDef) được đi nhánh này; thiếu thì ai cũng được. */
  units?: string[];
}

export interface ClassDef {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
  weaponTypes: WeaponType[];
  /** Các nhánh thăng cấp (thiết kế 10 phần: thường hai nhánh). `item`: vật phẩm tiêu hao khi thăng. */
  promotesTo?: PromotionPath[];
  /** Chỉ số cộng thêm khi thăng lên binh chủng này. */
  promotionBonus?: Partial<Stats>;
}

/** Điều kiện cốt truyện đã thỏa chưa. Hiện chỉ có dạng "cleared:<id chương>". */
export function requirementMet(req: string | undefined, cleared: ReadonlySet<string>): boolean {
  if (!req) return true;
  const [kind, arg] = req.split(":");
  return kind === "cleared" && !!arg && cleared.has(arg);
}

/** Các nhánh thăng được ngay: đủ cấp, đủ điều kiện cốt truyện và có vật phẩm (nếu cần). */
export function promotionTargets(cls: ClassDef | undefined, level: number, cleared: ReadonlySet<string>, items: Readonly<Record<string, number>> = {}, unitId?: string): PromotionPath[] {
  return (cls?.promotesTo ?? []).filter(
    (p) => level >= p.minLevel && requirementMet(p.requires, cleared) && (!p.item || (items[p.item] ?? 0) > 0) && (!p.units || (!!unitId && p.units.includes(unitId))),
  );
}

/** Chỉ số sau khi thăng lên `to`. */
export function promotedStats(stats: Stats, to: ClassDef): Stats {
  const out = { ...stats };
  for (const [k, v] of Object.entries(to.promotionBonus ?? {})) out[k as keyof Stats] += v ?? 0;
  return out;
}
