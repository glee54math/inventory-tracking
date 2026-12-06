import { pick, randInt } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still, yesNoSlots } from "../../../shared/anim/GeoCheck";
import { compareRectFrames, fencePair, missingPerimFrames, rectHalfFrames, walkFrames } from "../diagrams/scenes5";
import { skipOk } from "../diagrams/apKit";

// ---------- Unit 5 Test: Perimeter ----------
// Self-contained (never imports the unit file). Plain words. Rectangle
// perimeter: the top and a side, doubled (decision 13); units in words.

const rectSize = (lo = 3, hi = 9): [number, number] => {
  const L = randInt(lo, hi);
  let W = randInt(2, 6);
  if (W === L) W = W > 2 ? W - 1 : W + 1;
  return [Math.max(L, W), Math.min(L, W)];
};

/** A rectangle, two sides marked: the perimeter. */
export const walkPerimQuestion = (big = false): TestQuestion[] => {
  // The plain one stays up to 6 long and the big one 7–10, so one sitting never repeats a rectangle.
  const [L, W] = big ? rectSize(7, 10) : rectSize(3, 6);
  const f = walkFrames(L, W);
  const P = 2 * (L + W);
  return [
    {
      visual: still(f.frames, f.at.ask, `A rectangle ${L} units long and ${W} units wide`),
      difficulty: big ? "hard" : "easy",
      step: { kind: "number", prompt: "What is the perimeter of this rectangle?", hint: "", explain: `${L} + ${W} = ${L + W}, ${L + W} + ${L + W} = ${P}.`, answer: P, suffix: "units" },
    },
  ];
};

/** No picture: a rectangle's perimeter. */
export const wordsPerimQuestion = (): TestQuestion[] => {
  const [L, W] = rectSize();
  const P = 2 * (L + W);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `A rectangle is ${L} centimeters long and ${W} centimeters wide. What is its perimeter?`, hint: "", explain: `${L} + ${W} = ${L + W}, ${L + W} + ${L + W} = ${P} centimeters.`, answer: P, suffix: "centimeters" },
    },
  ];
};

// Round 1 (E1-05, C1-22): plain questions; the unit words come only in the choices.
const STORIES = [
  { thing: "A garden", coverSay: "Grass covers it.", coverQ: "How much space does the grass cover?", aroundSay: "A fence goes around it.", aroundQ: "How long is the fence?", unit: "meters" },
  { thing: "A floor", coverSay: "A rug covers it.", coverQ: "How much space does the rug cover?", aroundSay: "Tape goes around the edge.", aroundQ: "How long is the tape?", unit: "meters" },
  { thing: "A poster", coverSay: "Paint covers it.", coverQ: "How much space does the paint cover?", aroundSay: "A ribbon goes around the edge.", aroundQ: "How long is the ribbon?", unit: "feet" },
];

/** No area = perimeter (C1-36). The area (W rows of L) is easy to skip count (rule page Q2, skipOk). */
const storySize = (): [number, number] => {
  let [L, W] = rectSize();
  while (L * W === 2 * (L + W) || !skipOk(W, L)) [L, W] = rectSize();
  return [L, W];
};

/** A length or square units? `perim` decides: the fence (meters) or the cover (square meters). */
export const unitQuestion = (perim: boolean): TestQuestion[] => {
  const [L, W] = storySize();
  const st = pick(STORIES);
  const n = perim ? 2 * (L + W) : L * W;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: {
        kind: "choice",
        prompt: `${st.thing} is ${L} ${st.unit} long and ${W} ${st.unit} wide. ${perim ? `${st.aroundSay} ${st.aroundQ}` : `${st.coverSay} ${st.coverQ}`}`,
        hint: "",
        explain: perim ? `Going around is a length: ${n} ${st.unit}.` : `Covering counts squares: ${n} square ${st.unit}.`,
        choices: [`${n} ${st.unit}`, `${n} square ${st.unit}`],
        correct: perim ? 0 : 1,
      },
    },
  ];
};

