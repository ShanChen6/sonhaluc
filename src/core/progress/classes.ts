// Binh chủng và thăng cấp (GDD mục 3.3, combat-spec.md mục "Lên cấp & thăng cấp").

import type { Stats, WeaponType } from "../types";

export interface ClassDef {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
  weaponTypes: WeaponType[];
  promotesTo?: { classId: string; minLevel: number; /** "cleared:<id chương>" */ requires?: string };
  /** Chỉ số cộng thêm khi thăng lên binh chủng này. */
  promotionBonus?: Partial<Stats>;
  /** Binh chủng khởi đầu quân sư chọn được ở đầu mỗi phần: chỉ số cộng/trừ so với gốc và vũ khí cầm lúc đầu. */
  avatar?: { start: Partial<Stats>; weaponId: string; text: string };
}

/** Điều kiện cốt truyện đã thỏa chưa. Hiện chỉ có dạng "cleared:<id chương>". */
export function requirementMet(req: string | undefined, cleared: ReadonlySet<string>): boolean {
  if (!req) return true;
  const [kind, arg] = req.split(":");
  return kind === "cleared" && !!arg && cleared.has(arg);
}

/** Binh chủng đích nếu đơn vị thăng cấp được ngay; null nếu chưa. */
export function promotionTarget(cls: ClassDef | undefined, level: number, cleared: ReadonlySet<string>): string | null {
  const p = cls?.promotesTo;
  if (!p || level < p.minLevel || !requirementMet(p.requires, cleared)) return null;
  return p.classId;
}

/** Chỉ số sau khi thăng lên `to`. */
export function promotedStats(stats: Stats, to: ClassDef): Stats {
  const out = { ...stats };
  for (const [k, v] of Object.entries(to.promotionBonus ?? {})) out[k as keyof Stats] += v ?? 0;
  return out;
}
