// Schema Zod cho file nội dung (content/). `pnpm content:check` dùng các schema này để báo lỗi sớm.

import { z } from "zod";
import type { Condition } from "../core/objectives/objectives";

const pos = z.tuple([z.number().int().nonnegative(), z.number().int().nonnegative()]);
const statsShape = { hp: z.number(), atk: z.number(), def: z.number(), res: z.number(), dex: z.number(), spd: z.number(), lck: z.number(), mov: z.number() };
const stats = z.object(statsShape).strict();
const moveType = z.enum(["foot", "cavalry", "heavy", "boat-light", "boat-heavy", "amphibious", "aquatic"]);
const archetype = z.enum(["lord", "vanguard", "flanker", "wall", "tactician", "support", "ranged", "siege", "beast"]);
const behavior = z.enum(["charge", "hold", "guard-area", "in-range", "flee", "raid", "march"]);
const faction = z.enum(["player", "enemy"]);
/** Phe khi sinh đơn vị: thêm thú hoang. */
const spawnFaction = z.enum(["player", "enemy", "wild"]);

export const unitDefSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(1),
    label: z.string().min(1).max(6),
    part: z.number().int().min(1).max(10),
    isHistorical: z.boolean(),
    isProtected: z.boolean().optional(),
    archetypes: z.array(archetype).min(1),
    moveType,
    classId: z.string().optional(),
    weaponId: z.string(),
    skills: z.array(z.string()).optional(),
    personalSkill: z.object({ name: z.string(), text: z.string() }).optional(),
    level: z.number().int().min(1).max(20).optional(),
    /** Công trình: không di chuyển, vẽ ô vuông, không vào đội hình. */
    structure: z.boolean().optional(),
    /** Không hành động, không phản đòn. */
    passive: z.boolean().optional(),
    /** Khiên binh (đỡ cung nỏ, bị rìu khắc). */
    shield: z.boolean().optional(),
    /** Thú hoang: Lương thảo phe ta nhận khi đuổi hoặc hạ được. */
    food: z.number().int().positive().optional(),
    /** Không ghi vào đội hình (dân thường, cận thần). */
    transient: z.boolean().optional(),
    /** Cùng một nhân vật lịch sử ở phần khác (id UnitDef gốc), để tính Di sản nhân vật. */
    legacyOf: z.string().optional(),
    /** Các chương nhân vật có mặt ở phe ta (đổi quân ở màn chuẩn bị chỉ đưa ra được trong các chương này). */
    chapters: z.array(z.string().regex(/^p([1-9]|10)-ch(0[1-9]|1[0-9]|20)$/)).optional(),
    stats,
    growthRates: stats.optional(),
  })
  .strict();

export const unitFileSchema = z.object({ $comment: z.string().optional(), units: z.array(unitDefSchema) }).strict();

export const conditionSchema: z.ZodType<Condition> = z.lazy(() =>
  z.union([
    z.object({ type: z.literal("defeat-unit"), unitId: z.string() }).strict(),
    z.object({ type: z.literal("defeat-all") }).strict(),
    z.object({ type: z.literal("reach-tile"), unitId: z.string(), area: z.string() }).strict(),
    z.object({ type: z.literal("protect-unit"), unitId: z.string() }).strict(),
    z.object({ type: z.literal("collect"), itemTag: z.string(), count: z.number().int().positive() }).strict(),
    z.object({ type: z.literal("counter-at-least"), counter: z.string(), value: z.number().int() }).strict(),
    z.object({ type: z.literal("morale-at-least"), value: z.number().int() }).strict(),
    z.object({ type: z.literal("turns-at-most"), value: z.number().int().positive() }).strict(),
    z.object({ type: z.literal("no-unit-lost") }).strict(),
    z.object({ type: z.literal("unit-action"), unitId: z.string(), action: z.literal("stand-on"), area: z.string(), turns: z.number().int().positive() }).strict(),
    z.object({ type: z.literal("turn-reached"), value: z.number().int().positive() }).strict(),
    z.object({ type: z.literal("area-reached"), area: z.string() }).strict(),
    z.object({ type: z.literal("units-in-area"), area: z.string(), units: z.array(z.string()).optional() }).strict(),
    z.object({ type: z.literal("counter-at-most"), counter: z.string(), value: z.number().int() }).strict(),
    z.object({ type: z.literal("morale-min-at-least"), value: z.number().int() }).strict(),
    z.object({ type: z.literal("supply-used-at-most"), value: z.number().int() }).strict(),
    z.object({ type: z.literal("supply-extra-at-most"), value: z.number().int() }).strict(),
    z.object({ type: z.literal("feat-at-least"), feat: z.string(), units: z.array(z.string()).min(1), value: z.number().int().positive() }).strict(),
    z.object({ type: z.literal("adjacent-turns"), a: z.string(), b: z.string(), turns: z.number().int().positive() }).strict(),
    z.object({ type: z.literal("adjacent"), a: z.string(), b: z.string() }).strict(),
    z.object({ type: z.literal("all"), of: z.array(conditionSchema) }).strict(),
    z.object({ type: z.literal("any"), of: z.array(conditionSchema) }).strict(),
    z.object({ type: z.literal("not"), of: conditionSchema }).strict(),
  ]),
);

