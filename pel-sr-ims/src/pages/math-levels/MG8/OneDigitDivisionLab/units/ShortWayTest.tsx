import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { answerQ, bracketQ, claimQ, numQ } from "../ddTest";
import { CHECKER, drawU5, fmtN, longDiv, placeW, zeroClaim, qr } from "../ddLogic";

// ---------- end-of-unit test: The Short Way ----------
// 10 questions. The bracket is the student's work space; only the answer and
// the remainder are graded (R on the bracket, 4B). Two are 4-digit (3A).

export const bracketThreeQ = (): TestQuestion[] => bracketQ(...drawU5("aThree"), "easy");
export const bracketSmallQ = (): TestQuestion[] => bracketQ(...drawU5("aSmallFirst"), "medium");
export const bracketZeroQ = (): TestQuestion[] => bracketQ(...drawU5("aZero"), "hard");
export const bracketLeftQ = (): TestQuestion[] => bracketQ(...drawU5("aLeft"), "medium");
export const bracketFourQ = (): TestQuestion[] => bracketQ(...drawU5("bFour"), "hard");
export const answer5Q = (): TestQuestion[] => answerQ(...drawU5("bLeft"), "words", "medium");
/** "What digit goes on top first?" */
export const firstDigitQ = (): TestQuestion[] => {
  const [n, d] = drawU5("bFour");
  const c = longDiv(n, d).cycles[0];
  return tagQ([{ visual: null, difficulty: "medium", step: numQ(`${fmtN(n)} ÷ ${d} on the bracket. What digit goes on top first?`, c.q, `${c.cur} ÷ ${d}: ${d} × ${c.q} = ${c.prod} fits. Write ${c.q}.`) }], { n, m: d, answers: [c.q] });
};
/**
 * Zoe's claim (right half the time). Round 2, L8 / C2-04: the pool and wrong claims of the Practice
 * "Is it right?" kind (ddLogic `zeroClaim`), so a 0 never decides it. A right claim asks a bracket box
 * the claim doesn't print (the ones to share after the tens, 10 or more); a wrong one asks the answer.
 */
export const zoeClaimQ = (): TestQuestion[] => {
  const c = zeroClaim(claimRight());
  const { n, d, q, r } = c;
  // Round 3, E3-05: the review line says what is left in the tens (as Practice does).
  const follow = c.right
    ? numQ(`${fmtN(n)} ÷ ${d} on the bracket. After the tens, how many ones are there to share?`, c.tens.next!, `${placeW(1, c.tens.left)} left. Bring down the ${c.tens.nextDigit}: ${c.tens.next} ones.`)
    : numQ(`${fmtN(n)} ÷ ${d} = ☐${r ? ` R ${r}` : ""}`, q, `${fmtN(n)} ÷ ${d} = ${qr(q, r)}.`);
  return claimQ(CHECKER.u5, n, d, `${fmtN(n)} ÷ ${d} = ${qr(c.said, r)}`, c.right, follow, "hard");
};

export const shortWayTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([bracketThreeQ, firstDigitQ, bracketSmallQ, bracketLeftQ, zoeClaimQ, bracketZeroQ, answer5Q, bracketFourQ, zoeClaimQ, bracketFourQ]),
  passScore: 9,
};
