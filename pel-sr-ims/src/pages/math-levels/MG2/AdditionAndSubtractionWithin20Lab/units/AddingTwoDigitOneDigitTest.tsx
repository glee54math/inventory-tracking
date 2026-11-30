import { FillTenPlayer } from "../diagrams";
import { randInt } from "../../../shared/lib/math";
import { choice, numberBlank, sentence, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Adding Ones to a Number ----------
// 10 questions from 10 generators. Self-contained (no import from
// AddingTwoDigitOneDigit.tsx, and that file never imports back from here) —
// same convention as every other *Test.tsx in this app, since the unit file
// already imports this file's `addingTwoDigitOneDigitTest` export, and an
// import the other way would be a circular import that throws at
// module-eval time (silently surfacing as "Level not found" — see MM1
// Ratio Lab's ConversionsTest.tsx bug writeup in VISUAL_COMPONENT_TODO.txt).
// The breakdown is therefore duplicated here, not imported.
// Pictures are Practice's sticks-and-ten-frame picture at its start (what the
// problem gives), never the ones already added (u7 round 1, C1-02).
// The questions ask for answers only, so either way (Fill the ten / Ones
// first) is fine (user decision 1, 2026-11-29).
// u7 C1-10: every generator draws from its OWN pool (split by the tens, by the
// number added, or by kind), so no question can come out twice in a sitting.

interface Breakdown {
  tens: number;
  ones: number;
  sumOnes: number;
  newOnes: number;
  total: number;
}

function breakdown(twoDigit: number, add: number): Breakdown {
  const tens = Math.floor(twoDigit / 10);
  const ones = twoDigit % 10;
  const sumOnes = ones + add;
  return { tens, ones, sumOnes, newOnes: sumOnes % 10, total: twoDigit + add };
}

interface Pair {
  tens: number;
  ones: number;
  add: number;
  n: number;
  b: Breakdown;
}
const pair = (tens: number, ones: number, add: number): Pair => ({ tens, ones, add, n: tens * 10 + ones, b: breakdown(tens * 10 + ones, add) });

/** No new ten (the ones make 9 or fewer), tens from `lo` to `hi`, adding `addLo` to `addHi`. */
function noNewTenPair(lo: number, hi: number, addLo: number, addHi: number): Pair {
  const tens = randInt(lo, hi);
  const add = randInt(addLo, addHi);
  return pair(tens, randInt(0, 9 - add), add);
}

/**
 * A new ten with some left over (the ones make 11 or more), tens from `lo` to
 * `hi`. `odd`: the kept number's ones are odd (3, 5, 7, 9) or even (2, 4, 6, 8),
 * so the typed, choice and sentence items (even, split by tens) never share
 * numbers with the gap and smaller-first items (odd, split by tens).
 */
function newTenPair(lo: number, hi: number, odd: boolean): Pair {
  const tens = randInt(lo, hi);
  const ones = 2 * randInt(1, 4) + (odd ? 1 : 0);
  return pair(tens, ones, randInt(11 - ones, 9));
}

/** The picture the problem gives: the sticks and the ones frame, and the number being added. */
const startPicture = (n: number, add: number) => <FillTenPlayer nums={{ big: n, add }} way="fill" to="start" run="end" quiet />;

/** No new ten, tens 2–4, adding 1–4 (Q9 adds 5 or more, Q2 has tens 5–8). */
export const noRegroupEasyQuestion = (): TestQuestion[] => {
  const { n, add, b } = noNewTenPair(2, 4, 1, 4);
  return [
    {
      visual: startPicture(n, add),
      difficulty: "easy",
      step: { kind: "number", prompt: `What is ${n} + ${add}?`, hint: "Add the ones first.", explain: `${n} + ${add} = ${b.total}.`, answer: b.total },
    },
  ];
};

/** No new ten, a second instance: tens 5–8. */
export const noRegroupSecondQuestion = (): TestQuestion[] => {
  const { n, add, b } = noNewTenPair(5, 8, 1, 9);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: { kind: "number", prompt: `What is ${n} + ${add}?`, hint: "Add the ones first.", explain: `${n} + ${add} = ${b.total}.`, answer: b.total },
    },
  ];
};

/** A new ten, typed: tens 1–2. */
export const regroupStandardQuestion = (): TestQuestion[] => {
  const { n, add, b } = newTenPair(1, 2, false);
  return [
    {
      visual: startPicture(n, add),
      difficulty: "hard",
      step: { kind: "number", prompt: `What is ${n} + ${add}?`, hint: "10 or more ones? Make a new ten.", explain: `${n} + ${add} = ${b.total}.`, answer: b.total },
    },
  ];
};

/** Lands on a ten: the ones make exactly 10, so the answer ends in 0 (the `landOnTen` bucket). Tens 2–8, so it is never a fact within 20 from Units 1–6. */
export const regroupRoundTenQuestion = (): TestQuestion[] => {
  const tens = randInt(2, 8);
  const ones = randInt(1, 9);
  const { n, add, b } = pair(tens, ones, 10 - ones);
  return [
    {
      visual: startPicture(n, add),
      difficulty: "hard",
      step: { kind: "number", prompt: `What is ${n} + ${add}?`, hint: "10 ones make a new ten.", explain: `${n} + ${add} = ${b.total}.`, answer: b.total },
    },
  ];
};

