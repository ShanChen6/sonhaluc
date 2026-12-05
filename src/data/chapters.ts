// Dựng BattleSetup và trạng thái đầu trận từ file chương JSON.

import type { TideRule } from "../core/environment/tide";
import { gridFromRows, type Pos } from "../core/grid/grid";
import type { Objectives } from "../core/objectives/objectives";
import { createBattle, type BattleSetup, type BattleState } from "../core/turn/battle";
import type { Effect, ScriptEvent } from "../core/turn/script";
import type { UnitState } from "../core/types";
import enemiesP1 from "../../content/units/enemies-part-1.json";
import unitsP1 from "../../content/units/part-1.json";
import enemiesP2 from "../../content/units/enemies-part-2.json";
import unitsP2 from "../../content/units/part-2.json";
import ch01 from "../../content/chapters/part-1/p1-ch01.json";
import ch02 from "../../content/chapters/part-1/p1-ch02.json";
import ch03 from "../../content/chapters/part-1/p1-ch03.json";
import ch04 from "../../content/chapters/part-1/p1-ch04.json";
import ch05 from "../../content/chapters/part-1/p1-ch05.json";
import ch06 from "../../content/chapters/part-1/p1-ch06.json";
import ch07 from "../../content/chapters/part-1/p1-ch07.json";
import ch08 from "../../content/chapters/part-1/p1-ch08.json";
import ch09 from "../../content/chapters/part-1/p1-ch09.json";
import ch10 from "../../content/chapters/part-1/p1-ch10.json";
import ch11 from "../../content/chapters/part-1/p1-ch11.json";
import ch12 from "../../content/chapters/part-1/p1-ch12.json";
import p2ch01 from "../../content/chapters/part-2/p2-ch01.json";
import p2ch02 from "../../content/chapters/part-2/p2-ch02.json";
import p2ch03 from "../../content/chapters/part-2/p2-ch03.json";
import p2ch04 from "../../content/chapters/part-2/p2-ch04.json";
import p2ch05 from "../../content/chapters/part-2/p2-ch05.json";
import p2ch06 from "../../content/chapters/part-2/p2-ch06.json";
import p2ch07 from "../../content/chapters/part-2/p2-ch07.json";
import p2ch08 from "../../content/chapters/part-2/p2-ch08.json";
import p2ch09 from "../../content/chapters/part-2/p2-ch09.json";
import p2ch10 from "../../content/chapters/part-2/p2-ch10.json";
import p2ch11 from "../../content/chapters/part-2/p2-ch11.json";
import p2ch12 from "../../content/chapters/part-2/p2-ch12.json";
import storyP1 from "../../content/dialogues/story/part-1.json";
import storyP2 from "../../content/dialogues/story/part-2.json";
import supportP1 from "../../content/dialogues/support/part-1.json";
import supportP2 from "../../content/dialogues/support/part-2.json";
import libraryP1 from "../../content/library/part-1.json";
import libraryP2 from "../../content/library/part-2.json";
import classesP1 from "../../content/classes/part-1.json";
import classesP2 from "../../content/classes/part-2.json";
import type { ClassDef } from "../core/progress/classes";
import { applyRoster, emptyProgress, linksFor, withAvatarStart, withHeirlooms, type Progress } from "../core/progress/campaign";
import type { Difficulty } from "../core/types";
import { RULESET, weapon } from "./rules";
import { chapterSchema, classFileSchema, libraryFileSchema, storyFileSchema, supportFileSchema, unitFileSchema, type ChapterDef, type LibraryPage, type StoryScene, type SupportPairDef, type UnitDef } from "./schema";

// Parse bằng Zod khi nạp: JSON nhập vào không mang kiểu tuple, và lỗi nội dung lộ ra ngay.
export const UNIT_DEFS: UnitDef[] = [unitsP1, enemiesP1, unitsP2, enemiesP2].flatMap((f) => unitFileSchema.parse(f).units);
/** Mọi chương đã có, theo thứ tự chơi (hết Phần I sang Phần II). */
export const CHAPTERS: ChapterDef[] = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10, ch11, ch12, p2ch01, p2ch02, p2ch03, p2ch04, p2ch05, p2ch06, p2ch07, p2ch08, p2ch09, p2ch10, p2ch11, p2ch12].map((c) => chapterSchema.parse(c));

export interface PartInfo {
  part: number;
  roman: string;
  name: string;
  years: string;
  /** id quân sư của đời này. */
  avatar: string;
}

/** Các phần đã có chương chơi được. */
export const PARTS: PartInfo[] = [
  { part: 1, roman: "I", name: "Nhà Ngô", years: "938–951", avatar: "quan-su-p1" },
  { part: 2, roman: "II", name: "Nhà Đinh – Tiền Lê", years: "966–982", avatar: "quan-su-p2" },
];

