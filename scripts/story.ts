/**
 * Chuyển kịch bản trong docs/design sang JSON trong content/:
 *   - hội thoại cốt truyện docs/design/chapter-dialogues/part-<n>.md → content/dialogues/story/part-<n>.json
 *   - kịch bản Support docs/design/support-dialogues.md → content/dialogues/support/part-<n>.json
 *   - trang Thư viện docs/design/library/part-<n>.md → content/library/part-<n>.json
 *   pnpm story:build      ghi các file JSON
 * content:check gọi `buildAll` để báo khi JSON chưa khớp với file Markdown.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export const SRC_DIR = "docs/design/chapter-dialogues";
export const OUT_DIR = "content/dialogues/story";
export const SUPPORT_SRC = "docs/design/support-dialogues.md";
export const SUPPORT_OUT_DIR = "content/dialogues/support";
export const LIBRARY_DIR = "docs/design/library";
export const LIBRARY_OUT_DIR = "content/library";

interface Line {
  speaker: string;
  text: string;
  note?: string;
}
interface Scene {
  id: string;
  title: string;
  setting: string;
  lines: Line[];
}

export function parseStory(md: string, file = "story.md"): Scene[] {
  const scenes: Scene[] = [];
  let cur: Scene | undefined;
  let inCode = false;
  md.split("\n").forEach((raw, i) => {
    const line = raw.trimEnd();
    if (line.startsWith("```")) {
      inCode = !inCode;
      return;
    }
    if (inCode) return;
    const h = line.match(/^## (p\d-ch\d{2}-(?:pre|post|t\d{1,2}|[a-z]+)) — (.+)$/);
    if (h) {
      cur = { id: h[1]!, title: h[2]!, setting: "", lines: [] };
      scenes.push(cur);
      return;
    }
    if (!cur || !line.startsWith("* ")) return;
    const where = `${file}:${i + 1}`;
    const note = line.match(/^\* \*\(Ghi chú: (.+)\)\*$/);
    if (note) {
      const last = cur.lines.at(-1);
      if (!last) throw new Error(`${where}: ghi chú đứng trước mọi câu thoại`);
      last.note = note[1]!;
      return;
    }
    const m = line.match(/^\* \*\*(.+?):\*\* (.+)$/);
    if (!m) throw new Error(`${where}: dòng không đúng định dạng: ${line}`);
    if (m[1] === "Bối cảnh") cur.setting = m[2]!;
    else cur.lines.push({ speaker: m[1]!, text: m[2]! });
  });
  for (const s of scenes) {
    if (!s.setting) throw new Error(`${file}: cảnh ${s.id} thiếu Bối cảnh`);
    if (s.lines.length === 0) throw new Error(`${file}: cảnh ${s.id} không có lời thoại`);
  }
  return scenes;
}

/** Trả về [đường dẫn JSON, nội dung] cho mọi file hội thoại cốt truyện. */
function buildStory(): [string, string][] {
  return readdirSync(SRC_DIR)
    .filter((f) => /^part-\d\.md$/.test(f))
    .map((f) => {
      const scenes = parseStory(readFileSync(path.join(SRC_DIR, f), "utf8"), f);
      const json = { $comment: `Sinh từ ${SRC_DIR}/${f} bằng pnpm story:build. Không sửa tay.`, scenes };
      return [path.join(OUT_DIR, f.replace(".md", ".json")), `${JSON.stringify(json, null, 2)}\n`];
    });
}

const ROMAN: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 };

