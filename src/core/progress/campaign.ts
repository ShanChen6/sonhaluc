// Tiến trình giữa các chương: cấp, EXP, chỉ số của đội hình và điểm/bậc Support.
// Đơn vị gục trong trận vẫn quay lại ở chương sau (Shan chốt 05/12/2026; permadeath để M6).

import type { BattleSetup, BattleState } from "../turn/battle";
import type { BagSlot, ItemDef, Rules, Stats, SupportRank, UnitState, WeaponDef } from "../types";
import { gainExp, withExpBonus, type StatGains } from "./exp";
import { nextRankReady, type SupportLink } from "./support";
import { createRng } from "../rng";

export interface WeaponItem {
  weaponId: string;
  durability: number;
}

/** Đồ dùng trong kho hoặc túi: id đồ và số lần dùng còn lại. */
export interface GoodsItem {
  itemId: string;
  uses: number;
}

/** Một ô túi đồ đã lưu: vũ khí dự phòng hoặc đồ dùng. */
export type BagEntry = WeaponItem | GoodsItem;
export const isWeaponEntry = (b: BagEntry): b is WeaponItem => "weaponId" in b;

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
  /** Đã nhận Di sản nhân vật trong phần này (chỉ cộng một lần). */
  legacy?: boolean;
  /** Túi đồ ngoài vũ khí đang cầm (tối đa `bagSize - 1` ô). */
  bag?: BagEntry[];
  /** Gục ở trận thắng gần nhất: trận sau vào trận với ít HP hơn (rules.wounded). Không chết hẳn. */
  wounded?: boolean;
}

export interface Inventory {
  /** Kho chung: vũ khí dự phòng. */
  convoy: WeaponItem[];
  /** Vật liệu rèn, dùng để sửa vũ khí. */
  materials: number;
  /** Vật phẩm thăng cấp theo id (Binh Phù…). */
  items?: Record<string, number>;
  /** Tiền (quan). */
  money?: number;
  /** Đồ dùng trong kho chung (thuốc, lương khô…). */
  goods?: GoodsItem[];
}

export interface Reward {
  money?: number;
  materials?: number;
  weapons?: string[];
  items?: Record<string, number>;
  /** Đồ dùng ghé được trong trận mà túi không chứa, về kho chung (id → số món). Chỉ có trong báo cáo, không dùng trong file chương. */
  goods?: Record<string, number>;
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
  /** Diễn võ trường: số lần đã thắng mỗi mức trong chặng hiện tại (chặng = số chương đã thắng của phần). */
  training?: { stage: number; runs: Record<string, number> };
}

export const emptyProgress = (): Progress => ({ roster: {}, supports: {}, inventory: { convoy: [], materials: 0 } });

/**
 * Áp cấp, EXP, chỉ số và vũ khí đã lưu lên đơn vị phe ta; vào trận với HP đầy.
 * `fixedWeapon`: id đơn vị mà chương cấp sẵn phương tiện/vũ khí (ví dụ thuyền ở Bạch Đằng), giữ nguyên vũ khí chương.
 */
