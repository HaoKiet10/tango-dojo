import type { MockQuestion } from "../mock/types";
import type { Level } from "../types";

/** JLPT-format practice types in Luyện tập (written content, separate from mock papers). */
export type JlptKind = "hyouki" | "star" | "iikae" | "youhou";

/** A practice question in the mock-paper shape, with its level. */
export type JlptQuestion = MockQuestion & { level: Level };
