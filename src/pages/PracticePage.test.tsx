import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { dayOf, DEFAULT_SETTINGS, loadProgress, type Settings } from "../lib/progress";
import { seeded } from "../test/seeded";
import { PracticePage } from "./PracticePage";

const renderPractice = (over: Partial<Settings> = {}, seed = 1) =>
  render(
    <PracticePage
      settings={{ ...DEFAULT_SETTINGS, sound: false, ...over }}
      onSettings={() => {}}
      rand={seeded(seed)}
    />,
  );
const totalRecorded = () =>
  Object.values(loadProgress().items).reduce((n, r) => n + r.right + r.wrong, 0);
const option = () => screen.getAllByTestId("choice-option")[0];

test("waits for Next after answering", async () => {
  renderPractice({ mode: "choice" });
  await userEvent.click(option());
  expect(screen.getByTestId("next-button")).toHaveTextContent("Tiếp 次へ →");
  await new Promise((r) => setTimeout(r, 1500));
  expect(screen.getByTestId("next-button")).toBeInTheDocument();
});

test("records only once on double click", async () => {
  renderPractice({ mode: "choice" });
  await userEvent.dblClick(option());
  expect(totalRecorded()).toBe(1);
});

test("Next shows a new question and hides the panel", async () => {
  renderPractice({ mode: "choice" });
  await userEvent.click(option());
  await new Promise((r) => setTimeout(r, 350)); // Next ignores presses in the first 300 ms
  await userEvent.click(screen.getByTestId("next-button"));
  expect(screen.queryByTestId("next-button")).not.toBeInTheDocument();
  expect(screen.getAllByTestId("choice-option")).toHaveLength(4);
});

test("Enter moves on after an answer", async () => {
  renderPractice({ mode: "choice" });
  await userEvent.click(option());
  await new Promise((r) => setTimeout(r, 300));
  await userEvent.keyboard("{Enter}");
  expect(screen.queryByTestId("next-button")).not.toBeInTheDocument();
});

test("verdict and stats line agree", async () => {
  renderPractice({ mode: "choice" });
  expect(screen.getByTestId("stats-line")).toHaveTextContent("0 đúng · – · chuỗi 0");
  await userEvent.click(option());
  const right = screen.getByTestId("verdict").textContent!.includes("正解");
  expect(screen.getByTestId("stats-line")).toHaveTextContent(
    right ? "1 đúng · 100% · chuỗi 1" : "0 đúng · 0% · chuỗi 0",
  );
});

test("mode tag names the practice type in both languages", () => {
  renderPractice({ mode: "choice" });
  expect(screen.getByTestId("mode-tag")).toHaveTextContent("Trắc nghiệm · 選択");
});

test("with the panel open, Enter on a settings button changes the setting instead of skipping", async () => {
  const onSettings = vi.fn();
  render(
    <PracticePage
      settings={{ ...DEFAULT_SETTINGS, mode: "choice", sound: false }}
      onSettings={onSettings}
      rand={seeded(1)}
    />,
  );
  await userEvent.click(option());
  await new Promise((r) => setTimeout(r, 400));
  const n3 = screen.getAllByRole("button", { name: "N3" })[0];
  n3.focus();
  await userEvent.keyboard("{Enter}");
  expect(screen.getByTestId("next-button")).toBeInTheDocument();
  expect(onSettings).toHaveBeenCalledWith({ level: "3" });
});

test("Ctrl+1 does not answer a choice question", async () => {
  renderPractice({ mode: "choice" });
  await userEvent.keyboard("{Control>}1{/Control}");
  expect(screen.queryByTestId("next-button")).not.toBeInTheDocument();
});

test("the stats line keeps today's count after a refresh", async () => {
  const first = renderPractice({ mode: "choice" });
  await userEvent.click(option());
  const before = screen.getByTestId("stats-line").textContent;
  first.unmount();
  renderPractice({ mode: "choice" });
  expect(screen.getByTestId("stats-line").textContent).toBe(before);
  expect(before).not.toBe("0 đúng · – · chuỗi 0");
});

