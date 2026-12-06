import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still, yesNoSlots } from "../../../shared/anim/GeoCheck";
import { keyed } from "../../../shared/engine/noRepeat";
import { splitFrames, twoCutsFrames } from "../diagrams/scenes3";
import { skipOk } from "../diagrams/apKit";

// ---------- Unit 3 Test: Split a Rectangle to Find Area ----------
// Self-contained (never imports the unit file). Plain words (no colored
// words; the pictures keep their part colors). Up to 6 rows, 6 to 9 in a row.
// 2026-12-05 (rule page Q2): every part asked is easy to skip count (skipOk);
// Q4: the Yes / No question has a follow-up (`followUp`). The questions that
// ask a whole cut rectangle share one repeat key per size (`wholeKey`), so a
// sitting never asks the same rectangle's area twice.

const runs = (c: number, r: number) => Array.from({ length: r }, (_, k) => c * (k + 1)).join(", ");

/**
 * R rows of Cn. Round 1 (C1-12/13, M3): a cut after 5 uses 7 to 9 in a row
 * (a part 1 wide would make "R rows of 1" = the printed R).
 */
const size = (rLo: number, rHi: number, cLo = 7): [number, number] => [randInt(rLo, rHi), randInt(cLo, 9)];
/** One repeat key for "the whole area of R rows of Cn" (the shared engine redraws a repeated key). */
const wholeKey = (R: number, Cn: number) => `ap-u3-whole|${R}|${Cn}`;

/** The cut is drawn (cut after 5): the whole area. */
export const splitTotalQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 4);
  const f = splitFrames(R, Cn, 5, { drawn: "right" });
  return keyed([
    {
      visual: still(f.frames, f.at.ask, `${R} rows of ${Cn}, cut after 5`),
      difficulty: "easy",
      step: { kind: "number", prompt: "What is the area of the whole rectangle?", hint: "", explain: `${R} rows of 5 = ${R * 5}. ${R} rows of ${Cn - 5} = ${R * (Cn - 5)}. ${R * 5} + ${R * (Cn - 5)} = ${R * Cn}.`, answer: R * Cn, suffix: "square units" },
    },
  ], wholeKey(R, Cn));
};

/** The left (green) part only. */
export const leftPartQuestion = (): TestQuestion[] => {
  let [R, Cn] = size(2, 5, 6);
  let cut = randInt(3, 5);
  // Round 1 (M3): no printed side equals the answer.
  while ([cut, Cn - cut, R, Cn].includes(R * cut) || Cn - cut < 1) {
    [R, Cn] = size(2, 5, 6);
    cut = randInt(3, 5);
  }
  const f = splitFrames(R, Cn, cut, { drawn: "right" });
  return [
    {
      visual: still(f.frames, f.at.ask, `${R} rows of ${Cn}, cut after ${cut}`),
      difficulty: "easy",
      step: { kind: "number", prompt: "What is the area of the green part?", hint: "", explain: `The green part keeps all ${R} rows: ${R} rows of ${cut} = ${R * cut}.`, answer: R * cut, suffix: "square units" },
    },
  ];
};

/** The pink part's side shows "?": how many rows. */
export const rowsTallQuestion = (): TestQuestion[] => {
  let [R, Cn] = size(3, 6, 6);
  let cut = randInt(2, Cn - 2);
  // Round 1 (C1-13): no top (green, pink or whole) equals the rows asked.
  while (cut === R || Cn - cut === R || Cn === R) {
    [R, Cn] = size(3, 6, 6);
    cut = randInt(2, Cn - 2);
  }
  const f = splitFrames(R, Cn, cut, { pinkUnknown: true });
  return [
    {
      visual: still(f.frames, f.at.cut, `${R} rows of ${Cn}, cut after ${cut}. The pink side is a question mark`),
      difficulty: "medium",
      step: { kind: "number", prompt: "How many rows does the pink part have?", hint: "", explain: `Both parts keep all ${R} rows.`, answer: R },
    },
  ];
};

/** No picture: one part's area from words. */
export const wordsPartQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 6);
  const pw = Cn - 5;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `A rectangle is ${R} rows of ${Cn}. Cut it after 5. What is the area of the part on the right?`, hint: "", explain: `It keeps all ${R} rows: ${runs(pw, R)}. ${R} rows of ${pw} = ${R * pw}.`, answer: R * pw, suffix: "square units" },
    },
  ];
};

/**
 * Is the pink part right? `right` decides (Yes / No half each). Follow-up
 * (rule page Q4): the whole rectangle's area, the fact the pink part must
 * fit (all R rows). It reads the same after a Yes or a No and does not tell
 * which was right.
 */
export const checkSplitQuestion = (right: boolean): TestQuestion[] => {
  const [R, Cn] = size(3, 6);
  const pw = Cn - 5;
  const f = splitFrames(R, Cn, 5, { drawn: right ? "right" : "short", name: "Ana" });
  return keyed([
    {
      // Round 1 (C1-30): the label never says how many rows the pink part has.
      visual: still(f.frames, f.at.ask, "A rectangle cut after 5 into a green part and a pink part"),
      difficulty: "medium",
      step: {
        kind: "choice",
        prompt: `Ana cut ${R} rows of ${Cn} after 5. Is the pink part right?`,
        hint: "",
        explain: right ? `Yes. It has all ${R} rows.` : `No. The pink part needs all ${R} rows.`,
        choices: ["Yes", "No"],
        correct: right ? 0 : 1,
      },
      followUp: {
        kind: "number",
        prompt: "What is the area of Ana's whole rectangle?",
        hint: "",
        explain: `${R} rows of 5 = ${R * 5}. ${R} rows of ${pw} = ${R * pw}. ${R * 5} + ${R * pw} = ${R * Cn} square units.`,
        answer: R * Cn,
        suffix: "square units",
      },
    },
  ], wholeKey(R, Cn));
};

