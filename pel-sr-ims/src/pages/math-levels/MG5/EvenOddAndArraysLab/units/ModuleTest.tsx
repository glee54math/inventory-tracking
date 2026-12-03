import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { smallPairsQuestion, smallClassifyQuestion, largerClassifyQuestion, scatteredClassifyQuestion, mixedUpQuestion } from "./DeterminingOddAndEvenTest";
import { smallEqualAddendsQuestion, largerEqualAddendsQuestion, leeChoiceSmallQuestion, fixItQuestion, canSplitLargerQuestion } from "./EvenNumbersAsEqualAddendsTest";
import { smallArrayTotalQuestion, largerArrayTotalQuestion, rowsCountQuestion, sameTotalQuestion } from "./RectangularArraysFindingTotalTest";
import { rowsEquationQuestion, columnsEquationQuestion, reverseArrayQuestion, leeRightQuestion, totalFromEquationQuestion } from "./ArraysAsEqualAddendEquationsTest";

// ---------- cumulative end-of-module test: Even/Odd & Arrays ----------
// Rebuilt 2026-12-03 (round-0 build). 20 questions, 5 drawn from each of the
// 4 units' own *Test.tsx banks (one per skill family: pairs/classify/mix,
// write/check/fix equal addends and the odd trap, array totals incl. the
// turned array, row/column equations incl. the flip).

// Hand-maintained: keep in sync with `questions.length`.
export const MODULE_TEST_TOTAL = 20;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // Odd or Even
    smallPairsQuestion,
    smallClassifyQuestion,
    largerClassifyQuestion,
    scatteredClassifyQuestion,
    mixedUpQuestion,
    // Equal Addends
    smallEqualAddendsQuestion,
    largerEqualAddendsQuestion,
    leeChoiceSmallQuestion,
    fixItQuestion,
    canSplitLargerQuestion,
    // Arrays: How Many in All?
    smallArrayTotalQuestion,
    largerArrayTotalQuestion,
    rowsCountQuestion,
    // 2 questions (round 1, C1-06): same total? look the same? (turnedTotal dropped to keep 5 per unit)
    sameTotalQuestion,
    // Arrays and Equations
    rowsEquationQuestion,
    columnsEquationQuestion,
    reverseArrayQuestion,
    leeRightQuestion,
    totalFromEquationQuestion,
  ],
  // Passes at 5 stars.
  passScore: 19,
};
