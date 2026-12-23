import { render, screen } from "@testing-library/react";
import type { MockResult } from "../../lib/mock";
import { KindProgress } from "./KindProgress";

const result = (finishedAt: number, byKind: MockResult["scores"]["byKind"]): MockResult => ({
  paperId: "p",
  finishedAt,
  answers: {},
  scores: { parts: [], byKind, neededListening: null },
});
const rows = () => screen.getAllByTestId("kind-row");

test("each type shows the first attempt's score and the latest one's, coloured by the change", () => {
  render(
    <KindProgress
      results={[
        result(1, [
          { kind: "star", right: 2, total: 4 },
          { kind: "short", right: 3, total: 3 },
          { kind: "info", right: 1, total: 2 },
        ]),
        result(2, [
          { kind: "star", right: 3, total: 4 },
          { kind: "short", right: 3, total: 3 },
          { kind: "info", right: 1, total: 2 },
        ]),
        result(3, [
          { kind: "star", right: 4, total: 4 },
          { kind: "short", right: 1, total: 3 },
          { kind: "info", right: 1, total: 2 },
        ]),
      ]}
    />,
  );
  expect(screen.getByRole("heading", { name: "Theo dạng câu" })).toBeInTheDocument();
  const [star, short, info] = rows();
  expect(star).toHaveTextContent("Câu ★ · 文の組み立て");
  expect(star).toHaveTextContent("2/4 → 4/4");
  expect(star.querySelector(".text-positive")).toHaveTextContent("4/4");
  expect(short).toHaveTextContent("3/3 → 1/3");
  expect(short.querySelector(".text-negative")).toHaveTextContent("1/3");
  expect(info).toHaveTextContent("1/2 → 1/2");
  expect(info.querySelector(".text-positive, .text-negative")).toBeNull();
});

test("with one attempt, each type shows that score only", () => {
  render(<KindProgress results={[result(1, [{ kind: "hyouki", right: 3, total: 5 }])]} />);
  expect(rows()[0]).toHaveTextContent("3/5");
  expect(rows()[0]).not.toHaveTextContent("→");
});

test("a type missing from the first attempt, or with 0 questions, shows no NaN and no colour", () => {
  render(
    <KindProgress
      results={[
        result(1, [{ kind: "star", right: 0, total: 0 }]),
        result(2, [
          { kind: "star", right: 0, total: 0 },
          { kind: "long", right: 2, total: 4 },
        ]),
      ]}
    />,
  );
  const text = rows()
    .map((r) => r.textContent)
    .join(" ");
  expect(text).not.toContain("NaN");
  expect(rows()[1]).toHaveTextContent("Đoạn dài");
  expect(rows()[1]).toHaveTextContent("– → 2/4");
  expect(document.querySelector(".text-positive, .text-negative")).toBeNull();
});

test("no attempts draws nothing", () => {
  const { container } = render(<KindProgress results={[]} />);
  expect(container).toBeEmptyDOMElement();
});
