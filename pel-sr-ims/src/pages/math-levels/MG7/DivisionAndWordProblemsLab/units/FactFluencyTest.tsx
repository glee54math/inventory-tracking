import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { NAMES, divParts, divPlan, drawClose, drawDivFact, skipList, yesNoSlots } from "../dwLogic";
import { distinctQ, tn, tyn } from "../dwKit";

// ---------- end-of-unit test: Division Facts (rebuilt 2026-12-06; round 1) ----------
// 10 questions over every Practice bucket (easy, skip, fromFive, fromTen,
// squares, closeFacts). Words only (no pictures, no Key Idea). Round 1 (C1-16,
// lead's call, Mr. Lee's 10B "strategy first"): every slot walks the strategy
// as Practice does (its first strategy step, then the quotient or the other
// way); bare facts live only in the Division Fact Warm-up. Never ÷ 0. Yes / No
// questions have a follow-up; Yes is right in 1 of the 2 (yesNoSlots). No
// question twice (distinctQ). Imports no unit file.

/**
 * A fact's strategy as a Test question: the first strategy step (the same words
 * as Practice), then the quotient (a 2- or 3-step strategy) or, for a one-step
 * strategy, the other ÷ fact (or the × check for 0, 1 and squares).
 */
function strategyQuestion(N: number, C: number, difficulty: "easy" | "medium" | "hard"): TestQuestion[] {
  const p = divPlan(N, C);
  const parts = divParts(p);
  const first = parts[0];
  const R = p.R;
  let followUp;
  if (parts.length > 1) followUp = tn(`So ${N} ÷ ${C} = ☐`, R, `${R} × ${C} = ${N}.`);
  else if (p.kind === "zero" || p.kind === "one" || R === C) {
    const x = p.kind === "one" ? N : R;
    const y = p.kind === "one" ? 1 : C;
    followUp = tn(`Check it: ${x} × ${y} = ☐`, x * y, `${x} × ${y} = ${x * y}.`);
  } else followUp = tn(`The other way: ${N} ÷ ${R} = ☐`, C, `${N} ÷ ${R} = ${C}.`);
  return [{ visual: null, difficulty, step: tn(first.prompt, first.answer, first.show), followUp }];
}

/** easy: ÷ 1, 2, 5, 10 and 0 ÷ n, by their strategy. */
export const easyQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("easy");
  return strategyQuestion(N, C, "easy");
};

/** skip: small facts, skip count. */
export const skipQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("skip");
  return strategyQuestion(N, C, "easy");
};

/** fromFive: the fact you know first, then the ÷ fact. */
export const fromFiveQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("fromFive");
  return strategyQuestion(N, C, "medium");
};

/**
 * fromTen ("Think in tens"): 9 rows or 10 rows, drawn as Practice draws them.
 * Round 3 (C3-39, lead's call A): a 9-rows fact always asks "So N ÷ C = ☐"
 * (the 9 the strategy makes); a 10-rows fact asks "☐ × C = N" (10), then the
 * other way, N ÷ 10. The answers are 9 or 10, and every sitting needs the strategy.
 */
export const fromTenQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("fromTen");
  return strategyQuestion(N, C, "medium");
};

/** squares, by their strategy (5 rows and more, 10 rows take away 1, or skip count). */
export const squaresQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("squares");
  return strategyQuestion(N, C, "medium");
};

/** fromFive, hard: the start fact is given; count on, then the quotient (as the Check). */
export const hardFactQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("fromFive");
  const R = N / C;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: tn(`${N} ÷ ${C}. Start with 5 × ${C} = ${5 * C}. Count on by ${C}s to ${N}. How many more ${C}s?`, R - 5, `${skipList(C, R - 5, 5 * C)}. That is ${R - 5} more.`),
      followUp: tn(`So ${N} ÷ ${C} = ☐`, R, `5 + ${R - 5} = ${R}. ${R} × ${C} = ${N}.`),
    },
  ];
};

const slot = yesNoSlots(2);
const closeQuestion = (i: number) => (): TestQuestion[] => {
  const yes = slot(i);
  let d = drawClose();
  while (d.right !== yes) d = drawClose();
  const who = pick(NAMES);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tyn(`${d.N} ÷ ${d.C} = ${d.R}. ${who.name} says ${d.M} ÷ ${d.C} = ${d.claim}. Is ${who.he.toLowerCase()} right?`, yes, `${d.M} is one more row of ${d.C}: ${d.M} ÷ ${d.C} = ${d.R + 1}.`),
      // Round 1 (C1-02): the same follow-up for Yes and No, never printed: one more row again.
      followUp: tn(`One more row again: ${d.M + d.C} ÷ ${d.C} = ☐`, d.R + 2, `${d.M + d.C} ÷ ${d.C} = ${d.R + 2}.`),
    },
  ];
};
/** closeFacts: one more row, Yes / No with a follow-up; Yes right in one of the two. */
export const closeYesNoQuestion = closeQuestion(0);
export const closeYesNoQuestion2 = closeQuestion(1);

export const factFluencyTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([easyQuestion, skipQuestion, closeYesNoQuestion, fromFiveQuestion, squaresQuestion, fromTenQuestion, closeYesNoQuestion2, easyQuestion, hardFactQuestion, skipQuestion]),
  passScore: 9,
};
