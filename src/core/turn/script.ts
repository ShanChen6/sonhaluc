// Kịch bản trong trận (sự kiện theo lượt, theo vùng, khi một đơn vị gục, khi bộ đếm đủ).
// Dữ liệu thuần; `battle.ts` chạy các sự kiện này sau mỗi lệnh và đầu mỗi lượt.

import type { Pos } from "../grid/grid";
import type { Condition } from "../objectives/objectives";
import type { Behavior, Faction, Side, UnitState } from "../types";

export type Trigger =
  /** Đầu lượt `turn` của phe `phase` (mặc định phe ta); `every` thì lặp lại mỗi `every` lượt. */
  | { turn: number; phase?: Side; every?: number }
  /** Đơn vị gục, rút lui, bị bắt hoặc trốn thoát. */
  | { defeated: string }
  /** Một đơn vị ta (hoặc đúng `unitId`, phe nào cũng được) bước vào vùng. */
  | { reached: string; unitId?: string }
  /** Đơn vị `unitId` (phe ta) đứng liền trong vùng `held` đủ `turns` lượt (đếm đầu lượt ta). */
  | { held: string; unitId: string; turns: number }
  | { counter: string; atLeast: number };

export type Effect =
  /** Cảnh hội thoại giữa trận (id cảnh trong content/dialogues/story). */
  | { type: "scene"; id: string }
  /** Dòng thông báo ở nhật ký trận. */
  | { type: "notice"; text: string }
  /** Đưa đơn vị vào trận. `exact`: chỉ đặt đúng ô, ô có người thì bỏ qua. Đơn vị đã rút lui thì quay lại đủ máu. */
  | { type: "spawn"; units: UnitState[]; exact?: boolean }
  | { type: "set-tiles"; tiles: Pos[]; terrain: string }
  | { type: "set-faction"; units: string[]; faction: Faction }
  | { type: "set-behavior"; units: string[]; behavior: Behavior; goalArea?: Pos[] }
  | { type: "supply"; value: number }
  | { type: "morale"; faction: Side; value: number }
  | { type: "counter"; name: string; add: number }
  | { type: "remove-items"; ids: string[] }
  /** Đổi tầm nhìn trận đêm (null = thấy hết). */
  | { type: "set-vision"; value: number | null }
  /** Cho các đơn vị luôn hiện dù ngoài tầm nhìn. */
  | { type: "reveal"; units: string[] }
  /** Cho đơn vị rời bàn cờ ngay (ví dụ thuyền đắm vì bão), kèm dòng nhật ký. */
  | { type: "remove"; units: string[]; text?: string }
  /** Mọi đơn vị (của `faction` nếu có) đứng trên các ô mất `value` HP nhưng còn ít nhất 1 (ví dụ bão biển). */
  | { type: "damage"; tiles: Pos[]; value: number; faction?: Faction; text?: string };

export interface ScriptEvent {
  id: string;
  trigger: Trigger;
  /** Chỉ chạy khi điều kiện đúng lúc kích hoạt. */
  if?: Condition;
  effects: Effect[];
}
