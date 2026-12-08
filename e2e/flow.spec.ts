import { expect, test, type Page } from "@playwright/test";

// Luồng bản chơi thử: tiêu đề → đặt tên → độ khó → chọn chương → hội thoại → chuẩn bị → trận (src/components/game/GameFlow.tsx).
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

async function newGame(page: Page, name: string, difficulty = "Bình thường") {
  await page.goto("/game");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await page.getByLabel("Tên người chơi").fill(name);
  await page.getByRole("button", { name: "Vào truyện" }).click();
  await page.getByRole("button", { name: new RegExp(`^${difficulty}`) }).click();
  await expect(page.getByRole("heading", { name: "Phần I · Ngô Quyền" })).toBeVisible();
  await expect(page.getByText(`Độ khó ${difficulty}`)).toBeVisible();
}

async function skipToBattle(page: Page) {
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("prep")).toBeVisible();
  await page.getByRole("button", { name: "Vào trận" }).click();
}

test("đặt tên, xem hội thoại Ch.1, vào trận thấy nhiệm vụ và Ngô Quyền; tên còn sau khi tải lại", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await newGame(page, "  Lục   Văn ");

  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await expect(page.getByTestId("dialogue")).toBeVisible();
  await expect(page.getByTestId("speaker")).toHaveText("Hương binh Đường Lâm");
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(page.getByTestId("speaker")).toHaveText("Ngô Quyền");
  await page.getByRole("button", { name: "Ghi chú lịch sử" }).click();
  await expect(page.getByRole("note")).toContainText("Toàn thư");
  await skipToBattle(page);

  await expect(page.getByTestId("objectives")).toContainText("hào trưởng");
  const tap = await tapper(page);
  await tap(3, 17);
  await expect(page.getByTestId("unit-card")).toContainText("Ngô Quyền");

  await page.getByRole("button", { name: "Rời trận" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Tiếp tục (Lục Văn)" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("chọn quân là ra lệnh tại chỗ được, không cần đi", async ({ page }) => {
  await newGame(page, "Hà");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  const tap = await tapper(page);
  await tap(3, 17);
  await tap(3, 17);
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


test("chiến dịch độc lập: chưa thắng chương nào vẫn nhảy thẳng sang Phần II, chọn độ khó, vào Chương 1 lùa trâu", async ({ page }) => {
  const save = { version: 3, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await expect(page.getByRole("heading", { name: "Phần I · Ngô Quyền" })).toBeVisible();
  await expect(page.getByTestId("legacy")).toContainText("Ấn Biên niên: 0/10");
  await page.getByTestId("part-2").click();
  await page.getByRole("button", { name: /^Khó/ }).click();
  await expect(page.getByRole("heading", { name: "Phần II · Đinh Bộ Lĩnh" })).toBeVisible();
  await expect(page.getByTestId("part-3")).toBeVisible();
  await expect(page.getByTestId("chapter-p2-ch01")).toBeEnabled();
  await expect(page.getByTestId("chapter-p2-ch02")).toBeDisabled();
  await page.getByTestId("chapter-p2-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("trâu về chuồng");
  const tap = await tapper(page);
  await tap(14, 6);
  await expect(page.getByTestId("unit-card")).toContainText("Đinh Bộ Lĩnh");
});

test("Phần 4 Lý Công Uẩn: vào Chương 1, mục tiêu giữ Thái tử Long Việt", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-4").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần IV · Lý Công Uẩn" })).toBeVisible();
  await page.getByTestId("chapter-p4-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Thái tử Long Việt");
});

test("Phần 5 Lý Thường Kiệt: vào Chương 1, mục tiêu bắt sống Chế Củ", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-5").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần V · Lý Thường Kiệt" })).toBeVisible();
  await page.getByTestId("chapter-p5-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Chế Củ");
});

test("Phần 6 Trần Hưng Đạo: vào Chương 1, mục tiêu cầm cự 7 lượt", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-6").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần VI · Trần Hưng Đạo" })).toBeVisible();
  await page.getByTestId("chapter-p6-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Cầm cự hết lượt 7");
});

