// Dựng BattleSetup và trạng thái đầu trận từ file chương JSON.

import type { TideRule } from "../core/environment/tide";
import { gridFromRows, type Pos } from "../core/grid/grid";
import type { Objectives } from "../core/objectives/objectives";
import { createBattle, type BattleSetup, type BattleState } from "../core/turn/battle";
import type { UnitState } from "../core/types";
import enemiesP1 from "../../content/units/enemies-part-1.json";
import unitsP1 from "../../content/units/part-1.json";
import ch01 from "../../content/chapters/part-1/p1-ch01.json";
import ch06 from "../../content/chapters/part-1/p1-ch06.json";
import storyP1 from "../../content/dialogues/story/part-1.json";
import supportP1 from "../../content/dialogues/support/part-1.json";
import libraryP1 from "../../content/library/part-1.json";
import { applyRoster, emptyProgress, linksFor, type Progress } from "../core/progress/campaign";
import type { Difficulty } from "../core/types";
import { RULESET, weapon } from "./rules";
import { chapterSchema, libraryFileSchema, storyFileSchema, supportFileSchema, unitFileSchema, type ChapterDef, type LibraryPage, type StoryScene, type SupportPairDef, type UnitDef } from "./schema";

// Parse bằng Zod khi nạp: JSON nhập vào không mang kiểu tuple, và lỗi nội dung lộ ra ngay.
export const UNIT_DEFS: UnitDef[] = [unitsP1, enemiesP1].flatMap((f) => unitFileSchema.parse(f).units);
export const CHAPTERS: ChapterDef[] = [ch01, ch06].map((c) => chapterSchema.parse(c));
export const STORY: StoryScene[] = storyFileSchema.parse(storyP1).scenes;
/** Cặp Support theo phần (hiện mới nạp Phần I). */
export const SUPPORTS: Record<number, SupportPairDef[]> = { 1: supportFileSchema.parse(supportP1).pairs };

export const LIBRARY: LibraryPage[] = libraryFileSchema.parse(libraryP1).pages;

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

function instantiate(p: Placement, faction: "player" | "enemy", areas: Record<string, Pos[]>, playerName?: string): UnitState {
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
    acted: false,
    isProtected: def.isProtected,
    isAvatar: def.isAvatar,
    isBoss: p.isBoss,
    behavior: p.behavior,
    guardArea: p.guardArea ? areas[p.guardArea] : undefined,
    skills: def.skills,
    level: p.level ?? def.level ?? 1,
    exp: 0,
    growth: faction === "player" ? def.growthRates : undefined,
  };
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
    reinforcements: def.reinforcements.map((w) => ({ turn: w.turn, units: w.units.map((p) => instantiate(p, "enemy", areas)) })),
    items: def.items.map((it) => ({ ...it, at: [it.at[0], it.at[1]] as Pos })),
    difficulty,
  };
  const players = applyRoster(
    def.player.map((p) => instantiate(p, "player", areas, playerName)),
    progress.roster,
  );
  setup.supports = linksFor(SUPPORTS[def.part] ?? [], progress, players.map((u) => u.id));
  const units = [...players, ...def.enemies.map((p) => instantiate(p, "enemy", areas))];
  return {
    def,
    setup,
    objectives: def.objectives,
    initial: () => createBattle(units, { seed: def.seed, morale: def.startingMorale, playerSupply: def.startingSupply }, setup),
  };
}
