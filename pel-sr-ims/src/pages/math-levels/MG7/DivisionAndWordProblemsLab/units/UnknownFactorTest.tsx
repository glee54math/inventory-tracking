import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { rowsScene } from "../diagrams/dwScenes";
import { CHECKER, NAMES, THINGS, drawFactSmall, yesNoSlots } from "../dwLogic";
import { distinctQ, still, tch, tn, tyn } from "../dwKit";

// ---------- end-of-unit test: Division and Missing Numbers (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket (thinkMult, checkClaim, whichHelps,
// sameFacts, and since the 2026-12-09 merge the old Unit 4's missingDivisor,
// missingTotal, equalsFirst, whose questions moved here). Plain words, no Key Idea. The strategy comes first (think of the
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
  // Mr. Lee 2026-12-09 (as Practice): the claim is about the other ÷ fact, N ÷ R, never the one just typed.
  const claim = yes ? C : pick([R, C - 1, C + 1].filter((v) => v >= 1 && v !== C));
  const who = CHECKER;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tn(`${N} ÷ ${C} = ☐`, R, `${R} × ${C} = ${N}.`),
      followUp: tyn(`${who.name} says ${N} ÷ ${R} = ${claim}. Is ${who.he.toLowerCase()} right?`, yes, `${R} × ${C} = ${N}, so ${N} ÷ ${R} = ${C}.`),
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

// ---------- From the old Unit 4, Find the Missing Number (merged 2026-12-09) ----------

/** missingDivisor, words. */
export const divisorQuestion = (): TestQuestion[] => {
  const [N, S, G] = drawFactSmall();
  return [{ visual: null, difficulty: "medium", step: tn(`${N} ÷ ☐ = ${S}`, G, `${N} ÷ ${G} = ${S}.`), followUp: tch(`${N} ÷ ${G} = ${S}. Which fact checks it?`, `${G} × ${S} = ${N}`, [`${N} × ${S} = ${G}`, `${G} + ${S} = ${N}`].filter((w) => w !== `${G} + ${S} = ${N}` || G + S !== N), `${G} × ${S} = ${N}.`) }];
};

/**
 * missingTotal, then one more in each group. Round 2 (C2-26, lead's call): the
 * old "Check it: N ÷ S = ☐" copied G from part 1; the follow-up's answer is now
 * never on screen (the same "the total is missing: multiply" idea). Round 3
 * (E3-37, lead's call A): its lead-in is "Now this one:" (part 1 shows no groups).
 */
export const totalQuestion = (): TestQuestion[] => {
  const [N, S, G] = drawFactSmall();
  return [{ visual: null, difficulty: "medium", step: tn(`☐ ÷ ${G} = ${S}`, N, `${G} × ${S} = ${N}.`), followUp: tn(`Now this one: ☐ ÷ ${G} = ${S + 1}.`, G * (S + 1), `${G} × ${S + 1} = ${G * (S + 1)}.`) }];
};

/** missingTotal, hard: a story. Round 1 (E1-04): active voice, a person shares. */
export const totalStoryQuestion = (): TestQuestion[] => {
  const [N, S, G] = drawFactSmall();
  const th = pick(THINGS);
  const who = pick(NAMES);
  return [{ visual: null, difficulty: "hard", step: tn(`${who.name} shares some ${th.many} equally ${th.prep === "on" ? "onto" : "into"} ${G} ${th.boxes}. Each ${th.box} gets ${S}. How many ${th.many} does ${who.he.toLowerCase()} share?`, N, `${G} × ${S} = ${N}.`) }];
};

/** equalsFirst, hard: the total first, the box second. */
export const equalsFirstQuestion = (): TestQuestion[] => {
  const [N, S, G] = drawFactSmall();
  return [{ visual: null, difficulty: "hard", step: tn(`${N} = ${G} × ☐`, S, `${N} = ${G} × ${S}.`) }];
};

const boxSlot = yesNoSlots(2);
const boxMeansQuestion = (i: number) => (): TestQuestion[] => {
  const yes = boxSlot(i);
  const [N, S, G] = drawFactSmall();
  const boxEach = Math.random() < 0.5;
  const askEach = yes === boxEach;
  const eq = boxEach ? `${N} = ${G} × ☐` : `${N} = ☐ × ${S}`;
  return [
    {
      visual: null,
      difficulty: "medium",
      // Round 4 (E4-46): "the blank" in the sentence (☐ only inside the equation).
      step: tyn(`${eq}. Is the blank ${askEach ? "the number in each group" : "the number of groups"}?`, yes, `The blank is ${boxEach ? "the number in each group" : "the number of groups"}.`),
      followUp: tn(`${eq}. What goes in the blank?`, boxEach ? S : G, `${N} = ${G} × ${S}.`),
    },
  ];
};
/** equalsFirst: what the box counts, Yes / No with a follow-up; Yes right in one of the two. */
export const boxMeansYesNoQuestion = boxMeansQuestion(0);
export const boxMeansYesNoQuestion2 = boxMeansQuestion(1);

export const unknownFactorTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([rowsPicQuestion, claimQuestion, thinkQuestion, divisorQuestion, whichHelpsQuestion, sameFactsQuestion, totalQuestion, otherWayQuestion, boxMeansYesNoQuestion, equalsFirstQuestion]),
  passScore: 9,
};
