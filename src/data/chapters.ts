// Dựng BattleSetup và trạng thái đầu trận từ file chương JSON.

import type { TideRule } from "../core/environment/tide";
import { gridFromRows, type Pos } from "../core/grid/grid";
import type { Objectives } from "../core/objectives/objectives";
import { createBattle, type BattleSetup, type BattleState } from "../core/turn/battle";
import type { Effect, ScriptEvent } from "../core/turn/script";
import type { Faction, UnitState } from "../core/types";
import enemiesP1 from "../../content/units/enemies-part-1.json";
import unitsP1 from "../../content/units/part-1.json";
import enemiesP2 from "../../content/units/enemies-part-2.json";
import unitsP2 from "../../content/units/part-2.json";
import enemiesP4 from "../../content/units/enemies-part-4.json";
import unitsP4 from "../../content/units/part-4.json";
import enemiesP5 from "../../content/units/enemies-part-5.json";
import unitsP5 from "../../content/units/part-5.json";
import enemiesP6 from "../../content/units/enemies-part-6.json";
import unitsP6 from "../../content/units/part-6.json";
import enemiesP7 from "../../content/units/enemies-part-7.json";
import unitsP7 from "../../content/units/part-7.json";
import enemiesP8 from "../../content/units/enemies-part-8.json";
import unitsP8 from "../../content/units/part-8.json";
import enemiesP9 from "../../content/units/enemies-part-9.json";
import unitsP9 from "../../content/units/part-9.json";
import enemiesP10 from "../../content/units/enemies-part-10.json";
import unitsP10 from "../../content/units/part-10.json";
import unitsTraining from "../../content/units/thao-luyen.json";
import unitsWild from "../../content/units/wild.json";
import classTree from "../../content/classes/tree.json";
import type { ClassDef } from "../core/progress/classes";
import { applyRoster, chronicleExpBonus, emptyProgress, legacyBoost, linksFor, type Progress } from "../core/progress/campaign";
import type { Difficulty } from "../core/types";
import { item, LOOT_DEFS, RULESET, weapon } from "./rules";
import { PART_INDEX } from "./partIndex";
import { chapterSchema, classFileSchema, libraryFileSchema, storyFileSchema, supportFileSchema, unitFileSchema, type ChapterDef, type LibraryPage, type StoryScene, type SupportPairDef, type UnitDef } from "./schema";

// Parse bằng Zod khi nạp: JSON nhập vào không mang kiểu tuple, và lỗi nội dung lộ ra ngay.
export const UNIT_DEFS: UnitDef[] = [unitsP1, enemiesP1, unitsP2, enemiesP2, unitsP4, enemiesP4, unitsP5, enemiesP5, unitsP6, enemiesP6, unitsP7, enemiesP7, unitsP8, enemiesP8, unitsP9, enemiesP9, unitsP10, enemiesP10, unitsTraining, unitsWild].flatMap((f) => unitFileSchema.parse(f).units);

/**
 * Nội dung theo phần (chương, cốt truyện, Support, thư viện) nạp khi cần bằng `loadPart`: mỗi phần một gói JS riêng,
 * mở game không phải tải cả mười phần. Đơn vị và cây binh chủng nhẹ nên vẫn nạp sẵn (di sản cần đơn vị phần khác).
 */
interface PartContent {
  readonly chapters: readonly ChapterDef[];
  readonly story: readonly StoryScene[];
  readonly support: readonly SupportPairDef[];
  readonly library: readonly LibraryPage[];
}

const loadedParts = new Map<number, PartContent>();
const pendingParts = new Map<number, Promise<void>>();
let contentVersion = 0;
const contentListeners = new Set<() => void>();

type RawPart = { chapters: unknown[]; story: unknown; support: unknown; library: unknown };

