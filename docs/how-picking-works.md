# How practice picks the next question

Every number below lives in [`src/lib/tuning.ts`](../src/lib/tuning.ts). To change how practice behaves:

1. Edit a number in `tuning.ts`.
2. Run `npm run sim` to see what it does (table below).
3. Run `npm run check`, then push to main. GitHub reruns every check, so the site updates in 5 to 8 minutes.

## The four steps

**1. The pool.** Your settings choose the words: deck + level. Vocab N4 is 505 words, grammar N5 is 49 patterns.

**2. The question type.** A fixed mode always uses that type. **Hỗn hợp** draws one from `MIXED_BAG`:

| Deck     | Bag                                                                                                      |
| -------- | -------------------------------------------------------------------------------------------------------- |
| Kanji    | choice ×3, type ×2, spell ×2, match ×1                                                                   |
| Vocab    | choice ×3, type ×2, spell ×2, match ×1, fill ×3, hyouki (表記) ×1, iikae (言い換え) ×1, youhou (用法) ×1 |
| Grammar  | grammar ×2, order ×1, choice ×1, star (★) ×1, bunshou (文章の文法) ×1                                    |
| Đọc hiểu | dokkai (読解) ×1                                                                                         |

表記, 言い換え, 用法, ★, 文章の文法 and reading questions come from their own list (`src/data/jlpt/`), never mixed into the other modes. A passage asks one of its questions at random each time. The Đọc hiểu deck's passages are its whole pool, so at N5, with 18 passages, its gap is a third of that: 6 questions. They wait out the same 12-question gap; in Hỗn hợp, if every one of them is still waiting, a Trắc nghiệm question is asked instead.

A Trắc nghiệm question then draws what it asks for from `CHOICE_KINDS`: meaning, Hán Việt, "which word" or reading.

**3. The lottery.** Every word in the pool gets tickets, and one word is drawn at random in proportion to them. A word with 3 tickets is three times as likely as one with 1.

| Word                                     | Tickets                                      | Setting                                                         |
| ---------------------------------------- | -------------------------------------------- | --------------------------------------------------------------- |
| Never asked                              | 1 + 1 = **2**                                | `BASE_TICKETS`, `UNSEEN_BONUS`                                  |
| Answered before                          | **1**                                        | `BASE_TICKETS`                                                  |
| Missed                                   | 1 + 3 × misses ÷ (rights + 1), **at most 3** | `MISS_BOOST`, `MAX_TICKETS`                                     |
| Learned (≥ 3 right, ≥ 2 rights per miss) | tickets × **0.4**                            | `LEARNED_FACTOR`, `LEARNED_MIN_RIGHT`, `LEARNED_RIGHT_PER_MISS` |
| Asked in the last 12 questions           | **0**, can't be drawn                        | `GAP`                                                           |

Không biết counts as a miss, the same as any wrong answer. Nothing is scheduled: a missed word simply goes back into the lottery with a few more tickets.

**4. The gap.** A word can't come back until 12 other questions have passed. A Kéo nối round counts as one question, and all 5 of its words wait. In a small set the gap shrinks to a third of the set (`GAP_MAX_SHARE`): a 20-word set waits 6. That way there are always words left to ask. If every word is waiting, the one asked longest ago goes first.

The last 12 questions are saved, so a refresh doesn't let a word straight back. Changing deck or level starts a fresh memory.

Wrong options are plain random picks. They don't use tickets and don't count as asked. Điền chỗ trống has one more rule: a word that would also be right in the blank (`src/data/synonyms.ts`) is never offered as a wrong option.

## `npm run sim`

The simulation plays 3000 questions per set. One word is missed every time it comes up (the worst case); every other word was answered right once. With the current numbers:

| Set        | Words | Mode     | Fewest questions between repeats | Missed word every | Known word every |
| ---------- | ----- | -------- | -------------------------------- | ----------------- | ---------------- |
| Vocab N4   | 505   | one type | 12                               | ~97               | ~509             |
| Vocab N4   | 505   | Hỗn hợp  | 12                               | ~107              | ~482             |
| Kanji N5   | 99    | Hỗn hợp  | 12                               | ~22               | ~69              |
| Grammar N5 | 49    | one type | 12                               | ~17               | ~51              |

**What to turn:**

- **Missed words back more often:** raise `MAX_TICKETS` (and `MISS_BOOST`), or lower `GAP`.
- **Fewer repeats overall:** raise `GAP`.
- **New words sooner:** raise `UNSEEN_BONUS`.
- **Learned words almost never:** lower `LEARNED_FACTOR`.

## Daily goal, stamps and ranks

These numbers are in `tuning.ts` too. They never change what practice asks.

| Setting                             | Value                                                                 | What it does                                                                                 |
| ----------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `DEFAULT_GOAL`                      | 20                                                                    | Answers a day until changed in settings. Every answered word counts: a Kéo nối round adds 5. |
| `GOAL_CHOICES`                      | 10, 20, 40                                                            | The one-tap goal chips on Cài đặt.                                                           |
| `GOAL_MIN`, `GOAL_MAX`, `GOAL_STEP` | 5, 200, 5                                                             | A custom goal's range, and the step of the − / + buttons.                                    |
| `FALLBACK_STAMP`                    | 道                                                                    | The stamp for a goal day with no kanji answered right.                                       |
| `STAMP_WEEKS`                       | 8                                                                     | Weeks on the Tiến độ stamp card.                                                             |
| `RANKS`                             | 10級 at 1 goal day … 1級 at 60, 初段 at 100, 二段 at 200, 三段 at 365 | Rank by _total_ goal days; it never goes down.                                               |

The day log is kept in the browser under `tango-dojo:days`, one record per day. A day counts as a goal day by the goal in force on that day; changing the goal later never rewrites past stamps.
