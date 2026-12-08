import { pick, randInt, shuffle } from "../../../shared/lib/math";
import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { evenWord, isEven, yesNoSlots } from "../mfLogic";
import { NAMES, distinctQ } from "../mfKit";

// ---------- end-of-unit test: Patterns (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket, words only (no table, no colored
// words, no Key Idea). Even / odd questions ask the product too (both parts
// must be right). Yes / No questions have a typed follow-up; Yes is right in
// 1 of the 2 (yesNoSlots). No prompt twice (distinctQ). Imports no unit file.
// Round 1 (2026-12-06): no question prints its own answer (C1-02: twins and
// the column step); the rule question has three forms, odd right about half
// the time (C1-25, E1-26); "the answer to G × N" (E1-12).

const n = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
const yn = (prompt: string, yes: boolean, explain: string): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain });
const ch = (prompt: string, right: string, wrong: string[], explain: string): Step => {
  const all = shuffle([right, ...wrong.filter((w) => w !== right)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};
const q = (difficulty: TestQuestion["difficulty"], step: Step, followUp?: Step): TestQuestion[] => [{ visual: null, difficulty, step, followUp }];
const COLS = [2, 3, 4, 6, 7, 8, 9];

/** column, easy: the next cell. */
export const columnNextQuestion = (): TestQuestion[] => {
  const k = pick(COLS);
  const s = randInt(3, 8);
  return q("easy", n(`In the ${k}s column, ${s} × ${k} = ${s * k}. ${s + 1} × ${k} = ☐`, (s + 1) * k, `Add ${k}: ${s * k} + ${k} = ${(s + 1) * k}.`));
};

/** column, medium: the step size, then a cell further down. */
export const columnStepQuestion = (): TestQuestion[] => {
  const k = pick(COLS);
  // Round 2 (C2-04): s from 4, so the sequence starts at 2 × k or later (never k itself).
  const s = randInt(4, 8);
  const seq = [s - 2, s - 1, s].map((x) => x * k);
  return q("medium", n(`A column of the times table goes ${seq.join(", ")}. Each step down adds ☐.`, k, `Each step adds ${k}.`), n("The next answer down is ☐.", (s + 1) * k, `${seq[2]} + ${k} = ${(s + 1) * k}.`));
};

/**
 * Round 3 (C3-04): two factors whose answer is odd (odd × odd, from 3, 5, 7, 9) or even (at
 * least one even factor, 2–9). Products of 2–9 are even 3 times in 4, so the kind is drawn first.
 */
const drawKind = (odd: boolean): [number, number] => {
  if (odd) return [pick([3, 5, 7, 9]), pick([3, 5, 7, 9])];
  for (;;) {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    if (isEven(a * b)) return [a, b];
  }
};

/** evenOdd, medium: even or odd first, then the product (round 2, C2-01 B: the follow-up never prints part 1's answer). Odd or even half each. */
export const evenOddQuestion = (odd = Math.random() < 0.5): TestQuestion[] => {
  const [a, b] = drawKind(odd);
  const T = a * b;
  return q("medium", ch(`${a} × ${b}. Is the answer even or odd?`, evenWord(T), [isEven(T) ? "odd" : "even"], `${T} is ${evenWord(T)}.`), n(`${a} × ${b} = ☐`, T, `${a} × ${b} = ${T}.`));
};

// Round 3 (C3-04): in the Unit Test one even/odd slot is odd and the other even (random which),
// so the two never ask the same fact turned.
const parity = yesNoSlots(2);
const evenOddSlot = (i: number) => (): TestQuestion[] => evenOddQuestion(parity(i));

/** ruleCheck, hard: the odd × odd rule in words. */
export const oddOddRuleQuestion = (): TestQuestion[] => {
  const r = Math.random();
  const ask = (who: string, right: string, explain: string) => q("hard", ch(`${who}. Is the answer even or odd?`, right, [right === "odd" ? "even" : "odd"], explain));
  if (r < 0.5) return ask("An odd number times an odd number", "odd", "Odd × odd is odd.");
  if (r < 0.75) return ask("An even number times any number", "even", "Even × any number is even.");
  return ask("An odd number times an even number", "even", "Even × any number is even.");
};

const slot = yesNoSlots(2);
const ruleCheck = (i: number) => (): TestQuestion[] => {
  const yes = slot(i);
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  const T = a * b;
  const said = yes ? evenWord(T) : isEven(T) ? "odd" : "even";
  return q("medium", yn(`${pick(NAMES)} says the answer to ${a} × ${b} is ${said}. Is that right?`, yes, `${T} is ${evenWord(T)}.`), n(`${a} × ${b} = ☐`, T, `${a} × ${b} = ${T}.`));
};
/** ruleCheck, medium (two of them; Yes right in one). */
export const ruleCheckQuestion = ruleCheck(0);
export const ruleCheckQuestion2 = ruleCheck(1);

/** twins, easy. */
export const twinsQuestion = (): TestQuestion[] => {
  const r = randInt(2, 9);
  let c = randInt(2, 9);
  if (c === r) c = r === 9 ? 8 : r + 1;
  return q("easy", n(`The twin of ${r} × ${c} is ${c} × ☐.`, r, `${c} × ${r}.`), n(`${c} × ${r} = ☐`, r * c, "Twins have the same total."));
};

/** nines, medium: add 10, then take away 1. */
export const ninesQuestion = (): TestQuestion[] => {
  const k = randInt(2, 8);
  const v = 9 * k;
  return q("medium", n(`${k} × 9 = ${v}. Add 10: ${v} + 10 = ☐`, v + 10, `${v} + 10 = ${v + 10}.`), n(`Take away 1. ${k + 1} × 9 = ☐`, v + 9, `${v + 10} − 1 = ${v + 9}.`));
};

/** nines, hard: the next 9 from the last. */
export const ninesHardQuestion = (): TestQuestion[] => {
  const k = randInt(3, 9);
  return q("hard", n(`${k} × 9 = ${9 * k}. ${k + 1} × 9 = ☐`, 9 * (k + 1), `Add 10, take away 1: ${9 * (k + 1)}.`));
};

export const patternsInTheTableTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([columnNextQuestion, twinsQuestion, evenOddSlot(0), ruleCheckQuestion, ninesQuestion, columnStepQuestion, oddOddRuleQuestion, ruleCheckQuestion2, ninesHardQuestion, evenOddSlot(1)]),
  passScore: 9,
};
