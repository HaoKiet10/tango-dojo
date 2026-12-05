import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fixturePaper } from "../test/mockFixture";
import { MockPage } from "./MockPage";
import { addResult, newAttempt, saveAttempt, score, startSection, type Choice, type MockResult } from "../lib/mock";

let clock = new Date(2026, 10, 29, 9).getTime();
const now = () => clock;
const papers = [fixturePaper()];
const show = () => render(<MockPage papers={papers} goal={10} now={now} />);
const tick = (ms: number) => act(() => { clock += ms; vi.advanceTimersByTime(1000); });
const option = (n: number) => screen.getAllByTestId("mock-option")[n];

beforeEach(() => {
  clock = new Date(2026, 10, 29, 9).getTime();
  vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
});
afterEach(() => vi.useRealTimers());

const startFirstSection = async () => {
  const r = show();
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Bắt đầu" }));
  expect(screen.getByTestId("mock-intro")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Bắt đầu" }));
  return r;
};

test("the list shows each paper with its size and no result yet", () => {
  show();
  const list = screen.getByTestId("mock-list");
  expect(list).toHaveTextContent("Đề thử nghiệm");
  expect(list).toHaveTextContent("4 câu · 2 phút");
  expect(list).toHaveTextContent("Chưa làm");
});

test("a running section: timer, answering without feedback, flags and the grid", async () => {
  await startFirstSection();
  expect(screen.getByTestId("mock-timer")).toHaveTextContent("Còn 01:00");
  tick(5000);
  expect(screen.getByTestId("mock-timer")).toHaveTextContent("Còn 00:55");
  await userEvent.click(option(1));
  expect(option(1)).toHaveAttribute("aria-pressed", "true");
  expect(screen.queryByText(/đúng|sai|がっこう: trường/i)).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Đánh dấu" }));
  await userEvent.click(screen.getByRole("button", { name: "Danh sách câu" }));
  const grid = screen.getByTestId("mock-grid");
  expect(within(grid).getByRole("button", { name: "Câu 1: đã làm, đánh dấu" })).toHaveTextContent("✓");
  expect(within(grid).getByRole("button", { name: "Câu 2: chưa làm" })).toBeInTheDocument();
});

test("a refresh resumes on the same question with the answer kept", async () => {
  const first = await startFirstSection();
  await userEvent.click(screen.getByRole("button", { name: "Tiếp" }));
  await userEvent.click(option(2));
  first.unmount();
  show();
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Làm tiếp" }));
  expect(screen.getByTestId("mock-question")).toHaveTextContent("毎朝");
  expect(option(2)).toHaveAttribute("aria-pressed", "true");
});

test("time running out stops answering and waits on Hết giờ", async () => {
  await startFirstSection();
  tick(61_000);
  expect(screen.getByTestId("mock-timeup")).toHaveTextContent("Hết giờ");
  expect(screen.queryAllByTestId("mock-option")).toHaveLength(0);
  await userEvent.click(screen.getByRole("button", { name: "Tiếp tục" }));
  expect(screen.getByTestId("mock-intro")).toBeInTheDocument();
});

test("submitting both sections gives estimated scores, a review, a saved result and goal answers", async () => {
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
  await startFirstSection();
  await userEvent.click(option(0));                         // t1 right
  await userEvent.click(screen.getByRole("button", { name: "Nộp bài" }));
  expect(confirm).toHaveBeenCalledWith("Nộp phần này? Còn 1 câu chưa làm.");
  await userEvent.click(screen.getByRole("button", { name: "Bắt đầu" }));
  await userEvent.click(option(1));                         // t3 wrong
  await userEvent.click(screen.getByRole("button", { name: "Nộp bài" }));
  const results = screen.getByTestId("mock-results");
  expect(results).toHaveTextContent("言語知識・読解");
  expect(results).toHaveTextContent("30 / 120 (ước tính)");
  expect(results).toHaveTextContent("dưới mức tối thiểu 38");
  expect(results).toHaveTextContent("Phần đã làm chưa đạt mức tối thiểu");
  await userEvent.click(screen.getByRole("button", { name: "Xem lại bài" }));
  const review = screen.getByTestId("mock-review");
  expect(within(review).getAllByTestId("review-item")).toHaveLength(4);
  expect(review).toHaveTextContent("学校 đọc là がっこう");
  await userEvent.click(screen.getByRole("button", { name: "Câu sai" }));
  expect(within(review).getAllByTestId("review-item")).toHaveLength(3);
  expect(JSON.parse(localStorage.getItem("tango-dojo:mock-results")!)).toHaveLength(1);
  expect(localStorage.getItem("tango-dojo:mock-attempt")).toBeNull();
  expect(JSON.parse(localStorage.getItem("tango-dojo:days")!)[0].answers).toBe(2);
  confirm.mockRestore();
});

test("an attempt for a paper that no longer exists can be cleared", async () => {
  localStorage.setItem("tango-dojo:mock-attempt", JSON.stringify({ paperId: "gone", current: 0, sections: [{ answers: {}, flags: [], position: 0 }] }));
  show();
  expect(screen.getByTestId("mock-list")).toHaveTextContent("Đề đã bị thay");
  await userEvent.click(screen.getByRole("button", { name: "Xóa" }));
  expect(screen.getByTestId("mock-list")).not.toHaveTextContent("Đề đã bị thay");
});

test("an attempt that doesn't fit its paper (corrupt or changed) is offered for clearing, not stuck", async () => {
  localStorage.setItem("tango-dojo:mock-attempt", JSON.stringify({ paperId: "test-1", current: 2,
    sections: [{ answers: {}, flags: [], position: 0 }, { answers: {}, flags: [], position: 0 }] }));
  show();
  expect(screen.getByTestId("mock-list")).toHaveTextContent("Đề đã bị thay");
  await userEvent.click(screen.getByRole("button", { name: "Xóa" }));
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Bắt đầu" }));
  expect(screen.getByTestId("mock-intro")).toBeInTheDocument();
});

const resultWith = (answers: Record<string, Choice>, finishedAt: number): MockResult =>
  ({ paperId: "test-1", finishedAt, answers, scores: score(papers[0], answers) });

test("a paper in progress shows its section and the minutes left, ticking while the list is open, then ended", () => {
  saveAttempt(startSection(newAttempt(papers[0]), clock - 20_000));
  show();
  const list = screen.getByTestId("mock-list");
  expect(list).toHaveTextContent("Đang làm · Phần 1/2 · còn 1 phút");
  expect(within(list).getByRole("button", { name: "Làm tiếp" })).toBeInTheDocument();
  tick(45_000);
  expect(list).toHaveTextContent("Đang làm · Phần 1/2 · hết giờ");
  expect(list).not.toHaveTextContent("-");
});

test("a paper opened but not started says so", () => {
  saveAttempt(newAttempt(papers[0]));
  show();
  expect(screen.getByTestId("mock-list")).toHaveTextContent("Đang làm · Phần 1/2 · chưa bắt đầu");
});

test("each card counts attempts and shows the best score; Kết quả lists every attempt and opens one", async () => {
  addResult(resultWith({ t1: 0 }, new Date(2026, 10, 20).getTime()));                       // 30/120
  addResult(resultWith({ t1: 0, t2: 1, t3: 0, t4: 1 }, new Date(2026, 10, 25).getTime()));  // 120/120
  addResult(resultWith({ t1: 0, t2: 1 }, new Date(2026, 10, 27).getTime()));                // 60/120
  show();
  const list = screen.getByTestId("mock-list");
  expect(list).toHaveTextContent("Đã làm 3 lần · cao nhất 120/120");
  await userEvent.click(within(list).getByRole("button", { name: "Kết quả" }));
  const history = screen.getByTestId("mock-history");
  const rows = within(history).getAllByTestId("history-item");
  expect(rows).toHaveLength(3);
  expect(rows[0]).toHaveTextContent("27/11/2026");             // newest first
  expect(rows[0]).toHaveTextContent("60/120");
  expect(rows[0]).toHaveTextContent("✓ đạt");               // 60 ≥ 38, and listening can still reach 90
  expect(rows[1]).toHaveTextContent("120/120");
  expect(rows[2]).toHaveTextContent("30/120");
  expect(rows[2]).toHaveTextContent("✗ chưa đạt");
  await userEvent.click(rows[1]);
  expect(screen.getByTestId("mock-results")).toHaveTextContent("120 / 120 (ước tính)");
  await userEvent.click(screen.getByRole("button", { name: "Xem lại bài" }));
  expect(within(screen.getByTestId("mock-review")).getAllByTestId("review-item")).toHaveLength(4);
});

test("a paper never taken has no Kết quả button", () => {
  show();
  expect(within(screen.getByTestId("mock-list")).queryByRole("button", { name: "Kết quả" })).toBeNull();
});

test("from a result opened in Kết quả, going back returns to that paper's history", async () => {
  addResult(resultWith({ t1: 0 }, new Date(2026, 10, 20).getTime()));
  show();
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Kết quả" }));
  await userEvent.click(screen.getAllByTestId("history-item")[0]);
  await userEvent.click(screen.getByRole("button", { name: "Về danh sách" }));
  expect(screen.getByTestId("mock-history")).toBeInTheDocument();
  await userEvent.click(screen.getAllByTestId("history-item")[0]);
  await userEvent.click(screen.getByRole("button", { name: "Xem lại bài" }));
  await userEvent.click(screen.getByRole("button", { name: "Về danh sách" }));
  expect(screen.getByTestId("mock-history")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Về danh sách" }));
  expect(screen.getByTestId("mock-list")).toBeInTheDocument();
});

test("two attempts saved in the same millisecond both list without a key clash", async () => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  addResult(resultWith({ t1: 0 }, 5));
  addResult(resultWith({ t1: 0, t2: 1 }, 5));
  show();
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Kết quả" }));
  expect(screen.getAllByTestId("history-item")).toHaveLength(2);
  expect(error).not.toHaveBeenCalled();
  error.mockRestore();
});

test("each card's buttons are described by the paper's title", () => {
  addResult(resultWith({ t1: 0 }, 5));
  show();
  const list = screen.getByTestId("mock-list");
  expect(within(list).getByRole("button", { name: "Bắt đầu" })).toHaveAccessibleDescription("Đề thử nghiệm");
  expect(within(list).getByRole("button", { name: "Kết quả" })).toHaveAccessibleDescription("Đề thử nghiệm");
});

test("a result whose paper is gone falls back to the list instead of a blank page", async () => {
  addResult(resultWith({ t1: 0 }, 5));
  const r = show();
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Kết quả" }));
  await userEvent.click(screen.getAllByTestId("history-item")[0]);
  r.rerender(<MockPage papers={[]} goal={10} now={now} />);
  expect(screen.getByTestId("mock-list")).toBeInTheDocument();
});

test("a timer tick and a tap on an expired last section save the paper once and count the goal once", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(true);
  await startFirstSection();
  await userEvent.click(screen.getByRole("button", { name: "Nộp bài" }));
  await userEvent.click(screen.getByRole("button", { name: "Bắt đầu" }));
  await userEvent.click(option(0));                                         // one answer in the last section
  act(() => {
    clock += 61_000;                                                        // past the 1-minute deadline
    vi.advanceTimersByTime(1000);                                           // the tick sees the old attempt…
    fireEvent.click(option(1));                                             // …and so does the tap, before a re-render
  });
  expect(JSON.parse(localStorage.getItem("tango-dojo:mock-results")!)).toHaveLength(1);
  expect(JSON.parse(localStorage.getItem("tango-dojo:days")!)[0].answers).toBe(1);
  vi.mocked(window.confirm).mockRestore();
});

