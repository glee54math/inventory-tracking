const n=`import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { plus10CrossQuestion, minus10CrossQuestion, minus100Question, edgeQuestion, claimQuestion } from "./MentalMathTenHundredTest";
import { twoNewTenQuestion, threeQuestion, fourManyOnesQuestion, newTensQuestion, totalChoiceQuestion } from "./AddingFourTwoDigitNumbersTest";
import { addOneQuestion, sub2Question, sub3ZeroTensQuestion, estimateQuestion, makesSenseQuestion } from "./AddSubtractWithin1000Test";
import { newTenCountQuestion, sameAmountQuestion, orderMissingQuestion, critiqueQuestion, critiqueFixQuestion } from "./ExplainingStrategiesTest";

// ---------- cumulative end-of-module test: Adding and Subtracting to 1000 ----------
// 20 questions, 5 from each unit's own *Test.tsx bank, in unit order (rebuilt
// 2026-12-03). Unit 1 (Fast Facts to 20) was dropped by Mr. Lee on 2026-12-03:
// MG2 "Fast Facts to 20" already covers those facts.

// Hand-maintained (as in every lab) — keep in sync with \`questions.length\`.
export const MODULE_TEST_TOTAL = 20;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // 1 Add or Subtract 10 or 100
    plus10CrossQuestion,
    minus10CrossQuestion,
    minus100Question,
    edgeQuestion,
    claimQuestion,
    // 2 Adding Two-Digit Numbers
    twoNewTenQuestion,
    threeQuestion,
    fourManyOnesQuestion,
    newTensQuestion,
    totalChoiceQuestion,
    // 3 Adding and Subtracting Within 1000
    addOneQuestion,
    sub2Question,
    sub3ZeroTensQuestion,
    estimateQuestion,
    makesSenseQuestion,
    // 4 Why It Works
    newTenCountQuestion,
    sameAmountQuestion,
    orderMissingQuestion,
    critiqueQuestion,
    critiqueFixQuestion,
  ],
  // Passes at 5 stars.
  passScore: 19,
};
`;export{n as default};
