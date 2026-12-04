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
  | { type: "all"; of: Condition[] }
  | { type: "any"; of: Condition[] };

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
  units: { id: string; faction: string; hp: number }[];
  morale: { player: number };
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
      return v.units.some((u) => u.id === c.unitId && u.hp <= 0);
    case "defeat-all":
      return v.units.every((u) => u.faction !== "enemy" || u.hp <= 0);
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
      return v.units.every((u) => u.faction !== "player" || u.hp > 0);
    case "unit-action":
      return (v.holdStreak[`${c.unitId}@${c.area}`] ?? 0) >= c.turns;
    case "all":
      return c.of.every((x) => evaluate(v, x));
    case "any":
      return c.of.some((x) => evaluate(v, x));
  }
}

export const inArea = (area: readonly Pos[] | undefined, p: Pos): boolean => !!area?.some((a) => a[0] === p[0] && a[1] === p[1]);
