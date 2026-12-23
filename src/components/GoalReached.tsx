import type { Rank } from "../lib/days";
import { Stamp } from "./Stamp";

/** Shown once, in the answer panel, on the answer that reaches today's goal. */
export function GoalReached({ stamp, rankUp }: { stamp: string; rankUp?: Rank }) {
  return (
    <div
      data-testid="goal-reached"
      className="mb-3 flex items-center gap-3 rounded-card border border-line bg-surface p-3"
    >
      <Stamp kanji={stamp} size="lg" press />
      <div className="text-sm">
        <p className="m-0 font-semibold">Đạt mục tiêu hôm nay! · 今日の目標達成</p>
        {rankUp && (
          <p className="m-0 mt-0.5 text-muted">
            Lên {rankUp.ja} ({rankUp.vi})!
          </p>
        )}
      </div>
    </div>
  );
}
