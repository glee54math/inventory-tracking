import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { NAMES, countTrue, fitPts, hexaPts, kindOf, pentaPts, placed, squareCorners, type Look } from "../diagrams/qp";
import { quadFrames, ringPlaceFrames } from "../diagrams/scenes1";
import { distinctTest, keyed, yesNoStep } from "./testKit";

// ---------- Unit 1 Test: What Makes a Quadrilateral (3.G.1) ----------
// Rebuilt 2026-12-06 (decisions 2, 4, 7): no True / False and no dropdowns;
// every Yes / No has a follow-up (both parts must be right); Yes / No slots
// drawn half and half each sitting; no repeats in a sitting. Plain words.
// Pictures show the square-corner and tick marks where the look could fool
// (a turned square); "every" questions have no picture (Practice has the
// same no-picture draws). Self-contained (never imports the unit file).

const pic = (pts: ReturnType<typeof placed>, marks: boolean, label: string) => {
  const f = quadFrames(pts, { marks, order: [] });
  return still(f.frames, f.at.ask, label);
};
/** "1 square corner." / "2 square corners." (round 2, E2-36). */
const sqText = (k: number) => `${k} square ${k === 1 ? "corner" : "corners"}.`;
const shapeKey = (pts: ReturnType<typeof placed>) => pts.map((p) => `${Math.round(p[0])},${Math.round(p[1])}`).join(" ");

/** A 5-sided shape with a corner that points in. */
const DENT5 = (): [number, number][] => [
  [0, 0],
  [1, 0],
  [1, 1],
  [0.5, 0.55],
  [0, 1],
];

/**
 * How many sides. Round 1 (C1-11): the plain slot is 3, 5 or 6 sides (never
 * 4, so it is never the same question as the dented slot); the dented slot
 * (`dent`) is a 4-sided dart or a 5-sided shape with a dent.
 */
export const sidesQuestion = (dent = false): TestQuestion[] => {
  const n = dent ? pick([4, 5]) : pick([3, 5, 6]);
  const pts =
    dent
      ? n === 4
        ? placed("dart", 150, 110, 160)
        : fitPts(DENT5(), 150, 110, 160)
      : n === 5
        ? pentaPts(150, 110, 160)
        : n === 3
          ? fitPts(
              [
                [0, 0.1],
                [1, 0],
                [0.4, 1],
              ],
              150,
              110,
              160
            )
          : hexaPts(150, 110, 160);
  const prompt = dent ? "This shape has a corner that points in. How many sides does it have?" : "How many sides does this shape have?";
  return keyed([{ visual: pic(pts, false, "A shape"), difficulty: dent ? "medium" : "easy", step: { kind: "number", prompt, hint: "", explain: `${n} sides.`, answer: n } }], `sides:${shapeKey(pts)}`);
};

/** Is it a quadrilateral? (follow-up: how many sides). */
export const isQuadQuestion = (yes: boolean): TestQuestion[] => {
  const n = yes ? 4 : 5;
  const pts = yes ? placed(pick(["lopsided", "dart", "kite"] as Look[]), 150, 110, 160) : pentaPts(150, 110, 160);
  return keyed(
    [
      {
        visual: pic(pts, false, "A shape"),
        difficulty: "easy",
        step: yesNoStep(yes, "Is this shape a quadrilateral?", yes ? "Yes. It has 4 sides." : "No. It has 5 sides."),
        followUp: { kind: "number", prompt: "How many sides does it have?", hint: "", explain: `${n} sides.`, answer: n },
      },
    ],
    `isQuad:${shapeKey(pts)}`
  );
};

