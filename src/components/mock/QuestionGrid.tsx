/** Jump to any question. Answered, flagged and current differ by mark and outline, not colour. */
export function QuestionGrid({
  ids,
  answered,
  flags,
  current,
  onPick,
}: {
  ids: string[];
  answered: Set<string>;
  flags: string[];
  current: number;
  onPick: (i: number) => void;
}) {
  return (
    <div data-testid="mock-grid" className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
      {ids.map((id, i) => {
        const done = answered.has(id);
        const flagged = flags.includes(id);
        const label = `Câu ${i + 1}: ${done ? "đã làm" : "chưa làm"}${flagged ? ", đánh dấu" : ""}`;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-current={i === current ? "true" : undefined}
            onClick={() => onPick(i)}
            className={`num flex min-h-11 flex-col items-center justify-center rounded-control border text-sm ${
              done ? "border-ink bg-active font-semibold" : "border-dashed border-line"
            } ${i === current ? "outline-2 outline-offset-2 outline-ink" : ""}`}
          >
            <span>{i + 1}</span>
            <span aria-hidden="true" className="text-xs leading-none">
              {done ? "✓" : ""}
              {flagged ? "⚑" : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}
