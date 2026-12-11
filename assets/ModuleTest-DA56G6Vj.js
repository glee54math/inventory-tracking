const n=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { plus10CrossQuestion, minus10CrossQuestion, minus100Question, edgeQuestion, claimQuestion } from "./MentalMathTenHundredTest";\r
import { twoNewTenQuestion, threeQuestion, fourManyOnesQuestion, newTensQuestion, totalChoiceQuestion } from "./AddingFourTwoDigitNumbersTest";\r
import { addOneQuestion, sub2Question, sub3ZeroTensQuestion, estimateQuestion, makesSenseQuestion } from "./AddSubtractWithin1000Test";\r
import { newTenCountQuestion, sameAmountQuestion, orderMissingQuestion, critiqueQuestion, critiqueFixQuestion } from "./ExplainingStrategiesTest";\r
\r
// ---------- cumulative end-of-module test: Adding and Subtracting to 1000 ----------\r
// 20 questions, 5 from each unit's own *Test.tsx bank, in unit order (rebuilt\r
// 2026-12-03). Unit 1 (Fast Facts to 20) was dropped by Mr. Lee on 2026-12-03:\r
// MG2 "Fast Facts to 20" already covers those facts.\r
\r
// Hand-maintained (as in every lab) — keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // 1 Add or Subtract 10 or 100\r
    plus10CrossQuestion,\r
    minus10CrossQuestion,\r
    minus100Question,\r
    edgeQuestion,\r
    claimQuestion,\r
    // 2 Adding Two-Digit Numbers\r
    twoNewTenQuestion,\r
    threeQuestion,\r
    fourManyOnesQuestion,\r
    newTensQuestion,\r
    totalChoiceQuestion,\r
    // 3 Adding and Subtracting Within 1000\r
    addOneQuestion,\r
    sub2Question,\r
    sub3ZeroTensQuestion,\r
    estimateQuestion,\r
    makesSenseQuestion,\r
    // 4 Why It Works\r
    newTenCountQuestion,\r
    sameAmountQuestion,\r
    orderMissingQuestion,\r
    critiqueQuestion,\r
    critiqueFixQuestion,\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{n as default};
