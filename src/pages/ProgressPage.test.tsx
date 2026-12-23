import { render, screen, within } from "@testing-library/react";
import { dayOf, emptyProgress, recordAnswer, saveProgress } from "../lib/progress";
import { ProgressPage } from "./ProgressPage";
import { GRAMMAR } from "../data/grammar";
import { JLPT_ITEMS } from "../data/jlpt";
import { VOCAB } from "../data/vocab";

test("shows the nine decks with their totals", () => {
  render(<ProgressPage />);
  const bars = screen.getAllByTestId("deck-bar").map((b) => b.textContent);
  expect(bars).toEqual([
    expect.stringContaining("Kanji 漢字 · N5đã thuộc 0 / 99"),
    expect.stringContaining("Kanji 漢字 · N4đã thuộc 0 / 150"),
    expect.stringContaining("Kanji 漢字 · N3đã thuộc 0 / 368"),
    ...([5, 4, 3] as const).map((l) =>
      expect.stringContaining(
        `Từ vựng 語彙 · N${l}đã thuộc 0 / ${VOCAB.filter((v) => v.level === l).length}`,
      ),
    ),
    ...([5, 4, 3] as const).map((l) =>
      expect.stringContaining(
        `Ngữ pháp 文法 · N${l}đã thuộc 0 / ${GRAMMAR.filter((g) => g.level === l).length}`,
      ),
    ),
  ]);
  expect(screen.getByText("Chưa sai câu nào — luyện tập thôi!")).toBeInTheDocument();
});

test("counts learned items and lists a missed kanji with its Hán Việt", () => {
  let p = emptyProgress();
  for (let i = 0; i < 3; i++) p = recordAnswer(p, "k:会", true, 1, 1);
  p = recordAnswer(p, "k:同", false, 0, 2);
  p = recordAnswer(p, "v:夢", false, 0, 3);
  saveProgress(p);
  render(<ProgressPage />);
  expect(screen.getAllByTestId("deck-bar")[1]).toHaveTextContent("đã thuộc 1 / 150");
  const weak = screen.getAllByTestId("weak-item").map((w) => w.textContent);
  expect(weak).toEqual(
    expect.arrayContaining([expect.stringContaining("同ĐỒNG"), expect.stringContaining("夢ゆめ")]),
  );
  expect(weak.join()).not.toContain("会");
});

test("a missed grammar pattern is listed with its meaning, and empty levels draw no NaN bars", () => {
  saveProgress(recordAnswer(emptyProgress(), "g:" + GRAMMAR[0].id, false, 0, 1));
  render(<ProgressPage />);
  expect(screen.getAllByTestId("weak-item")[0]).toHaveTextContent(
    GRAMMAR[0].pattern + GRAMMAR[0].meaning,
  );
  for (const bar of document.querySelectorAll('[data-testid="deck-bar"] i'))
    expect((bar as HTMLElement).style.width).not.toContain("NaN");
});

describe("stamp card", () => {
  const dayAgo = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return dayOf(d.getTime());
  };

  test("shows rank, goal days, streak, the next rank and 8 weeks of stamps", () => {
    localStorage.setItem(
      "tango-dojo:days",
      JSON.stringify([
        { day: dayAgo(2), answers: 20, kanji: [], stamp: "会" },
        { day: dayAgo(1), answers: 25, kanji: [], stamp: "駅" },
        { day: dayAgo(0), answers: 20, kanji: [], stamp: "書" },
      ]),
    );
    render(<ProgressPage />);
    const section = screen.getByTestId("goal-summary");
    expect(section).toHaveTextContent("9級 (cấp 9)");
    expect(section).toHaveTextContent("3 ngày đạt mục tiêu");
    expect(section).toHaveTextContent("🔥 3 ngày");
    expect(section).toHaveTextContent("Còn 3 ngày nữa lên 8級");
    const cells = within(screen.getByTestId("stamp-card")).getAllByTestId("stamp-cell");
    expect(cells).toHaveLength(56);
    expect(cells.map((c) => c.textContent).filter(Boolean)).toEqual(["会", "駅", "書"]);
    expect(cells.filter((c) => c.hasAttribute("data-today"))).toHaveLength(1);
    expect(cells.find((c) => c.hasAttribute("data-today"))).toHaveTextContent("書");
  });

  test("an empty log has no rank yet", () => {
    render(<ProgressPage />);
    expect(screen.getByTestId("goal-summary")).toHaveTextContent("Chưa có cấp");
    expect(screen.getByTestId("goal-summary")).toHaveTextContent("Còn 1 ngày nữa lên 10級");
  });
});

