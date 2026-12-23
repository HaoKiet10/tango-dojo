import { expect, test, type Page } from "@playwright/test";
import {
  answerAny,
  expectNoHorizontalOverflow,
  expectReachable,
  expectTapTargets,
  gotoPractice,
} from "./helpers";

const MODES = {
  kanji: ["mixed", "choice", "match", "type", "spell", "cards"],
  vocab: [
    "mixed",
    "choice",
    "match",
    "type",
    "spell",
    "fill",
    "cards",
    "hyouki",
    "iikae",
    "youhou",
  ],
  grammar: ["mixed", "choice", "grammar", "order", "star", "bunshou"],
  reading: ["mixed", "dokkai"],
} as const;
const TARGETS =
  '[data-testid="choice-option"],[data-testid="tile"],[data-testid="match-left"],[data-testid="match-right"],[data-testid="check-button"],[data-testid="next-button"],[data-testid="rate-good"],[data-testid="rate-again"],[data-testid="idk-button"]';

for (const deck of ["kanji", "vocab", "grammar", "reading"] as const) {
  for (const mode of MODES[deck]) {
    test(`${deck} · ${mode}: fits the screen, answers, waits for Next`, async ({ page }, info) => {
      const errors = await gotoPractice(page, { deck, mode, level: "both" });
      const isPhone = info.project.name.startsWith("phone");

      await expectNoHorizontalOverflow(page);
      if (isPhone) {
        const top = await page
          .getByTestId("question")
          .evaluate((e) => e.getBoundingClientRect().top);
        expect(top, "question starts in the top half").toBeLessThan(
          page.viewportSize()!.height / 2,
        );
      }
      await expectTapTargets(page, TARGETS);

      const kind = await answerAny(page);
      await expectNoHorizontalOverflow(page);
      if (kind === "cards") {
        await expect(page.getByTestId("flip-card")).toBeVisible(); // rated card moves straight on
      } else {
        await page.waitForTimeout(700); // let the panel scroll into view
        await expectReachable(page, "next-button");
        if (isPhone) {
          const gap = await page.getByTestId("next-button").evaluate((btn) => {
            const bar = btn.parentElement!.getBoundingClientRect();
            const body = document.querySelector("[aria-live] .text-ink")!.getBoundingClientRect(); // Tiếp is in its own row now
            return Math.round(bar.top - body.bottom);
          });
          expect(gap, "explanation ends above the Tiếp row").toBeGreaterThanOrEqual(0);
        }
        await expectTapTargets(page, TARGETS);
        await page.waitForTimeout(1200);
        await expect(page.getByTestId("next-button"), "no auto-advance").toBeVisible();
        await page.getByTestId("next-button").click();
        await expect(page.getByTestId("next-button")).toHaveCount(0);
      }
      expect(errors).toEqual([]);
    });
  }
}

