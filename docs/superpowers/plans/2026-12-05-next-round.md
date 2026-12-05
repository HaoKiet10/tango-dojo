# Next round: five improvements — Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (the user's usual choice, "Native") to implement this plan task by task.

**Goal:** five improvements, shipped one at a time in this order (smallest and safest first):
1. small leftovers
2. Thi thử list and results
3. JLPT practice in Tiến độ
4. 20 more Đọc hiểu passages
5. an N5 mock paper

**Tech stack:** React 19, TypeScript, Tailwind v4, Vitest + Testing Library, Playwright.

## Global constraints

- **UI and layout:**
  - UI text is Vietnamese + Japanese only.
  - Mobile first: no horizontal scroll at 360px, tap targets ≥ 44px.
  - Colour carries meaning only.
- **Practice stays random.** Nothing in this round schedules or reorders questions.
- **Content:**
  - Original only, never copied from official papers.
  - Every new passage and paper gets a native-teacher review before it ships (publish-then-fix).
  - The no-reuse test between practice and papers stays green.
- **Papers:** published papers are frozen; this round adds papers and never edits them.
- **Each task:**
  - tests first
  - `npm run check`, then `CI=1 npx playwright test --workers=2`
  - push to main, wait for CI, check live at 360px

---

### Task 1: Small leftovers

1. **The sound switch's screen-reader name** matches its visible text: "Đọc tiếng Nhật khi trả lời".
2. **The mouse wheel no longer changes the focused goal box.** A wheel event over the box blurs it first, so the page scrolls instead.
3. **The practice simulator (`npm run sim`, `simulate()`) works for the Đọc hiểu deck** instead of crashing. It uses the deck's own passages as its pool.
4. **Nộp bài pressed after time has run out** counts as "out of time", like the timer ending. The section's end time stays at the deadline, not the moment of the tap.
5. **The JLPT layout counts:** if jlpt.jp is back, check the N3/N4 counts in `mockLayout.ts`, and fix only what's wrong. Otherwise leave the "to re-check" note in place.

**Tests:**
- the switch's accessible name
- a wheel over the goal box doesn't change it
- `simulate()` on the reading deck
- `endSection` after the deadline records `"time"` at the deadline

### Task 2: Thi thử list and results

- **A paper in progress** shows its time left and section on its card, for example "Đang làm · Phần 1/2 · còn 18 phút". The time left updates while the list is open.
- **Past attempts per paper:**
  - The card shows how many times you took it and your best score, for example "Đã làm 2 lần · cao nhất 96/120".
  - A "Kết quả" button opens a list of every attempt: date, score and đạt / chưa đạt. Each one opens that attempt's results and review.
  - Results are already stored per attempt (`tango-dojo:mock-results`), so nothing new is stored.
- **Review filter:** the review gets a switch, `[ Tất cả | Câu sai ]`. Unanswered questions count as wrong. When nothing is wrong, the filter says so.

**Tests:**
- unit:
  - time-left text
  - attempts and best score per paper
  - the review filter shows only wrong and unanswered questions, then all again
- e2e: the list with an attempt in progress, and the history at 360px

### Task 3: JLPT practice in Tiến độ

- **A new section,** "Luyện đề JLPT · JLPT形式":
  - one bar per kind: 表記, ★, 言い換え, 用法, 文章の文法, 読解
  - same look as the deck bars: đã thuộc / đã gặp / total
  - N4 and N3 together, to keep it short
- **The weak list includes missed JLPT items.** They show the kind's label and the start of the question, not the full passage.

**Tests:**
- the bars count right after recorded answers
- a missed ★ item appears in the weak list with its kind label
- no layout overflow at 360px

### Task 4: 20 more Đọc hiểu passages

- **10 N4 and 10 N3 passages,** taking the Đọc hiểu deck from 20 to 40.
- **The same shape as the existing ones:**
  - short notices and emails, essays and information-search notices
  - 1–3 questions each
  - Vietnamese explanations
- **Review:** a fresh native-teacher review checks one defensible answer, natural Japanese, level fit and the arithmetic. Its must-fix and should-fix findings are fixed before shipping.

**Tests:**
- the pinned counts go up
- the no-reuse test stays green
- the JLPT item checks still pass

### Task 5: N5 mock paper

- **Layout:** add N5 to `LAYOUT`, the paper type (level 5) and scoring. Scoring is one part, 言語知識・読解, out of 120, with a minimum of 38 and a pass mark of 80.
- **Counts used:**
  - 文字・語彙: 20 minutes
    - 漢字読み 7
    - 表記 5
    - 文脈規定 6
    - 言い換え類義 3
  - 文法・読解: 40 minutes
    - 文法形式 9
    - ★ 4
    - 文章の文法 4
    - 短文 2
    - 中文 2
    - 情報検索 1
  - That's 43 questions. These are the post-2020 counts as best known. I couldn't confirm them because jlpt.jp is down, so `mockLayout.ts` gets a "to re-check" note.
- **The paper:** N5 · Đề 1, original, with Vietnamese explanations and a native-teacher review. It's listed first, then N4 and N3.

**Tests:**
- `validatePaper` against the N5 layout
- N5 scoring: pass at 80 with both minimums met
- the no-reuse test
- e2e: start the N5 paper, timer and layout at 360px

## Review focus

1. **Old saved attempts and results** from before Task 2 still load, show and review correctly.
2. **An attempt left open past its deadline:** the list shows it ended, not a negative time.
3. **The Tiến độ JLPT bars** with no JLPT answers yet show 0 and don't break.
4. **The new passages and the N5 paper** have exactly one defensible answer per question.
5. **The N5 paper on a phone,** with the frame layout: the timer stays visible and nothing overflows.
