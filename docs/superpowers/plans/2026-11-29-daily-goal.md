# Daily goal, stamp card and dojo ranks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A daily answer goal on Luyện tập, a day streak, a stamp card of kanji learned on goal days, and dojo ranks that rise with total goal days.

**Architecture:**
- **Day log:** one pure module, `src/lib/days.ts`, keeps the log (one record per day) in localStorage and computes the streak, rank and stamp grid from it.
- **Practice page:** `PracticePage` records answers into today's record and shows `GoalBar` plus a `GoalReached` card in the answer panel.
- **Progress page:** `ProgressPage` gets a `StampCard` section.
- **Numbers:** they live in `tuning.ts`.

**Tech Stack:** React 19, TypeScript, Tailwind v4, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-29-daily-goal-design.md`

## Global Constraints

**UI and behaviour:**
- UI text is Vietnamese + Japanese only, no English.
- Never auto-advance: the answer panel still waits for Tiếp.
- No horizontal scroll at 360px.
- Settings chips are ≥ 36px (min-h-9); other tap targets are ≥ 44px.

**Colour:** colour carries meaning only. Stamps use `seal` (`text-seal` / `border-seal` / `bg-seal`); the streak and progress bar use ink, muted and active.

**Storage:**
- Storage access goes through the guarded `readJson` / `writeJson` pattern in `progress.ts`. Blocked or corrupt storage → empty log, and the app keeps working.
- A day is `dayOf(now)` from `progress.ts` (local midnight).

**Process:** `npm run check` and `npm run e2e` must pass before pushing to main.

## Review Focus

1. **Midnight while the page is open.** The first answer after midnight starts a new day record; it doesn't add to yesterday's.
2. **The goal changes after today's goal was reached.** The stamp stays and the celebration doesn't repeat. Raising the goal above today's count after a stamp doesn't remove the stamp.
3. **A Kéo nối round crosses the goal** (e.g. 18 + 5 with goal 20). The celebration shows once, on that round's panel.
4. **A day with only grammar or kana-only words right** gets the stamp 道.
5. **Flashcards (no answer panel) cross the goal.** The goal bar shows the stamp, and no panel is forced open.

---

### Task 1: Day log, streak, rank and stamp grid (`src/lib/days.ts`)

**Files:**
- Create: `src/lib/days.ts`, `src/lib/days.test.ts`
- Modify: `src/lib/tuning.ts` (add the goal section)

**Interfaces:**
- **Produces:**
  - `interface DayRecord { day: string; answers: number; kanji: string[]; stamp?: string }`. `kanji` is the unique Han characters from right answers that day, kept until a stamp is drawn.
  - `loadDays(storage?): DayRecord[]`, `saveDays(log, storage?): void`. Key `tango-dojo:days`. Records are sorted by date; `kanji` is emptied once the day's stamp is drawn, so old records stay `{day, answers, stamp}`.
  - `kanjiOf(item: Item): string[]`. Han characters (`/\p{Script=Han}/u`) of `item.prompt` for kanji, of `item.word` for vocab, and `[]` for grammar.
  - `recordAnswers(log, opts: { now: number; answered: number; rightKanji: string[]; goal: number; rand: Rand }): { log: DayRecord[]; reached: boolean; stamp?: string; rankUp?: Rank }`. `reached` is true only on the call that first makes `answers ≥ goal` for a day without a stamp.
  - `goalDays(log): number`, `streak(log, now): number`, `rankFor(goalDays): Rank | undefined` with `type Rank = { ja: string; vi: string; from: number }`.
  - `stampGrid(log, now, weeks = STAMP_WEEKS): { day: string; stamp?: string; today: boolean; future: boolean }[][]`. Rows are weeks, Monday first, and the last row contains today.
  - `today(log, now): DayRecord | undefined`.
- **tuning.ts adds:**
  - `DEFAULT_GOAL = 20`
  - `GOAL_CHOICES = [10, 20, 40] as const`
  - `STAMP_WEEKS = 8`
  - `FALLBACK_STAMP = "道"`
  - `RANKS: Rank[]` — the 13 rows of the spec table, with vi "cấp 10" … "cấp 1", "nhất đẳng", "nhị đẳng", "tam đẳng".

- [ ] **Step 1: Write the failing tests** in `src/lib/days.test.ts`. Use a fake storage like `progress.test.ts` and fixed `new Date(2026, 10, d, h).getTime()` times:
  - `loadDays` returns `[]` for missing, corrupt (`"{oops"`) and non-array data, and round-trips a saved log.
  - `kanjiOf`:
    - the kanji item for 会 → `["会"]`
    - vocab 会社 → `["会","社"]`
    - vocab こわい → `[]`
    - a grammar item → `[]`
  - `recordAnswers`, goal 20:
    - 19 answers → `reached false`, no stamp
    - +1 → `reached true`, stamp ∈ the day's right kanji
    - +5 more → `reached false`, same stamp
  - `recordAnswers` with no right kanji that day → stamp `"道"`.
  - Midnight: answers at 23:59 and then 00:01 make two records; the second starts at `answers: 1`.
  - Streak:
    - stamps on Nov 5, 6, 7 → `streak` at Nov 7 noon is 3
    - at Nov 8 noon (no stamp yet) still 3
    - at Nov 9 → 0
    - a gap on Nov 6 → 1
  - `rankFor`:
    - 0 → undefined
    - 1 → 10級
    - 2 → 10級
    - 3 → 9級
    - 60 → 1級
    - 100 → 初段
    - 365 → 三段
  - `recordAnswers` returns `rankUp` 9級 on the 3rd goal day and no `rankUp` on the 4th.
  - `stampGrid` on Wed 2026-11-11 (8 weeks):
    - 8 rows of 7 cells
    - the first cell of each row is a Monday
    - the today cell is in the last row
    - the cells after today are `future`
    - stamped days carry their stamp

- [ ] **Step 2: Run** `npx vitest run src/lib/days.test.ts`. Expected: FAIL, "Failed to resolve import ./days".
- [ ] **Step 3: Implement `days.ts` and the tuning additions.** Date maths uses `new Date(y, m-1, d)` from the `day` string, and comparisons use `dayOf`. Stamp draw: `kanji[Math.floor(rand() * kanji.length)]` or `FALLBACK_STAMP`.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** "Day log: goal days, streak, ranks and stamp grid".

### Task 2: Goal setting

**Files:**
- Modify: `src/lib/progress.ts`, `src/components/SettingsControls.tsx`, `src/components/labels.ts`
- Test: `src/lib/progress.test.ts`, `src/components/Settings.test.tsx`

**Interfaces:**
- **Consumes:** `DEFAULT_GOAL`, `GOAL_CHOICES`.
- **Produces:** `Settings.goal: number`. `DEFAULT_SETTINGS.goal = DEFAULT_GOAL`, and `loadSettings` keeps a stored goal only if it is in `GOAL_CHOICES`.

- [ ] **Step 1: Failing tests:**
  - `loadSettings` with `{goal: 40}` → 40; with `{goal: 7}`, `{goal: "x"}` or nothing → 20.
  - In Settings.test, the sheet has a group "Mục tiêu mỗi ngày" with buttons 10 / 20 / 40. Clicking 40 stores `goal: 40`.
- [ ] **Step 2: Run** `npx vitest run src/lib/progress.test.ts src/components/Settings.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.** A `Segmented` labelled "Mục tiêu mỗi ngày", with options `GOAL_CHOICES` shown as "10 câu", "20 câu", "40 câu". It goes in the same row as level and sound.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** "Settings: daily goal 10 / 20 / 40".

