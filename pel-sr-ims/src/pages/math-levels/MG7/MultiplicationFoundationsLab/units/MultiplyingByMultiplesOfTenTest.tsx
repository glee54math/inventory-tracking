import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { drawMult, drawReverse, distinct, hundredsW, tensW } from "../tensLogic";

// ---------- end-of-unit test: Multiplying by Tens ----------
// Rebuilt 2026-12-05 in MG6 Place Value; moved to MG7 as Unit 6 the same day (Q3). 10 questions over every Practice bucket (byTen, easyFact,
// hardFact, zeroFact, reverse). Words only, no colored words, no facts table
// (decision 12). Half the hard-fact questions give the fact (decision 2).
// Imports tensLogic.ts only. No Yes / No question, so no follow-ups (Q4). Never the word "multiple" (decision 3).

const num = (prompt: string, answer: number, explain: string, difficulty: TestQuestion["difficulty"]): TestQuestion[] => [
  { visual: null, difficulty, step: { kind: "number", prompt, hint: "How many tens?", explain, answer } },
];

/** byTen, easy. */
export const byTenQuestion = (): TestQuestion[] => {
  const [g] = drawMult("byTen");
  return num(`${g} × 10 = ?`, g * 10, `${g} groups of 1 ten. ${g} tens = ${g * 10}.`, "easy");
};

/** easyFact, easy: how many tens in all. */
export const tensInAllQuestion = (): TestQuestion[] => {
  const [g, m] = drawMult("easyFact");
  return num(`${g} × ${m * 10}. ${m * 10} is ${m} tens. How many tens in all?`, g * m, `${g} × ${m} = ${g * m}. ${g * m} tens.`, "easy");
};

/** easyFact, medium. */
export const easyFactQuestion = (): TestQuestion[] => {
  const [g, m] = drawMult("easyFact");
  return num(`${g} × ${m * 10} = ?`, g * m * 10, `${g} × ${m} = ${g * m}. ${g * m} tens = ${g * m * 10}.`, "medium");
};

/** hardFact, hard: no fact given. */
export const hardFactQuestion = (): TestQuestion[] => {
  const [g, m] = drawMult("hardFact");
  return num(`${g} × ${m * 10} = ?`, g * m * 10, `${g} × ${m} = ${g * m}. ${g * m} tens = ${g * m * 10}.`, "hard");
};
/** hardFact, medium: the fact is given (decision 2: half the hard-fact questions give it). */
export const hardFactGivenQuestion = (): TestQuestion[] => {
  const [g, m] = drawMult("hardFact");
  return num(`${g} × ${m} = ${g * m}. So ${g} × ${m * 10} = ?`, g * m * 10, `${g * m} tens = ${g * m * 10}.`, "medium");
};

/**
 * easyFact / hardFact: tens to hundreds and tens (one place asked). As in Practice: 10 tens or more,
 * "1 hundred" / "1 ten" (never "1 hundreds"), and ☐ for the blank (round 1, E1-20 / E1-02).
 */
export const splitQuestion = (): TestQuestion[] => {
  let f = 0;
  while (f < 10) {
    const [g, m] = drawMult(pick(["easyFact", "hardFact"] as const));
    f = g * m;
  }
  const H = Math.floor(f / 10);
  const T = f % 10;
  const all = `${f} tens = ${hundredsW(H)} and ${tensW(T)}.`;
  // Round 2 (E2-29): "☐ hundred" / "☐ ten" when the answer is 1.
  return Math.random() < 0.5 ? num(`${f} tens = ☐ ${H === 1 ? "hundred" : "hundreds"} and ${tensW(T)}`, H, all, "medium") : num(`${f} tens = ${hundredsW(H)} and ☐ ${T === 1 ? "ten" : "tens"}`, T, all, "medium");
};

/** zeroFact, hard: typed (5 groups of an even number of tens; zeroFactSwapQuestion uses the other order, so they never match). */
export const zeroFactQuestion = (): TestQuestion[] => {
  const [g, m] = [5, pick([2, 4, 6, 8])];
  return num(`${g} × ${m * 10} = ?`, g * m * 10, `${g} × ${m} = ${g * m}. ${g * m} tens = ${g * m * 10}.`, "hard");
};

/** zeroFact, medium: typed, an even number of groups of 5 tens (round 1, C1-13: was a 30 / 300 / 3000 pick, the middle one always right). */
export const zeroFactSwapQuestion = (): TestQuestion[] => {
  const [g, m] = [pick([2, 4, 6, 8]), 5];
  const f = g * m;
  return num(`${g} × ${m * 10} = ?`, f * 10, `${g} × ${m} = ${f}. ${f} tens = ${f * 10}.`, "medium");
};

/** reverse, medium: how many tens. */
export const reverseTensQuestion = (): TestQuestion[] => {
  const { total } = drawReverse();
  return num(`How many tens make ${total}?`, total / 10, `${total} is ${total / 10} tens.`, "medium");
};

/** reverse, hard: the missing number. */
export const reverseQuestion = (): TestQuestion[] => {
  const { g, m, total } = drawReverse();
  return num(`${g} × ☐ = ${total}`, m * 10, `${total} is ${g * m} tens. ${m} tens in each group. ${g} × ${m * 10} = ${total}.`, "hard");
};

export const multiplyMultiplesOfTenTest: NonNullable<Unit["test"]> = {
  questions: distinct([byTenQuestion, tensInAllQuestion, easyFactQuestion, splitQuestion, hardFactQuestion, zeroFactSwapQuestion, zeroFactQuestion, reverseTensQuestion, reverseQuestion, hardFactGivenQuestion]),
  passScore: 9,
};
