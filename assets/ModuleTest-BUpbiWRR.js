const e=`import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../dwKit";
import { groupsPicQuestion as u1GroupsPic, meaningYesNoQuestion, rowsQuestion, twoMeaningsQuestion, whichTellsQuestion } from "./WhatDivisionMeansTest";
import { boxMeansYesNoQuestion, checksQuestion, claimQuestion, divisorQuestion, equalsFirstQuestion, thinkQuestion, totalStoryQuestion, whichHelpsQuestion } from "./UnknownFactorTest";
import { closeYesNoQuestion, fromFiveQuestion, fromTenQuestion, hardFactQuestion, skipQuestion, squaresQuestion } from "./FactFluencyTest";
import { anotherStepYesNoQuestion, equationQuestion, groupsTotalQuestion, shareThenQuestion, shareTwiceQuestion, wholeStoryQuestion } from "./TwoStepWordProblemsTest";

// ---------- cumulative end-of-module test: Division & Word Problems (rebuilt 2026-12-06) ----------
// 25 questions from the 4 units' own *Test.tsx generators (2026-12-09, Unit 4
// merged into Unit 2): What Division Means 5, Division and Missing Numbers 8,
// Division Facts 6, Two-Step Word Problems 6. Each generator is its own random draw, so retakes
// differ. The Yes / No questions (what the answer counts, someone's ÷ answer,
// one more row, what the box counts, another step) each draw
// Yes or No on their own here; every one has a follow-up. Pass 23 of 25
// (5 stars, shared/engine/moduleStars.ts).

// Hand-maintained (calling every generator just to count would burn a
// random draw): keep in sync with \`questions\` below.
export const MODULE_TEST_TOTAL = 25;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  // No prompt twice in one sitting, and (round 4, C4-03) no fact twice: a fact can come from two
  // units, and one question must not print another one's answer (dwKit distinctQ). Mr. Lee 2026-12-10
  // (rule page Q3): "Think in tens" is 9 groups only, so its round 5 draw-it-first order is gone.
  questions: distinctQ([
    // What Division Means
    u1GroupsPic,
    // Round 5 (English out-of-lane): Unit 1's "Which equation tells the story?" (Mr. Lee's decision 1),
    // in place of the words-only hard share (the same sharing story, with its typed follow-up).
    whichTellsQuestion,
    rowsQuestion,
    meaningYesNoQuestion,
    twoMeaningsQuestion,
    // Division and Missing Numbers (with the old Unit 4, merged 2026-12-09)
    thinkQuestion,
    claimQuestion,
    whichHelpsQuestion,
    checksQuestion,
    divisorQuestion,
    totalStoryQuestion,
    equalsFirstQuestion,
    boxMeansYesNoQuestion,
    // Division Facts (strategy first)
    skipQuestion,
    fromFiveQuestion,
    fromTenQuestion,
    squaresQuestion,
    closeYesNoQuestion,
    hardFactQuestion,
    // Two-Step Word Problems
    groupsTotalQuestion,
    equationQuestion,
    anotherStepYesNoQuestion,
    shareTwiceQuestion,
    shareThenQuestion,
    wholeStoryQuestion,
  ]),
  // Passes at 5 stars.
  passScore: 23,
};
`;export{e as default};
