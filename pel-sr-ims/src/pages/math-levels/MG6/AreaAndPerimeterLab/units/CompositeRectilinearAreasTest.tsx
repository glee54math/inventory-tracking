import { shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { cleanL, lFrames, ownSideL, stairsDraw, stairsFrames, type LSpec } from "../diagrams/scenes4";
import { cornerOk } from "../diagrams/apKit";

// ---------- Unit 4 Test: Area of Shapes Made of Rectangles ----------
// Self-contained (never imports the unit file). Plain words; the pictures
// keep their part colors (round 2, C2-02: a picture whose question names "the
// green part" or "the pink part" shows the parts tinted). Each part uses its own sides. Round 1 (E1-23): the
// parts are named "the green part" / "the pink part", as in Practice; (M3) no
// printed side equals the asked answer.

const sides = (l: LSpec) => [l.gw, l.gh, l.pw, l.ph];
const areas = (l: LSpec) => [l.gw * l.gh, l.pw * l.ph, l.gw * l.gh + l.pw * l.ph];

/** The cut is drawn: the whole area. */
export const lTotalQuestion = (big = false): TestQuestion[] => {
  // The plain one stays 3–4 rows tall and the big one 5–6, so one sitting never repeats a shape.
  let l = cleanL(areas, { big, shown: sides });
  for (let i = 0; i < 200 && !big && l.gh > 4; i++) l = cleanL(areas, { big, shown: sides });
  const f = lFrames(l);
  const gA = l.gw * l.gh;
  const pA = l.pw * l.ph;
  return [
    {
      visual: still(f.frames, f.at.cut, "A shape cut into 2 rectangles"),
      difficulty: big ? "hard" : "easy",
      step: { kind: "number", prompt: "What is the area of the whole shape?", hint: "", explain: `${l.gh} rows of ${l.gw} = ${gA}. ${l.ph} rows of ${l.pw} = ${pA}. ${gA} + ${pA} = ${gA + pA}.`, answer: gA + pA, suffix: "square units" },
    },
  ];
};

/** The green (left, tall) part only. */
export const greenPartQuestion = (): TestQuestion[] => {
  const l = cleanL(areas, { shown: sides });
  const f = lFrames(l);
  return [
    {
      visual: still(f.frames, f.at.cut, "A shape cut into 2 rectangles"),
      difficulty: "easy",
      step: { kind: "number", prompt: "What is the area of the green part?", hint: "", explain: `${l.gh} rows of ${l.gw} = ${l.gw * l.gh}.`, answer: l.gw * l.gh, suffix: "square units" },
    },
  ];
};

/** The short part's rows: its own side, not the tall side. */
export const ownSideQuestion = (): TestQuestion[] => {
  // C1-17: the pink top and the green top never equal the pink rows asked.
  // Round 2 (C2-05): the pink rows are spread evenly over 2–5 (ownSideL).
  const l = ownSideL();
  const f = lFrames(l);
  return [
    {
      visual: still(f.frames, f.at.cut, "A shape cut into 2 rectangles"),
      difficulty: "medium",
      step: { kind: "number", prompt: "How many rows does the pink part have?", hint: "", explain: `Its own side is ${l.ph}. ${l.ph} rows.`, answer: l.ph },
    },
  ];
};

/** The short part, by its own sides. */
export const pinkPartQuestion = (): TestQuestion[] => {
  const l = cleanL(areas, { shown: sides });
  const f = lFrames(l);
  return [
    {
      visual: still(f.frames, f.at.cut, "A shape cut into 2 rectangles"),
      difficulty: "medium",
      step: { kind: "number", prompt: "What is the area of the pink part?", hint: "", explain: `Its own sides: ${l.ph} rows of ${l.pw} = ${l.pw * l.ph}.`, answer: l.pw * l.ph, suffix: "square units" },
    },
  ];
};

/** A side with no number: the width. */
export const missingWidthQuestion = (): TestQuestion[] => {
  const l = cleanL((x) => [x.pw], { shown: (x) => [x.gw, x.gh, x.ph, x.gw + x.pw] });
  const f = lFrames(l, { missingWidth: true, maxW: 200 });
  const Wc = l.gw + l.pw;
  return [
    {
      visual: still(f.frames, f.at.cut, `A shape. Bottom ${Wc}. Left top ${l.gw}. Right top unknown.`),
      difficulty: "medium",
      step: { kind: "number", prompt: "How long is the top with the question mark?", hint: "", explain: `${Wc} − ${l.gw} = ${l.pw}.`, answer: l.pw, suffix: "units" },
    },
  ];
};

/** A side with no number: the whole area. */
export const missingWidthTotalQuestion = (): TestQuestion[] => {
  const l = cleanL((x) => [x.gw * x.gh + x.pw * x.ph], { shown: (x) => [x.gw, x.gh, x.ph, x.gw + x.pw] });
  const f = lFrames(l, { missingWidth: true, maxW: 200 });
  const Wc = l.gw + l.pw;
  const gA = l.gw * l.gh;
  const pA = l.pw * l.ph;
  return [
    {
      visual: still(f.frames, f.at.cut, `A shape. Bottom ${Wc}. Left top ${l.gw}. Right top unknown.`),
      difficulty: "hard",
      step: { kind: "number", prompt: "What is the area of the whole shape?", hint: "", explain: `The pink part's top is ${Wc} − ${l.gw} = ${l.pw}. ${gA} + ${l.ph} rows of ${l.pw} (${pA}) = ${gA + pA}.`, answer: gA + pA, suffix: "square units" },
    },
  ];
};

/** No picture: two rectangles joined. */
export const wordsJoinedQuestion = (): TestQuestion[] => {
  const l = cleanL(areas, { shown: sides });
  const gA = l.gw * l.gh;
  const pA = l.pw * l.ph;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `Two rectangles make a shape. One is ${l.gh} rows of ${l.gw}. The other is ${l.ph} rows of ${l.pw}. What is the area of the shape?`, hint: "", explain: `${gA} + ${pA} = ${gA + pA}.`, answer: gA + pA, suffix: "square units" },
    },
  ];
};

