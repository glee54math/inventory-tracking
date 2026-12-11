import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, claimRight, distinctQ } from "../mbKit";
import { answerQ, boxQ, claimQ, linesQ, rewriteQ } from "../mbTest";
import { digitsOf, drawTwo, wrongAnswers } from "../mbLogic";

// ---------- end-of-unit test: Break Apart Tens and Ones ----------
// 10 questions over every Practice bucket. The written-steps questions show
// the full template with its step names, all blanks, no hints (12A). No
// colors, no Key Idea, no pictures.

export const linesNoCarryQ = (): TestQuestion[] => linesQ(...drawTwo("noCarry"), "easy");
export const linesCarryQ = (): TestQuestion[] => linesQ(...drawTwo("carry"), "medium");
export const linesOver100Q = (): TestQuestion[] => linesQ(...drawTwo("over100"), "hard");
export const rewriteOnesQ = (): TestQuestion[] => {
  const [n, m] = drawTwo("over100");
  return rewriteQ(digitsOf(n)[0] * m, 0, "medium");
};
export const boxTwoQ = (): TestQuestion[] => boxQ(...drawTwo("box"), "medium");
export const boxOver100Q = (): TestQuestion[] => boxQ(...drawTwo("over100"), "hard");
export const forgotCarryQ = (): TestQuestion[] => {
  const [n, m] = drawTwo("mistake");
  // Round 1, C1-01: right half the time (drawn once per sitting); C1-02: a right claim asks the carry.
  return claimQ(CHECKER.u1, n, m, claimRight() ? n * m : wrongAnswers(n, m)[0], "medium");
};
export const answerTwoQ = (): TestQuestion[] => answerQ(...drawTwo("over100"), "hard");

export const breakApartTwoDigitTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([linesNoCarryQ, rewriteOnesQ, linesCarryQ, boxTwoQ, linesOver100Q, forgotCarryQ, answerTwoQ, linesCarryQ, boxOver100Q, linesOver100Q]),
  passScore: 9,
};