describe("Không biết button", () => {
  test("counts as wrong, shows the right option and the explanation, and waits for Next", async () => {
    renderPractice({ mode: "choice" });
    await userEvent.click(screen.getByTestId("idk-button"));
    expect(screen.getByTestId("verdict")).toHaveTextContent("Chưa đúng");
    expect(screen.getByTestId("stats-line")).toHaveTextContent("0 đúng · 0% · chuỗi 0");
    const rec = Object.values(loadProgress().items);
    expect(rec).toHaveLength(1);
    expect(rec[0]).toMatchObject({ right: 0, wrong: 1 });
    expect(
      screen.getAllByTestId("choice-option").filter((b) => b.dataset.state === "right"),
    ).toHaveLength(1);
    expect(screen.getByTestId("next-button")).toBeInTheDocument();
    expect(screen.queryByTestId("idk-button")).not.toBeInTheDocument();
  });

  test("0 on the keyboard does the same", () => {
    renderPractice({ mode: "choice" });
    fireEvent.keyDown(document.body, { key: "0" });
    expect(screen.getByTestId("verdict")).toHaveTextContent("Chưa đúng");
  });

  test("typing 0 into the reading box doesn't trigger it", async () => {
    renderPractice({ mode: "type" });
    await userEvent.type(screen.getByTestId("type-input"), "0");
    expect(screen.queryByTestId("verdict")).not.toBeInTheDocument();
  });

  test("works in sentence order mode", async () => {
    renderPractice({ deck: "grammar", level: "both", mode: "order" });
    await userEvent.click(screen.getByTestId("idk-button"));
    expect(screen.getByTestId("verdict")).toHaveTextContent("Chưa đúng");
    expect(screen.getAllByTestId("tile").every((t) => (t as HTMLButtonElement).disabled)).toBe(
      true,
    );
  });

  test.each(["cards", "match"] as const)("is not offered in %s mode", (mode) => {
    renderPractice({ mode });
    expect(screen.queryByTestId("idk-button")).not.toBeInTheDocument();
  });
});

test("after a refresh the word just shown doesn't come straight back", () => {
  const first = renderPractice({ mode: "choice" }, 5);
  const before = screen.getByTestId("question").textContent;
  first.unmount();
  renderPractice({ mode: "choice" }, 5); // same random seed: without the saved memory it repeats
  expect(screen.getByTestId("question").textContent).not.toBe(before);
});

describe("daily goal", () => {
  const giveUpAndNext = async () => {
    await userEvent.click(screen.getByTestId("idk-button"));
    await new Promise((r) => setTimeout(r, 320));
    await userEvent.click(screen.getByTestId("next-button"));
  };

  test("the goal bar counts answers toward the goal", async () => {
    renderPractice({ mode: "choice", goal: 10 });
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Mục tiêu 0 / 10");
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("🔥 0 ngày");
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Chưa có cấp");
    await userEvent.click(screen.getByTestId("idk-button"));
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Mục tiêu 1 / 10");
  });

  test("reaching the goal stamps the day once, names the new rank, and still waits for Next", async () => {
    const first = renderPractice({ mode: "choice", goal: 10 });
    for (let i = 0; i < 9; i++) {
      await giveUpAndNext();
      expect(screen.queryByTestId("goal-reached")).not.toBeInTheDocument();
    }
    await userEvent.click(screen.getByTestId("idk-button"));
    const card = screen.getByTestId("goal-reached");
    expect(card).toHaveTextContent("道"); // nothing answered right today
    expect(card).toHaveTextContent("Đạt mục tiêu hôm nay! · 今日の目標達成");
    expect(card).toHaveTextContent("Lên 10級 (cấp 10)!");
    expect(screen.getByTestId("next-button")).toBeInTheDocument();
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Đạt mục tiêu");
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("🔥 1 ngày");
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("10級");
    await new Promise((r) => setTimeout(r, 320));
    await userEvent.click(screen.getByTestId("next-button"));
    await userEvent.click(screen.getByTestId("idk-button"));
    expect(screen.queryByTestId("goal-reached")).not.toBeInTheDocument();
    first.unmount();
    renderPractice({ mode: "choice", goal: 10 });
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Đạt mục tiêu");
    expect(within(screen.getByTestId("goal-bar")).getByTestId("stamp")).toHaveTextContent("道");
  }, 20_000); // ten real answers with the 300 ms Next guard; slow under a full parallel run

  test("flashcards reaching the goal show the stamp in the goal bar", async () => {
    renderPractice({ mode: "cards", goal: 10 });
    for (let i = 0; i < 10; i++) {
      await userEvent.click(screen.getByTestId("flip-card"));
      await userEvent.click(screen.getByTestId("rate-again"));
    }
    expect(screen.queryByTestId("goal-reached")).not.toBeInTheDocument();
    expect(within(screen.getByTestId("goal-bar")).getByTestId("stamp")).toBeInTheDocument();
  }, 20_000); // ten real answers with the 300 ms Next guard; slow under a full parallel run
});

