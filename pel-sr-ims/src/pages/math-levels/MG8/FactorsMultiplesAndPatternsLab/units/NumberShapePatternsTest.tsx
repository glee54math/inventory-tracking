import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { fillIn } from "../../../shared/components/groupsSentence";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { CHECKER, doubleTerms, doubleWords, drawFeature, oddEven, type FeatureKind, pick, randInt, ruleWords, stageOf, termsOf, type AddRule } from "../lib/fmLogic";

// ---------- end-of-unit test: Number and Shape Patterns ----------
// 10 questions over every Practice kind. Plain: no pictures, no hints, no Key
// Idea. Claims are right about half the time, with a follow-up.
// Round 1: Sam's follow-up asks a term at a drawn place (C1-10); two more even "double" rules
// (C1-29); explains start with a capital (E1-30); no "…" in a question (E1-11).

/** "1st", "2nd", "3rd", "12th". */
export const nth = (i: number) => `${i}${i % 100 >= 11 && i % 100 <= 13 ? "th" : i % 10 === 1 ? "st" : i % 10 === 2 ? "nd" : i % 10 === 3 ? "rd" : "th"}`;

const yn = (prompt: string, yes: boolean): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain: yes ? "Yes." : "No." });
const numQ = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
const pickQ = (prompt: string, choices: string[], correct: number, explain: string): Step => ({ kind: "choice", prompt, choices, correct, hint: "", explain });

const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
const rule = (): AddRule => (Math.random() < 0.7 ? { start: randInt(2, 20), step: randInt(2, 9) } : { start: randInt(60, 99), step: -randInt(2, 9) });

export const continueQ = (): TestQuestion[] => {
  const r = rule();
  const t = termsOf(r, 6);
  const step = { ...fillIn("", [`${t[0]}, ${t[1]}, ${t[2]}, `, { blank: t[3] }, ", ", { blank: t[4] }], { hint: "", explain: t.slice(0, 5).join(", ") }), prompt: `${ruleWords(r)} Write the next two terms.` };
  return tagQ([{ visual: null, difficulty: "easy", step }], { n: r.start, m: r.step, answers: [t[3], t[4]] });
};

export const doubleQ = (): TestQuestion[] => {
  const r = pick([
    { start: 1, add: 1 },
    { start: 2, add: 1 },
    { start: 3, add: 1 },
    { start: 1, add: 2 },
    { start: 4, add: 2 },
    { start: 2, add: 2 },
    { start: 3, add: 2 },
    { start: 4, add: -1 },
    { start: 5, add: -1 },
  ]);
  const t = doubleTerms(r, 4);
  const after = t[1] % 2 ? 0 : 1;
  return tagQ(
    [{ visual: null, difficulty: "medium", step: numQ(`${doubleWords(r)} ${t[0]}, ${t[1]}, ${t[2]}, ☐`, t[3], `${t[3]}.`), followUp: pickQ("After the 1st term, are the terms always odd or always even?", ["always odd", "always even"], after, after ? "Always even." : "Always odd.") }],
    { n: r.start, m: r.add, answers: [t[3]] }
  );
};

// Round 2 brute force: the Test's two feature slots never make the same claim (slot A says odd or
// even, slot B says "a multiple of"); the Module Test's one slot draws any claim.
const featureOf = (kinds?: FeatureKind[]) => (): TestQuestion[] => {
  const right = claimRight();
  const { r, claim, t, j } = drawFeature(right, kinds);
  return tagQ([{ visual: null, difficulty: "hard", step: yn(`${ruleWords(r)} ${CHECKER.u4} says ${claim}. Is ${CHECKER.u4} right?`, right), followUp: numQ(`The ${nth(j + 1)} term is ☐`, t[j], `${t[j]}.`) }], { n: r.start, m: r.step, answers: [t[j]] });
};
export const featureQ = featureOf();
const featureOddEvenQ = featureOf(["odd", "even"]);
const featureMultQ = featureOf(["mult"]);

export const sumsQ = (): TestQuestion[] => {
  const a = randInt(11, 49);
  const b = randInt(11, 49);
  const s = a + b;
  return tagQ([{ visual: null, difficulty: "easy", step: pickQ(`${a} + ${b}. Is the sum odd or even?`, ["odd", "even"], s % 2 ? 0 : 1, `${cap(oddEven(s))}.`), followUp: numQ(`${a} + ${b} = ☐`, s, `${s}.`) }], { n: a, m: b, answers: [s] });
};

/**
 * Round 3, C3-05 (C2-11 follow-on): the Unit Test's two tiles slots add different numbers each stage
 * (2–3 and 4–5), so they can never be the same question; the Module Test's one slot draws 2–5.
 */
const shapeOf = (bLo: number, bHi: number) => (): TestQuestion[] => {
  const a = randInt(2, 6);
  const b = randInt(bLo, bHi);
  return tagQ(
    [{ visual: null, difficulty: "hard", step: numQ(`Stage 1 has ${a} tiles. Each stage adds ${b} tiles. How many tiles are in Stage 4?`, stageOf(a, b, 4), `${stageOf(a, b, 4)}.`), followUp: numQ(`How many tiles are in Stage 10?`, stageOf(a, b, 10), a === b ? `Stage 10 = 10 × ${b} = ${stageOf(a, b, 10)}.` : `${a} + 9 × ${b} = ${stageOf(a, b, 10)}.`) }],
    // Round 2, C2-11: keyed by its own (a, b), apart from the other kinds' facts.
    { n: 500 + a, m: b, answers: [stageOf(a, b, 4), stageOf(a, b, 10)] }
  );
};
export const shapeQ = shapeOf(2, 5);
const shapeSmallQ = shapeOf(2, 3);
const shapeBigQ = shapeOf(4, 5);

/** 14A on the Test: the far term's odd or even (either way), then a near term. */
export const parityQ = (): TestQuestion[] => {
  const r: AddRule = { start: randInt(2, 9), step: randInt(2, 7) };
  const t = termsOf(r, 12);
  return tagQ([{ visual: null, difficulty: "medium", step: pickQ(`${ruleWords(r)} Is the 12th term odd or even?`, ["odd", "even"], t[11] % 2 ? 0 : 1, `${cap(oddEven(t[11]))}.`), followUp: numQ("The 4th term is ☐", t[3], `${t[3]}.`) }], { n: r.start, m: r.step, answers: [t[3]] });
};

export const numberShapePatternsTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([continueQ, sumsQ, doubleQ, featureOddEvenQ, shapeSmallQ, parityQ, continueQ, featureMultQ, shapeBigQ, sumsQ]),
  passScore: 9,
};
