import { goalDays, nextRank, rankFor, stampGrid, streak, type DayRecord } from "../lib/days";
import { Stamp } from "./Stamp";

const WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const short = (day: string) => {
  const [, m, d] = day.split("-");
  return `${d}/${m}`;
};

/** Tiến độ: rank, goal days, streak and the last weeks of stamps. */
export function StampCard({ log, now }: { log: DayRecord[]; now: number }) {
  const total = goalDays(log);
  const rank = rankFor(total);
  const next = nextRank(total);
  const grid = stampGrid(log, now);
  return (
    <section className="mt-2">
      <div data-testid="goal-summary" className="mb-2 text-sm">
        <p className="m-0">
          <b className="font-semibold">{rank ? `${rank.ja} (${rank.vi})` : "Chưa có cấp"}</b>
          <span className="num text-muted">
            {" "}
            · {total} ngày đạt mục tiêu · 🔥 {streak(log, now)} ngày
          </span>
        </p>
        {next && (
          <p className="num m-0 mt-0.5 text-muted">
            Còn {next.from - total} ngày nữa lên {next.ja}
          </p>
        )}
      </div>
      <div
        data-testid="stamp-card"
        className="inline-grid grid-cols-7 gap-1 rounded-card border border-line bg-surface p-3"
      >
        {WEEKDAYS.map((w) => (
          <span key={w} aria-hidden="true" className="text-center text-xs text-muted">
            {w}
          </span>
        ))}
        {grid.flat().map((c) => (
          <span
            key={c.day}
            data-testid="stamp-cell"
            data-today={c.today || undefined}
            role="img"
            aria-label={`${short(c.day)}: ${c.stamp ?? (c.future ? "chưa tới" : "chưa đạt")}${c.today ? " (hôm nay)" : ""}`}
            className={`flex h-9 w-9 items-center justify-center rounded-full ${c.today ? "outline-2 outline-offset-1 outline-ink" : ""}`}
          >
            {c.stamp ? (
              <span aria-hidden="true">
                <Stamp kanji={c.stamp} />
              </span>
            ) : (
              <span
                aria-hidden="true"
                className={`block h-8 w-8 rounded-full border ${c.future ? "border-dashed border-line opacity-50" : "border-line"}`}
              />
            )}
          </span>
        ))}
      </div>
    </section>
  );
}
