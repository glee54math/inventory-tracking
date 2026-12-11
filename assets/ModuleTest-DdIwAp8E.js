const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { cornersQuestion, everyQuestion, isQuadQuestion, ringsQuestion, turnedSquareQuestion } from "./AttributesOfQuadrilateralsTest";\r
import { drawQuestion, galleryQuestion, leoQuestion, lookAlikeQuestion, nameGridQuestion } from "./DrawingNonExamplesTest";\r
import { backQuestion, cutQuestion, judgeQuestion, sameAreaQuestion, writeFracQuestion } from "./PartitioningEqualAreasTest";\r
import { distinctTest } from "./testKit";\r
\r
// ---------- Module Test: Quadrilaterals & Equal Parts ----------\r
// Rebuilt 2026-12-06: 15 questions, 5 from each unit's own Test bank (each a\r
// fresh draw), no repeats in a sitting. No True / False, no dropdowns. 7 Yes /\r
// No questions, each with its follow-up: 3 or 4 Yes (round 2, C2-08: the\r
// odd slot is Yes or No by chance), in slots drawn again each sitting. One drawing and one cutting question (graded on Done).\r
// Stars and passing follow shared/engine/moduleStars.ts.\r
\r
export const MODULE_TEST_TOTAL = 15;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctTest(\r
    [\r
      // Unit 1: What Makes a Quadrilateral\r
      (s) => isQuadQuestion(s.yes(0)),\r
      (s) => turnedSquareQuestion(s.yes(1)),\r
      (s) => everyQuestion(s.yes(2)),\r
      () => cornersQuestion(),\r
      () => ringsQuestion(),\r
      // Unit 2: Draw One That Is None of the 3 Kinds\r
      (s) => leoQuestion(s.yes(3), Math.random() < 0.5 ? "turned" : "rhombus"),\r
      (s) => lookAlikeQuestion(s.yes(4)),\r
      () => drawQuestion(),\r
      () => galleryQuestion(),\r
      () => nameGridQuestion(Math.random() < 0.5),\r
      // Unit 3: Equal Areas and Unit Fractions\r
      (s) => judgeQuestion(s.yes(5)),\r
      () => writeFracQuestion(),\r
      () => cutQuestion(),\r
      () => backQuestion(),\r
      (s) => sameAreaQuestion(s.yes(6)),\r
    ],\r
    7\r
  ),\r
  // Passes at 5 stars.\r
  passScore: 14,\r
};\r
`;export{e as default};
