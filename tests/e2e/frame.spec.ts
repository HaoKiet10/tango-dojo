import { expect, test, type Page } from "@playwright/test";
import { answerAny, expectNoHorizontalOverflow, expectReachable, gotoPractice } from "./helpers";

// Phones: the app is one screen-tall frame (top bar · scrolling middle · Tiếp row · tab bar).
// The bars are rows of the layout, not floating, so the phone keyboard can't lift them over the question.

const tabBar = (page: Page) => page.getByRole("navigation", { name: "Thanh tab" });
const box = (page: Page) =>
  tabBar(page).evaluate((e) => {
    const r = e.getBoundingClientRect();
    return {
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
      position: getComputedStyle(e).position,
      vh: window.innerHeight,
    };
  });

test.beforeEach(({ page }) => {
  test.skip(page.viewportSize()!.width >= 640, "the frame is phone-only");
});

test("the tab bar is a row at the bottom of the screen, never floating, and stays put while typing", async ({
  page,
}) => {
  await gotoPractice(page, { deck: "vocab", mode: "type", level: "4" });
  const before = await box(page);
  expect(before.position, "tab bar is part of the layout").not.toBe("fixed");
  expect(before.bottom).toBe(before.vh);
  const input = page.getByTestId("type-input");
  await input.focus();
  await input.blur();
  await input.focus();
  await expect(tabBar(page)).toBeVisible();
  expect(await box(page)).toEqual(before);
  await expectNoHorizontalOverflow(page);
});

test("the page itself never scrolls: only the middle does, and Tiếp sits in its own row above the tabs", async ({
  page,
}) => {
  await gotoPractice(page, { deck: "vocab", mode: "choice", level: "4" });
  await answerAny(page);
  await expectReachable(page, "next-button");
  const [next, bar] = await Promise.all([
    page.getByTestId("next-button").evaluate((e) => ({
      bottom: e.getBoundingClientRect().bottom,
      position: getComputedStyle(e.parentElement!).position,
    })),
    box(page),
  ]);
  expect(next.position, "Tiếp row is part of the layout").not.toBe("fixed");
  expect(next.bottom).toBeLessThanOrEqual(bar.top);
  const verdict = await page
    .getByTestId("verdict")
    .evaluate((e) => e.getBoundingClientRect().bottom);
  expect(verdict, "the answer is above the Tiếp row, not under it").toBeLessThanOrEqual(
    next.bottom,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight),
  ).toBe(true);
});

test("switching tabs starts the new page at the top", async ({ page }) => {
  await page.goto("./#/learn/grammar");
  const scroller = page.getByTestId("scroller");
  await scroller.evaluate((e) => {
    e.scrollTop = 600;
  });
  expect(await scroller.evaluate((e) => e.scrollTop)).toBeGreaterThan(0);
  await tabBar(page).getByRole("link", { name: "Tiến độ" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tiến độ");
  expect(await scroller.evaluate((e) => e.scrollTop)).toBe(0);
});
