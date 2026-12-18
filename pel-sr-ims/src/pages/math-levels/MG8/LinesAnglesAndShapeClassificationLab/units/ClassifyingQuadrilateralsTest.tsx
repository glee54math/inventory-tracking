import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { makeQuad, type QuadKind } from "../lib/unit4Gen";
import { fitTaps } from "../diagrams/tool";
import { quadBestName, quadInfo } from "../lib/geometry";
import { BEST_WORD, isEvery, quadFrames, quadTaps, type Best } from "../diagrams/scenes4";
import { ToolPic } from "../diagrams/tool";
import { distinctTest, keyed, yesNoStep, type Sitting } from "./testKit";

// ---------- Unit 4 Test: Classifying Quadrilaterals (4.G.2) ----------
// Rebuilt 2026-12-17; round 1 fixes the same day. 10 questions; no parallel
// marks on the pictures. Shapes sit on the square grid, and the corner
// checker is a TOOL on every picture that asks about corners (tap a corner to
// lay it; it gives no answer, C1-01). Round 3 (C3-05): no side lengths are
// written on any Test picture; every tool picture has the side strip too (as
// Practice's Special shapes), so no family is told by its labels. "Every" questions have
// no picture (Practice has the same no-picture draws); every Yes / No has a
// follow-up that asks something new (C1-02). Self-contained; Practice
// imports EVERY_PAIRS / FACTS from here.

const ALL: Best[] = ["quadrilateral", "trapezoid", "parallelogram", "rectangle", "rhombus", "square"];
const PARENT: Partial<Record<Best, Best>> = { trapezoid: "quadrilateral", parallelogram: "trapezoid", rectangle: "parallelogram", rhombus: "parallelogram", square: "rectangle" };
/** `sides` false (round 2, C2-06): no side lengths on the picture, so "rhombus" and "square" are left out. */
export const choices = (best: Best, sides = true) => {
  const p = PARENT[best];
  const rest = shuffle(ALL.filter((b) => b !== best && b !== p && (sides || (b !== "rhombus" && b !== "square"))));
  return [...(p ? [p] : []), ...rest].slice(0, 3).map((b) => BEST_WORD[b]);
};
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
export const qKey = (pts: number[][]) => pts.map((p) => p.join(",")).join(" ");
const LABEL = "A shape with corners A, B, C and D";
/** The shape on its grid; `tool`: the corner checker (any corner) and the side strip (any side) can be laid on it. */
export const pic = (pts: [number, number][], o: { tool?: boolean } = {}) => {
  const f = quadFrames(pts);
  return o.tool ? <ToolPic frames={f.frames} k={f.at.ask} spots={f.spots} sides={f.sides} label={LABEL} /> : still(f.frames, f.at.ask, LABEL);
};

export const pairsQ = (s: Sitting): TestQuestion[] => {
  // Round 1 (C1-04): 0, 1 and 2 pairs, a third each.
  const kinds: QuadKind[] = ["trapezoid", "rightTrapezoid", "parallelogram", "rectangle", "kite", "oneRight"];
  const left = kinds.filter((k) => !s.taken.has(`pairs:${k}`));
  const kind = pick(left.length ? left : kinds);
  s.taken.add(`pairs:${kind}`);
  const q = fitTaps(() => makeQuad(kind), quadTaps);
  return keyed([{ visual: pic(q.pts), difficulty: "easy", step: { kind: "number", prompt: "How many pairs of parallel sides does this shape have?", hint: "", explain: `${q.parallelPairs}.`, answer: q.parallelPairs } }], `q:${qKey(q.pts)}`);
};

export const rightsQ = (): TestQuestion[] => {
  // Round 1 (C1-04): 0, 1, 2 and 4 right angles.
  const q = fitTaps(() => makeQuad(pick(["trapezoid", "rightTrapezoid", "rectangle", "parallelogram", "rightKite", "oneRight"] as QuadKind[])), quadTaps);
  return keyed([{ visual: pic(q.pts, { tool: true }), difficulty: "easy", step: { kind: "number", prompt: "How many right angles does this shape have?", hint: "", explain: `${q.rightAngles}.`, answer: q.rightAngles } }], `q:${qKey(q.pts)}`);
};

