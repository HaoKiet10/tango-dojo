import type { MockKind } from "../../data/mock/types";

/** Vietnamese names of the JLPT question types, with the Japanese name. */
export const KIND_LABELS: Record<MockKind, string> = {
  "kanji-reading": "Cách đọc kanji · 漢字読み",
  hyouki: "Chính tả kanji · 表記",
  bunmyaku: "Từ hợp ngữ cảnh · 文脈規定",
  iikae: "Từ đồng nghĩa · 言い換え類義",
  youhou: "Cách dùng từ · 用法",
  "grammar-form": "Chọn ngữ pháp · 文法形式の判断",
  star: "Câu ★ · 文の組み立て",
  bunshou: "Ngữ pháp trong đoạn văn · 文章の文法",
  short: "Đoạn ngắn · 内容理解（短文）",
  medium: "Đoạn vừa · 内容理解（中文）",
  long: "Đoạn dài · 内容理解（長文）",
  info: "Tìm thông tin · 情報検索",
};

export const SECTION_LABELS = {
  moji: "Chữ · Từ vựng 文字・語彙",
  "bunpou-dokkai": "Ngữ pháp · Đọc hiểu 文法・読解",
} as const;
