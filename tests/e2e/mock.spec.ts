import { expect, test, type Page } from "@playwright/test";
import { expectNoHorizontalOverflow, expectTapTargets } from "./helpers";

const BUTTONS =
  '[data-testid="mock-list"] button, [data-testid="mock-intro"] button, [data-testid="mock-option"], [data-testid="mock-grid"] button, main button';

async function openMock(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto("./#/mock");
  await expect(page.getByTestId("mock-list")).toBeVisible();
  return errors;
}

/** The element's centre is on screen and not covered by anything else (e.g. the tab bar). */
async function onScreen(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return r.top >= 0 && r.bottom <= innerHeight && !!hit && (hit === el || el.contains(hit));
    });
}

test("the Thi thử list fits the screen", async ({ page }) => {
  const errors = await openMock(page);
  await expect(page.getByTestId("mock-list")).toContainText("N4 · Đề 1");
  await expectNoHorizontalOverflow(page);
  await expectTapTargets(page, '[data-testid="mock-list"] button');
  expect(errors).toEqual([]);
});

test("taking the N4 paper: timer stays in view, answers survive a reload, passages fit, results and review", async ({
  page,
}) => {
  const errors = await openMock(page);
  const card = (title: string) =>
    page.getByTestId("mock-list").locator("div", { hasText: title }).last();
  await card("N4 · Đề 1").getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByTestId("mock-intro")).toContainText("28 câu · 25 phút");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByTestId("mock-timer")).toContainText("Còn 2");
  await expectNoHorizontalOverflow(page);
  await expectTapTargets(page, BUTTONS);

  await page.mouse.move(page.viewportSize()!.width / 2, page.viewportSize()!.height / 2); // over the content, so the wheel scrolls it
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(200);
  expect(await onScreen(page, '[data-testid="mock-timer"]'), "timer visible after scrolling").toBe(
    true,
  );

  await page.getByTestId("mock-option").nth(1).click();
  await page.reload();
  await expect(card("N4 · Đề 1")).toContainText(/Đang làm · Phần 1\/2 · còn 2[45] phút/);
  await expectNoHorizontalOverflow(page);
  await page.getByTestId("mock-list").getByRole("button", { name: "Làm tiếp" }).click();
  await expect(page.getByTestId("mock-option").nth(1)).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByTestId("mock-intro")).toContainText("29 câu · 55 phút");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await page.getByRole("button", { name: "Danh sách câu" }).click();
  await page.getByRole("button", { name: /^Câu 18:/ }).click(); // the first 文章の文法 question
  await expect(page.getByTestId("mock-passage")).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.getByTestId("mock-option").first().scrollIntoViewIfNeeded();
  expect(
    await onScreen(page, '[data-testid="mock-option"]'),
    "an option reachable under a passage",
  ).toBe(true);

  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByTestId("mock-results")).toContainText("ước tính");
  await expectNoHorizontalOverflow(page);
  await page.getByRole("button", { name: "Xem lại bài" }).click();
  await expect(page.getByTestId("review-item")).toHaveCount(57);
  await expectNoHorizontalOverflow(page);
  await page.getByRole("button", { name: "Câu sai" }).click();
  await expect(page.getByTestId("review-item")).not.toHaveCount(57); // only the wrong and unanswered ones
  await page.getByRole("button", { name: "Về danh sách" }).click();

  await expect(card("N4 · Đề 1")).toContainText(/Đã làm 1 lần · cao nhất \d+\/120/);
  await card("N4 · Đề 1").getByRole("button", { name: "Kết quả" }).click();
  await expect(page.getByTestId("history-item")).toHaveCount(1);
  await expect(page.getByTestId("history-item")).toContainText("chưa đạt");
  await expectNoHorizontalOverflow(page);
  await expectTapTargets(page, '[data-testid="mock-history"] button');
  await page.getByTestId("history-item").click();
  await expect(page.getByTestId("mock-results")).toContainText("ước tính");
  expect(errors).toEqual([]);
});

test("the N3 paper starts with its own layout and fits the screen", async ({ page }) => {
  const errors = await openMock(page);
  const card = page.getByTestId("mock-list").locator("div", { hasText: "N3 · Đề 1" }).last();
  await expect(card).toContainText("74 câu · 100 phút");
  await card.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByTestId("mock-intro")).toContainText("35 câu · 30 phút");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByTestId("mock-timer")).toContainText(/Còn (30:00|29:[0-5][0-9])/); // a second may tick on a slow machine
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test("the N5 paper is listed first and starts with its own layout", async ({ page }) => {
  const errors = await openMock(page);
  const first = page.getByTestId("mock-list").locator("b").first();
  await expect(first).toHaveText("N5 · Đề 1 · 模擬試験");
  const card = page.getByTestId("mock-list").locator("div", { hasText: "N5 · Đề 1" }).last();
  await expect(card).toContainText("43 câu · 60 phút");
  await card.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByTestId("mock-intro")).toContainText("21 câu · 20 phút");
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  await expect(page.getByTestId("mock-timer")).toContainText(/Còn (20:00|19:[0-5][0-9])/);
  await expectNoHorizontalOverflow(page);
  await expectTapTargets(page, BUTTONS);
  expect(errors).toEqual([]);
});

test("the papers are listed in order: N5 Đề 1, N5 Đề 2, then N4 Đề 1–3 and N3 Đề 1–3", async ({
  page,
}) => {
  const errors = await openMock(page);
  const titles = await page.getByTestId("mock-list").locator("b").allTextContents();
  expect(titles.slice(0, 3)).toEqual([
    "N5 · Đề 1 · 模擬試験",
    "N5 · Đề 2 · 模擬試験",
    "N4 · Đề 1 · 模擬試験",
  ]);
  expect(titles.indexOf("N4 · Đề 3 · 模擬試験")).toBe(titles.indexOf("N4 · Đề 2 · 模擬試験") + 1);
  expect(titles.slice(-3)).toEqual([
    "N3 · Đề 1 · 模擬試験",
    "N3 · Đề 2 · 模擬試験",
    "N3 · Đề 3 · 模擬試験",
  ]);
  const card = page.getByTestId("mock-list").locator("div", { hasText: "N5 · Đề 2" }).last();
  await expect(card).toContainText("43 câu · 60 phút");
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test("Kết quả with two attempts shows per-type progress and fits the screen", async ({ page }) => {
  await page.addInitScript(() => {
    const kinds = [
      "kanji-reading",
      "hyouki",
      "bunmyaku",
      "iikae",
      "youhou",
      "grammar-form",
      "star",
      "bunshou",
      "short",
      "medium",
      "info",
    ];
    const r = (finishedAt: number, right: number) => ({
      paperId: "n4-1",
      finishedAt,
      answers: {},
      scores: {
        parts: [{ label: "言語知識・読解", got: 60, max: 120, min: 38, pass: true }],
        neededListening: 30,
        byKind: kinds.map((kind) => ({ kind, right, total: 4 })),
      },
    });
    localStorage.setItem(
      "tango-dojo:mock-results",
      JSON.stringify([r(1764000000000, 1), r(1764500000000, 3)]),
    );
  });
  const errors = await openMock(page);
  const card = page.getByTestId("mock-list").locator("div", { hasText: "N4 · Đề 1" }).last();
  await card.getByRole("button", { name: "Kết quả" }).click();
  await expect(page.getByTestId("kind-row")).toHaveCount(11);
  await expect(page.getByTestId("kind-row").first()).toContainText("1/4 → 3/4");
  await expectNoHorizontalOverflow(page);
  expect(errors).toEqual([]);
});
