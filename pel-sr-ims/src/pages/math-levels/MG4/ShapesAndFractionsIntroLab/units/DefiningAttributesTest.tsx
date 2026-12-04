import { ShapeCanvas, ShapeTile, SHAPE_NAMES, SHAPE_COLORS, SHAPE_COLOR_NAMES, fitSize, type ShapeKind } from "../diagrams/ShapeTile";
import { palette } from "../../../shared/lib/palette";
import { randInt, pick, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: What Makes a Shape (grade-1 English, 2026-12-02) ----------
// 10 single-question generators across the 4 Practice buckets. Self-contained
// (not importing from DefiningAttributes.tsx), same independence convention as
// every other *Test.tsx in this app. Exported so ModuleTest.tsx can reuse them.
// Round 1 (anim review): every shape fits its box at any turn (C1-05); a
// square is never "not a rectangle" (C1-06); "closed" is tested (C1-09); no NOT
// questions or rule questions without a picture (C1-01, E1-11, E1-13); no
// prompt names its own answer (C1-10, E1-08); answers vary.

const CATEGORIES: ShapeKind[] = ["triangle", "square", "rectangle", "circle"];
const ROTATIONS = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 210, 240, 270, 300, 330];

const SHORT_ATTRIBUTE: Record<ShapeKind, string> = {
  // "closed" too, so an open 3-sided shape never fits the rule (round 1 review E1-02).
  triangle: "3 straight sides. It is closed.",
  square: "4 straight sides, all the same.",
  rectangle: "4 straight sides. 2 long, 2 short.",
  trapezoid: "4 straight sides.",
  circle: "It is round. No straight sides.",
  halfCircle: "One round side. One straight side.",
  quarterCircle: "One round side. 2 straight sides.",
};

const randomColorIdx = () => randInt(0, SHAPE_COLORS.length - 1);
const sizeIn = (kind: ShapeKind, half: number) => fitSize(kind, half, randInt(62, 100) / 100);
const LETTERS = ["A", "B", "C", "D", "E"];

/** An open or bent triangle (not closed / a side not straight); label names no answer. */
function OddTriangle({ kind, size, fill }: { kind: "open" | "bent"; size: number; fill: string }) {
  const ink = palette.ink;
  return (
    <svg viewBox="0 0 100 100" width={size} style={{ maxWidth: "100%" }} role="img" aria-label="a shape">
      {kind === "bent" ? (
        <path d="M 50,12 L 88,82 Q 50 104 12,82 Z" style={{ fill, stroke: ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />
      ) : (
        <>
          <polyline points="88,82 12,82 50,12" style={{ fill: "none", stroke: ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />
          <line x1={62} y1={10} x2={88} y2={82} style={{ stroke: ink, strokeWidth: 2.5 }} />
        </>
      )}
    </svg>
  );
}

/** Q1 — what makes a shown shape that kind. */
export const definingVocabQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const kind = pick(CATEGORIES);
  const rotation = pick(ROTATIONS);
  const colorIdx = randomColorIdx();
  return [
    {
      visual: (
        <ShapeCanvas width={120} height={120} label={`A ${SHAPE_COLOR_NAMES[colorIdx]} ${SHAPE_NAMES[kind]}`}>
          <ShapeTile kind={kind} cx={60} cy={60} size={sizeIn(kind, 60)} rotation={rotation} color={SHAPE_COLORS[colorIdx]} />
        </ShapeCanvas>
      ),
      difficulty,
      step: choice(
        {
          prompt: `What makes it a ${SHAPE_NAMES[kind]}?`,
          hint: `Every ${SHAPE_NAMES[kind]} has this. Big or small. Any color.`,
          explain: SHORT_ATTRIBUTE[kind],
        },
        SHORT_ATTRIBUTE[kind],
        [`It is ${SHAPE_COLOR_NAMES[colorIdx]}.`, "It is this size."]
      ),
    },
  ];
};

/** Q2 — a small shape and a big turned one: both the kind, or only the small one (E1-12: no "Shape 1/2" labels). */
export const definingInvarianceQuestion = (difficulty: "easy" | "medium" | "hard"): TestQuestion[] => {
  const kind = pick(CATEGORIES);
  const both = Math.random() < 0.5;
  // The big one's kind when it isn't the same (never a square for a rectangle: C1-06).
  const bigKind: ShapeKind = both ? kind : pick(CATEGORIES.filter((k) => k !== kind && !(kind === "rectangle" && k === "square")));
  const c1 = randomColorIdx();
  let c2 = randomColorIdx();
  while (c2 === c1) c2 = randomColorIdx();
  const name = SHAPE_NAMES[kind];
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <ShapeCanvas width={90} height={90} label="a small shape">
            <ShapeTile kind={kind} cx={45} cy={45} size={fitSize(kind, 45, 0.7)} rotation={0} color={SHAPE_COLORS[c1]} />
          </ShapeCanvas>
          <ShapeCanvas width={130} height={130} label="a big shape, turned">
            <ShapeTile kind={bigKind} cx={65} cy={65} size={fitSize(bigKind, 65)} rotation={125} color={SHAPE_COLORS[c2]} />
          </ShapeCanvas>
        </div>
      ),
      difficulty,
      step: choice(
        {
          // No plural "Which ones" when the answer can be one shape (round 1 review E1-05).
          prompt: `Look at both shapes. Find the ${name}s.`,
          hint: "Look at the sides. Not the size, color, or turn.",
          explain: both ? `Both are ${name}s. Size, color, and turn do not change the shape.` : `Only the small one is a ${name}. The big one is a ${SHAPE_NAMES[bigKind]}.`,
        },
        both ? `Both are ${name}s` : "Only the small one",
        both ? ["Only the small one", "Only the big one"] : [`Both are ${name}s`, "Only the big one"]
      ),
    },
  ];
};