/** A rectangle or a look-alike: is it a rectangle? (follow-up: how many square corners). */
export const rectQuestion = (yes: boolean): TestQuestion[] => {
  const look: Look = yes ? "rectangle" : pick(["trapezoid", "slant"] as Look[]);
  const pts = placed(look, 150, 110, 190, pick([0, -12, 15]));
  const k = countTrue(squareCorners(pts));
  return keyed(
    [
      {
        visual: pic(pts, false, "A shape"),
        difficulty: yes ? "easy" : "medium",
        step: yesNoStep(yes, "Is this shape a rectangle?", yes ? "Yes. It has 4 square corners." : "No. Not all its corners are square."),
        followUp: { kind: "number", prompt: "How many square corners does it have?", hint: "", explain: sqText(k), answer: k },
      },
    ],
    `rect:${shapeKey(pts)}`
  );
};

/** A turned square or a rhombus, with its marks: is it a rectangle? (follow-up: how many square corners). */
export const turnedSquareQuestion = (yes: boolean): TestQuestion[] => {
  const pts = yes ? placed("square", 150, 105, 140, pick([45, 30, -30])) : placed("rhombus", 150, 105, 180, pick([0, 30, -20]));
  const k = countTrue(squareCorners(pts));
  return keyed(
    [
      {
        visual: pic(pts, true, "A shape with 4 same-length sides, with its marks"),
        difficulty: "hard",
        step: yesNoStep(yes, "All 4 sides are the same length. Is this shape a rectangle?", yes ? "Yes. It is a square: 4 square corners." : "No. It has no square corners."),
        followUp: { kind: "number", prompt: "How many square corners does it have?", hint: "", explain: sqText(k), answer: k },
      },
    ],
    `turned:${shapeKey(pts)}`
  );
};

/** How many square corners (marks shown). */
export const cornersQuestion = (): TestQuestion[] => {
  // Round 1 (C1-10): 4, 2 and 0 square corners about equally often.
  const look: Look = pick(["rectangle", "square", "square", "rhombus", "rightTrap", "rightTrap", "slant", "lopsided"] as Look[]);
  const pts = placed(look, 150, 110, look === "rectangle" ? 190 : 150, pick([0, 20, -30]));
  const k = countTrue(squareCorners(pts));
  return keyed([{ visual: pic(pts, true, "A shape with its marks"), difficulty: "easy", step: { kind: "number", prompt: "How many square corners does this shape have?", hint: "", explain: sqText(k), answer: k } }], `corners:${shapeKey(pts)}`);
};

// Round 1 (C1-09 + E1-08): the same ring names as the Check and Practice.
const RING = { quad: "Quadrilaterals ring only", rect: "Rectangles ring", rh: "Rhombuses ring", both: "Both rings: the middle" } as const;

/**
 * Where it goes in the rings. Round 2: the ring is drawn first, 25% each
 * (C2-08), and the shape is shown alone, large, with its marks, beside the
 * empty rings (C2-07), so its sides and corners can be checked.
 */
const RING_LOOKS: Record<keyof typeof RING, Look[]> = { both: ["square"], rect: ["rectangle"], rh: ["rhombus"], quad: ["lopsided", "kite", "rightTrap", "oneCorner"] };
export const ringsQuestion = (): TestQuestion[] => {
  const region = pick(Object.keys(RING) as (keyof typeof RING)[]);
  const look: Look = pick(RING_LOOKS[region]);
  const deg = pick([0, 30, 45]);
  const pts = placed(look, 110, 100, look === "rectangle" ? 170 : 140, deg);
  const shape = quadFrames(pts, { marks: true, order: [], W: 220, H: 200 });
  const f = ringPlaceFrames(look, deg, true);
  return keyed(
    [
      {
        visual: (
          <div className="qp-rings-test">
            {still(shape.frames, shape.at.ask, "A shape with its marks")}
            {still(f.frames, f.at.ask, "The rings")}
          </div>
        ),
        difficulty: region === "both" ? "hard" : "medium",
        step: choice({ prompt: "Where does this shape go in the rings?", hint: "", explain: RING[region] }, RING[region], shuffle(Object.values(RING).filter((r) => r !== RING[region]))),
      },
    ],
    `rings:${region}:${look}:${deg}`
  );
};

