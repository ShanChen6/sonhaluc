/**
 * Chuyển kịch bản hội thoại cốt truyện (docs/design/chapter-dialogues/part-<n>.md) sang JSON trong content/.
 *   pnpm story:build      ghi content/dialogues/story/part-<n>.json
 * content:check gọi `buildStory` để báo khi JSON chưa khớp với file Markdown.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export const SRC_DIR = "docs/design/chapter-dialogues";
export const OUT_DIR = "content/dialogues/story";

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
    const h = line.match(/^## (p\d-ch\d{2}-(?:pre|post)) — (.+)$/);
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

/** Trả về [đường dẫn JSON, nội dung] cho mọi file kịch bản. */
export function buildStory(): [string, string][] {
  return readdirSync(SRC_DIR)
    .filter((f) => /^part-\d\.md$/.test(f))
    .map((f) => {
      const scenes = parseStory(readFileSync(path.join(SRC_DIR, f), "utf8"), f);
      const json = { $comment: `Sinh từ ${SRC_DIR}/${f} bằng pnpm story:build. Không sửa tay.`, scenes };
      return [path.join(OUT_DIR, f.replace(".md", ".json")), `${JSON.stringify(json, null, 2)}\n`];
    });
}

if (process.argv[1]?.endsWith("story.ts")) {
  for (const [out, text] of buildStory()) {
    writeFileSync(out, text);
    console.log(`story: ghi ${out}`);
  }
}