test("Phần 2 đã thắng 11 chương: mở Chương 12, hai cảnh trước trận chiếu lần lượt", async ({ page }) => {
  const done = { bestTurns: 9, achieved: ["main"] };
  const ids = Array.from({ length: 11 }, (_, i) => `p2-ch${String(i + 1).padStart(2, "0")}`);
  const save = { version: 6, playerName: "Minh", cleared: Object.fromEntries(ids.map((id) => [id, done])), difficulty: { "2": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-2").click();
  await expect(page.getByRole("heading", { name: "Phần II · Đinh Bộ Lĩnh" })).toBeVisible();
  await expect(page.getByTestId("chapter-p2-ch12")).toBeEnabled();
  await page.getByTestId("chapter-p2-ch12").click();
  await expect(page.getByTestId("speaker")).toHaveText("Đinh Bộ Lĩnh");
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("speaker")).toHaveText("Nguyễn Bặc");
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("prep")).toBeVisible();
});

test("Phần 3 Ch.2: Hồng Hiến báo trước hướng gió hai lượt tới", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: { "p3-ch01": { bestTurns: 9, achieved: ["main"] } }, difficulty: { "3": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-3").click();
  await page.getByTestId("chapter-p3-ch02").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Phạm Hạp");
  await expect(page.getByTestId("wind-forecast")).toContainText("Thiên Văn (Hồng Hiến)");
});

test("chương mở lần lượt: chơi mới chỉ mở Chương 1", async ({ page }) => {
  await newGame(page, "An");
  await expect(page.getByTestId("chapter-p1-ch01")).toBeEnabled();
  await expect(page.getByTestId("chapter-p1-ch03")).toBeDisabled();
  await expect(page.getByTestId("chapter-p1-ch11")).toBeDisabled();
  await expect(page.getByTestId("chapter-p1-ch12")).toHaveCount(0);
});

test("Ch.4 Trấn Giữ Ái Châu: nhiệm vụ Đối thoại, Dương Như Ngọc và ba làng phải giữ", async ({ page }) => {
  await seedCleared(page, "Minh", 4);
  await page.getByTestId("chapter-p1-ch05").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Đối thoại");
  const tap = await tapper(page);
  await tap(4, 16);
  await expect(page.getByTestId("unit-card")).toContainText("Dương Như Ngọc");
  await page.keyboard.press("Escape");
  await tap(4, 2);
  await expect(page.getByTestId("unit-card")).toContainText("Tù trưởng");
});

test("Ch.8 Bạch Đằng: hiện con nước và đếm lượt tới khi nước rút", async ({ page }) => {
  await seedCleared(page, "An", 8, "hard");
  await page.getByRole("button", { name: /Chương 9:/ }).click();
  await skipToBattle(page);
  await expect(page.getByTestId("tide")).toContainText("Nước lên");
  await expect(page.getByTestId("tide")).toContainText("sau 4 lượt");
  await expect(page.getByTestId("objectives")).toContainText("mắc cọc");
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: /Tốc độ địch/ }).click();
  await page.getByRole("button", { name: "Kết thúc lượt" }).click();
  await page.getByRole("button", { name: /Vẫn kết thúc/ }).click();
  await expect(page.getByTestId("turn")).toHaveText(/Lượt 2 · Phe ta/, { timeout: 30_000 });
  await expect(page.getByTestId("tide")).toContainText("sau 3 lượt");
});

test("bản lưu có điểm Support: xem hội thoại C ở chuẩn bị trận, lên bậc; Thư viện mở trang Ch.1", async ({ page }) => {
  const save = {
    version: 6,
    playerName: "Minh",
    cleared: { "p1-ch01": { bestTurns: 9, achieved: ["main"] }, "p1-ch02": { bestTurns: 9, achieved: ["main"] } },
    difficulty: { "1": "easy" },
    campaigns: { "1": { roster: { "ngo-quyen": { level: 3, exp: 40, stats: { hp: 30, atk: 10, def: 7, res: 3, dex: 9, spd: 9, lck: 7, mov: 5 } } }, supports: { "dinh-cong-tru--ngo-quyen": { points: 11, rank: null } } } },
  };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await expect(page.getByText("Độ khó Dễ")).toBeVisible();

  await page.getByRole("button", { name: "Thư viện Sơn Hà Lục" }).click();
  await expect(page.getByTestId("library")).toContainText("Ngô Quyền người Đường Lâm");
  await expect(page.getByTestId("library")).not.toContainText("Bạch Đằng năm 938");
  await page.getByRole("button", { name: "Về danh sách chương" }).click();

  await page.getByRole("button", { name: /Chương 3:/ }).click();
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("prep")).toContainText("Cấp 3");
  const pair = page.getByTestId("support-dinh-cong-tru--ngo-quyen");
  await expect(pair).toContainText("Đinh Công Trứ");
  await pair.getByRole("button", { name: "Xem hội thoại C" }).click();
  await expect(page.getByTestId("dialogue")).toContainText("Người Đường Lâm?");
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("support-dinh-cong-tru--ngo-quyen")).toContainText("Bậc C");
  await expect(page.getByTestId("support-dinh-cong-tru--ngo-quyen").getByRole("button")).toHaveCount(0);
});