// Mỗi phần một import() viết rõ để bundler tách đúng mười gói.
const PART_IMPORTS: Record<number, () => Promise<{ default: RawPart }>> = {
  1: () => import("./parts/part-1"),
  2: () => import("./parts/part-2"),
  3: () => import("./parts/part-3"),
  4: () => import("./parts/part-4"),
  5: () => import("./parts/part-5"),
  6: () => import("./parts/part-6"),
  7: () => import("./parts/part-7"),
  8: () => import("./parts/part-8"),
  9: () => import("./parts/part-9"),
  10: () => import("./parts/part-10"),
};

/** Parse bằng Zod khi nạp: JSON nhập vào không mang kiểu tuple, và lỗi nội dung lộ ra ngay. */
function parsePart(raw: RawPart): PartContent {
  return {
    chapters: raw.chapters.map((c) => chapterSchema.parse(c)),
    story: storyFileSchema.parse(raw.story).scenes,
    support: supportFileSchema.parse(raw.support).pairs,
    library: libraryFileSchema.parse(raw.library).pages,
  };
}

function setPart(part: number, raw: RawPart): void {
  loadedParts.set(part, parsePart(raw));
  contentVersion++;
  for (const l of contentListeners) l();
}

/** Nạp đồng bộ nội dung đã import sẵn (test và script chạy Node, không cần chia gói). */
export function registerParts(raws: Readonly<Record<number, RawPart>>): void {
  for (const [part, raw] of Object.entries(raws)) if (!loadedParts.has(Number(part))) setPart(Number(part), raw);
}

export const partLoaded = (part: number): boolean => loadedParts.has(part);

/** Nạp nội dung một phần (gọi nhiều lần cũng chỉ tải một lần). */
export function loadPart(part: number): Promise<void> {
  if (loadedParts.has(part)) return Promise.resolve();
  const load = PART_IMPORTS[part];
  if (!load) return Promise.resolve();
  let p = pendingParts.get(part);
  if (!p) {
    p = load().then((m) => {
      pendingParts.delete(part);
      if (!loadedParts.has(part)) setPart(part, m.default);
    });
    pendingParts.set(part, p);
  }
  return p;
}

export const loadAllParts = (): Promise<void> => Promise.all(Object.keys(PART_IMPORTS).map((p) => loadPart(Number(p)))).then(() => undefined);

/** Cho React biết nội dung vừa nạp thêm (useSyncExternalStore). */
export const subscribeContent = (l: () => void): (() => void) => (contentListeners.add(l), () => contentListeners.delete(l));
export const getContentVersion = (): number => contentVersion;

const partList = (): PartContent[] => [...loadedParts.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]);

/** Các chương đã nạp, theo thứ tự chơi (hết phần này sang phần sau). Phần chưa nạp thì chưa có ở đây. */
export const loadedChapters = (): ChapterDef[] => partList().flatMap((c) => c.chapters);

/** id chương của một phần theo thứ tự (luôn có, kể cả phần chưa nạp). */
export const chapterIdsOf = (part: number, opts: { main?: boolean } = {}): string[] => (PART_INDEX[part] ?? []).filter((c) => !opts.main || !c.side).map((c) => c.id);

export interface PartInfo {
  part: number;
  roman: string;
  name: string;
  years: string;
  /** Nhân vật chính của phần. */
  hero: string;
}

/** Các phần đã có chương chơi được. */
export const PARTS: PartInfo[] = [
  { part: 1, roman: "I", name: "Ngô Quyền", years: "931–944", hero: "ngo-quyen" },
  { part: 2, roman: "II", name: "Đinh Bộ Lĩnh", years: "thuở cờ lau – 979", hero: "dinh-bo-linh" },
  { part: 3, roman: "III", name: "Lê Hoàn", years: "979–1001", hero: "le-hoan" },
  { part: 4, roman: "IV", name: "Lý Công Uẩn", years: "1005–1028", hero: "ly-cong-uan" },
  { part: 5, roman: "V", name: "Lý Thường Kiệt", years: "1069–1077", hero: "ly-thuong-kiet" },
  { part: 6, roman: "VI", name: "Trần Hưng Đạo", years: "1257–1288", hero: "tran-hung-dao" },
  { part: 7, roman: "VII", name: "Trần Khát Chân", years: "1377–1399", hero: "tran-khat-chan" },
  { part: 8, roman: "VIII", name: "Lê Lợi & Nguyễn Trãi", years: "1416–1428", hero: "le-loi" },
  { part: 9, roman: "IX", name: "Đào Duy Từ", years: "1625–1660", hero: "dao-duy-tu" },
  { part: 10, roman: "X", name: "Quang Trung", years: "1771–1789", hero: "nguyen-hue" },
];