### Task 3: Goal bar and the goal-reached moment on Luyện tập

**Files:**
- Create: `src/components/GoalBar.tsx`, `src/components/GoalReached.tsx`
- Modify: `src/pages/PracticePage.tsx`, `src/index.css` (stamp keyframes + reduced-motion rule)
- Test: `src/pages/PracticePage.test.tsx`

**Interfaces:**
- **Consumes:** everything Task 1 produces, plus `Settings.goal`.
- **Produces:**
  - `GoalBar({ record?: DayRecord; goal: number; streak: number; rank?: Rank })` with `data-testid="goal-bar"`.
    - Not reached: text "Mục tiêu {n} / {goal}", plus a progress bar (`role="progressbar"`, aria-valuenow/max).
    - Reached: the stamp (`data-testid="stamp"`) and "Đạt mục tiêu".
    - Always: "🔥 {streak} ngày" and the rank `ja`, or "Chưa có cấp".
  - `GoalReached({ stamp: string; rankUp?: Rank })` with `data-testid="goal-reached"`, rendered inside `AnswerPanel` above the explanation:
    - the stamp
    - "Đạt mục tiêu hôm nay! · 今日の目標達成"
    - "Lên {ja} ({vi})!" when `rankUp`
- **PracticePage:**
  - Holds `days` state from `loadDays()`.
  - In `onAnswer`, calls `recordAnswers` with `answered = r.results.length` and the `rightKanji` of the correct results, then saves.
  - When `reached`, it keeps `{stamp, rankUp}` in the answer state so the panel shows `GoalReached`. With `skipPanel` (flashcards) it shows nothing extra; the goal bar already shows the stamp.

