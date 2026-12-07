/**
 * Kiểm tra nội dung trong content/:
 *   1. mọi file .json đúng cú pháp;
 *   2. đơn vị, chương, kịch bản qua schema Zod (src/data/schema.ts);
 *   3. tham chiếu chéo: id đơn vị, vũ khí, địa hình, vùng, cảnh hội thoại, bản đồ;
 *   4. JSON kịch bản khớp với docs/design/chapter-dialogues (pnpm story:build).
 * Chạy: pnpm content:check
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { z } from "zod";
import type { Condition } from "../src/core/objectives/objectives";
import { chapterSchema, classFileSchema, libraryFileSchema, storyFileSchema, supportFileSchema, unitFileSchema, type ChapterDef, type UnitDef } from "../src/data/schema";
import { buildAll } from "./story";

const ROOT = path.resolve("content");
const errors: string[] = [];
const rel = (f: string) => path.relative(process.cwd(), f);

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return p.endsWith(".json") || p.endsWith(".tmj") ? [p] : [];
  });
}

const files = existsSync(ROOT) ? walk(ROOT) : [];
const parsed = new Map<string, unknown>();
for (const f of files) {
  try {
    parsed.set(f, JSON.parse(readFileSync(f, "utf8")));
  } catch (e) {
    errors.push(`${rel(f)}: ${(e as Error).message}`);
  }
}

function validate<T>(f: string, schema: z.ZodType<T>): T | undefined {
  const r = schema.safeParse(parsed.get(f));
  if (r.success) return r.data;
  for (const i of r.error.issues) errors.push(`${rel(f)}: ${i.path.join(".") || "(gốc)"}: ${i.message}`);
  return undefined;
}

const under = (sub: string) => files.filter((f) => f.startsWith(path.join(ROOT, sub) + path.sep) && parsed.has(f));

const terrainList = (parsed.get(path.join(ROOT, "terrain/terrain.json")) as { terrain?: { id: string; moveCost: Record<string, number | null> }[] })?.terrain ?? [];
const terrainIds = new Set(terrainList.map((t) => t.id));
const lootRefs: { where: string; loot: { item?: string; weapon?: string } }[] = [];
for (const t of terrainList as { id: string; visit?: { loot: { loot: { item?: string; weapon?: string } }[] } }[])
  for (const l of t.visit?.loot ?? []) lootRefs.push({ where: `terrain/terrain.json: ${t.id}.visit`, loot: l.loot });

const terrainCost = new Map(terrainList.map((t) => [t.id, t.moveCost]));
const weaponIds = new Set(((parsed.get(path.join(ROOT, "weapons/weapons.json")) as { weapons?: { id: string }[] })?.weapons ?? []).map((w) => w.id));

const classIds = new Set<string>();
for (const f of under("classes")) {
  const file = validate(f, classFileSchema);
  for (const c of file?.classes ?? []) classIds.add(c.id);
  for (const c of file?.classes ?? []) for (const p of c.promotesTo ?? []) if (!file!.classes.some((x) => x.id === p.classId)) errors.push(`${rel(f)}: ${c.id}: không có binh chủng ${p.classId}`);
}

const unitIds = new Set<string>();
const unitDefs = new Map<string, UnitDef>();
const protectedUnits = new Set<string>();
for (const f of under("units")) {
  const file = validate(f, unitFileSchema);
  for (const u of file?.units ?? []) {
    if (unitIds.has(u.id)) errors.push(`${rel(f)}: id đơn vị trùng: ${u.id}`);
    unitIds.add(u.id);
    unitDefs.set(u.id, u);
    if (!weaponIds.has(u.weaponId)) errors.push(`${rel(f)}: ${u.id}: không có vũ khí ${u.weaponId}`);
    if (u.isProtected) protectedUnits.add(u.id);
    if (u.classId && !classIds.has(u.classId)) errors.push(`${rel(f)}: ${u.id}: không có binh chủng ${u.classId}`);
  }
}

const sceneIds = new Set<string>();
for (const f of under("dialogues/story")) for (const s of validate(f, storyFileSchema)?.scenes ?? []) sceneIds.add(s.id);

/** Phần → số chương → id đặt quân phe ta (kể cả quân vào giữa trận và người được thuyết theo). */
const rosterByChapter = new Map<number, Map<number, Set<string>>>();
for (const f of under("chapters")) {
  const c = chapterSchema.safeParse(JSON.parse(readFileSync(f, "utf8")));
  if (!c.success) continue;
  const ids = new Set(c.data.player.map((u) => u.id));
  for (const e of c.data.events ?? []) for (const x of e.effects) if (x.type === "spawn" && x.faction === "player") for (const u of x.units) ids.add(u.id);
  for (const t of c.data.talks ?? []) if (t.join) ids.add(t.target);
  if (!rosterByChapter.has(c.data.part)) rosterByChapter.set(c.data.part, new Map());
  rosterByChapter.get(c.data.part)!.set(c.data.number, ids);
}