export const partInfo = (part: number): PartInfo => PARTS.find((p) => p.part === part)!;
/** Chương của một phần (phần phải đã nạp bằng `loadPart`). */
export const chaptersOf = (part: number): ChapterDef[] => [...(loadedParts.get(part)?.chapters ?? [])];
/** Nhãn chương: "Chương N", ngoại truyện thì "Ngoại truyện". */
export const chapterLabel = (c: Pick<ChapterDef, "number" | "side">): string => (c.side ? "Ngoại truyện" : `Chương ${c.number}`);

/** Mười phần là chiến dịch độc lập: phần nào đã có chương thì mở ngay, chơi theo thứ tự nào cũng được. */
export function partUnlocked(part: number): boolean {
  return chapterIdsOf(part).length > 0;
}

/** Chương mở theo thứ tự trong phần: chương đầu mỗi phần luôn mở; chương khác mở khi chương liền trước cùng phần đã thắng. */
export function chapterUnlocked(id: string, cleared: Readonly<Record<string, unknown>>): boolean {
  const part = Number(/^p(\d+)-/.exec(id)?.[1]);
  const list = chapterIdsOf(part);
  const i = list.indexOf(id);
  if (i < 0) return false;
  return i === 0 || id in cleared || list[i - 1]! in cleared;
}

/** Ấn Biên niên: phần đã thắng chương cuối (của các chương đã có, không tính ngoại truyện). */
export function partSealed(part: number, cleared: Readonly<Record<string, unknown>>): boolean {
  const list = chapterIdsOf(part, { main: true });
  return list.length > 0 && list.at(-1)! in cleared;
}

/** Số Ấn Biên niên của các phần khác `part`. */
export const sealsBesides = (part: number, cleared: Readonly<Record<string, unknown>>): number => PARTS.filter((p) => p.part !== part && partSealed(p.part, cleared)).length;

/** Di sản nhân vật: nhân vật có mặt ở một phần trước và phần ấy đã có Ấn Biên niên. */
export function hasLegacy(unitId: string, part: number, cleared: Readonly<Record<string, unknown>>): boolean {
  const d = unitDef(unitId);
  if (!d || d.transient || d.structure) return false;
  const root = d.legacyOf ?? d.id;
  const same = UNIT_DEFS.filter((x) => (x.legacyOf ?? x.id) === root);
  const parts = new Set(same.flatMap((x) => [x.part, ...(x.chapters ?? []).map((id) => Number(/^p(\d+)-/.exec(id)![1]))]));
  return [...parts].some((p) => p < part && partSealed(p, cleared));
}

/** Cặp Support của một phần (phần phải đã nạp). */
export const supportsOf = (part: number): SupportPairDef[] => [...(loadedParts.get(part)?.support ?? [])];

/** Trang thư viện của các phần đã nạp. */
export const libraryPages = (): LibraryPage[] => partList().flatMap((c) => c.library);
export const CLASSES: ClassDef[] = classFileSchema.parse(classTree).classes as ClassDef[];

export const classById = (id: string | undefined): ClassDef | undefined => CLASSES.find((c) => c.id === id);
export const unitDef = (id: string | undefined): UnitDef | undefined => UNIT_DEFS.find((d) => d.id === id);

/** Nhân vật chủ chốt: nhân vật lịch sử không phải khách mời, công trình. Chỉ họ nhận EXP, vào đội hình và có túi đồ; còn lại là NPC (Shan chốt 06/12/2026). */
export const isKeyDef = (d: UnitDef | undefined): boolean => !!d && d.isHistorical && !d.transient && !d.structure;

