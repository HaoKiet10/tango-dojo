# Thi thử (stage 1): timed mock test engine + N4 paper — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A "Thi thử" tab where the user takes a full-size, timed, original N4 mock paper (言語知識 + 読解, no listening), resumes it after a refresh, and gets estimated section scores and a full review.

**Architecture:**
- **Data:** paper data under `src/data/mock/`, typed and validated by `validatePaper()`.
- **Engine:** the attempt engine `src/lib/mock.ts` is pure functions over an `Attempt` object kept in localStorage. Time is always computed as deadline − now.
- **UI:** `MockPage` is a small state machine (list → intro → questions → time-up → results → review), driven by the saved attempt.
- **Navigation:** a fifth tab.

**Tech Stack:** React 19, TypeScript, Tailwind v4, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-29-jlpt-format-design.md`. This plan is spec stage 1 only. Stages 2–4 (the N3 paper, 表記/★ practice, the other written practice) get their own plans.

## Global Constraints

**UI and colour:**
- UI text is Vietnamese + Japanese only, no English.
- Colour carries meaning only. Grid states differ by shape and text, not colour alone, and right/wrong colours appear only in results and review.
- No horizontal scroll at 360px, and tap targets are ≥ 44px.

**Test behaviour:**
- No answers, explanations or right/wrong marks during a test.
- Time-up ends answering, and the "Hết giờ" screen waits for the user's tap.

**Storage:**
- It goes through the guarded `readJson` / `writeJson` / `store` in `progress.ts`.
- Corrupt data reads as "no attempt" or "no results", and the app keeps working.
- Answers are stored by question id.

**Content:**
- Paper content is original, never copied from official materials.
- It never reuses practice text (vocab and grammar sentences), in either direction.

**Process:** `npm run check` and `npm run e2e` pass before every push to main. Publish, then fix: doubtful questions are listed for the user.

## Review Focus

1. **The deadline passes while the tab is closed.** On reopening, the section shows "Hết giờ" with the saved answers, and no further answer is accepted.
2. **A refresh mid-section** keeps the answers, flags, section and position. A refresh on the intro screen doesn't start the clock.
3. **An answer clicked after the deadline but before the next timer tick** is rejected: the time is checked at click time, not only by the ticking display.
4. **Blocked storage** (a private mode that throws): the test still runs in memory, and nothing crashes.
5. **An attempt saved for a paper id that no longer exists** shows "Đề đã bị thay" and can be cleared. It doesn't crash the list.

---

### Task 1: Paper types, layout and validation

**Files:**
- Create: `src/data/mock/types.ts`, `src/data/mock/index.ts` (exports `MOCK_PAPERS: MockPaper[]`, empty for now), `src/lib/mockLayout.ts`, `src/lib/mockLayout.test.ts`, `src/test/mockFixture.ts`

**Interfaces:**
- **Produces, in `types.ts`:**
  - `MockKind = "kanji-reading" | "hyouki" | "bunmyaku" | "iikae" | "youhou" | "grammar-form" | "star" | "bunshou" | "short" | "medium" | "long" | "info"`
  - `MockQuestion { id: string; prompt: string; options: [string, string, string, string]; answer: 0 | 1 | 2 | 3; vi: string }`
  - `MockPassage { id: string; text: string; questions: MockQuestion[] }`
  - `MockPart { kind: MockKind; instructions: string; questions?: MockQuestion[]; passages?: MockPassage[] }`
  - `MockSection { id: "moji" | "bunpou-dokkai"; minutes: number; parts: MockPart[] }`
  - `MockPaper { id: string; level: 4 | 3; title: string; sections: MockSection[] }`
- **Produces, in `mockLayout.ts`:**
  - `LAYOUT: Record<4 | 3, { moji: { minutes: number; counts: Partial<Record<MockKind, number>> }; "bunpou-dokkai": { … } }>` with the spec table's values.
  - `questionsOf(section | paper): { q: MockQuestion; kind: MockKind; passage?: MockPassage }[]` in paper order.
  - `validatePaper(paper): string[]` returns a list of problems, empty when the paper is valid.
- **Produces, in `src/test/mockFixture.ts`:** `fixturePaper()`, a tiny valid paper (`id: "test-1"`, level 4, two sections of 1 minute, 4 questions including one passage) for engine and UI tests. It bypasses the LAYOUT counts via `validatePaper(paper, { layout: false })`.

- [ ] **Step 1: Failing tests.** `validatePaper` reports each of these:
  - section minutes ≠ LAYOUT
  - a count per kind ≠ LAYOUT (with `layout: true`)
  - duplicate options
  - `answer` out of range
  - empty `vi`
  - an unclosed `［`
  - duplicate question ids
  - `star` prompts without exactly one `★`

  It returns `[]` for the fixture with `{ layout: false }`. `questionsOf(fixture)` yields 4 entries in order, and the passage question carries its passage.
- [ ] **Step 2: Run** `npx vitest run src/lib/mockLayout.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** the types, LAYOUT, `questionsOf`, `validatePaper` and the fixture.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** "Mock tests: paper types, JLPT layout and validation".

