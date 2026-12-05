// Nhiệm vụ 4 tầng (data-model.md mục "Nhiệm vụ 4 tầng"). `evaluate` chạy sau mỗi lệnh.

import type { Pos } from "../grid/grid";

export type Condition =
  | { type: "defeat-unit"; unitId: string }
  | { type: "defeat-all" }
  | { type: "reach-tile"; unitId: string; area: string }
  | { type: "protect-unit"; unitId: string }
  | { type: "collect"; itemTag: string; count: number }
  | { type: "counter-at-least"; counter: string; value: number }
  | { type: "morale-at-least"; value: number }
  | { type: "turns-at-most"; value: number }
  | { type: "no-unit-lost" }
  | { type: "unit-action"; unitId: string; action: "stand-on"; area: string; turns: number }
  /** Đã sang lượt `value` (giữ được tới hết lượt `value - 1`). */
  | { type: "turn-reached"; value: number }
  /** Một đơn vị ta bất kỳ đã tới vùng. */
  | { type: "area-reached"; area: string }
  /** Mọi đơn vị ta còn trên bàn cờ (hoặc các đơn vị `units`) đang đứng trong vùng. */
  | { type: "units-in-area"; area: string; units?: string[] }
  | { type: "counter-at-most"; counter: string; value: number }
  /** Sĩ khí ta thấp nhất trong cả trận. */
  | { type: "morale-min-at-least"; value: number }
  | { type: "supply-used-at-most"; value: number }
  /** Lương thảo tiêu hao vượt mức cơ bản (do địa hình dốc, đầm…). */
  | { type: "supply-extra-at-most"; value: number }
  /** Tổng chiến tích của các đơn vị: "attack" (ra đòn trước), "kill", "hit", "followup", "hit-on:<địa hình>". */
  | { type: "feat-at-least"; feat: string; units: string[]; value: number }
  /** Hai đơn vị đứng kề nhau khi hết lượt ta ít nhất `turns` lượt (cộng dồn). */
  | { type: "adjacent-turns"; a: string; b: string; turns: number }
  /** Hai đơn vị đang đứng kề nhau (dùng làm điều kiện của sự kiện). */
  | { type: "adjacent"; a: string; b: string }
  | { type: "all"; of: Condition[] }
  | { type: "any"; of: Condition[] }
  | { type: "not"; of: Condition };

export interface Objective {
  id: string;
  text: string;
  condition: Condition;
}

export interface Objectives {
  primary: Objective;
  secondary: Objective[];
  character: Objective[];
  mastery: Objective[];
}

/** Những gì `evaluate` cần đọc; BattleState thỏa interface này. */
export interface ObjectiveView {
  turn: number;
  units: { id: string; faction: string; hp: number; pos: Pos; structure?: boolean; passive?: boolean; transient?: boolean; gone?: string; surrendered?: boolean }[];
  morale: { player: number };
  /** Sĩ khí ta thấp nhất từ đầu trận. */
  moraleMin: number;
  supplyUsed: number;
  /** Lương thảo tiêu hao vượt mức cơ bản. */
  supplyExtra: number;
  /** "feat:unitId" → số lần. */
  feats: Record<string, number>;
  /** Vùng → id đơn vị ta đang đứng trong vùng (cập nhật sau mỗi lệnh). */
  present: Record<string, string[]>;
  counters: Record<string, number>;
  /** "unitId@area": đơn vị đã từng tới vùng này. */
  reached: string[];
  /** "unitId@area": số lượt liên tiếp đứng trong vùng khi hết lượt ta. */
  holdStreak: Record<string, number>;
  /** Số vật phẩm đã nhặt theo tag. */
  collected: Record<string, number>;
}

export function evaluate(v: ObjectiveView, c: Condition): boolean {
  switch (c.type) {
    case "defeat-unit":
      return v.units.some((u) => u.id === c.unitId && (u.hp <= 0 || !!u.surrendered));
    case "defeat-all":
      return v.units.every((u) => u.faction !== "enemy" || u.hp <= 0 || !!u.gone || u.passive);
    case "reach-tile":
      return v.reached.includes(`${c.unitId}@${c.area}`);
    case "protect-unit":
      return v.units.some((u) => u.id === c.unitId && u.hp > 0);
    case "collect":
      return (v.collected[c.itemTag] ?? 0) >= c.count;
    case "counter-at-least":
      return (v.counters[c.counter] ?? 0) >= c.value;
    case "morale-at-least":
      return v.morale.player >= c.value;
    case "turns-at-most":
      return v.turn <= c.value;
    case "no-unit-lost":
      return v.units.every((u) => u.faction !== "player" || u.structure || u.transient || u.hp > 0);
    case "unit-action":
      return (v.holdStreak[`${c.unitId}@${c.area}`] ?? 0) >= c.turns;
    case "turn-reached":
      return v.turn >= c.value;
    case "area-reached":
      return v.reached.includes(`*@${c.area}`);
    case "units-in-area": {
      const here = v.present[c.area] ?? [];
      const need = c.units ?? v.units.filter((u) => u.faction === "player" && u.hp > 0 && !u.gone && !u.structure).map((u) => u.id);
      return need.length > 0 && need.every((id) => here.includes(id));
    }
    case "counter-at-most":
      return (v.counters[c.counter] ?? 0) <= c.value;
    case "morale-min-at-least":
      return v.moraleMin >= c.value;
    case "supply-used-at-most":
      return v.supplyUsed <= c.value;
    case "supply-extra-at-most":
      return v.supplyExtra <= c.value;
    case "feat-at-least":
      return c.units.reduce((n, id) => n + (v.feats[`${c.feat}:${id}`] ?? 0), 0) >= c.value;
    case "adjacent-turns":
      return (v.holdStreak[`adj:${[c.a, c.b].sort().join("--")}`] ?? 0) >= c.turns;
    case "adjacent": {
      const a = v.units.find((u) => u.id === c.a && u.hp > 0);
      const b = v.units.find((u) => u.id === c.b && u.hp > 0);
      return !!a && !!b && Math.abs(a.pos[0] - b.pos[0]) + Math.abs(a.pos[1] - b.pos[1]) === 1;
    }
    case "all":
      return c.of.every((x) => evaluate(v, x));
    case "any":
      return c.of.some((x) => evaluate(v, x));
    case "not":
      return !evaluate(v, c.of);
  }
}

export const inArea = (area: readonly Pos[] | undefined, p: Pos): boolean => !!area?.some((a) => a[0] === p[0] && a[1] === p[1]);