export function supportPair(id: string): SupportPairDef | undefined {
  return partList()
    .flatMap((c) => c.support)
    .find((p) => p.id === id);
}

export function chapterById(id: string): ChapterDef {
  const c = loadedChapters().find((x) => x.id === id);
  if (!c) throw new Error(`Không có chương ${id} (hoặc phần chưa nạp)`);
  return c;
}

/** id cảnh trước/sau trận của chương, theo thứ tự chiếu. */
export const sceneIds = (x: string | string[] | undefined): string[] => (x === undefined ? [] : typeof x === "string" ? [x] : x);

export function sceneById(id: string): StoryScene | undefined {
  for (const c of loadedParts.values()) {
    const s = c.story.find((x) => x.id === id);
    if (s) return s;
  }
  return undefined;
}

function areaTiles(a: ChapterDef["areas"][string]): Pos[] {
  if ("tiles" in a) return a.tiles as Pos[];
  const [x0, y0, x1, y1] = a.rect;
  const out: Pos[] = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y]);
  return out;
}

type Placement = ChapterDef["player"][number];

/** Mọi ô đặt quân của chương: phe ta, phe địch, viện binh và đơn vị do sự kiện đưa vào. */
function allPlacements(def: ChapterDef): Placement[] {
  const spawned = (def.events ?? []).flatMap((e) => e.effects.flatMap((x) => (x.type === "spawn" ? x.units : [])));
  return [...def.player, ...def.enemies, ...(def.wild ?? []), ...def.reinforcements.flatMap((w) => w.units), ...spawned];
}

/** id UnitDef của một id đặt quân trong chương (kể cả đơn vị đổi phe hay do sự kiện đưa vào). */
export function placementUnitId(def: ChapterDef, id: string): string | undefined {
  return allPlacements(def).find((p) => p.id === id)?.unitId;
}

function instantiate(p: Placement, faction: Faction, areas: Record<string, Pos[]>, practice?: boolean): UnitState {
  const def = UNIT_DEFS.find((d) => d.id === p.unitId);
  if (!def) throw new Error(`Không có đơn vị ${p.unitId}`);
  const w = weapon(p.weaponId ?? def.weaponId);
  return {
    id: p.id,
    name: def.name,
    label: def.label,
    faction,
    archetypes: def.archetypes,
    moveType: p.moveType ?? def.moveType,
    stats: { ...def.stats },
    hp: def.stats.hp,
    weapon: w,
    durability: w.durability,
    pos: [p.at[0], p.at[1]],
    acted: !!def.passive,
    isProtected: def.isProtected,
    isBoss: p.isBoss,
    behavior: p.behavior,
    guardArea: p.guardArea ? areas[p.guardArea] : undefined,
    ...(p.territory ? { territory: areas[p.territory] } : {}),
    ...(def.food ? { food: def.food } : {}),
    skills: def.skills,
    level: p.level ?? def.level ?? 1,
    exp: 0,
    growth: faction === "player" ? def.growthRates : undefined,
    ...(def.structure ? { structure: true } : {}),
    ...(def.passive ? { passive: true } : {}),
    ...(def.shield ? { shield: true } : {}),
    // Chỉ nhân vật chủ chốt (nhân vật lịch sử không phải khách mời) nhận EXP và vào đội hình; quân không tên là NPC.
    ...(def.transient || (faction === "player" && !isKeyDef(def)) ? { transient: true } : {}),
    ...(faction === "player" && p.auto ? { auto: true } : {}),
    ...(p.onZeroHp ? { onZeroHp: p.onZeroHp } : practice && !def.structure ? { onZeroHp: "retreat" as const } : {}),
    ...(p.goalArea ? { goalArea: areas[p.goalArea] } : {}),
    ...(p.tag ? { tag: p.tag } : {}),
    ...(p.aboard ? { aboard: p.aboard } : {}),
  };
}

type EnemyScale = { hpMult: number; atk: number };

