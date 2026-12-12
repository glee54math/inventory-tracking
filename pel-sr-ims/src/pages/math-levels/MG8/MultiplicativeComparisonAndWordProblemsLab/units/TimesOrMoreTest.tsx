import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { CHECKER, claimRight, distinctQ, eqTestStep, lengthStatements, pickTwo, statementsStep, tagQ } from "../mcKit";
import { COSTS, COUNT_THINGS, LENGTHS, WEIGHTS, drawTimes } from "../mcLogic";

// ---------- end-of-unit test: Times As Many or More Than? ----------
// 10 questions. No pictures, no colors, no hints.

const n = (prompt: string, answer: number, explain: string) => ({ kind: "number" as const, prompt, answer, hint: "", explain });
const ch = (prompt: string, right: string, wrong: string[], explain: string) => {
  const all = shuffle([right, ...wrong]);
  return { kind: "choice" as const, prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};

/** 1. Write and solve a times-as-many story. */
export const writeTimesQ = (): TestQuestion[] => {
  const { one, k } = drawTimes();
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "easy",
        step: eqTestStep([k, "×", one, "=", "n"], "t", `${a} has ${one} ${th}. ${b} has ${k} times as many. Call ${b}'s ${th} n. Write the equation.`, `${k} × ${one} = n.`),
        followUp: n("n = ☐", k * one, `${k} × ${one} = ${k * one}.`),
      },
    ],
    { n: k, m: one }
  );
};

/** 2. How many times as long. */
export const howManyTimesQ = (): TestQuestion[] => {
  const { one: s, k } = drawTimes();
  const L = pick(LENGTHS);
  return tagQ([{ visual: null, difficulty: "medium", step: n(`A ${L.short} is ${s} ${L.unit} long. A ${L.long} is ${s * k} ${L.unit} long. The ${L.long} is ☐ times as long as the ${L.short}.`, k, `${k} × ${s} = ${s * k}.`) }], { n: k, m: s, answers: [k] });
};

/** 3. The smaller amount. */
export const smallerQ = (): TestQuestion[] => {
  const { one, k } = drawTimes({ big: true });
  const c = pick(COSTS);
  return tagQ([{ visual: null, difficulty: "medium", step: n(`A ${c.big} costs $${one * k}. That is ${k} times as much as a ${c.small}. How many dollars does the ${c.small} cost?`, one, `${k} × ${one} = ${one * k}.`) }], { n: k, m: one, answers: [one] });
};

/** 4. More than. */
export const moreThanQ = (): TestQuestion[] => {
  const one = randInt(8, 40);
  const k = randInt(4, 30);
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  return tagQ([{ visual: null, difficulty: "easy", step: n(`${a} has ${one} ${th}. ${b} has ${k} more than ${a}. How many ${th} does ${b} have?`, one + k, `${one} + ${k} = ${one + k}.`) }], { answers: [one + k] });
};

/** 5. How much more (the times numbers, asked as a difference). */
export const howMuchMoreQ = (): TestQuestion[] => {
  const { one: s, k } = drawTimes();
  const c = pick(COSTS);
  return tagQ([{ visual: null, difficulty: "medium", step: n(`A ${c.small} costs $${s}. A ${c.big} costs $${s * k}. How many dollars more does the ${c.big} cost?`, s * k - s, `${s * k} − ${s} = ${s * k - s}.`) }], { n: k, m: s, answers: [s * k - s] });
};

/** 6. Twin stories (two blanks). Round 1, C1-09: Story A is "times as many" about half the time. */
export const twinsQ = (): TestQuestion[] => {
  const { one, k } = drawTimes();
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  const aTimes = Math.random() < 0.5;
  const tw = `${b} has ${k} times as many.`;
  const mw = `${b} has ${k} more.`;
  const ta = { ans: k * one, why: `${k} × ${one} = ${k * one}.` };
  const ma = { ans: one + k, why: `${one} + ${k} = ${one + k}.` };
  const A = aTimes ? ta : ma;
  const B = aTimes ? ma : ta;
  return tagQ(
    [
      {
        visual: null,
        difficulty: "medium",
        step: n(`${a} has ${one} ${th}. Story A: ${aTimes ? tw : mw} Story B: ${aTimes ? mw : tw} In Story A, how many ${th} does ${b} have?`, A.ans, A.why),
        followUp: n(`In Story B, how many ${th} does ${b} have?`, B.ans, B.why),
      },
    ],
    { n: k, m: one, answers: [k * one, one + k] }
  );
};

