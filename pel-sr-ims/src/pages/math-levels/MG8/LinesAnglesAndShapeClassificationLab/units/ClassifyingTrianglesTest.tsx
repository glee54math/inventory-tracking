import { pick } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { toolPic } from "../diagrams/tool";
import { lensWords, makeTriangle, oneBiggest, unitWordOf, type TriSpec } from "../lib/unit3Gen";
import { fitTaps } from "../diagrams/tool";
import type { AngleType, SideClass } from "../lib/geometry";
import { ANGLE_NAME, SIDE_NAME, bigVertex, equalSides, triFrames } from "../diagrams/scenes3";
import { distinctTest, keyed, yesNoStep, type Sitting } from "./testKit";

// ---------- Unit 3 Test: Classifying Triangles (4.G.2) ----------
// Rebuilt 2026-12-17. 10 questions; no ticks on the pictures; the corner
// checker is a TOOL on every angle picture (round 1, C1-01: tap a corner to
// lay it, no ✓ / ✗). Isosceles = at least 2 sides the same (decision 5A), so
// "name it by its sides" is never asked of an equilateral triangle. Labeled
// triangles have all 3 sides labeled (C1-09: no right isosceles with labels).
// Every Yes / No has a follow-up the Yes / No does not settle. Self-contained
// (never imports the unit file).

export const unit = () => pick(["cm", "in", "m"]);
export const triKey = (t: TriSpec) => `${t.sides.map((x) => x.toFixed(2)).join(",")}`;
export const pic = (t: TriSpec, labels = true, tool = false) => {
  const f = triFrames(t, { labels });
  const label = labels ? "A triangle with its side lengths" : "A triangle";
  return tool ? toolPic(f.frames, f.at.ask, f.spots, label) : still(f.frames, f.at.ask, label);
};
const NAMES = ["A", "B", "C"];
/** "8 cm, 9 cm and 8 cm" (round 1, E1-17); round 3 (E3-41): "inches" and "meters" in full, so the voice says them. */
const lensText = lensWords;
const unitOf = unitWordOf;
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
export const labeled = (req: Parameters<typeof makeTriangle>[0]) => {
  let t = fitTaps(() => makeTriangle(req, unit()), (t) => triFrames(t).spots);
  while (t.labels.includes(null)) t = fitTaps(() => makeTriangle(req, unit()), (t) => triFrames(t).spots);
  return t;
};

export const countQ = (): TestQuestion[] => {
  const t = labeled({ side: pick(["equilateral", "isosceles", "scalene"] as SideClass[]) });
  const k = equalSides(t).length;
  return keyed([{ visual: pic(t), difficulty: "easy", step: { kind: "number", prompt: "How many sides of this triangle are the same length?", hint: "", explain: `${k}.`, answer: k } }], `count:${triKey(t)}`);
};

export const bySidesQ = (s: Sitting): TestQuestion[] => {
  const left = (["isosceles", "scalene"] as SideClass[]).filter((x) => !s.taken.has(`side:${x}`));
  const side = pick(left.length ? left : (["isosceles", "scalene"] as SideClass[]));
  s.taken.add(`side:${side}`);
  const t = labeled({ side });
  return keyed([{ visual: pic(t), difficulty: "easy", step: choice({ prompt: "Name this triangle by its sides.", hint: "", explain: `${cap(SIDE_NAME[side])}.` }, SIDE_NAME[side], ["equilateral", "isosceles", "scalene"].filter((x) => x !== side)) }], `sides:${triKey(t)}`);
};

export const byAnglesQ = (s: Sitting, labels: boolean): TestQuestion[] => {
  const left = (["acute", "right", "obtuse"] as AngleType[]).filter((x) => !s.taken.has(`angle:${x}`));
  const angle = pick(left.length ? left : (["acute", "right", "obtuse"] as AngleType[]));
  s.taken.add(`angle:${angle}`);
  const t = fitTaps(() => makeTriangle({ angle, labeled: labels }, unit()), (t) => triFrames(t).spots);
  return keyed(
    [{ visual: pic(t, labels, true), difficulty: "medium", step: choice({ prompt: "Name this triangle by its angles.", hint: "", explain: `${cap(ANGLE_NAME[angle])} triangle.` }, `${ANGLE_NAME[angle]} triangle`, (["acute", "right", "obtuse"] as AngleType[]).filter((x) => x !== angle).map((x) => `${ANGLE_NAME[x]} triangle`)) }],
    `angles:${triKey(t)}`
  );
};

/** A right triangle? (Yes / No slot.) Then where its biggest angle is (round 1, C1-02: one prompt for both answers, so it gives nothing away). */
export const rightQ = (s: Sitting, slot = 0): TestQuestion[] => {
  const yes = s.yes(slot);
  const make = () => makeTriangle({ angle: yes ? "right" : pick(["acute", "obtuse"] as AngleType[]), labeled: false }, unit());
  // Round 3 (C3-03): one clear biggest angle (an acute isosceles triangle can tie), so the follow-up has one answer.
  let t = fitTaps(make, (x) => triFrames(x).spots);
  for (let k = 0; k < 200 && !oneBiggest(t); k++) t = fitTaps(make, (x) => triFrames(x).spots);
  const v = bigVertex(t);
  return keyed(
    [
      {
        visual: pic(t, false, true),
        difficulty: "medium",
        step: yesNoStep(yes, "Is this a right triangle?", yes ? "Yes. It has a right angle." : "No. It has no right angle."),
        followUp: choice({ prompt: "At which vertex is the biggest angle?", hint: "", explain: `${NAMES[v]}.` }, NAMES[v], NAMES.filter((x) => x !== NAMES[v])),
      },
    ],
    `right:${triKey(t)}`
  );
};

