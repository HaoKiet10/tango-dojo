# JLPT practice (stage 3): 表記 and ★ in Luyện tập — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Two new practice modes in Luyện tập: **Chính tả kanji · 表記** in the Từ vựng deck and **Câu ★ · 文の組み立て** in the Ngữ pháp deck. Both use hand-checked, written questions in the JLPT format, with an explanation after each answer.

**Architecture:**
- **A separate list.** JLPT practice questions live in `src/data/jlpt/` and become `JLPT_ITEMS`. This is separate from `ITEMS`, so existing modes, wrong options, Tiến độ bars and data counts are untouched.
- **Picking.** `buildQuestion` gets a `jlpt` pool (deck + level) and picks from it for the two new modes, using the usual lottery and 12-question gap.
- **Rendering.** One generic `JlptMode` component renders both kinds, and `Explanation` gains a JLPT branch.

**Tech Stack:** React 19, TypeScript, Tailwind v4, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-29-jlpt-format-design.md`, stage 3 of its rollout.

## Global Constraints

**UI and behaviour:**
- UI text is Vietnamese + Japanese only.
- Never auto-advance.
- No horizontal scroll at 360px.
- Tap targets are ≥ 44px; settings chips are ≥ 36px.
- Colour carries meaning only.

**Modes and picking:**
- New modes appear only in their own decks: settings show only available modes.
- Practice randomness is unchanged: the lottery with tickets, the 12-question gap, no scheduling.

**Content:**
- Original. JLPT practice text never equals or contains mock-paper text, and vice versa: the existing content test is extended.
- Each question has 4 different options, one correct, and a Vietnamese explanation.
- 表記 distractors read the same as the answer or are close look-alikes.
- ★ questions have exactly one valid order, or the piece at ★ is the same in every valid order.

**Process:** run `CI=1 npx playwright test --workers=2` (a fresh build) before pushing. A plain `npm run e2e` can reuse a stale preview server.

## Review Focus

1. **Grammar N5 + ★:** questions exist, so the mode is never empty. If a pool is empty anyway (a future level), the question falls back to Trắc nghiệm instead of crashing.
2. **Hỗn hợp in Từ vựng / Ngữ pháp** sometimes draws 表記 / ★, and never crashes when the level has no JLPT items.
3. **Ordinary modes never show a JLPT item** as a question or as a wrong option.
4. **Key 0 (Không biết) and keys 1–4** work in the new modes, and the right option is highlighted after Không biết.
5. **The 12-question gap** covers JLPT items too, and survives a refresh, because the saved recent memory includes their ids.

---

### Task 1: JLPT practice data and items

**Files:**
- Create: `src/data/jlpt/types.ts`, `src/data/jlpt/hyouki.ts` (2 seed items), `src/data/jlpt/star.ts` (2 seed items), `src/data/jlpt/index.ts`, `src/data/jlpt/jlpt.test.ts`
- Modify: `src/data/types.ts` (`Item.jlpt?`)

**Interfaces:**
- **Produces:**
  - `JlptKind = "hyouki" | "star"`
  - `JlptQuestion = MockQuestion & { level: Level }` (MockQuestion from `src/data/mock/types.ts`)
  - `Item.jlpt?: { kind: JlptKind; q: JlptQuestion }`
  - `JLPT_ITEMS: Item[]`, where:
    - `id`: `"hy:" + q.id` or `"st:" + q.id`
    - `deck`: `"vocab"` for hyouki, `"grammar"` for star
    - `level`: `q.level`
    - `prompt`: `q.prompt`
    - `meaning`: `q.vi`
    - `word`: the right option
    - `reading` / `wordMeaning`: `""`
- **Content form:** question ids are `hy-n4-01` / `st-n3-12` style. 表記 prompts are a sentence with the hiragana target in `［…］`, and the options are 4 spellings. ★ prompts are `… ＿＿ ＿＿ ＿★＿ ＿＿ …`, and the options are the 4 pieces.

- [ ] **Step 1: Failing tests** in `jlpt.test.ts`:
  - Every JLPT question passes `validatePaper` when wrapped as a paper part (`layout: false`) of the matching kind.
  - Ids are unique and don't clash with `ITEMS` ids.
  - Every `JLPT_ITEMS` item has the right deck for its kind.
  - Levels: hyouki only N4/N3 (the vocab deck has no N5); star N5/N4/N3.
  - `ITEMS` contains no `jlpt` item.
- [ ] **Step 2: Run** `npx vitest run src/data/jlpt`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement** the types, two seed items per file and `index.ts`.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** "JLPT practice: data types and items".

### Task 2: The two modes in Luyện tập

**Files:**
- Modify: `src/lib/progress.ts` (`Mode` + `MODES`), `src/lib/question.ts` (`ConcreteMode`, `DECK_MODES`, `QuestionContext.jlpt`, builders, fallback), `src/lib/tuning.ts` (`MIXED_BAG`: vocab `hyouki: 1`, grammar `star: 1`), `src/lib/sim.ts`, `src/components/labels.ts` (`MODE_LABELS`), `src/components/Explanation.tsx`, `src/pages/PracticePage.tsx`
- Create: `src/modes/JlptMode.tsx`
- Test: `src/lib/question.test.ts`, `src/modes/JlptMode.test.tsx`, `src/pages/PracticePage.test.tsx`, `src/components/Settings.test.tsx`

**Interfaces:**
- **Consumes:** `JLPT_ITEMS` and `Item.jlpt`.
- **Produces:**
  - `Mode` and `ConcreteMode` gain `"hyouki" | "star"`.
  - `DECK_MODES`: vocab gets `hyouki` after `fill`; grammar gets `star` after `order`.
  - `QuestionContext.jlpt?: Item[]`, the JLPT items for the current deck and level.
  - `buildQuestion("hyouki" | "star", ctx)` picks one item with that kind via `pickWeighted` and returns `{ mode, items: [it], options: q.options, answer: q.options[q.answer] }`.
  - **Fallback:** `PracticePage.makeQuestion` uses `"choice"` when the picked mode is a JLPT kind and the JLPT pool has no item of that kind.
  - `MODE_LABELS.hyouki = { vi: "Chính tả kanji", ja: "表記" }` and `MODE_LABELS.star = { vi: "Câu ★", ja: "文の組み立て" }`.
  - `JlptMode` shows:
    - the instruction line: 表記 「＿＿の ことばを 漢字で 書くと、どれが 正しいですか。」, ★ 「★に 入る ものを えらんで ください。」
    - the prompt via `MarkedText`
    - `OptionList` with keys 1–4, using the same pattern as `GrammarMode`
  - `Explanation` with `item.jlpt` shows the right option in large text and `q.vi`.
  - `sim.ts` passes `jlpt` too.

- [ ] **Step 1: Failing tests:**
  - **question.test:**
    - `buildQuestion("hyouki", { …ctx("vocab","4"), jlpt })` returns a JLPT item with 4 options containing the answer.
    - `"star"` likewise for grammar N5.
    - Over 300 seeds, `"choice"` / `"fill"` / `"match"` never return an item with `jlpt`.
    - `pickMode("vocab")` can return `"hyouki"`, and `pickMode("grammar")` can return `"star"`.
  - **JlptMode.test:** a right click reports correct; a wrong click reports wrong; key 2 picks option 2; after `locked` with no pick, the right option has `data-state="right"`.
  - **PracticePage.test:** mode hyouki at vocab N4 shows the instruction and 4 options, and Không biết gives the verdict "Chưa đúng" plus the explanation with the `vi`.
  - **Settings.test:** the vocab deck lists 「Chính tả kanji」, the grammar deck lists 「Câu ★」, and kanji lists neither.
- [ ] **Step 2: Run** `npx vitest run src/lib/question.test.ts src/modes src/pages/PracticePage.test.tsx src/components/Settings.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm run check`. Expected: PASS. Update the existing Settings mode-list expectation for vocab and grammar; that's the intended change.
- [ ] **Step 5: Commit** "Luyện tập: 表記 and ★ modes".

### Task 3: The content

**Files:**
- Modify: `src/data/jlpt/hyouki.ts`, `src/data/jlpt/star.ts`, `src/data/mock/content.test.ts` (include JLPT practice text in the no-reuse check)

**Interfaces:**
- **Produces:**
  - 表記: 24 at N4 and 24 at N3, using level vocabulary.
  - ★: 8 at N5, 16 at N4 and 16 at N3, using the level's grammar patterns.

- [ ] **Step 1: Failing tests:** `jlpt.test.ts` pins the counts per kind and level (hyouki 24/24, star 8/16/16). `content.test.ts` adds `JLPT_ITEMS` prompts and options to the practice side of the no-reuse check.
- [ ] **Step 2: Run** `npx vitest run src/data`. Expected: FAIL on counts.
- [ ] **Step 3: Write the content**, in batches by kind and level, following the Global Constraints rules. Doubtful items are noted for the closing message.
- [ ] **Step 4: Run** `npm run check`. Expected: PASS.
- [ ] **Step 5: Commit** "JLPT practice: 表記 and ★ questions".

### Task 4: Browser checks, docs, review, ship

**Files:**
- Modify: `tests/e2e/layout.spec.ts` (`MODES`: vocab + hyouki, grammar + star), `README.md` (the practice-type table), `docs/how-picking-works.md` (the bag tables), memory note

- [ ] **Step 1:** Add `hyouki` and `star` to the e2e `MODES` lists. The existing loop then checks fit, answering and waiting for Next on 6 screen sizes. Make sure `answerAny` in helpers handles them: it clicks `choice-option`, and `OptionList` already uses that test id.
- [ ] **Step 2: Run** `CI=1 npx playwright test --workers=2`. Expected: all pass.
- [ ] **Step 3:** Update the docs.
- [ ] **Step 4:** Run a fresh final review (code and content), fix it, run `npm run check` plus the CI-mode e2e, then push and check the live site.
