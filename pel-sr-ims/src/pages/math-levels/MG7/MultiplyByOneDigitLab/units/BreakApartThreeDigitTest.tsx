import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../mbKit";
import { answerQ, boxQ, linesQ, rewriteQ } from "../mbTest";
import { drawThree, work } from "../mbLogic";

// ---------- end-of-unit test: Break Apart Bigger Numbers ----------
// 10 questions over every Practice bucket. Written-steps questions show the
// full template (9 lines), all blanks, no hints (12A). No colors.

export const linesNoCarry3Q = (): TestQuestion[] => linesQ(...drawThree("noCarry3"), "easy");
export const linesTwoCarriesQ = (): TestQuestion[] => linesQ(...drawThree("twoCarries"), "medium");
export const linesZeroTensQ = (): TestQuestion[] => linesQ(...drawThree("zeroTens"), "medium");
export const linesOver1000Q = (): TestQuestion[] => linesQ(...drawThree("over1000"), "hard");
export const rewriteTensQ = (): TestQuestion[] => {
  const [n, m] = drawThree("twoCarries");
  return rewriteQ(work(n, m)[1].total, 1, "medium");
};
export const boxThreeQ = (): TestQuestion[] => boxQ(...drawThree("box"), "medium");
export const boxZeroQ = (): TestQuestion[] => boxQ(...drawThree("zeroTens"), "hard");
// Round 1, C1-18: Unit 2 Practice has no "Is it right?" type, so its Test has no claim question (was forgotCarry3Q).
export const answerTwoCarriesQ = (): TestQuestion[] => answerQ(...drawThree("twoCarries"), "medium");
export const answerThreeQ = (): TestQuestion[] => answerQ(...drawThree("over1000"), "hard");

export const breakApartThreeDigitTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([linesNoCarry3Q, rewriteTensQ, linesTwoCarriesQ, boxThreeQ, linesZeroTensQ, answerTwoCarriesQ, linesOver1000Q, boxZeroQ, answerThreeQ, linesOver1000Q]),
  passScore: 9,
};
