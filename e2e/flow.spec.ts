import { expect, test, type Page } from "@playwright/test";

// Luồng bản chơi thử: tiêu đề → đặt tên → độ khó → chọn chương → hội thoại → chuẩn bị → trận (src/components/game/GameFlow.tsx).
async function tapper(page: Page, w: number, h: number) {
  const canvas = page.locator("[data-testid=battle-stage] canvas");
  await expect(canvas).toBeVisible();
  const box = (await canvas.boundingBox())!;
  const size = Math.floor(Math.min(box.width / w, box.height / h));
  const ox = box.x + (box.width - size * w) / 2;
  const oy = box.y + (box.height - size * h) / 2;
  return (x: number, y: number) => page.mouse.click(ox + x * size + size / 2, oy + y * size + size / 2);
}

async function newGame(page: Page, name: string, difficulty = "Bình thường") {
  await page.goto("/game");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await page.getByLabel("Tên quân sư").fill(name);
  await page.getByRole("button", { name: "Vào truyện" }).click();
  await page.getByRole("button", { name: new RegExp(`^${difficulty}`) }).click();
  await expect(page.getByRole("heading", { name: "Phần I · Nhà Ngô" })).toBeVisible();
  await expect(page.getByText(`Độ khó ${difficulty}`)).toBeVisible();
}

async function skipToBattle(page: Page) {
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("prep")).toBeVisible();
  await page.getByRole("button", { name: "Vào trận" }).click();
}

test("đặt tên, xem hội thoại Ch.1, vào trận thấy nhiệm vụ và tên quân sư; tên còn sau khi tải lại", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await newGame(page, "  Lục   Văn ");

  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await expect(page.getByTestId("dialogue")).toBeVisible();
  await expect(page.getByTestId("speaker")).toHaveText("Dương Tam Kha");
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByTestId("speaker")).toHaveText("Ngô Quyền");
  await page.getByRole("button", { name: "Ghi chú lịch sử" }).click();
  await expect(page.getByRole("note")).toContainText("Toàn thư");
  await skipToBattle(page);

  await expect(page.getByTestId("objectives")).toContainText("điểm tập kết");
  const tap = await tapper(page, 16, 10);
  await tap(1, 9);
  await expect(page.getByTestId("unit-card")).toContainText("Lục Văn");
  await expect(page.getByTestId("unit-card")).toContainText("Cấp 1");

  await page.getByRole("button", { name: "Rời trận" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Tiếp tục (Lục Văn)" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("quân sư chọn nghề Thư Kiếm ở đầu phần; chọn quân là ra lệnh tại chỗ được, không cần đi", async ({ page }) => {
  await page.goto("/game");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await page.getByLabel("Tên quân sư").fill("Hà");
  await page.getByRole("button", { name: "Vào truyện" }).click();
  await expect(page.getByTestId("class-chap-but")).toBeVisible();
  await page.getByTestId("class-thu-kiem").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  const tap = await tapper(page, 16, 10);
  await tap(1, 9);
  await expect(page.getByTestId("unit-card")).toContainText("Kiếm sắt");
  const cmd = page.getByRole("group", { name: "Lệnh" });
  await expect(cmd.getByRole("button", { name: "Chờ" })).toBeVisible();
  await cmd.getByRole("button", { name: "Chờ" }).click();
  await expect(cmd).toHaveCount(0);
});

/** Bản lưu đã thắng các chương trước `n` (để mở chương `n`). */
async function seedCleared(page: Page, name: string, n: number, difficulty = "normal") {
  const cleared = Object.fromEntries(Array.from({ length: n - 1 }, (_, i) => [`p1-ch${String(i + 1).padStart(2, "0")}`, { bestTurns: 9, achieved: ["main"] }]));
  const save = { version: 2, playerName: name, cleared, difficulty: { "1": difficulty }, progress: { roster: {}, supports: {}, inventory: { convoy: [], materials: 0 } } };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: `Tiếp tục (${name})` }).click();
}