const promotionItem = z.enum(["binh-phu", "chien-ma-lenh", "an-trien", "thien-menh-an"]);
export const loot = z
  .object({ supply: z.number().int().positive().optional(), money: z.number().int().positive().optional(), materials: z.number().int().positive().optional(), item: z.string().optional(), weapon: z.string().optional(), promo: promotionItem.optional() })
  .strict()
  .refine((l) => Object.keys(l).length === 1, "loot phải có đúng một trường");
const reward = z.object({ money: z.number().int().positive().optional(), materials: z.number().int().positive().optional(), weapons: z.array(z.string()).optional(), items: z.partialRecord(promotionItem, z.number().int().positive()).optional() }).strict();

const objective = z.object({ id: z.string(), text: z.string().min(1), condition: conditionSchema, reward: reward.optional() }).strict();

const placement = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    unitId: z.string(),
    at: pos,
    behavior: behavior.optional(),
    guardArea: z.string().optional(),
    /** Thú hoang: tên vùng lãnh thổ (chỉ đánh ai trong vùng, không ra khỏi vùng). */
    territory: z.string().optional(),
    isBoss: z.boolean().optional(),
    level: z.number().int().min(1).max(20).optional(),
    moveType: moveType.optional(),
    weaponId: z.string().optional(),
    onZeroHp: z.enum(["retreat", "capture", "surrender"]).optional(),
    /** Tên vùng đích của hành vi `flee` hoặc `march`. */
    goalArea: z.string().optional(),
    tag: z.string().regex(/^[a-z0-9-]+$/).optional(),
    /** NPC tự hành (chỉ phe ta): máy đi sau lượt người chơi, theo `behavior`. */
    auto: z.boolean().optional(),
    /** Ngồi sẵn trên thuyền (id đặt quân của thuyền, `at` trùng ô thuyền): lính thủy để áp mạn. */
    aboard: z.string().optional(),
  })
  .strict();

const trigger = z.union([
  z.object({ turn: z.number().int().positive(), phase: faction.optional(), every: z.number().int().positive().optional() }).strict(),
  z.object({ defeated: z.string() }).strict(),
  z.object({ reached: z.string(), unitId: z.string().optional() }).strict(),
  z.object({ held: z.string(), unitId: z.string(), turns: z.number().int().positive() }).strict(),
  z.object({ counter: z.string(), atLeast: z.number().int() }).strict(),
]);

const effect = z.union([
  z.object({ type: z.literal("scene"), id: z.string() }).strict(),
  z.object({ type: z.literal("notice"), text: z.string().min(1) }).strict(),
  z.object({ type: z.literal("spawn"), faction: spawnFaction, units: z.array(placement).min(1), exact: z.boolean().optional() }).strict(),
  z.object({ type: z.literal("set-tiles"), area: z.string(), terrain: z.string() }).strict(),
  z.object({ type: z.literal("set-faction"), units: z.array(z.string()).min(1), faction }).strict(),
  z.object({ type: z.literal("set-behavior"), units: z.array(z.string()).min(1), behavior, goalArea: z.string().optional() }).strict(),
  z.object({ type: z.literal("supply"), value: z.number().int() }).strict(),
  z.object({ type: z.literal("morale"), faction, value: z.number().int() }).strict(),
  z.object({ type: z.literal("counter"), name: z.string(), add: z.number().int() }).strict(),
  z.object({ type: z.literal("remove-items"), ids: z.array(z.string()).min(1) }).strict(),
  z.object({ type: z.literal("set-vision"), value: z.number().int().positive().nullable() }).strict(),
  z.object({ type: z.literal("reveal"), units: z.array(z.string()).min(1) }).strict(),
  z.object({ type: z.literal("remove"), units: z.array(z.string()).min(1), text: z.string().optional() }).strict(),
  z.object({ type: z.literal("damage"), area: z.string(), value: z.number().int().positive(), faction: faction.optional(), text: z.string().optional() }).strict(),
]);

