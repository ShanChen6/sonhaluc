// Cửa hàng và túi đồ ở màn chuẩn bị (docs/design/v10/npc-cua-hang-thao-luyen.md mục 2).
// Hàm thuần trên Progress: không đủ điều kiện thì trả lại nguyên Progress.

import { isWeaponEntry, type BagEntry, type Progress } from "./campaign";

/** Một mặt hàng đã lọc theo phần/chương. `material` = một vật liệu rèn. */
export interface ShopEntry {
  id: string;
  kind: "weapon" | "item" | "promotion" | "material";
  price: number;
}

const percentOf = (price: number, percent: number) => Math.floor((price * percent) / 100);

/** Mua một món: vũ khí vào kho chung với Độ bền đầy, đồ dùng vào kho đồ dùng, vật phẩm thăng cấp, vật liệu rèn. */
export function buy(progress: Progress, entry: ShopEntry, fresh: { durability?: number; uses?: number } = {}): Progress {
  const inv = progress.inventory;
  const money = inv.money ?? 0;
  if (money < entry.price) return progress;
  const next = { ...inv, money: money - entry.price };
  switch (entry.kind) {
    case "weapon":
      next.convoy = [...inv.convoy, { weaponId: entry.id, durability: fresh.durability ?? 0 }];
      break;
    case "item":
      next.goods = [...(inv.goods ?? []), { itemId: entry.id, uses: fresh.uses ?? 1 }];
      break;
    case "promotion":
      next.items = { ...inv.items, [entry.id]: (inv.items?.[entry.id] ?? 0) + 1 };
      break;
    case "material":
      next.materials = inv.materials + 1;
      break;
  }
  return { ...progress, inventory: next };
}

/**
 * Bán lại một món trong kho chung (`convoy` = vũ khí, `goods` = đồ dùng) với `sellPercent`% giá mua,
 * tính theo phần Độ bền/số lần dùng còn lại.
 */
export function sell(progress: Progress, from: "convoy" | "goods", index: number, price: number, sellPercent: number, full: number): Progress {
  const inv = progress.inventory;
  const list = from === "convoy" ? inv.convoy : (inv.goods ?? []);
  const it = list[index];
  if (!it) return progress;
  const left = "durability" in it ? it.durability : it.uses;
  const value = full > 0 ? percentOf(Math.floor((price * Math.min(left, full)) / full), sellPercent) : 0;
  const rest = list.filter((_, i) => i !== index);
  return { ...progress, inventory: { ...inv, money: (inv.money ?? 0) + value, ...(from === "convoy" ? { convoy: rest as typeof inv.convoy } : { goods: rest as NonNullable<typeof inv.goods> }) } };
}

/** Cho món số `index` của kho chung vào túi `unitId`. Túi đã đủ `bagSize - 1` ô (vũ khí đang cầm chiếm một ô) thì không đổi. */
export function toBag(progress: Progress, unitId: string, from: "convoy" | "goods", index: number, bagSize: number): Progress {
  const entry = progress.roster[unitId];
  const inv = progress.inventory;
  const list = from === "convoy" ? inv.convoy : (inv.goods ?? []);
  const it = list[index];
  if (!entry || !it || (entry.bag?.length ?? 0) >= bagSize - 1) return progress;
  const rest = list.filter((_, i) => i !== index);
  return {
    ...progress,
    roster: { ...progress.roster, [unitId]: { ...entry, bag: [...(entry.bag ?? []), it as BagEntry] } },
    inventory: { ...inv, ...(from === "convoy" ? { convoy: rest as typeof inv.convoy } : { goods: rest as NonNullable<typeof inv.goods> }) },
  };
}

/** Cất ô `index` trong túi `unitId` về kho chung. */
export function toConvoy(progress: Progress, unitId: string, index: number): Progress {
  const entry = progress.roster[unitId];
  const it = entry?.bag?.[index];
  if (!entry || !it) return progress;
  const bag = entry.bag!.filter((_, i) => i !== index);
  const inv = progress.inventory;
  return {
    ...progress,
    roster: { ...progress.roster, [unitId]: { ...entry, bag } },
    inventory: isWeaponEntry(it) ? { ...inv, convoy: [...inv.convoy, it] } : { ...inv, goods: [...(inv.goods ?? []), it] },
  };
}

/** Cầm vũ khí ở ô `index` trong túi; vũ khí đang cầm vào chỗ đó. */
export function equipFromBag(progress: Progress, unitId: string, index: number): Progress {
  const entry = progress.roster[unitId];
  const it = entry?.bag?.[index];
  if (!entry || !it || !isWeaponEntry(it) || !entry.weapon) return progress;
  const bag = entry.bag!.map((b, i) => (i === index ? entry.weapon! : b));
  return { ...progress, roster: { ...progress.roster, [unitId]: { ...entry, weapon: it, bag } } };
}
