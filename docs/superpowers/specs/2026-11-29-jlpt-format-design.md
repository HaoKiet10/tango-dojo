# Tango Dojo — JLPT-format practice and timed mock tests (no listening)

Date: 2026-11-29 · Status: builder-checked, awaiting approval

## Intent

The user wants to prepare for the JLPT in the real exam format, inside Tango Dojo, in two parts:

1. **Practice:** the JLPT question types, practised the way Luyện tập works today. Random, no timer, an explanation after each answer.
2. **Thi thử:** full-size timed mock papers with their **own question pool**, so a paper is fresh the first time it's taken. For now there is **one N4 paper and one N3 paper**; more are added later.

Listening (聴解) is out. All questions are **original**: the official JLPT samples are copyrighted and the site is public, so only the *format* is copied.

The user hasn't said whether or when they're sitting the real exam. Nothing here depends on it.

## Goals

- Every JLPT 言語知識 and 読解 question type for N4 and N3 is practisable in Luyện tập.
- One full-size N4 paper and one full-size N3 paper, each with:
  - the real sections, question counts and time limits
  - a score per scoring section, estimated, against the pass marks
  - a full review of every question afterwards
- An attempt survives a refresh or a closed tab, and the clock keeps running in real time.
- Past results are kept.

## Non-goals

- Listening, in practice or in the tests.
- N5 papers or N2+ content.
- The official equated (IRT) scoring: the scores are proportional estimates, and they're labelled "ước tính".
- Tests assembled at random from a pool. That's approach C, kept for later; the data is shaped so papers can feed a pool later.
- Copying official sample questions or their exact instruction wording.

## Anti-goals

These would make it a failure even if it works:
- **Test questions leaking into practice.** That spoils the paper.
- **Losing an attempt or a result** to a refresh, a closed tab or a phone locking.
- **Showing answers or explanations during a test.** The exam has none; they come at the end.
- **A test that's unusable on a 360px phone:** passages unreadable, or the timer hidden.
- **Breaking existing practice.** The random picker, the 12-question gap, the daily goal and the existing modes behave as now.

## Approaches (chosen: A)

- **A. Full-size fixed papers** with the real counts and times (chosen). This is the only version that tests time pressure honestly, and it means about 130 test questions to write.
- **B. Half-size papers.** Faster to write, but time pressure is only half real, and growing them later means rewriting.
- **C. Papers assembled from a test pool.** Every attempt differs, but it needs a pool several times one paper's size. Deferred; the data keeps paper questions self-contained so they can be pooled later.

**Shared decisions:**
- Practice types that can be generated from existing data are generated.
- The rest are written in batches with automated content checks, the way the 156 grammar patterns were.

## The JLPT layout copied (N4, N3)

The question types per level were checked against the official guidebook. The **counts** are the post-2020 layout as I know it. jlpt.jp ("試験科目と試験時間" / 問題構成) was down for maintenance on 2026-11-29, so the builder re-checks them there before writing the papers; any correction is a data change.

| 大問 | N4 | N3 |
|---|---|---|
| **文字・語彙** | **25 min** | **30 min** |
| 漢字読み (kanji reading) | 7 | 8 |
| 表記 (kanji spelling) | 5 | 6 |
| 文脈規定 (word in context) | 8 | 11 |
| 言い換え類義 (paraphrase) | 4 | 5 |
| 用法 (usage) | 4 | 5 |
| **文法・読解** | **55 min** | **70 min** |
| 文法形式の判断 (grammar form) | 13 | 13 |
| 文の組み立て (★ ordering) | 4 | 5 |
| 文章の文法 (passage grammar) | 4 | 5 |
| 内容理解・短文 (short passages) | 3 | 4 |
| 内容理解・中文 (medium passages) | 3 | 6 |
| 内容理解・長文 (long passage) | — | 4 |
| 情報検索 (information search) | 2 | 2 |
| **Total** | 57 | 74 |

**Scoring sections and pass marks** (official, with listening):
- **N4:** 言語知識（文字・語彙・文法）・読解, 0–120, minimum 38; 聴解, 0–60, minimum 19; pass at 90/180.
- **N3:**
  - 言語知識（文字・語彙・文法）, 0–60, minimum 19
  - 読解, 0–60, minimum 19
  - 聴解, 0–60, minimum 19
  - pass at 95/180

## Part 1 — Practice (Luyện tập)

The new types join the deck they belong to, as new modes. They're picked by the existing lottery with the 12-question gap, shown with the existing answer panel, and counted toward the daily goal.

