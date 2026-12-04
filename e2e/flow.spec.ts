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

test("Ch.6 Bạch Đằng: hiện con nước và đếm lượt tới khi nước rút", async ({ page }) => {
  await newGame(page, "An", "Khó");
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
