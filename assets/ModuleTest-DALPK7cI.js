const n=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { smallPairsQuestion, smallClassifyQuestion, largerClassifyQuestion, scatteredClassifyQuestion, mixedUpQuestion } from "./DeterminingOddAndEvenTest";\r
import { smallEqualAddendsQuestion, largerEqualAddendsQuestion, leeChoiceSmallQuestion, fixItQuestion, canSplitLargerQuestion } from "./EvenNumbersAsEqualAddendsTest";\r
import { smallArrayTotalQuestion, largerArrayTotalQuestion, rowsCountQuestion, sameTotalQuestion } from "./RectangularArraysFindingTotalTest";\r
import { rowsEquationQuestion, columnsEquationQuestion, reverseArrayQuestion, leeRightQuestion, totalFromEquationQuestion } from "./ArraysAsEqualAddendEquationsTest";\r
\r
// ---------- cumulative end-of-module test: Even/Odd & Arrays ----------\r
// Rebuilt 2026-12-03 (round-0 build). 20 questions, 5 drawn from each of the\r
// 4 units' own *Test.tsx banks (one per skill family: pairs/classify/mix,\r
// write/check/fix equal addends and the odd trap, array totals incl. the\r
// turned array, row/column equations incl. the flip).\r
\r
// Hand-maintained: keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Odd or Even\r
    smallPairsQuestion,\r
    smallClassifyQuestion,\r
    largerClassifyQuestion,\r
    scatteredClassifyQuestion,\r
    mixedUpQuestion,\r
    // Equal Addends\r
    smallEqualAddendsQuestion,\r
    largerEqualAddendsQuestion,\r
    leeChoiceSmallQuestion,\r
    fixItQuestion,\r
    canSplitLargerQuestion,\r
    // Arrays: How Many in All?\r
    smallArrayTotalQuestion,\r
    largerArrayTotalQuestion,\r
    rowsCountQuestion,\r
    // 2 questions (round 1, C1-06): same total? look the same? (turnedTotal dropped to keep 5 per unit)\r
    sameTotalQuestion,\r
    // Arrays and Equations\r
    rowsEquationQuestion,\r
    columnsEquationQuestion,\r
    reverseArrayQuestion,\r
    leeRightQuestion,\r
    totalFromEquationQuestion,\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{n as default};
