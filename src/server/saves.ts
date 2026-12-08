// Bản lưu trên server: một dòng cho mỗi (tài khoản, slot). `data` là đúng khối JSON có số phiên bản mà máy
// người chơi giữ trong localStorage (src/lib/save.ts, src/lib/suspend.ts); server chỉ kiểm tra hình dạng, không
// hiểu luật chơi. `revision` tăng mỗi lần ghi và mỗi lần ghi kèm revision đã đọc, nên hai máy cùng chơi không
// ghi đè nhau mà không biết.

import { parseSave } from "@/lib/save";
import { parseSuspended } from "@/lib/suspend";

export const SLOTS = ["campaign", "suspend"] as const;
export type Slot = (typeof SLOTS)[number];

export const isSlot = (v: unknown): v is Slot => typeof v === "string" && (SLOTS as readonly string[]).includes(v);

/** Bản lưu lớn nhất nhận được (JSON). Bản lưu thật cỡ vài chục KB; trận dở dài cỡ trăm KB. */
export const MAX_SAVE_BYTES = 512 * 1024;

export interface SaveRecord {
  readonly revision: number;
  /** null: slot đã bị xóa (ví dụ trận dở đã đánh xong). */
  readonly data: unknown;
  readonly updatedAt: number;
}

export type PutResult = { readonly ok: true; readonly revision: number } | { readonly ok: false; readonly current: SaveRecord | null };

export interface SaveStore {
  get(accountId: string, slot: Slot): Promise<SaveRecord | null>;
  /**
   * Ghi khi bản đang lưu có đúng revision `base` (null: chưa có bản nào). Sai thì trả về bản hiện tại để máy
   * người chơi hỏi giữ bản nào.
   */
  put(accountId: string, slot: Slot, data: unknown, base: number | null, now: number): Promise<PutResult>;
}

/** Khối dữ liệu hợp lệ cho slot (null luôn hợp lệ: xóa slot). */
export function validSaveData(slot: Slot, data: unknown): boolean {
  if (data === null) return true;
  const text = JSON.stringify(data);
  if (text === undefined || Buffer.byteLength(text) > MAX_SAVE_BYTES) return false;
  return slot === "campaign" ? parseSave(text) !== null : parseSuspended(text) !== null;
}

export class MemorySaveStore implements SaveStore {
  private readonly rows = new Map<string, SaveRecord>();

  async get(accountId: string, slot: Slot): Promise<SaveRecord | null> {
    return this.rows.get(`${accountId}:${slot}`) ?? null;
  }

  async put(accountId: string, slot: Slot, data: unknown, base: number | null, now: number): Promise<PutResult> {
    const key = `${accountId}:${slot}`;
    const cur = this.rows.get(key) ?? null;
    if ((cur?.revision ?? null) !== base) return { ok: false, current: cur };
    const revision = (cur?.revision ?? 0) + 1;
    this.rows.set(key, { revision, data, updatedAt: now });
    return { ok: true, revision };
  }
}
