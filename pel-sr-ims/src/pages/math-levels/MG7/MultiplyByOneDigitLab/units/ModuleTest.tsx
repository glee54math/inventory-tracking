import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../mbKit";
import { forgotCarryQ, linesCarryQ } from "./BreakApartTwoDigitTest";
import { boxThreeQ, linesTwoCarriesQ } from "./BreakApartThreeDigitTest";
import { stackFourQ, stackThreeQ, stackZeroQ } from "./StackItTest";
import { headOverQ, headTwoQ, sideBySideQ } from "./InYourHeadTest";
import { aboutRightQ, rowsStoryQ } from "./StoriesAboutRightTest";

// ---------- cumulative end-of-module test: Multiplying Bigger Numbers ----------
// 12 questions mixed from all 5 units, drawn from the units' own Test
// generators (no Key Idea, no hints, no colors, no carry boxes, no break-apart
// printed). The written-steps questions show the full step template (12A);
// one question is 4-digit × 1 stacked (7A).

// Hand-maintained: keep in sync with the `questions` array below.
export const MODULE_TEST_TOTAL = 12;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([
    // Break Apart Tens and Ones
    linesCarryQ,
    forgotCarryQ,
    // Break Apart Bigger Numbers (round 1, C1-18: its claim question moved to Unit 1's, which Practice teaches)
    linesTwoCarriesQ,
    boxThreeQ,
    // Stack It
    stackThreeQ,
    stackZeroQ,
    stackFourQ,
    // In Your Head
    headTwoQ,
    sideBySideQ,
    headOverQ,
    // Stories and Is It About Right?
    rowsStoryQ,
    aboutRightQ,
  ]),
  // Passes at 5 stars (11 of 12 is over 90%).
  passScore: 11,
};
