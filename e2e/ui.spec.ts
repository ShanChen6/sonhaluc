import { expect, test } from "@playwright/test";

test("trang mẫu bộ giao diện: đổi nền, tab bằng phím, hộp thoại đóng bằng Esc", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/giao-dien");
  await expect(page.getByRole("heading", { level: 1, name: "Bộ giao diện Sơn Hà Lục" })).toBeVisible();

  await page.getByTestId("toggle-scene").click();
  // Thư cuộn mẫu luôn có một tờ giấy (.scene-giay) bên trong; đổi nền thì khung màn cũng thành giấy.
  await expect(page.locator("body > .scene-giay")).toHaveCount(1);

  const tabs = page.getByRole("tablist", { name: "Ví dụ tab" });
  await tabs.getByRole("tab", { name: "Đăng nhập" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.getByRole("tab", { name: "Tạo tài khoản" })).toHaveAttribute("aria-selected", "true");
  await expect(tabs.getByRole("tab", { name: "Tạo tài khoản" })).toBeFocused();

  await page.getByTestId("open-dialog").click();
  const dialog = page.getByRole("dialog", { name: "Giữ bản lưu nào?" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
