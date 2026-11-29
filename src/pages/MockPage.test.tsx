import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fixturePaper } from "../test/mockFixture";
import { MockPage } from "./MockPage";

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
  await userEvent.click(screen.getByRole("button", { name: "Chỉ câu sai" }));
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
