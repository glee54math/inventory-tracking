import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { clearTenQuestion, midThreeTenQuestion, boundaryTenQuestion, hundredsDigitTenQuestion, jayTenQuestion } from "./RoundingToNearestTenTest";
import { justBeforeHundredQuestion, midHundredQuestion, boundaryHundredQuestion, twoWayHundredQuestion, jayHundredQuestion } from "./RoundingToNearestHundredTest";
import { addTenQuestion, addBothQuestion, subOneQuestion, subZeroQuestion, anaQuestion } from "./AddingAndSubtractingWithin1000Test";
import { byTenQuestion, easyFactQuestion, hardFactQuestion, zeroFactSwapQuestion, reverseQuestion } from "./MultiplyingByMultiplesOfTenTest";
import { distinct } from "../logic";

// ---------- cumulative end-of-module test: Place Value & Fluency to 1000 ----------
// Rebuilt 2026-12-05. 20 questions, 5 from each unit's own *Test.tsx bank, in
// unit order. Every generator is a fresh random draw, so a retake never replays
// the same 20 questions. Words only, no colored words. Yes / No questions are
// Yes half the time (each draw decides first).

// Hand-maintained (as in every lab) — keep in sync with `questions.length`.
export const MODULE_TEST_TOTAL = 20;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinct([
    // 1 Rounding to the Nearest Ten
    clearTenQuestion,
    midThreeTenQuestion,
    boundaryTenQuestion,
    hundredsDigitTenQuestion,
    jayTenQuestion,
    // 2 Rounding to the Nearest Hundred
    justBeforeHundredQuestion,
    midHundredQuestion,
    boundaryHundredQuestion,
    twoWayHundredQuestion,
    jayHundredQuestion,
    // 3 Adding and Subtracting Within 1000
    addTenQuestion,
    addBothQuestion,
    subOneQuestion,
    subZeroQuestion,
    anaQuestion,
    // 4 Multiplying by Tens
    byTenQuestion,
    easyFactQuestion,
    hardFactQuestion,
    zeroFactSwapQuestion,
    reverseQuestion,
  ]),
  // Passes at 5 stars.
  passScore: 19,
};