export const nameQ = (s: Sitting, kinds: QuadKind[], difficulty: TestQuestion["difficulty"]): TestQuestion[] => {
  const left = kinds.filter((k) => !s.taken.has(`name:${k}`));
  const kind = pick(left.length ? left : kinds);
  s.taken.add(`name:${kind}`);
  // Round 3 (C3-05): equal sides are checked with the side strip on every shape (no written lengths), so all six names can be choices.
  const q = fitTaps(() => makeQuad(kind), quadTaps);
  const best = quadBestName(q.pts) as Best;
  return keyed([{ visual: pic(q.pts, { tool: true }), difficulty, step: choice({ prompt: "Which name tells the most about this shape?", hint: "", explain: `${cap(BEST_WORD[best])}.` }, BEST_WORD[best], choices(best)) }], `q:${qKey(q.pts)}`);
};

/** Round 1 (C1-03): any of the six names, "quadrilateral" about 1 in 3 (was always "quadrilateral"). */
export const nameAnyQ = (s: Sitting): TestQuestion[] =>
  nameQ(s, Math.random() < 1 / 3 ? ["kite", "irregular", "rightKite", "oneRight"] : ["trapezoid", "rightTrapezoid", "parallelogram", "rectangle", "rhombus", "square"], "medium");

/**
 * "Is every SUB a SUPER?" Round 1 (C1-22): 14 Yes and 15 No pairs; the
 * follow-up fact is about SUB or SUPER, half and half, and most shapes have
 * more than one fact, so the answer spreads (C1-13).
 */
export const EVERY_PAIRS: [Best, Best][] = [
  // Yes
  ["square", "rectangle"],
  ["square", "rhombus"],
  ["square", "parallelogram"],
  ["square", "trapezoid"],
  ["square", "quadrilateral"],
  ["rectangle", "parallelogram"],
  ["rectangle", "trapezoid"],
  ["rectangle", "quadrilateral"],
  ["rhombus", "parallelogram"],
  ["rhombus", "trapezoid"],
  ["rhombus", "quadrilateral"],
  ["parallelogram", "trapezoid"],
  ["parallelogram", "quadrilateral"],
  ["trapezoid", "quadrilateral"],
  // No
  ["rectangle", "square"],
  ["rhombus", "square"],
  ["rectangle", "rhombus"],
  ["rhombus", "rectangle"],
  ["parallelogram", "rectangle"],
  ["parallelogram", "rhombus"],
  ["parallelogram", "square"],
  ["trapezoid", "parallelogram"],
  ["trapezoid", "rectangle"],
  ["trapezoid", "rhombus"],
  ["trapezoid", "square"],
  ["quadrilateral", "trapezoid"],
  ["quadrilateral", "parallelogram"],
  ["quadrilateral", "rectangle"],
  ["quadrilateral", "square"],
];

/** Facts every shape of a kind has: [prompt, answer]. E1-18: the trapezoid fact is a one-blank sentence. */
export const FACTS: Record<Best, [string, number][]> = {
  quadrilateral: [
    ["How many sides does every quadrilateral have?", 4],
    ["How many vertices does every quadrilateral have?", 4],
  ],
  trapezoid: [["A trapezoid has at least ☐ pair of parallel sides. What number goes in the blank?", 1]],
  parallelogram: [["How many pairs of parallel sides does a parallelogram have?", 2]],
  rectangle: [
    ["How many right angles does a rectangle have?", 4],
    ["How many pairs of parallel sides does a rectangle have?", 2],
  ],
  rhombus: [
    ["How many sides of a rhombus are the same length?", 4],
    ["How many pairs of parallel sides does a rhombus have?", 2],
  ],
  square: [
    ["How many right angles does a square have?", 4],
    ["How many pairs of parallel sides does a square have?", 2],
  ],
};
/** The fact's hint (E1-20). */
export const factHint = (b: Best) => `What does every ${b} have?`;
/** A reason for a wrong typed fact in Practice (round 2, E2-38: never the engine's "Look at the diagram"). */
export const factWhy = (fact: string, b: Best): string =>
  /sides does every/.test(fact)
    ? "Count the sides of any quadrilateral."
    : /vertices/.test(fact)
      ? "A vertex is a corner. Count the corners of any quadrilateral."
      : /at least/.test(fact)
        ? "A shape with just 1 pair is already a trapezoid."
        : /pairs of parallel/.test(fact)
          ? `Look at the 2 pairs of sides across from each other in a ${b}. Is each pair parallel?`
          : /right angles/.test(fact)
            ? `Lay the checker in each corner of a ${b}. It fits in every one.`
            : "Every side of a rhombus is the same length. Count the sides.";

