const e=`import type { Unit } from "../../../shared/units/types";\r
import { lengthQuestion, weightQuestion, twoAttributesQuestion, wordPictureQuestion, sizeVsWeightTrapQuestion } from "./DescribingHowObjectsAreMeasuredTest";\r
import { lengthAlignedQuestion, lengthMisalignedQuestion, weightCompareQuestion, describeDifferenceQuestion, differentStartsQuestion } from "./ComparingTwoObjectsDirectlyTest";\r
import { colorSortIdentifyQuestion, shapeSortIdentifyQuestion, countSingleCategoryQuestion, compareExtrasQuestion, keepOneRuleQuestion } from "./ClassifyingAndCountingByCategoryTest";\r
\r
// ---------- cumulative end-of-module test: Measurement and Classifying ----------\r
// 15 questions, 5 drawn from each of the 3 units' own *Test.tsx question\r
// banks — same reuse pattern as MK1_CountingAndCardinalityLab's and every\r
// other lab's units/ModuleTest.tsx.\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as every other lab's own ModuleTest) — keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 15;\r
\r
/** 0-5 star rating on the raw score out of 15 (user decision D8, round 1):\r
 *  a low score earns no star. */\r
export const moduleTestStars = (score: number): number => {\r
  if (score >= 14) return 5;\r
  if (score >= 12) return 4;\r
  if (score >= 10) return 3;\r
  if (score >= 8) return 2;\r
  if (score >= 6) return 1;\r
  return 0;\r
};\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Unit 1: Long and Heavy\r
    lengthQuestion,\r
    weightQuestion,\r
    twoAttributesQuestion,\r
    wordPictureQuestion,\r
    sizeVsWeightTrapQuestion,\r
    // Unit 2: Which Is Longer? Which Is Heavier?\r
    lengthAlignedQuestion,\r
    lengthMisalignedQuestion,\r
    weightCompareQuestion,\r
    describeDifferenceQuestion,\r
    differentStartsQuestion,\r
    // Unit 3: Sort and Count\r
    colorSortIdentifyQuestion,\r
    shapeSortIdentifyQuestion,\r
    countSingleCategoryQuestion,\r
    compareExtrasQuestion,\r
    keepOneRuleQuestion,\r
  ],\r
  // 12/15 = 80%, matching the 4-star cutoff in moduleTestStars above.\r
  passScore: 12,\r
};\r
`;export{e as default};
