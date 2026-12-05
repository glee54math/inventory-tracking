import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { COUNT, NAME_OF, SHAPE_NAMES, fitPts, makeShape, still, yesNoSlots } from "../diagrams/ses";
import { FACE_ORDER, PAIR_OF, countFrames, cubeCountFrames, cubePairFrames, threeShapesFrames } from "../diagrams/scenes1";

// ---------- Unit 1 Test: Name a Shape by Counting ----------
// Self-contained (never imports the unit file). Plain words (no colors).
// Pictures are the still "ask" frames: nothing is counted on them.

const shapePts = (n: number, look: "regular" | "lopsided" | "dented") => fitPts(makeShape(n, look), 130, 108, 160);
const names = (n: number) => {
  const right = NAME_OF[n];
  const near = SHAPE_NAMES.filter((s) => s !== right).sort((a, b) => Math.abs(COUNT[a] - n) - Math.abs(COUNT[b] - n));
  return { right, wrong: near.slice(0, 2) };
};

/** Count the angles of a lopsided shape. */
export const countAnglesQuestion = (): TestQuestion[] => {
  const n = randInt(4, 6);
  const f = countFrames(shapePts(n, "lopsided"), { first: "angles" });
  return [{ visual: still(f.frames, f.at.ask, "A shape"), difficulty: "easy", step: { kind: "number", prompt: "How many angles does this shape have?", hint: "", explain: `It has ${n} angles.`, answer: n } }];
};

/** Count the sides of a shape with a dent. */
export const countSidesQuestion = (): TestQuestion[] => {
  const n = randInt(5, 6);
  const f = countFrames(shapePts(n, "dented"), { first: "sides" });
  return [{ visual: still(f.frames, f.at.ask, "A shape with an angle that points in"), difficulty: "medium", step: { kind: "number", prompt: "How many sides does this shape have?", hint: "", explain: `It has ${n} sides.`, answer: n } }];
};

/** Name a shape (any look). */
export const nameShapeQuestion = (): TestQuestion[] => {
  const n = randInt(3, 6);
  const f = countFrames(shapePts(n, pick(["regular", "lopsided"] as const)), { first: "angles" });
  const c = names(n);
  return [{ visual: still(f.frames, f.at.ask, "A shape"), difficulty: "medium", step: choice({ prompt: "What is this shape?", hint: "", explain: `${n} angles: a ${c.right}.` }, c.right, c.wrong) }];
};

/** "Is this shape a …?" with a lopsided or dented shape. `yes` decides the answer. */
export const claimQuestion = (yes: boolean): TestQuestion[] => {
  const n = randInt(4, 6);
  const claim = yes ? NAME_OF[n] : NAME_OF[n === 4 ? 5 : n === 6 ? 5 : pick([4, 6])];
  const f = countFrames(shapePts(n, Math.random() < 0.5 ? "dented" : "lopsided"), { first: "angles" });
  return [
    {
      visual: still(f.frames, f.at.ask, "A shape"),
      difficulty: "hard",
      step: choice({ prompt: `Is this shape a ${claim}?`, hint: "", explain: `It has ${n} angles. It is a ${NAME_OF[n]}.` }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]),
    },
  ];
};

/** No picture: how many angles a shape name has. */
export const anglesOfNameQuestion = (): TestQuestion[] => {
  const n = randInt(3, 6);
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `How many angles does a ${NAME_OF[n]} have?`, hint: "", explain: `A ${NAME_OF[n]} has ${n} angles.`, answer: n } }];
};

/** No picture: which name has n angles. */
export const nameOfCountQuestion = (): TestQuestion[] => {
  const n = randInt(3, 6);
  const c = names(n);
  return [{ visual: null, difficulty: "medium", step: choice({ prompt: `A shape has ${n} angles. What is it?`, hint: "", explain: `${n} angles: a ${c.right}.` }, c.right, c.wrong) }];
};

/**
 * A cube's faces (the ones you can't see count too). Round 1 (SHC1-09): half
 * the time some faces already have numbers and the question is how many more
 * (as Practice asks), so the answer is not always 6.
 */
export const cubeFacesQuestion = (): TestQuestion[] => {
  const lit = Math.random() < 0.5 ? 0 : pick([2, 4]);
  const f = cubeCountFrames(lit);
  return [
    {
      visual: still(f.frames, f.at.ask, "A cube"),
      difficulty: "medium",
      step: lit
        ? { kind: "number", prompt: `${lit} faces have numbers. How many more faces?`, hint: "", explain: `${6 - lit} more. A cube has 6 faces.`, answer: 6 - lit }
        : { kind: "number", prompt: "How many faces does a cube have?", hint: "", explain: "A cube has 6 faces.", answer: 6 },
    },
  ];
};

/**
 * A cube's face pairs (as Practice "A cube" asks). Round 2 (SHC2-03, lead
 * call): this slot asked "What shape is each face?", whose answer is always
 * "a square"; the face, its pair and the wrong faces now change each sitting.
 */
export const cubePairQuestion = (): TestQuestion[] => {
  const face = pick(FACE_ORDER);
  const other = PAIR_OF[face];
  const wrong = shuffle(FACE_ORDER.filter((k) => k !== face && k !== other)).slice(0, 2);
  const f = cubePairFrames(face);
  return [
    {
      visual: still(f.frames, f.at.ask, `A cube, the ${face} face`),
      difficulty: "medium",
      step: choice({ prompt: `Which face makes a pair with the ${face} face?`, hint: "", explain: `The ${face} and the ${other} are a pair.` }, `the ${other}`, wrong.map((k) => `the ${k}`)),
    },
  ];
};

/** Three shapes: the one with n angles and all sides the same length. */
export const twoRulesQuestion = (): TestQuestion[] => {
  const n = randInt(3, 6);
  const m = pick([3, 4, 5, 6].filter((k) => k !== n));
  const shapes = shuffle([
    { pts: makeShape(n, "regular"), right: true },
    { pts: makeShape(n, "lopsided"), right: false },
    { pts: makeShape(m, "regular"), right: false },
  ]);
  const t = shapes.findIndex((s) => s.right);
  const L = ["A", "B", "C"];
  const f = threeShapesFrames(shapes.map((s) => s.pts));
  return [
    {
      visual: still(f.frames, f.at.ask, "Three shapes: A, B and C"),
      difficulty: "hard",
      step: choice({ prompt: `Which shape has ${n} angles and all sides the same length?`, hint: "", explain: `Shape ${L[t]}.` }, `Shape ${L[t]}`, L.filter((_, i) => i !== t).map((l) => `Shape ${l}`)),
    },
  ];
};

// Which of the two Yes / No slots is Yes is drawn again each sitting (round 1, SHC1-22).
const yn = yesNoSlots(2);

export const classifyingShapesTest: Unit["test"] = {
  questions: [
    () => countAnglesQuestion(),
    () => countSidesQuestion(),
    () => nameShapeQuestion(),
    () => claimQuestion(yn(0)),
    () => anglesOfNameQuestion(),
    () => nameOfCountQuestion(),
    () => cubeFacesQuestion(),
    () => cubePairQuestion(),
    () => claimQuestion(yn(1)),
    () => twoRulesQuestion(),
  ],
  passScore: 9,
};
