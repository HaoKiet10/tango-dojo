import type { Deck } from "../data/types";
import type { LevelFilter, Mode } from "../lib/progress";

export const MODE_LABELS: Record<Mode, { vi: string; ja: string }> = {
  mixed: { vi: "Hỗn hợp", ja: "ミックス" },
  choice: { vi: "Trắc nghiệm", ja: "選択" },
  match: { vi: "Kéo nối", ja: "マッチング" },
  type: { vi: "Gõ cách đọc", ja: "読み入力" },
  spell: { vi: "Ghép cách đọc", ja: "読み並べ" },
  fill: { vi: "Điền chỗ trống", ja: "穴埋め" },
  cards: { vi: "Thẻ ghi nhớ", ja: "カード" },
  grammar: { vi: "Chọn ngữ pháp", ja: "文法形式" },
  order: { vi: "Sắp xếp câu", ja: "並べ替え" },
  hyouki: { vi: "Chính tả kanji", ja: "表記" },
  star: { vi: "Câu ★", ja: "文の組み立て" },
  iikae: { vi: "Từ đồng nghĩa", ja: "言い換え" },
  youhou: { vi: "Cách dùng từ", ja: "用法" },
  bunshou: { vi: "Ngữ pháp đoạn văn", ja: "文章の文法" },
  dokkai: { vi: "Đọc hiểu", ja: "読解" },
};
export const DECK_LABELS: Record<Deck, { full: string; short: string }> = {
  kanji: { full: "Kanji 漢字", short: "Kanji" },
  vocab: { full: "Từ vựng 語彙", short: "Từ vựng" },
  grammar: { full: "Ngữ pháp 文法", short: "Ngữ pháp" },
  reading: { full: "Đọc hiểu 読解", short: "Đọc hiểu" },
};
export const LEVEL_LABELS: Record<LevelFilter, string> = {
  "5": "N5",
  "4": "N4",
  "3": "N3",
  both: "Tất cả",
};
