import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { groupScene } from "../diagrams/dwScenes";
import { NAMES, THINGS, drawFactSmall, yesNoSlots } from "../dwLogic";
import { distinctQ, still, tch, tn, tyn } from "../dwKit";

// ---------- end-of-unit test: Find the Missing Number (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket (missingFactor, missingDivisor,
// missingTotal, equalsFirst). Plain words, no Key Idea. Yes / No questions
// have a follow-up and count only when both parts are right; Yes is right in
// 1 of the 2 (yesNoSlots). No question twice (distinctQ). Imports no unit file.

/** missingDivisor, easy: the filled groups picture. */
export const groupsPicQuestion = (): TestQuestion[] => {
  const [N, S, G] = drawFactSmall();
  const f = groupScene(N, S);
  return [{ visual: still(f.frames, f.at.fill, `${N} dots in groups of ${S}`), difficulty: "easy", step: tn(`${N} ÷ ☐ = ${S}. What goes in the blank?`, G, `${N} ÷ ${G} = ${S}.`) }];
};

/** missingFactor: the box first. */
export const boxFirstQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "easy", step: tn(`☐ × ${C} = ${N}`, R, `${R} × ${C} = ${N}.`) }];
};

/** missingFactor: the box second. */
export const boxSecondQuestion = (): TestQuestion[] => {
  const [N, C, R] = drawFactSmall();
  return [{ visual: null, difficulty: "medium", step: tn(`${C} × ☐ = ${N}`, R, `${C} groups of ${R}: ${C} × ${R} = ${N}.`) }];
};

/** missingFactor step 2: which one asks the same thing. */
export const sameThingQuestion = (): TestQuestion[] => {
  const [N, C] = drawFactSmall();
  // Wrong: × the two numbers, take away.
  return [{ visual: null, difficulty: "medium", step: tch(`Which one asks the same thing as ☐ × ${C} = ${N}?`, `${N} ÷ ${C} = ☐`, [`${N} × ${C} = ☐`, `${N} − ${C} = ☐`], `${N} ÷ ${C} = ☐. It asks: how many ${C}s make ${N}?`) }];
};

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

const slot = yesNoSlots(2);
const boxMeansQuestion = (i: number) => (): TestQuestion[] => {
  const yes = slot(i);
  const [N, S, G] = drawFactSmall();
  const boxEach = Math.random() < 0.5;
  const askEach = yes === boxEach;
  const eq = boxEach ? `${N} = ${G} × ☐` : `${N} = ☐ × ${S}`;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tyn(`${eq}. Is ☐ ${askEach ? "the number in each group" : "the number of groups"}?`, yes, `☐ is ${boxEach ? "the number in each group" : "the number of groups"}.`),
      followUp: tn(`${eq}. What goes in the blank?`, boxEach ? S : G, `${N} = ${G} × ${S}.`),
    },
  ];
};
/** equalsFirst: what the box counts, Yes / No with a follow-up; Yes right in one of the two. */
export const boxMeansYesNoQuestion = boxMeansQuestion(0);
export const boxMeansYesNoQuestion2 = boxMeansQuestion(1);

export const determiningUnknownTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([groupsPicQuestion, boxFirstQuestion, boxMeansYesNoQuestion, sameThingQuestion, totalQuestion, boxSecondQuestion, boxMeansYesNoQuestion2, divisorQuestion, equalsFirstQuestion, totalStoryQuestion]),
  passScore: 9,
};
