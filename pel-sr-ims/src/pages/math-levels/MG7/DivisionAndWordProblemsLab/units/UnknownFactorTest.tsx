import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { rowsScene } from "../diagrams/dwScenes";
import { NAMES, drawFactSmall, yesNoSlots } from "../dwLogic";
import { distinctQ, still, tch, tn, tyn } from "../dwKit";

// ---------- end-of-unit test: Division and Missing Factors (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket (thinkMult, checkClaim, whichHelps,
// sameFacts). Plain words, no Key Idea. The strategy comes first (think of the
// × fact), as practiced. Yes / No questions have a follow-up and count only
// when both parts are right; Yes is right in 1 of the 2 (yesNoSlots). No
// question twice (distinctQ). Imports no unit file.

/** thinkMult, easy: the rows picture (the rows are not numbered for the student). */
export const rowsPicQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  const f = rowsScene(N, C);
  return [{ visual: still(f.frames, f.at.rows, `${N} dots in rows of ${C}`), difficulty: "easy", step: tn(`${N} dots in rows of ${C}. ${N} ÷ ${C} = ☐`, R, `${R} rows of ${C} is ${N}.`) }];
};

/** thinkMult: the × fact with a box, then the other ÷ fact. */
export const thinkQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "medium", step: tn(`${N} ÷ ${C}. Think: ☐ × ${C} = ${N}. What goes in the blank?`, R, `${R} × ${C} = ${N}.`), followUp: tn(`The other way: ${N} ÷ ${R} = ☐`, C, `${N} ÷ ${R} = ${C}.`) }];
};

/** thinkMult, words: "What times C is N?" */
export const whatTimesQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "medium", step: tn(`${N} ÷ ${C} = ☐`, R, `${R} × ${C} = ${N}, so ${N} ÷ ${C} = ${R}.`) }];
};

/** thinkMult, hard: the blank second (C × ☐ = N: C groups of ☐). Round 1 (C1-14): the follow-up is the other ÷ fact. */
export const boxSecondQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "hard", step: tn(`${C} × ☐ = ${N}. What goes in the blank?`, R, `${C} groups of ${R}: ${C} × ${R} = ${N}.`), followUp: tn(`So ${N} ÷ ${R} = ☐`, C, `${N} ÷ ${R} = ${C}.`) }];
};

const slot = yesNoSlots(2);

/**
 * checkClaim. Round 1 (C1-03; as MG7 Multiplication C1-18): the student types
 * the quotient first, then judges someone's answer (Yes / No, balanced), so no
 * claim is on screen before the typing.
 */
export const claimQuestion = (): TestQuestion[] => {
  const yes = slot(0);
  const [N, C, R] = drawFactSmall();
  const claim = yes ? R : pick([R - 1, R + 1].filter((v) => v >= 1));
  const who = pick(NAMES);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tn(`${N} ÷ ${C} = ☐`, R, `${R} × ${C} = ${N}.`),
      followUp: tyn(`${who.name} says ${N} ÷ ${C} = ${claim}. Is ${who.he.toLowerCase()} right?`, yes, `${N} ÷ ${C} = ${R}.`),
    },
  ];
};

/** sameFacts: does the × fact tell this ÷ fact? Yes / No, then the other ÷ fact. */
export const sameFactsQuestion = (): TestQuestion[] => {
  const yes = slot(1);
  const [N, C, R] = drawFactSmall();
  const shown = yes ? R : pick([C, R + 1].filter((v) => v !== R));
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tyn(`${R} × ${C} = ${N}. Does that tell you ${N} ÷ ${C} = ${shown}?`, yes, `${N} ÷ ${C} = ${R}.`),
      followUp: tn(`${N} ÷ ${R} = ☐`, C, `${N} ÷ ${R} = ${C}.`),
    },
  ];
};

/** sameFacts, typed: from the × fact to a ÷ fact. */
export const otherWayQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "easy", step: tn(`${R} × ${C} = ${N}. So ${N} ÷ ${R} = ☐`, C, `The same 3 numbers: ${N} ÷ ${R} = ${C}.`) }];
};

/** whichHelps: which × fact helps with this ÷ fact. */
export const whichHelpsQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  const right = Math.random() < 0.5 ? `☐ × ${C} = ${N}` : `${C} × ☐ = ${N}`;
  // Wrong: × the two numbers, + instead of ×.
  return [{ visual: null, difficulty: "medium", step: tch(`Which one helps with ${N} ÷ ${C}?`, right, [`${N} × ${C} = ☐`, `${C} + ☐ = ${N}`], `This one helps: ${right}. ${N} ÷ ${C} = ${R}.`) }];
};

/** sameFacts, hard: which fact uses the same 3 numbers. */
export const sameThreeQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  // Wrong: the in-each number twice (false: R ≠ C), take away (false).
  return [{ visual: null, difficulty: "hard", step: tch(`Which one uses the same 3 numbers as ${R} × ${C} = ${N}?`, `${N} ÷ ${C} = ${R}`, [`${N} ÷ ${C} = ${C}`, `${N} − ${C} = ${R}`].filter((w) => !(w === `${N} − ${C} = ${R}` && N - C === R)), `${R} × ${C} = ${N}, so ${N} ÷ ${C} = ${R}.`) }];
};

/** whichHelps, hard: which × fact checks a ÷ answer. */
export const checksQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "hard", step: tch(`${N} ÷ ${C} = ${R}. Which fact checks it?`, `${R} × ${C} = ${N}`, [`${R} + ${C} = ${N}`, `${N} × ${C} = ${R}`].filter((w) => w !== `${R} + ${C} = ${N}` || R + C !== N), `This fact checks it: ${R} × ${C} = ${N}.`) }];
};

export const unknownFactorTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([rowsPicQuestion, otherWayQuestion, claimQuestion, thinkQuestion, whichHelpsQuestion, whatTimesQuestion, sameFactsQuestion, checksQuestion, sameThreeQuestion, boxSecondQuestion]),
  passScore: 9,
};
