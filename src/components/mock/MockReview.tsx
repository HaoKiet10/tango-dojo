import { useState } from "react";
import { Segmented } from "../Segmented";
import type { MockPaper } from "../../data/mock/types";
import type { Choice } from "../../lib/mock";
import { questionsOf } from "../../lib/mockLayout";
import { KIND_LABELS } from "./kindLabels";
import { MarkedText } from "./MarkedText";

/** Every question with your answer, the right one and the explanation. */
export function MockReview({
  paper,
  answers,
  onBack,
}: {
  paper: MockPaper;
  answers: Record<string, Choice>;
  onBack: () => void;
}) {
  const [filter, setFilter] = useState<"all" | "wrong">("all");
  const onlyWrong = filter === "wrong";
  const all = questionsOf(paper).map((x, i) => ({ ...x, n: i + 1 }));
  const shown = onlyWrong ? all.filter((x) => answers[x.q.id] !== x.q.answer) : all;
  return (
    <div data-testid="mock-review">
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Segmented
          label="Lọc câu"
          value={filter}
          onChange={setFilter}
          tall
          options={[
            { value: "all", text: "Tất cả" },
            { value: "wrong", text: "Câu sai" },
          ]}
        />
        <button
          type="button"
          onClick={onBack}
          className="min-h-11 rounded-control border border-line px-4"
        >
          Về danh sách
        </button>
      </div>
      {onlyWrong && shown.length === 0 && (
        <p className="m-0 mt-3 rounded-card border border-line bg-surface p-4 text-sm">
          Không có câu sai nào — bạn làm đúng tất cả.
        </p>
      )}
      <ol className="m-0 mt-3 grid list-none gap-3 p-0">
        {shown.map(({ q, kind, passage, n }) => {
          const mine = answers[q.id];
          return (
            <li
              key={q.id}
              data-testid="review-item"
              className="rounded-card border border-line bg-surface p-4"
            >
              <p className="m-0 text-xs text-muted">
                Câu {n} · {KIND_LABELS[kind]}
              </p>
              {passage && (
                <details className="mt-2 rounded-control border border-line p-2 text-sm">
                  <summary className="min-h-11 cursor-pointer content-center">Xem đoạn văn</summary>
                  <MarkedText text={passage.text} />
                </details>
              )}
              <p className="m-0 mt-2 text-lg">
                <MarkedText text={q.prompt} />
              </p>
              <ul className="m-0 mt-2 grid list-none gap-1 p-0 text-sm">
                {q.options.map((o, i) => (
                  <li
                    key={i}
                    className={
                      i === q.answer ? "text-positive" : i === mine ? "text-negative" : "text-muted"
                    }
                  >
                    <span className="font-jp">
                      {i + 1}. {o}
                    </span>
                    {i === q.answer && " ✓ đúng"}
                    {i === mine && i !== q.answer && " ✗ bạn chọn"}
                  </li>
                ))}
              </ul>
              {mine === undefined && <p className="m-0 mt-1 text-sm text-muted">(bỏ trống)</p>}
              <p className="m-0 mt-2 text-sm">{q.vi}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
