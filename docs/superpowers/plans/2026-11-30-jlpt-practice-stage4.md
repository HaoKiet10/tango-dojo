# JLPT practice (stage 4): 言い換え, 用法, 文章の文法 and the Đọc hiểu deck — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The remaining JLPT practice types from the spec, shipped in two pushes.
- **4a:** Từ đồng nghĩa · 言い換え and Cách dùng từ · 用法 in Từ vựng.
- **4b:** Ngữ pháp trong đoạn văn · 文章の文法 in Ngữ pháp, plus a new **Đọc hiểu 読解** deck.

**Architecture:**
- **4a** reuses stage 3 as it is: new `JlptKind`s whose items go into `JLPT_ITEMS`, shown by `JlptMode`.
- **4b** adds passage items:
  - `Item.jlpt` can carry a `passage` with several questions.
  - `buildQuestion` picks one question at random (`Question.example` = its index), the way grammar picks one of its two examples.
  - `JlptMode` shows the passage above the question.
- **The reading deck:**
  - It has no `ITEMS` of its own, so `PracticePage` uses its JLPT items as the pool. That's what sizes the gap.
  - Levels: N4, N3, Tất cả. `fit()` maps N5 to N4, as for vocab.

**Tech Stack:** React 19, TypeScript, Tailwind v4, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-29-jlpt-format-design.md`, stage 4.

## Global Constraints

The stage 3 constraints all apply:
- UI text is Vietnamese + Japanese only, and the app never auto-advances.
- Layout: 360px, ≥ 44px and ≥ 36px tap targets, colour carries meaning only.
- New modes appear only in their decks, and practice stays random with the 12-question gap.
- All content is original, with no reuse in either direction between practice and mock papers.
- Each question has 4 different options with one correct answer, plus a Vietnamese explanation.
- Before pushing, run browser tests on a fresh build: `CI=1 npx playwright test --workers=2`.

On top of those:
- **Passages on a phone:** the passage is readable at 360px, scrolls inside its card when long, and the options stay reachable.
- **Hỗn hợp bags:** vocab gains `iikae: 1, youhou: 1`, grammar gains `bunshou: 1`, and reading is `{ dokkai: 1 }`.

## Review Focus

1. **Reading deck at N5** (or a stale saved setting): falls back to N4, with no crash on an empty pool.
2. **Hỗn hợp in Đọc hiểu:** draws only reading passages, and two passages never repeat within the gap.
3. **A passage asked twice** asks a different question when it has more than one, with no fixed order.
4. **The explanation after a passage question** shows that question's answer and note, not another question's.
5. **The settings deck chips** (now 4) fit a 360px phone. The Tiến độ page doesn't break on a reading-deck item in saved progress.

---

## 4a

### Task 1: 言い換え and 用法 modes

**Files:**
- Modify:
  - `src/data/jlpt/types.ts` (`JlptKind` += `"iikae" | "youhou"`)
  - `src/data/jlpt/index.ts` (id prefixes `ik:`, `yh:`; deck vocab)
  - `src/lib/progress.ts` (`Mode`, `MODES`)
  - `src/lib/question.ts` (`DECK_MODES.vocab` += `iikae, youhou`; `hyouki|star` branches generalised to every single-question JLPT kind; `playableMode` too)
  - `src/lib/tuning.ts`
  - `src/components/labels.ts` (`iikae`: "Từ đồng nghĩa · 言い換え", `youhou`: "Cách dùng từ · 用法")
  - `src/modes/JlptMode.tsx` (instructions per kind)
  - `src/pages/PracticePage.tsx` (MODES map)
- Create: `src/data/jlpt/iikae.ts` and `src/data/jlpt/youhou.ts`, each with 1 seed item
- Test: `src/data/jlpt/jlpt.test.ts`, `src/lib/question.test.ts`, `src/components/Settings.test.tsx`, `src/pages/PracticePage.test.tsx`

**Instructions, my own wording:**
- 言い換え: 「＿＿の ことばに 意味が いちばん 近い ものを えらんで ください。」
- 用法: 「つぎの ことばの 使い方として いちばん 正しい 文を えらんで ください。」

- [ ] **Step 1: Failing tests.**
  - The vocab deck lists 「Từ đồng nghĩa」 and 「Cách dùng từ」.
  - `buildQuestion("iikae" | "youhou")` returns an item of that kind.
  - `playableMode` falls back to `"choice"` for an empty kind.
  - The JLPT data test accepts the new kinds, with id prefixes `ik:`/`yh:`, deck vocab and levels N4/N3.
  - The PracticePage 用法 question shows its instruction and 4 options.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4:** Run `npm run check`; update the pinned mode lists.
- [ ] **Step 5: Commit.**

### Task 2: The 4a content

- [ ] Pin the counts in `jlpt.test.ts`: iikae 24 + 24, youhou 16 + 16, at N4 and N3.
- [ ] Write the content.
  - **言い換え:** a sentence with an underlined word or phrase, 4 options that fit the sentence grammatically, exactly one close in meaning.
  - **用法:** the target word as the prompt, and 4 sentences that each use it, exactly one correctly.
- [ ] Run `npm run check`, then commit.

### Task 3: Ship 4a

- [ ] Add `iikae` and `youhou` to the e2e `MODES.vocab`, and update the README table and the docs bag table.
- [ ] Run the e2e on a fresh build.
- [ ] A fresh reviewer checks the code and content; fix what it finds.
- [ ] Push, wait for CI, and check one question live at phone size.

## 4b

### Task 4: Passage items, 文章の文法 and the Đọc hiểu deck

**Files:**
- Modify:
  - `src/data/types.ts` (`Deck` += `"reading"`)
  - `src/data/jlpt/types.ts` (`JlptPassage { id; level; kind: "bunshou" | "short" | "medium" | "long" | "info"; text; questions: MockQuestion[] }`; `Item.jlpt.passage?`)
  - `src/data/jlpt/index.ts` (`bs:` → grammar, `dk:` → reading)
  - `src/lib/progress.ts` (`DECKS` += reading, `Mode` += `bunshou | dokkai`)
  - `src/lib/useSettings.ts` (`fit`: reading + N5 → N4)
  - `src/lib/question.ts`:
    - `DECK_MODES.reading = ["dokkai"]`; grammar += `bunshou`
    - the passage branch sets `example` = a random question index
  - `src/lib/tuning.ts`
  - `src/components/labels.ts` (`DECK_LABELS.reading = { full: "Đọc hiểu 読解", short: "Đọc hiểu" }`; `MODE_LABELS.bunshou` "Ngữ pháp đoạn văn · 文章の文法"; `MODE_LABELS.dokkai` "Đọc hiểu · 読解")
  - `src/components/SettingsControls.tsx` (the 4th deck; reading levels N4/N3/Tất cả)
  - `src/modes/JlptMode.tsx` (the passage in a scrollable card above the question)
  - `src/components/Explanation.tsx` (passage questions use the asked question)
  - `src/pages/PracticePage.tsx` (pool for reading = its JLPT items)
- Create: `src/data/jlpt/bunshou.ts` and `src/data/jlpt/dokkai.ts`, each with 1 seed passage
- Test: the JLPT data test, question.test, Settings.test, PracticePage.test, JlptMode.test

- [ ] **Step 1: Failing tests:**
  - **Settings:**
    - four deck chips
    - reading shows only Hỗn hợp and Đọc hiểu
    - reading hides N5
    - a saved reading + N5 setting loads as N4
  - **Building questions:**
    - `buildQuestion("dokkai")` sets `example` within range, and over 50 seeds uses more than one question index of a multi-question passage
    - `buildQuestion("bunshou")` is the same for the grammar deck
  - **JlptMode:** shows `data-testid="passage"` with the text, then the chosen question's prompt and options.
  - **Explanation:** for a passage item, shows the asked question's correct option and `vi`.
  - **PracticePage:** the reading deck in Hỗn hợp renders a passage question.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4:** Run `npm run check`; update the pinned lists, deck counts and Progress expectations.
- [ ] **Step 5: Commit.**

### Task 5: The 4b content

- [ ] Pin the counts:
  - **bunshou:** 6 passages per level (N4, N3), 4–5 gaps each.
  - **dokkai, N4:** 4 short (1 question each), 3 medium (3 each), 3 info (2 each).
  - **dokkai, N3:** 3 short, 3 medium, 2 long (4 each), 2 info.
- [ ] Extend the content no-reuse check with passage texts and questions.
- [ ] Write the passages. Each answer must be clearly supported by the text, and the wrong options clearly not.
- [ ] Run `npm run check`, then commit.

### Task 6: Ship 4b

- [ ] Add `reading` to the e2e decks (modes: mixed, dokkai) and `bunshou` to the grammar modes.
- [ ] Add a check that a long passage leaves an option reachable at 360px.
- [ ] Update the README and docs.
- [ ] Run the e2e on a fresh build.
- [ ] A fresh review of code and content; fix what it finds.
- [ ] Push, wait for CI, and check live at phone size.
