import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { answerQ, claimQ, factLinesQ, numQ, storyQ } from "../ddTest";
import { CHECKER, NAMES, THINGS, drawU1, pick, qr } from "../ddLogic";

// ---------- end-of-unit test: Left Over ----------
// 10 questions over every Practice kind (lines, stories, Mia's claim, find
// the start), both answer forms (4B). Plain: no colors, no pictures, no hints.

export const linesLeftQ = (): TestQuestion[] => factLinesQ(...drawU1(true), "R", "medium");
export const linesNoneQ = (): TestQuestion[] => factLinesQ(...drawU1(false), "words", "easy");
export const linesWordsQ = (): TestQuestion[] => factLinesQ(...drawU1(true), "words", "medium");
export const answerRQ = (): TestQuestion[] => answerQ(...drawU1(true), "R", "easy");
export const answerWordsQ = (): TestQuestion[] => answerQ(...drawU1(), "words", "medium");
export const storyEachQ = (): TestQuestion[] => storyQ(...drawU1(true), pick(NAMES), pick(THINGS), "each", "medium");
export const storyGroupsQ = (): TestQuestion[] => storyQ(...drawU1(true), pick(NAMES), pick(THINGS), "groups", "hard");
/** Mia's claim (right half the time, drawn once per sitting). A right claim asks the check's product (as in Practice); a wrong one asks the answer. */
export const miaClaimQ = (): TestQuestion[] => {
  const [n, d] = drawU1(true);
  const q = Math.floor(n / d);
  const r = n % d;
  const right = claimRight();
  const claim = right ? `${n} ÷ ${d} = ${qr(q, r)}` : `${n} ÷ ${d} = ${qr(q - 1, r + d)}`;
  const follow = right ? numQ(`${n} ÷ ${d}. Check it. ${d} × ${q} = ☐`, d * q, `${d} × ${q} = ${d * q}.`) : numQ(`${n} ÷ ${d} = ☐${r ? ` R ${r}` : ""}`, q, `${n} ÷ ${d} = ${qr(q, r)}.`);
  return claimQ(CHECKER.u1, n, d, claim, right, follow, "hard");
};
export const findStartQ = (): TestQuestion[] => {
  const [n, d] = drawU1(true);
  const q = Math.floor(n / d);
  const r = n % d;
  // Round 1, E1-10: "What number goes in the blank?" (the same words as Practice).
  return tagQ([{ visual: null, difficulty: "hard", step: numQ(`☐ ÷ ${d} = ${qr(q, r)}. What number goes in the blank?`, n, `${d} × ${q} + ${r} = ${n}. ${n} goes in the blank.`) }], { n, m: d, answers: [n] });
};

export const leftOverTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([answerRQ, linesNoneQ, storyEachQ, linesLeftQ, miaClaimQ, answerWordsQ, findStartQ, storyGroupsQ, linesWordsQ, miaClaimQ]),
  passScore: 9,
};
