import assert from "node:assert/strict";
import { test } from "node:test";
import { parseLibrary, parseStory, parseSupports, slug } from "../../scripts/story";

test("slug bỏ dấu, đ → d", () => {
  assert.equal(slug("Đinh Công Trứ"), "dinh-cong-tru");
  assert.equal(slug("Ngô Quyền"), "ngo-quyen");
  assert.equal(slug("Trần Quốc Toản"), "tran-quoc-toan");
});

test("parseSupports: gộp một cặp qua các giai đoạn, phần đọc từ tiêu đề", () => {
  const md = [
    "## Phần I: Nhà Ngô (Thế kỷ X)",
    "### Giai đoạn 1: Chương 1–4 — X",
    "#### 1. Ngô Quyền ↔ Đinh Công Trứ *(Trục A)*",
    "##### Support C — Chương 1–2: Mở",
    "* **Bối cảnh:** Đêm.",
    "* **Ngô Quyền:** Chào.",
    "* *(Ghi chú: thật.)*",
    "### Giai đoạn 2: Chương 5–8 — Y",
    "#### 1. Ngô Quyền ↔ Đinh Công Trứ *(tiếp theo)*",
    "##### Support B — Chương 7 (trước trận): Hai",
    "* **Bối cảnh:** Ngày.",
    "* **Đinh Công Trứ:** Ừ.",
    "## Trục xuyên suốt",
    "### Phần I: Nhà Ngô",
    "#### 1. Dương Tam Kha ↔ Ngô Quyền *(Trục B)*",
    "##### Support C — Chương 1: Sách",
    "* **Bối cảnh:** Lửa.",
    "* **Dương Tam Kha:** Viết.",
  ].join("\n");
  const pairs = parseSupports(md).get(1)!;
  assert.equal(pairs.length, 2);
  const [a, b] = pairs;
  assert.equal(a!.id, "dinh-cong-tru--ngo-quyen");
  assert.equal(a!.axis, "Trục A");
  assert.deepEqual(a!.conversations.map((c) => [c.rank, c.chapterRange]), [["C", [1, 2]], ["B", [7, 7]]]);
  assert.equal(a!.conversations[0]!.lines[0]!.note, "thật.");
  assert.equal(b!.id, "duong-tam-kha--ngo-quyen");
});

test("parseStory và parseLibrary báo lỗi định dạng", () => {
  assert.throws(() => parseStory("## p1-ch01-pre — A\n* **Bối cảnh:** x\n* sai"));
  assert.throws(() => parseLibrary("## p1-ch01 — A\nĐoạn văn.\n* **Nguồn:** sách"));
  const pages = parseLibrary("## p1-ch01 — A\nĐoạn một.\n\nĐoạn hai.\n* **Nguồn:** sách\n* **Trong game:** hư cấu");
  assert.deepEqual(pages[0]!.paragraphs, ["Đoạn một.", "Đoạn hai."]);
});