### Task 2: Attempt engine — state, storage, timer, scoring

**Files:**
- Create: `src/lib/mock.ts`, `src/lib/mock.test.ts`

**Interfaces:**
- **Consumes:** the Task 1 types, `questionsOf`.
- **Produces:**
  - `interface SectionState { startedAt?: number; endedAt?: number; endedBy?: "submit" | "time"; answers: Record<string, 0 | 1 | 2 | 3>; flags: string[]; position: number }`
  - `interface Attempt { paperId: string; current: number; sections: SectionState[] }` (`current` = section index; `sections.length` = paper section count)
  - `loadAttempt() / saveAttempt(a) / clearAttempt()`, key `tango-dojo:mock-attempt`
  - `interface MockResult { paperId: string; finishedAt: number; answers: Record<string, 0 | 1 | 2 | 3>; scores: ScoreReport }`
  - `loadResults(): MockResult[]` and `addResult(r)`, key `tango-dojo:mock-results`
  - `newAttempt(paper)` and `startSection(a, now)`
  - `deadline(a, paper): number | undefined` and `timeLeft(a, paper, now): number` (ms, ≥ 0)
  - `choose(a, paper, qid, choice, now): Attempt` — returns `a` unchanged if the section hasn't started, has ended, or `now ≥ deadline`
  - `toggleFlag(a, qid)` and `moveTo(a, position)`
  - `endSection(a, paper, now, by): Attempt` — sets `endedAt`/`endedBy`, then `current + 1` or stays on the last section
  - `isFinished(a)`, true when every section has ended
  - `expireIfDue(a, paper, now): Attempt` — ends the current section with `"time"` when the deadline has passed
  - `score(paper, answers): ScoreReport`, where `ScoreReport = { parts: { label: string; got: number; max: number; min: number; pass: boolean }[]; byKind: { kind: MockKind; right: number; total: number }[]; neededListening: number | null }`
    - N4: one part "言語知識・読解", max 120, min 38.
    - N3: "言語知識" (moji kinds + grammar kinds), max 60, min 19; and "読解" (short/medium/long/info), max 60, min 19.
    - `got = round(right / total × max)`.
    - `neededListening = max(19, passMark − Σgot)` (pass mark N4 90, N3 95), or `null` when any part is below its minimum or the needed score is > 60.

- [ ] **Step 1: Failing tests** with the fixture, at times `t0 = Date(2026, 10, 29, 9)`:
  - `startSection` sets `startedAt`; `timeLeft` at t0 + 30s is 30_000 for a 1-minute section.
  - `choose` before start and after the deadline returns the attempt unchanged; inside the time it records the answer.
  - `expireIfDue` at the deadline + 1 ms ends the section with `"time"` and moves `current` to 1.
  - `endSection(…, "submit")` on the last section makes `isFinished` true.
  - Save → load round-trips. Corrupt storage (`"{oops"`) loads `undefined`, and so does an attempt whose `sections` isn't an array.
  - `addResult` then `loadResults` keeps the order.
  - `score`:
    - N4 with all answers right → got 120, pass, `neededListening` 19.
    - Half right (rounding to 60) → `neededListening` 30.
    - Under 38 → `neededListening` null and `pass` false.
    - N3 is split into 言語知識 and 読解 by kind (a hand-built N3 fixture with 1 question of each group).
    - `byKind` counts.
