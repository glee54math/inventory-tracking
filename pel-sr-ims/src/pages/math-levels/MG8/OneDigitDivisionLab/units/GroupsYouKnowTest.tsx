import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { answerQ, boxQ, numQ } from "../ddTest";
import { CHECKER, bestParts, drawU4, leePick } from "../ddLogic";

// ---------- end-of-unit test: Groups You Know ----------
// 10 questions: the box as written lines with the biggest picks (no picture),
// the answer, "does it fit?" picks (practiced in the "Does it fit?" bucket),
// and the biggest tens number that fits. Round 1, L5 / E1-22: "the biggest
// tens number" (a ten is one stick, MG6).

export const boxNoneQ = (): TestQuestion[] => boxQ(...drawU4("box"), "words", "medium");
export const boxLeftQ = (): TestQuestion[] => boxQ(...drawU4("boxLeft"), "R", "medium");
export const answer4Q = (): TestQuestion[] => answerQ(...drawU4("boxLeft"), "words", "hard");
/** "156 ÷ 4. Pick the biggest tens number that fits: 4 × ☐" */
export const biggestTenQ = (): TestQuestion[] => {
  const [n, d] = drawU4("box");
  const t = bestParts(n, d)[0];
  return tagQ([{ visual: null, difficulty: "medium", step: numQ(`${n} ÷ ${d}. Pick the biggest tens number that fits: ${d} × ☐`, t, `${d} × ${t} = ${d * t} fits. ${d} × ${t + 10} = ${d * (t + 10)} is too many.`) }], { n, m: d, answers: [t, Math.floor(n / d)] });
};
/**
 * Lee's pick (fits half the time). Round 2, C2-05 / E2-04: the same pick and words as the Practice
 * "Does it fit?" bucket ("Does 120 fit in 156?"), a plain Yes / No. Fits: what is left? Too many: the
 * biggest tens number that fits.
 */
export const leePickQ = (): TestQuestion[] => {
  const fits = claimRight();
  // Round 3, C3-04: redraw when "What is left?" would be Lee's own pick (n − d × p = p).
  let n: number, d: number, p: number;
  do {
    [n, d] = drawU4("fits");
    p = leePick(n, d, fits);
  } while (n - d * p === p);
  const t = bestParts(n, d)[0];
  const follow = fits ? numQ(`What is left? ${n} − ${d * p} = ☐`, n - d * p, `${n} − ${d * p} = ${n - d * p}.`) : numQ(`Pick the biggest tens number that fits: ${d} × ☐`, t, `${d} × ${t} = ${d * t}.`);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: { kind: "choice", prompt: `${n} ÷ ${d}. ${CHECKER.u4} picks ${d} × ${p} = ${d * p}. Does ${d * p} fit in ${n}?`, choices: ["Yes", "No"], correct: fits ? 0 : 1, hint: "", explain: fits ? "Yes." : "No." },
        followUp: follow,
      },
    ],
    { n, m: d, answers: [Math.floor(n / d), follow.kind === "number" ? follow.answer : t] }
  );
};

export const groupsYouKnowTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([biggestTenQ, boxNoneQ, leePickQ, boxLeftQ, answer4Q, boxNoneQ, leePickQ, biggestTenQ, boxLeftQ, answer4Q]),
  passScore: 9,
};
