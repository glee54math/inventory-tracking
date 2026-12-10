const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { yesNoSlots } from "../diagrams/ses";\r
import { anglesOfNameQuestion, claimQuestion, countSidesQuestion, cubeFacesQuestion, nameShapeQuestion } from "./ClassifyingShapesByAttributesTest";\r
import { edgeTrapQuestion, middleTotalQuestion, reverseQuestion, sameSizeQuestion, wordsTotalQuestion } from "./PartitioningRectanglesTest";\r
import { compareWordsQuestion, equalOrNotQuestion, nameShareQuestion, twoWaysQuestion, makeWholeQuestion } from "./EqualSharesOfCirclesAndRectanglesTest";\r
\r
// ---------- Module Test: Shapes & Equal Shares ----------\r
// 15 questions, 5 from each unit's own Test bank (each a fresh random draw).\r
// Pictures stay (a shape, a cut rectangle or a cut circle is what is being\r
// tested). Yes / No questions: 2 Yes, 2 No, in slots drawn again each sitting\r
// (round 1, SHC1-22).\r
\r
export const MODULE_TEST_TOTAL = 15;\r
\r
const yn = yesNoSlots(4);\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Unit 1: Name a Shape by Counting\r
    () => nameShapeQuestion(),\r
    () => countSidesQuestion(),\r
    () => claimQuestion(yn(0)),\r
    () => anglesOfNameQuestion(),\r
    () => cubeFacesQuestion(),\r
    // Unit 2: Rows and Columns of Squares\r
    () => middleTotalQuestion(),\r
    () => sameSizeQuestion(yn(1)),\r
    () => wordsTotalQuestion(),\r
    () => reverseQuestion(),\r
    () => edgeTrapQuestion(),\r
    // Unit 3: Equal Shares\r
    () => nameShareQuestion(Math.random() < 0.5 ? "circle" : "rect"),\r
    () => equalOrNotQuestion(yn(2)),\r
    () => makeWholeQuestion(),\r
    () => compareWordsQuestion(),\r
    () => twoWaysQuestion(yn(3)),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 14,\r
};\r
`;export{e as default};