/** Hệ số quân địch: độ khó (rules.enemyDifficulty) nhân/cộng với chỉnh riêng của chương (`enemyScale`). */
function enemyScaleOf(def: ChapterDef, difficulty: Difficulty | undefined): EnemyScale | undefined {
  const d = difficulty ? RULESET.rules.enemyDifficulty?.[difficulty] : undefined;
  const c = def.enemyScale;
  if (!d && !c) return undefined;
  return { hpMult: (d?.hpMult ?? 1) * (c?.hpMult ?? 1), atk: (d?.atk ?? 0) + (c?.atk ?? 0) };
}

/** Áp hệ số quân địch. Không đổi công trình, quân đứng yên, phe ta, thú hoang. */
function forDifficulty(u: UnitState, k: EnemyScale | undefined): UnitState {
  if (!k || u.faction !== "enemy" || u.structure || u.passive || (k.hpMult === 1 && k.atk === 0)) return u;
  const hp = Math.max(1, Math.round(u.stats.hp * k.hpMult));
  const stats = { ...u.stats, hp, atk: Math.max(0, u.stats.atk + k.atk) };
  return { ...u, stats, hp };
}

function toEffect(e: NonNullable<ChapterDef["events"]>[number]["effects"][number], areas: Record<string, Pos[]>, practice?: boolean, scale?: EnemyScale): Effect {
  switch (e.type) {
    case "spawn":
      return { type: "spawn", units: e.units.map((p) => forDifficulty(instantiate(p, e.faction, areas, practice), scale)), ...(e.exact ? { exact: true } : {}) };
    case "set-tiles":
      return { type: "set-tiles", tiles: areas[e.area] ?? [], terrain: e.terrain };
    case "damage":
      return { type: "damage", tiles: areas[e.area] ?? [], value: e.value, faction: e.faction, text: e.text };
    case "set-behavior":
      return { type: "set-behavior", units: e.units, behavior: e.behavior, ...(e.goalArea ? { goalArea: areas[e.goalArea] } : {}) };
    default:
      return e;
  }
}

export interface LoadedChapter {
  def: ChapterDef;
  setup: BattleSetup;
  objectives: Objectives;
  /** `lootSeed`: seed riêng cho đồ ghé được, giao diện đổi mỗi lần vào trận; thiếu thì cố định theo chương. */
  initial: (lootSeed?: number) => BattleState;
  /** Đơn vị phe ta nhận Di sản nhân vật lần đầu trong trận này (ghi vào đội hình khi thắng). */
  legacy: Set<string>;
}

export interface LoadOptions {
  progress?: Progress;
  difficulty?: Difficulty;
  /** Đổi quân ở màn chuẩn bị: id ô đặt quân (không bắt buộc) → id đơn vị trong đội hình đã lưu. */
  deploy?: Record<string, string>;
  /** Người nhận EXP phụ từ quân đồng hành (id đơn vị phe ta). */
  expHeir?: string;
  /** Chương đã thắng (mọi phần), để tính Di sản. */
  cleared?: Readonly<Record<string, unknown>>;
  /** Chương dựng sẵn ngoài danh sách (trận thao luyện). */
  def?: ChapterDef;
}

/** Trận thao luyện: chỉ số quân diễn võ tăng theo cấp đặt quân, mỗi cấp cộng giá trị kỳ vọng của growthRates. */
function scaleToLevel(u: UnitState, d: UnitDef | undefined): UnitState {
  const lv = (u.level ?? 1) - (d?.level ?? 1);
  if (!d?.growthRates || lv <= 0) return u;
  const g = d.growthRates;
  const stats = Object.fromEntries(Object.entries(u.stats).map(([k, v]) => [k, v + Math.floor((lv * g[k as keyof typeof g]) / 100)])) as UnitState["stats"];
  return { ...u, stats, hp: stats.hp };
}

/** Ô đặt quân phe ta mà người chơi được đổi người. */
export function openSlots(def: ChapterDef): Placement[] {
  return def.player.filter((p) => !def.deployment.forced.includes(p.id) && !unitDef(p.unitId)?.transient && !unitDef(p.unitId)?.structure);
}

