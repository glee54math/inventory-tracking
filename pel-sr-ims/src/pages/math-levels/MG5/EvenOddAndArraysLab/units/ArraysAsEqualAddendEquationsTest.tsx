import type { ReactNode } from "react";
import { ARRAY_H, FramePlayer, MiniArray, arrayFrame } from "../../../shared/anim/DotFrames";
import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, numberBlank, pictureChoice, sentence, type SentenceStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Arrays and Equations (2.OA.4) ----------
// Rebuilt 2026-12-03 (round-0 build). 10 generators. Self-contained: no
// import from ArraysAsEqualAddendEquations.tsx (and none back). Plain grey
// arrays: no rows lit, no colored words, no number sentence drawn on the
// picture. Unit 3's Test asks for totals; this Test asks for EQUATIONS.

const array = (rows: number, cols: number) => <FramePlayer frames={arrayFrame(rows, cols)} run="end" height={ARRAY_H} label="an array of squares" noSay />;
const plus = (each: number, n: number) => Array(n).fill(each).join(" + ");
const distinctPair = (): [number, number] => {
  const r = randInt(2, 5);
  let c = randInt(2, 5);
  while (c === r) c = randInt(2, 5);
  return [r, c];
};

/** "☐ + ☐ + … = ☐". Named mistake: the number of rows (or columns) used as the addend. */
function eqStep(each: number, n: number, prompt: string, hint: string): SentenceStep {
  const total = each * n;
  const after = (k: number) => (k < n - 1 ? " + " : " = ");
  const s = sentence({ prompt, hint, explain: `${plus(each, n)} = ${total}.` }, "", numberBlank(each), after(0), numberBlank(each), after(1));
  s.more = [...Array.from({ length: n - 2 }, (_, j) => ({ blank: numberBlank(each), after: after(j + 2) })), { blank: numberBlank(total), after: "" }];
  s.diagnose = (v: string[]) => (v.slice(0, n).every((x) => Number(x) === n) && n !== each ? "Each addend is how many are in one row or column." : null);
  return s;
}

/** Add the rows: write the equation. */
export const rowsEquationQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "medium", step: eqStep(c, r, "Add the rows. Write the equation.", "One addend for each row.") }];
};

/** Add the columns: write the equation. */
export const columnsEquationQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "hard", step: eqStep(r, c, "Add the columns. Write the equation.", "One addend for each column.") }];
};

/** Add the rows: what number do you add? (the likely mistake is the number of rows) */
export const rowAddendQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "easy", step: { kind: "number", prompt: "Add the rows. What number do you add each time?", hint: "Count one row.", explain: `${c}. Each row has ${c}.`, answer: c } }];
};

/** From the equation: how many rows. */
export const reverseRowsQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `Each row has ${c}. The rows make ${plus(c, r)}. How many rows?`, hint: `Count the ${c}s.`, explain: `${r} rows.`, answer: r } }];
};

/** From the equation: which array (distractors: the flipped array, one row too many or too few). */
export const reverseArrayQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  const third: [number, number] = r < 5 ? [r + 1, c] : [r - 1, c];
  const opts = shuffle([
    { key: "right", r, c },
    { key: "flip", r: c, c: r },
    { key: "other", r: third[0], c: third[1] },
  ]);
  const shown: [string, ReactNode][] = opts.map((o, k) => {
    const letter = String.fromCharCode(65 + k);
    // Spoken / aria label = the letter only (round 1, E1-34); "r rows of c" only in the explain.
    return [
      letter,
      <span key={k} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <MiniArray rows={o.r} cols={o.c} label={`Picture ${letter}`} />
        <b>{letter}</b>
      </span>,
    ];
  });
  return [
    {
      visual: null,
      difficulty: "hard",
      step: pictureChoice({ prompt: `Each row has ${c}. The rows make ${plus(c, r)}. Which array is it?`, hint: "Each addend is one row.", explain: `${r} rows of ${c}.` }, shown, opts.findIndex((o) => o.key === "right")),
    },
  ];
};

/** "Lee adds the rows. He writes …" Right half the time; wrong = the flip. */
export const leeRightQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  const right = Math.random() < 0.5;
  const shown = right ? plus(c, r) : plus(r, r);
  return [
    {
      visual: array(r, c),
      difficulty: "hard",
      step: choice({ prompt: `Lee adds the rows. He writes ${shown}. Is he right?`, hint: "Count one row. Count the rows.", explain: right ? "Yes." : `No. The rows make ${plus(c, r)}.` }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
    },
  ];
};

/** From words (no picture): write the equation for the rows. */
export const wordsEquationQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: null, difficulty: "hard", step: eqStep(c, r, `An array has ${r} rows. Each row has ${c}. Add the rows. Write the equation.`, "One addend for each row.") }];
};

/** Total from an equation (no picture). */
export const totalFromEquationQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `The rows of an array make ${plus(c, r)}. How many in all?`, hint: `Skip count by ${c}s.`, explain: `${plus(c, r)} = ${r * c}.`, answer: r * c } }];
};

/** Add the columns: how many addends (the likely mistake is the number in a column). */
export const columnsCountQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "medium", step: { kind: "number", prompt: "Add the columns. How many addends do you write?", hint: "One addend for each column.", explain: `${c}. There are ${c} columns.`, answer: c } }];
};

/** Which equation adds the rows (distractors: the columns' equation and the flip). */
export const whichRowsEquationQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  const rowEq = plus(c, r);
  const colEq = plus(r, c);
  const flip = plus(r, r) === colEq ? plus(c, c) : plus(r, r);
  return [{ visual: array(r, c), difficulty: "hard", step: choice({ prompt: "Which equation adds the rows?", hint: "Each addend is one row.", explain: `${rowEq}.` }, rowEq, [colEq, flip]) }];
};

export const arraysAsEqualAddendEquationsTest: Unit["test"] = {
  questions: [
    rowsEquationQuestion,
    columnsEquationQuestion,
    rowAddendQuestion,
    reverseRowsQuestion,
    reverseArrayQuestion,
    leeRightQuestion,
    wordsEquationQuestion,
    totalFromEquationQuestion,
    columnsCountQuestion,
    whichRowsEquationQuestion,
  ],
  passScore: 9,
};
