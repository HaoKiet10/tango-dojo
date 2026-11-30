# Cài đặt page and Học tab — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:**
- The tabs become Luyện tập · Học · Thi thử · Tiến độ · Cài đặt.
- **Học** holds the grammar reference and the Kana drills behind a switch.
- **Cài đặt** holds the daily goal (presets or a custom 5–200), the sound switch and the progress reset.

**Architecture:**
- **Routes:** the router gains `learn` and `settings`. `parse()` maps `learn/grammar`, `learn/kana` and the old `grammar` / `kana` links to `learn` plus a part.
- **New components:** `LearnPage` wraps the existing `GrammarPage` and `KanaPage`. `SettingsPage` holds a new `GoalControl`, the sound switch and the reset.
- **Moved out:** the goal chips and sound switch leave `SettingsControls`, and the reset leaves `ProgressPage`.

**Tech Stack:** React 19, TypeScript, Tailwind v4, Vitest + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-30-settings-and-learn-design.md`

## Global Constraints

- **UI and layout:**
  - UI text is Vietnamese + Japanese only.
  - No horizontal scroll at 360px.
  - Tap targets are ≥ 44px on the new pages.
  - Colour carries meaning only.
- **Goal value:** a whole number from 5 to 200 (`GOAL_MIN`, `GOAL_MAX`, `GOAL_STEP = 5` in `tuning.ts`), defaulting to 20. A changed goal never rewrites past stamps.
- **Testing:** run the e2e on a fresh build, `CI=1 npx playwright test --workers=2`, before pushing.

## Review Focus

1. **Old bookmarks:** `#/grammar`, `#/kana` and `#/kana` with no saved part open the right part of Học, and the Học tab shows as current.
2. **The custom goal box:**
   - typed values (0, 3, 33, 999, empty, letters) are clamped or rejected without crashing
   - − at 5 and + at 200 stay put
   - the value persists across a reload
3. **The goal bar** on Luyện tập follows a goal changed on Cài đặt, with no reload needed: the page reads settings when it mounts.
4. **Reset** from Cài đặt clears word progress and keeps stamps and rank. Cancelling does nothing.
5. **Tab labels:** all five fit at 360px. The Học tab is current on both parts.

---

### Task 1: Goal range and GoalControl

**Files:**
- Modify: `src/lib/tuning.ts`, `src/lib/progress.ts` (`loadSettings` goal range)
- Create: `src/components/GoalControl.tsx`, `src/components/GoalControl.test.tsx`
- Test: `src/lib/progress.test.ts`

**Interfaces:**
- **Produces:**
  - `GOAL_MIN = 5`, `GOAL_MAX = 200`, `GOAL_STEP = 5`
  - `clampGoal(n: number): number`, which rounds and clamps, giving 20 for NaN
  - `GoalControl({ goal, onChange })`:
    - a group "Mục tiêu mỗi ngày" with chips 10 / 20 / 40 câu (`aria-pressed`)
    - − and + buttons labelled "Giảm" / "Tăng"
    - a number input labelled "Số câu mỗi ngày"

- [ ] **Step 1: Failing tests.**
  - **progress.test:** `loadSettings` keeps goals 7, 35 and 200; gives 20 for 0, 500, "x" and missing.
  - **GoalControl.test:**
    - clicking chip 40 calls onChange(40)
    - + from 20 gives 25, and + from 33 gives 35 (next multiple of 5)
    - − from 5 stays 5, and + from 200 stays 200
    - typing 33 then blur gives 33; 999 gives 200; empty or letters keep the old goal
    - the chip for the current goal is pressed, and no chip is pressed for 35
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit.**

### Task 2: Routes, Học page and tabs

