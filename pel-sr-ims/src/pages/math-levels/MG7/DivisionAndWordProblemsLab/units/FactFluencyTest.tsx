import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, divParts, divPlan, drawClose, drawDivFact, yesNoSlots } from "../dwLogic";
import { distinctQ, fillIn, frameText, tn, tyn } from "../dwKit";

// ---------- end-of-unit test: Division Facts (rebuilt 2026-12-06; round 1) ----------
// 10 questions over every Practice bucket (easy, skip, fromFive, fromTen,
// squares, closeFacts). Words only (no pictures, no Key Idea). Round 1 (C1-16,
// lead's call, Mr. Lee's 10B "strategy first"): every slot walks the strategy
// as Practice does (its first strategy step, then the quotient or the other
// way); bare facts live only in the Division Fact Warm-up. Never ÷ 0. Yes / No
// questions have a follow-up; Yes is right in 1 of the 2 (yesNoSlots). No
// question twice (distinctQ). Imports no unit file.

/**
 * A fact's strategy as a Test question. One-step strategies: that step, then
 * the other ÷ fact (0 ÷ C, N ÷ 1 and squares end after the step: round 4
 * C4-17, round 5 C5-09). Mr. Lee 2026-12-09:
 * 5 rows and more / think in tens ask the groups sentence (as Practice, the
 * blanks at random places, the number of groups always a blank), then the
 * other ÷ fact. `fixed`: the blanks for the hard question.
 */
function strategyQuestion(N: number, C: number, difficulty: "easy" | "medium" | "hard", fixed?: number[]): TestQuestion[] {
  const p = divPlan(N, C);
  // Round 5 (E5-58): `test`: the start (5 or 10) is printed, so the groups sentence has one true filling.
  const parts = divParts(p, { fixed, test: true });
  const R = p.R;
  const other = R === C || p.kind === "zero" || p.kind === "one" ? null : tn(`The other way: ${N} ÷ ${R} = ☐`, C, `${N} ÷ ${R} = ${C}.`);
  const framed = parts.find((pt) => pt.frame);
  if (framed?.frame) {
    // Round 4 (E4-44): the prompt names no blank's answer (the 5 or the 10), as Practice step 1.
    const step = fillIn(`Find ${N} ÷ ${C}. Start from a fact you know. Fill in the blanks.`, framed.frame, { hint: "", explain: `${frameText(framed.frame, true)}. ${N} ÷ ${C} = ${R}.` });
    // A square ("81 = 9 groups of 9") needs no "9 × 9" check after it.
    return [{ visual: null, difficulty, step, ...(other ? { followUp: other } : {}) }];
  }
  const first = parts[0];
  // Round 4 (C4-17, as Practice): a square found by skip counting (9 ÷ 3, 16 ÷ 4) ends there; its
  // "Check it" only copied the total. Round 5 (C5-09): so do N ÷ 1 and 0 ÷ C (their "Check it"
  // copied the answer just typed).
  if (!other) return [{ visual: null, difficulty, step: tn(first.prompt, first.answer, first.show) }];
  return [{ visual: null, difficulty, step: tn(first.prompt, first.answer, first.show), followUp: other }];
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
 * fromTen ("Think in tens"): 9 or 10 groups, drawn as Practice draws them.
 * A 9-groups fact asks the groups sentence (10 groups − ☐ group = ☐ groups,
 * Mr. Lee 2026-12-09; 9 groups only, 2026-12-10 rule page Q3); a 10-groups fact
 * asks "☐ × C = N" (10), then the other way, N ÷ 10. Every sitting needs the strategy.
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

/** fromFive, hard: the groups sentence with the "more groups" part and the total groups blank (no cue which). */
export const hardFactQuestion = (): TestQuestion[] => {
  const [N, C] = drawDivFact("fromFive");
  return strategyQuestion(N, C, "hard", [2, 3]);
};

const slot = yesNoSlots(2);
const closeQuestion = (i: number) => (): TestQuestion[] => {
  const yes = slot(i);
  let d = drawClose();
  while (d.right !== yes) d = drawClose();
  const who = CHECKER;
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
  // No question twice, no fact twice (distinctQ). Mr. Lee 2026-12-10 (rule page Q3): "Think in tens" is
  // 9 groups only, so the round 5 draw-it-first order (kept 8 and 9 groups apart) is gone; fact repeats stay 0%.
  questions: distinctQ([easyQuestion, skipQuestion, closeYesNoQuestion, fromFiveQuestion, squaresQuestion, fromTenQuestion, closeYesNoQuestion2, easyQuestion, hardFactQuestion, skipQuestion]),
  passScore: 9,
};
