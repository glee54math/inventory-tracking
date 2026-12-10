const n=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { blocksNumberQuestion, blocksZeroTensQuestion, hundredsWorthQuestion, tensToNumberQuestion, onesZeroQuestion } from "./HundredsTensOnesTest";\r
import { count1Question, skip5Question, skip10ChoiceQuestion, skip100RandomQuestion, offset5Question } from "./CountingAndSkipCountingTest";\r
import { numToWordQuestion, wordToNumQuestion, numToExpandedQuestion, expandedMixedQuestion, zeroPlaceholderWordQuestion } from "./ReadingWritingNumbersTest";\r
import { diffHundredsSymbolQuestion, diffTensQuestion, diffOnesSymbolQuestion, formCompareWordQuestion, claimQuestion } from "./ComparingNumbersTest";\r
\r
// ---------- cumulative end-of-module test: Place Value to 1000 ----------\r
// 20 questions, 5 from each unit's own *Test.tsx bank (rebuilt 2026-12-03:\r
// 11 typed, 9 tap).\r
\r
// Hand-maintained: keep in sync with the \`questions\` array's length.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Hundreds, Tens, and Ones\r
    blocksNumberQuestion,\r
    blocksZeroTensQuestion,\r
    onesZeroQuestion,\r
    hundredsWorthQuestion,\r
    tensToNumberQuestion,\r
    // Counting and Skip-Counting to 1000\r
    count1Question,\r
    skip5Question,\r
    offset5Question,\r
    skip100RandomQuestion,\r
    skip10ChoiceQuestion,\r
    // Reading and Writing Numbers Three Ways\r
    wordToNumQuestion,\r
    numToExpandedQuestion,\r
    expandedMixedQuestion,\r
    numToWordQuestion,\r
    zeroPlaceholderWordQuestion,\r
    // Comparing Three-Digit Numbers\r
    diffHundredsSymbolQuestion,\r
    diffTensQuestion,\r
    diffOnesSymbolQuestion,\r
    formCompareWordQuestion,\r
    claimQuestion,\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{n as default};
