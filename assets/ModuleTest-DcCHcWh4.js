const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { countOnLargerNumberQuestion, countOnSmallFirstChoiceQuestion, countOnSmallFirstNumberQuestion, countBackHowManyTimesChoiceQuestion, countBackCrossNumberQuestion } from "./CountingOnAndBackTest";\r
import { gapToTenQuestion, makeTenNearTenNumberQuestion, wrongAddendChoiceQuestion, subtractBridgeNumberQuestion, equivalentSumNumberQuestion } from "./MakingTenAndDecomposingTest";\r
import { addToResultNumberQuestion, changeUnknownRoleChoiceQuestion, addToStartKeywordTrapChoiceQuestion, takeFromResultNumberQuestion, takeFromChangeNumberQuestion } from "./AddToTakeFromWordProblemsTest";\r
import { ptaTotalNumberQuestion, ptaAddendNumberQuestion, compareDiffMoreNumberQuestion, compareDiffFewerDirectionChoiceQuestion, compareSmallerUnknownNumberQuestion } from "./PutTogetherCompareWordProblemsTest";\r
import { factsWithin20SubNumberQuestion, factsWithin20AddNumberQuestion, threeAddendGroupingChoiceQuestion, threeAddendSumNumberQuestion, orderDoesNotMatterQuestion } from "./FluencyFactsWithin20Test";\r
import { sameBothSidesPictureQuestion, unknownOnLeftNumberQuestion, backwardsEquationTrueFalseQuestion, trivialTrueFalseQuestion, findUnknownSecondAddendNumberQuestion } from "./EqualSignAndEquationsTest";\r
import { noRegroupEasyQuestion, regroupStandardQuestion, regroupRoundTenQuestion, smallFirstQuestion, forgotCarryChoiceQuestion } from "./AddingTwoDigitOneDigitTest";\r
\r
// ---------- cumulative end-of-module test: Add, Take Away, and Make 10 (MG2) ----------\r
// 35 questions, 5 drawn from each of the 7 units' own *Test.tsx question\r
// banks — same reuse pattern as MM1 Ratio Lab's, MM1 Negative Numbers', and\r
// MK1 Counting and Cardinality's own units/ModuleTest.tsx.\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as every other lab's own MODULE_TEST_TOTAL) — keep in sync with\r
// \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 35;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Counting On and Counting Back\r
    countOnLargerNumberQuestion,\r
    countOnSmallFirstChoiceQuestion,\r
    // all6 C1-12: a typed small-number-first sum (count back is still asked twice).\r
    countOnSmallFirstNumberQuestion,\r
    countBackHowManyTimesChoiceQuestion,\r
    countBackCrossNumberQuestion,\r
    // Making Ten\r
    gapToTenQuestion,\r
    makeTenNearTenNumberQuestion,\r
    wrongAddendChoiceQuestion,\r
    subtractBridgeNumberQuestion,\r
    equivalentSumNumberQuestion,\r
    // Add To and Take From Stories\r
    addToResultNumberQuestion,\r
    changeUnknownRoleChoiceQuestion,\r
    addToStartKeywordTrapChoiceQuestion,\r
    takeFromResultNumberQuestion,\r
    // At most one start-missing story (addToStartKeywordTrapChoiceQuestion): 1st graders meet them, 2nd graders master them.\r
    takeFromChangeNumberQuestion,\r
    // Put Together and Compare Stories\r
    ptaTotalNumberQuestion,\r
    ptaAddendNumberQuestion,\r
    compareDiffMoreNumberQuestion,\r
    compareDiffFewerDirectionChoiceQuestion,\r
    // all6 C1-12: the "fewer" (smaller unknown) typed compare.\r
    compareSmallerUnknownNumberQuestion,\r
    // Fast Facts to 20\r
    // all6 C1-12: a take-away fact (adding is still asked by factsWithin20AddNumberQuestion).\r
    factsWithin20SubNumberQuestion,\r
    factsWithin20AddNumberQuestion,\r
    threeAddendGroupingChoiceQuestion,\r
    threeAddendSumNumberQuestion,\r
    orderDoesNotMatterQuestion,\r
    // Equal Sign and Number Sentences\r
    sameBothSidesPictureQuestion,\r
    unknownOnLeftNumberQuestion,\r
    backwardsEquationTrueFalseQuestion,\r
    trivialTrueFalseQuestion,\r
    findUnknownSecondAddendNumberQuestion,\r
    // Adding Ones to a Number (Unit 7, moved here from Place Value to 120 on\r
    // 2026-11-28). u7 round 1: no new ten, a new ten, lands on a ten, the\r
    // smaller number first (typed), and the forgot-the-new-ten choice. Each\r
    // draws from its own pool, so none repeats another.\r
    noRegroupEasyQuestion,\r
    regroupStandardQuestion,\r
    regroupRoundTenQuestion,\r
    smallFirstQuestion,\r
    forgotCarryChoiceQuestion,\r
  ],\r
  // Passes at 5 stars (over 90% of 35).\r
  passScore: 32,\r
};\r
`;export{e as default};