/** Two cuts: the 2nd cut's missing part (typed). */
export const twoCutsQuestion = (): TestQuestion[] => {
  const R = randInt(2, 5);
  const Cn = randInt(7, 9);
  // Not after 5, not its mirror (after Cn − 5), not the middle.
  const cuts = Array.from({ length: Cn - 3 }, (_, i) => i + 2).filter((c) => c !== 5 && c !== Cn - 5 && 2 * c !== Cn && R * (Cn - c) !== Cn && R * (Cn - c) !== R && skipOk(R, Cn - c));
  if (!cuts.length) return twoCutsQuestion();
  const cutB = pick(cuts);
  const f = twoCutsFrames(R, Cn, 5, cutB);
  const area = R * Cn;
  return [
    {
      visual: still(f.frames, f.at.ask, `${R} rows of ${Cn}, cut two ways`),
      difficulty: "hard",
      step: { kind: "number", prompt: `Both cuts make ${area}. In Cut 2, the green part is ${R * cutB}. What is the area of the pink part?`, hint: "", explain: `${area} − ${R * cutB} = ${area - R * cutB}. Or: ${R} rows of ${Cn - cutB} = ${R * (Cn - cutB)}.`, answer: area - R * cutB },
    },
  ];
};

/** Which sentence matches the cut (choice). */
export const matchQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(3, 6);
  const pw = Cn - 5;
  const f = splitFrames(R, Cn, 5, { drawn: "right" });
  const right = `${R * 5} + ${R * pw}`;
  // Distractors: one row of the pink part; the two tops added.
  const wrong = [`${R * 5} + ${pw}`, `5 + ${pw}`];
  return [
    {
      visual: still(f.frames, f.at.ask, `${R} rows of ${Cn}, cut after 5`),
      difficulty: "medium",
      step: choice({ prompt: "Which number sentence adds the two parts?", hint: "", explain: `${R} rows of 5 = ${R * 5}. ${R} rows of ${pw} = ${R * pw}. ${right}.` }, right, shuffle(wrong)),
    },
  ];
};

/** No picture: the whole from the two parts. */
export const wordsTotalQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 6);
  const pw = Cn - 5;
  return keyed([
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `A rectangle is ${R} rows of ${Cn}. Cut it into ${R} rows of 5 and ${R} rows of ${pw}. What is the whole area?`, hint: "", explain: `${R * 5} + ${R * pw} = ${R * Cn}.`, answer: R * Cn, suffix: "square units" },
    },
  ], wholeKey(R, Cn));
};

/** A bigger one (5–6 rows), cut after 5. */
export const bigSplitQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(5, 6);
  const f = splitFrames(R, Cn, 5, { drawn: "right" });
  return keyed([
    {
      visual: still(f.frames, f.at.ask, `${R} rows of ${Cn}, cut after 5`),
      difficulty: "hard",
      step: { kind: "number", prompt: "What is the area of the whole rectangle?", hint: "", explain: `${R * 5} + ${R * (Cn - 5)} = ${R * Cn}.`, answer: R * Cn, suffix: "square units" },
    },
  ], wholeKey(R, Cn));
};

/** A cut that is not after 5: the pink part. */
export const cutAnywhereQuestion = (): TestQuestion[] => {
  let [R, Cn] = size(2, 5, 6);
  let cut = randInt(2, Cn - 2);
  if (cut === 5) cut = 3;
  // Round 1 (M3): no printed side equals the answer.
  while ([cut, Cn - cut, R, Cn].includes(R * (Cn - cut)) || !skipOk(R, Cn - cut)) {
    [R, Cn] = size(2, 5, 6);
    cut = randInt(2, Cn - 2);
    if (cut === 5) cut = 3;
  }
  const f = splitFrames(R, Cn, cut, { drawn: "right" });
  const pA = R * (Cn - cut);
  return [
    {
      visual: still(f.frames, f.at.ask, `${R} rows of ${Cn}, cut after ${cut}`),
      difficulty: "hard",
      step: { kind: "number", prompt: "What is the area of the pink part?", hint: "", explain: `The pink part keeps all ${R} rows: ${R} rows of ${Cn - cut} = ${pA}.`, answer: pA, suffix: "square units" },
    },
  ];
};

const yn = yesNoSlots(2);

export const areaDistributivePropertyTest: Unit["test"] = {
  questions: [
    () => splitTotalQuestion(),
    () => leftPartQuestion(),
    () => checkSplitQuestion(yn(0)),
    () => wordsPartQuestion(),
    () => rowsTallQuestion(),
    () => matchQuestion(),
    () => twoCutsQuestion(),
    () => checkSplitQuestion(yn(1)),
    () => wordsTotalQuestion(),
    () => bigSplitQuestion(),
  ],
  passScore: 9,
};
