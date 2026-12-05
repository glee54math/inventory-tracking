import { randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still, yesNoSlots } from "../diagrams/ses";
import { gridFrames, unevenCols } from "../diagrams/scenes2";

// ---------- Unit 2 Test: Rows and Columns of Squares ----------
// Self-contained (never imports the unit file). Plain words (no colors).

const plus = (c: number, r: number) => Array.from({ length: r }, () => c).join(" + ");

/** How many squares in a small grid (2–3 rows). */
export const smallTotalQuestion = (): TestQuestion[] => {
  const R = randInt(2, 3);
  const Cn = randInt(2, 5);
  const g = gridFrames(R, Cn);
  return [{ visual: still(g.frames, g.at.ask, `A rectangle cut into ${R} rows`), difficulty: "easy", step: { kind: "number", prompt: "How many squares in all?", hint: "", explain: `${plus(Cn, R)} = ${R * Cn}.`, answer: R * Cn } }];
};

/** How many squares in a grid with middle squares (4–5 rows, 3–5 columns). */
export const middleTotalQuestion = (): TestQuestion[] => {
  const R = randInt(4, 5);
  const Cn = randInt(3, 5);
  const g = gridFrames(R, Cn);
  return [{ visual: still(g.frames, g.at.ask, `A rectangle cut into ${R} rows`), difficulty: "hard", step: { kind: "number", prompt: "How many squares in all?", hint: "", explain: `${plus(Cn, R)} = ${R * Cn}. The middle squares count too.`, answer: R * Cn } }];
};

/** Squares in one row. */
export const oneRowQuestion = (): TestQuestion[] => {
  const R = randInt(2, 4);
  let Cn = randInt(2, 5);
  if (Cn === R) Cn = R === 5 ? 4 : R + 1;
  const g = gridFrames(R, Cn);
  return [{ visual: still(g.frames, g.at.ask, "A rectangle cut into squares"), difficulty: "easy", step: { kind: "number", prompt: "How many squares are in one row?", hint: "", explain: `${Cn} in each row.`, answer: Cn } }];
};

/** How many rows a grid has. */
export const countRowsQuestion = (): TestQuestion[] => {
  const R = randInt(2, 5);
  let Cn = randInt(2, 5);
  if (Cn === R) Cn = R === 5 ? 4 : R + 1;
  const g = gridFrames(R, Cn);
  return [{ visual: still(g.frames, g.at.ask, "A rectangle cut into squares"), difficulty: "easy", step: { kind: "number", prompt: "How many rows does this rectangle have?", hint: "", explain: `${R} rows. A row goes across.`, answer: R } }];
};

/** No picture: rows of squares, how many in all. */
export const wordsTotalQuestion = (): TestQuestion[] => {
  const R = randInt(2, 5);
  const Cn = randInt(2, 5);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `A rectangle has ${R} rows. Each row has ${Cn} squares. How many squares in all?`, hint: "", explain: `${plus(Cn, R)} = ${R * Cn}.`, answer: R * Cn },
    },
  ];
};

/** Same-size squares or not. `same` decides the answer. */
export const sameSizeQuestion = (same: boolean): TestQuestion[] => {
  const R = randInt(2, 4);
  const Cn = randInt(3, 5);
  const g = gridFrames(R, Cn, same ? {} : { uneven: unevenCols(Cn) });
  return [
    {
      visual: still(g.frames, g.at.ask, `A rectangle cut into ${R * Cn} parts`),
      difficulty: "medium",
      step: choice({ prompt: "Are the parts all the same size?", hint: "", explain: same ? "Yes. They are same-size squares." : "No. Some parts are bigger." }, same ? "Yes" : "No", [same ? "No" : "Yes"]),
    },
  ];
};

/** No picture: the total and the row size; how many rows. */
export const reverseQuestion = (): TestQuestion[] => {
  const per = randInt(2, 5);
  // Round 1 (SHC1-12): the row size is never the answer.
  let R = randInt(2, 4);
  while (R === per) R = randInt(2, 4);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `${per * R} squares. ${per} in each row. How many rows?`, hint: "", explain: `${R} rows of ${per} make ${per * R}.`, answer: R },
    },
  ];
};

/** One more row: how many now. */
export const oneMoreRowQuestion = (): TestQuestion[] => {
  const R = randInt(2, 4);
  const Cn = randInt(2, 5);
  const g = gridFrames(R, Cn);
  return [
    {
      visual: still(g.frames, g.at.ask, `${R} rows of ${Cn} squares`),
      difficulty: "medium",
      step: { kind: "number", prompt: `Add one more row of ${Cn}. How many squares now?`, hint: "", explain: `${R * Cn} + ${Cn} = ${(R + 1) * Cn}.`, answer: (R + 1) * Cn },
    },
  ];
};

/** Pick the total: the edge-only count and one row are the traps. */
export const edgeTrapQuestion = (): TestQuestion[] => {
  const R = randInt(3, 4);
  const Cn = randInt(4, 5);
  const g = gridFrames(R, Cn);
  const edge = 2 * Cn + 2 * (R - 2);
  return [
    {
      visual: still(g.frames, g.at.ask, `A rectangle cut into ${R} rows`),
      difficulty: "hard",
      step: choice({ prompt: "How many squares in all?", hint: "", explain: `${plus(Cn, R)} = ${R * Cn}. The middle squares count too.` }, String(R * Cn), [String(edge), String(R + Cn)]),
    },
  ];
};

// Which of the two Yes / No slots is Yes is drawn again each sitting (round 1, SHC1-22).
const yn = yesNoSlots(2);

export const partitioningRectanglesTest: Unit["test"] = {
  questions: [
    () => smallTotalQuestion(),
    () => oneRowQuestion(),
    () => countRowsQuestion(),
    () => middleTotalQuestion(),
    () => sameSizeQuestion(yn(0)),
    () => wordsTotalQuestion(),
    () => sameSizeQuestion(yn(1)),
    () => reverseQuestion(),
    () => oneMoreRowQuestion(),
    () => edgeTrapQuestion(),
  ],
  passScore: 9,
};