/** 7. Pick the true statements (multi-select, note u2). */
export const statementsQ = (): TestQuestion[] => {
  const { one: s, k } = drawTimes({ max: 120 });
  const L = pick(LENGTHS);
  const items = lengthStatements(L.short, L.long, s, k, L.unit);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: statementsStep(items, { prompt: `A ${L.short} is ${s} ${L.unit} long. A ${L.long} is ${s * k} ${L.unit} long. Pick the 2 true statements. Then tap Done.`, hint: "", showMe: "", test: true }),
      },
    ],
    { n: k, m: s, answers: [] }
  );
};

/**
 * Round 2, C2-04: how a wrong "times as long" claim is wrong. Picked first: the
 * difference, or one off (k + 1 or k − 1); never k. Most wrong claims are
 * 1-digit like a right one, so "a 1-digit claim is right" stops working (was
 * 98.8%). Round 3, C3-04: no "the short length" claim (a right claim never is
 * one, so it was a look-only No); its share went to the other two: the
 * difference 15%, one off 85% (so the shortcut stays under 60%). A one-off claim that lands on the short length
 * (s = 4, k = 3, claim 4) is drawn again.
 */
export function wrongLengthClaim(s: number, k: number): number | null {
  const d = s * k - s;
  const c = Math.random() < 0.15 ? d : k === 9 || (k > 3 && Math.random() < 0.5) ? k - 1 : k + 1;
  return c === k || c === s || c < 2 ? null : c;
}

/**
 * 8. Mo's claim about how many times (right half the time), then the answer.
 * Round 1, C1-02: after a right claim the follow-up asks how much longer (the
 * claim did not say it); after a wrong claim, how many times.
 */
export const claimQ = (): TestQuestion[] => {
  const right = claimRight();
  // k ≥ 3: with k = 2, "how many longer" would be the short length (printed in the story).
  let { one: s, k } = drawTimes();
  let wrong = wrongLengthClaim(s, k);
  while (k === 2 || (!right && wrong === null)) {
    ({ one: s, k } = drawTimes());
    wrong = wrongLengthClaim(s, k);
  }
  const L = pick(LENGTHS);
  const d = s * k - s;
  const claim = right ? k : wrong!;
  const followUp = right ? n(`How many ${L.unit} longer is the ${L.long}?`, d, `${s * k} − ${s} = ${d}.`) : n(`The ${L.long} is ☐ times as long as the ${L.short}.`, k, `${k} × ${s} = ${s * k}.`);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        // Round 3, C3-03: Yes first, as everywhere else in the lab (never shuffled).
        step: { kind: "choice", prompt: `A ${L.short} is ${s} ${L.unit} long. A ${L.long} is ${s * k} ${L.unit} long. ${CHECKER.u2} says the ${L.long} is ${claim} times as long as the ${L.short}. Is ${CHECKER.u2} right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? "Yes." : "No." },
        followUp,
      },
    ],
    { n: k, m: s, answers: [right ? d : k] }
  );
};

/** 9. Which equation (the smaller amount), then p. */
export const whichEqSmallQ = (): TestQuestion[] => {
  const { one, k } = drawTimes();
  const w = pick(WEIGHTS);
  const big = one * k;
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: ch(`A ${w.big} weighs ${big} pounds. That is ${k} times as much as a ${w.small}. The ${w.small} weighs p pounds. Which equation fits?`, `${k} × p = ${big}`, [`${big} × ${k} = p`, `${big} − ${k} = p`], `${k} × p = ${big}.`),
        followUp: n("p = ☐", one, `${k} × ${one} = ${big}.`),
      },
    ],
    { n: k, m: one, answers: [one] }
  );
};

/** 10. Bigger numbers (times as many). */
export const bigTimesQ = (): TestQuestion[] => {
  const { one, k } = drawTimes({ big: true });
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  return tagQ([{ visual: null, difficulty: "hard", step: n(`${a} has ${one} ${th}. ${b} has ${k} times as many. How many ${th} does ${b} have?`, k * one, `${k} × ${one} = ${k * one}.`) }], { n: k, m: one });
};

export const timesOrMoreTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([writeTimesQ, howManyTimesQ, smallerQ, moreThanQ, howMuchMoreQ, twinsQ, statementsQ, claimQ, whichEqSmallQ, bigTimesQ]),
  passScore: 9,
};
