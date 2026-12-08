// Diễn võ trường: trận thao luyện dựng trong code cho từng phần (npc-cua-hang-thao-luyen.md mục 3).
// Thao luyện là bối cảnh hư cấu, không gắn trận có thật.

import trainingFile from "../../content/training/training.json";
import type { Progress } from "../core/progress/campaign";
import type { Difficulty } from "../core/types";
import { chapterIdsOf, chaptersOf, isKeyDef, partInfo, unitDef, UNIT_DEFS } from "./chapters";
import { RULESET } from "./rules";
import type { ChapterDef } from "./schema";

type Placement = ChapterDef["player"][number];

interface TierDef {
  name: string;
  levelDelta: number;
  extra: number;
  money: number;
  materials: number;
}

interface TrainingMap {
  name: string;
  legend: Record<string, string>;
  rows: string[];
  playerStart: [number, number][];
  enemyStart: [number, number][];
}

const DATA = trainingFile as unknown as {
  turnLimit: number;
  maxDeploy: number;
  minTeam: number;
  falloffPercent: number;
  floorPercent: number;
  tiers: Record<Difficulty, TierDef>;
  enemies: string[];
  maps: TrainingMap[];
};

export const TRAINING_TIERS: readonly Difficulty[] = ["easy", "normal", "hard"];
export const tierName = (t: Difficulty): string => DATA.tiers[t].name;

export const trainingId = (part: number, tier: Difficulty): string => `p${part}-thao-luyen-${tier}`;

export function parseTrainingId(id: string): { part: number; tier: Difficulty } | null {
  const m = /^p(\d+)-thao-luyen-(easy|normal|hard)$/.exec(id);
  return m ? { part: Number(m[1]), tier: m[2] as Difficulty } : null;
}

/** Chặng hiện tại: số chương (không tính ngoại truyện) đã thắng của phần. Diễn võ trường mở từ chặng 1. */
export const trainingStage = (part: number, cleared: Readonly<Record<string, unknown>>): number => chapterIdsOf(part, { main: true }).filter((id) => id in cleared).length;

/** Số lần đã thắng mức `tier` trong chặng `stage`. */
const runsOf = (progress: Progress, stage: number, tier: Difficulty): number => (progress.training?.stage === stage ? (progress.training.runs[tier] ?? 0) : 0);

/** Thưởng của lần thắng kế tiếp: tiền giảm dần khi đánh lại cùng mức trong cùng chặng; vật liệu rèn chỉ lần đầu. */
export function trainingReward(progress: Progress, stage: number, tier: Difficulty): { money: number; materials: number } {
  const runs = runsOf(progress, stage, tier);
  const t = DATA.tiers[tier];
  const pct = Math.max(DATA.floorPercent, 100 - DATA.falloffPercent * runs);
  return { money: Math.round((t.money * pct) / 100), materials: runs === 0 ? t.materials : 0 };
}

/** Ghi một lần thắng thao luyện (sang chặng mới thì đếm lại). */
export function recordTraining(progress: Progress, stage: number, tier: Difficulty): Progress {
  const runs = progress.training?.stage === stage ? { ...progress.training.runs } : {};
  runs[tier] = (runs[tier] ?? 0) + 1;
  return { ...progress, training: { stage, runs } };
}

/** Nhân vật chủ chốt của phần đã có mặt ở các chương đã thắng hoặc trong đội hình: id đặt quân → id UnitDef. */
function keyCharacters(part: number, progress: Progress, cleared: Readonly<Record<string, unknown>>): Map<string, string> {
  const out = new Map<string, string>();
  for (const c of chaptersOf(part).filter((x) => x.id in cleared)) for (const p of c.player) if (isKeyDef(unitDef(p.unitId))) out.set(p.id, p.unitId);
  for (const [id, r] of Object.entries(progress.roster)) if (r.unitId && isKeyDef(unitDef(r.unitId))) out.set(id, r.unitId);
  return out;
}

const canStand = (map: TrainingMap, at: [number, number], unitId: string): boolean => {
  const t = map.legend[map.rows[at[1]]![at[0]]!]!;
  const u = unitDef(unitId);
  return !!u && RULESET.terrain[t]?.moveCost[u.moveType] != null;
};

/** Dựng trận thao luyện mức `tier` của phần `part` theo đội hình hiện có. */
export function trainingDef(part: number, tier: Difficulty, progress: Progress, cleared: Readonly<Record<string, unknown>>): ChapterDef {
  const stage = trainingStage(part, cleared);
  const runs = runsOf(progress, stage, tier);
  const t = DATA.tiers[tier];
  const map = DATA.maps[(part + stage) % DATA.maps.length]!;
  const hero = partInfo(part).hero;
  const levelOf = (id: string, unitId: string) => progress.roster[id]?.level ?? unitDef(unitId)?.level ?? 1;
  const keys = [...keyCharacters(part, progress, cleared)]
    .filter(([, uid]) => canStand(map, map.playerStart[0]!, uid))
    .sort((a, b) => Number(b[0] === hero) - Number(a[0] === hero) || levelOf(b[0], b[1]) - levelOf(a[0], a[1]) || a[0].localeCompare(b[0]))
    .slice(0, DATA.maxDeploy);
  const player: Placement[] = keys.map(([id, unitId], i) => ({ id, unitId, at: map.playerStart[i]! }));
  // Đội quá ít thì thêm binh lính thao luyện (NPC) lấy từ quân không tên của phần.
  const drill = UNIT_DEFS.find((d) => d.part === part && !d.isHistorical && !d.structure && !d.passive && d.moveType === "foot" && d.growthRates);
  for (let i = 1; drill && player.length < DATA.minTeam; i++) player.push({ id: `binh-thao-luyen-${i}`, unitId: drill.id, at: map.playerStart[player.length]! });
  const avg = keys.length ? keys.reduce((n, [id, uid]) => n + levelOf(id, uid), 0) / keys.length : 1;
  const level = Math.max(1, Math.min(20, Math.round(avg) + t.levelDelta));
  const enemies: Placement[] = Array.from({ length: Math.min(map.enemyStart.length, player.length + t.extra) }, (_, i) => ({
    id: `dien-vo-${i + 1}`,
    unitId: DATA.enemies[i % DATA.enemies.length]!,
    at: map.enemyStart[i]!,
    level,
  }));
  const reward = trainingReward(progress, stage, tier);
  return {
    id: trainingId(part, tier),
    part,
    stage: 1,
    number: Math.max(1, stage),
    title: `Diễn võ trường · ${t.name}`,
    context: `Thao luyện ở ${map.name.toLowerCase()} (hư cấu): đánh với quân diễn võ cấp ${level}. Thua không mất gì; vũ khí vẫn mòn.`,
    seed: part * 1000 + stage * 37 + runs * 7 + TRAINING_TIERS.indexOf(tier),
    map: { legend: map.legend, rows: map.rows },
    areas: {},
    turnLimit: DATA.turnLimit,
    startingSupply: 60,
    startingMorale: 60,
    player,
    enemies,
    reinforcements: [],
    items: [],
    objectives: { primary: { id: "main", text: `Hạ hết quân diễn võ trong ${DATA.turnLimit} lượt`, condition: { type: "defeat-all" } }, secondary: [], character: [], mastery: [] },
    hints: ["Diễn võ trường: thắng để lấy EXP, tiền và vật liệu rèn. Đánh lại cùng mức trong cùng chặng thì tiền thưởng giảm dần."],
    rewards: { money: reward.money, ...(reward.materials ? { materials: reward.materials } : {}) },
    deployment: { forced: player.map((p) => p.id) },
    dialogues: {},
    training: true,
  };
}
