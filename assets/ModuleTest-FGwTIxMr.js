const e=`import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { cornersQuestion, everyQuestion, isQuadQuestion, ringsQuestion, turnedSquareQuestion } from "./AttributesOfQuadrilateralsTest";
import { drawQuestion, galleryQuestion, leoQuestion, lookAlikeQuestion, nameGridQuestion } from "./DrawingNonExamplesTest";
import { backQuestion, cutQuestion, judgeQuestion, sameAreaQuestion, writeFracQuestion } from "./PartitioningEqualAreasTest";
import { distinctTest } from "./testKit";

// ---------- Module Test: Quadrilaterals & Equal Parts ----------
// Rebuilt 2026-12-06: 15 questions, 5 from each unit's own Test bank (each a
// fresh draw), no repeats in a sitting. No True / False, no dropdowns. 7 Yes /
// No questions, each with its follow-up: 3 or 4 Yes (round 2, C2-08: the
// odd slot is Yes or No by chance), in slots drawn again each sitting. One drawing and one cutting question (graded on Done).
// Stars and passing follow shared/engine/moduleStars.ts.

export const MODULE_TEST_TOTAL = 15;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctTest(
    [
      // Unit 1: What Makes a Quadrilateral
      (s) => isQuadQuestion(s.yes(0)),
      (s) => turnedSquareQuestion(s.yes(1)),
      (s) => everyQuestion(s.yes(2)),
      () => cornersQuestion(),
      () => ringsQuestion(),
      // Unit 2: Draw One That Is None of the 3 Kinds
      (s) => leoQuestion(s.yes(3), Math.random() < 0.5 ? "turned" : "rhombus"),
      (s) => lookAlikeQuestion(s.yes(4)),
      () => drawQuestion(),
      () => galleryQuestion(),
      () => nameGridQuestion(Math.random() < 0.5),
      // Unit 3: Equal Areas and Unit Fractions
      (s) => judgeQuestion(s.yes(5)),
      () => writeFracQuestion(),
      () => cutQuestion(),
      () => backQuestion(),
      (s) => sameAreaQuestion(s.yes(6)),
    ],
    7
  ),
  // Passes at 5 stars.
  passScore: 14,
};
`;export{e as default};
