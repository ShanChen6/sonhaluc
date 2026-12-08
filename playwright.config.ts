// Smoke test trình duyệt (quy trình test, docs/implementation/test-process.md mục 4).
//   pnpm e2e                                                    build rồi chạy toàn bộ
//   E2E_BASE_URL=http://localhost:3000 pnpm exec playwright test chạy vào server đang mở sẵn
import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const external = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: external ?? `http://localhost:${PORT}`,
    trace: "off",
    screenshot: "only-on-failure",
    locale: "vi-VN",
    timezoneId: "Asia/Ho_Chi_Minh",
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: external
    ? undefined
    : {
        command: `pnpm exec next build && pnpm exec next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        timeout: 300_000,
        reuseExistingServer: !process.env.CI,
        // Tài khoản và bản lưu trong bộ nhớ của server thử (không cần database).
        env: { NEXT_TELEMETRY_DISABLED: "1", SHL_MEMORY_STORE: "1" },
        stdout: "ignore",
        stderr: "pipe",
      },
});
