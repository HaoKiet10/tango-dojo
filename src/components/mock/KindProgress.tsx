import type { MockKind } from "../../data/mock/types";
import type { MockResult } from "../../lib/mock";
import { KIND_LABELS } from "./kindLabels";

type Score = { right: number; total: number };
const show = (s: Score | undefined) => (s ? `${s.right}/${s.total}` : "–");
const rate = (s: Score) => s.right / s.total;

/**
 * "Theo dạng câu": per question type, the first attempt's score and the latest one's (results oldest first).
 * The latest is green when the share right went up, red when it went down.
 */
export function KindProgress({ results }: { results: MockResult[] }) {
  if (results.length === 0) return null;
  const first = results[0].scores.byKind;
  const latest = results[results.length - 1].scores.byKind;
  const kinds: MockKind[] = [
    ...new Set([...latest.map((k) => k.kind), ...first.map((k) => k.kind)]),
  ];
  const one = results.length === 1;
  return (
    <section className="mt-4">
      <h3 className="m-0 mb-2 text-sm font-semibold">Theo dạng câu</h3>
      <ul className="m-0 grid list-none gap-1 p-0 text-sm">
        {kinds.map((kind) => {
          const a = first.find((k) => k.kind === kind);
          const b = latest.find((k) => k.kind === kind);
          const comparable = !one && a && b && a.total > 0 && b.total > 0;
          const tone = comparable
            ? rate(b) > rate(a)
              ? "text-positive"
              : rate(b) < rate(a)
                ? "text-negative"
                : ""
            : "";
          return (
            <li
              key={kind}
              data-testid="kind-row"
              className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line py-2"
            >
              <span className="min-w-0">{KIND_LABELS[kind]}</span>
              <span className="num whitespace-nowrap">
                {one ? (
                  show(b)
                ) : (
                  <>
                    {show(a)} → <span className={tone}>{show(b)}</span>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