**Files:**
- Modify: `src/lib/useHashRoute.ts`, `src/components/nav.tsx` (NAV + gear icon), `src/App.tsx`
- Create: `src/pages/LearnPage.tsx`, `src/pages/LearnPage.test.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- **Produces:**
  - `Route = "practice" | "learn" | "mock" | "progress" | "settings"`
  - `parseHash(hash): { route: Route; part?: "grammar" | "kana" }`. The old `grammar` / `kana` map to learn with that part.
  - `LearnPage({ part? })` shows a Segmented "Phần" with `[Ngữ pháp 文法 | Kana かな]` above the existing page. Choosing a part sets `#/learn/<part>` and saves `tango-dojo:learn`. With no part it uses the saved one, or grammar.
  - The page title is Học 学習. The inner pages keep their own h2-level content, and their PageTitle h1 is not duplicated.

- [ ] **Step 1: Failing tests.**
  - **App.test:**
    - the tab links read Luyện tập, Học, Thi thử, Tiến độ, Cài đặt
    - `#/kana` shows the Kana part with Học `aria-current`
    - `#/grammar` shows the grammar list
    - `#/settings` shows the h1 Cài đặt 設定
  - **LearnPage.test:**
    - switching to Kana shows the kana page and saves the part
    - a remount with no part opens Kana
    - there is exactly one h1
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.** GrammarPage and KanaPage get an optional `embedded` prop that hides their own PageTitle.
- [ ] **Step 4:** Run `npm run check` and update the existing tab-order and route tests (an intended change).
- [ ] **Step 5: Commit.**

### Task 3: Cài đặt page; goal, sound and reset move

**Files:**
- Create: `src/pages/SettingsPage.tsx`, `src/pages/SettingsPage.test.tsx`
- Modify: `src/components/SettingsControls.tsx` (remove the goal chips and sound switch), `src/pages/ProgressPage.tsx` (remove the reset), `src/App.tsx` (render it), plus the existing tests that assumed the old places (Settings.test, ProgressPage.test)

**Interfaces:**
- **Consumes:** `GoalControl`, `useSettings`, `emptyProgress` / `saveProgress`.
- **Produces:** `SettingsPage({ settings, onSettings })`, with three sections:
  - **Mục tiêu mỗi ngày:** the GoalControl, plus the line "Đổi mục tiêu không ảnh hưởng tới con dấu của những ngày trước."
  - **Âm thanh 音:** the switch.
  - **Dữ liệu:** a "Xóa toàn bộ tiến độ" button. Its confirm reads "Xóa toàn bộ tiến độ đã lưu? (Con dấu và cấp được giữ lại.)".

- [ ] **Step 1: Failing tests.**
  - **SettingsPage.test:**
    - the goal persists in `tango-dojo:settings`
    - the sound switch toggles and persists
    - reset with confirm true clears `tango-dojo:v1` and keeps `tango-dojo:days`
    - with confirm false nothing changes
  - **Settings.test:** the practice sheet has no "Mục tiêu mỗi ngày" group and no "Âm thanh 音" switch.
  - **ProgressPage.test:** no reset button.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.** Move the sound-switch markup into SettingsPage unchanged.
- [ ] **Step 4:** Run `npm run check` and update the moved expectations.
- [ ] **Step 5: Commit.**

### Task 4: Browser checks, docs, review, ship

- [ ] **e2e:**
  - Move the goal-chip 36px test to the Cài đặt page at ≥ 44px. It covers the chips, −, + and the input.
  - Add:
    - Cài đặt and Học fit 360px with no horizontal scroll
    - each tab label's scrollWidth fits within its tab
    - `#/kana` shows the Kana part
  - Update any e2e that toggled sound or opened `#/grammar` or `#/kana`.
- [ ] **Docs:** update the README sections that mention where settings and the reset live, and the docs line on `DEFAULT_GOAL` / `GOAL_CHOICES`.
- [ ] **Run** `npm run check` and the CI-mode e2e.
- [ ] **Review:** a fresh code review. Fix what it finds.
- [ ] **Ship:** push, wait for CI, and check live at 360px.