/** Q3 — is Sam right? His words never decide it: a side reason can be wrong too (C1-07). */
export const nonDefiningClaimQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const colorIdx = randomColorIdx();
  const color = SHAPE_COLOR_NAMES[colorIdx];
  const rotation = pick(ROTATIONS.filter((r) => r !== 0));
  type Case = { pic: "tile" | "open" | "bent"; kind: ShapeKind; claim: string; right: boolean; why: string };
  const cases: Case[] = [
    { pic: "tile", kind: "triangle", claim: "This is not a triangle. It is turned.", right: false, why: "It has 3 straight sides. Turning does not change it." },
    // Claims as in Practice (round 1 review C1-02): a side reason with no count.
    { pic: "open", kind: "triangle", claim: "This is a triangle. Its sides are straight.", right: false, why: "It has a gap. It is not closed." },
    // Right claims are positive, so "Yes" never means "it is not" (anim review round 2, E2-40).
    { pic: "tile", kind: "square", claim: "This is a square. All its sides are the same.", right: true, why: "It has 4 sides, all the same. It is a square." },
    { pic: "bent", kind: "triangle", claim: "This is a triangle.", right: false, why: "One side is bent. It is not a triangle." },
    { pic: "tile", kind: "triangle", claim: "This is a triangle. It has 3 straight sides.", right: true, why: "It has 3 straight sides. It is closed. It is a triangle." },
    { pic: "tile", kind: "circle", claim: "This is a circle. It is round.", right: true, why: "It is round. It has no straight sides. It is a circle." },
    { pic: "tile", kind: "rectangle", claim: `This is not a rectangle. It is ${color}, and it is turned.`, right: false, why: "Color and turn do not change the shape." },
    { pic: "tile", kind: "circle", claim: `This is not a circle. It is ${color}.`, right: false, why: "It is round. Color does not change it." },    // Turn and color words appear in right claims too, so no one word decides it (C3-51).
    { pic: "tile", kind: "triangle", claim: "This is a triangle. It is turned.", right: true, why: "It has 3 straight sides. It is turned. It is still a triangle." },
    { pic: "tile", kind: "circle", claim: `This is a circle. It is ${color}.`, right: true, why: "It is round. It is a circle. Color does not change it." },
    { pic: "tile", kind: "rectangle", claim: `This is a square. It is ${color}.`, right: false, why: "It has 2 long sides and 2 short sides. It is a rectangle. Color does not make it a square." },
  ];
  const c = pick(cases);
  return [
    {
      visual:
        c.pic === "tile" ? (
          <ShapeCanvas width={130} height={130} label="a shape">
            <ShapeTile kind={c.kind} cx={65} cy={65} size={sizeIn(c.kind, 65)} rotation={rotation} color={SHAPE_COLORS[colorIdx]} />
          </ShapeCanvas>
        ) : (
          <OddTriangle kind={c.pic} size={120} fill={c.pic === "open" ? "none" : SHAPE_COLORS[colorIdx]} />
        ),
      difficulty,
      step: choice(
        {
          prompt: `Sam says: "${c.claim}" Is Sam right?`,
          hint: "Look at the picture, not Sam's words. Look at each side.",
          explain: c.right ? `Yes. ${c.why}` : `No. ${c.why}`,
        },
        c.right ? "Yes" : "No",
        [c.right ? "No" : "Yes"]
      ),
    },
  ];
};