/** Tên tiếng Việt → id kebab-case không dấu ("Đinh Công Trứ" → "dinh-cong-tru"). */
export function slug(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

interface SupportConv {
  rank: "C" | "B" | "A";
  chapterRange: [number, number];
  title: string;
  setting: string;
  lines: Line[];
}
interface SupportPairOut {
  id: string;
  units: [string, string];
  names: [string, string];
  axis: string;
  conversations: SupportConv[];
}

/** Phân tích kịch bản Support; trả về các cặp theo phần. Quân sư mang id `quan-su-p<phần>`. */
export function parseSupports(md: string, file = SUPPORT_SRC): Map<number, SupportPairOut[]> {
  const parts = new Map<number, SupportPairOut[]>();
  let part = 0;
  let pair: SupportPairOut | undefined;
  let conv: SupportConv | undefined;
  const idOf = (name: string) => (name === "Quân sư" ? `quan-su-p${part}` : slug(name));
  md.split("\n").forEach((raw, i) => {
    const line = raw.trimEnd();
    const where = `${file}:${i + 1}`;
    const ph = line.match(/^#{2,3} Phần ([IVX]+):/);
    if (ph) {
      part = ROMAN[ph[1]!] ?? 0;
      if (!parts.has(part)) parts.set(part, []);
      pair = undefined;
      conv = undefined;
      return;
    }
    if (/^#{1,3} /.test(line)) {
      conv = undefined;
      return;
    }
    const pm = line.match(/^#### \d+\. (.+?) ↔ (.+?) \*\((.+)\)\*$/);
    if (pm) {
      const names: [string, string] = [pm[1]!, pm[2]!];
      const ids = names.map(idOf) as [string, string];
      const id = [...ids].sort().join("--");
      const list = parts.get(part)!;
      pair = list.find((p) => p.id === id);
      if (!pair) {
        pair = { id, units: ids, names, axis: pm[3]!, conversations: [] };
        list.push(pair);
      } else if (pm[3] !== "tiếp theo") pair.axis = pm[3]!;
      conv = undefined;
      return;
    }
    if (line.startsWith("#### ")) throw new Error(`${where}: tiêu đề cặp không đúng định dạng`);
    const cm = line.match(/^##### Support ([CBA]) — Chương (\d+)(?:–(\d+))?(?: \([^)]*\))?: (.+)$/);
    if (cm) {
      if (!pair) throw new Error(`${where}: Support nằm ngoài cặp nào`);
      const a = Number(cm[2]);
      conv = { rank: cm[1] as SupportConv["rank"], chapterRange: [a, cm[3] ? Number(cm[3]) : a], title: cm[4]!, setting: "", lines: [] };
      pair.conversations.push(conv);
      return;
    }
    if (line.startsWith("##### ")) throw new Error(`${where}: tiêu đề Support không đúng định dạng`);
    if (!conv || !line.startsWith("* ")) return;
    const note = line.match(/^\* \*\(Ghi chú: (.+)\)\*$/);
    if (note) {
      const last = conv.lines.at(-1);
      if (last) last.note = note[1]!;
      else conv.setting += ` (${note[1]})`;
      return;
    }
    const m = line.match(/^\* \*\*(.+?):\*\* (.+)$/);
    if (!m) throw new Error(`${where}: dòng không đúng định dạng: ${line}`);
    if (m[1] === "Bối cảnh") conv.setting = m[2]!;
    else conv.lines.push({ speaker: m[1]!, text: m[2]! });
  });
  return parts;
}

function buildSupports(): [string, string][] {
  const parts = parseSupports(readFileSync(SUPPORT_SRC, "utf8"));
  return [...parts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([part, pairs]) => {
      const json = { $comment: `Sinh từ ${SUPPORT_SRC} bằng pnpm story:build. Không sửa tay.`, part, pairs };
      return [path.join(SUPPORT_OUT_DIR, `part-${part}.json`), `${JSON.stringify(json, null, 2)}\n`];
    });
}

interface LibraryPage {
  chapterId: string;
  title: string;
  paragraphs: string[];
  source: string;
  inGame: string;
}

export function parseLibrary(md: string, file = "library.md"): LibraryPage[] {
  const pages: LibraryPage[] = [];
  let cur: LibraryPage | undefined;
  let inCode = false;
  md.split("\n").forEach((raw, i) => {
    const line = raw.trim();
    if (line.startsWith("```")) {
      inCode = !inCode;
      return;
    }
    if (inCode || line.startsWith(">") || line.startsWith("# ")) return;
    const h = line.match(/^## (p\d-ch\d{2}) — (.+)$/);
    if (h) {
      cur = { chapterId: h[1]!, title: h[2]!, paragraphs: [], source: "", inGame: "" };
      pages.push(cur);
      return;
    }
    if (!cur || !line) return;
    const m = line.match(/^\* \*\*(Nguồn|Trong game):\*\* (.+)$/);
    if (m) {
      if (m[1] === "Nguồn") cur.source = m[2]!;
      else cur.inGame = m[2]!;
      return;
    }
    if (line.startsWith("* ") || line.startsWith("#")) throw new Error(`${file}:${i + 1}: dòng không đúng định dạng: ${line}`);
    cur.paragraphs.push(line);
  });
  for (const p of pages) if (!p.source || !p.inGame || p.paragraphs.length === 0) throw new Error(`${file}: trang ${p.chapterId} thiếu nội dung, Nguồn hoặc Trong game`);
  return pages;
}

function buildLibrary(): [string, string][] {
  return readdirSync(LIBRARY_DIR)
    .filter((f) => /^part-\d\.md$/.test(f))
    .map((f) => {
      const pages = parseLibrary(readFileSync(path.join(LIBRARY_DIR, f), "utf8"), f);
      const json = { $comment: `Sinh từ ${LIBRARY_DIR}/${f} bằng pnpm story:build. Không sửa tay.`, pages };
      return [path.join(LIBRARY_OUT_DIR, f.replace(".md", ".json")), `${JSON.stringify(json, null, 2)}\n`];
    });
}

/** Mọi file JSON sinh từ kịch bản: [đường dẫn, nội dung]. */
export function buildAll(): [string, string][] {
  return [...buildStory(), ...buildSupports(), ...buildLibrary()];
}

if (process.argv[1]?.endsWith("story.ts")) {
  mkdirSync(SUPPORT_OUT_DIR, { recursive: true });
  mkdirSync(LIBRARY_OUT_DIR, { recursive: true });
  for (const [out, text] of buildAll()) {
    writeFileSync(out, text);
    console.log(`story: ghi ${out}`);
  }
}
