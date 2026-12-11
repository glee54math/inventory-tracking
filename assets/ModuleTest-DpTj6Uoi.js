const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { distinctQ } from "../dwKit";\r
import { groupsPicQuestion as u1GroupsPic, meaningYesNoQuestion, rowsQuestion, twoMeaningsQuestion, whichTellsQuestion } from "./WhatDivisionMeansTest";\r
import { boxMeansYesNoQuestion, checksQuestion, claimQuestion, divisorQuestion, equalsFirstQuestion, thinkQuestion, totalStoryQuestion, whichHelpsQuestion } from "./UnknownFactorTest";\r
import { closeYesNoQuestion, fromFiveQuestion, fromTenQuestion, hardFactQuestion, skipQuestion, squaresQuestion } from "./FactFluencyTest";\r
import { anotherStepYesNoQuestion, equationQuestion, groupsTotalQuestion, shareThenQuestion, shareTwiceQuestion, wholeStoryQuestion } from "./TwoStepWordProblemsTest";\r
\r
// ---------- cumulative end-of-module test: Division & Word Problems (rebuilt 2026-12-06) ----------\r
// 25 questions from the 4 units' own *Test.tsx generators (2026-12-09, Unit 4\r
// merged into Unit 2): What Division Means 5, Division and Missing Numbers 8,\r
// Division Facts 6, Two-Step Word Problems 6. Each generator is its own random draw, so retakes\r
// differ. The Yes / No questions (what the answer counts, someone's ÷ answer,\r
// one more row, what the box counts, another step) each draw\r
// Yes or No on their own here; every one has a follow-up. Pass 23 of 25\r
// (5 stars, shared/engine/moduleStars.ts).\r
\r
// Hand-maintained (calling every generator just to count would burn a\r
// random draw): keep in sync with \`questions\` below.\r
export const MODULE_TEST_TOTAL = 25;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  // No prompt twice in one sitting, and (round 4, C4-03) no fact twice: a fact can come from two\r
  // units, and one question must not print another one's answer (dwKit distinctQ). Mr. Lee 2026-12-10\r
  // (rule page Q3): "Think in tens" is 9 groups only, so its round 5 draw-it-first order is gone.\r
  questions: distinctQ([\r
    // What Division Means\r
    u1GroupsPic,\r
    // Round 5 (English out-of-lane): Unit 1's "Which equation tells the story?" (Mr. Lee's decision 1),\r
    // in place of the words-only hard share (the same sharing story, with its typed follow-up).\r
    whichTellsQuestion,\r
    rowsQuestion,\r
    meaningYesNoQuestion,\r
    twoMeaningsQuestion,\r
    // Division and Missing Numbers (with the old Unit 4, merged 2026-12-09)\r
    thinkQuestion,\r
    claimQuestion,\r
    whichHelpsQuestion,\r
    checksQuestion,\r
    divisorQuestion,\r
    totalStoryQuestion,\r
    equalsFirstQuestion,\r
    boxMeansYesNoQuestion,\r
    // Division Facts (strategy first)\r
    skipQuestion,\r
    fromFiveQuestion,\r
    fromTenQuestion,\r
    squaresQuestion,\r
    closeYesNoQuestion,\r
    hardFactQuestion,\r
    // Two-Step Word Problems\r
    groupsTotalQuestion,\r
    equationQuestion,\r
    anotherStepYesNoQuestion,\r
    shareTwiceQuestion,\r
    shareThenQuestion,\r
    wholeStoryQuestion,\r
  ]),\r
  // Passes at 5 stars.\r
  passScore: 23,\r
};\r
`;export{e as default};