- [ ] **Step 2: Run** `npx vitest run src/lib/mock.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement.** Pure functions return new objects, and storage reuses the guarded helpers.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** "Mock tests: attempt engine, real-time timer and scoring".

### Task 3: The Thi thử page

**Files:**
- Create:
  - `src/pages/MockPage.tsx`
  - `src/pages/MockPage.test.tsx`
  - `src/components/mock/MarkedText.tsx` (renders `［…］` as underlined text, and keeps line breaks for passages)
  - `src/components/mock/QuestionGrid.tsx`
  - `src/components/mock/TimerBar.tsx`
  - `src/components/mock/MockResults.tsx`
  - `src/components/mock/MockReview.tsx`

**Interfaces:**
- **Consumes:** Task 1 and Task 2, plus `recordAnswers` / `loadDays` / `saveDays` (days.ts) and `Settings.goal`.
- **Produces:** `MockPage({ papers = MOCK_PAPERS, goal, now = Date.now })`. `now` is injectable for tests. The screens:
  - **List** (`data-testid="mock-list"`): a card per paper showing its title, "{n} câu · {m} phút" and the last result or "Chưa làm". Its buttons are "Bắt đầu" or, if this paper's attempt is in progress, "Làm tiếp". If a different paper is in progress, starting asks via `window.confirm("Bỏ bài đang làm dở?")`. An unknown-paper attempt shows "Đề đã bị thay" with a "Xóa" button.
  - **Section intro** (`mock-intro`): the section name, its counts per kind in plain Vietnamese, the time, and a "Bắt đầu" button that calls `startSection`.
  - **Question** (`mock-question`):
    - The `TimerBar` (`mock-timer`) is sticky at the top and shows "Còn mm:ss". It re-renders every second and calls `expireIfDue`.
    - A collapsible passage (`mock-passage`, a `<details open>`) when the question has one.
    - The part instructions, the prompt via `MarkedText`, and 4 option buttons (`mock-option`, `aria-pressed`, keys 1–4). Choosing calls `choose` with `now()`.
    - Buttons: "Trước" / "Tiếp", "Đánh dấu" (`aria-pressed`), "Danh sách câu" (opens the `QuestionGrid`) and "Nộp bài". The submit confirm reads "Nộp phần này? Còn {k} câu chưa làm.".
  - **QuestionGrid** (`mock-grid`): one numbered button per question. Answered ones are filled and show "✓". Flagged ones show "⚑", and the current one is outlined. Each has an `aria-label` like "Câu 5: đã làm, đánh dấu".
  - **Time-up** (`mock-timeup`): "Hết giờ" plus the answered count, with a "Tiếp tục" button.
  - **Results** (`mock-results`):
    - Per part, "{got} / {max} (ước tính)" against the minimum ("đạt mức tối thiểu" / "dưới mức tối thiểu {min}").
    - The listening line: "Để đậu, phần nghe cần ít nhất {n} / 60" or "Phần đã làm chưa đạt mức tối thiểu".
    - The byKind table, and buttons "Xem lại bài" and "Về danh sách".
  - **Review** (`mock-review`): every question showing your answer, the right one (colour plus "✓ đúng" / "✗ bạn chọn" text) and the `vi` explanation, with a toggle "Chỉ câu sai".
  - **Daily goal:** at each section end, `recordAnswers(loadDays(), { answered: answered-count-in-section, rightKanji: [], goal, rand: Math.random, now })` is saved. If `reached`, the time-up or next-intro screen shows `GoalReached`.
  - **Finishing:** `addResult`, then `clearAttempt`.

- [ ] **Step 1: Failing tests** (fixture paper, injected `now` from a mutable variable):
  - The list shows the fixture card.
  - "Bắt đầu" → intro → "Bắt đầu" → question 1 with the timer "Còn 01:00".
  - Choosing option 2 marks it `aria-pressed` with no right/wrong text. The grid shows "✓" for Câu 1.
  - Flagging shows "⚑".
  - Unmount and remount → resumes on the same question with the answer kept.
  - Advancing `now` past the deadline and rerendering (advance a fake 1s interval) → "Hết giờ". Clicking an option is ignored.
  - "Tiếp tục" → section 2 intro. Submitting early asks to confirm (mock `window.confirm` true).
  - Results show "ước tính" and the listening line. Review lists 4 questions, and "Chỉ câu sai" filters.
  - `tango-dojo:mock-results` has 1 entry and the attempt is cleared.
  - The answered count was added to `tango-dojo:days`.
  - No `vi` text is visible before the results.
- [ ] **Step 2: Run** `npx vitest run src/pages/MockPage.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.** The 1-second tick runs in a `useEffect` interval; reading the clock in render is avoided by keeping `now` in state set by the tick.
- [ ] **Step 4: Run** `npm run check`. Expected: PASS.
- [ ] **Step 5: Commit** "Thi thử page: timed sections, resume, results and review".

