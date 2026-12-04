// Tiến trình giữa các chương: cấp, EXP, chỉ số của đội hình và điểm/bậc Support.
// Đơn vị gục trong trận vẫn quay lại ở chương sau (Shan chốt 05/12/2026; permadeath để M6).

import type { BattleSetup, BattleState } from "../turn/battle";
import type { Rules, Stats, SupportRank, UnitState } from "../types";
import { gainExp, type StatGains } from "./exp";
import { nextRankReady, type SupportLink } from "./support";
import { createRng } from "../rng";

export interface RosterEntry {
  level: number;
  exp: number;
  stats: Stats;
}

export interface SupportProgress {
  points: number;
  rank: SupportRank | null;
}

export interface Progress {
  /** Theo id đơn vị (id đặt quân của phe ta, ví dụ "ngo-quyen", "nghia-binh-1"). */
  roster: Record<string, RosterEntry>;
  /** Theo id cặp "a--b". */
  supports: Record<string, SupportProgress>;
}

export const emptyProgress = (): Progress => ({ roster: {}, supports: {} });

/** Áp cấp, EXP, chỉ số đã lưu lên đơn vị phe ta; vào trận với HP đầy. */
export function applyRoster(units: UnitState[], roster: Progress["roster"]): UnitState[] {
  return units.map((u) => {
    const r = u.faction === "player" ? roster[u.id] : undefined;
    return r ? { ...u, level: r.level, exp: r.exp, stats: { ...r.stats }, hp: r.stats.hp } : u;
  });
}

/** Các cặp Support có cả hai đơn vị trong trận, kèm bậc hiện có. */
export function linksFor(pairs: readonly { id: string; units: readonly [string, string] }[], progress: Progress, unitIds: readonly string[]): SupportLink[] {
  return pairs
    .filter((p) => unitIds.includes(p.units[0]) && unitIds.includes(p.units[1]))
    .map((p) => ({ id: p.id, a: p.units[0], b: p.units[1], rank: progress.supports[p.id]?.rank ?? null }));
}

export interface UnitReport {
  unitId: string;
  name: string;
  levelBefore: number;
  level: number;
  exp: number;
  /** EXP thưởng hoàn thành chương. */
  clearExp: number;
  /** Chỉ số tăng do lên cấp ở thưởng cuối chương (lên cấp trong trận đã hiện ở nhật ký). */
  levelUps: StatGains[];
}

export interface VictoryReport {
  progress: Progress;
  units: UnitReport[];
  /** Điểm Support kiếm được trong chương (gồm thưởng hoàn thành). */
  supportGains: { pairId: string; points: number; total: number }[];
}

/**
 * Chốt tiến trình sau khi thắng: mọi đơn vị ta tham chiến nhận EXP hoàn thành chương,
 * cấp/EXP/chỉ số ghi lại vào đội hình, điểm Support cộng dồn.
 * `levelBefore` lấy từ đội hình cũ (hoặc cấp lúc vào trận).
 */
export function settleVictory(rules: Rules, progress: Progress, setup: BattleSetup, initial: BattleState, final: BattleState): VictoryReport {
  const rng = createRng(final.rngState ^ 0x5a17);
  const roster = { ...progress.roster };
  const units: UnitReport[] = [];
  for (const u of final.units.filter((x) => x.faction === "player")) {
    const start = initial.units.find((x) => x.id === u.id);
    const clearExp = rules.progress.expChapterClear;
    const r = gainExp(rules, u, clearExp, rng);
    roster[u.id] = { level: r.unit.level ?? 1, exp: r.unit.exp ?? 0, stats: { ...r.unit.stats } };
    units.push({ unitId: u.id, name: u.name, levelBefore: start?.level ?? 1, level: r.unit.level ?? 1, exp: r.unit.exp ?? 0, clearExp, levelUps: r.levelUps });
  }
  const supports = { ...progress.supports };
  const supportGains: VictoryReport["supportGains"] = [];
  for (const l of setup.supports ?? []) {
    const gained = (final.supportPoints[l.id] ?? 0) + rules.support.pointsChapterClear;
    const prev = supports[l.id] ?? { points: 0, rank: null };
    supports[l.id] = { ...prev, points: prev.points + gained };
    supportGains.push({ pairId: l.id, points: gained, total: prev.points + gained });
  }
  return { progress: { roster, supports }, units, supportGains };
}

export interface ConversationRef {
  pairId: string;
  rank: SupportRank;
}

/**
 * Hội thoại Support xem được ở chương `chapter`: là bậc kế tiếp của cặp, đủ điểm,
 * và khoảng chương của hội thoại chứa `chapter`.
 */
export function availableConversations(
  rules: Rules,
  pairs: readonly { id: string; conversations: readonly { rank: SupportRank; chapterRange: readonly [number, number] }[] }[],
  progress: Progress,
  chapter: number,
): ConversationRef[] {
  const out: ConversationRef[] = [];
  for (const p of pairs) {
    const sp = progress.supports[p.id] ?? { points: 0, rank: null };
    const next = nextRankReady(rules, sp.rank, sp.points);
    if (!next) continue;
    const conv = p.conversations.find((c) => c.rank === next);
    if (conv && conv.chapterRange[0] <= chapter && chapter <= conv.chapterRange[1]) out.push({ pairId: p.id, rank: next });
  }
  return out;
}

/** Xem xong hội thoại thì cặp lên bậc đó. */
export function rankUp(progress: Progress, ref: ConversationRef): Progress {
  const prev = progress.supports[ref.pairId] ?? { points: 0, rank: null };
  return { ...progress, supports: { ...progress.supports, [ref.pairId]: { ...prev, rank: ref.rank } } };
}
