import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still, yesNoSlots } from "../../../shared/anim/GeoCheck";
import { missingSideFrames, sidesFrames, tiledFrames } from "../diagrams/scenes2";
import { skipOk } from "../diagrams/apKit";

// ---------- Unit 2 Test: Area = Rows × Squares in a Row ----------
// Self-contained (never imports the unit file). Plain words (no colors).
// Skip count first, then × (Mr. Lee 2026-12-05, rule page Q2): every size can
// be skip counted easily (apKit `skipOk`: rows of 6–9 only up to 3 rows); a
// missing side is found by skip counting (no ÷). Explanations skip count first.

const runs = (c: number, r: number) => Array.from({ length: r }, (_, k) => c * (k + 1)).join(", ");

/** R rows of Cn with Cn > R: the top (long, across) is never shorter than the side (wide) (round 1, E1-03). Easy to skip count (Q2). */
const size = (rLo: number, rHi: number, cLo: number, cHi: number, ok: (R: number, Cn: number) => boolean = () => true): [number, number] => {
  for (;;) {
    const R = randInt(rLo, rHi);
    const Cn = randInt(Math.max(cLo, R + 1), Math.max(cHi, R + 1));
    if (skipOk(R, Cn) && ok(R, Cn)) return [R, Cn];
  }
};
/**
 * A missing side's sizes: the side R (the answer) is drawn first, evenly over
 * rLo–rHi, then a top that is easy to skip count (skipOk; rows of 10 let 4–5
 * rows in), so no side is the answer much more often than the others.
 */
const missingSize = (rLo: number, rHi: number, cLo: number, cHi: number): [number, number] => {
  const R = randInt(rLo, rHi);
  const tops = Array.from({ length: cHi - cLo + 1 }, (_, i) => cLo + i).filter((c) => c > R && skipOk(R, c));
  if (R >= 4) tops.push(10);
  return [R, tops[randInt(0, tops.length - 1)]];
};
const skip = (c: number, r: number) => `Skip count by ${c}s: ${runs(c, r)}.`;

/** Sides marked, nothing inside: the area. */
export const sidesAreaQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 4, 3, 7);
  const f = sidesFrames(R, Cn);
  return [{ visual: still(f.frames, f.at.ask, `A rectangle ${Cn} units long and ${R} units wide`), difficulty: "easy", step: { kind: "number", prompt: "What is the area of this rectangle?", hint: "", explain: `${R} rows of ${Cn}. ${skip(Cn, R)} ${R} × ${Cn} = ${R * Cn}.`, answer: R * Cn, suffix: "square units" } }];
};

/** A bigger one (4–6 rows): rows of 5 or 10, easy to skip count (Q2). */
export const bigSidesQuestion = (): TestQuestion[] => {
  const R = randInt(4, 6);
  const Cn = R === 4 && Math.random() < 0.5 ? 5 : 10;
  const f = sidesFrames(R, Cn);
  return [{ visual: still(f.frames, f.at.ask, `A rectangle ${Cn} units long and ${R} units wide`), difficulty: "hard", step: { kind: "number", prompt: "What is the area of this rectangle?", hint: "", explain: `${R} rows of ${Cn}. ${skip(Cn, R)} ${R} × ${Cn} = ${R * Cn}.`, answer: R * Cn, suffix: "square units" } }];
};

/** No picture: the sides, the area. */
export const wordsAreaQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 6, 3, 8);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `A rectangle is ${Cn} units long and ${R} units wide. What is its area?`, hint: "", explain: `${R} rows of ${Cn}. ${skip(Cn, R)} ${R} × ${Cn} = ${R * Cn}.`, answer: R * Cn, suffix: "square units" } }];
};

/** No picture: 1 unit longer, the new area. */
export const longerQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 5, 3, 7, (r, c) => skipOk(r, c + 1));
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `A rectangle is ${Cn} units long and ${R} units wide. It gets 1 unit longer. What is its area now?`, hint: "", explain: `Each of the ${R} rows gets 1 more. ${R} × ${Cn + 1} = ${R * (Cn + 1)}.`, answer: R * (Cn + 1), suffix: "square units" },
    },
  ];
};

/** The area and the top are marked: the other side. */
export const missingSideQuestion = (): TestQuestion[] => {
  const [R, Cn] = missingSize(2, 5, 3, 8);
  const f = missingSideFrames(R * Cn, Cn);
  return [{ visual: still(f.frames, f.at.ask, `A rectangle: area ${R * Cn}, top ${Cn}, the other side unknown`), difficulty: "medium", step: { kind: "number", prompt: "How long is the side with the question mark?", hint: "", explain: `${skip(Cn, R)} ${R} rows. ${R} × ${Cn} = ${R * Cn}.`, answer: R, suffix: "units" } }];
};