/** A story: area or perimeter (typed). */
export const storyQuestion = (): TestQuestion[] => {
  const [L, W] = storySize();
  const st = pick(STORIES);
  const perim = Math.random() < 0.5;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: perim
        ? { kind: "number", prompt: `${st.thing} is ${L} ${st.unit} long and ${W} ${st.unit} wide. ${st.aroundSay} ${st.aroundQ}`, hint: "", explain: `${L} + ${W} = ${L + W}, ${L + W} + ${L + W} = ${2 * (L + W)} ${st.unit}.`, answer: 2 * (L + W) }
        : { kind: "number", prompt: `${st.thing} is ${L} ${st.unit} long and ${W} ${st.unit} wide. ${st.coverSay} ${st.coverQ}`, hint: "", explain: `${W} rows of ${L}. Skip count by ${L}s: ${Array.from({ length: W }, (_, k) => L * (k + 1)).join(", ")}. ${L * W} square ${st.unit}.`, answer: L * W },
    },
  ];
};

/** A shape with a missing side and its perimeter. */
/** Round 1 (C1-24, M3): sides that make a real shape; the missing side equals no printed side. */
function polySides(n: number, distinctAt: number): number[] {
  for (;;) {
    const sides = Array.from({ length: n }, () => randInt(2, 9));
    const P = sides.reduce((a, b) => a + b, 0);
    if (sides.some((x) => 2 * x >= P)) continue;
    if (sides.some((x, i) => i !== distinctAt && x === sides[distinctAt])) continue;
    return sides;
  }
}

export const missingPolyQuestion = (): TestQuestion[] => {
  const n = Math.random() < 0.6 ? 4 : 5;
  const missing = randInt(0, n - 1);
  const sides = polySides(n, missing);
  const P = sides.reduce((a, b) => a + b, 0);
  const f = missingPerimFrames(sides, missing);
  const kSum = P - sides[missing];
  return [
    {
      visual: still(f.frames, f.at.ask, `A shape with ${n} sides, one marked with a question mark; perimeter ${P} centimeters`),
      difficulty: "medium",
      step: { kind: "number", prompt: `The perimeter is ${P} centimeters. How long is the side with the question mark?`, hint: "", explain: `The sides you know make ${kSum}. ${P} − ${kSum} = ${sides[missing]}.`, answer: sides[missing], suffix: "centimeters" },
    },
  ];
};

/** A rectangle's missing side from its perimeter (halving). */
export const rectSideQuestion = (words = false): TestQuestion[] => {
  const [L, W] = rectSize();
  const P = 2 * (L + W);
  const f = rectHalfFrames(L, W);
  return [
    {
      visual: words ? null : still(f.frames, f.at.ask, `A rectangle: top ${L}, side unknown, perimeter ${P}`),
      difficulty: "hard",
      step: {
        kind: "number",
        prompt: words ? `A rectangle has a perimeter of ${P} centimeters. Its top is ${L} centimeters. How long is its side?` : "How long is the side with the question mark?",
        hint: "",
        explain: `Halfway around is ${L + W} (${L + W} + ${L + W} = ${P}). ${L + W} − ${L} = ${W}.`,
        answer: W,
        suffix: "centimeters",
      },
    },
  ];
};

/** Same perimeter: which has more area (A / B / the same). */
export const sameFenceQuestion = (): TestQuestion[] => {
  const rects = fencePair("area");
  const f = compareRectFrames({ rects, find: "area" });
  const [a, b] = rects.map(([L, W]) => L * W);
  return [
    {
      visual: still(f.frames, f.at.ask, `Rectangle A, ${rects[0][0]} long and ${rects[0][1]} wide, and rectangle B, ${rects[1][0]} long and ${rects[1][1]} wide`),
      difficulty: "medium",
      step: {
        kind: "choice",
        prompt: "A and B have the same perimeter. Which has more area, or are they the same?",
        hint: "",
        explain: `A is ${a} square units. B is ${b} square units.`,
        choices: ["A", "B", "The same"],
        correct: a > b ? 0 : 1,
      },
    },
  ];
};

const yn = yesNoSlots(2);

export const perimeterTest: Unit["test"] = {
  questions: [
    () => walkPerimQuestion(),
    () => unitQuestion(yn(0)),
    () => missingPolyQuestion(),
    () => wordsPerimQuestion(),
    () => storyQuestion(),
    () => rectSideQuestion(),
    () => sameFenceQuestion(),
    () => unitQuestion(yn(1)),
    () => rectSideQuestion(true),
    () => walkPerimQuestion(true),
  ],
  passScore: 9,
};
