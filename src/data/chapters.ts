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
import p1ch01 from "../../content/chapters/part-1/p1-ch01.json";
import p1ch02 from "../../content/chapters/part-1/p1-ch02.json";
import p1ch03 from "../../content/chapters/part-1/p1-ch03.json";
import p1ch04 from "../../content/chapters/part-1/p1-ch04.json";
import p1ch05 from "../../content/chapters/part-1/p1-ch05.json";
import p1ch06 from "../../content/chapters/part-1/p1-ch06.json";
import p1ch07 from "../../content/chapters/part-1/p1-ch07.json";
import p1ch08 from "../../content/chapters/part-1/p1-ch08.json";
import p1ch09 from "../../content/chapters/part-1/p1-ch09.json";
import p1ch10 from "../../content/chapters/part-1/p1-ch10.json";
import p1ch11 from "../../content/chapters/part-1/p1-ch11.json";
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
import p3ch01 from "../../content/chapters/part-3/p3-ch01.json";
import p3ch02 from "../../content/chapters/part-3/p3-ch02.json";
import p3ch03 from "../../content/chapters/part-3/p3-ch03.json";
import p3ch04 from "../../content/chapters/part-3/p3-ch04.json";
import p3ch05 from "../../content/chapters/part-3/p3-ch05.json";
import p3ch06 from "../../content/chapters/part-3/p3-ch06.json";
import p3ch07 from "../../content/chapters/part-3/p3-ch07.json";
import p3ch08 from "../../content/chapters/part-3/p3-ch08.json";
import p3ch09 from "../../content/chapters/part-3/p3-ch09.json";
import p3ch10 from "../../content/chapters/part-3/p3-ch10.json";
import p3ch11 from "../../content/chapters/part-3/p3-ch11.json";
import p3ch12 from "../../content/chapters/part-3/p3-ch12.json";
import p4ch01 from "../../content/chapters/part-4/p4-ch01.json";
import p4ch02 from "../../content/chapters/part-4/p4-ch02.json";
import p4ch03 from "../../content/chapters/part-4/p4-ch03.json";
import p4ch04 from "../../content/chapters/part-4/p4-ch04.json";
import p4ch05 from "../../content/chapters/part-4/p4-ch05.json";
import p4ch06 from "../../content/chapters/part-4/p4-ch06.json";
import p4ch07 from "../../content/chapters/part-4/p4-ch07.json";
import p4ch08 from "../../content/chapters/part-4/p4-ch08.json";
import p4ch09 from "../../content/chapters/part-4/p4-ch09.json";
import p4ch10 from "../../content/chapters/part-4/p4-ch10.json";
import p5ch01 from "../../content/chapters/part-5/p5-ch01.json";
import p5ch02 from "../../content/chapters/part-5/p5-ch02.json";
import p5ch03 from "../../content/chapters/part-5/p5-ch03.json";
import p5ch04 from "../../content/chapters/part-5/p5-ch04.json";
import p5ch05 from "../../content/chapters/part-5/p5-ch05.json";
import p5ch06 from "../../content/chapters/part-5/p5-ch06.json";
import p5ch07 from "../../content/chapters/part-5/p5-ch07.json";
import p5ch08 from "../../content/chapters/part-5/p5-ch08.json";
import p5ch09 from "../../content/chapters/part-5/p5-ch09.json";
import p5ch10 from "../../content/chapters/part-5/p5-ch10.json";
import p5ch11 from "../../content/chapters/part-5/p5-ch11.json";
import p6ch01 from "../../content/chapters/part-6/p6-ch01.json";
import p6ch02 from "../../content/chapters/part-6/p6-ch02.json";
import p6ch03 from "../../content/chapters/part-6/p6-ch03.json";
import p6ch04 from "../../content/chapters/part-6/p6-ch04.json";
import p6ch05 from "../../content/chapters/part-6/p6-ch05.json";
import p6ch06 from "../../content/chapters/part-6/p6-ch06.json";
import p6ch07 from "../../content/chapters/part-6/p6-ch07.json";
import p6ch08 from "../../content/chapters/part-6/p6-ch08.json";
import p6ch09 from "../../content/chapters/part-6/p6-ch09.json";
import p6ch10 from "../../content/chapters/part-6/p6-ch10.json";
import p6ch11 from "../../content/chapters/part-6/p6-ch11.json";
import p6ch12 from "../../content/chapters/part-6/p6-ch12.json";
import p6ch13 from "../../content/chapters/part-6/p6-ch13.json";
import p6ch14 from "../../content/chapters/part-6/p6-ch14.json";
import p6ch15 from "../../content/chapters/part-6/p6-ch15.json";
import p6ch16 from "../../content/chapters/part-6/p6-ch16.json";
import p7ch01 from "../../content/chapters/part-7/p7-ch01.json";
import p7ch02 from "../../content/chapters/part-7/p7-ch02.json";
import p7ch03 from "../../content/chapters/part-7/p7-ch03.json";
import p7ch04 from "../../content/chapters/part-7/p7-ch04.json";
import p7ch05 from "../../content/chapters/part-7/p7-ch05.json";
import p7ch06 from "../../content/chapters/part-7/p7-ch06.json";
import p7ch07 from "../../content/chapters/part-7/p7-ch07.json";
import p7ch08 from "../../content/chapters/part-7/p7-ch08.json";
import p7ch09 from "../../content/chapters/part-7/p7-ch09.json";
import p7ch10 from "../../content/chapters/part-7/p7-ch10.json";
import p7ch11 from "../../content/chapters/part-7/p7-ch11.json";
import p8ch01 from "../../content/chapters/part-8/p8-ch01.json";
import p8ch02 from "../../content/chapters/part-8/p8-ch02.json";
import p8ch03 from "../../content/chapters/part-8/p8-ch03.json";
import p8ch04 from "../../content/chapters/part-8/p8-ch04.json";
import p8ch05 from "../../content/chapters/part-8/p8-ch05.json";
import p8ch06 from "../../content/chapters/part-8/p8-ch06.json";
import p8ch07 from "../../content/chapters/part-8/p8-ch07.json";
import p8ch08 from "../../content/chapters/part-8/p8-ch08.json";
import p8ch09 from "../../content/chapters/part-8/p8-ch09.json";
import p8ch10 from "../../content/chapters/part-8/p8-ch10.json";
import p8ch11 from "../../content/chapters/part-8/p8-ch11.json";
import p8ch12 from "../../content/chapters/part-8/p8-ch12.json";
import p8ch13 from "../../content/chapters/part-8/p8-ch13.json";
import p9ch01 from "../../content/chapters/part-9/p9-ch01.json";
import p9ch02 from "../../content/chapters/part-9/p9-ch02.json";
import p9ch03 from "../../content/chapters/part-9/p9-ch03.json";
import p9ch04 from "../../content/chapters/part-9/p9-ch04.json";
import p9ch05 from "../../content/chapters/part-9/p9-ch05.json";
import p9ch06 from "../../content/chapters/part-9/p9-ch06.json";
import p9ch07 from "../../content/chapters/part-9/p9-ch07.json";
import p9ch08 from "../../content/chapters/part-9/p9-ch08.json";
import p9ch09 from "../../content/chapters/part-9/p9-ch09.json";
import p9ch10 from "../../content/chapters/part-9/p9-ch10.json";
import p9ch11 from "../../content/chapters/part-9/p9-ch11.json";
import p10ch01 from "../../content/chapters/part-10/p10-ch01.json";
import p10ch02 from "../../content/chapters/part-10/p10-ch02.json";
import p10ch03 from "../../content/chapters/part-10/p10-ch03.json";
import p10ch04 from "../../content/chapters/part-10/p10-ch04.json";
import p10ch05 from "../../content/chapters/part-10/p10-ch05.json";
import p10ch06 from "../../content/chapters/part-10/p10-ch06.json";
import p10ch07 from "../../content/chapters/part-10/p10-ch07.json";
import p10ch08 from "../../content/chapters/part-10/p10-ch08.json";
import p10ch09 from "../../content/chapters/part-10/p10-ch09.json";
import p10ch10 from "../../content/chapters/part-10/p10-ch10.json";
import p10ch11 from "../../content/chapters/part-10/p10-ch11.json";
import p10ch12 from "../../content/chapters/part-10/p10-ch12.json";
import storyP1 from "../../content/dialogues/story/part-1.json";
import storyP2 from "../../content/dialogues/story/part-2.json";
import storyP3 from "../../content/dialogues/story/part-3.json";
import storyP4 from "../../content/dialogues/story/part-4.json";
import storyP5 from "../../content/dialogues/story/part-5.json";
import storyP6 from "../../content/dialogues/story/part-6.json";
import storyP7 from "../../content/dialogues/story/part-7.json";
import storyP8 from "../../content/dialogues/story/part-8.json";
import storyP9 from "../../content/dialogues/story/part-9.json";
import storyP10 from "../../content/dialogues/story/part-10.json";
import supportP1 from "../../content/dialogues/support/part-1.json";
import supportP2 from "../../content/dialogues/support/part-2.json";
import supportP3 from "../../content/dialogues/support/part-3.json";
import supportP4 from "../../content/dialogues/support/part-4.json";
import supportP5 from "../../content/dialogues/support/part-5.json";
import supportP6 from "../../content/dialogues/support/part-6.json";
import supportP7 from "../../content/dialogues/support/part-7.json";
import supportP8 from "../../content/dialogues/support/part-8.json";
import supportP9 from "../../content/dialogues/support/part-9.json";
import supportP10 from "../../content/dialogues/support/part-10.json";
import libraryP1 from "../../content/library/part-1.json";
import libraryP2 from "../../content/library/part-2.json";
import libraryP3 from "../../content/library/part-3.json";
import libraryP4 from "../../content/library/part-4.json";
import libraryP5 from "../../content/library/part-5.json";
import libraryP6 from "../../content/library/part-6.json";
import libraryP7 from "../../content/library/part-7.json";
import libraryP8 from "../../content/library/part-8.json";
import libraryP9 from "../../content/library/part-9.json";
import libraryP10 from "../../content/library/part-10.json";
import classTree from "../../content/classes/tree.json";
import type { ClassDef } from "../core/progress/classes";
import { applyRoster, chronicleExpBonus, emptyProgress, legacyBoost, linksFor, type Progress } from "../core/progress/campaign";
import type { Difficulty } from "../core/types";
import { item, LOOT_DEFS, RULESET, weapon } from "./rules";
import { chapterSchema, classFileSchema, libraryFileSchema, storyFileSchema, supportFileSchema, unitFileSchema, type ChapterDef, type LibraryPage, type StoryScene, type SupportPairDef, type UnitDef } from "./schema";

