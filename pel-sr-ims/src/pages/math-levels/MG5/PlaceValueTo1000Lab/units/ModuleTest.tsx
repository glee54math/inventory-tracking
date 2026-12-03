import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { blocksNumberQuestion, blocksZeroTensQuestion, hundredsWorthQuestion, tensToNumberQuestion, onesZeroQuestion } from "./HundredsTensOnesTest";
import { count1Question, skip5Question, skip10ChoiceQuestion, skip100RandomQuestion, offset5Question } from "./CountingAndSkipCountingTest";
import { numToWordQuestion, wordToNumQuestion, numToExpandedQuestion, expandedMixedQuestion, zeroPlaceholderWordQuestion } from "./ReadingWritingNumbersTest";
import { diffHundredsSymbolQuestion, diffTensQuestion, diffOnesSymbolQuestion, formCompareWordQuestion, claimQuestion } from "./ComparingNumbersTest";

// ---------- cumulative end-of-module test: Place Value to 1000 ----------
// 20 questions, 5 from each unit's own *Test.tsx bank (rebuilt 2026-12-03:
// 11 typed, 9 tap).

// Hand-maintained: keep in sync with the `questions` array's length.
export const MODULE_TEST_TOTAL = 20;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // Hundreds, Tens, and Ones
    blocksNumberQuestion,
    blocksZeroTensQuestion,
    onesZeroQuestion,
    hundredsWorthQuestion,
    tensToNumberQuestion,
    // Counting and Skip-Counting to 1000
    count1Question,
    skip5Question,
    offset5Question,
    skip100RandomQuestion,
    skip10ChoiceQuestion,
    // Reading and Writing Numbers Three Ways
    wordToNumQuestion,
    numToExpandedQuestion,
    expandedMixedQuestion,
    numToWordQuestion,
    zeroPlaceholderWordQuestion,
    // Comparing Three-Digit Numbers
    diffHundredsSymbolQuestion,
    diffTensQuestion,
    diffOnesSymbolQuestion,
    formCompareWordQuestion,
    claimQuestion,
  ],
  // Passes at 5 stars.
  passScore: 19,
};