let conversations = 0;
for (const f of under("dialogues/support")) {
  const file = validate(f, supportFileSchema);
  for (const p of file?.pairs ?? []) {
    if ([...p.units].sort().join("--") !== p.id) errors.push(`${rel(f)}: id cặp ${p.id} không khớp units`);
    // Bậc phải lên dần C → B → A, không trùng; chương mở không lùi.
    const order = p.conversations.map((c) => "CBA".indexOf(c.rank));
    if (order.some((r, i) => r !== i)) errors.push(`${rel(f)}: ${p.id}: bậc phải theo thứ tự C, B, A`);
    for (const c of p.conversations) {
      conversations++;
      if (c.chapterRange[0] > c.chapterRange[1]) errors.push(`${rel(f)}: ${p.id} ${c.rank}: khoảng chương ngược`);
    }
    // Phần đã có chương: mỗi hội thoại phải có ít nhất một chương trong khoảng mà cả hai người cùng ở phe ta.
    const byNumber = rosterByChapter.get(file?.part ?? 0);
    if (byNumber)
      for (const c of p.conversations) {
        const ok = Array.from({ length: c.chapterRange[1] - c.chapterRange[0] + 1 }, (_, i) => byNumber.get(c.chapterRange[0] + i)).some((ids) => ids && p.units.every((u) => ids.has(u)));
        if (!ok) errors.push(`${rel(f)}: ${p.id} ${c.rank}: không chương nào trong ${c.chapterRange.join("–")} có đủ hai người`);
      }
  }
}

/** `units`: đơn vị nhiệm vụ nhắc đích danh (phải xuất trận); `loose`: đơn vị chỉ cần có trong chương. */
function conditionRefs(c: Condition, out: { units: string[]; areas: string[]; loose?: string[] }): void {
  if ("unitId" in c) out.units.push(c.unitId);
  if ("area" in c) out.areas.push(c.area);
  if (c.type === "adjacent-turns" || c.type === "adjacent") out.units.push(c.a, c.b);
  if ((c.type === "feat-at-least" || c.type === "units-in-area") && c.units) (out.loose ??= []).push(...c.units);
  if (c.type === "all" || c.type === "any") for (const x of c.of) conditionRefs(x, out);
  if (c.type === "not") conditionRefs(c.of, out);
}