const scriptEvent = z.object({ id: z.string(), trigger, if: conditionSchema.optional(), effects: z.array(effect).min(1) }).strict();

const tide = z.enum(["high", "low"]);

export const chapterSchema = z
  .object({
    id: z.string().regex(/^p([1-9]|10)-ch(0[1-9]|1[0-9]|20)$/),
    part: z.number().int().min(1).max(10),
    stage: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    number: z.number().int().min(1).max(20),
    /** Ngoại truyện: chơi sau chương cuối, không tính vào Ấn Biên niên. */
    side: z.boolean().optional(),
    title: z.string().min(1),
    context: z.string().min(1),
    seed: z.number().int(),
    map: z
      .object({
        legend: z.record(z.string().length(1), z.string()),
        rows: z.array(z.string().min(1)).min(1),
        /** Hướng xuôi dòng của sông (thủy chiến). */
        current: z.enum(["N", "S", "E", "W"]).optional(),
        environment: z
          .object({
            kind: z.literal("tide"),
            pattern: z.array(tide).min(2),
            startTurn: z.number().int(),
            overrides: z.record(z.string(), z.object({ high: z.string(), low: z.string() }).strict()),
            trapTile: z.string(),
            trapMoveTypes: z.array(moveType),
            trapDamagePct: z.number().min(0).max(100),
          })
          .strict()
          .optional(),
      })
      .strict(),
    areas: z.record(z.string(), z.union([z.object({ rect: z.tuple([z.number(), z.number(), z.number(), z.number()]) }).strict(), z.object({ tiles: z.array(pos) }).strict()])),
    turnLimit: z.number().int().positive(),
    /** Chỉnh riêng quân địch của chương (cân bằng), cộng dồn với độ khó: máu ×hpMult, công +atk. */
    enemyScale: z.object({ hpMult: z.number().positive().max(2), atk: z.number().int().min(-5).max(5) }).optional(),
    startingSupply: z.number().int().nonnegative(),
    startingMorale: z.number().int().min(0).max(100),
    player: z.array(placement).min(1),
    enemies: z.array(placement),
    /** Thú hoang đặt sẵn trên bản đồ. */
    wild: z.array(placement).optional(),
    reinforcements: z.array(z.object({ turn: z.number().int().positive(), units: z.array(placement) }).strict()),
    /** Sự kiện kịch bản (cổng đóng, đổi phe, đợt truy binh, cảnh hội thoại giữa trận…). */
    events: z.array(scriptEvent).optional(),
    /** Trận đêm: bán kính nhìn thấy quân địch quanh quân ta. */
    vision: z.number().int().positive().optional(),
    /** Trận thao luyện ở Diễn võ trường (dựng trong code, không có file chương). */
    training: z.boolean().optional(),
    /** Trận diễn tập: không mất Độ bền, mọi đơn vị về 0 HP thì rời sân. */
    practice: z.boolean().optional(),
    /** Hỏa công: sát thương mỗi thuyền bén lửa, chiều gió theo lượt. */
    fire: z.object({ damage: z.number().int().positive(), winds: z.array(z.enum(["n", "s", "e", "w"])).min(1) }).strict().optional(),
    /** Cặp Đối thoại (lệnh `talk`): id ô đặt quân của người nói và của mục tiêu. */
    talks: z.array(z.object({ by: z.string(), target: z.string(), tag: z.string().optional(), join: z.boolean().optional(), scene: z.string().optional() }).strict()).optional(),
    /** Vật phẩm nhặt khi bước vào ô (rương, tài liệu, người bị trói…). `loot`: rương có món đồ hiếm chắc chắn có. */
    items: z.array(z.object({ id: z.string(), tag: z.string(), name: z.string(), at: pos, supply: z.number().int().nonnegative().optional(), loot: loot.optional() }).strict()),
    /** Đồ đặt sẵn: ghé ô `at` (lệnh Ghé) là chắc chắn nhận `loot` (đúng một trường). */
    finds: z.array(z.object({ id: z.string(), at: pos, name: z.string(), loot: loot }).strict()).optional(),
    objectives: z.object({ primary: objective, secondary: z.array(objective), character: z.array(objective), mastery: z.array(objective) }).strict(),
    hints: z.array(z.string()),
    /** Thưởng khi thắng chương (ngoài thưởng từng nhiệm vụ). */
    rewards: reward.optional(),
    /** id đặt quân bắt buộc xuất trận; các ô còn lại người chơi đổi quân được ở màn chuẩn bị. */
    deployment: z.object({ forced: z.array(z.string()) }).strict(),
    /** Cảnh trước/sau trận; một danh sách thì chiếu lần lượt. */
    dialogues: z.object({ pre: z.union([z.string(), z.array(z.string()).min(1)]).optional(), post: z.union([z.string(), z.array(z.string()).min(1)]).optional() }).strict(),
  })
  .strict();

