// Trận đang dở: một ô lưu riêng trong localStorage, tách khỏi bản lưu chính.
// Không chép cả trạng thái trận: chỉ giữ seed đồ ghé được và nhật ký lệnh, mở lại thì chạy lại (replay)
// từ trạng thái đầu. Lõi trận tất định nên chạy lại ra đúng bàn cờ lúc rời đi.

import type { Progress } from "@/core/progress/campaign";
import type { Command } from "@/core/turn/battle";
import { notifyLocalSave } from "./localEvents";

export const SUSPEND_KEY = "sonhaluc.suspend";
const SUSPEND_VERSION = 1;

export interface Suspended {
  version: typeof SUSPEND_VERSION;
  chapterId: string;
  part: number;
  /** Dấu nội dung chương lúc vào trận: nội dung đổi (bản cập nhật) thì bỏ trận dở vì chạy lại có thể lệch. */
  fingerprint: string;
  /** Tiến trình của phần lúc vào trận (đội hình, vũ khí, kho), để dựng lại đúng quân đã mang vào. */
  progress: Progress;
  deploy: Record<string, string>;
  expHeir?: string;
  lootSeed: number;
  turn: number;
  log: Command[];
}

/** Dấu ngắn của một giá trị JSON (FNV-1a 32 bit), chỉ để so nội dung có đổi hay không. */
export function fingerprintOf(value: unknown): string {
  const text = JSON.stringify(value) ?? "";
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export function parseSuspended(raw: string | null): Suspended | null {
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as Partial<Suspended>;
    if (s.version !== SUSPEND_VERSION || typeof s.chapterId !== "string" || typeof s.part !== "number") return null;
    if (typeof s.lootSeed !== "number" || !Array.isArray(s.log) || typeof s.fingerprint !== "string" || !s.progress) return null;
    return { ...s, deploy: s.deploy ?? {}, turn: s.turn ?? 1 } as Suspended;
  } catch {
    return null;
  }
}

export function loadSuspended(): Suspended | null {
  try {
    return parseSuspended(window.localStorage.getItem(SUSPEND_KEY));
  } catch {
    return null;
  }
}

export function writeSuspended(s: Suspended): void {
  try {
    window.localStorage.setItem(SUSPEND_KEY, JSON.stringify(s));
    notifyLocalSave("suspend");
  } catch {
    // Không lưu được (chế độ riêng tư, đầy bộ nhớ): vẫn chơi tiếp, chỉ không mở lại được trận dở.
  }
}

export function clearSuspended(): void {
  try {
    window.localStorage.removeItem(SUSPEND_KEY);
    notifyLocalSave("suspend");
  } catch {
    // bỏ qua
  }
}
