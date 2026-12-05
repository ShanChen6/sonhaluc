// Tiến trình giữa các chương: cấp, EXP, chỉ số của đội hình và điểm/bậc Support.
// Đơn vị gục trong trận vẫn quay lại ở chương sau (Shan chốt 05/12/2026; permadeath để M6).

import type { BattleSetup, BattleState } from "../turn/battle";
import type { Rules, Stats, SupportRank, UnitState, WeaponDef } from "../types";
import { gainExp, type StatGains } from "./exp";
import { nextRankReady, type SupportLink } from "./support";
import { createRng } from "../rng";

export interface WeaponItem {
  weaponId: string;
  durability: number;
}

export interface RosterEntry {
  /** id UnitDef, để đưa đơn vị vào chương khác (chọn quân). */
  unitId?: string;
  level: number;
  exp: number;
  stats: Stats;
  /** Binh chủng hiện tại; thiếu thì lấy theo UnitDef. */
  classId?: string;
  /** Vũ khí đang cầm, mang theo Độ bền giữa các chương. */
  weapon?: WeaponItem;
}

export interface Inventory {
  /** Kho chung: vũ khí dự phòng. */
  convoy: WeaponItem[];
  /** Vật liệu rèn, dùng để sửa vũ khí. */
  materials: number;
}

export interface Reward {
  materials?: number;
  weapons?: string[];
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
  inventory: Inventory;
  /** Báu vật gia truyền (GDD 4.0): mỗi lần sang phần mới, quân sư đời sau nhận +1 vào chỉ số cao nhất của đời trước. */
  heirlooms?: Heirloom[];
  /** Binh chủng khởi đầu quân sư đã chọn, theo phần ("1", "2"…). */
  avatarClass?: Record<string, string>;
}

export interface Heirloom {
  /** Phần mà đời quân sư nhận báu vật bắt đầu. */
  part: number;
  stat: keyof Stats;
  /** id quân sư đời trước. */
  from: string;
}

export const emptyProgress = (): Progress => ({ roster: {}, supports: {}, inventory: { convoy: [], materials: 0 } });

/** Chỉ số thừa kế: chỉ số cao nhất của quân sư đời trước (không tính HP và MOV); hòa thì theo thứ tự cố định. */
export function heirloomStat(stats: Stats): keyof Stats {
  const keys: (keyof Stats)[] = ["atk", "def", "res", "dex", "spd", "lck"];
  return keys.reduce((best, k) => (stats[k] > stats[best] ? k : best), keys[0]!);
}

/** Ghi báu vật khi bắt đầu phần `part`, lấy từ quân sư `fromId` của phần trước. Đã có hoặc đời trước chưa ra trận thì giữ nguyên. */
export function inheritHeirloom(progress: Progress, part: number, fromId: string): Progress {
  const prev = progress.roster[fromId];
  if (!prev || progress.heirlooms?.some((h) => h.part === part)) return progress;
  return { ...progress, heirlooms: [...(progress.heirlooms ?? []), { part, stat: heirloomStat(prev.stats), from: fromId }] };
}

/** Cộng mọi báu vật đã nhận vào chỉ số khởi đầu của quân sư đời mới (chỉ dùng khi đời này chưa có trong đội hình). */
/** Chỉ số khởi đầu của quân sư theo binh chủng đã chọn (không xuống dưới 0, HP tối thiểu 1). */
export function withAvatarStart(stats: Stats, start: Partial<Stats> = {}): Stats {
  const out = { ...stats };
  for (const [k, v] of Object.entries(start)) out[k as keyof Stats] = Math.max(k === "hp" ? 1 : 0, out[k as keyof Stats] + (v ?? 0));
  return out;
}

export function withHeirlooms(stats: Stats, heirlooms: readonly Heirloom[] = []): Stats {
  const out = { ...stats };
  for (const h of heirlooms) out[h.stat] += 1;
  return out;
}

/**
 * Áp cấp, EXP, chỉ số và vũ khí đã lưu lên đơn vị phe ta; vào trận với HP đầy.
 * `fixedWeapon`: id đơn vị mà chương cấp sẵn phương tiện/vũ khí (ví dụ thuyền ở Bạch Đằng), giữ nguyên vũ khí chương.
 */
