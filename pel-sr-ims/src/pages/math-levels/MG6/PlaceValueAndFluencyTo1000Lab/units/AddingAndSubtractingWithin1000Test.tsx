import { pick } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { addPlan, drawAdd, drawAna, drawTake, takePlan, type AddKind, type TakeKind, distinct } from "../logic";

// ---------- end-of-unit test: Adding and Subtracting Within 1000 ----------
// Rebuilt 2026-12-05. 10 questions over every Practice bucket (addNoRegroup,
// addSingleRegroup, addDoubleRegroup, subNoRegroup, subSingleBorrow,
// subDoubleBorrow, checkAdd). Words only, no colored words. Imports logic.ts only.

const addQ = (kind: AddKind, difficulty: TestQuestion["difficulty"]) => (): TestQuestion[] => {
  const [a, b] = drawAdd(kind);
  const p = addPlan(a, b);
  return [
    {
      visual: null,
      difficulty,
      step: { kind: "number", prompt: `${a} + ${b} = ?`, hint: "Ones first, then tens, then hundreds.", explain: `${a} + ${b} = ${p.total}.`, answer: p.total },
    },
  ];
};

const takeQ = (kinds: TakeKind[], difficulty: TestQuestion["difficulty"]) => (): TestQuestion[] => {
  const [a, b] = drawTake(pick(kinds));
  return [
    {
      visual: null,
      difficulty,
      step: { kind: "number", prompt: `${a} − ${b} = ?`, hint: "Ones first. Not enough? Break a ten. No tens? Break a hundred.", explain: `${a} − ${b} = ${a - b}.`, answer: a - b },
    },
  ];
};

/** addNoRegroup, easy. */
export const addNoneQuestion = addQ("none", "easy");
/** addSingleRegroup, medium: a new ten. */
export const addTenQuestion = addQ("ten", "medium");
/** addSingleRegroup, medium: a new hundred. */
export const addHundredQuestion = addQ("hundred", "medium");
/** addDoubleRegroup, hard. */
export const addBothQuestion = addQ("both", "hard");
/** subNoRegroup, easy. */
export const subNoneQuestion = takeQ(["none"], "easy");
/** subSingleBorrow, medium: break a ten or a hundred. */
export const subOneQuestion = takeQ(["ten", "hundred"], "medium");
/** subDoubleBorrow, hard: break a ten and a hundred. */
export const subBothQuestion = takeQ(["both"], "hard");
/** subDoubleBorrow, hard: no tens (break a hundred first). */
export const subZeroQuestion = takeQ(["zeroTens"], "hard");

/** subNoRegroup / subSingleBorrow / subDoubleBorrow: what do you break first? (No / a ten / a hundred, a third each). */
export const breakFirstQuestion = (): TestQuestion[] => {
  const kind = pick(["none", "ten", "zeroTens"] as const);
  const [a, b] = drawTake(kind === "ten" ? pick(["ten", "both"] as const) : kind);
  const p = takePlan(a, b);
  const opts = ["No", "Yes, a ten", "Yes, a hundred"];
  const ans = p.first === "hundred" ? opts[2] : p.first === "ten" ? opts[1] : opts[0];
  return [
    {
      visual: null,
      difficulty: "medium",
      step: {
        kind: "choice",
        prompt: `${a} − ${b}. Start with the ones. Do you need to break something first?`,
        hint: "Look at the ones and the tens.",
        explain: p.first === "hundred" ? "Yes. No tens. Break a hundred first." : p.first === "ten" ? "Yes. Not enough ones. Break a ten." : "No. There are enough ones.",
        choices: opts,
        correct: opts.indexOf(ans),
      },
    },
  ];
};

/** checkAdd: is Ana right? (Yes or No, half each). */
export const anaQuestion = (): TestQuestion[] => {
  const d = drawAna();
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        { prompt: `Ana finds ${d.a} − ${d.b}. She gets ${d.said}. Is she right?`, hint: "Find the answer. Check by adding.", explain: d.right ? "Yes. She is right." : "No. She made a mistake." },
        d.right ? "Yes" : "No",
        [d.right ? "No" : "Yes"]
      ),
      // Q4 (Mr. Lee 2026-12-05): a typed follow-up. It makes sense whatever was picked and does not
      // say whether Ana is right.
      followUp: { kind: "number", prompt: `${d.a} − ${d.b} = ?`, hint: "Ones first. Not enough? Break a ten. No tens? Break a hundred.", explain: `${d.a} − ${d.b} = ${d.a - d.b}.`, answer: d.a - d.b },
    },
  ];
};

export const addSubWithin1000Test: NonNullable<Unit["test"]> = {
  questions: distinct([addNoneQuestion, addTenQuestion, addHundredQuestion, addBothQuestion, subNoneQuestion, subOneQuestion, breakFirstQuestion, subBothQuestion, subZeroQuestion, anaQuestion]),
  passScore: 9,
};
