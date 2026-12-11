import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, claimRight, distinctQ } from "../mbKit";
import { claimQ, headQ } from "../mbTest";
import { drawHead, wrongAnswers } from "../mbLogic";

// ---------- end-of-unit test: In Your Head ----------
// 10 questions, one answer row each (6A: no cloud, no side facts). No colors.

export const headTwoEasyQ = (): TestQuestion[] => headQ(...drawHead("twoDigit"), "easy");
export const headTwoQ = (): TestQuestion[] => headQ(...drawHead("twoDigit"), "medium");
export const headThreeQ = (): TestQuestion[] => headQ(...drawHead("threeDigit"), "medium");
export const headZeroQ = (): TestQuestion[] => headQ(...drawHead("zeroMiddle"), "hard");
export const headOverQ = (): TestQuestion[] => headQ(...drawHead("over1000"), "hard");
export const sideBySideQ = (): TestQuestion[] => {
  const [n, m] = drawHead("mistake");
  const ws = wrongAnswers(n, m);
  // Round 1, C1-01: right half the time (drawn once per sitting); C1-02: a right claim asks what you keep.
  return claimQ(CHECKER.u4, n, m, claimRight() ? n * m : ws[ws.length - 1], "medium", "keep");
};

export const inYourHeadTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([headTwoEasyQ, headTwoQ, headThreeQ, headZeroQ, sideBySideQ, headThreeQ, headOverQ, headTwoQ, headZeroQ, headOverQ]),
  passScore: 9,
};