function checkChapter(f: string, c: ChapterDef): void {
  const where = `${rel(f)}`;
  const err = (m: string) => errors.push(`${where}: ${m}`);
  if (path.basename(f, ".json") !== c.id) err(`tên file khác id ${c.id}`);
  const { rows, legend, environment } = c.map;
  const width = rows[0]?.length ?? 0;
  rows.forEach((r, y) => {
    if (r.length !== width) err(`hàng ${y} dài ${r.length}, cần ${width}`);
    for (const ch of r) if (!(ch in legend)) err(`hàng ${y}: ký tự "${ch}" không có trong legend`);
  });
  const overrides = environment?.overrides ?? {};
  for (const [ch, id] of Object.entries(legend)) if (!terrainIds.has(id) && !(id in overrides)) err(`legend "${ch}": không có địa hình ${id}`);
  for (const [base, o] of Object.entries(overrides)) {
    for (const id of [o.high, o.low]) if (!terrainIds.has(id)) err(`overrides.${base}: không có địa hình ${id}`);
  }
  if (environment && !(environment.trapTile in overrides)) err(`trapTile ${environment.trapTile} không có trong overrides`);

  const inBounds = ([x, y]: readonly [number, number]) => x < width && y < rows.length;
  for (const [name, a] of Object.entries(c.areas)) {
    const pts: [number, number][] = "tiles" in a ? a.tiles : [[a.rect[0], a.rect[1]], [a.rect[2], a.rect[3]]];
    if (!pts.every(inBounds)) err(`vùng ${name} ra ngoài bản đồ`);
  }

  const ids = new Set<string>();
  const occupied = new Set<string>();
  const events = c.events ?? [];
  const spawned = events.flatMap((e) => e.effects.flatMap((x) => (x.type === "spawn" ? x.units : [])));
  const all = [...c.player, ...c.enemies, ...(c.wild ?? []), ...c.reinforcements.flatMap((w) => w.units), ...spawned];
  const unitOfId = new Map<string, string>();
  const tileAt = ([x, y]: readonly [number, number]) => legend[rows[y]?.[x] ?? ""] ?? "";
  for (const p of all) {
    // Sự kiện được đưa lại cùng một đơn vị (ví dụ tướng đã rút lui quay lại); khác đơn vị thì là trùng id.
    if (ids.has(p.id) && unitOfId.get(p.id) !== p.unitId) err(`id đặt quân trùng: ${p.id}`);
    ids.add(p.id);
    unitOfId.set(p.id, p.unitId);
    if (p.goalArea && !(p.goalArea in c.areas)) err(`${p.id}: không có vùng ${p.goalArea}`);
    if (p.behavior === "flee" && !p.goalArea) err(`${p.id}: hành vi flee cần goalArea`);
    const def = unitDefs.get(p.unitId);
    if (p.aboard) {
      // Lính ngồi sẵn trên thuyền: thuyền phải có trong chương, cùng ô.
      const boat = all.find((b) => b.id === p.aboard);
      if (!boat) err(`${p.id}: không có thuyền ${p.aboard}`);
      else if (boat.at[0] !== p.at[0] || boat.at[1] !== p.at[1]) err(`${p.id}: phải đặt cùng ô với thuyền ${p.aboard}`);
    } else if (def && inBounds(p.at)) {
      const base = tileAt(p.at);
      const variants = overrides[base] ? [overrides[base].high, overrides[base].low] : [base];
      const mt = p.moveType ?? def.moveType;
      if (!variants.every((id) => terrainCost.get(id)?.[mt] != null)) err(`${p.id}: ${mt} không đứng được ở ô ${p.at.join(",")} (${base})`);
    }
    if (!unitIds.has(p.unitId)) err(`${p.id}: không có đơn vị ${p.unitId}`);
    if (p.weaponId && !weaponIds.has(p.weaponId)) err(`${p.id}: không có vũ khí ${p.weaponId}`);
    if (p.guardArea && !(p.guardArea in c.areas)) err(`${p.id}: không có vùng ${p.guardArea}`);
    if (p.territory && !(p.territory in c.areas)) err(`${p.id}: không có vùng ${p.territory}`);
    if (!inBounds(p.at)) err(`${p.id}: vị trí ${p.at.join(",")} ra ngoài bản đồ`);
  }
  for (const p of [...c.player, ...c.enemies, ...(c.wild ?? [])]) {
    if (p.aboard) continue;
    const k = p.at.join(",");
    if (occupied.has(k)) err(`${p.id}: ô ${k} đã có quân`);
    occupied.add(k);
  }
  for (const it of c.items) if (!inBounds(it.at)) err(`vật phẩm ${it.id} ra ngoài bản đồ`);
  for (const it of c.items) if (it.loot) lootRefs.push({ where: `${where}: rương ${it.id}`, loot: it.loot });
  for (const fd of c.finds ?? []) {
    if (!inBounds(fd.at)) err(`đồ đặt sẵn ${fd.id} ra ngoài bản đồ`);
    lootRefs.push({ where: `${where}: đồ đặt sẵn ${fd.id}`, loot: fd.loot });
  }

  const objs = [c.objectives.primary, ...c.objectives.secondary, ...c.objectives.character, ...c.objectives.mastery];
  for (const o of objs) {
    const refs = { units: [] as string[], areas: [] as string[] };
    conditionRefs(o.condition, refs);
    for (const u of refs.units) if (!ids.has(u)) err(`nhiệm vụ ${o.id}: không có quân ${u}`);
    for (const a of refs.areas) if (!(a in c.areas)) err(`nhiệm vụ ${o.id}: không có vùng ${a}`);
  }
  for (const s of [c.dialogues.pre, c.dialogues.post].flat()) if (s && !sceneIds.has(s)) err(`không có cảnh hội thoại ${s}`);
  for (const t of c.talks ?? []) {
    if (!ids.has(t.by)) err(`đối thoại: không có quân ${t.by}`);
    if (!ids.has(t.target)) err(`đối thoại: không có quân ${t.target}`);
    if (t.scene && !sceneIds.has(t.scene)) err(`đối thoại: không có cảnh hội thoại ${t.scene}`);
  }
  for (const o of objs) {
    const refs = { units: [] as string[], areas: [] as string[], loose: [] as string[] };
    conditionRefs(o.condition, refs);
    for (const u of refs.loose) if (!ids.has(u)) err(`nhiệm vụ ${o.id}: không có quân ${u}`);
  }

  // Sự kiện kịch bản: mọi tham chiếu tới cảnh, vùng, đơn vị, địa hình phải có thật.
  const evIds = new Set<string>();
  for (const e of events) {
    const at = `sự kiện ${e.id}`;
    if (evIds.has(e.id)) err(`${at}: id trùng`);
    evIds.add(e.id);
    const t = e.trigger;
    if ("defeated" in t && !ids.has(t.defeated)) err(`${at}: không có quân ${t.defeated}`);
    if ("reached" in t && !(t.reached in c.areas)) err(`${at}: không có vùng ${t.reached}`);
    if ("held" in t && !(t.held in c.areas)) err(`${at}: không có vùng ${t.held}`);
    if ("turn" in t && t.turn > c.turnLimit + 1) err(`${at}: lượt ${t.turn} quá giới hạn ${c.turnLimit}`);
    if (e.if) {
      const refs = { units: [] as string[], areas: [] as string[], loose: [] as string[] };
      conditionRefs(e.if, refs);
      for (const u of [...refs.units, ...refs.loose]) if (!ids.has(u)) err(`${at}: không có quân ${u}`);
      for (const a of refs.areas) if (!(a in c.areas)) err(`${at}: không có vùng ${a}`);
    }
    for (const x of e.effects) {
      if (x.type === "scene" && !sceneIds.has(x.id)) err(`${at}: không có cảnh hội thoại ${x.id}`);
      if (x.type === "set-tiles") {
        if (!(x.area in c.areas)) err(`${at}: không có vùng ${x.area}`);
        if (!terrainIds.has(x.terrain)) err(`${at}: không có địa hình ${x.terrain}`);
      }
      if (x.type === "set-behavior" && x.goalArea && !(x.goalArea in c.areas)) err(`${at}: không có vùng ${x.goalArea}`);
      if (x.type === "damage" && !(x.area in c.areas)) err(`${at}: không có vùng ${x.area}`);
      if (x.type === "set-faction" || x.type === "set-behavior") for (const u of x.units) if (!ids.has(u)) err(`${at}: không có quân ${u}`);
      if (x.type === "remove-items") for (const id of x.ids) if (!c.items.some((it) => it.id === id)) err(`${at}: không có vật phẩm ${id}`);
    }
  }

  // Chọn quân: ô bắt buộc phải có thật; quân được nhiệm vụ nhắc tên hoặc cần bảo vệ thì phải là ô bắt buộc.
  const playerIds = new Set(c.player.map((p) => p.id));
  for (const id of c.deployment.forced) if (!playerIds.has(id)) err(`deployment.forced: không có quân ${id}`);
  for (const p of c.player) if (protectedUnits.has(p.unitId) && !c.deployment.forced.includes(p.id)) err(`${p.id} cần bảo vệ nên phải nằm trong deployment.forced`);
  for (const o of objs) {
    const refs = { units: [] as string[], areas: [] as string[] };
    conditionRefs(o.condition, refs);
    for (const u of refs.units) if (playerIds.has(u) && !c.deployment.forced.includes(u)) err(`nhiệm vụ ${o.id} nhắc ${u} nên ${u} phải nằm trong deployment.forced`);
  }
  for (const rw of [c.rewards, ...objs.map((o) => o.reward)]) for (const w of rw?.weapons ?? []) if (!weaponIds.has(w)) err(`phần thưởng: không có vũ khí ${w}`);
}

