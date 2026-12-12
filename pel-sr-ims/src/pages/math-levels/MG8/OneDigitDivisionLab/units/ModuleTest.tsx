import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { linesLeftQ, miaClaimQ, storyEachQ } from "./LeftOverTest";
import { breakTenQ, samClaimQ } from "./ShareTensOnesTest";
import { benClaimQ, smallFirstQ, zeroInQ } from "./ShareBiggerTest";
import { boxLeftQ } from "./GroupsYouKnowTest";
import { bracketFourQ, bracketZeroQ, answer5Q } from "./ShortWayTest";

// ---------- cumulative end-of-module test: Dividing Bigger Numbers ----------
// 12 questions mixed from all 5 units, drawn from the units' own Test
// generators. No Key Idea, no hints, no colors, no pictures. The lines
// questions show the full lines with their names (10A); one is 4-digit (3A).

// Hand-maintained: keep in sync with the `questions` array below.
export const MODULE_TEST_TOTAL = 12;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([
    // Left Over
    linesLeftQ,
    storyEachQ,
    miaClaimQ,
    // Share Tens and Ones
    breakTenQ,
    samClaimQ,
    // Share Bigger Numbers
    smallFirstQ,
    zeroInQ,
    benClaimQ,
    // Groups You Know
    boxLeftQ,
    // The Short Way
    bracketZeroQ,
    bracketFourQ,
    answer5Q,
  ]),
  // Passes at 5 stars (11 of 12 is over 90%).
  passScore: 11,
};