/** Q4 — what can change and it stays the same shape (positive; E1-11, C1-12). The answer varies: color, size, or turn. */
export const nonDefiningWhichTrueQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const kind = pick(CATEGORIES.filter((k) => k !== "circle"));
  const colorIdx = randomColorIdx();
  // Round 1 review E1-04: no "Its turn" (it sounds like a game turn); the question comes first.
  const can = pick(["The color", "The size", "How it is turned"]);
  return [
    {
      visual: (
        <ShapeCanvas width={120} height={120} label={`A ${SHAPE_COLOR_NAMES[colorIdx]} ${SHAPE_NAMES[kind]}`}>
          <ShapeTile kind={kind} cx={60} cy={60} size={sizeIn(kind, 60)} rotation={pick(ROTATIONS)} color={SHAPE_COLORS[colorIdx]} />
        </ShapeCanvas>
      ),
      difficulty,
      step: choice(
        {
          prompt: `What can change? It is still a ${SHAPE_NAMES[kind]}.`,
          hint: "The sides make the shape.",
          explain: `${can === "How it is turned" ? "It can be turned" : `${can} can change`}. The sides stay the same. It is still a ${SHAPE_NAMES[kind]}.`,
        },
        can,
        ["The sides", "The corners"]
      ),
    },
  ];
};

/** Q5 — a small shape got bigger and turned: what shape is it now? (C1-10: the prompt names no shape; the answer varies.) */
export const rotatedSquareTrueFalseQuestion = (): TestQuestion[] => {
  const kind = pick(["square", "rectangle", "triangle"] as ShapeKind[]);
  const answer = `A ${SHAPE_NAMES[kind]}`;
  // A square is a rectangle too, so "A rectangle" is never a wrong choice for a square (C1-06).
  const options = shuffle(["A square", "A rectangle", "A triangle", "A circle"].filter((o) => o !== answer && !(kind === "square" && o === "A rectangle"))).slice(0, 2);
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <ShapeCanvas width={80} height={80} label="a small shape">
            <ShapeTile kind={kind} cx={40} cy={40} size={fitSize(kind, 40, 0.8)} rotation={0} color={SHAPE_COLORS[1]} />
          </ShapeCanvas>
          <ShapeCanvas width={130} height={130} label="a bigger shape, turned">
            <ShapeTile kind={kind} cx={65} cy={65} size={fitSize(kind, 65)} rotation={45} color={SHAPE_COLORS[4]} />
          </ShapeCanvas>
        </div>
      ),
      difficulty: "medium",
      step: choice(
        {
          prompt: "The small shape got bigger and turned. What shape is it now?",
          hint: "Look at the sides. Turning and size do not change them.",
          explain: `${answer}. Size and turn do not change the shape.`,
        },
        answer,
        options
      ),
    },
  ];
};

