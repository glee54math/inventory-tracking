import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { countOnLargerNumberQuestion, countOnSmallFirstChoiceQuestion, countOnSmallFirstNumberQuestion, countBackHowManyTimesChoiceQuestion, countBackCrossNumberQuestion } from "./CountingOnAndBackTest";
import { gapToTenQuestion, makeTenNearTenNumberQuestion, wrongAddendChoiceQuestion, subtractBridgeNumberQuestion, equivalentSumNumberQuestion } from "./MakingTenAndDecomposingTest";
import { addToResultNumberQuestion, changeUnknownRoleChoiceQuestion, addToStartKeywordTrapChoiceQuestion, takeFromResultNumberQuestion, takeFromChangeNumberQuestion } from "./AddToTakeFromWordProblemsTest";
import { ptaTotalNumberQuestion, ptaAddendNumberQuestion, compareDiffMoreNumberQuestion, compareDiffFewerDirectionChoiceQuestion, compareSmallerUnknownNumberQuestion } from "./PutTogetherCompareWordProblemsTest";
import { factsWithin20SubNumberQuestion, factsWithin20AddNumberQuestion, threeAddendGroupingChoiceQuestion, threeAddendSumNumberQuestion, orderDoesNotMatterQuestion } from "./FluencyFactsWithin20Test";
import { sameBothSidesPictureQuestion, unknownOnLeftNumberQuestion, backwardsEquationTrueFalseQuestion, trivialTrueFalseQuestion, findUnknownSecondAddendNumberQuestion } from "./EqualSignAndEquationsTest";
import { noRegroupEasyQuestion, regroupStandardQuestion, regroupRoundTenQuestion, smallFirstQuestion, forgotCarryChoiceQuestion } from "./AddingTwoDigitOneDigitTest";

// ---------- cumulative end-of-module test: Add, Take Away, and Make 10 (MG2) ----------
// 35 questions, 5 drawn from each of the 7 units' own *Test.tsx question
// banks — same reuse pattern as MM1 Ratio Lab's, MM1 Negative Numbers', and
// MK1 Counting and Cardinality's own units/ModuleTest.tsx.

// Hand-maintained rather than computed from the array below (same reasoning
// as every other lab's own MODULE_TEST_TOTAL) — keep in sync with
// `questions.length`.
export const MODULE_TEST_TOTAL = 35;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // Counting On and Counting Back
    countOnLargerNumberQuestion,
    countOnSmallFirstChoiceQuestion,
    // all6 C1-12: a typed small-number-first sum (count back is still asked twice).
    countOnSmallFirstNumberQuestion,
    countBackHowManyTimesChoiceQuestion,
    countBackCrossNumberQuestion,
    // Making Ten
    gapToTenQuestion,
    makeTenNearTenNumberQuestion,
    wrongAddendChoiceQuestion,
    subtractBridgeNumberQuestion,
    equivalentSumNumberQuestion,
    // Add To and Take From Stories
    addToResultNumberQuestion,
    changeUnknownRoleChoiceQuestion,
    addToStartKeywordTrapChoiceQuestion,
    takeFromResultNumberQuestion,
    // At most one start-missing story (addToStartKeywordTrapChoiceQuestion): 1st graders meet them, 2nd graders master them.
    takeFromChangeNumberQuestion,
    // Put Together and Compare Stories
    ptaTotalNumberQuestion,
    ptaAddendNumberQuestion,
    compareDiffMoreNumberQuestion,
    compareDiffFewerDirectionChoiceQuestion,
    // all6 C1-12: the "fewer" (smaller unknown) typed compare.
    compareSmallerUnknownNumberQuestion,
    // Fast Facts to 20
    // all6 C1-12: a take-away fact (adding is still asked by factsWithin20AddNumberQuestion).
    factsWithin20SubNumberQuestion,
    factsWithin20AddNumberQuestion,
    threeAddendGroupingChoiceQuestion,
    threeAddendSumNumberQuestion,
    orderDoesNotMatterQuestion,
    // Equal Sign and Number Sentences
    sameBothSidesPictureQuestion,
    unknownOnLeftNumberQuestion,
    backwardsEquationTrueFalseQuestion,
    trivialTrueFalseQuestion,
    findUnknownSecondAddendNumberQuestion,
    // Adding Ones to a Number (Unit 7, moved here from Place Value to 120 on
    // 2026-11-28). u7 round 1: no new ten, a new ten, lands on a ten, the
    // smaller number first (typed), and the forgot-the-new-ten choice. Each
    // draws from its own pool, so none repeats another.
    noRegroupEasyQuestion,
    regroupStandardQuestion,
    regroupRoundTenQuestion,
    smallFirstQuestion,
    forgotCarryChoiceQuestion,
  ],
  // Passes at 5 stars (over 90% of 35).
  passScore: 32,
};
