/** Thi thử (mock test) papers. Original questions in the JLPT format; never shown in practice. */

/** The JLPT question types (大問) for 言語知識 and 読解. */
export type MockKind =
  | "kanji-reading"
  | "hyouki"
  | "bunmyaku"
  | "iikae"
  | "youhou" // 文字・語彙
  | "grammar-form"
  | "star"
  | "bunshou" // 文法
  | "short"
  | "medium"
  | "long"
  | "info"; // 読解

/**
 * One question. `prompt` is Japanese; ［…］ marks the underlined part. For "star", the prompt holds the
 * fixed text with ＿＿ blanks and exactly one ★. `vi` is the Vietnamese explanation shown in the review.
 */
export interface MockQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  vi: string;
}

/** A passage with its questions. Line breaks are kept; information-search tables are plain lines. */
export interface MockPassage {
  id: string;
  text: string;
  questions: MockQuestion[];
}

export interface MockPart {
  kind: MockKind;
  instructions: string;
  questions?: MockQuestion[];
  passages?: MockPassage[];
}

export interface MockSection {
  id: "moji" | "bunpou-dokkai";
  minutes: number;
  parts: MockPart[];
}

/** A published paper is frozen: fixes that change a question's meaning or answer get a new paper id. */
export interface MockPaper {
  id: string;
  level: 5 | 4 | 3;
  title: string;
  sections: MockSection[];
}
