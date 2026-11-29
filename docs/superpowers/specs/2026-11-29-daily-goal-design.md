# Tango Dojo — Daily goal, stamp card and dojo ranks

Date: 2026-11-29 · Status: awaiting approval

## Intent

The user practises most days on a phone. They want a **daily goal with rewards**: a reason to come back tomorrow, and something that grows as they keep going. The reward was left to me; the user approved the stamp card + dojo ranks below.

Practice itself stays exactly as it is: random, with the 12-question gap. Nothing here changes what gets asked.

## Goals

- A daily goal of answers, chosen in settings: 10, 20 or 40 (default 20).
- **Chuỗi ngày:** the number of days in a row the goal was met.
- **Stamp card (スタンプカード):** each goal day earns a stamp showing one kanji the user answered right that day.
- **Dojo rank (級 → 段):** rises with the *total* number of goal days, never goes down.
- A visible moment when the goal is reached.

## Non-goals

These were offered and the user declined them for this round:
- daily review / spaced repetition
- a review session
- backup export/import

Also out: phone install and offline mode, kana-page answers counting towards the goal, and stamps for days before this ships (there is no per-day history to build them from).

## Anti-goals

These would make it a failure even if it works:
- **A reward that can be lost.** Missing a day resets the streak only; rank and stamps stay.
- **Anything that auto-advances or hides the explanation.** The celebration sits inside the answer panel, which still waits for Tiếp.
- **Nagging.** No pop-ups or reminders; the goal bar is all.

## Approach

**Chosen: a daily log** in browser storage. It holds one record per day practised, and the streak, total goal days, rank and stamp card are all computed from it.

Considered and dropped:
- **Deriving from existing progress:** it only stores each word's *last* time seen, so there are no per-day counts.
- **Running counters only:** enough for a number, but there's no stamp card and nothing to check the streak against.

## Design

**Storage.** Key `tango-dojo:days`. It holds a list of `{ day: "YYYY-M-D", answers: number, stamp?: string }`:
- `day` uses the existing `dayOf()`; a day ends at local midnight.
- A day is a **goal day** when `answers ≥ goal` was reached that day. The goal in force at the time decides; the result is stored as the presence of `stamp`, so changing the goal later never rewrites history.
- Bad or missing data loads as an empty log, as with the other stores.

**Counting.** Every answered item adds 1, the same as the đúng line. A Kéo nối round adds 5, and Không biết counts too. Only the Luyện tập page counts.

**The stamp kanji.** When the goal is reached, one kanji is drawn at random from the items answered right that day:
- a kanji card gives its kanji
- a vocab word gives one of its kanji characters
- grammar items and kana-only words give nothing

If that leaves nothing, the stamp is 道. The page keeps the day's right answers in memory and in the day record until the stamp is drawn.

**Streak.** The run of consecutive goal days ending today, or ending yesterday if today's goal isn't met yet.

**Rank.** From the total number of goal days, with thresholds in `tuning.ts` (`RANKS`):

| Goal days | Rank |
|---|---|
| 1 | 10級 |
| 3 | 9級 |
| 6 | 8級 |
| 10 | 7級 |
| 15 | 6級 |
| 21 | 5級 |
| 28 | 4級 |
| 36 | 3級 |
| 47 | 2級 |
| 60 | 1級 |
| 100 | 初段 |
| 200 | 二段 |
| 365 | 三段 |

Before day 1 the label is "Chưa có cấp". The rank shows with its Vietnamese reading where it's spelled out: 8級 (cấp 8), 初段 (nhất đẳng).

**Settings.** A "Mục tiêu mỗi ngày" Segmented with 10 / 20 / 40, stored in `Settings.goal`. A missing or invalid stored value loads as 20.

**Luyện tập.** A goal bar sits between the settings summary and the question:
```
Mục tiêu 12 / 20  ▓▓▓▓▓▓░░░░   🔥 5 ngày · 8級
```
Once the goal is met, the bar shows the day's stamp in place of the progress bar. It's one line, and it fits a 360px screen.

**The moment.** When an answer brings the day's count to the goal, the answer panel shows a small card:
- the stamp pressing on (a short scale-and-settle animation; none under `prefers-reduced-motion`)
- "Đạt mục tiêu hôm nay! · 今日の目標達成"
- and, if the rank rose, "Lên 7級!"

Flashcards skip the panel, so for them the goal bar shows the stamp. It appears once per day.

**Tiến độ.** A new section sits above the bars:
- The rank, goal-day total and current streak.
- A stamp card of the last 8 weeks, one row per week, Monday first.
  - A goal day shows its stamp; any other day is an empty circle.
  - Today is outlined.
- Phones get 7 columns of ≥ 36px circles.

**Colour.** Stamps use the existing `seal` token (the vermilion of the 道 logo, already meaning "mark / hanko"), so the colour rule holds. The streak and progress bar use ink/muted.

**Tuning.** `DEFAULT_GOAL`, `GOAL_CHOICES`, `RANKS`, `STAMP_WEEKS` and `FALLBACK_STAMP` go in `src/lib/tuning.ts` with comments, and docs/how-picking-works.md gets a short section on them.

## Testing

**Unit tests:**
- log load/save and bad data
- counting and goal reached once per day
- streak across a gap, and with today unmet
- rank thresholds
- stamp kanji choice and fallback
- settings default and bad stored goal
- goal bar text
- the celebration shown exactly when the goal is crossed
- the stamp card grid for the last 8 weeks

**Playwright** (all 6 projects):
- the goal bar and stamp card fit with no horizontal scroll
- tap targets of the new settings chips are ≥ 36px, like the other settings chips
- reaching a goal of 10 shows the celebration and still waits for Tiếp

## Left to the builder

- Exact animation timing.
- Component split.
- How the day's right answers are kept until the stamp is drawn.