| Deck | New mode (vi · ja) | Source |
|---|---|---|
| Từ vựng | Chính tả kanji · 表記 | **Generated, then hand-checked**: ~24 per level, frozen as data |
| Từ vựng | Từ đồng nghĩa · 言い換え | **Written**: ~24 per level |
| Từ vựng | Cách dùng từ · 用法 | **Written**: ~16 per level |
| Ngữ pháp | Câu ★ · 文の組み立て | **Written**: ~16 per level |
| Ngữ pháp | Ngữ pháp trong đoạn văn · 文章の文法 | **Written**: ~6 passages per level, 4–5 gaps each |
| **Đọc hiểu 読解** (new deck) | Đọc hiểu · 読解 | **Written**: ~10 passages per level |

The Đọc hiểu passages mix short, medium, long (N3 only) and information-search.

Existing modes already cover 漢字読み (Trắc nghiệm, reading kind) and 文脈規定 (Điền chỗ trống), so they're not duplicated.

**表記 and ★: why they aren't generated live** (builder check, 2026-11-29):
- **表記:**
  - Swapping kanji automatically qualifies only about 25 words per level.
  - The vocab data doesn't record which part of the reading belongs to which kanji, so "reads the same" is rough.
  - A swapped spelling can be a real Japanese word that just isn't in the data.
  - **So:** a script proposes candidates (same-reading swaps; swap kanji may come from any level), I check each one by hand, and the accepted ones are stored as data, about 24 per level. Each item stores its sentence, the hiragana target, 4 spellings, the answer and a Vietnamese note.
- **★:**
  - Almost all grammar examples have exactly 4 pieces, so blanking 4 would leave no fixed text, unlike the real exam.
  - **So:** ★ items are written, about 16 per level. Each has fixed text before and after, 4 pieces, the ★ position, the answer and a Vietnamese note.
  - The existing Sắp xếp câu mode stays as it is.

**Written types:**
- Each **言い換え** item is a sentence with an underlined word or phrase, 4 options, the answer and a Vietnamese explanation.
- Each **用法** item is the target word, 4 sentences using it (one correct), and a Vietnamese explanation of why the others are wrong.
- **Passages:**
  - Each passage (文章の文法 and 読解) is one practice item.
  - Each time, one of its questions or gaps is asked, at random, the way grammar picks one of its two examples. Progress and the 12-question gap work per passage.
  - The passage shows above the question. On phones it's scrollable within the card, and the answer options stay reachable.

**What every practice question needs:**
- 4 options, exactly one correct.
- A Vietnamese explanation shown in the answer panel.
- Keys 1–4 and the Không biết button, as in other choice modes.

**Settings:**
- The new modes appear only in their decks (the "show only what's available" rule).
- The deck chips grow to four: Kanji · Từ vựng · Ngữ pháp · Đọc hiểu.
- Đọc hiểu has levels N4, N3 and Tất cả, and the mode Hỗn hợp plus Đọc hiểu.
- `MIXED_BAG` in `tuning.ts` gains the new modes, starting at 1 ticket each.

## Part 2 — Thi thử 模擬試験 (timed)

**Navigation:** a fifth tab, "Thi thử", at `#/mock`. TabBar goes from 4 to 5 columns.

**The list page:** one card per paper (N4 Đề 1, N3 Đề 1), showing:
- the question count and total time
- the last attempt's result and date, or "Chưa làm"
- a resume button if an attempt is in progress