export type UnitDef = z.infer<typeof unitDefSchema>;

const weaponType = z.enum(["sword", "spear", "axe", "bow", "crossbow", "boat-light", "boat-war", "boat-transport", "siege", "firearm", "staff", "natural"]);

export const classFileSchema = z
  .object({
    $comment: z.string().optional(),
    classes: z.array(
      z
        .object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          name: z.string().min(1),
          tier: z.union([z.literal(1), z.literal(2), z.literal(3)]),
          weaponTypes: z.array(weaponType).min(1),
          promotesTo: z.array(z.object({ classId: z.string(), minLevel: z.number().int().min(1), requires: z.string().regex(/^cleared:p([1-9]|10)-ch\d{2}$/).optional(), item: promotionItem.optional(), units: z.array(z.string()).min(1).optional() }).strict()).min(1).optional(),
          promotionBonus: z.object(Object.fromEntries(Object.keys(statsShape).map((k) => [k, z.number().int().optional()]))).strict().optional(),
        })
        .strict(),
    ),
  })
  .strict();
export type ChapterDef = z.infer<typeof chapterSchema>;

export const storyFileSchema = z
  .object({
    $comment: z.string().optional(),
    scenes: z.array(
      z
        .object({
          id: z.string(),
          title: z.string(),
          setting: z.string(),
          lines: z.array(z.object({ speaker: z.string(), text: z.string(), note: z.string().optional() }).strict()).min(1),
        })
        .strict(),
    ),
  })
  .strict();

const dialogueLine = z.object({ speaker: z.string(), text: z.string(), note: z.string().optional() }).strict();

export const supportFileSchema = z
  .object({
    $comment: z.string().optional(),
    part: z.number().int().min(1).max(10),
    pairs: z.array(
      z
        .object({
          id: z.string().regex(/^[a-z0-9-]+--[a-z0-9-]+$/),
          units: z.tuple([z.string(), z.string()]),
          names: z.tuple([z.string(), z.string()]),
          axis: z.string(),
          conversations: z
            .array(
              z
                .object({
                  rank: z.enum(["C", "B", "A"]),
                  chapterRange: z.tuple([z.number().int().min(1).max(20), z.number().int().min(1).max(20)]),
                  title: z.string(),
                  setting: z.string().min(1),
                  lines: z.array(dialogueLine).min(1),
                })
                .strict(),
            )
            .min(1),
        })
        .strict(),
    ),
  })
  .strict();

export type SupportPairDef = z.infer<typeof supportFileSchema>["pairs"][number];

export const libraryFileSchema = z
  .object({
    $comment: z.string().optional(),
    pages: z.array(
      z.object({ chapterId: z.string(), title: z.string(), paragraphs: z.array(z.string()).min(1), source: z.string().min(1), inGame: z.string().min(1) }).strict(),
    ),
  })
  .strict();

export type LibraryPage = z.infer<typeof libraryFileSchema>["pages"][number];

export type StoryScene = z.infer<typeof storyFileSchema>["scenes"][number];