/** What is it (marks shown)? */
export const nameQuestion = (): TestQuestion[] => {
  const look: Look = pick(["square", "rectangle", "rhombus", "trapezoid", "kite"] as Look[]);
  const pts = placed(look, 150, 105, look === "rectangle" ? 190 : 150, pick([0, 30, 45, -20]));
  const kind = kindOf(pts);
  const right = kind === "notQuad" ? NAMES.none : NAMES[kind];
  return keyed(
    [{ visual: pic(pts, true, "A shape with its marks"), difficulty: "medium", step: choice({ prompt: "What is it?", hint: "", explain: right }, right, Object.values(NAMES).filter((x) => x !== right)) }],
    `name:${shapeKey(pts)}`
  );
};

interface Every {
  q: string;
  yes: boolean;
  follow: string;
  answer: number;
  /** Round 3 (C3-03 + E3-44): the fact the follow-up asks; one sitting never asks a topic twice. */
  topic: string;
}
// Round 1 (C1-13 + E1-07): the same list as Practice "Every one?". No
// follow-up names an example that gives part 1 away; each makes sense after
// either pick. Round 2 (C2-03 + E2-32, lead's call; C2-04): each follow-up is
// a positive count of the fact that decides it (never a 0 "must have"), and
// no prompt prints its own answer.
const EVERY: Every[] = [
  { q: "Is every square a rectangle?", yes: true, follow: "How many square corners does every square have?", answer: 4, topic: "sq-corners" },
  { q: "Is every square a rhombus?", yes: true, follow: "How many sides of a rhombus must be the same length?", answer: 4, topic: "rh-sides" },
  { q: "Is every rectangle a quadrilateral?", yes: true, follow: "How many sides does every rectangle have?", answer: 4, topic: "rect-sides" },
  { q: "Is every rhombus a quadrilateral?", yes: true, follow: "How many sides must a quadrilateral have?", answer: 4, topic: "quad-sides" },
  { q: "Is every rhombus a rectangle?", yes: false, follow: "How many square corners must a rectangle have?", answer: 4, topic: "rect-corners" },
  { q: "Is every rhombus a square?", yes: false, follow: "How many square corners must a square have?", answer: 4, topic: "sq-corners" },
  { q: "Is every quadrilateral a rectangle?", yes: false, follow: "How many square corners must a rectangle have?", answer: 4, topic: "rect-corners" },
  { q: "Is every rectangle a square?", yes: false, follow: "How many sides of a long rectangle are short?", answer: 2, topic: "long-rect" },
];

/**
 * "Is every … a …?" (no picture; follow-up: the fact that decides it).
 * `taken` (round 3, C3-03 + E3-44): a follow-up topic already asked this
 * sitting is skipped, so the two "every" slots never ask the same fact.
 */
export const everyQuestion = (yes: boolean, taken?: Set<string>): TestQuestion[] => {
  const e = pick(EVERY.filter((x) => x.yes === yes && !taken?.has(`every:${x.topic}`)));
  taken?.add(`every:${e.topic}`);
  return keyed([
    {
      visual: null,
      difficulty: yes ? "medium" : "hard",
      step: yesNoStep(yes, e.q, yes ? "Yes." : "No."),
      followUp: { kind: "number", prompt: e.follow, hint: "", explain: `${e.answer}.`, answer: e.answer },
    },
  ], `every:${e.q}`);
};

export const attributesTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => sidesQuestion(),
      (s) => isQuadQuestion(s.yes(0)),
      (s) => rectQuestion(s.yes(1)),
      (s) => turnedSquareQuestion(s.yes(2)),
      () => cornersQuestion(),
      () => ringsQuestion(),
      (s) => everyQuestion(s.yes(3), s.taken),
      (s) => everyQuestion(s.yes(4), s.taken),
      () => nameQuestion(),
      () => sidesQuestion(true),
    ],
    5
  ),
  passScore: 9,
};
