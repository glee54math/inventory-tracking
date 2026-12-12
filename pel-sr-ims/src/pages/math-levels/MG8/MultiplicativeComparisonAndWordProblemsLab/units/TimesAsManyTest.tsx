import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pick, shuffle } from "../../../shared/lib/math";
import { CHECKER, claimRight, distinctQ, eqTestStep, pickTwo, tagQ } from "../mcKit";
import { COUNT_THINGS, drawTimes, wrongTimesClaim } from "../mcLogic";

// ---------- end-of-unit test: Times As Many ----------
// 10 questions. No pictures, no colors, no hints (Tests have no Key Idea).

const n = (prompt: string, answer: number, explain: string) => ({ kind: "number" as const, prompt, answer, hint: "", explain });
const ch = (prompt: string, right: string, wrong: string[], explain: string) => {
  const all = shuffle([right, ...wrong]);
  return { kind: "choice" as const, prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};

/** 1. A story: write ☐ × ☐ = n, then n. */
export const storyEqQ = (): TestQuestion[] => {
  const { one, k } = drawTimes();
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "easy",
        step: eqTestStep([k, "×", one, "=", "n"], "t", `${a} has ${one} ${th}. ${b} has ${k} times as many. Call ${b}'s ${th} n. Write the equation.`, `${k} × ${one} = n.`, "print"),
        followUp: n("n = ☐", k * one, `${k} × ${one} = ${k * one}.`),
      },
    ],
    { n: k, m: one }
  );
};

/** 2. A story with a 2-digit one amount. */
export const bigStoryQ = (): TestQuestion[] => {
  const { one, k } = drawTimes({ big: true });
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  return tagQ([{ visual: null, difficulty: "medium", step: n(`${a} has ${one} ${th}. ${b} has ${k} times as many. How many ${th} does ${b} have?`, k * one, `${k} × ${one} = ${k * one}.`) }], { n: k, m: one });
};

/** 3. Which sentence matches N = k × one? */
export const whichSentenceQ = (): TestQuestion[] => {
  const { one, k } = drawTimes({ max: 90 });
  const N = k * one;
  return tagQ([{ visual: null, difficulty: "easy", step: ch(`Which sentence matches ${N} = ${k} × ${one}?`, `${N} is ${k} times as many as ${one}.`, [`${one} is ${k} times as many as ${N}.`, `${N} is ${k} more than ${one}.`], `${N} is ${k} times as many as ${one}.`) }], { n: k, m: one });
};

/**
 * 4 and 7. The other reading. Round 2, C2-10: Q7 is a second other-reading
 * item (it was "k more than", which no Unit 1 Practice bucket asks); the two
 * slots draw from pools that don't overlap (one 3–6, one 7, 8, 9, 11 or 12;
 * 10 is too easy here). The one amount is picked evenly first (pairs shown in
 * Explore otherwise make 4 and 11 come up about a third of the time).
 */
const otherReading = (o: { max: number; ones: number[] }, d: TestQuestion["difficulty"]) => (): TestQuestion[] => {
  const pickOne = pick(o.ones);
  const { one, k } = drawTimes({ max: o.max, minOne: pickOne, maxOne: pickOne });
  const N = k * one;
  return tagQ([{ visual: null, difficulty: d, step: n(`${N} = ${k} × ${one}. ${N} is also ☐ times as many as ${k}.`, one, `${N} = ${one} × ${k}.`) }], { n: k, m: one, answers: [one] });
};
export const otherReadingQ = otherReading({ max: 90, ones: [3, 4, 5, 6] }, "medium");
export const otherReadingBigQ = otherReading({ max: 120, ones: [7, 8, 9, 11, 12] }, "hard");

/**
 * 5 and 9. A claim (right half the time in a sitting), then the answer.
 * Round 1, C1-02: after a right claim the follow-up asks what the claim did
 * not say. Round 2, C2-01: that is (k + 1) times as many (a Unit 1 skill),
 * never a difference (taught in Unit 2); the product stays within 225.
 */
const claimQ = (big: boolean, d: TestQuestion["difficulty"]) => (): TestQuestion[] => {
  const right = claimRight();
  // k ≥ 3: with k = 2, a "one group off" wrong claim could be the one amount itself.
  let { one, k } = drawTimes({ big });
  // A right claim asks k + 1 next ((k + 1) × one ≤ 225). Round 3, C3-01: right and
  // wrong claims use the same k (3–9); a right k = 9 claim asks 8 times as many
  // (never "10 times as many"), so no k is always No.
  while (k === 2 || (right && k < 9 && (k + 1) * one > 225)) ({ one, k } = drawTimes({ big }));
  const k2 = k === 9 ? 8 : k + 1;
  const claim = right ? k * one : wrongTimesClaim(one, k).claim;
  const followUp = right ? n(`${k2} times as many as ${one} is ☐.`, k2 * one, `${k2} × ${one} = ${k2 * one}.`) : n(`${k} times as many as ${one} is ☐.`, k * one, `${k} × ${one} = ${k * one}.`);
  return tagQ(
    [
      {
        visual: null,
        difficulty: d,
        step: { kind: "choice", prompt: `${CHECKER.u1} says ${k} times as many as ${one} is ${claim}. Is she right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? "Yes." : "No." },
        followUp,
      },
    ],
    { n: k, m: one, answers: [k * one, right ? k2 * one : k * one] }
  );
};
export const claimQ1 = claimQ(false, "medium");
export const claimBigQ = claimQ(true, "hard");

/** 6. A sentence as an equation: N = k × one. */
export const sentToEqQ = (): TestQuestion[] => {
  const { one, k } = drawTimes({ max: 120 });
  const N = k * one;
  return tagQ([{ visual: null, difficulty: "medium", step: eqTestStep([N, "=", k, "×", one], "t", `${N} is ${k} times as many as ${one}. Write it as an equation.`, `${N} = ${k} × ${one}.`, "print") }], { n: k, m: one, answers: [] });
};

/** 8. A bare question. */
export const bareQ = (): TestQuestion[] => {
  const { one, k } = drawTimes();
  return tagQ([{ visual: null, difficulty: "easy", step: n(`What number is ${k} times as many as ${one}?`, k * one, `${k} × ${one} = ${k * one}.`) }], { n: k, m: one });
};

/** 10. Which equation, then n. */
export const whichEqQ = (): TestQuestion[] => {
  const { one, k } = drawTimes();
  const [a, b] = pickTwo();
  const th = pick(COUNT_THINGS);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: ch(`${a} has ${one} ${th}. ${b} has ${k} times as many. Call ${b}'s ${th} n. Which equation fits?`, `${k} × ${one} = n`, [`${k} + ${one} = n`, `n × ${k} = ${one}`], `${k} × ${one} = n.`),
        followUp: n("n = ☐", k * one, `${k} × ${one} = ${k * one}.`),
      },
    ],
    { n: k, m: one }
  );
};

export const timesAsManyTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([storyEqQ, bigStoryQ, whichSentenceQ, otherReadingQ, claimQ1, sentToEqQ, otherReadingBigQ, bareQ, claimBigQ, whichEqQ]),
  passScore: 9,
};