/** No picture: a missing side. */
export const missingSideWordsQuestion = (): TestQuestion[] => {
  const [R, Cn] = missingSize(2, 5, 3, 7);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `A rectangle has an area of ${R * Cn} square units. Its top side is ${Cn} units. How long is its other side?`, hint: "", explain: `${skip(Cn, R)} ${R} rows. The side is ${R}.`, answer: R, suffix: "units" },
    },
  ];
};

/** Which sentence matches the squares (rows first). */
export const writeQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 5, 3, 8);
  const t = tiledFrames(R, Cn);
  return [
    {
      visual: still(t.frames, t.at.ask, `${R} rows of ${Cn} squares`),
      difficulty: "medium",
      // Distractors: the sides added; the wrong number of rows; the squares in a row twice.
      step: choice({ prompt: "Which number sentence matches the squares?", hint: "", explain: `${R} rows of ${Cn}. ${skip(Cn, R)} We write ${R} × ${Cn}.` }, `${R} × ${Cn}`, shuffle([`${R} + ${Cn}`, Cn === R + 1 ? `${R} × ${Cn + 1}` : `${R + 1} × ${Cn}`, `${Cn} × ${Cn}`])),
    },
  ];
};

/** Pick the area: "add the sides" is the trap. */
export const addSidesTrapQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(3, 5, 4, 8);
  const f = sidesFrames(R, Cn);
  return [
    {
      visual: still(f.frames, f.at.ask, `A rectangle ${Cn} units long and ${R} units wide`),
      difficulty: "medium",
      // Distractors: the two sides added; one row only.
      step: choice({ prompt: "What is the area?", hint: "", explain: `${R} rows of ${Cn}. ${skip(Cn, R)} ${R} × ${Cn} = ${R * Cn}. Adding the sides leaves gaps.` }, `${R * Cn} square units`, [`${R + Cn} square units`, `${Cn} square units`]),
    },
  ];
};

const THINGS = [
  { thing: "A rug", unit: "feet" },
  { thing: "A garden", unit: "meters" },
  { thing: "A poster", unit: "feet" },
  { thing: "A play mat", unit: "meters" },
];

/** A story: how many square feet (or meters). */
export const storyQuestion = (): TestQuestion[] => {
  const [R, Cn] = size(2, 6, 3, 9);
  const st = pick(THINGS);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `${st.thing} is ${Cn} ${st.unit} long and ${R} ${st.unit} wide. How many square ${st.unit} does it cover?`, hint: "", explain: `${skip(Cn, R)} ${R} × ${Cn} = ${R * Cn} square ${st.unit}.`, answer: R * Cn },
    },
  ];
};

/**
 * A length or an area? `side` decides which: "N feet" (a side) or "N square
 * feet" (the area). Round 1 (E1-08): the side item gives the area and one
 * side, so the answer is not copied from the story.
 */
export const unitQuestion = (side: boolean): TestQuestion[] => {
  const [R, Cn] = size(2, 5, 3, 8);
  const st = pick(THINGS);
  const area = R * Cn;
  const opts = side ? [`${R} ${st.unit}`, `${R} square ${st.unit}`] : [`${area} ${st.unit}`, `${area} square ${st.unit}`];
  return [
    {
      visual: null,
      difficulty: "medium",
      step: {
        kind: "choice",
        prompt: side
          ? `${st.thing} covers ${area} square ${st.unit}. One side is ${Cn} ${st.unit}. How long is the other side?`
          : `${st.thing} is ${Cn} ${st.unit} long and ${R} ${st.unit} wide. How much space does it cover?`,
        hint: "",
        explain: side ? `${skip(Cn, R)} ${R} rows of ${Cn} make ${area}. ${R} ${st.unit}. A side is a length.` : `${area} square ${st.unit}. Area counts squares.`,
        choices: opts,
        correct: side ? 0 : 1,
      },
    },
  ];
};

const yn = yesNoSlots(2);

export const areaMultiplyingSideLengthsTest: Unit["test"] = {
  questions: [
    () => sidesAreaQuestion(),
    () => writeQuestion(),
    () => missingSideQuestion(),
    () => wordsAreaQuestion(),
    () => unitQuestion(yn(0)),
    () => addSidesTrapQuestion(),
    () => storyQuestion(),
    () => missingSideWordsQuestion(),
    () => unitQuestion(yn(1)),
    () => bigSidesQuestion(),
  ],
  passScore: 9,
};
