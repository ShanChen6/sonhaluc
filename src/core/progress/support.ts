// Support trên chiến trường (combat-spec.md mục "Support trên chiến trường").
// Bậc của cặp lấy từ tiến trình lúc vào trận; điểm kiếm được trong trận cộng vào sau khi thắng.

import { manhattan, type Pos } from "../grid/grid";
import type { Rules, SupportBonus, SupportRank, UnitState } from "../types";

export interface SupportLink {
  /** "a--b", a và b là id đơn vị. */
  id: string;
  a: string;
  b: string;
  /** Bậc hiện có; null = chưa có bậc nào (vẫn kiếm điểm được). */
  rank: SupportRank | null;
}

const RANK_ORDER: SupportRank[] = ["C", "B", "A"];

export function pairId(a: string, b: string): string {
  return a < b ? `${a}--${b}` : `${b}--${a}`;
}

const ZERO: SupportBonus = { hit: 0, avoid: 0, crit: 0, reduce: 0 };

/**
 * Cộng dồn hiệu ứng của các cặp có bậc mà bạn đồng hành còn sống và đứng trong `range` ô quanh `pos`.
 * Tối đa `maxPairs` cặp, ưu tiên bậc cao.
 */
export function supportBonus(rules: Rules, links: readonly SupportLink[], units: readonly UnitState[], unit: UnitState, pos: Pos): SupportBonus {
  const sp = rules.support;
  const active: SupportRank[] = [];
  for (const l of links) {
    if (!l.rank || (l.a !== unit.id && l.b !== unit.id)) continue;
    const partnerId = l.a === unit.id ? l.b : l.a;
    const partner = units.find((u) => u.id === partnerId && u.hp > 0 && u.faction === unit.faction);
    if (partner && manhattan(partner.pos, pos) <= sp.range) active.push(l.rank);
  }
  if (active.length === 0) return ZERO;
  active.sort((x, y) => RANK_ORDER.indexOf(y) - RANK_ORDER.indexOf(x));
  return active.slice(0, sp.maxPairs).reduce(
    (acc, r) => {
      const b = sp.bonus[r];
      return { hit: acc.hit + b.hit, avoid: acc.avoid + b.avoid, crit: acc.crit + b.crit, reduce: acc.reduce + b.reduce };
    },
    { ...ZERO },
  );
}

/** Bậc tiếp theo mà số điểm đủ ngưỡng (chưa xét hội thoại). null nếu chưa đủ hoặc đã A. */
export function nextRankReady(rules: Rules, rank: SupportRank | null, points: number): SupportRank | null {
  const next = rank === null ? "C" : rank === "C" ? "B" : rank === "B" ? "A" : null;
  return next && points >= rules.support.thresholds[next] ? next : null;
}
