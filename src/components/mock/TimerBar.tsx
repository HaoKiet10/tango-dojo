const mmss = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/** The section clock, pinned to the top while scrolling. */
export function TimerBar({
  left,
  section,
  position,
  total,
}: {
  left: number;
  section: string;
  position: number;
  total: number;
}) {
  return (
    <div
      data-testid="mock-timer"
      role="timer"
      aria-live="off"
      className="sticky top-0 z-20 -mx-4 flex min-h-11 items-center justify-between border-b border-line bg-ground/95 px-4 text-sm sm:mx-0 sm:rounded-card sm:border"
    >
      <span className="text-muted">
        {section} · Câu {position + 1} / {total}
      </span>
      <span className="num font-semibold">Còn {mmss(left)}</span>
    </div>
  );
}