test("chuột: đi tới ô mới thì menu hành động hiện ngay, quay lại được khi chưa hành động", async ({ page }) => {
  await newGame(page, "An");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  const tap = await tapper(page);
  await tap(3, 17);
  await expect(page.getByTestId("unit-card")).toContainText("Ngô Quyền");
  await tap(2, 16);
  const menu = page.getByTestId("action-menu");
  await expect(menu.getByRole("button", { name: "Chờ" })).toBeVisible();
  await expect(menu.getByRole("button", { name: "Thông tin" })).toBeVisible();
  await menu.getByRole("button", { name: /Quay lại/ }).click();
  await expect(menu).toHaveCount(0);
  await tap(2, 16);
  await menu.getByRole("button", { name: "Chờ" }).click();
  await expect(menu).toHaveCount(0);
});

test("bàn phím: mũi tên dời con trỏ, Enter chọn quân và mở menu, Esc lùi, Enter ở ô trống mở menu kết thúc lượt", async ({ page }) => {
  await newGame(page, "Bình");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  await expect(page.getByTestId("battle-stage")).toHaveAttribute("data-size", /\d+/);
  // Con trỏ mở trận nằm ở Ngô Quyền.
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("unit-card")).toContainText("Ngô Quyền");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  const menu = page.getByTestId("action-menu");
  await expect(menu.getByRole("button", { name: "Chờ" })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(menu.getByRole("button", { name: /Kết thúc lượt/ })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("turn")).toHaveText(/Phe địch|Lượt 2/, { timeout: 15000 });
});

test("bàn phím không cần chuột: chọn chương bằng mũi tên + Enter, N chọn quân kế tiếp, E mở menu kết thúc lượt", async ({ page }) => {
  await newGame(page, "Cúc");
  // Màn chọn chương: tiêu điểm tự đặt vào nút đầu, Enter bấm.
  await expect(page.locator(":focus")).toHaveCount(1);
  await page.getByRole("button", { name: /Chương 1:/ }).focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("prep")).toBeVisible();
  await page.getByTestId("prep").getByRole("button", { name: /Vào trận/ }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("battle-stage")).toHaveAttribute("data-size", /\d+/);
  await page.keyboard.press("n");
  await expect(page.getByTestId("unit-card")).toContainText("(ta)");
  await page.keyboard.press("Escape");
  await page.keyboard.press("e");
  const menu = page.getByTestId("action-menu");
  await expect(menu.getByRole("button", { name: /Kết thúc lượt/ })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /Vùng nguy hiểm: bật/ })).toBeVisible();
});

test("ghé lò rèn có đồ đặt sẵn: nhận vũ khí vào túi, không hết lượt, ô đã ghé không ghé lại", async ({ page }) => {
  await newGame(page, "Đào");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  const tap = await tapper(page);
  await tap(3, 17);
  await tap(3, 19);
  const menu = page.getByTestId("action-menu");
  await menu.getByTestId("menu-visit").click();
  await expect(page.getByTestId("log")).toContainText("Giáo sắt (vào túi)");
  await expect(menu.getByTestId("menu-visit")).toHaveCount(0);
  await expect(menu.getByTestId("menu-undo")).toHaveCount(0);
  await expect(menu.getByTestId("menu-equip")).toBeVisible();
  await menu.getByTestId("menu-wait").click();
  await expect(menu).toHaveCount(0);
});