test("Ch.1: quân sư dùng Ghi vào sử sách lên Ngô Quyền, kỹ năng chỉ dùng một lần", async ({ page }) => {
  await newGame(page, "An");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  const tap = await tapper(page, 16, 10);
  await tap(1, 9);
  await tap(1, 9);
  await page.getByTestId("skill-mark").click();
  await expect(page.getByText("Chạm vào một đồng minh")).toBeVisible();
  await tap(3, 9);
  await expect(page.getByTestId("log")).toContainText("Quân sư ghi tên Ngô Quyền vào sử sách");
  await tap(2, 9);
  await tap(2, 9);
  await expect(page.getByRole("button", { name: "Chờ" })).toBeVisible();
  await expect(page.getByTestId("skill-mark")).toHaveCount(0);
});

test("thắng hết Phần I thì mở Phần II: nhận báu vật gia truyền, chọn độ khó, vào Chương 1 có bãi lau", async ({ page }) => {
  const cleared = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`p1-ch${String(i + 1).padStart(2, "0")}`, { bestTurns: 9, achieved: ["main"] }]));
  const roster = { "quan-su-p1": { unitId: "quan-su-p1", level: 12, exp: 0, stats: { hp: 30, atk: 9, def: 8, res: 14, dex: 12, spd: 11, lck: 13, mov: 5 } } };
  const save = { version: 2, playerName: "Minh", cleared, difficulty: { "1": "normal" }, progress: { roster, supports: {}, inventory: { convoy: [], materials: 0 } } };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await expect(page.getByRole("heading", { name: "Phần II · Nhà Đinh – Tiền Lê" })).toBeVisible();
  await expect(page.getByTestId("heirloom")).toContainText("+1 Kháng");
  await page.getByRole("button", { name: /^Khó/ }).click();
  await expect(page.getByTestId("part-1")).toBeVisible();
  await expect(page.getByTestId("chapter-p2-ch01")).toBeEnabled();
  await expect(page.getByTestId("chapter-p2-ch02")).toBeDisabled();
  await page.getByTestId("chapter-p2-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("người chú giữ sách Bông");
  const tap = await tapper(page, 16, 10);
  await tap(9, 4);
  await expect(page.getByTestId("unit-card")).toContainText("Minh");
});

test("chương mở lần lượt: chơi mới chỉ mở Chương 1", async ({ page }) => {
  await newGame(page, "An");
  await expect(page.getByTestId("chapter-p1-ch01")).toBeEnabled();
  await expect(page.getByTestId("chapter-p1-ch02")).toBeDisabled();
  await expect(page.getByTestId("chapter-p1-ch12")).toBeDisabled();
});

test("Ch.11: cảnh giữa trận ở lượt 1, hai chỉ huy sứ về phe ta", async ({ page }) => {
  await seedCleared(page, "Minh", 11);
  await page.getByTestId("chapter-p1-ch11").click();
  await skipToBattle(page);
  await expect(page.getByRole("dialog", { name: "Hội thoại giữa trận" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lời ở Từ Liêm" })).toBeVisible();
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByRole("dialog", { name: "Hội thoại giữa trận" })).toHaveCount(0);
  await expect(page.getByTestId("objectives")).toContainText("bắt sống Dương Tam Kha");
  const tap = await tapper(page, 22, 10);
  await tap(1, 3);
  await expect(page.getByTestId("unit-card")).toContainText("Dương Cát Lợi");
  await expect(page.getByTestId("unit-card")).toContainText("(ta)");
});

test("Ch.6 Bạch Đằng: hiện con nước và đếm lượt tới khi nước rút", async ({ page }) => {
  await seedCleared(page, "An", 6, "hard");
  await page.getByRole("button", { name: /Chương 6:/ }).click();
  await skipToBattle(page);
  await expect(page.getByTestId("tide")).toContainText("Nước lên");
  await expect(page.getByTestId("tide")).toContainText("sau 3 lượt");
  await expect(page.getByTestId("objectives")).toContainText("mắc cọc");
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: "Kết thúc lượt" }).click();
  await page.getByRole("button", { name: /Vẫn kết thúc/ }).click();
  await expect(page.getByTestId("turn")).toHaveText(/Lượt 2 · Phe ta/, { timeout: 30_000 });
  await expect(page.getByTestId("tide")).toContainText("sau 2 lượt");
});

