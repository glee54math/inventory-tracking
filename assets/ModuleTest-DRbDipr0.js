const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { definingVocabQuestion, nonDefiningClaimQuestion, rotatedSquareTrueFalseQuestion, sortOddOneOutQuestion, sortCountQuestion } from "./DefiningAttributesTest";\r
import { sameRepeatedPiecesQuestion, composeDecomposeVocabQuestion, decomposeQuestion, twoPathsTrueFalseQuestion, solidWhichTwoQuestion } from "./ComposingShapesTest";\r
import { compareWhyQuestion, halvesUnequalQuestion, fourthsPatternVarietyQuestion, compareSizeQuestion, countVsEqualTrapQuestion } from "./PartitioningShapesTest";\r
\r
// ---------- cumulative end-of-module test: Shapes And Fractions Intro ----------\r
// 15 questions, 5 drawn from each of the 3 units' own *Test.tsx question\r
// banks — same reuse pattern as MM1 NegativeNumbersLab's units/ModuleTest.tsx\r
// (which itself followed MM1 RatioLab's). Stars and passing follow the shared\r
// rule in shared/engine/moduleStars.ts.\r
//\r
// Like NegativeNumbersLab's module test (and unlike RatioLab's, which strips\r
// diagrams/choice questions out entirely), this one keeps every diagram and\r
// question type as-is — a shape/piece picture IS the subject of this whole\r
// lab, not scaffolding layered on top of a word problem, so stripping it\r
// would make a question about a shape unanswerable or artificially harder.\r
\r
export const MODULE_TEST_TOTAL = 15;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Defining Attributes of Shapes\r
    () => definingVocabQuestion("medium"),\r
    () => nonDefiningClaimQuestion("medium"),\r
    rotatedSquareTrueFalseQuestion,\r
    () => sortOddOneOutQuestion("hard"),\r
    // One typed question per unit (anim review C1-03, 2026-12-02).\r
    () => sortCountQuestion("medium"),\r
    // Composing Shapes\r
    () => sameRepeatedPiecesQuestion("medium"),\r
    composeDecomposeVocabQuestion,\r
    () => decomposeQuestion("hard"),\r
    twoPathsTrueFalseQuestion,\r
    () => solidWhichTwoQuestion("hard"),\r
    // Partitioning Into Halves and Fourths\r
    () => compareWhyQuestion("medium"),\r
    () => halvesUnequalQuestion("hard"),\r
    fourthsPatternVarietyQuestion,\r
    () => compareSizeQuestion("medium"),\r
    () => countVsEqualTrapQuestion("hard"),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 14,\r
};\r
`;export{e as default};