/** Đơn vị trong đội hình đã lưu nhưng không có mặt mặc định ở chương này (ghế dự bị). */
export function benchFor(def: ChapterDef, progress: Progress): { id: string; unitId: string }[] {
  const here = new Set(def.player.map((p) => p.id));
  return Object.entries(progress.roster)
    .filter(([id, r]) => {
      const d = unitDef(r.unitId);
      return !here.has(id) && !!d && isKeyDef(d) && (d.chapters ? d.chapters.includes(def.id) : d.part === def.part);
    })
    .map(([id, r]) => ({ id, unitId: r.unitId! }));
}

/** Đơn vị `unitId` đứng được ở ô của `slot` không (ví dụ thuyền không lên bờ). */
export function canStandAt(def: ChapterDef, slot: Placement, unitId: string): boolean {
  const u = unitDef(unitId);
  if (!u) return false;
  const grid = gridFromRows(def.map.rows, def.map.legend);
  const env = def.map.environment;
  const base = grid.tiles[slot.at[1] * grid.width + slot.at[0]]!;
  const ids = env?.overrides[base] ? [env.overrides[base].high, env.overrides[base].low] : [base];
  return ids.every((id) => RULESET.terrain[id]?.moveCost[u.moveType] != null);
}

/** Phần thưởng khi thắng: thưởng chương + thưởng các nhiệm vụ đã đạt. */
export function rewardsFor(def: ChapterDef, achieved: readonly string[]): { money?: number; materials?: number; weapons?: string[] }[] {
  const objs = [def.objectives.primary, ...def.objectives.secondary, ...def.objectives.character, ...def.objectives.mastery];
  const p = RULESET.rules.progress;
  // Tiền: thưởng thắng chương và mỗi nhiệm vụ phụ đạt được (số tạm).
  const extra = objs.filter((o) => o.id !== def.objectives.primary.id && achieved.includes(o.id)).length;
  // Thao luyện: tiền đã tính sẵn trong `def.rewards` (giảm dần khi đánh lại).
  const money = def.training ? 0 : p.moneyChapterClear + extra * p.moneyObjective;
  return [...(money ? [{ money }] : []), ...(def.rewards ? [def.rewards] : []), ...objs.filter((o) => o.reward && achieved.includes(o.id)).map((o) => o.reward!)];
}

/** id đơn vị mà chương cấp sẵn vũ khí/phương tiện (đặt `weaponId` trong file chương). */
export function fixedWeaponIds(def: ChapterDef): Set<string> {
  return new Set(def.player.filter((p) => p.weaponId).map((p) => p.id));
}

/**
 * Thua khi quá giới hạn lượt. Tắt từ 07/12 tới khi cân bằng; bật lại 08/12/2026 sau khi nới giới hạn theo bot
 * (docs/implementation/balance-report.md). Đổi về false nếu cần tắt lần nữa.
 */
const TURN_LIMIT_ENFORCED = true;

/** Bỏ đoạn "trong N lượt" khỏi lời nhiệm vụ chính khi không tính giới hạn lượt. */
const withoutLimit = (o: Objectives): Objectives => (TURN_LIMIT_ENFORCED ? o : { ...o, primary: { ...o.primary, text: o.primary.text.replace(/,? trong \d+ lượt/, "") } });

