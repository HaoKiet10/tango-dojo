import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LearnPage } from "./LearnPage";

/** A chip in the inline picker (the phone summary button carries the same name). */
const chip = (name: string) => within(screen.getByRole("group", { name: "Phần" })).getByRole("button", { name });

test("switching to Kana shows the kana drills, remembers the part, and keeps one h1", async () => {
  const first = render(<LearnPage />);
  expect(chip("Ngữ pháp 文法")).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(chip("Kana かな"));
  expect(window.location.hash).toBe("#/learn/kana");
  expect(localStorage.getItem("tango-dojo:learn")).toBe("kana");
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  first.unmount();
  render(<LearnPage />);
  expect(chip("Kana かな")).toHaveAttribute("aria-pressed", "true");
});

test("a part opened from a link is remembered, and tapping Học keeps it (no restart)", () => {
  const { rerender } = render(<LearnPage part="kana" />);
  expect(localStorage.getItem("tango-dojo:learn")).toBe("kana");
  const before = chip("Kana かな");
  rerender(<LearnPage />);                       // the Học tab links to #/learn, with no part
  expect(chip("Kana かな")).toHaveAttribute("aria-pressed", "true");
  expect(chip("Kana かな")).toBe(before);   // same page, not remounted
});

test("on a phone the part is picked like practice settings: a summary button opens a sheet", async () => {
  render(<LearnPage />);
  const summary = screen.getByTestId("learn-summary");
  expect(summary).toHaveTextContent("Ngữ pháp 文法");
  expect(summary).toHaveClass("sm:hidden");
  expect(screen.queryByRole("dialog")).toBeNull();
  await userEvent.click(summary);
  const sheet = within(screen.getByRole("dialog", { name: "Phần" }));
  await userEvent.click(sheet.getByRole("button", { name: "Kana かな" }));
  expect(screen.queryByRole("dialog")).toBeNull();          // one choice, so picking closes the sheet
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Kana かな");
  expect(window.location.hash).toBe("#/learn/kana");
});
