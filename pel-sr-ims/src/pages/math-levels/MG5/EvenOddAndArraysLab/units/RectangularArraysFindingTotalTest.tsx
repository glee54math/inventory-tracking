import { ARRAY_H, FramePlayer, TWO_W, arrayFrame, pictureB, twoArraysFrame } from "../../../shared/anim/DotFrames";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Arrays, How Many in All? (2.OA.4) ----------
// Rebuilt 2026-12-03 (round-0 build). 10 generators. Self-contained: no
// import from RectangularArraysFindingTotal.tsx (and none back). Plain grey
// arrays: no rows lit, no running totals, no colored words. Every answer is a
// NUMBER (totals); Unit 4's Test asks for equations.

const array = (rows: number, cols: number) => <FramePlayer frames={arrayFrame(rows, cols)} run="end" height={ARRAY_H} label={`an array of squares`} noSay />;
const twoArrays = (r1: number, c1: number, r2: number, c2: number) => <FramePlayer frames={twoArraysFrame(r1, c1, r2, c2)} run="end" width={TWO_W} height={ARRAY_H} label="two arrays, picture A and picture B" noSay />;
const distinctPair = (): [number, number] => {
  const r = randInt(2, 5);
  let c = randInt(2, 5);
  while (c === r) c = randInt(2, 5);
  return [r, c];
};

/** Small array total. Named mistake in Practice: adding rows + columns. [2, 4] in place of [2, 2] (round 1, C1-12). */
export const smallArrayTotalQuestion = (): TestQuestion[] => {
  const [r, c] = pick([
    [2, 4],
    [2, 3],
    [3, 2],
    [3, 3],
  ]);
  return [{ visual: array(r, c), difficulty: "easy", step: { kind: "number", prompt: "How many squares in all?", hint: "Add the rows.", explain: `${r * c} in all.`, answer: r * c } }];
};

/** Larger array total, up to 5 × 5 (a skipped or doubled row is the likely mistake). */
export const largerArrayTotalQuestion = (): TestQuestion[] => {
  const [r, c] = pick([
    [4, 5],
    [5, 4],
    [5, 5],
  ]);
  return [{ visual: array(r, c), difficulty: "medium", step: { kind: "number", prompt: "How many squares in all?", hint: "Add the rows.", explain: `${r * c} in all.`, answer: r * c } }];
};

/** How many rows (rows vs columns: the likely mistake is the number in one row). */
export const rowsCountQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "easy", step: { kind: "number", prompt: "How many rows?", hint: "A row goes across.", explain: `${r} rows.`, answer: r } }];
};

/** How many in each column (the likely mistake is the number in a row). */
export const eachColumnQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "medium", step: { kind: "number", prompt: "How many squares in each column?", hint: "A column goes up and down.", explain: `${r} in each column.`, answer: r } }];
};

/** Add 2 rows (running total). */
export const twoRowsQuestion = (): TestQuestion[] => {
  const r = randInt(3, 5);
  const c = randInt(3, 5);
  return [{ visual: array(r, c), difficulty: "medium", step: { kind: "number", prompt: "How many squares in the top 2 rows?", hint: "Add one row and one more row.", explain: `${2 * c}.`, answer: 2 * c } }];
};

/** Picture B is picture A turned: how many in all in B (same total). "Picture A / B" (round 1, E1-02). */
export const turnedTotalQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: twoArrays(r, c, c, r), difficulty: "hard", step: { kind: "number", prompt: "Turn picture A. You get picture B. How many squares are in picture B?", hint: "Add the rows of picture B.", explain: `${r * c}. The same as picture A.`, answer: r * c } }];
};

/**
 * Which picture has more rows (changes with the numbers). Round 1: no longer
 * in this unit's 10 (sameTotal now gives 2 questions, and its "Do they look
 * the same?" asks the same idea); kept for reuse.
 */
export const moreRowsQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  const ans = c > r ? "Picture B" : "Picture A";
  return [{ visual: twoArrays(r, c, c, r), difficulty: "medium", step: choice({ prompt: "Turn picture A. You get picture B. Which picture has more rows?", hint: "Count the rows in each.", explain: `${ans} has more rows.` }, ans, [ans === "Picture A" ? "Picture B" : "Picture A"]) }];
};

/** Total from words (no picture): rows and how many in each row. Distractor named in Practice: r + c. */
export const wordsTotalQuestion = (): TestQuestion[] => {
  const r = randInt(2, 5);
  const c = randInt(2, 5);
  return [{ visual: null, difficulty: "hard", step: { kind: "number", prompt: `An array has ${r} rows. Each row has ${c}. How many in all?`, hint: "Add a row for each row.", explain: `${r * c} in all.`, answer: r * c } }];
};

/** Add the columns: total. */
export const columnsTotalQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  return [{ visual: array(r, c), difficulty: "medium", step: { kind: "number", prompt: "Add the columns. How many squares in all?", hint: "Add one column at a time.", explain: `${r * c} in all.`, answer: r * c } }];
};

/**
 * Two Yes/No questions on one pair of pictures (the builder's "flattened
 * length must be 10" exception), as in Check 3 and Practice "Turn it".
 * Round 2 (C2-03 / E2-40): the two grey arrays are on screen (no colors, no
 * totals), and picture B varies (`pictureB`): A turned (same total: Yes; look
 * the same: No), a different array (No; No) or the same array (Yes; Yes), so
 * neither answer is the same every time. Wrong answers: "No" on a turn
 * (thinks turning changes the total); "Yes" on a turn (thinks the same total
 * means the same picture).
 */
export const sameTotalQuestion = (): TestQuestion[] => {
  const [r, c] = distinctPair();
  // Round 3 (C3-02): turned / different / same about a third each on the Test.
  const b = pictureB(r, c, [1 / 3, 2 / 3]);
  const byRow = b.kind === "different" && b.sameRows;
  const tA = r * c;
  const tB = b.rows * b.cols;
  const sameTotal = tA === tB;
  const sameLook = b.kind === "same";
  const given = `Picture A is ${r} rows of ${c}. Picture B is ${b.rows} rows of ${b.cols}.`;
  const yn = (right: boolean): [string, string[]] => (right ? ["Yes", ["No"]] : ["No", ["Yes"]]);
  return [
    {
      visual: twoArrays(r, c, b.rows, b.cols),
      difficulty: "hard",
      step: choice({ prompt: `${given} Do they have the same total?`, hint: "Find each total.", explain: sameTotal ? `Yes. Both have ${tA}.` : `No. Picture A has ${tA}. Picture B has ${tB}.` }, ...yn(sameTotal)),
    },
    {
      visual: twoArrays(r, c, b.rows, b.cols),
      difficulty: "medium",
      step: choice(
        {
          prompt: `${given} Are they the same picture?`,
          hint: byRow ? "Count one row of each." : "Count the rows of each.",
          explain: sameLook ? `Yes. Both are ${r} rows of ${c}.` : byRow ? `No. Picture A has ${c} in each row. Picture B has ${b.cols}.` : `No. Picture A has ${r} rows. Picture B has ${b.rows} rows.`,
        },
        ...yn(sameLook)
      ),
    },
  ];
};

export const rectangularArraysFindingTotalTest: Unit["test"] = {
  questions: [
    smallArrayTotalQuestion,
    largerArrayTotalQuestion,
    rowsCountQuestion,
    eachColumnQuestion,
    twoRowsQuestion,
    turnedTotalQuestion,
    wordsTotalQuestion,
    columnsTotalQuestion,
    // 2 questions: same total? look the same?
    sameTotalQuestion,
  ],
  passScore: 9,
};