test("Nộp bài on the last section and a late timer tick in the same moment leave the results on screen", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(true);
  await startFirstSection();
  await userEvent.click(screen.getByRole("button", { name: "Nộp bài" }));
  await userEvent.click(screen.getByRole("button", { name: "Bắt đầu" }));
  await userEvent.click(option(0));
  act(() => {
    clock += 61_000;
    fireEvent.click(screen.getByRole("button", { name: "Nộp bài" }));      // the tap ends the paper…
    vi.advanceTimersByTime(1000);                                           // …and the tick still holds the old attempt
  });
  expect(screen.getByTestId("mock-results")).toBeInTheDocument();
  expect(screen.queryByTestId("mock-timeup")).toBeNull();
  expect(JSON.parse(localStorage.getItem("tango-dojo:mock-results")!)).toHaveLength(1);
  vi.mocked(window.confirm).mockRestore();
});

test("the history shows per-type progress from the first attempt to the latest", async () => {
  addResult(resultWith({ t1: 0 }, new Date(2026, 10, 20).getTime()));
  addResult(resultWith({ t1: 0, t2: 1, t3: 0, t4: 1 }, new Date(2026, 10, 25).getTime()));
  show();
  await userEvent.click(within(screen.getByTestId("mock-list")).getByRole("button", { name: "Kết quả" }));
  const rows = within(screen.getByTestId("mock-history")).getAllByTestId("kind-row");
  expect(rows[0]).toHaveTextContent("Cách đọc kanji · 漢字読み");
  expect(rows[0]).toHaveTextContent("1/2 → 2/2");
});
