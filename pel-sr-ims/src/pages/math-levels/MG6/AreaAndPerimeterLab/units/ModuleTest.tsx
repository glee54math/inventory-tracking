import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { yesNoSlots } from "../../../shared/anim/GeoCheck";
import { compareQuestion, edgeTrapQuestion, gapsQuestion, partialQuestion, wordsAreaQuestion as tilingWordsQuestion } from "./UnderstandingAreaAsTilingTest";
import { addSidesTrapQuestion, missingSideQuestion, missingSideWordsQuestion, storyQuestion as sidesStoryQuestion, unitQuestion as areaUnitQuestion } from "./AreaMultiplyingSideLengthsTest";
import { checkSplitQuestion, cutAnywhereQuestion, rowsTallQuestion, twoCutsQuestion, wordsTotalQuestion } from "./AreaDistributivePropertyTest";
import { cornerTotalQuestion, missingWidthTotalQuestion, ownSideQuestion, stairsQuestion, wordsJoinedQuestion } from "./CompositeRectilinearAreasTest";
import { missingPolyQuestion, rectSideQuestion, sameFenceQuestion, storyQuestion as perimStoryQuestion, unitQuestion as perimUnitQuestion } from "./PerimeterTest";

// ---------- Module Test: Area & Perimeter ----------
// 25 questions, 5 from each unit's own Test bank (each a fresh random draw;
// none import a unit file). Perimeter only in the Unit 5 part (decision 2).
// Two-way questions (Yes / No, or "N units" / "N square units"): 2 and 2, in
// slots drawn again each sitting.

// Hand-maintained: keep in sync with `questions.length` below.
export const MODULE_TEST_TOTAL = 25;

const yn = yesNoSlots(4);

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // Unit 1: Cover a Shape with Squares
    () => partialQuestion(),
    () => gapsQuestion(yn(0)),
    () => edgeTrapQuestion(),
    () => tilingWordsQuestion(),
    () => compareQuestion(),
    // Unit 2: Area = Rows × Squares in a Row
    () => missingSideQuestion(),
    () => areaUnitQuestion(yn(1)),
    () => addSidesTrapQuestion(),
    () => sidesStoryQuestion(),
    () => missingSideWordsQuestion(),
    // Unit 3: Split a Rectangle to Find Area
    () => rowsTallQuestion(),
    () => checkSplitQuestion(yn(2)),
    () => twoCutsQuestion(),
    () => wordsTotalQuestion(),
    () => cutAnywhereQuestion(),
    // Unit 4: Area of Shapes Made of Rectangles (round 1, C1-19: stairs in place of the plain L total)
    () => stairsQuestion(),
    () => ownSideQuestion(),
    () => missingWidthTotalQuestion(),
    () => wordsJoinedQuestion(),
    () => cornerTotalQuestion(),
    // Unit 5: Perimeter
    () => perimStoryQuestion(),
    () => perimUnitQuestion(yn(3)),
    () => missingPolyQuestion(),
    () => rectSideQuestion(),
    () => sameFenceQuestion(),
  ],
  // Passes at 5 stars.
  passScore: 23,
};
