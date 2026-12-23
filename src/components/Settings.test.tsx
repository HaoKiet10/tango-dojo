import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { useSettings } from "../lib/useSettings";
import { SettingsControls } from "./SettingsControls";
import { SettingsSheet } from "./SettingsSheet";
import { SettingsSummary } from "./SettingsSummary";

function Harness() {
  const [s, set] = useSettings();
  const [open, setOpen] = useState(false);
  return (
    <>
      <SettingsSummary settings={s} onOpen={() => setOpen(true)} />
      <SettingsSheet open={open} onClose={() => setOpen(false)}>
        <SettingsControls settings={s} onChange={set} />
      </SettingsSheet>
    </>
  );
}

const stored = () => JSON.parse(localStorage.getItem("tango-dojo:settings") ?? "{}");
const summary = () => screen.getByTestId("settings-summary");
const dialog = () => within(screen.getByRole("dialog"));

test("summary shows current settings", () => {
  render(<Harness />);
  expect(summary()).toHaveTextContent("Từ vựng · N4 · Hỗn hợp");
});

test("opening the sheet and choosing N3 updates summary and storage", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("button", { name: "N3" }));
  expect(summary()).toHaveTextContent("Từ vựng · N3 · Hỗn hợp");
  expect(stored().level).toBe("3");
  expect(dialog().getByRole("button", { name: "N3" })).toHaveAttribute("aria-pressed", "true");
});

test("practice types a deck doesn't have are not shown", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const modes = () =>
    within(dialog().getByRole("group", { name: "Dạng bài" }))
      .getAllByRole("button")
      .map((b) => b.textContent);
  expect(modes()).toEqual([
    "Hỗn hợp",
    "Trắc nghiệm",
    "Kéo nối",
    "Gõ cách đọc",
    "Ghép cách đọc",
    "Điền chỗ trống",
    "Thẻ ghi nhớ",
    "Chính tả kanji",
    "Từ đồng nghĩa",
    "Cách dùng từ",
  ]);
  await userEvent.click(dialog().getByRole("button", { name: "Kanji 漢字" }));
  expect(modes()).toEqual([
    "Hỗn hợp",
    "Trắc nghiệm",
    "Kéo nối",
    "Gõ cách đọc",
    "Ghép cách đọc",
    "Thẻ ghi nhớ",
  ]);
  await userEvent.click(dialog().getByRole("button", { name: "Ngữ pháp 文法" }));
  expect(modes()).toEqual([
    "Hỗn hợp",
    "Trắc nghiệm",
    "Chọn ngữ pháp",
    "Sắp xếp câu",
    "Câu ★",
    "Ngữ pháp đoạn văn",
  ]);
  expect(
    dialog()
      .getAllByRole("button")
      .filter((b) => (b as HTMLButtonElement).disabled),
  ).toEqual([]);
  expect(dialog().queryByText(/chỉ dùng|không dùng/i)).not.toBeInTheDocument();
});

test("switching to kanji while on fill falls back to mixed", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("button", { name: "Điền chỗ trống" }));
  expect(summary()).toHaveTextContent("Điền chỗ trống");
  await userEvent.click(dialog().getByRole("button", { name: "Kanji 漢字" }));
  expect(summary()).toHaveTextContent("Kanji · N4 · Hỗn hợp");
  expect(stored().mode).toBe("mixed");
});

