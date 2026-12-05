import { N3_1 } from "./n3-1";
import { N3_2 } from "./n3-2";
import { N3_3 } from "./n3-3";
import { N4_1 } from "./n4-1";
import { N4_2 } from "./n4-2";
import { N4_3 } from "./n4-3";
import { N5_1 } from "./n5-1";
import { N5_2 } from "./n5-2";
import type { MockPaper } from "./types";

/** Every published mock paper. Nothing in practice may import from this folder. */
export const MOCK_PAPERS: MockPaper[] = [N5_1, N5_2, N4_1, N4_2, N4_3, N3_1, N3_2, N3_3];
