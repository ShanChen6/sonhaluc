// GET /api/save?slot=campaign|suspend: bản lưu của tài khoản đang đăng nhập.
// PUT /api/save {slot, data, base}: ghi khi bản trên server vẫn ở revision `base` (null: chưa có); lệch thì 409
// kèm bản hiện tại để máy người chơi hỏi giữ bản nào. Xem src/server/saves.ts.

import type { NextRequest } from "next/server";
import { json, readJson, sameOrigin, sessionOf } from "@/server/http";
import { isSlot, validSaveData } from "@/server/saves";
import { accountStore, saveStore } from "@/server/store";

async function owner(request: NextRequest): Promise<string | null> {
  const id = sessionOf(request);
  return id && (await accountStore()?.get(id)) ? id : null;
}

export async function GET(request: NextRequest) {
  const store = saveStore();
  const slot = request.nextUrl.searchParams.get("slot");
  if (!store) return json({ error: "disabled" }, 404);
  if (!isSlot(slot)) return json({ error: "badSlot" }, 400);
  const id = await owner(request);
  if (!id) return json({ error: "loginRequired" }, 401);
  return json({ save: await store.get(id, slot) });
}

export async function PUT(request: NextRequest) {
  const store = saveStore();
  if (!store) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const id = await owner(request);
  if (!id) return json({ error: "loginRequired" }, 401);
  const body = await readJson(request);
  const { slot, data = null, base = null } = body;
  if (!isSlot(slot)) return json({ error: "badSlot" }, 400);
  if (base !== null && (typeof base !== "number" || !Number.isInteger(base) || base < 1)) return json({ error: "badBase" }, 400);
  if (!validSaveData(slot, data)) return json({ error: "badData" }, 400);
  const r = await store.put(id, slot, data, base, Date.now());
  return r.ok ? json({ revision: r.revision }) : json({ error: "conflict", current: r.current }, 409);
}