export const partInfo = (part: number): PartInfo => PARTS.find((p) => p.part === part)!;
export const chaptersOf = (part: number): ChapterDef[] => CHAPTERS.filter((c) => c.part === part);

/** Phần mở khi đã thắng chương cuối đã có của phần trước (Phần I luôn mở). */
export function partUnlocked(part: number, cleared: Readonly<Record<string, unknown>>): boolean {
  if (part === 1) return true;
  const prev = chaptersOf(part - 1);
  return prev.length > 0 && chaptersOf(part).length > 0 && prev.at(-1)!.id in cleared;
}

/** Chương mở theo thứ tự: chương đầu luôn mở; chương khác mở khi chương liền trước đã thắng (hoặc chính nó đã thắng). */
export function chapterUnlocked(id: string, cleared: Readonly<Record<string, unknown>>): boolean {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  if (i < 0) return false;
  return i === 0 || id in cleared || CHAPTERS[i - 1]!.id in cleared;
}
export const STORY: StoryScene[] = [storyP1, storyP2].flatMap((f) => storyFileSchema.parse(f).scenes);
/** Cặp Support theo phần. */
export const SUPPORTS: Record<number, SupportPairDef[]> = { 1: supportFileSchema.parse(supportP1).pairs, 2: supportFileSchema.parse(supportP2).pairs };

export const LIBRARY: LibraryPage[] = [libraryP1, libraryP2].flatMap((f) => libraryFileSchema.parse(f).pages);
export const CLASSES: ClassDef[] = [classesP1, classesP2].flatMap((f) => classFileSchema.parse(f).classes as ClassDef[]);

export const classById = (id: string | undefined): ClassDef | undefined => CLASSES.find((c) => c.id === id);
/** Binh chủng khởi đầu quân sư chọn được. */
export const AVATAR_CLASSES: ClassDef[] = CLASSES.filter((c) => c.avatar);
export const unitDef = (id: string | undefined): UnitDef | undefined => UNIT_DEFS.find((d) => d.id === id);

export function supportPair(id: string): SupportPairDef | undefined {
  return Object.values(SUPPORTS)
    .flat()
    .find((p) => p.id === id);
}

export function chapterById(id: string): ChapterDef {
  const c = CHAPTERS.find((x) => x.id === id);
  if (!c) throw new Error(`Không có chương ${id}`);
  return c;
}

export function sceneById(id: string): StoryScene | undefined {
  return STORY.find((s) => s.id === id);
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
  return [...def.player, ...def.enemies, ...def.reinforcements.flatMap((w) => w.units), ...spawned];
}

/** id UnitDef của một id đặt quân trong chương (kể cả đơn vị đổi phe hay do sự kiện đưa vào). */
export function placementUnitId(def: ChapterDef, id: string): string | undefined {
  return allPlacements(def).find((p) => p.id === id)?.unitId;
}

function instantiate(p: Placement, faction: "player" | "enemy", areas: Record<string, Pos[]>, playerName?: string, practice?: boolean): UnitState {
  const def = UNIT_DEFS.find((d) => d.id === p.unitId);
  if (!def) throw new Error(`Không có đơn vị ${p.unitId}`);
  const w = weapon(p.weaponId ?? def.weaponId);
  return {
    id: p.id,
    name: def.isAvatar && playerName ? playerName : def.name,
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
    isAvatar: def.isAvatar,
    isBoss: p.isBoss,
    behavior: p.behavior,
    guardArea: p.guardArea ? areas[p.guardArea] : undefined,
    skills: def.skills,
    level: p.level ?? def.level ?? 1,
    exp: 0,
    growth: faction === "player" ? def.growthRates : undefined,
    ...(def.structure ? { structure: true } : {}),
    ...(def.passive ? { passive: true } : {}),
    ...(def.transient ? { transient: true } : {}),
    ...(p.onZeroHp ? { onZeroHp: p.onZeroHp } : practice && !def.structure ? { onZeroHp: "retreat" as const } : {}),
    ...(p.goalArea ? { goalArea: areas[p.goalArea] } : {}),
    ...(p.tag ? { tag: p.tag } : {}),
  };
}

