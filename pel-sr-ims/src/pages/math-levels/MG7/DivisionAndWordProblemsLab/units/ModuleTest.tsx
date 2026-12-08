import { moduleStars } from "../../../shared/engine/moduleStars";
import { nodeText } from "../../../shared/engine/noRepeat";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { groupsPicQuestion as u1GroupsPic, meaningYesNoQuestion, rowsQuestion, shareWordsQuestion, twoMeaningsQuestion } from "./WhatDivisionMeansTest";
import { boxSecondQuestion as u2BoxSecond, checksQuestion, claimQuestion, thinkQuestion, whichHelpsQuestion } from "./UnknownFactorTest";
import { closeYesNoQuestion, fromFiveQuestion, fromTenQuestion, hardFactQuestion, squaresQuestion } from "./FactFluencyTest";
import { boxMeansYesNoQuestion, divisorQuestion, equalsFirstQuestion, sameThingQuestion, totalStoryQuestion } from "./DeterminingUnknownTest";
import { aboutRightYesNoQuestion, anotherStepYesNoQuestion, equationQuestion, shareTwiceQuestion, wholeStoryQuestion } from "./TwoStepWordProblemsTest";

// ---------- cumulative end-of-module test: Division & Word Problems (rebuilt 2026-12-06) ----------
// 25 questions, 5 drawn from each of the 5 units' own *Test.tsx generators
// (the rebuilt tests). Each generator is its own random draw, so retakes
// differ. The Yes / No questions (what the answer counts, someone's ÷ answer,
// one more row, what the box counts, another step, about right) each draw
// Yes or No on their own here; every one has a follow-up. Pass 23 of 25
// (5 stars, shared/engine/moduleStars.ts).

// Hand-maintained (calling every generator just to count would burn a
// random draw): keep in sync with `questions` below.
export const MODULE_TEST_TOTAL = 25;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

/** No prompt twice in one sitting, by its words (a fact can come from two units). */
function distinctWords(gens: (() => TestQuestion[])[]): (() => TestQuestion[])[] {
  let used = new Set<string>();
  const texts = (q: TestQuestion) => [nodeText(q.step.prompt), ...(q.followUp ? [nodeText(q.followUp.prompt)] : [])].filter(Boolean);
  return gens.map((g, i) => () => {
    if (i === 0) used = new Set();
    let qs = g();
    for (let k = 0; k < 30 && qs.some((q) => texts(q).some((t) => used.has(t))); k++) qs = g();
    qs.forEach((q) => texts(q).forEach((t) => used.add(t)));
    return qs;
  });
}

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctWords([
    // What Division Means
    u1GroupsPic,
    shareWordsQuestion(true),
    rowsQuestion,
    meaningYesNoQuestion,
    twoMeaningsQuestion,
    // Division and Missing Factors
    thinkQuestion,
    claimQuestion,
    whichHelpsQuestion,
    checksQuestion,
    u2BoxSecond,
    // Division Facts (strategy first)
    fromFiveQuestion,
    fromTenQuestion,
    squaresQuestion,
    closeYesNoQuestion,
    hardFactQuestion,
    // Find the Missing Number
    sameThingQuestion,
    divisorQuestion,
    boxMeansYesNoQuestion,
    equalsFirstQuestion,
    totalStoryQuestion,
    // Two-Step Word Problems
    equationQuestion,
    anotherStepYesNoQuestion,
    shareTwiceQuestion,
    aboutRightYesNoQuestion,
    wholeStoryQuestion,
  ]),
  // Passes at 5 stars.
  passScore: 23,
};
