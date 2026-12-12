import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../mcKit";
import { bigStoryQ, claimBigQ, otherReadingQ, sentToEqQ, whichEqQ } from "./TimesAsManyTest";
import { claimQ as u2ClaimQ, smallerQ, statementsQ, twinsQ, writeTimesQ } from "./TimesOrMoreTest";
import { aboutQ, boxesQ, multMinusLinesQ, shareLinesQ, threeQ } from "./MultistepStoriesTest";
import { bareRQ, claimQ as u4ClaimQ, leftQ, neededBigQ, whichQQ } from "./RemaindersInStoriesTest";

// ---------- cumulative end-of-module test: Multiplicative Comparison & Word Problems ----------
// Rebuilt 2026-12-12: 20 questions, 5 from each unit's own Test generators
// (no Key Idea, no hints, no pictures, no colors; "every" plain). The old
// module test is kept on disk as ModuleTestOld.tsx.

// Hand-maintained: keep in sync with `questions` below.
export const MODULE_TEST_TOTAL = 20;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([
    // Times As Many
    bigStoryQ,
    otherReadingQ,
    sentToEqQ,
    claimBigQ,
    whichEqQ,
    // Times As Many or More Than?
    writeTimesQ,
    smallerQ,
    twinsQ,
    statementsQ,
    u2ClaimQ,
    // Multistep Word Problems
    multMinusLinesQ,
    shareLinesQ,
    boxesQ,
    threeQ,
    aboutQ,
    // Remainders in Stories
    neededBigQ,
    leftQ,
    bareRQ,
    u4ClaimQ,
    whichQQ,
  ]),
  // Passes at 5 stars (19 of 20).
  passScore: 19,
};
