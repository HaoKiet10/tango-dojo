import type { DayRecord, Rank } from "../lib/days";
import { Stamp } from "./Stamp";

/** Today's goal, the day streak and the rank, in one line above the question. */
export function GoalBar({
  record,
  goal,
  streak,
  rank,
}: {
  record?: DayRecord;
  goal: number;
  streak: number;
  rank?: Rank;
}) {
  const answers = record?.answers ?? 0;
  return (
    <div
      data-testid="goal-bar"
      className="mt-3 flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-card border border-line bg-surface px-4 py-2 text-sm"
    >
      {record?.stamp ? (
        <span className="flex items-center gap-2 font-semibold">
          <Stamp kanji={record.stamp} /> Đạt mục tiêu
        </span>
      ) : (
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <span className="num whitespace-nowrap">
            Mục tiêu {Math.min(answers, goal)} / {goal}
          </span>
          <span
            role="progressbar"
            aria-label="Mục tiêu hôm nay"
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={Math.min(answers, goal)}
            className="block h-2 min-w-16 flex-1 overflow-hidden rounded-full bg-active"
          >
            <i
              className="block h-full bg-ink"
              style={{ width: `${Math.min(100, (answers / goal) * 100)}%` }}
            />
          </span>
        </span>
      )}
      <span className="num ml-auto whitespace-nowrap text-muted">
        🔥 {streak} ngày · {rank ? rank.ja : "Chưa có cấp"}
      </span>
    </div>
  );
}
