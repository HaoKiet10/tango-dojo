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

test("on a phone Học is set up like Luyện tập: a summary button opens a sheet with every choice", async () => {
  render(<LearnPage />);
  const summary = screen.getByTestId("learn-summary");
  expect(summary).toHaveTextContent("Ngữ pháp 文法");
  expect(summary).toHaveClass("sm:hidden");
  expect(screen.queryByRole("dialog")).toBeNull();
  await userEvent.click(summary);
  const sheet = within(screen.getByRole("dialog", { name: "Học" }));
  await userEvent.click(sheet.getByRole("button", { name: "Kana かな" }));
  expect(window.location.hash).toBe("#/learn/kana");
  // Kana's own choices are in the same sheet, which stays open (like practice) until Xong.
  await userEvent.click(sheet.getByRole("button", { name: "Katakana" }));
  await userEvent.click(sheet.getByRole("button", { name: "Trắc nghiệm" }));
  await userEvent.click(sheet.getByRole("button", { name: "Xong" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Kana · Katakana · Cơ bản · Trắc nghiệm");
  expect(screen.getAllByTestId("choice-option")).toHaveLength(4);
});

test("the Kana choices sit with the Học picker, not as extra rows above the quiz, and are remembered", async () => {
  const first = render(<LearnPage part="kana" />);
  const groups = screen.getAllByRole("group", { name: "Cách trả lời" });
  expect(groups).toHaveLength(1);                                   // the inline (640px+) copy only
  expect(groups[0].closest("[class~=hidden][class~='sm:block']")).not.toBeNull();  // hidden on a phone
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Kana · Hiragana · Cơ bản · Gõ romaji");
  await userEvent.click(within(groups[0]).getByRole("button", { name: "Trắc nghiệm" }));
  await userEvent.click(screen.getByRole("button", { name: "Bảng chữ 五十音表" }));
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Kana · Bảng chữ · Hiragana");
  first.unmount();
  render(<LearnPage part="kana" />);
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Kana · Bảng chữ · Hiragana");
  expect(screen.getAllByTestId("kana-cell").length).toBeGreaterThan(40);
});

test("the grammar level sits with the Học picker, not above the list, and is remembered", async () => {
  const first = render(<LearnPage part="grammar" />);
  const groups = screen.getAllByRole("group", { name: "Cấp độ" });
  expect(groups).toHaveLength(1);                                   // the inline (640px+) copy only
  expect(groups[0].closest("[class~=hidden][class~='sm:block']")).not.toBeNull();  // hidden on a phone
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Ngữ pháp 文法 · Tất cả");
  await userEvent.click(within(groups[0]).getByRole("button", { name: "N4" }));
  expect(screen.getAllByTestId("grammar-row").every(r => r.textContent!.endsWith("N4"))).toBe(true);
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Ngữ pháp 文法 · N4");
  first.unmount();
  render(<LearnPage part="grammar" />);
  expect(screen.getByTestId("learn-summary")).toHaveTextContent("Ngữ pháp 文法 · N4");
  expect(screen.getByRole("searchbox", { name: "Tìm mẫu ngữ pháp" })).toBeInTheDocument();  // search stays with the list
});