test("Ch.7: bộ binh lên thuyền đứng kề rồi thuyền thả người lên bờ", async ({ page }) => {
  await seedCleared(page, "Lâm", 7);
  await page.getByTestId("chapter-p1-ch08").click();
  await skipToBattle(page);
  const tap = await tapper(page);
  const menu = page.getByTestId("action-menu");
  // Thuyền tiến sát bờ bắc.
  await tap(1, 5);
  await tap(1, 4);
  await menu.getByTestId("menu-wait").click();
  // Ngô Quyền xuống bãi bồi cạnh thuyền rồi lên thuyền.
  await tap(2, 1);
  await tap(1, 3);
  await menu.getByRole("button", { name: /Lên thuyền/ }).click();
  await expect(page.getByTestId("log")).toContainText("Ngô Quyền lên thuyền");
  await tap(1, 4);
  await expect(page.getByTestId("cargo")).toContainText("Ngô Quyền");
});

test("chuẩn bị trận: sửa vũ khí, đổi vũ khí từ kho, thăng cấp Dương Tam Kha", async ({ page }) => {
  const stats = { hp: 24, atk: 7, def: 5, res: 9, dex: 10, spd: 9, lck: 10, mov: 5 };
  const save = {
    version: 6,
    playerName: "Minh",
    cleared: { "p1-ch01": { bestTurns: 9, achieved: ["main"] }, "p1-ch02": { bestTurns: 9, achieved: ["main"] } },
    difficulty: { "1": "normal" },
    campaigns: { "1": {
      roster: {
        "duong-tam-kha": { unitId: "duong-tam-kha", level: 10, exp: 0, stats, weapon: { weaponId: "dao-phu", durability: 30 } },
        "ngo-quyen": { unitId: "ngo-quyen", level: 2, exp: 0, stats, weapon: { weaponId: "kiem-sat", durability: 5 } },
      },
      supports: {},
      inventory: { convoy: [{ weaponId: "giao-sat", durability: 20 }], materials: 2, items: { "binh-phu": 1 } },
    } },
  };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByRole("button", { name: /Chương 3:/ }).click();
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
  await expect(page.getByTestId("inventory")).toContainText("Giáo kỵ");

  const tk = page.getByTestId("unit-duong-tam-kha");
  await tk.getByRole("button", { name: /Thăng cấp: Mãnh tướng sơn lâm/ }).click();
  await expect(tk).toContainText("Mãnh tướng sơn lâm");
});

test("Phần 7 Trần Khát Chân: vào Chương 1, mục tiêu cầm cự 7 lượt", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-7").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần VII · Trần Khát Chân" })).toBeVisible();
  await page.getByTestId("chapter-p7-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Cầm cự hết lượt 7");
});

test("Phần 8 Lê Lợi & Nguyễn Trãi: vào Chương 1, mục tiêu hạ Mã Kỳ", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-8").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần VIII · Lê Lợi & Nguyễn Trãi" })).toBeVisible();
  await page.getByTestId("chapter-p8-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Mã Kỳ");
});

test("Phần 9 Đào Duy Từ: vào Chương 1, mục tiêu đưa Đào Duy Từ qua sông", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-9").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần IX · Đào Duy Từ" })).toBeVisible();
  await page.getByTestId("chapter-p9-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Đưa Đào Duy Từ qua sông");
});

test("Phần 10 Quang Trung: vào Chương 1, mục tiêu chiếm đồn phủ", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: {}, difficulty: { "1": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-10").click();
  await page.getByRole("button", { name: /^Bình thường/ }).click();
  await expect(page.getByRole("heading", { name: "Phần X · Quang Trung" })).toBeVisible();
  await page.getByTestId("chapter-p10-ch01").click();
  await skipToBattle(page);
  await expect(page.getByTestId("objectives")).toContainText("Chiếm đồn phủ");
});