/** Choice with the named misconception as a distractor: forgetting the new ten. Tens 3–4. */
export const forgotCarryChoiceQuestion = (): TestQuestion[] => {
  const { tens, n, add, b } = newTenPair(3, 4, false);
  const forgotCarry = tens * 10 + b.newOnes; // wrote the leftover ones but never added the new ten
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        { prompt: `What is ${n} + ${add}?`, hint: "Make a new ten. Add it to the tens.", explain: `${n} + ${add} = ${b.total}. Add the new ten to the tens.` },
        String(b.total),
        [
          String(forgotCarry), // misconception: forgetting to add the new ten to the tens
          String(b.total - 1), // misconception: counting on, starting the count on n itself (one short); review C2-39
        ]
      ),
    },
  ];
};

/** A new ten, typed, with no picture. Tens 5–6. */
export const newTenTypedQuestion = (): TestQuestion[] => {
  const { n, add, b } = newTenPair(5, 6, false);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `What is ${n} + ${add}?`, hint: "10 or more ones? Make a new ten.", explain: `${n} + ${add} = ${b.total}.`, answer: b.total },
    },
  ];
};

/**
 * u7 C1-11 / E1-06: the "Why do you make a new ten?" choice (three sentences
 * to hold, and its wrong choices were true of other numbers) is replaced by a
 * typed Fill-the-ten item: "47 + 6. How many more does 47 need to make 50?"
 */
export const gapToNextTenQuestion = (): TestQuestion[] => {
  const { tens, ones, n, add } = newTenPair(1, 4, true);
  const tenUp = (tens + 1) * 10;
  return [
    {
      visual: startPicture(n, add),
      difficulty: "medium",
      step: { kind: "number", prompt: `${n} + ${add}. How many more does ${n} need to make ${tenUp}?`, hint: "Count the empty boxes.", explain: `${n} + ${10 - ones} = ${tenUp}.`, answer: 10 - ones },
    },
  ];
};

/** Two parts, two short questions with a box each (review E1-34): how many
 *  ones, then the answer (the Ones first way). The first box is built from the
 *  numbers, "8 + 5 = ☐ ones.", so 3 (the ones in 43) can't also be read as
 *  right (review C2-31). Tens 7–8. */
export const regroupSentenceProductionQuestion = (): TestQuestion[] => {
  const { ones, n, add, b } = newTenPair(7, 8, false);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: sentence(
        { prompt: `${n} + ${add}`, hint: "Add the ones first. Then make a new ten.", explain: `${ones} + ${add} = ${b.sumOnes} ones. ${n} + ${add} = ${b.total}.` },
        `${ones} + ${add} = `,
        numberBlank(b.sumOnes),
        ` ones.  What is ${n} + ${add}? `,
        numberBlank(b.total),
        ""
      ),
    },
  ];
};

/** No new ten, as a choice — the distractor adds the 1-digit number to the
 *  TENS by mistake. Tens 2–4, adding 5 or more (Q1 adds 1–4), drawn so that
 *  distractor stays under 100 (tens + add ≤ 9). */
export const noRegroupChoiceQuestion = (): TestQuestion[] => {
  const tens = randInt(2, 4);
  const add = randInt(5, 9 - tens);
  const { ones, n, b } = pair(tens, randInt(0, 9 - add), add);
  const wrongPlaceDistractor = (tens + add) * 10 + ones; // misconception: added to the tens instead of the ones
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice(
        // E1-05: "Add 5 to the ones" (not "the ones to the ones").
        { prompt: `What is ${n} + ${add}?`, hint: `Add ${add} to the ones.`, explain: `${n} + ${add} = ${b.total}.` },
        String(b.total),
        [
          String(wrongPlaceDistractor),
          String(b.total - 1), // misconception: counting on, starting the count on n itself (one short)
        ]
      ),
    },
  ];
};

/** u7 C1-04: the smaller number written first ("7 + 46"), typed. Start with the bigger number. */
export const smallFirstQuestion = (): TestQuestion[] => {
  const { n, add, b } = newTenPair(5, 8, true);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `What is ${add} + ${n}?`, hint: "Start with the bigger number.", explain: `${add} + ${n} = ${b.total}.`, answer: b.total },
    },
  ];
};

export const addingTwoDigitOneDigitTest: Unit["test"] = {
  questions: [
    noRegroupEasyQuestion,
    noRegroupSecondQuestion,
    regroupStandardQuestion,
    regroupRoundTenQuestion,
    forgotCarryChoiceQuestion,
    newTenTypedQuestion,
    gapToNextTenQuestion,
    regroupSentenceProductionQuestion,
    noRegroupChoiceQuestion,
    smallFirstQuestion,
  ],
  passScore: 9,
};