// N5: Từ vựng's own words (Điền chỗ trống) and its JLPT types, and Đọc hiểu, which is JLPT items alone.
for (const [deck, mode] of [
  ["vocab", "fill"],
  ["vocab", "hyouki"],
  ["vocab", "iikae"],
  ["reading", "dokkai"],
] as const) {
  test(`N5 ${deck} · ${mode}: a four-option question that fits the screen and waits for Next`, async ({
    page,
  }) => {
    const errors = await gotoPractice(page, { deck, mode, level: "5" });
    await expectNoHorizontalOverflow(page);
    await expect(page.getByTestId("choice-option")).toHaveCount(4);
    await expectTapTargets(page, TARGETS);
    await answerAny(page);
    await page.waitForTimeout(700);
    await expectReachable(page, "next-button");
    await expectNoHorizontalOverflow(page);
    await page.waitForTimeout(1200);
    await expect(page.getByTestId("next-button"), "no auto-advance").toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("match drag works with the mouse", async ({ page }, info) => {
  test.skip(info.project.name.startsWith("phone"), "mouse drag is a desktop interaction");
  await gotoPractice(page, { deck: "kanji", mode: "match", level: "4" });
  const left = page.getByTestId("match-left").first();
  const id = await left.getAttribute("data-item");
  const right = page.locator(`[data-testid="match-right"][data-item="${id}"]`);
  const a = (await left.boundingBox())!;
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(a.x + a.width / 2 + 20, a.y + a.height / 2, { steps: 4 });
  // A target near the bottom edge makes dnd-kit auto-scroll mid-drag, so keep re-aiming
  // at where it is now until it stops moving — like a person following it with the mouse.
  let lastY = Number.NaN;
  for (let i = 0; i < 20; i++) {
    const b = (await right.boundingBox())!;
    if (Math.abs(b.y - lastY) < 1) break;
    lastY = b.y;
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 });
    await page.waitForTimeout(150);
  }
  await page.mouse.up();
  await expect(left).toHaveAttribute("data-state", "done");
  await expect(right).toHaveAttribute("data-state", "done");
});

test("settings sheet opens on phones, inline controls on larger screens", async ({
  page,
}, info) => {
  await gotoPractice(page, {});
  if (info.project.name.startsWith("phone")) {
    await page.getByTestId("settings-summary").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("dialog").getByRole("button", { name: "N3" }).click();
    await expect(page.getByTestId("settings-summary")).toContainText("N3");
    await page.getByRole("button", { name: "Xong" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  } else {
    await expect(page.getByTestId("settings-summary")).toBeHidden();
    await expect(page.getByRole("group", { name: "Dạng bài" }).first()).toBeVisible();
  }
  await expectNoHorizontalOverflow(page);
});

for (const route of ["grammar", "progress", "kana", "learn", "settings"]) {
  test(`${route} page fits the screen`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`./#/${route}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    if (route === "kana") {
      if (page.viewportSize()!.width < 640) {
        // phone: Kana's choices are in the Học sheet
        await page.getByTestId("learn-summary").click();
        const sheet = page.getByRole("dialog", { name: "Học" });
        await sheet.getByRole("button", { name: "Bảng chữ 五十音表" }).click();
        await sheet.getByRole("button", { name: "Xong" }).click();
      } else {
        await page.getByRole("button", { name: "Bảng chữ 五十音表" }).click();
      }
      await expect(page.getByTestId("kana-cell")).toHaveCount(104);
      await expectNoHorizontalOverflow(page);
    }
    if (route === "grammar") {
      await page.getByRole("searchbox", { name: "Tìm mẫu ngữ pháp" }).fill("vua");
      await page.getByTestId("grammar-row").first().getByRole("button").click();
      await expect(page.getByTestId("grammar-row").first().getByRole("button")).toHaveAttribute(
        "aria-expanded",
        "true",
      );
      await page.getByRole("searchbox", { name: "Tìm mẫu ngữ pháp" }).fill("");
      if (page.viewportSize()!.width < 640) {
        // phone: the level is in the Học sheet
        await expect(page.getByRole("group", { name: "Cấp độ" })).toBeHidden();
        await page.getByTestId("learn-summary").click();
        const sheet = page.getByRole("dialog", { name: "Học" });
        await expectTapTargets(page, '[role="dialog"] [role="group"][aria-label="Cấp độ"] button');
        await sheet.getByRole("button", { name: "N3" }).click();
        await sheet.getByRole("button", { name: "Xong" }).click();
        await expect(page.getByTestId("learn-summary")).toHaveText(/^Ngữ pháp 文法 · N3/);
      } else {
        await expectTapTargets(page, '[role="group"][aria-label="Cấp độ"] button');
        await page
          .getByRole("group", { name: "Cấp độ" })
          .getByRole("button", { name: "N3" })
          .click();
      }
      await expect(page.getByTestId("grammar-row").first()).toContainText("N3");
      await expectNoHorizontalOverflow(page);
    }
    expect(errors).toEqual([]);
  });
}

/** The explanation getting taller after the scroll, as when its Japanese font arrives late. */
const growAnswer = (page: Page) =>
  page.getByTestId("verdict").evaluate((el) => {
    el.style.paddingBottom = "300px";
  });

test("the Next button stays on screen when the explanation grows late, unless the learner has scrolled", async ({
  page,
}) => {
  await gotoPractice(page, { deck: "vocab", mode: "type", level: "both" });
  await page.getByTestId("idk-button").click();
  await expectReachable(page, "next-button");
  await growAnswer(page);
  await page.waitForTimeout(400); // let the growth settle; Next also ignores taps in the first 300 ms
  await expectReachable(page, "next-button");

  await page.getByTestId("next-button").click();
  await page.getByTestId("idk-button").click();
  await expectReachable(page, "next-button");
  await page.mouse.move(200, 300);
  await page.mouse.wheel(0, -2000);
  const top = () =>
    page.evaluate(() => Math.round(document.querySelector("h1")!.getBoundingClientRect().top));
  await page.waitForTimeout(500);
  const before = await top();
  await growAnswer(page);
  await page.waitForTimeout(600);
  expect(await top()).toBe(before);
});

for (const [deck, mode] of [
  ["vocab", "type"],
  ["grammar", "order"],
] as const) {
  test(`Không biết on ${deck} · ${mode} shows the answer and waits for Next`, async ({ page }) => {
    const errors = await gotoPractice(page, { deck, mode, level: "both" });
    await page.getByTestId("idk-button").click();
    await expect(page.getByTestId("verdict")).toContainText("Chưa đúng");
    await expect(page.getByTestId("idk-button")).toHaveCount(0);
    await expectNoHorizontalOverflow(page);
    await page.waitForTimeout(700);
    await expectReachable(page, "next-button");
    expect(errors).toEqual([]);
  });
}

test("reaching the daily goal shows the stamp, fits the screen and waits for Next", async ({
  page,
}) => {
  const errors = await gotoPractice(page, { deck: "vocab", mode: "choice", goal: 10 });
  await expectNoHorizontalOverflow(page);
  const barWidth = await page
    .getByRole("progressbar", { name: "Mục tiêu hôm nay" })
    .evaluate((e) => e.getBoundingClientRect().width);
  expect(barWidth, "goal progress bar is wide enough to read").toBeGreaterThanOrEqual(64);
  for (let i = 0; i < 9; i++) {
    await page.getByTestId("idk-button").click();
    await page.waitForTimeout(350);
    await page.getByTestId("next-button").click();
  }
  await page.getByTestId("idk-button").click();
  await expect(page.getByTestId("goal-reached")).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.waitForTimeout(1200);
  await expectReachable(page, "next-button");
  await expect(page.getByTestId("goal-bar")).toContainText("Đạt mục tiêu");
  expect(errors).toEqual([]);
});

test("the stamp card on Tiến độ fits the screen", async ({ page }) => {
  await page.addInitScript(() => {
    const day = (n: number) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    };
    localStorage.setItem(
      "tango-dojo:days",
      JSON.stringify(
        [0, 1, 2, 5].map((n) => ({ day: day(n), answers: 20, kanji: [], stamp: "会" })),
      ),
    );
  });
  await page.goto("./#/progress");
  await expect(page.getByTestId("stamp-card")).toBeVisible();
  await expect(page.getByTestId("goal-summary")).toContainText("9級");
  await expectNoHorizontalOverflow(page);
});

test("the JLPT bars and a missed JLPT item fit the screen on Tiến độ", async ({ page }) => {
  await page.addInitScript(() => {
    const rec = (right: number, wrong: number) => ({ right, wrong, lastSeen: 1 });
    localStorage.setItem(
      "tango-dojo:v1",
      JSON.stringify({
        version: 1,
        items: {
          "st:st-n4-01": rec(0, 2),
          "dk:dk-n4-02": rec(1, 1),
          "bs:bs-n4-01": rec(3, 0),
          "hy:hy-n3-01": rec(0, 1),
        },
        bestStreak: 0,
      }),
    );
  });
  await page.goto("./#/progress");
  await expect(page.getByTestId("jlpt-bar")).toHaveCount(6);
  await expect(page.getByTestId("weak-item").filter({ hasText: "文の組み立て" })).toBeVisible();
  await expect(page.getByTestId("weak-item").filter({ hasText: "読解" })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("Cài đặt: goal controls, sound and reset are full-size tap targets", async ({ page }) => {
  await page.goto("./#/settings");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cài đặt 設定");
  await expect(page.locator('[role="group"][aria-label="Mục tiêu mỗi ngày"] button')).toHaveCount(
    3,
  );
  await expectTapTargets(page, "main button, main input");
  await page.getByRole("button", { name: "Tăng" }).click();
  await expect(page.getByRole("spinbutton", { name: "Số câu mỗi ngày" })).toHaveValue("25");
  await expectNoHorizontalOverflow(page);
});

test("every tab label fits inside its tab", async ({ page }, info) => {
  test.skip(!info.project.name.startsWith("phone"), "the tab bar is phone-only");
  await page.goto("./#/practice");
  const clipped = await page
    .locator('nav[aria-label="Thanh tab"] a')
    .evaluateAll((links) =>
      links.filter((a) => a.scrollWidth > a.clientWidth).map((a) => a.textContent),
    );
  expect(clipped).toEqual([]);
  await expect(page.locator('nav[aria-label="Thanh tab"] a')).toHaveCount(5);
});

test("an old #/kana link opens the Kana part of Học", async ({ page }) => {
  await page.goto("./#/kana");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Học 学習");
  const phone = page.viewportSize()!.width < 640;
  if (phone) await expect(page.getByTestId("learn-summary")).toHaveText(/^Kana · /);
  else
    await expect(
      page.getByRole("group", { name: "Phần" }).getByRole("button", { name: "Kana かな" }),
    ).toHaveAttribute("aria-pressed", "true");
});

test("Học picks its part like Luyện tập: a sheet on a phone, chips inline from 640px", async ({
  page,
}) => {
  await page.goto("./#/learn/grammar");
  if (page.viewportSize()!.width < 640) {
    await expect(page.getByRole("group", { name: "Phần" })).toBeHidden();
    await page.getByTestId("learn-summary").click();
    const sheet = page.getByRole("dialog", { name: "Học" });
    await sheet.getByRole("button", { name: "Kana かな" }).click();
    await sheet.getByRole("button", { name: "Katakana" }).click(); // Kana's own choices are in the same sheet
    await expectNoHorizontalOverflow(page);
    await sheet.getByRole("button", { name: "Xong" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByTestId("learn-summary")).toHaveText(/^Kana · Katakana · /);
    await expect(page.getByRole("group", { name: "Cách trả lời" })).toBeHidden(); // no rows of choices above the quiz
    const top = await page
      .getByTestId("kana-prompt")
      .evaluate((e) => e.getBoundingClientRect().top);
    expect(top, "the kana starts in the top half of the screen").toBeLessThan(
      page.viewportSize()!.height / 2,
    );
  } else {
    await expect(page.getByTestId("learn-summary")).toBeHidden();
    await page
      .getByRole("group", { name: "Phần" })
      .getByRole("button", { name: "Kana かな" })
      .click();
  }
  await expect(page).toHaveURL(/#\/learn\/kana$/);
  await expectNoHorizontalOverflow(page);
});

test("a long reading passage scrolls inside its card and leaves the options reachable", async ({
  page,
}) => {
  const errors = await gotoPractice(page, { deck: "reading", mode: "dokkai", level: "3" });
  const passage = page.getByTestId("passage");
  await expect(passage).toBeVisible();
  await expectNoHorizontalOverflow(page);
  const box = (await passage.boundingBox())!;
  expect(box.height, "passage card is capped, not the whole screen").toBeLessThanOrEqual(
    page.viewportSize()!.height * 0.45,
  );
  await page.getByTestId("choice-option").first().scrollIntoViewIfNeeded();
  await expect(page.getByTestId("choice-option").first()).toBeInViewport();
  expect(errors).toEqual([]);
});