export function applyRoster(
  units: UnitState[],
  roster: Progress["roster"],
  weaponOf: (id: string) => WeaponDef,
  fixedWeapon: ReadonlySet<string> = new Set(),
  itemOf?: (id: string) => ItemDef,
): UnitState[] {
  return units.map((u) => {
    // NPC (`transient`) không dùng đội hình: bỏ qua cả mục cũ còn trong bản lưu trước khi có hệ NPC.
    const r = u.faction === "player" && !u.transient ? roster[u.id] : undefined;
    if (!r) return u;
    const out: UnitState = { ...u, level: r.level, exp: r.exp, stats: { ...r.stats }, hp: r.stats.hp };
    if (r.weapon && !fixedWeapon.has(u.id)) {
      out.weapon = weaponOf(r.weapon.weaponId);
      out.durability = r.weapon.durability;
    }
    if (r.bag?.length && itemOf) out.bag = r.bag.map((b): BagSlot => (isWeaponEntry(b) ? { kind: "weapon", weapon: weaponOf(b.weaponId), durability: b.durability } : { kind: "item", item: itemOf(b.itemId), uses: b.uses }));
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
  /** Gục trong trận này: bị thương, trận sau vào trận thiếu HP. */
  wounded?: boolean;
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
  opts: { legacy?: ReadonlySet<string>; fixedWeapon?: ReadonlySet<string>; unitIdOf?: (id: string) => string | undefined; rewards?: Reward[]; weaponOf?: (id: string) => WeaponDef } = {},
): VictoryReport {
  const rng = createRng(final.rngState ^ 0x5a17);
  const roster = { ...progress.roster };
  const units: UnitReport[] = [];
  for (const u of final.units.filter((x) => x.faction === "player" && !x.structure && !x.transient)) {
    const start = initial.units.find((x) => x.id === u.id);
    const clearExp = withExpBonus(rules.progress.expChapterClear, setup.expBonus);
    const r = gainExp(rules, u, clearExp, rng);
    const prev = progress.roster[u.id];
    const keepWeapon = opts.fixedWeapon?.has(u.id);
    // Gục (kể cả rút lui, bị bắt) là bị thương; thoát khỏi bản đồ theo nhiệm vụ thì không.
    const wounded = !setup.practice && u.hp <= 0 && u.gone !== "escaped";
    roster[u.id] = {
      ...prev,
      unitId: prev?.unitId ?? opts.unitIdOf?.(u.id),
      level: r.unit.level ?? 1,
      exp: r.unit.exp ?? 0,
      stats: { ...r.unit.stats },
      weapon: keepWeapon ? prev?.weapon : { weaponId: u.weapon.id, durability: u.durability },
      ...(u.bag ? { bag: bagEntries(u.bag) } : prev?.bag ? { bag: prev.bag } : {}),
      ...(prev?.legacy || opts.legacy?.has(u.id) ? { legacy: true } : {}),
      wounded: wounded || undefined,
    };
    if (!wounded) delete roster[u.id]!.wounded;
    units.push({ unitId: u.id, name: u.name, levelBefore: start?.level ?? 1, level: r.unit.level ?? 1, exp: r.unit.exp ?? 0, clearExp, levelUps: r.levelUps, ...(wounded ? { wounded: true } : {}) });
  }
  const supports = { ...progress.supports };
  const supportGains: VictoryReport["supportGains"] = [];
  for (const l of setup.supports ?? []) {
    const gained = (final.supportPoints[l.id] ?? 0) + rules.support.pointsChapterClear;
    const prev = supports[l.id] ?? { points: 0, rank: null };
    supports[l.id] = { ...prev, points: prev.points + gained };
    supportGains.push({ pairId: l.id, points: gained, total: prev.points + gained });
  }
  const inventory: Inventory = { ...progress.inventory, convoy: [...progress.inventory.convoy], items: { ...progress.inventory.items } };
  const gained: Reward = { money: 0, materials: 0, weapons: [], items: {} };
  for (const rw of opts.rewards ?? []) {
    inventory.money = (inventory.money ?? 0) + (rw.money ?? 0);
    gained.money! += rw.money ?? 0;
    inventory.materials += rw.materials ?? 0;
    gained.materials! += rw.materials ?? 0;
    for (const [k, n] of Object.entries(rw.items ?? {})) {
      inventory.items![k] = (inventory.items![k] ?? 0) + n;
      gained.items![k] = (gained.items![k] ?? 0) + n;
    }
    for (const w of rw.weapons ?? []) {
      inventory.convoy.push({ weaponId: w, durability: opts.weaponOf?.(w).durability ?? 0 });
      gained.weapons!.push(w);
    }
  }
  // Đồ ghé được trong trận chưa vào túi ai: về kho chung.
  const f = final.found;
  if (f) {
    inventory.money = (inventory.money ?? 0) + f.money;
    gained.money! += f.money;
    inventory.materials += f.materials;
    gained.materials! += f.materials;
    if (f.goods.length) {
      inventory.goods = [...(inventory.goods ?? []), ...f.goods];
      gained.goods = {};
      for (const g of f.goods) gained.goods[g.itemId] = (gained.goods[g.itemId] ?? 0) + 1;
    }
    for (const w of f.weapons) {
      inventory.convoy.push({ weaponId: w, durability: opts.weaponOf?.(w).durability ?? 0 });
      gained.weapons!.push(w);
    }
    for (const [k, n] of Object.entries(f.promos ?? {})) {
      inventory.items![k] = (inventory.items![k] ?? 0) + n;
      gained.items![k] = (gained.items![k] ?? 0) + n;
    }
  }
  if (!Object.keys(gained.items!).length) delete gained.items;
  if (!Object.keys(inventory.items!).length) delete inventory.items;
  return { progress: { ...progress, roster, supports, inventory }, units, supportGains, rewards: gained };
}

/** Túi đồ trong trận → dạng lưu (bỏ món đã dùng hết). */
export const bagEntries = (bag: readonly BagSlot[]): BagEntry[] =>
  bag.flatMap((b): BagEntry[] => (b.kind === "weapon" ? [{ weaponId: b.weapon.id, durability: b.durability }] : b.uses > 0 ? [{ itemId: b.item.id, uses: b.uses }] : []));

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

/** Một lần dùng của món thuốc: trừ 1 lượt dùng, hết thì bỏ khỏi danh sách. */
function spendOne<T extends BagEntry>(list: readonly T[], index: number): T[] {
  const g = list[index] as GoodsItem;
  return g.uses > 1 ? list.map((x, i) => (i === index ? ({ ...g, uses: g.uses - 1 } as T) : x)) : list.filter((_, i) => i !== index);
}

/**
 * Chữa bị thương ngoài trận bằng một lượt thuốc hồi máu (`isHeal(itemId)`): lấy trong túi nhân vật trước, rồi tới kho đồ dùng.
 * Không có thuốc hay không bị thương thì giữ nguyên.
 */
export function treatWound(progress: Progress, unitId: string, isHeal: (itemId: string) => boolean): Progress {
  const entry = progress.roster[unitId];
  if (!entry?.wounded) return progress;
  const { wounded: _w, ...healed } = entry;
  void _w;
  const bag = entry.bag ?? [];
  const bi = bag.findIndex((b) => !isWeaponEntry(b) && isHeal(b.itemId));
  if (bi >= 0) return { ...progress, roster: { ...progress.roster, [unitId]: { ...healed, bag: spendOne(bag, bi) } } };
  const goods = progress.inventory.goods ?? [];
  const gi = goods.findIndex((g) => isHeal(g.itemId));
  if (gi < 0) return progress;
  return { ...progress, roster: { ...progress.roster, [unitId]: healed }, inventory: { ...progress.inventory, goods: spendOne(goods, gi) } };
}

/** Thăng cấp: đổi binh chủng, cộng chỉ số, tiêu một vật phẩm thăng cấp nếu nhánh cần. */
export function applyPromotion(progress: Progress, unitId: string, classId: string, stats: Stats, item?: string): Progress {
  const entry = progress.roster[unitId];
  if (!entry) return progress;
  const items = { ...progress.inventory.items };
  if (item) {
    if (!items[item]) return progress;
    items[item] -= 1;
  }
  return { ...progress, roster: { ...progress.roster, [unitId]: { ...entry, classId, stats } }, inventory: { ...progress.inventory, items } };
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

/** Di sản nhân vật: cộng `amount` vào chỉ số chiến đấu cao nhất (không tính HP, Di chuyển; hòa thì lấy chỉ số đứng trước). */
export function legacyBoost(stats: Stats, amount: number): Stats {
  const keys = ["atk", "def", "res", "dex", "spd", "lck"] as const;
  const top = keys.reduce((a, k) => (stats[k] > stats[a] ? k : a), keys[0]);
  return { ...stats, [top]: stats[top] + amount };
}

/** Di sản Biên niên: % EXP cộng thêm theo số Ấn Biên niên của các phần khác. */
export const chronicleExpBonus = (rules: Rules, seals: number): number => Math.min(rules.progress.legacyExpMax, seals * rules.progress.legacyExpPerSeal);
