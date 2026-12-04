import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { StillFrame, tradeFrames } from "../diagrams/Moves";
import { drawTwo, placeSums, wentWrongChoices } from "../logic";

// ---------- end-of-unit test: Why It Works ----------
// Rebuilt 2026-12-03. 10 questions over the 3 Practice buckets (trade, order,
// critique). Self-contained (no import from ExplainingStrategies.tsx). No color
// words; the one picture is grey blocks (StillFrame `plain`).

const ones = (n: number) => `${n} ${n === 1 ? "one" : "ones"}`;
const tens = (n: number) => `${n} ${n === 1 ? "ten" : "tens"}`;

/** trade, easy: tens and 10+ ones, what number (typed; blocks). */
export const tradeNumberQuestion = (): TestQuestion[] => {
  const t = randInt(1, 7);
  const o = randInt(11, 18);
  const { frames, at } = tradeFrames("onesToTen", 0, t, o);
  return [
    {
      visual: <StillFrame frames={frames} k={at.start} work={false} plain />,
      difficulty: "easy",
      step: { kind: "number", prompt: `${tens(t)} and ${ones(o)}. What number is it?`, hint: "What is each ten worth?", explain: `${t * 10} + ${o} = ${t * 10 + o}.`, answer: t * 10 + o },
    },
  ];
};

/** trade, easy: make a new ten, how many tens now (typed). */
export const newTenCountQuestion = (): TestQuestion[] => {
  const t = randInt(1, 8);
  // Round 2: 11–19 ones (as Practice), so the explain never says "and 0 ones".
  const o = randInt(11, 19);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: { kind: "number", prompt: `${tens(t)} and ${ones(o)}. 10 ones make a new ten. How many tens are there now?`, hint: "Count the new ten too.", explain: `${tens(t + 1)} and ${ones(o - 10)}.`, answer: t + 1 },
    },
  ];
};

/** trade, medium: break a ten, how many ones now (typed). */
export const breakTenQuestion = (): TestQuestion[] => {
  const t = randInt(2, 9);
  const o = randInt(1, 9);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `${tens(t)} and ${ones(o)}. Break a ten into 10 ones. How many ones are there now?`, hint: "1 ten is 10 ones.", explain: `${tens(t - 1)} and ${ones(o + 10)}.`, answer: o + 10 },
    },
  ];
};

/** trade, hard: hundreds and 10+ tens, what number (typed). */
export const tensToHundredQuestion = (): TestQuestion[] => {
  const h = randInt(1, 7);
  const t = randInt(11, 18);
  const o = randInt(1, 9);
  const n = h * 100 + t * 10 + o;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `${h} ${h === 1 ? "hundred" : "hundreds"}, ${tens(t)} and ${ones(o)}. What number is it?`, hint: "10 tens make a new hundred.", explain: `${h * 100} + ${t * 10} + ${o} = ${n}.`, answer: n },
    },
  ];
};

/** trade, medium: is it the same amount (tap; Yes half the time). Wrong: the parts side by side. */
export const sameAmountQuestion = (): TestQuestion[] => {
  const t = randInt(1, 7);
  const o = randInt(11, 18);
  const n = t * 10 + o;
  const yes = Math.random() < 0.5;
  const shown = yes ? n : pick([n - 10, n + 10]);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `Is ${tens(t)} and ${ones(o)} the same as ${shown}?`, hint: `What number is ${tens(t)} and ${ones(o)}?`, explain: `${tens(t)} and ${ones(o)} is ${n}.` }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]),
    },
  ];
};

/** order, easy: same total after a swap (tap; Yes half the time; No = one number changed). */
export const orderSameQuestion = (): TestQuestion[] => {
  const [a, b] = drawTwo(Math.random() < 0.5);
  const yes = Math.random() < 0.5;
  let a2 = a;
  if (!yes) {
    do a2 = a + pick([-2, -1, 1, 2]);
    while (a2 + b > 99 || a2 < 10);
  }
  return [
    {
      visual: null,
      difficulty: "easy",
      // Round 1 (E1-26): "they", not "it" (two sums).
      step: choice({ prompt: `${a} + ${b} and ${b} + ${a2}. Do they have the same total?`, hint: "Look at the numbers. Are they the same?", explain: `${a} + ${b} = ${a + b}. ${b} + ${a2} = ${b + a2}.` }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]),
    },
  ];
};

