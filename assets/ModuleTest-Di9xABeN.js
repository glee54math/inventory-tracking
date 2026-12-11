const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { successorShortQuestion, successorLongQuestion, tensNextQuestion, decadeCrossNumberQuestion, decadeAlwaysTrueQuestion } from "./CountingOnAndForwardTest";\r
import { writeFromWordTeenQuestion, writeFromPictureLargeQuestion, anyLookalikeQuestion, anyReversedPairQuestion, flipGeneralizationQuestion } from "./WritingAndMatchingNumeralsTest";\r
import { scatteredCountQuestion, circleCountQuestion, countOutQuestion, startingPointChoiceQuestion, arrangementNeverChangesCountQuestion } from "./HowManyCardinalityTest";\r
import { matchingDiffQuestion, closeDiffQuestion, equalTrapQuestion, numeralBiggerQuestion, objectsVsNumeralsTrueFalseQuestion } from "./ComparingGroupsAndNumeralsTest";\r
\r
// ---------- cumulative end-of-module test: Counting and Cardinality ----------\r
// 20 questions, 5 drawn from each of the 4 units' own *Test.tsx question\r
// banks — same reuse pattern as MM1 Ratio Lab's and MM1 Negative Numbers'\r
// units/ModuleTest.tsx. Diagrams (CounterGroup/TenGroups) are kept, not\r
// stripped — for this K audience the concrete objects ARE the content, not\r
// scaffolding layered on top of a word problem, so a diagram-free version\r
// would just make a question harder to parse, not more rigorous.\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as Ratio Lab's MODULE_TEST_TOTAL) — keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Counting On and Counting Forward\r
    successorShortQuestion,\r
    successorLongQuestion,\r
    () => tensNextQuestion("medium"),\r
    decadeCrossNumberQuestion,\r
    decadeAlwaysTrueQuestion,\r
    // Writing and Matching Numerals\r
    writeFromWordTeenQuestion,\r
    writeFromPictureLargeQuestion,\r
    anyLookalikeQuestion,\r
    anyReversedPairQuestion,\r
    flipGeneralizationQuestion,\r
    // How Many? (Cardinality and Counting Objects)\r
    scatteredCountQuestion,\r
    circleCountQuestion,\r
    () => countOutQuestion("nearExhaustion"),\r
    startingPointChoiceQuestion,\r
    arrangementNeverChangesCountQuestion,\r
    // Comparing Groups and Numerals\r
    matchingDiffQuestion,\r
    closeDiffQuestion,\r
    equalTrapQuestion,\r
    numeralBiggerQuestion,\r
    objectsVsNumeralsTrueFalseQuestion,\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{e as default};
