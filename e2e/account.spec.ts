import { expect, test, type Page } from "@playwright/test";

// Tài khoản + lưu lên máy chủ (src/components/game/Account.tsx, src/lib/cloud.ts). e2e chạy với SHL_MEMORY_STORE=1:
// tài khoản và bản lưu nằm trong bộ nhớ của server thử.

async function newGame(page: Page, name: string, first: string) {
  await page.getByRole("button", { name: first }).click();
  await page.getByLabel("Tên người chơi").fill(name);
  await page.getByRole("button", { name: "Vào truyện" }).click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần I · Ngô Quyền" })).toBeVisible();
}

async function openAccount(page: Page) {
  await page.goto("/game");
  await page.getByTestId("open-account").click();
  await expect(page.getByTestId("account-screen")).toBeVisible();
}

async function fill(page: Page, form: string, username: string, password: string, confirm?: string) {
  const f = page.getByTestId(form);
  await f.getByLabel("Tên đăng nhập").fill(username);
  await f.getByLabel("Mật khẩu", { exact: true }).fill(password);
  if (confirm !== undefined) await f.getByLabel("Nhập lại mật khẩu").fill(confirm);
  await f.getByRole("button", { name: confirm !== undefined ? "Tạo tài khoản" : "Đăng nhập" }).click();
}

test("đăng ký gắn bản chơi khách vào tài khoản; máy khác đăng nhập thì chơi tiếp; hai bên khác nhau thì hỏi", async ({ page, context }) => {
  const username = `lan${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`.slice(0, 20);
  await page.goto("/game");
  await expect(page.getByTestId("account-badge")).toContainText("chơi khách");
  await newGame(page, "Lan", "Bắt đầu");

  // Đăng ký: bản đang chơi trên máy được đẩy lên tài khoản mới.
  await openAccount(page);
  await page.getByTestId("tab-register").click();
  await fill(page, "register-form", username, "mk", "mk");
  await expect(page.getByTestId("register-form").getByRole("alert")).toContainText("Mật khẩu từ 8");
  await fill(page, "register-form", username, "mat-khau-1", "mat-khau-1");
  await expect(page.getByTestId("account-badge")).toContainText("Đã lưu lên máy chủ");
  // Đang đăng nhập thì mỗi lần lưu trên máy được đẩy lên.
  await newGame(page, "Lan Hai", "Đổi tên / chơi mới");
  await page.goto("/game");
  await expect(page.getByTestId("account-badge")).toContainText("Đã lưu lên máy chủ");

  // "Máy khác": không cookie, không bản lưu. Đăng nhập thì kéo bản trên tài khoản về.
  await context.clearCookies();
  await page.evaluate(() => window.localStorage.clear());
  await page.goto("/game");
  await expect(page.getByRole("button", { name: "Bắt đầu" })).toBeVisible();
  await page.getByTestId("open-account").click();
  await fill(page, "login-form", username, "sai-mat-khau");
  await expect(page.getByTestId("login-form").getByRole("alert")).toContainText("Sai tên đăng nhập");
  await fill(page, "login-form", username.toUpperCase(), "mat-khau-1");
  await expect(page.getByRole("button", { name: "Tiếp tục (Lan Hai)" })).toBeVisible();

  // Đăng xuất, chơi khách một bản khác, đăng nhập lại: hỏi giữ bản nào.
  await page.getByTestId("open-account").click();
  await page.getByTestId("logout").click();
  await expect(page.getByTestId("tab-login")).toBeVisible();
  await page.goto("/game");
  await newGame(page, "Minh", "Đổi tên / chơi mới");
  await openAccount(page);
  await fill(page, "login-form", username, "mat-khau-1");
  await expect(page.getByTestId("conflict")).toContainText("Trên tài khoản: Lan Hai");
  await page.getByTestId("keep-server").click();
  await expect(page.getByRole("button", { name: "Tiếp tục (Lan Hai)" })).toBeVisible();
});