/** Fill the corner: which number sentence (the words change every draw). */
const cornerAreas = (x: LSpec) => {
  const b = x.gh * (x.gw + x.pw);
  const c = x.pw * (x.gh - x.ph);
  return [b, c, b - c];
};
const cornerShown = (x: LSpec) => [...sides(x), x.gw + x.pw];

export const cornerSentenceQuestion = (): TestQuestion[] => {
  const l = cleanL(cornerAreas, { corner: true, shown: cornerShown });
  const Wc = l.gw + l.pw;
  const ch = l.gh - l.ph;
  const big = l.gh * Wc;
  const cA = l.pw * ch;
  const f = lFrames(l, { corner: true });
  const right = `${big} − ${cA}`;
  const wrong = [`${big} + ${cA}`];
  const other = `${big} − ${l.pw * l.ph}`;
  wrong.push(other !== right ? other : `${cA} + ${cA}`);
  return [
    {
      visual: still(f.frames, f.at.big, `A rectangle, ${l.gh} rows of ${Wc} (${big}), with a corner of ${cA} missing`),
      difficulty: "medium",
      step: choice({ prompt: `The big rectangle is ${big}. The missing corner is ${cA}. Which number sentence finds the area of the shape?`, hint: "", explain: `Take the corner away: ${right} = ${big - cA}.` }, right, shuffle(wrong)),
    },
  ];
};

/** The corner is missing: the shape's area (any way). */
export const cornerTotalQuestion = (): TestQuestion[] => {
  // Rule page Q2: the big rectangle is easy to skip count (skipOk).
  const l = cleanL(cornerAreas, { corner: true, shown: cornerShown, ok: (x) => cornerOk(x.gh, x.gw + x.pw) });
  const Wc = l.gw + l.pw;
  const ch = l.gh - l.ph;
  const big = l.gh * Wc;
  const cA = l.pw * ch;
  const f = lFrames(l, { corner: true });
  return [
    {
      visual: still(f.frames, f.at.fill, `A rectangle, ${l.gh} rows of ${Wc}, with a corner of ${ch} rows of ${l.pw} missing`),
      difficulty: "hard",
      step: { kind: "number", prompt: `A rectangle is ${l.gh} rows of ${Wc}. A corner is missing. The corner is ${ch} rows of ${l.pw}. What is the area of the shape?`, hint: "", explain: `${big} − ${cA} = ${big - cA}.`, answer: big - cA, suffix: "square units" },
    },
  ];
};

/** Round 1 (C1-19): stairs, 3 rectangles; the whole area. No area equals a printed number. */
export const stairsQuestion = (): TestQuestion[] => {
  // Round 2 (C2-06): 2–4 wide, the tallest 5–7 rows, the shortest 2–4 rows.
  const { hs, w } = stairsDraw();
  const f = stairsFrames(hs, w);
  const tot = hs.reduce((t, h) => t + h * w, 0);
  return [
    {
      visual: still(f.frames, f.at.cut, `Stairs cut into 3 rectangles: ${hs.join(", ")} rows of ${w}`),
      difficulty: "hard",
      step: { kind: "number", prompt: "What is the area of the whole shape?", hint: "", explain: `${hs.map((h) => h * w).join(" + ")} = ${tot}.`, answer: tot, suffix: "square units" },
    },
  ];
};

export const compositeRectilinearAreasTest: Unit["test"] = {
  questions: [
    () => lTotalQuestion(),
    () => greenPartQuestion(),
    () => ownSideQuestion(),
    () => missingWidthQuestion(),
    () => wordsJoinedQuestion(),
    () => cornerSentenceQuestion(),
    () => stairsQuestion(),
    () => cornerTotalQuestion(),
    () => missingWidthTotalQuestion(),
    () => lTotalQuestion(true),
  ],
  passScore: 9,
};
