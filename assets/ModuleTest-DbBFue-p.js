const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { realObjectShapeQuestion, nameShapeRotatedDiamondTrap, positionAboveBelowQuestion, positionVocabPrecisionQuestion, turnedShapeQuestion } from "./NamingShapesAndPositionsTest";\r
import { classify2DSecondQuestion, squareVsCubeHardQuestion, realObjectSolidQuestion, nameSolidQuestion, roundShapeQuestion } from "./FlatOrSolidTest";\r
import { countSidesEasyQuestion, countCornersCircleQuestion, equalSidesYesQuestion, crossShapeTieQuestion, sidesCornersMatchQuestion } from "./SidesAndCornersTest";\r
import { build2DGapQuestion, build3DMissingEdgeQuestion, composeNameQuestionA, openEndedOnlyOneWayTrapQuestion, gapMisconceptionQuestion } from "./BuildingAndCombiningShapesTest";\r
import { inAnyOrder } from "./labParts";\r
\r
// ---------- cumulative end-of-module test: Shapes Lab ----------\r
// 20 questions, 5 drawn from each of the 4 units' own *Test.tsx question\r
// banks — same reuse pattern as MK1 Counting & Cardinality's and MM1's own\r
// units/ModuleTest.tsx. The units stay in order; each unit's 5 come in a new\r
// order every sitting (review C1-07). Every question has a picture (the\r
// round-1 true/false and no-picture items were replaced in the unit Tests).\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as every other lab's own ModuleTest.tsx) — keep in sync with the question count.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Name It. Where Is It?\r
    ...inAnyOrder([realObjectShapeQuestion, nameShapeRotatedDiamondTrap, positionAboveBelowQuestion, positionVocabPrecisionQuestion, turnedShapeQuestion]),\r
    // Flat or Solid?\r
    ...inAnyOrder([classify2DSecondQuestion, squareVsCubeHardQuestion, realObjectSolidQuestion, nameSolidQuestion, roundShapeQuestion]),\r
    // Sides and Corners\r
    ...inAnyOrder([countSidesEasyQuestion, countCornersCircleQuestion, equalSidesYesQuestion, crossShapeTieQuestion, sidesCornersMatchQuestion]),\r
    // Build Shapes\r
    ...inAnyOrder([build2DGapQuestion, build3DMissingEdgeQuestion, composeNameQuestionA, openEndedOnlyOneWayTrapQuestion, gapMisconceptionQuestion]),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{e as default};
