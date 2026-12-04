import { expect, test } from "@playwright/test";

test("trang landing hiện tên game và đủ 7 phần", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");
  await expect(page).toHaveTitle("Sơn Hà Lục");
  await expect(page.getByRole("heading", { level: 1, name: "Sơn Hà Lục" })).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(7);
  await expect(page.getByRole("link", { name: "Vào trận thử" })).toHaveAttribute("href", "/game");

  // Không cuộn ngang trên điện thoại.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
