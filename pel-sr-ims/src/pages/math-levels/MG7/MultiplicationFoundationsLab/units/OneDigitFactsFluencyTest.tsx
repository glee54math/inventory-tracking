import { pick } from "../../../shared/lib/math";
import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { drawFact, drawNearMiss, factParts, factPlan, yesNoSlots, type FactBucket } from "../mfLogic";
import { NAMES, distinctQ } from "../mfKit";

// ---------- end-of-unit test: Facts (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket, words only. Strategy steps every
// time (decision 10B): each question asks the strategy's first step, then the
// fact (followUp; both parts must be right). Bare-fact speed lives in the Fact
// Warm-up, not here. Yes / No questions (near facts) have the fact as their
// follow-up; Yes is right in 1 of the 2 (yesNoSlots). Imports no unit file.
// Round 1 (2026-12-06): near facts ask the fact first, then the claim (C1-18:
// Yes plus copying the claim no longer earns the question); easy facts are 5s
// and 10s only, one step (C1-03: 0s and 1s stay in Practice).

const n = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
const yn = (prompt: string, yes: boolean, explain: string): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain });

/** A fact by its strategy: the first step, then the fact itself. */
const strategy =
  (bucket: Exclude<FactBucket, "nearMiss">, difficulty: TestQuestion["difficulty"]) =>
  (): TestQuestion[] => {
    let d = drawFact(bucket);
    while (bucket === "easy" && d.a < 5) d = drawFact(bucket);
    const { a, b, neighbor } = d;
    const p = factPlan(a, b, neighbor);
    const parts = factParts(p);
    const first = parts[0];
    if (parts.length === 1) return [{ visual: null, difficulty, step: n(first.prompt, first.answer, first.show) }];
    return [
      {
        visual: null,
        difficulty,
        step: n(`${a} × ${b}. ${first.prompt}`, first.answer, first.show),
        followUp: n(`So ${a} × ${b} = ☐`, p.total, parts.map((x) => x.show).join(" ")),
      },
    ];
  };

export const easyFactQuestion = strategy("easy", "easy");
export const doublesQuestion = strategy("doubles", "medium");
export const doublesQuestion2 = strategy("doubles", "medium");
export const plusRowsQuestion = strategy("plusRows", "medium");
export const plusRowsQuestion2 = strategy("plusRows", "hard");
export const ninesQuestion = strategy("nines", "hard");
export const squaresQuestion = strategy("squares", "hard");

const slot = yesNoSlots(2);
const nearMiss = (i: number) => (): TestQuestion[] => {
  const yes = slot(i);
  let d = drawNearMiss();
  while (d.right !== yes) d = drawNearMiss();
  const { a, b, claim } = d;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: n(`${a} × ${b} = ☐`, a * b, factParts(factPlan(a, b)).map((x) => x.show).join(" ")),
      followUp: yn(`${pick(NAMES)} says ${a} × ${b} = ${claim}. Is that right?`, yes, yes ? "Yes." : `No. ${a} × ${b} = ${a * b}.`),
    },
  ];
};
/** nearMiss, hard (two of them; Yes right in one). */
export const nearMissQuestion = nearMiss(0);
export const nearMissQuestion2 = nearMiss(1);

export const oneDigitFactsFluencyTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([easyFactQuestion, doublesQuestion, plusRowsQuestion, nearMissQuestion, ninesQuestion, doublesQuestion2, squaresQuestion, plusRowsQuestion2, nearMissQuestion2, ninesQuestion]),
  passScore: 9,
};
