import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { compareNumbers, expandedForm, numberWords, valueFromDigits } from "../logic";

// ---------- end-of-unit test: Comparing Three-Digit Numbers ----------
// Rebuilt 2026-12-03. 10 questions over all 6 Practice buckets (diffHundreds,
// diffTens, diffOnes, equal, formCompare, claim). Self-contained (no import
// from ComparingNumbers.tsx). No colors, no pictures; hints say where to look.

const SIGNS = [">", "=", "<"] as const;
const SIGN_WORD = { ">": "is greater than", "<": "is less than", "=": "is equal to" } as const;

/** Hundreds differ; fewer hundreds gets the bigger tens and ones (the "big digits" trap). */
function pairDiffHundreds(): [number, number] {
  const hi = randInt(2, 9);
  const lo = randInt(1, hi - 1);
  const small = valueFromDigits(lo, randInt(6, 9), randInt(5, 9));
  const big = valueFromDigits(hi, randInt(0, 4), randInt(0, 4));
  return Math.random() < 0.5 ? [big, small] : [small, big];
}
function pairDiffTens(): [number, number] {
  const h = randInt(1, 9);
  const t1 = randInt(0, 8);
  const small = valueFromDigits(h, t1, randInt(5, 9));
  const big = valueFromDigits(h, randInt(t1 + 1, 9), randInt(0, 4));
  return Math.random() < 0.5 ? [big, small] : [small, big];
}
function pairDiffOnes(): [number, number] {
  const h = randInt(1, 9);
  const t = randInt(0, 9);
  const o1 = randInt(0, 8);
  const p: [number, number] = [valueFromDigits(h, t, o1), valueFromDigits(h, t, randInt(o1 + 1, 9))];
  return Math.random() < 0.5 ? p : [p[1], p[0]];
}

/** Sign word → sign, for the button faces. */
const SIGN_OF = Object.fromEntries(SIGNS.map((s) => [SIGN_WORD[s], s])) as Record<string, string>;

/**
 * The buttons show > = < but are read "is greater than / is equal to / is less
 * than" (round 2, E2-36: one name for =, as in Practice; the shared voice reads
 * a bare "=" as "equals"). The choice text is the words; `display` is the sign.
 */
function signQuestion(a: number, b: number, difficulty: TestQuestion["difficulty"], bText = String(b)): TestQuestion {
  const { symbol } = compareNumbers(a, b);
  const step = choice(
    { prompt: `${a} ☐ ${bText}`, hint: "Look at the hundreds first.", explain: `${a} ${SIGN_WORD[symbol]} ${b}.` },
    SIGN_WORD[symbol],
    SIGNS.filter((s) => s !== symbol).map((s) => SIGN_WORD[s])
  );
  return {
    visual: null,
    difficulty,
    step: { ...step, display: step.choices.map((w) => <span style={{ fontSize: 30, fontWeight: 900 }}>{SIGN_OF[w]}</span>) },
  };
}

/** diffHundreds, medium: sign (tap). */
export const diffHundredsSymbolQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffHundreds();
  return [signQuestion(a, b, "medium")];
};

/** diffTens, medium: sign (tap). */
export const diffTensQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffTens();
  return [signQuestion(a, b, "medium")];
};

/** diffOnes, easy: sign (tap). */
export const diffOnesSymbolQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffOnes();
  return [signQuestion(a, b, "easy")];
};

/** equal, medium: a number and its parts (tap =). */
export const equalTrueFalseQuestion = (): TestQuestion[] => {
  const a = valueFromDigits(randInt(1, 9), randInt(1, 9), randInt(1, 9));
  return [signQuestion(a, a, "medium", expandedForm(a))];
};

/** formCompare, hard: a number and another number in words (tap). */
export const formCompareWordQuestion = (): TestQuestion[] => {
  const [a, b] = pick([pairDiffHundreds, pairDiffTens])();
  return [signQuestion(a, b, "hard", `"${numberWords(b)}"`)];
};

/** diffHundreds, medium: which is greater (tap one of the two). */
export const whichGreaterQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffHundreds();
  const big = Math.max(a, b);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `Which number is greater: ${a} or ${b}?`, hint: "Look at the hundreds first.", explain: `${big} has more hundreds.` }, String(big), [String(Math.min(a, b))]),
    },
  ];
};

/** diffTens, medium: which is less (typed). */
export const whichLessTypedQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffTens();
  const small = Math.min(a, b);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `Which number is less: ${a} or ${b}? Type it.`, hint: "The hundreds are the same. Look at the tens.", explain: `${small} has fewer tens.`, answer: small } }];
};

/** diffHundreds, hard: type the greater number. */
export const whichGreaterTypedQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffHundreds();
  const big = Math.max(a, b);
  return [{ visual: null, difficulty: "hard", step: { kind: "number", prompt: `Which number is greater: ${a} or ${b}? Type it.`, hint: "Look at the hundreds first.", explain: `${big} has more hundreds.`, answer: big } }];
};

/** claim, hard: is someone right? (Yes/No, half each). */
export const claimQuestion = (): TestQuestion[] => {
  const [x, y] = pairDiffHundreds();
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  const right = Math.random() < 0.5;
  const name = pick(["Sam", "Mia", "Ben", "Ana"]);
  const [first, second] = right ? [big, small] : [small, big];
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: `${name} says ${first} is greater than ${second}. Is ${name} right?`, hint: "Look at the hundreds first.", explain: `${big} is greater than ${small}.` }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
    },
  ];
};

/** Reading the sign, easy: "a > b. a is ___ b." */
export const readSignQuestion = (): TestQuestion[] => {
  const [a, b] = pairDiffTens();
  const { symbol } = compareNumbers(a, b);
  const correct = symbol === ">" ? "greater than" : "less than";
  return [
    {
      visual: null,
      difficulty: "easy",
      // Round 1 (E1-09): the sign is silent ("this sign"), or the voice would read the answer.
      step: choice({
        prompt: (
          <>
            {a} <span data-tts-say="this sign">{symbol}</span> {b}. Read it: {a} is ___ {b}.
          </>
        ),
        hint: "The open side faces the greater number.",
        explain: `${a} ${SIGN_WORD[symbol]} ${b}.`,
      }, correct, [correct === "greater than" ? "less than" : "greater than"]),
    },
  ];
};

export const comparingNumbersTest: Unit["test"] = {
  questions: [
    diffHundredsSymbolQuestion,
    diffTensQuestion,
    diffOnesSymbolQuestion,
    equalTrueFalseQuestion,
    formCompareWordQuestion,
    whichGreaterQuestion,
    whichLessTypedQuestion,
    whichGreaterTypedQuestion,
    claimQuestion,
    readSignQuestion,
  ],
  passScore: 9,
};