export function applyRoster(units: UnitState[], roster: Progress["roster"], weaponOf: (id: string) => WeaponDef, fixedWeapon: ReadonlySet<string> = new Set()): UnitState[] {
  return units.map((u) => {
    const r = u.faction === "player" ? roster[u.id] : undefined;
    if (!r) return u;
    const out: UnitState = { ...u, level: r.level, exp: r.exp, stats: { ...r.stats }, hp: r.stats.hp };
    if (r.weapon && !fixedWeapon.has(u.id)) {
      out.weapon = weaponOf(r.weapon.weaponId);
      out.durability = r.weapon.durability;
    }
    return out;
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
  /** Phần thưởng nhận được (chương và nhiệm vụ đã đạt). */
  rewards: Reward;
}

/**
 * Chốt tiến trình sau khi thắng: mọi đơn vị ta tham chiến nhận EXP hoàn thành chương,
 * cấp/EXP/chỉ số ghi lại vào đội hình, điểm Support cộng dồn.
 * `levelBefore` lấy từ đội hình cũ (hoặc cấp lúc vào trận).
 */
export function settleVictory(
  rules: Rules,
  progress: Progress,
  setup: BattleSetup,
  initial: BattleState,
  final: BattleState,
  opts: { fixedWeapon?: ReadonlySet<string>; unitIdOf?: (id: string) => string | undefined; rewards?: Reward[]; weaponOf?: (id: string) => WeaponDef } = {},
): VictoryReport {
  const rng = createRng(final.rngState ^ 0x5a17);
  const roster = { ...progress.roster };
  const units: UnitReport[] = [];
  for (const u of final.units.filter((x) => x.faction === "player" && !x.structure && !x.transient)) {
    const start = initial.units.find((x) => x.id === u.id);
    const clearExp = rules.progress.expChapterClear;
    const r = gainExp(rules, u, clearExp, rng);
    const prev = progress.roster[u.id];
    const keepWeapon = opts.fixedWeapon?.has(u.id);
    roster[u.id] = {
      ...prev,
      unitId: prev?.unitId ?? opts.unitIdOf?.(u.id),
      level: r.unit.level ?? 1,
      exp: r.unit.exp ?? 0,
      stats: { ...r.unit.stats },
      weapon: keepWeapon ? prev?.weapon : { weaponId: u.weapon.id, durability: u.durability },
    };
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
  const inventory: Inventory = { convoy: [...progress.inventory.convoy], materials: progress.inventory.materials };
  const gained: Reward = { materials: 0, weapons: [] };
  for (const rw of opts.rewards ?? []) {
    inventory.materials += rw.materials ?? 0;
    gained.materials! += rw.materials ?? 0;
    for (const w of rw.weapons ?? []) {
      inventory.convoy.push({ weaponId: w, durability: opts.weaponOf?.(w).durability ?? 0 });
      gained.weapons!.push(w);
    }
  }
  return { progress: { roster, supports, inventory }, units, supportGains, rewards: gained };
}

/** Cầm vũ khí số `index` trong kho; vũ khí đang cầm (nếu có) cất vào kho. */
export function equip(progress: Progress, unitId: string, index: number, current: WeaponItem): Progress {
  const item = progress.inventory.convoy[index];
  const entry = progress.roster[unitId];
  if (!item || !entry) return progress;
  const convoy = progress.inventory.convoy.filter((_, i) => i !== index);
  convoy.push(entry.weapon ?? current);
  return { ...progress, roster: { ...progress.roster, [unitId]: { ...entry, weapon: item } }, inventory: { ...progress.inventory, convoy } };
}

/** Sửa vũ khí đang cầm của `unitId` về Độ bền tối đa, tốn `cost` vật liệu rèn. Không đủ thì không đổi. */
export function repair(progress: Progress, unitId: string, current: WeaponItem, maxDurability: number, cost: number): Progress {
  const entry = progress.roster[unitId];
  if (!entry || progress.inventory.materials < cost) return progress;
  const w = entry.weapon ?? current;
  if (w.durability >= maxDurability) return progress;
  return {
    ...progress,
    roster: { ...progress.roster, [unitId]: { ...entry, weapon: { ...w, durability: maxDurability } } },
    inventory: { ...progress.inventory, materials: progress.inventory.materials - cost },
  };
}

/** Thăng cấp: đổi binh chủng và cộng chỉ số. */
export function applyPromotion(progress: Progress, unitId: string, classId: string, stats: Stats): Progress {
  const entry = progress.roster[unitId];
  if (!entry) return progress;
  return { ...progress, roster: { ...progress.roster, [unitId]: { ...entry, classId, stats } } };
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