export function loadChapter(id: string, opts: LoadOptions = {}): LoadedChapter {
  const { progress = emptyProgress(), difficulty = "normal" } = opts;
  const def = opts.def ?? chapterById(id);
  const areas = Object.fromEntries(Object.entries(def.areas).map(([k, v]) => [k, areaTiles(v)]));
  const scale = enemyScaleOf(def, difficulty);
  const setup: BattleSetup = {
    grid: gridFromRows(def.map.rows, def.map.legend),
    set: RULESET,
    victory: def.objectives.primary.condition,
    ...(TURN_LIMIT_ENFORCED ? { turnLimit: def.turnLimit } : {}),
    areas,
    environment: def.map.environment as TideRule | undefined,
    ...(def.map.current ? { current: def.map.current } : {}),
    reinforcements: def.reinforcements.map((w) => ({ turn: w.turn, units: w.units.map((p) => forDifficulty(instantiate(p, "enemy", areas, def.practice), scale)) })),
    items: def.items.map((it) => ({ ...it, at: [it.at[0], it.at[1]] as Pos })),
    ...(def.finds?.length ? { finds: def.finds.map((f) => ({ ...f, at: [f.at[0], f.at[1]] as Pos })) } : {}),
    lootDefs: LOOT_DEFS,
    difficulty,
    script: (def.events ?? []).map((e): ScriptEvent => ({ id: e.id, trigger: e.trigger, ...(e.if ? { if: e.if } : {}), effects: e.effects.map((x) => toEffect(x, areas, def.practice, scale)) })),
    ...(def.vision ? { vision: def.vision } : {}),
    ...(def.practice ? { practice: true } : {}),
    ...(def.fire ? { fire: def.fire } : {}),
    ...(def.talks ? { talks: def.talks } : {}),
    ...(opts.expHeir ? { expHeir: opts.expHeir } : {}),
  };
  const cleared = opts.cleared ?? {};
  const expBonus = chronicleExpBonus(RULESET.rules, sealsBesides(def.part, cleared));
  if (expBonus > 0) setup.expBonus = expBonus;
  const placements = def.player.map((p) => {
    const key = opts.deploy?.[p.id];
    const r = key ? progress.roster[key] : undefined;
    if (!key || !r?.unitId || def.deployment.forced.includes(p.id) || !canStandAt(def, p, r.unitId)) return p;
    return { id: key, unitId: r.unitId, at: p.at };
  });
  const legacy = new Set<string>();
  const players = applyRoster(
    placements.map((p) => instantiate(p, "player", areas, def.practice)),
    progress.roster,
    weapon,
    fixedWeaponIds(def),
    item,
  ).map((u) => {
    const uid = progress.roster[u.id]?.unitId ?? placementUnitId(def, u.id);
    if (u.transient || u.structure || progress.roster[u.id]?.legacy || !uid || !hasLegacy(uid, def.part, cleared)) return u;
    legacy.add(u.id);
    const stats = legacyBoost(u.stats, RULESET.rules.progress.legacyStat);
    return { ...u, stats, hp: stats.hp };
  }).map((u) => woundedStart(u, progress));
  setup.supports = linksFor(supportsOf(def.part), progress, players.map((u) => u.id));
  const units = [
    ...players,
    ...def.enemies.map((p) => instantiate(p, "enemy", areas, def.practice)).map((u, i) => forDifficulty(def.training ? scaleToLevel(u, unitDef(def.enemies[i]!.unitId)) : u, scale)),
    ...(def.wild ?? []).map((p) => instantiate(p, "wild", areas)),
  ];
  return {
    def,
    setup,
    objectives: withoutLimit(def.objectives),
    legacy,
    initial: (lootSeed?: number) => createBattle(units, { seed: def.seed, morale: def.startingMorale, playerSupply: def.startingSupply, ...(lootSeed !== undefined ? { lootSeed } : {}) }, setup),
  };
}

/** Nhân vật bị thương ở trận thắng trước vào trận với ít HP hơn (rules.wounded). */
function woundedStart(u: UnitState, progress: Progress): UnitState {
  const pct = RULESET.rules.wounded?.hpPercent;
  if (!pct || !progress.roster[u.id]?.wounded) return u;
  return { ...u, hp: Math.max(1, Math.round((u.stats.hp * pct) / 100)) };
}

/** Binh chủng hiện tại của một đơn vị phe ta: theo đội hình, còn lại theo UnitDef. */
export function classIdOf(progress: Progress, id: string, unitId: string | undefined): string | undefined {
  const r = progress.roster[id];
  if (r?.classId) return r.classId;
  return unitDef(r?.unitId ?? unitId ?? id)?.classId;
}
