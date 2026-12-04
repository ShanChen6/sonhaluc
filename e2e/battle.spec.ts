import { expect, test, type Page } from "@playwright/test";

// Trận thử 14 × 10 (src/data/test-battle.ts).
async function tapper(page: Page) {
  const canvas = page.locator("[data-testid=battle-stage] canvas");
  await expect(canvas).toBeVisible();
  const box = (await canvas.boundingBox())!;
  const size = Math.floor(Math.min(box.width / 14, box.height / 10));
  const ox = box.x + (box.width - size * 14) / 2;
  const oy = box.y + (box.height - size * 10) / 2;
  return (x: number, y: number) => page.mouse.click(ox + x * size + size / 2, oy + y * size + size / 2);
}

test("trận thử: chọn quân, đi, chờ, hết lượt, địch đi, sang lượt 2", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/game/test");
  const tap = await tapper(page);

  await tap(2, 8); // Chủ tướng
  await expect(page.getByTestId("unit-card")).toContainText("Chủ tướng");
  await tap(4, 8);
  await page.getByRole("button", { name: "Chờ" }).click();

  await page.getByRole("button", { name: "Kết thúc lượt" }).click();
  await page.getByRole("button", { name: /Vẫn kết thúc/ }).click();
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await expect(page.getByTestId("turn")).toHaveText(/Lượt 2 · Phe ta/, { timeout: 20_000 });
  await expect(page.getByTestId("log")).toContainText("Lương thảo");
  expect(errors).toEqual([]);
});

test("trận thử: dự báo giao tranh rồi xác nhận đánh", async ({ page }) => {
  await page.goto("/game/test");
  const tap = await tapper(page);
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: "Kết thúc lượt" }).click();
  await page.getByRole("button", { name: /Vẫn kết thúc/ }).click();
  await expect(page.getByTestId("turn")).toHaveText(/Lượt 2 · Phe ta/, { timeout: 20_000 });

  // Với seed mặc định, Lính đao địch tiến tới sát Giáo binh (3,7) ở ô (4,7).
  await tap(3, 7);
  await tap(4, 7);
  await expect(page.getByTestId("forecast")).toBeVisible();
  await page.getByRole("button", { name: "Xác nhận đánh" }).click();
  await expect(page.getByTestId("log")).toContainText("Giáo binh đánh Lính đao");
});