type SortPiece = { kind: ShapeKind | "open" | "bent"; rotation: number; colorIdx: number };
function SortRow({ pieces, box }: { pieces: SortPiece[]; box: number }) {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {pieces.map((p, i) => (
        <div key={i} style={{ textAlign: "center" }}>
          {p.kind === "open" || p.kind === "bent" ? (
            <OddTriangle kind={p.kind} size={box} fill={p.kind === "open" ? "none" : SHAPE_COLORS[p.colorIdx]} />
          ) : (
            <ShapeCanvas width={box} height={box} label={`Shape ${LETTERS[i]}`}>
              <ShapeTile kind={p.kind} cx={box / 2} cy={box / 2} size={sizeIn(p.kind, box / 2)} rotation={p.rotation} color={SHAPE_COLORS[p.colorIdx]} />
            </ShapeCanvas>
          )}
          <div>
            <b>{LETTERS[i]}</b>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Pieces for a sort: the target kind, one other kind, and (sometimes) a second odd one.
 * `otherAlwaysDrawn` (Q7, round 1 review C1-01): the shape at `otherAt` is always `otherKind`,
 * so a "Which one is a ___?" prompt names a shape that is really there. Q6 (a count) keeps the
 * open / bent triangle in that spot.
 */
function sortPieces(targetKind: ShapeKind, otherAlwaysDrawn = false) {
  const okOther = (k: ShapeKind) => k !== targetKind && !(targetKind === "rectangle" && k === "square");
  const otherKind = pick(CATEGORIES.filter(okOther));
  // A triangle sort always hides an open or bent one, so "closed" is tested (C2-44); the second
  // odd shape comes only half the time, so the count is 3 or 4 (anim review round 3, C3-52).
  const twoOdd = Math.random() < 0.5;
  const slots = shuffle([0, 1, 2, 3, 4]);
  const otherAt = slots[0];
  const secondAt = twoOdd ? slots[1] : -1;
  const tri = targetKind === "triangle";
  const nearMiss: SortPiece["kind"] = pick(["open", "bent"] as const);
  const secondKind: SortPiece["kind"] = tri ? nearMiss : pick(CATEGORIES.filter((k) => okOther(k) && k !== otherKind));
  // Triangle sort with one odd shape: that one is the open / bent triangle.
  const firstKind: SortPiece["kind"] = tri && !twoOdd && !otherAlwaysDrawn ? nearMiss : otherKind;
  const pieces: SortPiece[] = Array.from({ length: 5 }, (_, i) => ({
    kind: i === otherAt ? firstKind : i === secondAt ? secondKind : targetKind,
    rotation: pick(ROTATIONS),
    colorIdx: randomColorIdx(),
  }));
  return { pieces, otherKind, otherAt, secondAt, count: twoOdd ? 3 : 4 };
}

/** Q6 — sort: count how many match the target kind (triangle sorts can hide an open or bent one: C1-09). */
export const sortCountQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  // Triangle 1 time in 2, so most sittings test "closed" (C2-44).
  const targetKind: ShapeKind = Math.random() < 0.5 ? "triangle" : pick(CATEGORIES.filter((k) => k !== "triangle"));
  const s = sortPieces(targetKind);
  return [
    {
      visual: <SortRow pieces={s.pieces} box={78} />,
      difficulty,
      step: {
        kind: "number",
        prompt: `How many are ${SHAPE_NAMES[targetKind]}s?`,
        hint: "Look at the sides. Not the size or color.",
        explain: `${s.count} are ${SHAPE_NAMES[targetKind]}s.`,
        answer: s.count,
      },
    },
  ];
};

/** Q7 — sort: find the one of another kind (positive; E1-11). */
export const sortOddOneOutQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const targetKind = pick(CATEGORIES);
  const s = sortPieces(targetKind, true);
  const decoys = shuffle(LETTERS.filter((_, i) => i !== s.otherAt)).slice(0, 2);
  return [
    {
      visual: <SortRow pieces={s.pieces} box={78} />,
      difficulty,
      step: choice(
        {
          // "Which one is a rectangle?" among squares would make the squares right too (C1-06), so a rectangle is named by its sides.
          prompt: s.otherKind === "rectangle" ? "Which one has 2 long sides and 2 short sides?" : `Which one is a ${SHAPE_NAMES[s.otherKind]}?`,
          hint: "Check the sides of each one.",
          explain: `Shape ${LETTERS[s.otherAt]} is a ${SHAPE_NAMES[s.otherKind]}.`,
        },
        LETTERS[s.otherAt],
        decoys
      ),
    },
  ];
};

type BuildTarget = "square" | "rectangle" | "triangle";
const BUILD_DESCRIPTIONS: Record<BuildTarget, string> = {
  // One form for each (E2-43); no untaught "length".
  square: "4 sides, all the same",
  rectangle: "2 long sides and 2 short sides",
  triangle: "3 straight sides",
};
const BUILD_CANDIDATES: Record<BuildTarget, ShapeKind[]> = {
  // No trapezoid next to a square or a rectangle: the lab has no words for why it is neither (round 2).
  square: ["square", "rectangle", "triangle", "circle"],
  // A square does not have "2 long sides and 2 short sides", so it is a fair wrong choice here.
  rectangle: ["rectangle", "square", "triangle", "circle"],
  triangle: ["triangle", "square", "rectangle", "trapezoid"],
};

/** Q8 — pick the shape that matches a description. */
export const buildMatchQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const target = pick(["square", "rectangle", "triangle"] as BuildTarget[]);
  const candidateKinds = shuffle(BUILD_CANDIDATES[target]);
  const box = 84;
  const candidates = candidateKinds.map((k) => ({ kind: k, rotation: pick(ROTATIONS), size: sizeIn(k, box / 2), colorIdx: randomColorIdx() }));
  const letters = ["A", "B", "C", "D"];
  const correctIdx = candidateKinds.indexOf(target);
  const wrongLetters = letters.filter((_, i) => i !== correctIdx);
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {candidates.map((c, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <ShapeCanvas width={box} height={box} label={`Shape ${letters[i]}`}>
                <ShapeTile kind={c.kind} cx={box / 2} cy={box / 2} size={c.size} rotation={c.rotation} color={SHAPE_COLORS[c.colorIdx]} />
              </ShapeCanvas>
              <div>
                <b>{letters[i]}</b>
              </div>
            </div>
          ))}
        </div>
      ),
      difficulty,
      step: choice(
        {
          prompt: `Which shape has ${BUILD_DESCRIPTIONS[target]}?`,
          hint: "Count the sides. Then look at how long they are.",
          explain: `Shape ${letters[correctIdx]} is a ${SHAPE_NAMES[target]}.`,
        },
        letters[correctIdx],
        shuffle(wrongLetters).slice(0, 2)
      ),
    },
  ];
};

