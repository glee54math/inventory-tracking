const n=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { clearTenQuestion, midThreeTenQuestion, boundaryTenQuestion, hundredsDigitTenQuestion, jayTenQuestion } from "./RoundingToNearestTenTest";\r
import { justBeforeHundredQuestion, midHundredQuestion, boundaryHundredQuestion, twoWayHundredQuestion, jayHundredQuestion } from "./RoundingToNearestHundredTest";\r
import { addTenQuestion, addBothQuestion, subOneQuestion, subZeroQuestion, anaQuestion } from "./AddingAndSubtractingWithin1000Test";\r
import { distinct } from "../logic";\r
\r
// ---------- cumulative end-of-module test: Round, Add, and Subtract within 1,000 ----------\r
// Rebuilt 2026-12-05. 15 questions, 5 from each unit's own *Test.tsx bank, in\r
// unit order. Every generator is a fresh random draw, so a retake never replays\r
// the same 20 questions. Words only, no colored words. Yes / No questions are\r
// Yes half the time (each draw decides first), and each has a typed follow-up\r
// (Q4). Unit 4 "Multiplying by Tens" moved to MG7 on 2026-12-05 (Q3): 20 → 15\r
// questions, pass 19 → 14 (both are "5 stars" in moduleStars.ts).\r
\r
// Hand-maintained (as in every lab) — keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 15;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinct([\r
    // 1 Rounding to the Nearest Ten\r
    clearTenQuestion,\r
    midThreeTenQuestion,\r
    boundaryTenQuestion,\r
    hundredsDigitTenQuestion,\r
    jayTenQuestion,\r
    // 2 Rounding to the Nearest Hundred\r
    justBeforeHundredQuestion,\r
    midHundredQuestion,\r
    boundaryHundredQuestion,\r
    twoWayHundredQuestion,\r
    jayHundredQuestion,\r
    // 3 Adding and Subtracting Within 1000\r
    addTenQuestion,\r
    addBothQuestion,\r
    subOneQuestion,\r
    subZeroQuestion,\r
    anaQuestion,\r
  ]),\r
  // Passes at 5 stars.\r
  passScore: 14,\r
};\r
`;export{n as default};