// Parse bằng Zod khi nạp: JSON nhập vào không mang kiểu tuple, và lỗi nội dung lộ ra ngay.
export const UNIT_DEFS: UnitDef[] = [unitsP1, enemiesP1, unitsP2, enemiesP2, unitsP4, enemiesP4, unitsP5, enemiesP5, unitsP6, enemiesP6, unitsP7, enemiesP7, unitsP8, enemiesP8, unitsP9, enemiesP9, unitsP10, enemiesP10, unitsTraining, unitsWild].flatMap((f) => unitFileSchema.parse(f).units);
/** Mọi chương đã có, theo thứ tự chơi (hết phần này sang phần sau). */
export const CHAPTERS: ChapterDef[] = [p1ch01, p1ch02, p1ch03, p1ch04, p1ch05, p1ch06, p1ch07, p1ch08, p1ch09, p1ch10, p1ch11, p2ch01, p2ch02, p2ch03, p2ch04, p2ch05, p2ch06, p2ch07, p2ch08, p2ch09, p2ch10, p2ch11, p2ch12, p3ch01, p3ch02, p3ch03, p3ch04, p3ch05, p3ch06, p3ch07, p3ch08, p3ch09, p3ch10, p3ch11, p3ch12, p4ch01, p4ch02, p4ch03, p4ch04, p4ch05, p4ch06, p4ch07, p4ch08, p4ch09, p4ch10, p5ch01, p5ch02, p5ch03, p5ch04, p5ch05, p5ch06, p5ch07, p5ch08, p5ch09, p5ch10, p5ch11, p6ch01, p6ch02, p6ch03, p6ch04, p6ch05, p6ch06, p6ch07, p6ch08, p6ch09, p6ch10, p6ch11, p6ch12, p6ch13, p6ch14, p6ch15, p6ch16, p7ch01, p7ch02, p7ch03, p7ch04, p7ch05, p7ch06, p7ch07, p7ch08, p7ch09, p7ch10, p7ch11, p8ch01, p8ch02, p8ch03, p8ch04, p8ch05, p8ch06, p8ch07, p8ch08, p8ch09, p8ch10, p8ch11, p8ch12, p8ch13, p9ch01, p9ch02, p9ch03, p9ch04, p9ch05, p9ch06, p9ch07, p9ch08, p9ch09, p9ch10, p9ch11, p10ch01, p10ch02, p10ch03, p10ch04, p10ch05, p10ch06, p10ch07, p10ch08, p10ch09, p10ch10, p10ch11, p10ch12].map((c) => chapterSchema.parse(c));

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
export const chaptersOf = (part: number): ChapterDef[] => CHAPTERS.filter((c) => c.part === part);
/** Nhãn chương: "Chương N", ngoại truyện thì "Ngoại truyện". */
export const chapterLabel = (c: Pick<ChapterDef, "number" | "side">): string => (c.side ? "Ngoại truyện" : `Chương ${c.number}`);