test("screen readers hear each stamp card day with its date and state", () => {
  const today = dayOf(Date.now());
  localStorage.setItem(
    "tango-dojo:days",
    JSON.stringify([{ day: today, answers: 20, kanji: [], stamp: "会" }]),
  );
  render(<ProgressPage />);
  const [, m, d] = today.split("-");
  const card = screen.getByTestId("stamp-card");
  expect(within(card).getByRole("img", { name: `${d}/${m}: 会 (hôm nay)` })).toBeInTheDocument();
  expect(within(card).getAllByRole("img", { name: /: chưa đạt$/ }).length).toBeGreaterThan(40);
});

test("the reset moved to Cài đặt", () => {
  render(<ProgressPage />);
  expect(screen.queryByRole("button", { name: "Xóa toàn bộ tiến độ" })).toBeNull();
});

describe("JLPT practice", () => {
  const total = (kind: string) => JLPT_ITEMS.filter((i) => i.jlpt?.kind === kind).length;

  test("one bar per kind, all at 0 before any JLPT answer", () => {
    render(<ProgressPage />);
    expect(screen.getByRole("heading", { name: "Luyện đề JLPT · JLPT形式" })).toBeInTheDocument();
    const bars = screen.getAllByTestId("jlpt-bar").map((b) => b.textContent);
    expect(bars).toEqual(
      ["表記", "文の組み立て", "言い換え", "用法", "文章の文法", "読解"].map((ja, n) =>
        expect.stringContaining(
          `${ja}đã thuộc 0 / ${total(["hyouki", "star", "iikae", "youhou", "bunshou", "dokkai"][n])}`,
        ),
      ),
    );
    for (const bar of document.querySelectorAll('[data-testid="jlpt-bar"] i'))
      expect((bar as HTMLElement).style.width).toBe("0%");
  });

  test("the bars count learned and seen items after recorded answers", () => {
    let p = emptyProgress();
    for (let i = 0; i < 3; i++) p = recordAnswer(p, "st:st-n4-01", true, 1, i);
    p = recordAnswer(p, "st:st-n4-02", true, 1, 5);
    p = recordAnswer(p, "dk:dk-n4-02", true, 1, 6);
    saveProgress(p);
    render(<ProgressPage />);
    const [, star, , , , dokkai] = screen.getAllByTestId("jlpt-bar");
    expect(star).toHaveTextContent(`đã thuộc 1 / ${total("star")}`);
    const [learned, seen] = star.querySelectorAll("i");
    expect((learned as HTMLElement).style.width).toBe(`${(1 / total("star")) * 100}%`);
    expect((seen as HTMLElement).style.width).toBe(`${(1 / total("star")) * 100}%`);
    expect(dokkai).toHaveTextContent(`đã thuộc 0 / ${total("dokkai")}`);
  });

  test("a missed ★ item is in the weak list with its kind and the start of the question", () => {
    saveProgress(recordAnswer(emptyProgress(), "st:st-n4-01", false, 0, 1));
    render(<ProgressPage />);
    const item = screen.getByTestId("weak-item");
    expect(item).toHaveTextContent("Câu ★ · 文の組み立て");
    expect(item).toHaveTextContent("この ＿＿ ＿＿ ＿★＿ ＿＿ ください。");
    expect(item).toHaveTextContent("✗1 ✓0");
  });

  test("a missed passage shows the start of its passage, not a bare （１）", () => {
    saveProgress(recordAnswer(emptyProgress(), "bs:bs-n4-01", false, 0, 1));
    render(<ProgressPage />);
    const item = screen.getByTestId("weak-item");
    expect(item).toHaveTextContent("Ngữ pháp đoạn văn · 文章の文法");
    expect(item).toHaveTextContent("わたしの 町");
    expect(item.querySelector("[data-testid=weak-jlpt-text]")!.textContent).not.toMatch(/^（１）$/);
  });

  test("a missed 表記 item shows its underline, not raw ［ ］ marks", () => {
    saveProgress(recordAnswer(emptyProgress(), "hy:hy-n4-01", false, 0, 1));
    render(<ProgressPage />);
    const item = screen.getByTestId("weak-item");
    expect(item).toHaveTextContent("あしたは しけんが あります。");
    expect(item).not.toHaveTextContent("［");
    expect(item.querySelector("u")).toHaveTextContent("しけん");
  });
});