test("bản lưu có điểm Support: xem hội thoại C ở chuẩn bị trận, lên bậc; Thư viện mở trang Ch.1", async ({ page }) => {
  const save = {
    version: 2,
    playerName: "Minh",
    cleared: { "p1-ch01": { bestTurns: 9, achieved: ["main"] } },
    difficulty: { "1": "easy" },
    progress: { roster: { "ngo-quyen": { level: 3, exp: 40, stats: { hp: 30, atk: 10, def: 7, res: 3, dex: 9, spd: 9, lck: 7, mov: 5 } } }, supports: { "ngo-quyen--quan-su-p1": { points: 11, rank: null } } },
  };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await expect(page.getByText("Độ khó Dễ")).toBeVisible();

  await page.getByRole("button", { name: "Thư viện Sơn Hà Lục" }).click();
  await expect(page.getByTestId("library")).toContainText("Ngô Quyền ở Ái Châu");
  await expect(page.getByTestId("library")).not.toContainText("Bạch Đằng năm 938");
  await page.getByRole("button", { name: "Về danh sách chương" }).click();

  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("prep")).toContainText("Cấp 3");
  const pair = page.getByTestId("support-ngo-quyen--quan-su-p1");
  await expect(pair).toContainText("Minh ↔ Ngô Quyền");
  await pair.getByRole("button", { name: "Xem hội thoại C" }).click();
  await expect(page.getByTestId("dialogue")).toContainText("Cuốn sách trắng");
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("support-ngo-quyen--quan-su-p1")).toContainText("Bậc C");
  await expect(page.getByTestId("support-ngo-quyen--quan-su-p1").getByRole("button")).toHaveCount(0);
});

test("bàn cờ phóng to bằng nút, vẫn chạm chọn quân được", async ({ page }) => {
  await newGame(page, "An");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  await page.getByRole("button", { name: "Phóng to" }).click();
  await page.getByRole("button", { name: "Vừa khung" }).click();
  const tap = await tapper(page, 16, 10);
  await tap(3, 9);
  await expect(page.getByTestId("unit-card")).toContainText("Ngô Quyền");
});

test("chuẩn bị trận: sửa vũ khí, đổi vũ khí từ kho, thăng cấp quân sư", async ({ page }) => {
  const stats = { hp: 24, atk: 7, def: 5, res: 9, dex: 10, spd: 9, lck: 10, mov: 5 };
  const save = {
    version: 2,
    playerName: "Minh",
    cleared: {},
    difficulty: { "1": "normal" },
    progress: {
      roster: {
        "quan-su-p1": { unitId: "quan-su-p1", level: 10, exp: 0, stats, weapon: { weaponId: "quat-lenh", durability: 30 } },
        "ngo-quyen": { unitId: "ngo-quyen", level: 2, exp: 0, stats, weapon: { weaponId: "kiem-sat", durability: 5 } },
      },
      supports: {},
      inventory: { convoy: [{ weaponId: "giao-ky", durability: 20 }], materials: 2 },
    },
  };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("inventory")).toContainText("Vật liệu rèn: 2");

  const nq = page.getByTestId("unit-ngo-quyen");
  await expect(nq).toContainText("Bền 5/");
  await nq.getByRole("button", { name: /Sửa vũ khí/ }).click();
  await expect(nq).not.toContainText("Bền 5/");
  await expect(page.getByTestId("inventory")).toContainText("Vật liệu rèn: 1");

  const ct = page.getByTestId("unit-dinh-cong-tru");
  await ct.getByRole("combobox", { name: /Đổi vũ khí/ }).selectOption({ index: 1 });
  await expect(ct).toContainText("Bền 20/");
  await expect(page.getByTestId("inventory")).toContainText("Giáo sắt");

  const qs = page.getByTestId("unit-quan-su-p1");
  await qs.getByRole("button", { name: "Thăng cấp: Sử Quân Sư" }).click();
  await expect(qs).toContainText("Sử Quân Sư");
  await expect(qs).toContainText("Đi 6");
});