/** Mười phần là chiến dịch độc lập: phần nào đã có chương thì mở ngay, chơi theo thứ tự nào cũng được. */
export function partUnlocked(part: number): boolean {
  return chaptersOf(part).length > 0;
}

/** Chương mở theo thứ tự trong phần: chương đầu mỗi phần luôn mở; chương khác mở khi chương liền trước cùng phần đã thắng. */
export function chapterUnlocked(id: string, cleared: Readonly<Record<string, unknown>>): boolean {
  const c = CHAPTERS.find((x) => x.id === id);
  if (!c) return false;
  const list = chaptersOf(c.part);
  const i = list.indexOf(c);
  return i === 0 || id in cleared || list[i - 1]!.id in cleared;
}

/** Ấn Biên niên: phần đã thắng chương cuối (của các chương đã có, không tính ngoại truyện). */
export function partSealed(part: number, cleared: Readonly<Record<string, unknown>>): boolean {
  const list = chaptersOf(part).filter((c) => !c.side);
  return list.length > 0 && list.at(-1)!.id in cleared;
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

export const STORY: StoryScene[] = [storyP1, storyP2, storyP3, storyP4, storyP5, storyP6, storyP7, storyP8, storyP9, storyP10].flatMap((f) => storyFileSchema.parse(f).scenes);
/** Cặp Support theo phần. */
export const SUPPORTS: Record<number, SupportPairDef[]> = { 1: supportFileSchema.parse(supportP1).pairs, 2: supportFileSchema.parse(supportP2).pairs, 3: supportFileSchema.parse(supportP3).pairs, 4: supportFileSchema.parse(supportP4).pairs, 5: supportFileSchema.parse(supportP5).pairs, 6: supportFileSchema.parse(supportP6).pairs, 7: supportFileSchema.parse(supportP7).pairs, 8: supportFileSchema.parse(supportP8).pairs, 9: supportFileSchema.parse(supportP9).pairs, 10: supportFileSchema.parse(supportP10).pairs };

export const LIBRARY: LibraryPage[] = [libraryP1, libraryP2, libraryP3, libraryP4, libraryP5, libraryP6, libraryP7, libraryP8, libraryP9, libraryP10].flatMap((f) => libraryFileSchema.parse(f).pages);
export const CLASSES: ClassDef[] = classFileSchema.parse(classTree).classes as ClassDef[];

export const classById = (id: string | undefined): ClassDef | undefined => CLASSES.find((c) => c.id === id);
export const unitDef = (id: string | undefined): UnitDef | undefined => UNIT_DEFS.find((d) => d.id === id);

/** Nhân vật chủ chốt: nhân vật lịch sử không phải khách mời, công trình. Chỉ họ nhận EXP, vào đội hình và có túi đồ; còn lại là NPC (Shan chốt 06/12/2026). */
export const isKeyDef = (d: UnitDef | undefined): boolean => !!d && d.isHistorical && !d.transient && !d.structure;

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

/** id cảnh trước/sau trận của chương, theo thứ tự chiếu. */
export const sceneIds = (x: string | string[] | undefined): string[] => (x === undefined ? [] : typeof x === "string" ? [x] : x);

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

function toEffect(e: NonNullable<ChapterDef["events"]>[number]["effects"][number], areas: Record<string, Pos[]>, practice?: boolean): Effect {
  switch (e.type) {
    case "spawn":
      return { type: "spawn", units: e.units.map((p) => instantiate(p, e.faction, areas, practice)), ...(e.exact ? { exact: true } : {}) };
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
 * Thua khi quá giới hạn lượt: TẮT tạm (Shan 07/12/2026), bật lại khi cân bằng. `turnLimit` vẫn giữ trong file chương;
 * nhiệm vụ tinh thông "xong trong N lượt" vẫn tính.
 */
const TURN_LIMIT_ENFORCED = false;

/** Bỏ đoạn "trong N lượt" khỏi lời nhiệm vụ chính khi không tính giới hạn lượt. */
const withoutLimit = (o: Objectives): Objectives => (TURN_LIMIT_ENFORCED ? o : { ...o, primary: { ...o.primary, text: o.primary.text.replace(/,? trong \d+ lượt/, "") } });

export function loadChapter(id: string, opts: LoadOptions = {}): LoadedChapter {
  const { progress = emptyProgress(), difficulty = "normal" } = opts;
  const def = opts.def ?? chapterById(id);
  const areas = Object.fromEntries(Object.entries(def.areas).map(([k, v]) => [k, areaTiles(v)]));
  const setup: BattleSetup = {
    grid: gridFromRows(def.map.rows, def.map.legend),
    set: RULESET,
    victory: def.objectives.primary.condition,
    ...(TURN_LIMIT_ENFORCED ? { turnLimit: def.turnLimit } : {}),
    areas,
    environment: def.map.environment as TideRule | undefined,
    ...(def.map.current ? { current: def.map.current } : {}),
    reinforcements: def.reinforcements.map((w) => ({ turn: w.turn, units: w.units.map((p) => instantiate(p, "enemy", areas, def.practice)) })),
    items: def.items.map((it) => ({ ...it, at: [it.at[0], it.at[1]] as Pos })),
    ...(def.finds?.length ? { finds: def.finds.map((f) => ({ ...f, at: [f.at[0], f.at[1]] as Pos })) } : {}),
    lootDefs: LOOT_DEFS,
    difficulty,
    script: (def.events ?? []).map((e): ScriptEvent => ({ id: e.id, trigger: e.trigger, ...(e.if ? { if: e.if } : {}), effects: e.effects.map((x) => toEffect(x, areas, def.practice)) })),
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
  });
  setup.supports = linksFor(SUPPORTS[def.part] ?? [], progress, players.map((u) => u.id));
  const units = [
    ...players,
    ...def.enemies.map((p) => instantiate(p, "enemy", areas, def.practice)).map((u, i) => (def.training ? scaleToLevel(u, unitDef(def.enemies[i]!.unitId)) : u)),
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

/** Binh chủng hiện tại của một đơn vị phe ta: theo đội hình, còn lại theo UnitDef. */
export function classIdOf(progress: Progress, id: string, unitId: string | undefined): string | undefined {
  const r = progress.roster[id];
  if (r?.classId) return r.classId;
  return unitDef(r?.unitId ?? unitId ?? id)?.classId;
}
