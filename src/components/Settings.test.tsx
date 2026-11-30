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
  const modes = () => within(dialog().getByRole("group", { name: "Dạng bài" })).getAllByRole("button").map(b => b.textContent);
  expect(modes()).toEqual(["Hỗn hợp", "Trắc nghiệm", "Kéo nối", "Gõ cách đọc", "Ghép cách đọc", "Điền chỗ trống", "Thẻ ghi nhớ", "Chính tả kanji", "Từ đồng nghĩa", "Cách dùng từ"]);
  await userEvent.click(dialog().getByRole("button", { name: "Kanji 漢字" }));
  expect(modes()).toEqual(["Hỗn hợp", "Trắc nghiệm", "Kéo nối", "Gõ cách đọc", "Ghép cách đọc", "Thẻ ghi nhớ"]);
  await userEvent.click(dialog().getByRole("button", { name: "Ngữ pháp 文法" }));
  expect(modes()).toEqual(["Hỗn hợp", "Trắc nghiệm", "Chọn ngữ pháp", "Sắp xếp câu", "Câu ★", "Ngữ pháp đoạn văn"]);
  expect(dialog().getAllByRole("button").filter(b => (b as HTMLButtonElement).disabled)).toEqual([]);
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

test("sound switch saves", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  await userEvent.click(dialog().getByRole("switch", { name: "Âm thanh 音" }));
  expect(stored().sound).toBe(false);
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


test("N5 is not shown for vocab, and switching to vocab from N5 falls back to N4", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  expect(dialog().queryByRole("button", { name: "N5" })).not.toBeInTheDocument();
  await userEvent.click(dialog().getByRole("button", { name: "Kanji 漢字" }));
  await userEvent.click(dialog().getByRole("button", { name: "N5" }));
  expect(summary()).toHaveTextContent("Kanji · N5 · Hỗn hợp");
  await userEvent.click(dialog().getByRole("button", { name: "Từ vựng 語彙" }));
  expect(summary()).toHaveTextContent("Từ vựng · N4 · Hỗn hợp");
  expect(stored()).toMatchObject({ deck: "vocab", level: "4" });
  expect(dialog().queryByRole("button", { name: "N5" })).not.toBeInTheDocument();
});

test("a saved vocab + N5 setting loads as N4", () => {
  localStorage.setItem("tango-dojo:settings", JSON.stringify({ deck: "vocab", level: "5", mode: "mixed", sound: true }));
  render(<Harness />);
  expect(summary()).toHaveTextContent("Từ vựng · N4 · Hỗn hợp");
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
  localStorage.setItem("tango-dojo:settings", JSON.stringify({ deck: "grammar", level: "5", mode: "mixed", sound: true }));
  render(<Harness />);
  expect(summary()).toHaveTextContent("Ngữ pháp · N5 · Hỗn hợp");
});

test("daily goal chips 10 / 20 / 40, saved", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const group = dialog().getByRole("group", { name: "Mục tiêu mỗi ngày" });
  expect(within(group).getAllByRole("button").map(b => b.textContent)).toEqual(["10 câu", "20 câu", "40 câu"]);
  expect(within(group).getByRole("button", { name: "20 câu" })).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(within(group).getByRole("button", { name: "40 câu" }));
  expect(stored().goal).toBe(40);
});

test("表記 is a vocab type, ★ a grammar type, neither for kanji", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const modes = () => within(dialog().getByRole("group", { name: "Dạng bài" })).getAllByRole("button").map(b => b.textContent);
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
  const modes = within(dialog().getByRole("group", { name: "Dạng bài" })).getAllByRole("button").map(b => b.textContent);
  expect(modes).toEqual(expect.arrayContaining(["Từ đồng nghĩa", "Cách dùng từ"]));
});

test("Đọc hiểu is a fourth deck with only reading practice and no N5", async () => {
  render(<Harness />);
  await userEvent.click(summary());
  const decks = within(dialog().getByRole("group", { name: "Bộ thẻ" })).getAllByRole("button").map(b => b.textContent);
  expect(decks).toEqual(["Kanji 漢字", "Từ vựng 語彙", "Ngữ pháp 文法", "Đọc hiểu 読解"]);
  await userEvent.click(dialog().getByRole("button", { name: "Đọc hiểu 読解" }));
  const modes = within(dialog().getByRole("group", { name: "Dạng bài" })).getAllByRole("button").map(b => b.textContent);
  expect(modes).toEqual(["Hỗn hợp", "Đọc hiểu"]);
  expect(dialog().queryByRole("button", { name: "N5" })).not.toBeInTheDocument();
});

test("a saved Đọc hiểu + N5 setting loads as N4", () => {
  localStorage.setItem("tango-dojo:settings", JSON.stringify({ deck: "reading", level: "5", mode: "mixed", sound: true, goal: 20 }));
  render(<Harness />);
  expect(summary()).toHaveTextContent("Đọc hiểu · N4 · Hỗn hợp");
});
