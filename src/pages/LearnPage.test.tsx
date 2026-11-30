import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LearnPage } from "./LearnPage";

test("switching to Kana shows the kana drills, remembers the part, and keeps one h1", async () => {
  const first = render(<LearnPage />);
  expect(screen.getByRole("button", { name: "Ngữ pháp 文法" })).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(screen.getByRole("button", { name: "Kana かな" }));
  expect(window.location.hash).toBe("#/learn/kana");
  expect(localStorage.getItem("tango-dojo:learn")).toBe("kana");
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  first.unmount();
  render(<LearnPage />);
  expect(screen.getByRole("button", { name: "Kana かな" })).toHaveAttribute("aria-pressed", "true");
});

test("a part opened from a link is remembered, and tapping Học keeps it (no restart)", () => {
  const { rerender } = render(<LearnPage part="kana" />);
  expect(localStorage.getItem("tango-dojo:learn")).toBe("kana");
  const before = screen.getByRole("button", { name: "Kana かな" });
  rerender(<LearnPage />);                       // the Học tab links to #/learn, with no part
  expect(screen.getByRole("button", { name: "Kana かな" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: "Kana かな" })).toBe(before);   // same page, not remounted
});
