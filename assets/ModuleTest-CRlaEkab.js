const n=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { yesNoSlots } from "../../../shared/anim/GeoCheck";\r
import { compareQuestion, edgeTrapQuestion, gapsQuestion, partialQuestion, wordsAreaQuestion as tilingWordsQuestion } from "./UnderstandingAreaAsTilingTest";\r
import { addSidesTrapQuestion, missingSideQuestion, missingSideWordsQuestion, storyQuestion as sidesStoryQuestion, unitQuestion as areaUnitQuestion } from "./AreaMultiplyingSideLengthsTest";\r
import { checkSplitQuestion, cutAnywhereQuestion, rowsTallQuestion, twoCutsQuestion, wordsTotalQuestion } from "./AreaDistributivePropertyTest";\r
import { cornerTotalQuestion, missingWidthTotalQuestion, ownSideQuestion, stairsQuestion, wordsJoinedQuestion } from "./CompositeRectilinearAreasTest";\r
import { missingPolyQuestion, rectSideQuestion, sameFenceQuestion, storyQuestion as perimStoryQuestion, unitQuestion as perimUnitQuestion } from "./PerimeterTest";\r
\r
// ---------- Module Test: Area & Perimeter ----------\r
// 25 questions, 5 from each unit's own Test bank (each a fresh random draw;\r
// none import a unit file). Perimeter only in the Unit 5 part (decision 2).\r
// Two-way questions (Yes / No, or "N units" / "N square units"): 2 and 2, in\r
// slots drawn again each sitting.\r
\r
// Hand-maintained: keep in sync with \`questions.length\` below.\r
export const MODULE_TEST_TOTAL = 25;\r
\r
const yn = yesNoSlots(4);\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Unit 1: Cover a Shape with Squares\r
    () => partialQuestion(),\r
    () => gapsQuestion(yn(0)),\r
    () => edgeTrapQuestion(),\r
    () => tilingWordsQuestion(),\r
    () => compareQuestion(),\r
    // Unit 2: Area = Rows × Squares in a Row\r
    () => missingSideQuestion(),\r
    () => areaUnitQuestion(yn(1)),\r
    () => addSidesTrapQuestion(),\r
    () => sidesStoryQuestion(),\r
    () => missingSideWordsQuestion(),\r
    // Unit 3: Split a Rectangle to Find Area\r
    () => rowsTallQuestion(),\r
    () => checkSplitQuestion(yn(2)),\r
    () => twoCutsQuestion(),\r
    () => wordsTotalQuestion(),\r
    () => cutAnywhereQuestion(),\r
    // Unit 4: Area of Shapes Made of Rectangles (round 1, C1-19: stairs in place of the plain L total)\r
    () => stairsQuestion(),\r
    () => ownSideQuestion(),\r
    () => missingWidthTotalQuestion(),\r
    () => wordsJoinedQuestion(),\r
    () => cornerTotalQuestion(),\r
    // Unit 5: Perimeter\r
    () => perimStoryQuestion(),\r
    () => perimUnitQuestion(yn(3)),\r
    () => missingPolyQuestion(),\r
    () => rectSideQuestion(),\r
    () => sameFenceQuestion(),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 23,\r
};\r
`;export{n as default};