function toEffect(e: NonNullable<ChapterDef["events"]>[number]["effects"][number], areas: Record<string, Pos[]>, practice?: boolean): Effect {
  switch (e.type) {
    case "spawn":
      return { type: "spawn", units: e.units.map((p) => instantiate(p, e.faction, areas, undefined, practice)), ...(e.exact ? { exact: true } : {}) };
    case "set-tiles":
      return { type: "set-tiles", tiles: areas[e.area] ?? [], terrain: e.terrain };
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
  initial: () => BattleState;
}

export interface LoadOptions {
  playerName?: string;
  progress?: Progress;
  difficulty?: Difficulty;
  /** Đổi quân ở màn chuẩn bị: id ô đặt quân (không bắt buộc) → id đơn vị trong đội hình đã lưu. */
  deploy?: Record<string, string>;
  /** Người nhận EXP phụ từ quân đồng hành (id đơn vị phe ta). */
  expHeir?: string;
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
      return !here.has(id) && d && d.part === def.part && !d.isAvatar && !d.transient && (!d.chapters || d.chapters.includes(def.number));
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
export function rewardsFor(def: ChapterDef, achieved: readonly string[]): { materials?: number; weapons?: string[] }[] {
  const objs = [def.objectives.primary, ...def.objectives.secondary, ...def.objectives.character, ...def.objectives.mastery];
  return [...(def.rewards ? [def.rewards] : []), ...objs.filter((o) => o.reward && achieved.includes(o.id)).map((o) => o.reward!)];
}

/** id đơn vị mà chương cấp sẵn vũ khí/phương tiện (đặt `weaponId` trong file chương). */
export function fixedWeaponIds(def: ChapterDef): Set<string> {
  return new Set(def.player.filter((p) => p.weaponId).map((p) => p.id));
}

export function loadChapter(id: string, opts: LoadOptions = {}): LoadedChapter {
  const { playerName, progress = emptyProgress(), difficulty = "normal" } = opts;
  const def = chapterById(id);
  const areas = Object.fromEntries(Object.entries(def.areas).map(([k, v]) => [k, areaTiles(v)]));
  const setup: BattleSetup = {
    grid: gridFromRows(def.map.rows, def.map.legend),
    set: RULESET,
    victory: def.objectives.primary.condition,
    turnLimit: def.turnLimit,
    areas,
    environment: def.map.environment as TideRule | undefined,
    reinforcements: def.reinforcements.map((w) => ({ turn: w.turn, units: w.units.map((p) => instantiate(p, "enemy", areas, undefined, def.practice)) })),
    items: def.items.map((it) => ({ ...it, at: [it.at[0], it.at[1]] as Pos })),
    difficulty,
    script: (def.events ?? []).map((e): ScriptEvent => ({ id: e.id, trigger: e.trigger, ...(e.if ? { if: e.if } : {}), effects: e.effects.map((x) => toEffect(x, areas, def.practice)) })),
    ...(def.vision ? { vision: def.vision } : {}),
    ...(def.practice ? { practice: true } : {}),
    ...(def.fire ? { fire: def.fire } : {}),
    ...(opts.expHeir ? { expHeir: opts.expHeir } : {}),
  };
  const placements = def.player.map((p) => {
    const key = opts.deploy?.[p.id];
    const r = key ? progress.roster[key] : undefined;
    if (!key || !r?.unitId || def.deployment.forced.includes(p.id) || !canStandAt(def, p, r.unitId)) return p;
    return { id: key, unitId: r.unitId, at: p.at };
  });
  const heirlooms = (progress.heirlooms ?? []).filter((h) => h.part <= def.part);
  const players = applyRoster(
    placements.map((p) => {
      const u = instantiate(p, "player", areas, playerName, def.practice);
      // Quân sư đời mới chưa có trong đội hình: áp binh chủng đã chọn và báu vật gia truyền vào chỉ số khởi đầu.
      if (u.isAvatar && !progress.roster[u.id]) {
        const cls = classById(progress.avatarClass?.[String(def.part)]);
        if (cls?.avatar) {
          u.stats = withAvatarStart(u.stats, cls.avatar.start);
          u.weapon = weapon(cls.avatar.weaponId);
          u.durability = u.weapon.durability;
        }
        u.stats = withHeirlooms(u.stats, heirlooms);
        u.hp = u.stats.hp;
      }
      return u;
    }),
    progress.roster,
    weapon,
    fixedWeaponIds(def),
  );
  setup.supports = linksFor(SUPPORTS[def.part] ?? [], progress, players.map((u) => u.id));
  const units = [...players, ...def.enemies.map((p) => instantiate(p, "enemy", areas, undefined, def.practice))];
  return {
    def,
    setup,
    objectives: def.objectives,
    initial: () => createBattle(units, { seed: def.seed, morale: def.startingMorale, playerSupply: def.startingSupply }, setup),
  };
}

/** Binh chủng hiện tại của một đơn vị phe ta: theo đội hình, quân sư thì theo lựa chọn đầu phần, còn lại theo UnitDef. */
export function classIdOf(progress: Progress, id: string, unitId: string | undefined): string | undefined {
  const r = progress.roster[id];
  if (r?.classId) return r.classId;
  const ud = unitDef(r?.unitId ?? unitId ?? id);
  if (ud?.isAvatar) return progress.avatarClass?.[String(ud.part)] ?? ud.classId;
  return ud?.classId;
}
