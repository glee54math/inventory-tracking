import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { clearTenQuestion, midThreeTenQuestion, boundaryTenQuestion, hundredsDigitTenQuestion, jayTenQuestion } from "./RoundingToNearestTenTest";
import { justBeforeHundredQuestion, midHundredQuestion, boundaryHundredQuestion, twoWayHundredQuestion, jayHundredQuestion } from "./RoundingToNearestHundredTest";
import { addTenQuestion, addBothQuestion, subOneQuestion, subZeroQuestion, anaQuestion } from "./AddingAndSubtractingWithin1000Test";
import { distinct } from "../logic";

// ---------- cumulative end-of-module test: Round, Add, and Subtract within 1,000 ----------
// Rebuilt 2026-12-05. 15 questions, 5 from each unit's own *Test.tsx bank, in
// unit order. Every generator is a fresh random draw, so a retake never replays
// the same 20 questions. Words only, no colored words. Yes / No questions are
// Yes half the time (each draw decides first), and each has a typed follow-up
// (Q4). Unit 4 "Multiplying by Tens" moved to MG7 on 2026-12-05 (Q3): 20 → 15
// questions, pass 19 → 14 (both are "5 stars" in moduleStars.ts).

// Hand-maintained (as in every lab) — keep in sync with `questions.length`.
export const MODULE_TEST_TOTAL = 15;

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
  ]),
  // Passes at 5 stars.
  passScore: 14,
};
