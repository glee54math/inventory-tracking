import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { answerQ, claimQ, numQ, shareLinesQ } from "../ddTest";
import { CHECKER, drawU2, forgotTensLeft, placeW, qr } from "../ddLogic";

// ---------- end-of-unit test: Share Tens and Ones ----------
// 10 questions over every Practice kind. The lines questions show the full
// lines with their names, all blanks (10A). Both answer forms (4B).

export const noBreakQ = (): TestQuestion[] => shareLinesQ(...drawU2("noBreak"), "words", "easy");
export const breakTenQ = (): TestQuestion[] => shareLinesQ(...drawU2("breakTen"), "R", "medium");
export const leftOverLinesQ = (): TestQuestion[] => shareLinesQ(...drawU2("leftOver"), "words", "hard");
export const answer2RQ = (): TestQuestion[] => answerQ(...drawU2("leftOver"), "R", "medium");
export const answer2WordsQ = (): TestQuestion[] => answerQ(...drawU2("breakTen"), "words", "medium");
/** "2 tens + 5 ones = ☐ ones" (break the tens left over). */
export const breakQ = (): TestQuestion[] => {
  const [n, d] = drawU2("breakTen");
  const T = Math.floor(n / 10);
  const lT = T % d;
  const O = n % 10;
  const ones = lT * 10 + O;
  return tagQ(
    [{ visual: null, difficulty: "medium", step: numQ(`${n} ÷ ${d}. After sharing the tens, ${lT === 1 ? "1 ten is" : `${lT} tens are`} left over. ${placeW(1, lT)} + ${placeW(0, O)} = ☐ ones`, ones, `${lT * 10} + ${O} = ${ones}.`) }],
    { n, m: d, answers: [ones, Math.floor(n / d)] }
  );
};
/** Sam's claim (right half the time). A right claim asks the tens left over; a wrong one asks the answer. */
export const samClaimQ = (): TestQuestion[] => {
  const [n, d] = drawU2("claim");
  const q = Math.floor(n / d);
  const r = n % d;
  const right = claimRight();
  const f = forgotTensLeft(n, d);
  const said = right ? (r ? `${qr(q, r)}` : String(q)) : f.rem ? `${qr(f.quo, f.rem)}` : String(f.quo);
  const T = Math.floor(n / 10);
  // Round 1, E1-17: place words agree with their numbers ("1 ten").
  const follow = right
    ? numQ(`${n} ÷ ${d}. Share the tens. How many tens are left over?`, T % d, `${placeW(1, T)} ÷ ${d} = ${placeW(1, Math.floor(T / d))} with ${placeW(1, T % d)} left over.`)
    : numQ(`${n} ÷ ${d} = ☐${r ? ` R ${r}` : ""}`, q, `${n} ÷ ${d} = ${qr(q, r)}.`);
  return claimQ(CHECKER.u2, n, d, `${n} ÷ ${d} = ${said}`, right, follow, "hard");
};

export const shareTensOnesTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([noBreakQ, breakQ, breakTenQ, answer2RQ, samClaimQ, leftOverLinesQ, answer2WordsQ, breakTenQ, samClaimQ, leftOverLinesQ]),
  passScore: 9,
};