/** order, medium: after a swap, the total (typed; the first sum is not printed, so the answer is not shown before it is asked). */
export const orderMissingQuestion = (): TestQuestion[] => {
  const [a, b] = drawTwo(true);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `${a} + ${b} and ${b} + ${a} have the same total. ${b} + ${a} = ?`, hint: "Add the tens. Add the ones.", explain: `${b} + ${a} = ${a + b}. ${a} + ${b} = ${a + b} too.`, answer: a + b },
    },
  ];
};

const NAMES = [
  ["Mia", "she"],
  ["Sam", "he"],
  ["Ana", "she"],
  ["Ben", "he"],
] as const;

/** critique, medium: is someone right (tap; Yes half the time). */
export const critiqueQuestion = (): TestQuestion[] => {
  const [a, b] = drawTwo(true);
  const s = placeSums([a, b]);
  const [name, pron] = pick(NAMES);
  const yes = Math.random() < 0.5;
  const said = yes ? s.total : pick([Number(`${s.tSum / 10}${s.oSum}`), s.total - 10]);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `${name} adds ${a} + ${b}. ${name} gets ${said}. Is ${pron} right?`, hint: "Add it yourself first.", explain: `${a} + ${b} = ${s.total}.` }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]),
    },
  ];
};

/** critique, hard: fix a side-by-side answer (typed). */
export const critiqueFixQuestion = (): TestQuestion[] => {
  const [a, b] = drawTwo(true);
  const s = placeSums([a, b]);
  const [name] = pick(NAMES);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `${name} says ${a} + ${b} = ${s.tSum / 10}${s.oSum}. That is not right. ${a} + ${b} = ?`, hint: "10 ones make a new ten.", explain: `${s.tSum} + ${s.oSum} = ${s.total}.`, answer: s.total },
    },
  ];
};

/**
 * critique, hard: what went wrong (tap). Round 1 (C1-04): the mistake changes, so the
 * right answer does too (half each). Round 2 (E2-01 + C2-05): "What went wrong?" with
 * choices the student can check against the numbers (logic.ts `wentWrongChoices`, the
 * same as Practice): 513 → "She wrote 13 for the ones."; 53 → "Her answer is 10 too
 * small."; "She did not add the tens." is false for both. Round 2 (E2-07): one Test hint
 * for both mistakes, about what is on screen.
 */
export const whatWrongQuestion = (): TestQuestion[] => {
  const [a, b] = drawTwo(true);
  const s = placeSums([a, b]);
  const [name, pron] = pick(NAMES);
  const mistake = pick(["glued", "noTen"] as const);
  const said = mistake === "glued" ? Number(`${s.tSum / 10}${s.oSum}`) : s.total - 10;
  const W = wentWrongChoices(pron, s.oSum);
  const ans = W[mistake];
  const tenAnd = s.oSum === 10 ? "10 ones is 1 ten." : `${s.oSum} ones is 1 ten and ${ones(s.oSum - 10)}.`;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        {
          prompt: `${name} says ${a} + ${b} = ${said}. What went wrong?`,
          hint: `Add ${a} + ${b} yourself. Then look at ${said}.`,
          explain: mistake === "glued" ? `${tenAnd} ${a} + ${b} = ${s.total}.` : `${name} left out the new ten. ${said} is 10 too small. ${a} + ${b} = ${s.total}.`,
        },
        ans,
        Object.values(W).filter((x) => x !== ans)
      ),
    },
  ];
};

export const explainingStrategiesTest: Unit["test"] = {
  questions: [
    tradeNumberQuestion,
    newTenCountQuestion,
    orderSameQuestion,
    breakTenQuestion,
    sameAmountQuestion,
    orderMissingQuestion,
    critiqueQuestion,
    critiqueFixQuestion,
    tensToHundredQuestion,
    whatWrongQuestion,
  ],
  passScore: 9,
};