const chapterIds = new Set(under("chapters").map((f) => path.basename(f, ".json")));
for (const f of under("library")) {
  for (const p of validate(f, libraryFileSchema)?.pages ?? []) if (!chapterIds.has(p.chapterId)) errors.push(`${rel(f)}: không có chương ${p.chapterId}`);
}

for (const f of under("chapters")) {
  const c = validate(f, chapterSchema);
  if (c) checkChapter(f, c);
}

// Đồ dùng và cửa hàng: mặt hàng phải là vũ khí, đồ dùng, vật phẩm thăng cấp hoặc vật liệu rèn.
const itemIds = new Set(((parsed.get(path.join(ROOT, "items/items.json")) as { items?: { id: string }[] })?.items ?? []).map((i) => i.id));
const promotionIds = new Set(["binh-phu", "chien-ma-lenh", "an-trien"]);
for (const r of lootRefs) {
  if (r.loot.item && !itemIds.has(r.loot.item)) errors.push(`${r.where}: không có đồ dùng ${r.loot.item}`);
  if (r.loot.weapon && !weaponIds.has(r.loot.weapon)) errors.push(`${r.where}: không có vũ khí ${r.loot.weapon}`);
}
for (const r of (parsed.get(path.join(ROOT, "shop/shop.json")) as { stock?: { id: string; price: number; parts?: [number, number] }[] })?.stock ?? []) {
  if (!weaponIds.has(r.id) && !itemIds.has(r.id) && !promotionIds.has(r.id) && r.id !== "vat-lieu-ren") errors.push(`shop/shop.json: không có mặt hàng ${r.id} (Thiên Mệnh Ấn chỉ nhận từ nhiệm vụ)`);
  if (!(r.price > 0)) errors.push(`shop/shop.json: ${r.id}: giá phải dương`);
  if (r.parts && !(1 <= r.parts[0] && r.parts[0] <= r.parts[1] && r.parts[1] <= 10)) errors.push(`shop/shop.json: ${r.id}: khoảng phần sai`);
}

try {
  for (const [out, text] of buildAll()) {
    if (!existsSync(out) || readFileSync(out, "utf8") !== text) errors.push(`${out}: chưa khớp với kịch bản Markdown, chạy pnpm story:build`);
  }
} catch (e) {
  errors.push(`kịch bản: ${(e as Error).message}`);
}

if (errors.length > 0) {
  console.error(`content:check: ${errors.length} lỗi`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`content:check: ${files.length} file, ${unitIds.size} đơn vị, ${sceneIds.size} cảnh, ${conversations} hội thoại Support, không lỗi`);