- [ ] **Step 1: Failing tests** (goal 10 via `renderPractice({ mode: "choice", goal: 10 })`):
  - The goal bar shows "Mục tiêu 0 / 10" and "🔥 0 ngày".
  - After answering 1 question, "Mục tiêu 1 / 10".
  - Answering 10 questions with Không biết:
    - The 10th panel shows `goal-reached` with stamp 道 (no right answers) and "Lên 10級 (cấp 10)!".
    - The panel still has `next-button`.
    - The goal bar shows `stamp` and "🔥 1 ngày".
  - The 11th answer shows no `goal-reached`.
  - A remount keeps "Đạt mục tiêu" (from storage).
  - Cards mode crossing the goal: no panel, and the goal bar shows `stamp`.
- [ ] **Step 2: Run** `npx vitest run src/pages/PracticePage.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.**
  - GoalBar is one row at 360px: a flex-wrap row with text-sm.
  - The stamp is a 32px circle, `border-2 border-seal text-seal font-jp`.
  - In GoalReached the stamp is 56px, with a `stamp-in` keyframe (scale 1.4→1, opacity 0→1, 350ms) disabled under `prefers-reduced-motion`.
- [ ] **Step 4: Run** `npm run check`. Expected: all pass.
- [ ] **Step 5: Commit** "Practice: daily goal bar and stamp on reaching it".

### Task 4: Stamp card and rank on Tiến độ

**Files:**
- Create: `src/components/StampCard.tsx`
- Modify: `src/pages/ProgressPage.tsx`
- Test: `src/pages/ProgressPage.test.tsx`

**Interfaces:**
- **Consumes:** `loadDays`, `stampGrid`, `goalDays`, `streak`, `rankFor`.
- **Produces:** a section titled "Mục tiêu mỗi ngày · スタンプカード" above "Bạn đã thuộc bao nhiêu", containing:
  - A line "{rank ja} ({vi}) · {n} ngày đạt mục tiêu · 🔥 {streak} ngày", or "Chưa có cấp".
  - The next rank: "Còn {k} ngày nữa lên {ja}".
  - A grid with `data-testid="stamp-card"`:
    - weekday header T2…CN
    - each cell `data-testid="stamp-cell"` with `aria-label="{d/m}: {stamp | chưa đạt}"`
    - today marked with `data-today`
    - future cells empty and faint

- [ ] **Step 1: Failing tests.** Seed `tango-dojo:days` with 3 stamped consecutive days ending today, then check:
  - "9級"
  - "3 ngày đạt mục tiêu"
  - "🔥 3 ngày"
  - 56 `stamp-cell`s
  - 3 of them containing their stamps
  - one `data-today`
  - "Còn 3 ngày nữa lên 8級"
  - With an empty log: "Chưa có cấp".
- [ ] **Step 2: Run** `npx vitest run src/pages/ProgressPage.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.** A 7-column grid with `gap-1`; cells `aspect-square min-w-9 rounded-full`, with a stamp `border-2 border-seal text-seal` or an empty `border border-line`. It must fit 360px: 7 × 36 + 6 × 4 = 276px.
- [ ] **Step 4: Run** `npm run check`. Expected: PASS.
- [ ] **Step 5: Commit** "Tiến độ: stamp card and dojo rank".

### Task 5: Browser checks, docs, ship

**Files:**
- Modify: `tests/e2e/layout.spec.ts`, `tests/e2e/helpers.ts` (TestSettings accepts `goal`), `README.md`, `docs/how-picking-works.md` (a "Daily goal and ranks" section listing the new tuning numbers)
- Memory: `project-japanese-practice.md`

- [ ] **Step 1: Add e2e tests:**
  - Practice with `goal: 10`: answer 10 vocab choice questions with Không biết. Then check:
    - `goal-reached` is visible
    - no horizontal overflow
    - `next-button` is reachable
    - after 1.2s the panel is still there
  - Tiến độ:
    - the stamp card has no horizontal overflow
    - `expectTapTargets` is not required (cells aren't buttons)
  - Settings: add the goal chips to the 36px chip check.
- [ ] **Step 2: Run** `npm run e2e`. Expected: all pass in all 6 projects.
- [ ] **Step 3:** Update the README "Các dạng bài luyện" notes with the goal, stamps and ranks, and the docs section.
- [ ] **Step 4:** Run `npm run check && npm run e2e`, then commit "Daily goal: browser checks and docs", push to main and wait for CI to succeed.