describe("daily goal edge cases", () => {
  afterEach(() => vi.useRealTimers());

  test("a tab left open past midnight shows the new day once it's looked at again", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 10, 7, 23, 0));
    renderPractice({ mode: "choice", goal: 10 });
    await userEvent.click(screen.getByTestId("idk-button"));
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Mục tiêu 1 / 10");
    vi.setSystemTime(new Date(2026, 10, 8, 7, 0));
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(screen.getByTestId("goal-bar")).toHaveTextContent("Mục tiêu 0 / 10");
    expect(screen.getByTestId("stats-line")).toHaveTextContent("0 đúng · – · chuỗi 0");
  });

  test("an answer never overwrites a stamp saved by another tab", async () => {
    renderPractice({ mode: "choice", goal: 10 });
    const day = dayOf(Date.now());
    localStorage.setItem(
      "tango-dojo:days",
      JSON.stringify([{ day, answers: 10, kanji: [], stamp: "会" }]),
    );
    await userEvent.click(screen.getByTestId("idk-button"));
    const saved = JSON.parse(localStorage.getItem("tango-dojo:days")!);
    expect(saved).toEqual([{ day, answers: 11, kanji: [], stamp: "会" }]);
    expect(within(screen.getByTestId("goal-bar")).getByTestId("stamp")).toHaveTextContent("会");
  });
});

test("表記 practice: the question, then Không biết shows the explanation", async () => {
  renderPractice({ deck: "vocab", level: "4", mode: "hyouki" });
  expect(
    screen.getByText("＿＿の ことばを 漢字で 書くと、どれが 正しいですか。"),
  ).toBeInTheDocument();
  await userEvent.click(screen.getByTestId("idk-button"));
  expect(screen.getByTestId("verdict")).toHaveTextContent("Chưa đúng");
  expect(screen.getByTestId("jlpt-explain")).toBeInTheDocument();
});

test("用法 practice shows its instruction and four sentences", () => {
  renderPractice({ deck: "vocab", level: "4", mode: "youhou" });
  expect(
    screen.getByText("つぎの ことばの 使い方として いちばん 正しい 文を えらんで ください。"),
  ).toBeInTheDocument();
  expect(screen.getAllByTestId("choice-option")).toHaveLength(4);
});

test("Đọc hiểu: the passage, then the asked question; the explanation is for that question", async () => {
  renderPractice({ deck: "reading", level: "4", mode: "mixed" });
  const passage = screen.getByTestId("passage");
  expect(passage.textContent!.length).toBeGreaterThan(30);
  expect(screen.getAllByTestId("choice-option")).toHaveLength(4);
  const prompt = screen.getByTestId("jlpt-prompt").textContent;
  await userEvent.click(screen.getByTestId("idk-button"));
  expect(screen.getByTestId("jlpt-explain")).toHaveTextContent(
    prompt!.replace(/\s+/g, " ").trim().slice(0, 6),
  );
});
