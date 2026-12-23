import type { ScoreReport } from "../../lib/mock";
import { KIND_LABELS } from "./kindLabels";

/** Estimated scores per scoring section, the listening score still needed, and points per question type. */
export function MockResults({
  title,
  scores,
  onReview,
  onBack,
}: {
  title: string;
  scores: ScoreReport;
  onReview: () => void;
  onBack: () => void;
}) {
  return (
    <div data-testid="mock-results">
      <h2 className="mb-2 mt-2 text-base font-semibold">{title} · Kết quả</h2>
      <div className="grid gap-2">
        {scores.parts.map((p) => (
          <div key={p.label} className="rounded-card border border-line bg-surface p-4">
            <div className="flex flex-wrap justify-between gap-2">
              <b className="font-jp font-semibold">{p.label}</b>
              <span className="num">
                {p.got} / {p.max} (ước tính)
              </span>
            </div>
            <p className={`m-0 mt-1 text-sm ${p.pass ? "text-positive" : "text-negative"}`}>
              {p.pass ? `✓ đạt mức tối thiểu ${p.min}` : `✗ dưới mức tối thiểu ${p.min}`}
            </p>
          </div>
        ))}
      </div>
      <p className="m-0 mt-3 text-sm">
        {scores.neededListening !== null
          ? `Để đậu, phần nghe cần ít nhất ${scores.neededListening} / 60.`
          : "Phần đã làm chưa đạt mức tối thiểu, nên chưa thể đậu dù phần nghe tốt."}
      </p>
      <p className="m-0 mt-1 text-xs text-muted">
        Điểm ước tính theo tỉ lệ câu đúng; JLPT thật quy đổi điểm theo cách riêng. Đề này không có
        phần nghe.
      </p>
      <table className="mt-4 w-full text-sm">
        <tbody>
          {scores.byKind.map((k) => (
            <tr key={k.kind} className="border-b border-line">
              <td className="py-2 pr-2">{KIND_LABELS[k.kind]}</td>
              <td className="num py-2 text-right">
                {k.right} / {k.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onReview}
          className="min-h-11 rounded-control bg-primary px-4 font-semibold text-on-primary"
        >
          Xem lại bài
        </button>
        <button
          type="button"
          onClick={onBack}
          className="min-h-11 rounded-control border border-line px-4"
        >
          Về danh sách
        </button>
      </div>
    </div>
  );
}
