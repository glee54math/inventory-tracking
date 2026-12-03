import { randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { Blocks3 } from "../diagrams/Blocks3";
import { hundredsW, isAre, onesW, placeFrame, regroupBreakdown, tensW, valueFromDigits } from "../logic";

// ---------- end-of-unit test: Hundreds, Tens, and Ones ----------
// Rebuilt 2026-12-03. 10 questions over all 6 Practice buckets (plain,
// zeroTens, zeroOnes, multipleOf100, digitWorth, regroup). Self-contained:
// no import from HundredsTensOnes.tsx. Tests have no color words and grey
// blocks (Blocks3 `plain`); hints only say where to look, never the answer.

const nz = () => randInt(1, 9);
const blocks = (h: number, t: number, o: number) => <Blocks3 h={h} t={t} o={o} plain />;

/** plain, easy: blocks → number (typed). */
export const blocksNumberQuestion = (): TestQuestion[] => {
  const h = nz();
  const t = nz();
  const o = nz();
  const n = valueFromDigits(h, t, o);
  return [
    {
      visual: blocks(h, t, o),
      difficulty: "easy",
      step: { kind: "number", prompt: "What number do the blocks show?", hint: "Count the big squares, then the sticks, then the cubes.", explain: `${hundredsW(h)}, ${tensW(t)} and ${onesW(o)} is ${n}.`, answer: n },
    },
  ];
};

/** zeroTens, medium: blocks with no sticks → number (typed). */
export const blocksZeroTensQuestion = (): TestQuestion[] => {
  const h = nz();
  const o = nz();
  const n = valueFromDigits(h, 0, o);
  return [
    {
      visual: blocks(h, 0, o),
      difficulty: "medium",
      step: { kind: "number", prompt: "What number do the blocks show?", hint: "Are there any sticks?", explain: `${hundredsW(h)}, 0 tens and ${onesW(o)} is ${n}.`, answer: n },
    },
  ];
};

/** plain, easy: the tens in a number, with the 2.NBT.1 frame (typed; round 1 C1-01). */
export const tensInQuestion = (): TestQuestion[] => {
  let h: number, t: number, o: number;
  do {
    h = nz();
    t = nz();
    o = nz();
  } while (t === h || t === o);
  const n = valueFromDigits(h, t, o);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: { kind: "number", prompt: placeFrame(n, "t"), hint: "Find the tens place.", explain: `${n} is ${hundredsW(h)}, ${tensW(t)} and ${onesW(o)}.`, answer: t },
    },
  ];
};

/** digitWorth, medium: what a tens digit is worth (tap). */
export const tensWorthQuestion = (): TestQuestion[] => {
  let h: number, t: number, o: number;
  do {
    h = nz();
    t = nz();
    o = nz();
  } while (h === t || t === o || h === o);
  const n = valueFromDigits(h, t, o);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `In ${n}, what is the ${t} worth?`, hint: `Find the place of the ${t}.`, explain: `The ${t} is in the tens place. ${tensW(t)} ${isAre(t)} ${t * 10}.` }, String(t * 10), [String(t), String(t * 100)]),
    },
  ];
};

/** digitWorth, medium: what a hundreds digit is worth (tap). */
export const hundredsWorthQuestion = (): TestQuestion[] => {
  let h: number, t: number, o: number;
  do {
    h = nz();
    t = nz();
    o = nz();
  } while (h === t || t === o || h === o);
  const n = valueFromDigits(h, t, o);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `In ${n}, what is the ${h} worth?`, hint: `Find the place of the ${h}.`, explain: `The ${h} is in the hundreds place. ${hundredsW(h)} ${isAre(h)} ${h * 100}.` }, String(h * 100), [String(h), String(h * 10)]),
    },
  ];
};

/** zeroOnes, medium: the ones in a number that ends in 0, with the 2.NBT.1 frame (typed 0; round 1 C1-01). */
export const onesZeroQuestion = (): TestQuestion[] => {
  const h = nz();
  const t = nz();
  const n = valueFromDigits(h, t, 0);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: placeFrame(n, "o"), hint: "Find the ones place.", explain: `${n} is ${hundredsW(h)}, ${tensW(t)} and 0 ones.`, answer: 0 },
    },
  ];
};

/** multipleOf100, easy: hundreds only → number (typed). */
export const blocksHundredsOnlyQuestion = (): TestQuestion[] => {
  const h = randInt(2, 9);
  return [
    {
      visual: blocks(h, 0, 0),
      difficulty: "easy",
      step: { kind: "number", prompt: "What number do the blocks show?", hint: "Count the big squares. Are there sticks or cubes?", explain: `${hundredsW(h)}, 0 tens and 0 ones is ${h * 100}.`, answer: h * 100 },
    },
  ];
};

/** regroup, hard: "What number is 17 tens?" (tap). */
export const tensToNumberQuestion = (): TestQuestion[] => {
  const T = randInt(11, 29);
  const { hundreds: H, leftoverTens: L, value } = regroupBreakdown(T);
  const misplaced = H * 100 + L; // the leftover tens written as ones
  // Round 1 (C1-13): at 20 tens the "misplaced" choice is the answer, so use 20 hundreds (2000) instead.
  const distractors = [String(T), L === 0 ? String(T * 100) : String(misplaced)];
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: `What number is ${T} tens?`, hint: "10 tens make 1 hundred.", explain: `${T} tens = ${hundredsW(H)} and ${tensW(L)} = ${value}.` }, String(value), distractors),
    },
  ];
};

/** regroup, medium: "How many tens make 100?" (typed 10). */
export const tensMake100Question = (): TestQuestion[] => [
  {
    visual: null,
    difficulty: "medium",
    step: { kind: "number", prompt: "How many tens make 100?", hint: "Count by 10s to 100.", explain: "10 tens make 100.", answer: 10 },
  },
];

/** zeroTens, hard: parts in words → number with a 0 (typed). */
export const partsZeroTensQuestion = (): TestQuestion[] => {
  const h = nz();
  const o = nz();
  const n = valueFromDigits(h, 0, o);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `${hundredsW(h)}, 0 tens and ${onesW(o)}. What number is it?`, hint: "Write the hundreds, then the tens, then the ones.", explain: `${hundredsW(h)}, 0 tens and ${onesW(o)} is ${n}.`, answer: n },
    },
  ];
};

export const hundredsTensOnesTest: Unit["test"] = {
  questions: [
    blocksNumberQuestion,
    tensInQuestion,
    blocksZeroTensQuestion,
    onesZeroQuestion,
    blocksHundredsOnlyQuestion,
    tensWorthQuestion,
    hundredsWorthQuestion,
    tensMake100Question,
    tensToNumberQuestion,
    partsZeroTensQuestion,
  ],
  passScore: 9,
};
