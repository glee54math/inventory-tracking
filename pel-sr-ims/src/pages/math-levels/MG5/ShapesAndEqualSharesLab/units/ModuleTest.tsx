import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { yesNoSlots } from "../diagrams/ses";
import { anglesOfNameQuestion, claimQuestion, countSidesQuestion, cubeFacesQuestion, nameShapeQuestion } from "./ClassifyingShapesByAttributesTest";
import { edgeTrapQuestion, middleTotalQuestion, reverseQuestion, sameSizeQuestion, wordsTotalQuestion } from "./PartitioningRectanglesTest";
import { compareWordsQuestion, equalOrNotQuestion, nameShareQuestion, twoWaysQuestion, makeWholeQuestion } from "./EqualSharesOfCirclesAndRectanglesTest";

// ---------- Module Test: Shapes & Equal Shares ----------
// 15 questions, 5 from each unit's own Test bank (each a fresh random draw).
// Pictures stay (a shape, a cut rectangle or a cut circle is what is being
// tested). Yes / No questions: 2 Yes, 2 No, in slots drawn again each sitting
// (round 1, SHC1-22).

export const MODULE_TEST_TOTAL = 15;

const yn = yesNoSlots(4);

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // Unit 1: Name a Shape by Counting
    () => nameShapeQuestion(),
    () => countSidesQuestion(),
    () => claimQuestion(yn(0)),
    () => anglesOfNameQuestion(),
    () => cubeFacesQuestion(),
    // Unit 2: Rows and Columns of Squares
    () => middleTotalQuestion(),
    () => sameSizeQuestion(yn(1)),
    () => wordsTotalQuestion(),
    () => reverseQuestion(),
    () => edgeTrapQuestion(),
    // Unit 3: Equal Shares
    () => nameShareQuestion(Math.random() < 0.5 ? "circle" : "rect"),
    () => equalOrNotQuestion(yn(2)),
    () => makeWholeQuestion(),
    () => compareWordsQuestion(),
    () => twoWaysQuestion(yn(3)),
  ],
  // Passes at 5 stars.
  passScore: 14,
};
