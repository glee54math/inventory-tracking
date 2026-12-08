import { pick, shuffle } from "../../../shared/lib/math";
import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { allRows, drawBreak, drawThree, drawTurn, easyCuts, rowsW, tenPair, yesNoSlots } from "../mfLogic";
import { NAMES, distinctQ } from "../mfKit";

// ---------- end-of-unit test: Turn It and Break It Apart (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket, words only (no picture, no colored
// words, no Key Idea). No property names, no parentheses (7A). Strategy steps
// every time (10B): a break-apart question asks a part, then the whole (both
// parts must be right). Yes / No questions have a typed follow-up; Yes is right
// in 1 of the 2 (yesNoSlots). No prompt twice (distinctQ). Imports no unit file.
// Round 1 (2026-12-06, C1-02 / C1-13 / C1-14 / C1-16 / C1-17): no question
// prints its own answer ("R × C = T. So C × R = ☐" is now "Which is the same
// total?"); the three-numbers question names the other pair; a wrong cut loses
// a green or a pink row; the two break-apart slots use different row counts.

const n = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
const yn = (prompt: string, yes: boolean, explain: string): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain });
const q = (difficulty: TestQuestion["difficulty"], step: Step, followUp?: Step): TestQuestion[] => [{ visual: null, difficulty, step, followUp }];
const ch = (prompt: string, right: string, wrong: string[], explain: string): Step => {
  const all = shuffle([right, ...wrong.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};

/** "Which is the same total as R × C?" (the turned fact, a near fact and a square; round 1, C1-13). */
export const sameTotalChoices = (R: number, C: number) => ({ right: `${C} × ${R}`, wrong: [`${R} × ${C - 1}`, `${C} × ${C}`] });

/** turnIt, easy: the turned array, then its total (nothing printed; C1-02). */
export const turnRowsQuestion = (): TestQuestion[] => {
  const [R, C] = drawTurn();
  return q("easy", n(`${rowsW(R)} of ${C}. Turn it. Now it is ${C} rows of ☐.`, R, `Turned: ${C} rows of ${R}.`), n(`${C} × ${R} = ☐`, R * C, `Skip count by ${R}s: ${R * C}.`));
};

/** turnIt, medium: turn, then skip count. */
export const turnTotalQuestion = (): TestQuestion[] => {
  const [R, C] = drawTurn();
  return q("medium", n(`${R} × ${C}. Turn it and skip count by ${R}s. ${R} × ${C} = ☐`, R * C, `${C} × ${R} = ${R * C}.`));
};

/** sameTotal, easy: which fact is the same total, then the total (part 2 asks the given fact, so it gives nothing away). */
export const sameTotalQuestion = (): TestQuestion[] => {
  const [R, C] = drawTurn();
  const c = sameTotalChoices(R, C);
  return q("easy", ch(`Which is the same total as ${R} × ${C}?`, c.right, c.wrong, `Turn it: ${C} × ${R}. Turning it keeps the total.`), n(`${R} × ${C} = ☐`, R * C, `${R} × ${C} = ${R * C}.`));
};

/**
 * chooseCut, medium: a part, then the whole. Rows rMin–rMax (C1-17: the two slots differ).
 * `pinkFirst` (round 2, C2-02): the 2–3-row slot asks the pink part first, so its answer is
 * not 10 or 15 half the time each.
 */
const breakParts = (rMin: number, rMax: number, pinkFirst = false) => (): TestQuestion[] => {
  let [R, C] = drawBreak();
  // pinkFirst: C ≥ 7, so the pink part is never "R rows of 1" (its answer would be the row count).
  while (R < rMin || R > rMax || (pinkFirst && C < 7)) [R, C] = drawBreak();
  if (pinkFirst)
    return q("medium", n(`${R} rows of ${C}. Cut after 5. ${R} rows of ${C - 5} = ☐`, R * (C - 5), `${R} rows of ${C - 5} = ${R * (C - 5)}.`), n(`Add ${R} rows of 5. So ${R} × ${C} = ☐`, R * C, `${R * 5} + ${R * (C - 5)} = ${R * C}.`));
  return q("medium", n(`${R} rows of ${C}. Cut after 5. ${R} rows of 5 = ☐`, R * 5, `${R} rows of 5 = ${R * 5}.`), n(`${R} rows of ${C - 5} = ${R * (C - 5)}. So ${R} × ${C} = ☐`, R * C, `${R * 5} + ${R * (C - 5)} = ${R * C}.`));
};

/** For the Module Test: any rows. */
export const breakPartsQuestion = breakParts(2, 6);

/** chooseCut, hard: another cut, the whole only. */
export const breakOtherCutQuestion = (): TestQuestion[] => {
  let R = 0;
  let C = 0;
  let cuts: [number, number][] = [];
  do {
    [R, C] = drawBreak();
    cuts = easyCuts(C).filter(([a]) => a !== 5);
  } while (!cuts.length);
  const [a, b] = pick(cuts);
  return q("hard", n(`${R} rows of ${C}. Break the ${C} into ${a} and ${b}. ${R} rows of ${a} = ☐`, R * a, `${R} rows of ${a} = ${R * a}.`), n(`Add ${R} rows of ${b}. ${R} × ${C} = ☐`, R * C, `${R * a} + ${R * b} = ${R * C}.`));
};

/**
 * A claimed break of R rows of C after `cut` (round 1, C1-16): right, or one
 * part one row short (the green part or the pink part, half each). Practice
 * uses it too. "1 row" / "2 rows" (E1-03).
 */
export function cutClaim(R: number, C: number, cut: number, ok: boolean): { claim: string; short?: "green" | "pink" } {
  const part = (rows: number, n: number) => `${rowsW(rows)} of ${n}`;
  if (ok) return { claim: `${part(R, cut)} and ${part(R, C - cut)}` };
  const short = Math.random() < 0.5 ? "green" : "pink";
  return short === "green" ? { claim: `${part(R - 1, cut)} and ${part(R, C - cut)}`, short } : { claim: `${part(R, cut)} and ${part(R - 1, C - cut)}`, short };
}

const slot = yesNoSlots(2);
const checkCut = (i: number) => (): TestQuestion[] => {
  const ok = slot(i);
  const [R, C] = drawBreak();
  const cut = pick(easyCuts(C))[0];
  const who = pick(NAMES);
  const { claim } = cutClaim(R, C, cut, ok);
  return q("medium", yn(`${who} breaks ${R} rows of ${C} into ${claim}. Does that work?`, ok, ok ? "Yes. Both parts keep all the rows." : `No. Both parts need ${allRows(R)}.`), n(`What is ${R} × ${C}?`, R * C, `${R * cut} + ${R * (C - cut)} = ${R * C}.`));
};
/** checkCut, medium (two of them; Yes right in one). */
export const checkCutQuestion = checkCut(0);
export const checkCutQuestion2 = checkCut(1);

/** The other number of a three-number draw, kept so the two three-number questions of a sitting differ. */
let lastThree = 0;
const drawThreeOther = (): [number, number, number] => {
  for (;;) {
    const n3 = drawThree();
    const [i, j] = tenPair(n3);
    if (n3[3 - i - j] !== lastThree) {
      lastThree = n3[3 - i - j];
      return n3;
    }
  }
};

/** threeNums, medium: another two first (round 1, C1-14: the question no longer names 2 × 5 and prints 10), then the total. */
export const threeNumsQuestion = (): TestQuestion[] => {
  const n3 = drawThreeOther();
  const [i, j] = tenPair(n3);
  const a = n3[3 - i - j];
  return q("medium", n(`${n3.join(" × ")}. Do ${a} × 2 first. ${a} × 2 = ☐`, 2 * a, `${a} × 2 = ${2 * a} rows.`), n(`So ${n3.join(" × ")} = ☐`, a * 10, `${2 * a} rows of 5 = ${a * 10}.`));
};

/** threeNums, hard: no numbers named. */
export const threeNumsHardQuestion = (): TestQuestion[] => {
  const n3 = drawThreeOther();
  return q("hard", n(`${n3.join(" × ")} = ☐`, n3[0] * n3[1] * n3[2], "2 × 5 = 10 first. Then multiply by the other number."));
};

export const propertiesOfMultiplicationTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([turnRowsQuestion, sameTotalQuestion, breakParts(2, 3, true), checkCutQuestion, threeNumsQuestion, turnTotalQuestion, breakOtherCutQuestion, checkCutQuestion2, threeNumsHardQuestion, breakParts(4, 6)]),
  passScore: 9,
};