### Task 4: The Thi thử tab

**Files:**
- Modify: `src/lib/useHashRoute.ts`, `src/components/nav.tsx`, `src/components/TabBar.tsx` (`grid-cols-5`), `src/App.tsx`
- Test: the existing nav/app tests (find with `grep -rn "Thanh tab\|NAV" src --include=*.test.tsx`)

**Interfaces:**
- **Produces:**
  - Route `"mock"` at `#/mock`.
  - NAV entry `{ route: "mock", label: "Thi thử", title: "Thi thử 模擬試験" }`, placed after "Ngữ pháp", with a stopwatch-outline icon.
  - App renders `<MockPage goal={settings.goal} />`.

- [ ] **Step 1: Failing test:** the tab bar has 5 links in the order Luyện tập, Ngữ pháp, Thi thử, Tiến độ, Kana; `#/mock` renders `mock-list`.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm run check`. Expected: PASS.
- [ ] **Step 5: Commit** "Navigation: Thi thử tab".

### Task 5: The N4 paper (content)

**Files:**
- Create: `src/data/mock/n4-1.ts`, `src/data/mock/content.test.ts`
- Modify: `src/data/mock/index.ts`
- Scratchpad: the writing batches and a merge script (as with grammar)

**Interfaces:**
- **Consumes:** the Task 1 types and `validatePaper`.
- **Produces:** `N4_1: MockPaper`, with `id "n4-1"` and title "N4 · Đề 1 · 模擬試験". It has exactly the LAYOUT counts:
  - 文字・語彙: 7 / 5 / 8 / 4 / 4, 25 min
  - 文法・読解: 13 / 4 / 4 (one passage, 4 gaps) / 3 short passages × 1 question / 1 medium passage × 3 questions / 1 info passage × 2 questions, 55 min

- [ ] **Step 1: Failing content test** (`content.test.ts`):
  - every paper in `MOCK_PAPERS` passes `validatePaper(p)` with `layout: true`
  - the ids are unique across papers
  - no normalised prompt, option sentence or passage, with spaces and `［］` removed, equals or contains any vocab `sentence.ja` or grammar `fullSentence`, and vice versa
  - `MOCK_PAPERS` includes `n4-1`
- [ ] **Step 2: Run** `npx vitest run src/data/mock/content.test.ts`. Expected: FAIL (`n4-1` missing).
- [ ] **Step 3: Write the paper** in three batches, each validated before merging:
  - 文字・語彙: 28 questions.
  - 文法: 21 questions, including the 文章の文法 passage.
  - 読解: 8 questions, 5 passages.

  The rules for the writing:
  - N4 vocabulary and grammar only, in natural Japanese.
  - Wrong options are plausible but clearly wrong.
  - Every `vi` explains why the answer is right, and for vocab types what the wrong options mean.
  - Instructions in my own exam-style wording.
  - Doubtful items go on a list for the closing message.
- [ ] **Step 4: Run** `npm run check`. Expected: PASS.
- [ ] **Step 5: Commit** "Thi thử: N4 paper (Đề 1)".

### Task 6: Browser checks, docs, ship

**Files:**
- Modify: `tests/e2e/layout.spec.ts`, `README.md`, the memory note `project-japanese-practice.md`

- [ ] **Step 1: Add e2e tests** (all 6 projects):
  - `#/mock` list: no horizontal overflow, buttons ≥ 44px.
  - Start N4 and section 1, then:
    - the timer stays visible after scrolling to the bottom
    - options are ≥ 44px
    - there's no overflow
  - Answer question 1, reload, and check it resumes on question 1 with the answer pressed.
  - Jump via the grid to a passage question (section 2: start section 2 by submitting section 1 with a confirm accept). The passage and options fit, with no overflow, and the question is reachable.
  - Submit section 2 and see results with "ước tính". Open the review and check for no overflow.
  - No console errors.
- [ ] **Step 2: Run** `npm run e2e`. Expected: all pass.
- [ ] **Step 3: Docs.** The README gets a "Thi thử 模擬試験" section: what it is, no listening, estimated scores, original questions, real-time timer.
- [ ] **Step 4:** Run `npm run check && npm run e2e`, commit "Thi thử: browser checks and docs", push to main and wait for CI to succeed.