export const everyQ = (s: Sitting, slot: number): TestQuestion[] => {
  const yes = s.yes(slot);
  const [sub, sup] = pick(EVERY_PAIRS.filter(([a, b]) => isEvery(a, b) === yes));
  const [fact, n] = pick(FACTS[Math.random() < 0.5 ? sub : sup]);
  return keyed(
    [
      {
        visual: null,
        difficulty: "hard",
        step: yesNoStep(yes, `Is every ${sub} a ${sup}?`, yes ? `Yes. Every ${sub} is a ${sup}.` : `No. Not every ${sub} is a ${sup}.`),
        followUp: { kind: "number", prompt: fact, hint: "", explain: `${n}.`, answer: n },
      },
    ],
    `every:${sub}:${sup}`
  );
};

/**
 * "Is this shape a trapezoid?" or "…a parallelogram?", half and half; Yes
 * half the time (C1-05). The follow-up counts right angles with the checker
 * (C1-02: the old pairs follow-up was 0 after every No).
 */
export const isTrapQ = (s: Sitting, slot: number): TestQuestion[] => {
  const yes = s.yes(slot);
  const askTrap = Math.random() < 0.5;
  const kinds: QuadKind[] = askTrap ? (yes ? ["trapezoid", "rightTrapezoid", "parallelogram", "rectangle"] : ["kite", "irregular", "rightKite", "oneRight"]) : yes ? ["parallelogram", "rectangle"] : ["trapezoid", "rightTrapezoid", "kite", "oneRight"];
  const q = fitTaps(() => makeQuad(pick(kinds)), quadTaps);
  const word = askTrap ? "trapezoid" : "parallelogram";
  const p = q.parallelPairs;
  return keyed(
    [
      {
        visual: pic(q.pts, { tool: true }),
        difficulty: "medium",
        step: yesNoStep(yes, `Is this shape a ${word}?`, yes ? `Yes. It has ${p} ${p === 1 ? "pair" : "pairs"} of parallel sides.` : `No. It has ${p === 0 ? "no" : "only 1"} ${p === 1 ? "pair" : "pairs"} of parallel sides.`),
        followUp: { kind: "number", prompt: "How many right angles does it have?", hint: "", explain: `${q.rightAngles}.`, answer: q.rightAngles },
      },
    ],
    `q:${qKey(q.pts)}`
  );
};

/** The side strip on the picture (round 3, C3-05: no written lengths); the follow-up names the shape (4 answers, C1-02). */
export const sameSidesQ = (s: Sitting, slot: number): TestQuestion[] => {
  const yes = s.yes(slot);
  const q = fitTaps(() => makeQuad(pick(yes ? (["rhombus", "square"] as QuadKind[]) : (["rectangle", "parallelogram"] as QuadKind[]))), quadTaps);
  const same = quadInfo(q.pts).allSidesEqual;
  const best = quadBestName(q.pts) as Best;
  return keyed(
    [
      {
        visual: pic(q.pts, { tool: true }),
        difficulty: "medium",
        step: yesNoStep(same, "Are all 4 sides of this shape the same length?", same ? "Yes." : "No."),
        followUp: choice({ prompt: "Which name tells the most about this shape?", hint: "", explain: `${cap(BEST_WORD[best])}.` }, BEST_WORD[best], choices(best)),
      },
    ],
    `q:${qKey(q.pts)}`
  );
};

export const classifyingQuadrilateralsTest: Unit["test"] = {
  questions: distinctTest(
    [
      (s) => pairsQ(s),
      (s) => nameQ(s, ["trapezoid", "parallelogram"], "medium"),
      (s) => everyQ(s, 0),
      () => rightsQ(),
      (s) => nameQ(s, ["rectangle", "rhombus", "square"], "hard"),
      (s) => isTrapQ(s, 1),
      (s) => everyQ(s, 2),
      (s) => nameAnyQ(s),
      (s) => sameSidesQ(s, 3),
      (s) => pairsQ(s),
    ],
    4
  ),
  passScore: 9,
};
