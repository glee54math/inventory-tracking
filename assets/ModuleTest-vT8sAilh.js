const e=`import { moduleStars } from "../../../shared/engine/moduleStars";
import { nodeText } from "../../../shared/engine/noRepeat";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { groupsTotalQuestion, arrayTotalQuestion, equalOrNotQuestion, whichMeansQuestion, arrayMissingQuestion } from "./WhatMultiplicationMeansTest";
import { groupsStoryQuestion, measureUnitQuestion, multStoryQuestion, addStoryQuestion, timesAsManyQuestion } from "./MultiplicationWordProblemsTest";
import { turnTotalQuestion, sameTotalQuestion, breakPartsQuestion, checkCutQuestion, threeNumsHardQuestion } from "./PropertiesOfMultiplicationTest";
import { doublesQuestion, plusRowsQuestion, ninesQuestion, squaresQuestion, nearMissQuestion } from "./OneDigitFactsFluencyTest";
import { columnNextQuestion, evenOddQuestion, ruleCheckQuestion, twinsQuestion, ninesHardQuestion } from "./PatternsInTheTableTest";
import { clashes, newSitting, record } from "../mfKit";
import { byTenQuestion, easyFactQuestion, hardFactQuestion as tensHardFactQuestion, zeroFactSwapQuestion, reverseQuestion } from "./MultiplyingByMultiplesOfTenTest";

// ---------- cumulative end-of-module test: Multiplication Foundations ----------
// 30 questions, 5 drawn from each of the 6 units' own *Test.tsx generators —
// same reuse pattern as MM1/NegativeNumbersLab's ModuleTest.tsx. Each
// generator is its own independent random draw, so retakes differ. Diagrams
// are kept: for units 1 and 5 the picture/table IS the skill being tested.
// Unit 6 (Multiplying by Tens) moved in from MG6 Place Value on 2026-12-05
// (Q3): 25 → 30 questions, pass 23 → 28 (both are "5 stars", moduleStars.ts).
// Units 1–5 rebuilt 2026-12-06 in the new order (3A); the generators below are
// the new Test files'. The four Yes / No questions (equal groups, the cut check, the
// near fact, the even / odd claim) each draw Yes or No on their own here.

// Hand-maintained (calling every generator just to count would burn a
// random draw) — keep in sync with the \`questions\` array below.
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
  // Round 1 (C1-02): also no question that prints "a × b = T" for a product another question asks.
  let sit = newSitting();
  const texts = (q: TestQuestion) => [nodeText(q.step.prompt), ...(q.followUp ? [nodeText(q.followUp.prompt)] : [])].filter(Boolean);
  return gens.map((g, i) => () => {
    if (i === 0) {
      used = new Set();
      sit = newSitting();
    }
    let qs = g();
    for (let k = 0; k < 60 && (qs.some((q) => texts(q).some((t) => used.has(t))) || clashes(qs, sit)); k++) qs = g();
    qs.forEach((q) => texts(q).forEach((t) => used.add(t)));
    record(qs, sit);
    return qs;
  });
}

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctWords([
    // What × Means
    groupsTotalQuestion,
    arrayTotalQuestion,
    equalOrNotQuestion,
    whichMeansQuestion,
    arrayMissingQuestion,
    // Word Problems
    groupsStoryQuestion,
    addStoryQuestion,
    measureUnitQuestion,
    multStoryQuestion,
    timesAsManyQuestion,
    // Turn It and Break It Apart
    turnTotalQuestion,
    sameTotalQuestion,
    breakPartsQuestion,
    checkCutQuestion,
    threeNumsHardQuestion,
    // Facts (strategy steps, decision 10B)
    doublesQuestion,
    plusRowsQuestion,
    ninesQuestion,
    squaresQuestion,
    nearMissQuestion,
    // Patterns
    columnNextQuestion,
    evenOddQuestion,
    ruleCheckQuestion,
    twinsQuestion,
    ninesHardQuestion,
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
`;export{e as default};
