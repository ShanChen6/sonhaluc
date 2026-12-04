/**
 * Kiểm tra nội dung trong content/. Hiện mới kiểm mọi file .json đọc được và đúng cú pháp JSON.
 * Từ M2 sẽ thêm schema Zod và tham chiếu chéo (id đơn vị, vùng, hội thoại Support), xem docs/implementation/test-process.md.
 * Chạy: pnpm content:check
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve("content");

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return p.endsWith(".json") || p.endsWith(".tmj") ? [p] : [];
  });
}

const files = existsSync(ROOT) ? walk(ROOT) : [];
const errors: string[] = [];
for (const f of files) {
  try {
    JSON.parse(readFileSync(f, "utf8"));
  } catch (e) {
    errors.push(`${path.relative(process.cwd(), f)}: ${(e as Error).message}`);
  }
}

if (errors.length > 0) {
  console.error(`content:check: ${errors.length} lỗi`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`content:check: ${files.length} file, không lỗi`);