**Taking a paper:**
- It runs section by section: 文字・語彙, then 文法・読解. Each section starts with an intro screen (what's in it, the count, the time) and a "Bắt đầu" button that starts its clock.
- **One question per screen**, with Trước / Tiếp buttons and a question grid to jump to any question. Answered, unanswered and flagged ("Đánh dấu") questions are told apart by shape and text, not by colour alone.
- Answers can be changed freely until the section ends.
- **Passages:** questions on a passage show it above them. On phones the passage is collapsible, so the question and options stay reachable.
- **The timer** stays visible in a sticky bar, showing the time left.
- **Ending a section:**
  - "Nộp bài" ends a section early, after a confirmation that names the unanswered count.
  - When time runs out, answering stops and a "Hết giờ" screen waits for the user to continue.
  - Ending at time-out isn't the "auto-advance after an answer" the app avoids: it's the exam's rule, and the user still moves on themselves.
- **No answers, explanations or right/wrong marks** appear during the test.
- **Real time:**
  - Each section's start time is saved, and time left is always deadline − now.
  - A refresh, a closed tab or a locked phone don't stop the clock, as in the real exam.
  - Coming back after the deadline shows "Hết giờ".
- **One attempt at a time.** Starting a paper while another is in progress asks to resume or abandon it.

**Results screen** (after the last section):
- A score per scoring section: correct ÷ questions in that section × the section's maximum, rounded and labelled "ước tính".
  - N4: one line, 言語知識・読解 /120.
  - N3: two lines, 言語知識 /60 and 読解 /60.
- Each is shown against its section minimum.
- **Listening is missing,** so the screen says what listening score would be needed to pass:
  - `max(minimum, pass mark − your total)`, out of 60
  - or that the parts taken are already below a section minimum.
- A per-大問 breakdown (e.g. 表記 4/5) shows where the points went.
- **Review:** every question with your answer, the right answer and a Vietnamese explanation, filterable to "only wrong".

**History:** each finished attempt saves `{ paperId, finishedAt, answers, scores }`. The list page shows the last result, and the paper page shows all past attempts.

**Daily goal:** answers given in a test count toward today's goal when each section ends. That's my call: a 57-question paper is real practice. Test questions never touch word progress or the practice picker.

## Data

**Practice content:**
- Files: `src/data/jlpt/hyouki.ts`, `star.ts`, `iikae.ts`, `youhou.ts`, `bunshou.ts`, `dokkai.ts`.
- `items.ts` turns them into items:
  - ids `hy:`, `st:`, `ik:`, `yh:`, `bs:`, `dk:` + slug
  - decks: hyouki, iikae and youhou → vocab; star and bunshou → grammar; dokkai → `reading` (new `Deck`)
- They carry a `level` like everything else.

**Mock papers:**
- Files: `src/data/mock/n4-1.ts`, `n3-1.ts`, collected in `src/data/mock/index.ts`.
- Nothing in `src/data/mock/` is ever imported by the practice items or picker. A test checks this.
- **No reuse either way:** paper questions don't reuse practice sentences or passages, including the vocab and grammar example sentences, and practice never uses paper text. A test compares every paper prompt, option sentence and passage against all practice text (exact match after removing spaces and `［］`).
- **Published papers are frozen.** Answers are stored by question id, not position. A fix that doesn't change any question's meaning or answer (a typo) may be edited in place. Anything else makes a new paper id (e.g. `n4-2`), so old attempts and scores keep making sense.

**Shapes:**
- Written content has:
  - an `id`
  - a `kind` (the 大問)
  - a prompt in Japanese with the underlined part marked `［…］`
  - `options: [string, string, string, string]`
  - `answer: 0|1|2|3`
  - `vi` (a Vietnamese explanation)
- Passage content adds a `passage` text and an array of such questions. Information-search passages may use simple line-based tables.
- A paper is `{ id, level, title, sections: [{ id: "moji" | "bunpou-dokkai", minutes, parts: [{ kind, questions | passages }] }] }`.
- The builder may refine names.

**Content checks (unit tests):**
- every attempt's question ids exist in its paper; an attempt for an unknown paper is shown as "Đề đã bị thay" and kept
- each paper's counts per 大問 match the layout table
- 4 different options, answer in range, explanation present
- every `［…］` mark closed
- ids unique across practice and mock
- no mock question text appears in practice data
- 表記: all 4 spellings differ, none is the vocab word itself except the answer; ★: the 4 pieces with the fixed text, in the right order, make a sentence, and the answer is the piece at ★

## Writing the content

- I write everything in batches by type and level, using the existing scratchpad-tool approach (compact rows, then validate, then merge).
- Vocabulary and kanji stay within the level, and N3 papers may use N4 material.
- Explanations are in Vietnamese, in the style of the grammar notes.
- Instruction lines in the papers are my own wording, in the exam's style, not copied from official papers.
- **Publish, then fix** (the user's choice): content goes live with each stage. Any question I'm unsure about (natural Japanese, or two options arguably right) is listed in that stage's closing message for the user to check whenever they like.

## Rollout

The work ships to main in stages, each green on CI:
1. The test engine with the **N4 paper** (Thi thử tab, timer, persistence, results, review).
2. The **N3 paper**.
3. **表記 and ★** practice (hand-checked and written).
4. **The other written practice types** (言い換え, 用法, 文章の文法, Đọc hiểu deck).

Stage 1 comes first because the timed test is the new experience. Stages 3–4 make practice match it.

## Testing

**Unit tests:**
- content checks
- generators
- timer maths (deadline − now, expiry while away)
- attempt save and resume, corrupt storage
- scoring per level, including the needed-listening line
- grid states
- confirm before submitting early
- test questions never in practice
- new modes only in their decks

**Playwright** (6 projects):
- the list page and a test question with a passage fit 360px with no horizontal scroll
- tap targets ≥ 44px
- timer visible while scrolling
- answer, refresh, resume with answers kept
- submit a section and see the next intro
- finish and see results and review
- for practice, one question of each new mode fits and waits for Next

## Left to the builder

- Component split.
- Exact styling of the question grid and timer bar.
- The passage scroll and collapse mechanics.
- The 表記 candidate script, within the rules above.
- How the question shapes are named in TypeScript.
