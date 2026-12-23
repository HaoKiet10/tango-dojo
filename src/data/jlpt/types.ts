import type { MockQuestion } from "../mock/types";
import type { Level } from "../types";

/** JLPT-format practice types in Luyện tập (written content, separate from mock papers). */
export type JlptKind = "hyouki" | "star" | "iikae" | "youhou" | "bunshou" | "dokkai";

/** A practice question in the mock-paper shape, with its level. */
export type JlptQuestion = MockQuestion & { level: Level };

/** A passage with several questions (文章の文法 gaps, or reading questions); practice asks one at a time. */
export interface JlptPassage {
  id: string;
  level: Level;
  kind: "bunshou" | "short" | "medium" | "long" | "info";
  text: string;
  questions: MockQuestion[];
}
