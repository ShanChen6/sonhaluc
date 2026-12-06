import { expect, test, type Page } from "@playwright/test";

// Trận thử 14 × 10 (src/data/test-battle.ts).
async function tapper(page: Page) {
  const stage = page.getByTestId("battle-stage");
  await expect(stage.locator("canvas")).toBeVisible();
  await expect(stage).toHaveAttribute("data-size", /\d+/);
  // Ô cỡ cố định, bàn cờ có thể đã cuộn: đọc vị trí ô từ data-* của khung bàn cờ mỗi lần chạm.
  const read = () => stage.evaluate((el) => ({ size: Number(el.dataset.size), ox: Number(el.dataset.ox), oy: Number(el.dataset.oy) }));
  return async (x: number, y: number) => {
    await stage.scrollIntoViewIfNeeded();
    const vp = page.viewportSize()!;
    for (let i = 0; ; i++) {
      const box = (await stage.boundingBox())!;
      // Phần khung bàn cờ đang thấy trong cửa sổ (trên điện thoại khung có thể cao hơn màn hình).
      const top = Math.max(0, -box.y);
      const bottom = Math.min(box.height, vp.height - box.y);
      const d = await read();
      const px = d.ox + x * d.size + d.size / 2;
      const py = d.oy + y * d.size + d.size / 2;
      const inside = px >= d.size && px <= box.width - d.size && py >= top + d.size && py <= bottom - d.size;
      if (inside || i >= 4) {
        await page.mouse.click(box.x + px, box.y + py);
        return;
      }
      // Ô nằm ngoài khung: kéo chuột cuộn bàn cờ cho ô về giữa phần đang thấy.
      const cx = box.width / 2;
      const cy = (top + bottom) / 2;
      const dx = Math.max(-cx + 4, Math.min(cx - 4, cx - px));
      const dy = Math.max(-(cy - top) + 4, Math.min(bottom - cy - 4, cy - py));
      await page.mouse.move(box.x + cx, box.y + cy);
      await page.mouse.down();
      await page.mouse.move(box.x + cx + dx / 2, box.y + cy + dy / 2, { steps: 4 });
      await page.mouse.move(box.x + cx + dx, box.y + cy + dy, { steps: 4 });
      await page.mouse.up();
    }
  };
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
  await tap(4, 7);
  await expect(page.getByTestId("log")).toContainText("Giáo binh đánh Lính đao");
});