test("NPC tự hành: kết thúc lượt thì voi đồng minh tự đi rồi mới sang lượt địch (Phần 10 Ch.12)", async ({ page }) => {
  const cleared = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [`p10-ch${String(i + 1).padStart(2, "0")}`, { bestTurns: 5, achieved: ["main"] }]));
  const save = { version: 6, playerName: "Minh", cleared, difficulty: { "10": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-10").click();
  await page.getByTestId("chapter-p10-ch12").click();
  await skipToBattle(page);
  await page.getByRole("dialog", { name: "Hội thoại giữa trận" }).getByRole("button", { name: "Bỏ qua" }).click();
  const end = page.getByRole("button", { name: /Kết thúc lượt|Vẫn kết thúc/ });
  await end.click();
  await page.getByRole("button", { name: /Vẫn kết thúc/ }).click();
  await expect(page.getByTestId("log")).toContainText("Lượt 1 · Phe địch", { timeout: 15000 });
});

test("cửa hàng: mua thuốc trị thương rồi cho vào túi Ngô Quyền", async ({ page }) => {
  const save = { version: 6, playerName: "Minh", cleared: { "p1-ch01": { bestTurns: 9, achieved: ["main"] } }, difficulty: { "1": "normal" }, campaigns: { "1": { roster: {}, supports: {}, inventory: { convoy: [], materials: 0, money: 500 } } } };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByRole("button", { name: /Chương 2:/ }).click();
  await page.getByRole("button", { name: "Bỏ qua" }).click();
  await expect(page.getByTestId("inventory")).toContainText("Tiền: 500 quan");
  await page.getByRole("button", { name: "Mua Thuốc trị thương" }).click();
  await expect(page.getByTestId("inventory")).toContainText("Tiền: 200 quan");
  await expect(page.getByRole("button", { name: "Mua Thuốc trị thương" })).toBeDisabled();
  const nq = page.getByTestId("unit-ngo-quyen");
  await nq.getByRole("combobox", { name: /Cho vào túi/ }).selectOption({ label: "Thuốc trị thương (3/3)" });
  await expect(nq).toContainText("Túi (2/5)");
  await expect(nq).toContainText("Thuốc trị thương (3/3)");
});

test("Diễn võ trường: mở sau Chương 1, vào trận thao luyện mức Vừa", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const save = { version: 6, playerName: "Minh", cleared: { "p1-ch01": { bestTurns: 6, achieved: ["main"] } }, difficulty: { "1": "normal", "2": "normal" }, campaigns: {} };
  await page.addInitScript((s) => window.localStorage.setItem("sonhaluc.save", s), JSON.stringify(save));
  await page.goto("/game");
  await page.getByRole("button", { name: "Tiếp tục (Minh)" }).click();
  await page.getByTestId("part-2").click();
  await expect(page.getByTestId("training")).toContainText("Thắng Chương 1 để mở");
  await page.getByTestId("part-1").click();
  await page.getByTestId("training-normal").click();
  await expect(page.getByTestId("prep")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Diễn võ trường · Vừa" })).toBeVisible();
  await page.getByRole("button", { name: "Vào trận" }).click();
  await expect(page.getByTestId("objectives")).toContainText("Hạ hết quân diễn võ");
  expect(errors).toEqual([]);
});

test("trận đang dở: rời trận, tải lại trang, đánh tiếp đúng chỗ đã đi; vào chương khác thì bỏ", async ({ page }) => {
  await newGame(page, "Dở");
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await skipToBattle(page);
  const tap = await tapper(page);
  await tap(3, 17);
  await tap(2, 16);
  await page.getByTestId("action-menu").getByRole("button", { name: "Chờ" }).click();
  await page.getByRole("button", { name: "Rời trận" }).first().click();
  await page.reload();
  await page.getByRole("button", { name: /^Tiếp tục/ }).click();
  const box = page.getByTestId("suspended");
  await expect(box).toContainText("Chương 1");
  await expect(box).toContainText("lượt 1");
  await box.getByRole("button", { name: "Đánh tiếp" }).click();
  const tap2 = await tapper(page);
  await tap2(2, 16);
  await expect(page.getByTestId("unit-card")).toContainText("Ngô Quyền");
  await page.getByRole("button", { name: "Rời trận" }).first().click();
  await page.getByRole("button", { name: /Chương 1:/ }).click();
  await expect(page.getByRole("button", { name: "Bỏ qua" })).toBeVisible();
  await page.goto("/game");
  await page.getByRole("button", { name: /^Tiếp tục/ }).click();
  await expect(page.getByTestId("suspended")).toHaveCount(0);
});
