import { FramePlayer, countersFrame, nWord } from "../../../shared/anim/DotFrames";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Odd or Even (2.OA.3) ----------
// Rebuilt 2026-12-03 (round-0 build). 10 generators. Self-contained: no
// import from DeterminingOddAndEven.tsx (and none back), so no circular import.
// Plain words (no colored words in a Test). The pictures show the counters
// NOT paired (the student pairs them), never the pairs or the leftover.

const counters = (n: number, from: "scatter" | "rows") => <FramePlayer frames={countersFrame(n, randInt(1, 100000), from)} run="end" label={`${n} counters`} noSay />;
const evens = (a: number, b: number) => Array.from({ length: (b - a) / 2 + 1 }, (_, k) => a + 2 * k);
const word = (n: number) => (n % 2 ? "Odd" : "Even");
const other = (n: number) => (n % 2 ? "Even" : "Odd");

/** Small group: how many pairs. Pool 3–10. */
export const smallPairsQuestion = (): TestQuestion[] => {
  const n = randInt(3, 10);
  return [
    {
      visual: counters(n, "rows"),
      difficulty: "easy",
      step: {
        kind: "number",
        prompt: "Pair up the counters. How many pairs can you make?",
        hint: "Make pairs of 2.",
        explain: `${nWord(Math.floor(n / 2), "pair")}.`,
        answer: Math.floor(n / 2),
      },
    },
  ];
};

/** Small group: how many left over (0 or 1). Pool 3–10. */
export const smallLeftoverQuestion = (): TestQuestion[] => {
  const n = randInt(3, 10);
  return [
    {
      visual: counters(n, "rows"),
      difficulty: "easy",
      step: { kind: "number", prompt: "Pair up the counters. How many are left over?", hint: "Look for a counter with no partner.", explain: `${n % 2} left over.`, answer: n % 2 },
    },
  ];
};

/** Small group: odd or even. Distractor: the other word (a guess without pairing). Pool 2–10. */
export const smallClassifyQuestion = (): TestQuestion[] => {
  const n = randInt(2, 10);
  return [
    {
      visual: counters(n, "rows"),
      difficulty: "easy",
      step: choice({ prompt: `There are ${n} counters. Is ${n} odd or even?`, hint: "Pair them up.", explain: `${n} is ${word(n).toLowerCase()}.` }, word(n), [other(n)]),
    },
  ];
};

/** Larger group (rows of 5): how many pairs. Distractor named in feedback: typing the number of counters. Pool 11–20. */
export const largerPairsQuestion = (): TestQuestion[] => {
  const n = randInt(11, 20);
  return [
    {
      visual: counters(n, "rows"),
      difficulty: "medium",
      step: { kind: "number", prompt: "Pair up the counters. How many pairs can you make?", hint: "Make pairs of 2.", explain: `${nWord(Math.floor(n / 2), "pair")}.`, answer: Math.floor(n / 2) },
    },
  ];
};

/** Larger group: odd or even. Pool 11–20, odd and even equally. */
export const largerClassifyQuestion = (): TestQuestion[] => {
  const n = Math.random() < 0.5 ? pick(evens(12, 20)) : pick(evens(11, 19));
  return [
    {
      visual: counters(n, "rows"),
      difficulty: "medium",
      step: choice({ prompt: `There are ${n} counters. Is ${n} odd or even?`, hint: "Pair them up.", explain: `${n} is ${word(n).toLowerCase()}.` }, word(n), [other(n)]),
    },
  ];
};

/** Larger group: how many left over. Pool 11–20. */
export const largerLeftoverQuestion = (): TestQuestion[] => {
  const n = randInt(11, 20);
  return [
    {
      visual: counters(n, "rows"),
      difficulty: "medium",
      step: { kind: "number", prompt: "Pair up the counters. How many are left over?", hint: "Look for a counter with no partner.", explain: `${n % 2} left over.`, answer: n % 2 },
    },
  ];
};

/** Mixed-up counters: odd or even (the arrangement does not decide it). Pool 6–20. */
export const scatteredClassifyQuestion = (): TestQuestion[] => {
  const n = randInt(6, 20);
  return [
    {
      visual: counters(n, "scatter"),
      difficulty: "medium",
      step: choice({ prompt: `These ${n} counters are mixed up. Is ${n} odd or even?`, hint: "Pair them up.", explain: `${n} is ${word(n).toLowerCase()}.` }, word(n), [other(n)]),
    },
  ];
};

/**
 * Mixing them up keeps odd or even. Distractor: the other word (thinks mixing
 * changes it). No picture. Round 1: the prompt states the counters only
 * (pairs and what is left over), never the word "odd" or "even".
 */
export const mixedUpQuestion = (): TestQuestion[] => {
  const n = randInt(9, 18);
  const w = word(n).toLowerCase();
  // Round 2 (E2-39): two sentences, so "13 … and 1 left over" is not read as 14.
  const had = n % 2 ? `Sam put ${n} counters in pairs. 1 was left over.` : `Sam put ${n} counters in pairs. None were left over.`;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: `${had} He mixed them up. Is ${n} odd or even now?`, hint: "Mixing does not add or take away.", explain: `${n} is still ${w}.` }, word(n), [other(n)]),
    },
  ];
};

/** "Mia says n is even." She is right half the time (the answer button changes). Pool 11–20. */
export const miaClaimQuestion = (): TestQuestion[] => {
  const n = randInt(11, 20);
  const right = Math.random() < 0.5;
  const says = right ? word(n).toLowerCase() : other(n).toLowerCase();
  return [
    {
      visual: counters(n, Math.random() < 0.5 ? "rows" : "scatter"),
      difficulty: "hard",
      step: choice({ prompt: `Mia says ${n} is ${says}. Is she right?`, hint: "Pair them up.", explain: `${n} is ${word(n).toLowerCase()}.` }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
    },
  ];
};

/** Mixed-up counters: how many pairs. Pool 6–20. */
export const scatteredPairsQuestion = (): TestQuestion[] => {
  const n = randInt(6, 20);
  return [
    {
      visual: counters(n, "scatter"),
      difficulty: "hard",
      step: { kind: "number", prompt: "These counters are mixed up. How many pairs can you make?", hint: "Make pairs of 2.", explain: `${nWord(Math.floor(n / 2), "pair")}.`, answer: Math.floor(n / 2) },
    },
  ];
};

export const determiningOddAndEvenTest: Unit["test"] = {
  questions: [
    smallPairsQuestion,
    smallLeftoverQuestion,
    smallClassifyQuestion,
    largerPairsQuestion,
    largerClassifyQuestion,
    largerLeftoverQuestion,
    scatteredClassifyQuestion,
    mixedUpQuestion,
    miaClaimQuestion,
    scatteredPairsQuestion,
  ],
  passScore: 9,
};