test("Escape and Xong close the sheet", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("button", { name: "Xong" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("vocab at N5 offers every type but 用法; 用法 moves to Hỗn hợp, other types stay", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("button", { name: "Cách dùng từ" }));
  await userEvent.click(dialog().getByRole("button", { name: "N5" }));
  expect(summary()).toHaveTextContent("Từ vựng · N5 · Hỗn hợp");
  expect(stored()).toMatchObject({ deck: "vocab", level: "5", mode: "mixed" });
  const modes = within(dialog().getByRole("group", { name: "Dạng bài" }))
    .getAllByRole("button")
    .map((b) => b.textContent);
  expect(modes).not.toContain("Cách dùng từ");
  expect(modes).toContain("Gõ cách đọc");
  await userEvent.click(dialog().getByRole("button", { name: "Trắc nghiệm" }));
  await userEvent.click(dialog().getByRole("button", { name: "N4" }));
  await userEvent.click(dialog().getByRole("button", { name: "N5" }));
  expect(summary()).toHaveTextContent("Từ vựng · N5 · Trắc nghiệm");
});

test("a saved vocab + N5 setting stays N5; with a type N5 doesn't have, it loads as Hỗn hợp", () => {
  localStorage.setItem(
    "tango-dojo:settings",
    JSON.stringify({ deck: "vocab", level: "5", mode: "youhou", sound: true }),
  );
  render(<Harness />);
  expect(summary()).toHaveTextContent("Từ vựng · N5 · Hỗn hợp");
});

test("switching to grammar while on Gõ cách đọc falls back to mixed", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("button", { name: "Gõ cách đọc" }));
  await userEvent.click(dialog().getByRole("button", { name: "Ngữ pháp 文法" }));
  expect(summary()).toHaveTextContent("Ngữ pháp · N4 · Hỗn hợp");
  expect(stored()).toMatchObject({ deck: "grammar", mode: "mixed" });
});

test("grammar shows its own types and N5", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("button", { name: "Ngữ pháp 文法" }));
  expect(dialog().queryByRole("button", { name: "Gõ cách đọc" })).not.toBeInTheDocument();
  expect(dialog().getByRole("button", { name: "Chọn ngữ pháp" })).toBeEnabled();
  expect(dialog().getByRole("button", { name: "N5" })).toBeEnabled();
});

test("a saved grammar + N5 setting stays N5", () => {
  localStorage.setItem(
    "tango-dojo:settings",
    JSON.stringify({ deck: "grammar", level: "5", mode: "mixed", sound: true }),
  );
  render(<Harness />);
  expect(summary()).toHaveTextContent("Ngữ pháp · N5 · Hỗn hợp");
});

test("表記 is a vocab type, ★ a grammar type, neither for kanji", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const modes = () =>
    within(dialog().getByRole("group", { name: "Dạng bài" }))
      .getAllByRole("button")
      .map((b) => b.textContent);
  expect(modes()).toContain("Chính tả kanji");
  await userEvent.click(dialog().getByRole("button", { name: "Ngữ pháp 文法" }));
  expect(modes()).toContain("Câu ★");
  await userEvent.click(dialog().getByRole("button", { name: "Kanji 漢字" }));
  expect(modes()).not.toContain("Chính tả kanji");
  expect(modes()).not.toContain("Câu ★");
});

test("言い換え and 用法 are vocab types", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const modes = within(dialog().getByRole("group", { name: "Dạng bài" }))
    .getAllByRole("button")
    .map((b) => b.textContent);
  expect(modes).toEqual(expect.arrayContaining(["Từ đồng nghĩa", "Cách dùng từ"]));
});

test("Đọc hiểu is a fourth deck with only reading practice, N5 included", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const decks = within(dialog().getByRole("group", { name: "Bộ thẻ" }))
    .getAllByRole("button")
    .map((b) => b.textContent);
  expect(decks).toEqual(["Kanji 漢字", "Từ vựng 語彙", "Ngữ pháp 文法", "Đọc hiểu 読解"]);
  await userEvent.click(dialog().getByRole("button", { name: "Đọc hiểu 読解" }));
  const modes = within(dialog().getByRole("group", { name: "Dạng bài" }))
    .getAllByRole("button")
    .map((b) => b.textContent);
  expect(modes).toEqual(["Hỗn hợp", "Đọc hiểu"]);
  expect(dialog().getByRole("button", { name: "N5" })).toBeEnabled();
});

test("a saved Đọc hiểu + N5 setting stays N5", () => {
  localStorage.setItem(
    "tango-dojo:settings",
    JSON.stringify({ deck: "reading", level: "5", mode: "mixed", sound: true, goal: 20 }),
  );
  render(<Harness />);
  expect(summary()).toHaveTextContent("Đọc hiểu · N5 · Hỗn hợp");
});

test("the practice settings no longer hold the goal or the sound switch (they're on Cài đặt)", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  expect(dialog().queryByRole("group", { name: "Mục tiêu mỗi ngày" })).toBeNull();
  expect(dialog().queryByRole("switch")).toBeNull();
});
