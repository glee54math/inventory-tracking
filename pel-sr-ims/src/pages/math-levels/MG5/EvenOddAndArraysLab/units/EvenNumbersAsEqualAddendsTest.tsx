import { FramePlayer, countersFrame, twoRowsFrame } from "../../../shared/anim/DotFrames";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, numberBlank, sentence, type SentenceStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Equal Addends (2.OA.3) ----------
// Rebuilt 2026-12-03 (round-0 build). 10 generators. Self-contained: no
// import from EvenNumbersAsEqualAddends.tsx (and none back). Plain words, grey
// counters (no colors), and no picture shows the two equal parts.

const evens = (a: number, b: number) => Array.from({ length: (b - a) / 2 + 1 }, (_, k) => a + 2 * k);

/** n = ☐ + ☐ with equal addends. Named mistake: two parts that add to n but are not the same. */
function equalStep(n: number, prompt: string): SentenceStep {
  const h = n / 2;
  return {
    ...sentence({ prompt, hint: "Split each pair.", explain: `${n} = ${h} + ${h}.` }, `${n} = `, numberBlank(h), " + ", numberBlank(h), ""),
    diagnose: (v: string[]) => {
      const [a, b] = v.map(Number);
      return a + b === n && a !== b ? `That makes ${n}. But the parts are not the same.` : null;
    },
  };
}

/** Small even number as equal addends. Pool 4, 6, 8. */
export const smallEqualAddendsQuestion = (): TestQuestion[] => {
  const n = pick([4, 6, 8]);
  return [{ visual: null, difficulty: "easy", step: equalStep(n, `Write ${n} as equal addends.`) }];
};

/** Larger even number as equal addends. Pool 12, 16, 20. */
export const largerEqualAddendsQuestion = (): TestQuestion[] => {
  const n = pick([12, 16, 20]);
  return [{ visual: null, difficulty: "medium", step: equalStep(n, `Write ${n} as equal addends.`) }];
};

/** Counters to work from (not paired). Pool 10, 14, 18. */
export const pictureEqualAddendsQuestion = (): TestQuestion[] => {
  const n = pick([10, 14, 18]);
  return [
    {
      visual: <FramePlayer frames={countersFrame(n, randInt(1, 100000), "scatter", "g")} run="end" label={`${n} counters`} noSay />,
      difficulty: "medium",
      step: equalStep(n, `Here are ${n} counters. Write ${n} as equal addends.`),
    },
  ];
};

/** "Lee wrote n = a + b." Equal addends? Right 1 time in 3. Distractor: "Yes" when the parts only add up (any two addends count). Pool 6–12. */
function leeChoice(pool: number[]): TestQuestion[] {
  const n = pick(pool);
  const h = n / 2;
  const right = Math.random() < 1 / 3;
  const m = right ? 0 : pick(h >= 3 ? [1, 2] : [1]);
  const [a, b] = Math.random() < 0.5 ? [h - m, h + m] : [h + m, h - m];
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `Lee wrote ${n} = ${a} + ${b}. Are ${a} and ${b} equal addends?`, hint: "Are the parts the same?", explain: right ? "Yes. The parts are the same." : "No. The parts are not the same." }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
    },
  ];
}
export const leeChoiceSmallQuestion = (): TestQuestion[] => leeChoice([6, 8, 10, 12]);
/** Same skill, second pool (14–20), with the two rows to look at (grey). */
export const leeChoiceLargerQuestion = (): TestQuestion[] => {
  const n = pick([14, 16, 18, 20]);
  const h = n / 2;
  const right = Math.random() < 1 / 3;
  const m = right ? 0 : pick([1, 2]);
  const a = h - m;
  const b = h + m;
  return [
    {
      visual: <FramePlayer frames={twoRowsFrame(a, b, { grey: true })} run="end" label={`${a} counters on top, ${b} below`} noSay />,
      difficulty: "medium",
      step: choice({ prompt: `Lee wrote ${n} = ${a} + ${b}. Are ${a} and ${b} equal addends?`, hint: "Are the rows the same?", explain: right ? "Yes. The parts are the same." : "No. The parts are not the same." }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
    },
  ];
};

/** Fix it: n = a + b is not equal addends; write the equal ones. Pool 10, 12, 16. */
export const fixItQuestion = (): TestQuestion[] => {
  const n = pick([10, 12, 16]);
  const h = n / 2;
  return [{ visual: null, difficulty: "hard", step: equalStep(n, `Lee wrote ${n} = ${h - 1} + ${h + 1}. ${h - 1} and ${h + 1} are not the same. Fix it.`) }];
};

/** Can n split into equal addends? Odd half the time (the trap: forcing an odd number into two same parts). Pool 5–11. */
function canSplit(lo: number, hi: number): TestQuestion[] {
  const n = randInt(lo, hi);
  const odd = n % 2 === 1;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: `Can ${n} split into equal addends?`, hint: "Pair them up. Is one left over?", explain: odd ? `No. ${n} is odd.` : `Yes. ${n} = ${n / 2} + ${n / 2}.` }, odd ? "No" : "Yes", [odd ? "Yes" : "No"]),
    },
  ];
}
export const canSplitSmallQuestion = (): TestQuestion[] => canSplit(5, 11);
export const canSplitLargerQuestion = (): TestQuestion[] => canSplit(13, 19);

/** Which number splits into equal addends? One even, two odd. Distractors: odd numbers (thinks any number splits into two same parts). */
export const whichNumberQuestion = (): TestQuestion[] => {
  const e = pick(evens(8, 18));
  const odds = shuffle([e - 3, e - 1, e + 1, e + 3]).slice(0, 2);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: "Which number splits into equal addends?", hint: "Which one is even?", explain: `${e} = ${e / 2} + ${e / 2}.` }, String(e), odds.map(String)),
    },
  ];
};

/** An odd number of counters to pair (grey, not paired): how many pairs. Pool 7, 9, 13, 15. */
export const oddPairsQuestion = (): TestQuestion[] => {
  const n = pick([7, 9, 13, 15]);
  return [
    {
      visual: <FramePlayer frames={countersFrame(n, randInt(1, 100000), "scatter", "g")} run="end" label={`${n} counters`} noSay />,
      difficulty: "hard",
      step: { kind: "number", prompt: `Here are ${n} counters. Pair them up. How many pairs can you make?`, hint: "Make pairs of 2.", explain: `${Math.floor(n / 2)} pairs. 1 is left over.`, answer: Math.floor(n / 2) },
    },
  ];
};

export const evenNumbersAsEqualAddendsTest: Unit["test"] = {
  questions: [
    smallEqualAddendsQuestion,
    largerEqualAddendsQuestion,
    pictureEqualAddendsQuestion,
    leeChoiceSmallQuestion,
    leeChoiceLargerQuestion,
    fixItQuestion,
    canSplitSmallQuestion,
    canSplitLargerQuestion,
    whichNumberQuestion,
    oddPairsQuestion,
  ],
  passScore: 9,
};
