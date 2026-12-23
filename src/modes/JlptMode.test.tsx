import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { JLPT_ITEMS } from "../data/jlpt";
import type { Question } from "../lib/question";
import { JlptMode } from "./JlptMode";
import type { AnswerResult } from "./types";

const it = JLPT_ITEMS.find((i) => i.jlpt?.kind === "hyouki")!;
const question: Question = {
  mode: "hyouki",
  items: [it],
  options: it.jlpt!.q.options,
  answer: it.word,
};
const right = it.jlpt!.q.answer;
const setup = (locked = false) => {
  const answers: AnswerResult[] = [];
  const r = render(
    <JlptMode question={question} locked={locked} onAnswer={(a) => answers.push(a)} />,
  );
  return { answers, ...r };
};

test("shows the 表記 instruction and the marked prompt", () => {
  setup();
  expect(
    screen.getByText("＿＿の ことばを 漢字で 書くと、どれが 正しいですか。"),
  ).toBeInTheDocument();
  expect(screen.getAllByTestId("choice-option")).toHaveLength(4);
});

test("a right and a wrong pick report correctly", async () => {
  const a = setup();
  await userEvent.click(screen.getAllByTestId("choice-option")[right]);
  expect(a.answers[0].results[0]).toMatchObject({ correct: true });
  a.unmount();
  const b = setup();
  await userEvent.click(screen.getAllByTestId("choice-option")[(right + 1) % 4]);
  expect(b.answers[0].results[0]).toMatchObject({ correct: false });
});

test("keys 1–4 choose", () => {
  const a = setup();
  fireEvent.keyDown(document.body, { key: String(right + 1) });
  expect(a.answers[0].results[0].correct).toBe(true);
});

test("after Không biết (locked with no pick) the right option shows", () => {
  setup(true);
  expect(screen.getAllByTestId("choice-option")[right]).toHaveAttribute("data-state", "right");
});