/**
 * Round 2 (C2-08): the follow-up is not settled by the Yes / No. After a Yes
 * (equilateral) it asks the length of each side; after a No (looks
 * equilateral) how many sides match (0 or 2).
 */
export const equilateralQ = (s: Sitting, slot = 1): TestQuestion[] => {
  const yes = s.yes(slot);
  const t = yes ? fitTaps(() => makeTriangle({ side: "equilateral" }, unit()), (t) => triFrames(t).spots) : fitTaps(() => makeTriangle({ nearMiss: true }, unit()), (t) => triFrames(t).spots);
  const k = equalSides(t).length;
  const u = unitOf(t);
  return keyed(
    [
      {
        visual: pic(t),
        difficulty: "hard",
        step: yesNoStep(yes, "Is this triangle equilateral?", yes ? "Yes. All 3 sides are the same." : `No. The sides are ${lensText(t)}.`),
        followUp: yes
          ? { kind: "number", prompt: "How long is each side?", hint: "", explain: `${t.sides[0]} ${u}.`, answer: t.sides[0], suffix: u }
          : { kind: "number", prompt: "How many of its sides are the same length?", hint: "", explain: `${k}.`, answer: k },
      },
    ],
    `eq:${triKey(t)}`
  );
};

/**
 * Is an equilateral triangle isosceles too? (Yes / No slot: an equilateral or
 * a scalene triangle.) Round 2 (C2-08): the follow-up reads a length, as
 * Practice does (C2-05 a): the matching sides after a Yes, the longest side
 * after a No.
 */
export const isoTooQ = (s: Sitting, slot = 2): TestQuestion[] => {
  const yes = s.yes(slot);
  const t = labeled({ side: yes ? "equilateral" : "scalene" });
  const u = unitOf(t);
  const n = yes ? t.sides[0] : Math.max(...t.sides);
  return keyed(
    [
      {
        visual: pic(t),
        difficulty: "hard",
        step: yesNoStep(yes, "Is this triangle isosceles?", yes ? "Yes. At least 2 sides are the same." : "No. No sides are the same."),
        followUp: { kind: "number", prompt: yes ? "How long is each of the matching sides?" : "How long is the longest side?", hint: "", explain: `${n} ${u}.`, answer: n, suffix: u },
      },
    ],
    `iso:${triKey(t)}`
  );
};

/** The pairs a labeled triangle can be (no right isosceles: its long side is not a whole number). */
const BOTH_PAIRS: [SideClass, AngleType][] = [
  ["isosceles", "acute"],
  ["isosceles", "obtuse"],
  ["scalene", "acute"],
  ["scalene", "right"],
  ["scalene", "obtuse"],
];

export const bothQ = (): TestQuestion[] => {
  const [side, angle] = pick(BOTH_PAIRS);
  const t = fitTaps(() => makeTriangle({ side, angle }, unit()), (t) => triFrames(t).spots);
  const right = `${ANGLE_NAME[angle]} ${SIDE_NAME[side]} triangle`;
  const wrong = [
    `${ANGLE_NAME[angle]} ${SIDE_NAME[side === "isosceles" ? "scalene" : "isosceles"]} triangle`,
    ...(["acute", "right", "obtuse"] as AngleType[]).filter((a) => a !== angle).map((a) => `${ANGLE_NAME[a]} ${SIDE_NAME[side]} triangle`),
  ];
  return keyed(
    [
      {
        visual: pic(t, true, true),
        difficulty: "hard",
        step: choice({ prompt: "Name this triangle by its angles and by its sides.", hint: "", explain: `${cap(right)}.` }, right, wrong),
      },
    ],
    `both:${triKey(t)}`
  );
};

export const obtuseVertexQ = (): TestQuestion[] => {
  const t = fitTaps(() => makeTriangle({ angle: "obtuse" }, unit()), (t) => triFrames(t).spots);
  const v = bigVertex(t);
  const names = ["A", "B", "C"];
  return keyed([{ visual: pic(t, false, true), difficulty: "medium", step: choice({ prompt: "At which vertex is the obtuse angle?", hint: "", explain: `${names[v]}.` }, names[v], names.filter((_, i) => i !== v)) }], `obtV:${triKey(t)}`);
};

export const classifyingTrianglesTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => countQ(),
      (s) => bySidesQ(s),
      (s) => byAnglesQ(s, true),
      (s) => rightQ(s),
      (s) => equilateralQ(s),
      () => bothQ(),
      (s) => byAnglesQ(s, false),
      (s) => isoTooQ(s),
      () => obtuseVertexQ(),
      (s) => rightQ(s, 3),
    ],
    4
  ),
  passScore: 9,
};
