import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { fillIn } from "../../../shared/components/groupsSentence";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { anyOfStep, rPair } from "../fmKit";
import { CHECKER, drawClaim, drawMultiple, drawPast, oddEven, pick, randInt } from "../lib/fmLogic";

// ---------- end-of-unit test: Multiples ----------
// 10 questions over every Practice kind. Plain: no colors, no pictures, no
// hints, no Key Idea. Yes / No questions are right about half the time and
// always have a follow-up (both parts must be right).

type Diff = TestQuestion["difficulty"];
const yn = (prompt: string, yes: boolean): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain: yes ? "Yes." : "No." });
const numQ = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });

/** A multiple → "k × ☐ = n"; not → "n ÷ k = ☐ R ☐". */
const follow = (n: number, k: number): Step => (n % k ? rPair(n, k, { hint: "" }) : numQ(`${k} × ☐ = ${n}`, n / k, `${k} × ${n / k} = ${n}.`));

export const nextQ = (diff: Diff = "easy") => (): TestQuestion[] => {
  const k = randInt(3, 9);
  const i = randInt(4, 10);
  const shown = [i - 3, i - 2, i - 1].map((j) => j * k);
  return tagQ([{ visual: null, difficulty: diff, step: numQ(`Skip count by ${k}: ${shown.join(", ")}, ☐`, i * k, `${shown[2]} + ${k} = ${i * k}.`), followUp: numQ(`${k} × ☐ = ${i * k}`, i, `${k} × ${i} = ${i * k}.`) }], { n: k, m: i, answers: [i * k, i] });
};

export const isMultQ = (): TestQuestion[] => {
  const yes = claimRight();
  const { n, k } = drawMultiple(yes);
  return tagQ([{ visual: null, difficulty: "medium", step: yn(`Is ${n} a multiple of ${k}?`, yes), followUp: follow(n, k) }], { n: k, m: Math.floor(n / k), answers: [n, Math.floor(n / k), n % k] });
};

export const nearQ = (): TestQuestion[] => {
  const right = claimRight();
  const { n, k } = drawMultiple(right, { near: true });
  const who = CHECKER.u1;
  return tagQ([{ visual: null, difficulty: "medium", step: yn(`${who} says ${n} is a multiple of ${k}. Is ${who} right?`, right), followUp: follow(n, k) }], { n: k, m: Math.floor(n / k), answers: [n, Math.floor(n / k), n % k] });
};

export const pastQ = (): TestQuestion[] => {
  const yes = claimRight();
  const { n, k, q, r } = drawPast(yes);
  const more = q - 10;
  const sentence = yes
    ? fillIn(`${n} in groups of ${k}.`, [`${n} = 10 groups of ${k} + `, { blank: more }, ` ${more === 1 ? "group" : "groups"} of ${k} = `, { blank: q }, ` groups of ${k}`], { hint: "", explain: `${n} = ${q} groups of ${k}.` })
    : rPair(n, k, { hint: "" });
  return tagQ([{ visual: null, difficulty: "hard", step: yn(`Is ${n} a multiple of ${k}?`, yes), followUp: { ...sentence, prompt: yes ? `Write ${n} in groups of ${k}.` : `${n} ÷ ${k} = ☐ R ☐` } }], { n: k, m: q, answers: [n, q, r, q - 10] });
};

/**
 * Round 1, C1-05: the claims are balanced as in Practice (drawClaim), and the follow-up asks for the
 * multiple that decides the claim (any one counts); a right claim asks a multiple past the times row.
 */
export const claimQ = (): TestQuestion[] => {
  const right = claimRight();
  const who = CHECKER.u1;
  const { k, word } = drawClaim(right);
  const want = word === "odd" ? "even" : "odd";
  const j = pick([7, 8, 9, 11, 12]);
  const followUp: Step = right
    ? numQ(`${k} × ${j} = ☐`, k * j, `${k} × ${j} = ${k * j}.`)
    : anyOfStep(`Type a multiple of ${k} that is ${want}.`, `A multiple of ${k}:`, want === "even" ? 2 * k : k, (v) => v > 0 && v % k === 0 && oddEven(v) === want, { hint: "", explain: `For example, ${want === "even" ? 2 * k : k}.`, why: () => null });
  // Round 3, C3-02: keyed by the claim (k and its word), never by the follow-up's j, so the same claim
  // never comes twice in a sitting.
  return tagQ([{ visual: null, difficulty: "hard", step: yn(`${who} says every multiple of ${k} is ${word}. Is ${who} right?`, right), followUp }], { n: 2000 + k, m: word === "odd" ? 1 : 0, answers: right ? [k * j] : [] });
};

export const multiplesTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([nextQ("easy"), isMultQ, nearQ, pastQ, claimQ, isMultQ, nextQ("medium"), pastQ, nearQ, claimQ]),
  passScore: 9,
};
