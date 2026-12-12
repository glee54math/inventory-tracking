import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { claimRight, distinctQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { answerQ, claimQ, numQ, shareLinesQ } from "../ddTest";
import { CHECKER, drawU3, placeW, placeWord, zeroClaim, qr } from "../ddLogic";

// ---------- end-of-unit test: Share Bigger Numbers ----------
// 10 questions over every Practice kind. Lines questions start with the
// "enough hundreds?" Yes/No; the lines are its follow-up (note u3).
// Round 1, C1-14: each lines slot draws its Yes / No in turn (like the claims)
// and then a problem that fits, so no slot has the same answer every sitting.

/** Hundreds share (Yes) or not (No), drawn per slot; no 0 in the answer. */
export const threeDigitQ = (): TestQuestion[] => (claimRight() ? shareLinesQ(...drawU3("threeDigit"), "words", "medium", true) : shareLinesQ(...drawU3("smallFirst"), "words", "medium", true));
export const smallFirstQ = (): TestQuestion[] => (claimRight() ? shareLinesQ(...drawU3("threeDigit"), "R", "medium", true) : shareLinesQ(...drawU3("smallFirst"), "R", "medium", true));
/** A 0 in the answer: in the tens when the hundreds share (Yes), in the ones when they don't (No). */
export const zeroInQ = (): TestQuestion[] => shareLinesQ(...drawU3("zeroIn", claimRight()), "words", "hard", true);
export const answer3Q = (): TestQuestion[] => answerQ(...drawU3("threeDigit"), "R", "medium");
export const answerZeroQ = (): TestQuestion[] => answerQ(...drawU3("zeroIn"), "words", "hard");
/**
 * Ben's claim (right half the time). Round 2, L7 / C2-03: the claim pool and wrong claims of Practice
 * (ddLogic `zeroClaim`): half the answers have a 0 in the tens, half have no 0, so a 0 never decides it.
 * A right claim asks how many ones there are to share after the tens break (10 or more, never printed);
 * a wrong one asks the answer.
 */
export const benClaimQ = (): TestQuestion[] => {
  const c = zeroClaim(claimRight());
  const { n, d, q, r, tens } = c;
  // Round 2, E2-06: "the ten left over" when it is 1.
  const follow = c.right
    ? numQ(`${n} ÷ ${d}. Break the ${placeWord(1, tens.left)} left over into ones. How many ones are there to share?`, tens.next!, `${placeW(1, tens.left)} + ${placeW(0, tens.nextDigit!)} = ${tens.next} ones.`)
    : numQ(`${n} ÷ ${d} = ☐${r ? ` R ${r}` : ""}`, q, `${n} ÷ ${d} = ${qr(q, r)}.`);
  return claimQ(CHECKER.u3, n, d, `${n} ÷ ${d} = ${r ? `${qr(c.said, r)}` : c.said}`, c.right, follow, "hard");
};

export const shareBiggerTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([answer3Q, threeDigitQ, smallFirstQ, benClaimQ, zeroInQ, answerZeroQ, threeDigitQ, benClaimQ, smallFirstQ, zeroInQ]),
  passScore: 9,
};
