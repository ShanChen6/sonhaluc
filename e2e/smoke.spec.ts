import { expect, test } from "@playwright/test";

test("trang landing hiện tên game và đủ 10 phần", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");
  await expect(page).toHaveTitle("Sơn Hà Lục");
  await expect(page.getByRole("heading", { level: 1, name: "Sơn Hà Lục" })).toBeVisible();
  const parts = page.getByRole("region", { name: "Mười phần sử thi" });
  await expect(parts.getByRole("listitem")).toHaveCount(10);
  await expect(parts.getByRole("heading", { level: 3, name: "Phần X: Áo Vải Cờ Đào" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Chơi ngay" }).first()).toHaveAttribute("href", "/game");
  await expect(page.getByRole("link", { name: "Vào game" })).toHaveAttribute("href", "/game");

  // Không cuộn ngang trên điện thoại.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("slider hero: nút sau chuyển sang Phần I, có nút tạm dừng", async ({ page, isMobile }) => {
  await page.goto("/");
  const carousel = page.getByRole("region", { name: "Các phần của Sơn Hà Lục" });
  await expect(carousel.getByRole("group", { name: /^1 \/ 11/ })).toBeVisible();
  await carousel.getByRole("button", { name: "Slide sau" }).click();
  await expect(carousel.getByRole("group", { name: /^2 \/ 11: Sóng Dậy Bạch Đằng Giang/ })).toBeVisible();
  if (!isMobile) await expect(carousel.getByRole("button", { name: /Tới slide 2/ })).toHaveAttribute("aria-current", "true");
  await expect(carousel.getByRole("button", { name: /Tạm dừng|Tiếp tục/ })).toBeVisible();
});
