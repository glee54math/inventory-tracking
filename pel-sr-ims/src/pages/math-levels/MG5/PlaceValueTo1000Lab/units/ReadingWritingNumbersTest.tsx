import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { digitByDigit, digitsOf, expandedForm, numberWords, swapHundredsTens, swapTensOnes, valueFromDigits, wordFormZeroTrap } from "../logic";

// ---------- end-of-unit test: Reading and Writing Numbers Three Ways ----------
// Rebuilt 2026-12-03. 10 questions over all 5 Practice buckets. Self-contained
// (no import from ReadingWritingNumbers.tsx). No colors, no pictures that give
// the answer; hints say where to look, never the answer.

/** "Which words say 706?" with the voice reading the digits one at a time ("7, 0, 6"), so the answer is not given by ear (round 1, E1-08). */
const whichWords = (n: number) => (
  <>
    Which words say <span data-tts-say={digitByDigit(n)}>{n}</span>?
  </>
);

function distinctDigits(): number {
  const h = randInt(1, 9);
  let t = randInt(2, 9);
  while (t === h) t = randInt(2, 9);
  let o = randInt(1, 9);
  while (o === h || o === t) o = randInt(1, 9);
  return valueFromDigits(h, t, o);
}

/** numToWord, easy: which words say n (tap). */
export const numToWordQuestion = (): TestQuestion[] => {
  const n = distinctDigits();
  return [
    {
      visual: null,
      difficulty: "easy",
      step: choice({ prompt: whichWords(n), hint: "Say the hundreds first.", explain: `${n} is ${numberWords(n)}.` }, numberWords(n), [numberWords(swapTensOnes(n)), numberWords(swapHundredsTens(n))]),
    },
  ];
};

/** wordToNum, easy: words → number (typed). */
export const wordToNumQuestion = (): TestQuestion[] => {
  const n = distinctDigits();
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `Write "${numberWords(n)}" as a number.`, hint: "Write the hundreds, then the tens, then the ones.", explain: `${n} is ${numberWords(n)}.`, answer: n } }];
};

/** numToExpanded, medium: the missing part (typed). */
export const numToExpandedQuestion = (): TestQuestion[] => {
  const n = distinctDigits();
  const { h, t, o } = digitsOf(n);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `${n} = ${h * 100} + ☐ + ${o}`, hint: "What are the tens worth?", explain: `${n} = ${expandedForm(n)}.`, answer: t * 10 } }];
};

/** expandedToNum, easy: parts in order → number (typed). */
export const expandedToNumQuestion = (): TestQuestion[] => {
  const n = distinctDigits();
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `${expandedForm(n)} = ☐`, hint: "Put each part in its place.", explain: `${expandedForm(n)} = ${n}.`, answer: n } }];
};

/** expandedToNum, hard: parts out of order → number (typed). */
export const expandedMixedQuestion = (): TestQuestion[] => {
  const n = distinctDigits();
  const { h, t, o } = digitsOf(n);
  let terms = shuffle([h * 100, t * 10, o]);
  while (terms[0] === h * 100) terms = shuffle(terms);
  return [{ visual: null, difficulty: "hard", step: { kind: "number", prompt: `${terms.join(" + ")} = ☐`, hint: "Find the hundreds part first.", explain: `${terms.join(" + ")} = ${n}.`, answer: n } }];
};

/** zeroPlace, medium: words for a number with 0 tens or 0 ones (tap; the "zero" mistake is a choice). */
export const zeroPlaceholderWordQuestion = (): TestQuestion[] => {
  const h = randInt(1, 9);
  const d = randInt(2, 9);
  const noTens = Math.random() < 0.5;
  const n = noTens ? valueFromDigits(h, 0, d) : valueFromDigits(h, d, 0);
  const other = noTens ? valueFromDigits(h, d, 0) : valueFromDigits(h, 0, d);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: whichWords(n), hint: "Look at the 0.", explain: `${n} is ${numberWords(n)}.` }, numberWords(n), [wordFormZeroTrap(n)!, numberWords(other)]),
    },
  ];
};

/** zeroPlace, medium: words with no tens → number (typed). */
export const zeroWordToNumQuestion = (): TestQuestion[] => {
  const n = valueFromDigits(randInt(1, 9), 0, randInt(1, 9));
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `Write "${numberWords(n)}" as a number.`, hint: "How many tens?", explain: `${n} is ${numberWords(n)}.`, answer: n } }];
};

/** zeroPlace, medium: which parts make a number with 0 tens (tap). */
export const zeroPartsQuestion = (): TestQuestion[] => {
  const h = randInt(1, 9);
  const o = randInt(2, 9);
  const n = valueFromDigits(h, 0, o);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `Which parts make ${n}?`, hint: "How many tens?", explain: `${n} = ${h * 100} + ${o}.` }, `${h * 100} + ${o}`, [`${h * 100} + ${o * 10}`, `${h * 10} + ${o}`]),
    },
  ];
};

/** numToWord, hard: a teen number (514 → "five hundred fourteen"). */
export const teenWordQuestion = (): TestQuestion[] => {
  const h = randInt(1, 9);
  const o = randInt(3, 9);
  const n = valueFromDigits(h, 1, o);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: whichWords(n), hint: "Look at the tens and ones together.", explain: `${n} is ${numberWords(n)}.` }, numberWords(n), [numberWords(valueFromDigits(h, o, 1)), numberWords(valueFromDigits(h, o, 0))]),
    },
  ];
};

/** expandedToNum, medium: hundreds and ones only (tap). */
export const partsToNumChoiceQuestion = (): TestQuestion[] => {
  const h = randInt(1, 9);
  const o = randInt(1, 9);
  const n = valueFromDigits(h, 0, o);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `Which number is ${h * 100} + ${o}?`, hint: "How many tens?", explain: `${h * 100} + ${o} = ${n}.` }, String(n), [String(valueFromDigits(h, o, 0)), String(h * 10 + o)]),
    },
  ];
};

export const readingWritingNumbersTest: Unit["test"] = {
  questions: [
    numToWordQuestion,
    wordToNumQuestion,
    numToExpandedQuestion,
    expandedToNumQuestion,
    zeroPlaceholderWordQuestion,
    zeroWordToNumQuestion,
    zeroPartsQuestion,
    expandedMixedQuestion,
    teenWordQuestion,
    partsToNumChoiceQuestion,
  ],
  passScore: 9,
};