/** Q9 — Mia wants one shape and draws the other: what is wrong? (E1-11; the answer varies with the pair.) */
export const buildWhyNotQuestion = (): TestQuestion[] => {
  const colorIdx = randomColorIdx();
  const rotation = pick(ROTATIONS);
  const wantsRectangle = Math.random() < 0.5;
  const drawn: ShapeKind = wantsRectangle ? "square" : "rectangle";
  const wrong = wantsRectangle ? "Its 4 sides are all the same." : "It has 2 long sides and 2 short sides.";
  return [
    {
      visual: (
        <ShapeCanvas width={120} height={120} label={`A ${SHAPE_COLOR_NAMES[colorIdx]} shape`}>
          <ShapeTile kind={drawn} cx={60} cy={60} size={sizeIn(drawn, 60)} rotation={rotation} color={SHAPE_COLORS[colorIdx]} />
        </ShapeCanvas>
      ),
      difficulty: "hard",
      step: choice(
        {
          // She wants a shape, not sides (round 1 review E1-16).
          prompt: wantsRectangle ? "Mia wants a shape with 2 long sides and 2 short sides. She draws this. What is wrong?" : "Mia wants a shape with 4 sides, all the same. She draws this. What is wrong?",
          hint: "Look at how long the sides are.",
          explain: wantsRectangle ? "This is a square. It has 4 sides, all the same." : "This is a rectangle. It has 2 long sides and 2 short sides.",
        },
        wrong,
        [`It is ${SHAPE_COLOR_NAMES[colorIdx]}.`, "It is turned."]
      ),
    },
  ];
};

/** Q10 — two shapes in two colors: the same shape or not? (A picture, not a rule question: C1-01, E1-13.) */
export const colorGeneralizationQuestion = (): TestQuestion[] => {
  const kind = pick(CATEGORIES);
  const same = Math.random() < 0.5;
  const kind2: ShapeKind = same ? kind : pick(CATEGORIES.filter((k) => k !== kind && !(kind === "rectangle" && k === "square") && !(kind === "square" && k === "rectangle")));
  const c1 = randomColorIdx();
  let c2 = randomColorIdx();
  while (c2 === c1) c2 = randomColorIdx();
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <ShapeCanvas width={110} height={110} label={`a ${SHAPE_COLOR_NAMES[c1]} shape`}>
            <ShapeTile kind={kind} cx={55} cy={55} size={fitSize(kind, 55, 0.75)} rotation={pick(ROTATIONS)} color={SHAPE_COLORS[c1]} />
          </ShapeCanvas>
          <ShapeCanvas width={110} height={110} label={`a ${SHAPE_COLOR_NAMES[c2]} shape`}>
            <ShapeTile kind={kind2} cx={55} cy={55} size={fitSize(kind2, 55)} rotation={pick(ROTATIONS)} color={SHAPE_COLORS[c2]} />
          </ShapeCanvas>
        </div>
      ),
      difficulty: "medium",
      step: choice(
        {
          prompt: `One is ${SHAPE_COLOR_NAMES[c1]}. One is ${SHAPE_COLOR_NAMES[c2]}. Are they the same shape?`,
          hint: "Look at the sides. Color does not make the shape.",
          explain: same ? `Yes. Both are ${SHAPE_NAMES[kind]}s.` : `No. One is a ${SHAPE_NAMES[kind]}. One is a ${SHAPE_NAMES[kind2]}.`,
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
    },
  ];
};

export const definingAttributesTest: Unit["test"] = {
  questions: [
    () => definingVocabQuestion("easy"),
    () => definingInvarianceQuestion("medium"),
    () => nonDefiningClaimQuestion("easy"),
    () => nonDefiningWhichTrueQuestion("medium"),
    rotatedSquareTrueFalseQuestion,
    () => sortCountQuestion("easy"),
    () => sortOddOneOutQuestion("hard"),
    () => buildMatchQuestion("medium"),
    buildWhyNotQuestion,
    colorGeneralizationQuestion,
  ],
  passScore: 9,
};
