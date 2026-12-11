const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { addToResultQuestion, takeFromResultQuestion, fingersJoinQuestion, equationApartChoiceQuestion, moreOrFewerQuestion } from "./PuttingTogetherAndTakingApartTest";\r
import { putTogetherTotalQuestion, missingAddendQuestion, whoHasMoreQuestion, whoHasMoreBigQuestion, addOrTakeAwayQuestion } from "./WordProblemsWithin10Test";\r
import { decomposeSmallQuestion, decomposeLargeQuestion, secondWayQuestion, moreThanOneWayQuestion, equalPartsQuestion } from "./DecomposingNumbersTest";\r
import { smallComplementQuestion, nearTenComplementQuestion, middleComplementQuestion, makeTenNoPictureQuestion, verifyPairQuestion } from "./MakingTenTest";\r
import { additionFactQuestion, subtractionFactQuestion, doublesFactQuestion, missingToFiveQuestion, subtractAllQuestion } from "./FastFactsWithin5Test";\r
import { composeTeenQuestion, decomposeTeenQuestion, oneShowsQuestion, digitSwapTrapQuestion, teenNoPictureQuestion } from "./TeenNumbersTest";\r
import { noRepeats } from "./labHelp";\r
\r
// ---------- cumulative end-of-module test: Addition, Subtraction, and Teen\r
// Numbers ----------\r
// 30 questions, 5 drawn from each of the 6 units' own *Test.tsx question\r
// banks. Pictures follow the same rule as the unit Tests: they show only what\r
// the question gives. "How many more?" is an optional Practice challenge and\r
// is never tested here (user decision D1).\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as every other lab's own ModuleTest.tsx). Keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 30;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  // noRepeats: no prompt appears twice in one sitting.\r
  questions: noRepeats([\r
    // Put Together and Take Away\r
    addToResultQuestion,\r
    takeFromResultQuestion,\r
    fingersJoinQuestion,\r
    equationApartChoiceQuestion,\r
    moreOrFewerQuestion,\r
    // Story Problems to 10\r
    putTogetherTotalQuestion,\r
    missingAddendQuestion,\r
    whoHasMoreQuestion,\r
    whoHasMoreBigQuestion,\r
    addOrTakeAwayQuestion,\r
    // Break Numbers Apart\r
    decomposeSmallQuestion,\r
    decomposeLargeQuestion,\r
    secondWayQuestion,\r
    moreThanOneWayQuestion,\r
    equalPartsQuestion,\r
    // Make 10\r
    smallComplementQuestion,\r
    nearTenComplementQuestion,\r
    middleComplementQuestion,\r
    makeTenNoPictureQuestion,\r
    verifyPairQuestion,\r
    // Fast Facts to 5\r
    additionFactQuestion,\r
    subtractionFactQuestion,\r
    doublesFactQuestion,\r
    missingToFiveQuestion,\r
    subtractAllQuestion,\r
    // Teen Numbers\r
    composeTeenQuestion,\r
    decomposeTeenQuestion,\r
    oneShowsQuestion,\r
    digitSwapTrapQuestion,\r
    teenNoPictureQuestion,\r
  ]),\r
  // Passes at 5 stars.\r
  passScore: 28,\r
};\r
`;export{e as default};
