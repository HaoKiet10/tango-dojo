import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const WIDE = "(min-width: 640px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia?.(WIDE);
  m?.addEventListener("change", cb);
  return () => m?.removeEventListener("change", cb);
};
const isWide = () => window.matchMedia?.(WIDE).matches ?? true;

/** Verdict + explanation + the Next button. On phones the button goes in the frame's own row above the tab bar. */
export function AnswerPanel({
  correct,
  onNext,
  children,
}: {
  correct: boolean;
  onNext: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
    const show = () => ref.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    const frame = requestAnimationFrame(show);
    button.current?.focus({ preventScroll: true });
    // The page can still grow after that scroll (a Japanese font arriving late) and push Next off the screen:
    // follow it until the learner scrolls or presses something themself.
    const page = ref.current?.parentElement;
    const grown = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(show);
    if (page) grown?.observe(page);
    const stop = () => grown?.disconnect();
    const own = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    for (const e of own) window.addEventListener(e, stop, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      stop();
      for (const e of own) window.removeEventListener(e, stop);
    };
  }, []);
  // A second tap or Enter right after answering must not skip the explanation unseen.
  const next = () => {
    if (Date.now() - shownAt.current >= 300) onNext();
  };
  const wide = useSyncExternalStore(subscribe, isWide, () => true);
  const slot = wide ? null : document.getElementById("next-slot");
  const bar = (
    <div className={slot ? "border-t border-line bg-ground px-4 py-2" : "mt-4 flex justify-end"}>
      <button
        ref={button}
        type="button"
        data-testid="next-button"
        onClick={next}
        className="min-h-12 w-full rounded-control bg-primary px-6 text-base font-semibold text-on-primary active:scale-[0.98] sm:w-auto"
      >
        Tiếp 次へ →
      </button>
    </div>
  );
  return (
    <div
      ref={ref}
      aria-live="polite"
      className={`mt-4 scroll-mb-4 rounded-card border p-4 ${correct ? "border-positive/40 bg-positive-bg" : "border-negative/40 bg-negative-bg"}`}
    >
      <p
        data-testid="verdict"
        className={`m-0 mb-2 text-sm font-semibold ${correct ? "text-positive" : "text-negative"}`}
      >
        {correct ? "正解！ Chính xác!" : "残念… Chưa đúng."}
      </p>
      <div className="text-ink">{children}</div>
      {slot ? createPortal(bar, slot) : bar}
    </div>
  );
}
