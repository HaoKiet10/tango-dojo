# Tango Dojo — Cài đặt page, and Ngữ pháp + Kana merged into Học

Date: 2026-11-30 · Status: awaiting approval · Size: small change (short design)

## Intent

The user wants a proper settings page for the daily target. The phone tab bar already has five tabs, so a sixth would cramp it. The user chose to combine Ngữ pháp and Kana into one tab, which frees a slot for **Cài đặt**.

## Goals

- **Tabs** (phone and desktop): Luyện tập · Học · Thi thử · Tiến độ · Cài đặt. Five tabs, with labels at their current size.
- **Học 学習:** a switch at the top, `[ Ngữ pháp 文法 | Kana かな ]`. Each part is today's page, unchanged, and the last part used is remembered.
- **Cài đặt 設定:**
  - **Mục tiêu mỗi ngày:** chips 10 / 20 / 40 câu, plus a custom number with − / + buttons in steps of 5. The number can also be typed, from 5 to 200.
  - **Âm thanh 音:** the sound switch, moved out of the practice settings.
  - **Xóa tiến độ:** moved from Tiến độ. It keeps its confirm and its current behaviour: word progress is cleared, stamps and rank are kept.
- **Practice settings** keep only deck, level and practice type.

## Non-goals

- No new settings beyond the three listed.
- The grammar reference and kana drills themselves are unchanged.

## Anti-goals

- **Breaking old links.** `#/grammar` and `#/kana` must still open the right part of Học.
- **Rewriting past stamps** when the goal changes. A day is judged by the goal in force that day, as now.
- **A goal that can't be reached or makes no sense.** Values are kept to 5–200.

## Approaches (custom goal input)

- **Chosen: a number box with − / + buttons, in steps of 5.** Easy with a thumb, and exact values can still be typed.
- **A slider:** fiddly to land on an exact number at 360px.
- **A plain number box:** opens the phone keyboard every time.

## Design

**Routes**
- `#/learn` opens Học, with `#/learn/grammar` and `#/learn/kana` for each part.
- `#/grammar` and `#/kana` map to those parts.
- `#/settings` opens Cài đặt.
- `#/learn` alone opens the part used last, saved under `tango-dojo:learn`, or Ngữ pháp the first time.

**Navigation**
- `NAV` becomes Luyện tập (practice), Học (learn), Thi thử (mock), Tiến độ (progress), Cài đặt (settings).
- The Học icon is the current book icon, and Cài đặt gets a gear icon.
- Học stays selected on either part.

**Settings data**
- `Settings.goal` accepts any whole number from 5 to 200.
- `loadSettings` keeps a stored goal in that range and falls back to 20 otherwise.
- The tuning numbers `GOAL_MIN = 5`, `GOAL_MAX = 200` and `GOAL_STEP = 5` join `GOAL_CHOICES`.

**The goal control**
- The chips show the preset values; a chip is selected when the goal equals it.
- The − / + buttons and the number box always show the current goal:
  - − and + move it to the next multiple of 5, staying within 5–200.
  - A typed value is applied when you leave the box or press Enter, rounded to a whole number and clamped to the range.
- All controls are ≥ 44px on this page, since it's a full page rather than a compact sheet.

**Reset** goes from ProgressPage to SettingsPage. The confirm text stays "Xóa toàn bộ tiến độ đã lưu?", now followed by "(Con dấu và cấp được giữ lại.)" so the kept stamps aren't a surprise.

**Tiến độ** loses the reset link and nothing else.

## Testing

**Unit tests:**
- The route parsing, including the old links and the remembered part.
- Tab order and labels.
- The Học switch.
- Goal chips and the custom box: stepping, typing, clamping, persisting.
- `loadSettings` with goal values 7, 35, 0, 500 and "x".
- Sound moved: it's on the Cài đặt page and gone from the practice settings.
- Reset on Cài đặt: it clears progress and keeps stamps.

**Browser checks** on all screen sizes:
- Cài đặt and Học fit 360px with no horizontal scroll.
- Tap targets are ≥ 44px.
- The five tab labels each fit inside their tab.
- Old `#/kana` links open the Kana part.

## Left to the builder

- Component split.
- The exact gear icon.
- Whether the Học switch sits in the page title row or below it.
