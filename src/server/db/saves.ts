// Bản lưu trong Postgres. Ghi kèm điều kiện revision trong cùng một câu lệnh (Neon HTTP không có transaction
// tương tác): bản đầu tiên là INSERT ... ON CONFLICT DO NOTHING, các bản sau là UPDATE ... WHERE revision = base.

import { and, eq } from "drizzle-orm";
import type { PutResult, SaveRecord, SaveStore, Slot } from "../saves";
import type { Db } from "./accounts";
import { saves } from "./schema";

export class DrizzleSaveStore implements SaveStore {
  constructor(private readonly db: Db) {}

  async get(accountId: string, slot: Slot): Promise<SaveRecord | null> {
    const [row] = await this.db
      .select({ revision: saves.revision, data: saves.data, updatedAt: saves.updatedAt })
      .from(saves)
      .where(and(eq(saves.accountId, accountId), eq(saves.slot, slot)))
      .limit(1);
    return row ?? null;
  }

  async put(accountId: string, slot: Slot, data: unknown, base: number | null, now: number): Promise<PutResult> {
    const revision = (base ?? 0) + 1;
    const rows =
      base === null
        ? await this.db.insert(saves).values({ accountId, slot, revision, data, updatedAt: now }).onConflictDoNothing().returning({ revision: saves.revision })
        : await this.db
            .update(saves)
            .set({ revision, data, updatedAt: now })
            .where(and(eq(saves.accountId, accountId), eq(saves.slot, slot), eq(saves.revision, base)))
            .returning({ revision: saves.revision });
    return rows.length > 0 ? { ok: true, revision } : { ok: false, current: await this.get(accountId, slot) };
  }
}
