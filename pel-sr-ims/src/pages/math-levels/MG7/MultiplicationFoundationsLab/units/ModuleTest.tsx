import { moduleStars } from "../../../shared/engine/moduleStars";
import { nodeText } from "../../../shared/engine/noRepeat";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import {
  equalGroupsTotalQuestion as u1EqualGroupsTotal,
  identifyRowsQuestion,
  matchPictureQuestion,
  sameTotalSamePictureQuestion,
  rotateArrayQuestion,
} from "./WhatMultiplicationMeansTest";
import {
  commutativeTrueFalseQuestion,
  associativeGroupingQuestion,
  distributiveSplitQuestion,
  distributiveAnySplitQuestion,
  distinguishAllThreeQuestion,
} from "./PropertiesOfMultiplicationTest";
import {
  equalGroupsTotalQuestion as u3EqualGroupsTotal,
  arrayPickEquationQuestion,
  measurementQuestion,
  measurementPickEquationQuestion,
  compareQuestion,
} from "./MultiplicationWordProblemsTest";
import { hardFactQuestion, squareFactQuestion, hardFactNearMissChoiceQuestion, whichFactQuestion, catchTheMistakeQuestion } from "./OneDigitFactsFluencyTest";
import { skipAmountQuestion, ninesFactQuestion, mirrorCellQuestion, oddOddQuestion, predictPastEdgeQuestion } from "./PatternsInTheTableTest";
import { byTenQuestion, easyFactQuestion, hardFactQuestion as tensHardFactQuestion, zeroFactSwapQuestion, reverseQuestion } from "./MultiplyingByMultiplesOfTenTest";

// ---------- cumulative end-of-module test: Multiplication Foundations ----------
// 30 questions, 5 drawn from each of the 6 units' own *Test.tsx generators —
// same reuse pattern as MM1/NegativeNumbersLab's ModuleTest.tsx. Each
// generator is its own independent random draw, so retakes differ. Diagrams
// are kept: for units 1 and 5 the picture/table IS the skill being tested.
// Unit 6 (Multiplying by Tens) moved in from MG6 Place Value on 2026-12-05
// (Q3): 25 → 30 questions, pass 23 → 28 (both are "5 stars", moduleStars.ts).

// Hand-maintained (calling every generator just to count would burn a
// random draw) — keep in sync with the `questions` array below.
export const MODULE_TEST_TOTAL = 30;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

/**
 * No prompt twice in one sitting, by its words. The shared engine's key also counts the picture, so
 * "What is 9 × 9?" from One-Digit Facts (no picture) and from Patterns in the Table (with the
 * table) both showed in about 1 sitting in 25 (brute force 2026-12-05, when Unit 6 moved in).
 */
function distinctWords(gens: (() => TestQuestion[])[]): (() => TestQuestion[])[] {
  let used = new Set<string>();
  const texts = (q: TestQuestion) => [nodeText(q.step.prompt), ...(q.followUp ? [nodeText(q.followUp.prompt)] : [])].filter(Boolean);
  return gens.map((g, i) => () => {
    if (i === 0) used = new Set();
    let qs = g();
    for (let k = 0; k < 30 && qs.some((q) => texts(q).some((t) => used.has(t))); k++) qs = g();
    qs.forEach((q) => texts(q).forEach((t) => used.add(t)));
    return qs;
  });
}

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctWords([
    // What Multiplication Means
    u1EqualGroupsTotal,
    identifyRowsQuestion,
    matchPictureQuestion,
    sameTotalSamePictureQuestion,
    rotateArrayQuestion,
    // Properties of Multiplication
    commutativeTrueFalseQuestion,
    associativeGroupingQuestion,
    distributiveSplitQuestion,
    distributiveAnySplitQuestion,
    distinguishAllThreeQuestion,
    // Multiplication Word Problems
    u3EqualGroupsTotal,
    arrayPickEquationQuestion,
    measurementQuestion("hard"),
    measurementPickEquationQuestion,
    compareQuestion,
    // One-Digit Facts
    hardFactQuestion,
    squareFactQuestion,
    hardFactNearMissChoiceQuestion,
    whichFactQuestion,
    catchTheMistakeQuestion,
    // Patterns in the Table
    skipAmountQuestion,
    ninesFactQuestion,
    mirrorCellQuestion,
    oddOddQuestion,
    predictPastEdgeQuestion,
    // Multiplying by Tens (words only, no times-facts table)
    byTenQuestion,
    easyFactQuestion,
    tensHardFactQuestion,
    zeroFactSwapQuestion,
    reverseQuestion,
  ]),
  // Passes at 5 stars.
  passScore: 28,
};
