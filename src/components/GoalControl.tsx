import { useRef, useState } from "react";
import { clampGoal, GOAL_CHOICES, GOAL_MAX, GOAL_MIN, GOAL_STEP } from "../lib/tuning";

/** The daily goal: one-tap presets, or any number 5–200 with − / + (steps of 5) or typed. */
export function GoalControl({ goal, onChange }: { goal: number; onChange: (g: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null); // what's being typed, until it's applied
  const dropDraft = useRef(false); // the wheel left the box: forget the half-typed number
  const set = (g: number) => {
    setDraft(null);
    onChange(clampGoal(g));
  };
  const apply = () => {
    if (dropDraft.current) {
      dropDraft.current = false;
      setDraft(null);
      return;
    }
    if (draft === null) return;
    const n = Number(draft);
    if (draft.trim() === "" || !Number.isFinite(n)) setDraft(null);
    else set(n);
  };
  const down = Math.ceil(goal / GOAL_STEP) * GOAL_STEP - GOAL_STEP;
  const up = Math.floor(goal / GOAL_STEP) * GOAL_STEP + GOAL_STEP;
  const btn =
    "min-h-11 min-w-11 rounded-control border border-line px-3 text-base disabled:opacity-40";
  return (
    <div>
      <div role="group" aria-label="Mục tiêu mỗi ngày" className="flex flex-wrap gap-2">
        {GOAL_CHOICES.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={goal === g}
            onClick={() => set(g)}
            className={`${btn} ${goal === g ? "bg-active font-semibold" : ""}`}
          >
            {g} câu
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          aria-label="Giảm"
          onClick={() => set(down)}
          disabled={goal <= GOAL_MIN}
          className={btn}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          aria-label="Số câu mỗi ngày"
          min={GOAL_MIN}
          max={GOAL_MAX}
          step={1}
          value={draft ?? String(goal)}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={apply}
          onKeyDown={(e) => {
            if (e.key === "Enter") apply();
          }}
          // A wheel over a focused number box would change the goal: leave the box (dropping a half-typed number) so the page scrolls instead.
          onWheel={(e) => {
            if (document.activeElement !== e.currentTarget) return;
            dropDraft.current = true;
            e.currentTarget.blur();
          }}
          className="num min-h-11 w-20 rounded-control border-2 border-line bg-surface px-2 text-center text-lg outline-none focus:border-ink"
        />
        <button
          type="button"
          aria-label="Tăng"
          onClick={() => set(up)}
          disabled={goal >= GOAL_MAX}
          className={btn}
        >
          +
        </button>
        <span className="text-sm text-muted">
          câu mỗi ngày ({GOAL_MIN}–{GOAL_MAX})
        </span>
      </div>
    </div>
  );
}
