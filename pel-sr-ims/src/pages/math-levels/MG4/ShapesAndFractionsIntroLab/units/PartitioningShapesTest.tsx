import { ShapePartition, type PartitionShape, type SquareCutStyle } from "../diagrams/ShapePartition";
import { randInt, pick } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Halves and Fourths (grade-1 English, 2026-12-02) ----------
// 10 single-question generators across the 5 Practice buckets (halves-equal,
// halves-unequal, fourths-equal, fourths-unequal, compare-halves-fourths)
// plus 2 extra generalization checks — self-contained (not importing from
// PartitioningShapes.tsx), same independence convention as every other
// *Test.tsx in this app. Individual generators are exported so
// ModuleTest.tsx can draw a cumulative sample.

const SHAPES: PartitionShape[] = ["circle", "square"];

const skewFraction = (): number => randInt(12, 32) / 100;
/** 4 parts, not all the same size; circle parts always add to 1, each at least 0.1 (anim review C1-26). */
const fourUnequal = (shape: PartitionShape): number[] => {
  if (shape === "circle") {
    const a = randInt(10, 18) / 100;
    const b = randInt(30, 40) / 100;
    return [a, b, a, 1 - 2 * a - b];
  }
  return [randInt(12, 32) / 100, randInt(42, 62) / 100];
};
// Round 2 (anim review C2-37): Q4 / Q5 take the OTHER count / name from Q1 / Q2,
// so every sitting asks for halves and fourths once each and never repeats a
// question. Q1 / Q2 leave their pick here; Q4 / Q5 read it (and clear it). When
// a generator runs alone (Module Test), the pick is random.
let lastCountFour: boolean | null = null;
let lastNameFour: boolean | null = null;
const opposite = (last: boolean | null): boolean => (last === null ? Math.random() < 0.5 : !last);

// Round 1 (anim review): follow-up names its choices ("a half or a fourth"), no
// untaught "a whole" (E1-26, E1-19); every question has a picture (C1-01); no
// prompt says its answer (C1-29, E1-29); answers vary.

/** Q1 — count the equal parts (halves or fourths, so the answer changes). */
export const halvesEqualCountQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const shape = pick(SHAPES);
  const four = Math.random() < 0.5;
  lastCountFour = four;
  return [
    {
      visual: four ? (
        <ShapePartition shape={shape} pattern="fourths-equal" cutStyle={pick(["plus", "x"] as const)} orientation={shape === "circle" ? pick([-90, 0, 45]) : undefined} width={130} height={130} />
      ) : (
        <ShapePartition shape={shape} pattern="halves-equal" orientation={shape === "square" ? pick(["v", "h", "diag"] as const) : pick([-90, 0, 45])} width={130} height={130} />
      ),
      difficulty,
      step: {
        kind: "number",
        prompt: "The parts are equal. How many parts?",
        hint: "Count the parts.",
        explain: `${four ? 4 : 2} equal parts.`,
        answer: four ? 4 : 2,
      },
    },
  ];
};

/** Q2 — name the part (halves or fourths, so the answer changes). */
export const halvesEqualNameQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const shape = pick(SHAPES);
  const four = Math.random() < 0.5;
  lastNameFour = four;
  return [
    {
      visual: <ShapePartition shape={shape} pattern={four ? "fourths-equal" : "halves-equal"} width={130} height={130} />,
      difficulty,
      step: choice(
        {
          prompt: "The parts are equal. What is each part?",
          hint: "Count the parts. 2 equal parts are halves. 4 are fourths.",
          explain: four ? "4 equal parts are fourths. Each part is a fourth." : "2 equal parts are halves. Each part is a half.",
        },
        four ? "A fourth" : "A half",
        [four ? "A half" : "A fourth"]
      ),
    },
  ];
};

/** Q3 — halves: same size or not (1 time in 3 they ARE halves, so "No" isn't always right). */
export const halvesUnequalQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const shape = pick(SHAPES);
  const skew = skewFraction();
  const same = Math.random() < 1 / 3;
  return [
    {
      visual: same ? (
        <ShapePartition shape={shape} pattern="halves-equal" width={130} height={130} />
      ) : (
        <ShapePartition shape={shape} pattern="halves-unequal" unequalFractions={shape === "circle" ? [skew, 1 - skew] : [skew]} width={130} height={130} />
      ),
      difficulty,
      step: choice(
        {
          prompt: "This shape has 2 parts. Are they halves?",
          hint: "Halves are the same size.",
          explain: same ? "Yes. The 2 parts are the same size." : "No. The 2 parts are not the same size.",
        },
        same ? "Yes. They are halves." : "No. They are not halves.",
        [same ? "No. They are not halves." : "Yes. They are halves."]
      ),
    },
  ];
};

/** Q4 — count the equal parts: the other count from Q1 (C2-37). */
export const fourthsEqualCountQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const shape = pick(SHAPES);
  const cutStyle: SquareCutStyle = pick(["plus", "x"]);
  const four = opposite(lastCountFour);
  lastCountFour = null;
  return [
    {
      visual: four ? (
        <ShapePartition shape={shape} pattern="fourths-equal" cutStyle={cutStyle} orientation={shape === "circle" ? pick([-90, 0, 45]) : undefined} width={130} height={130} />
      ) : (
        <ShapePartition shape={shape} pattern="halves-equal" orientation={shape === "square" ? pick(["v", "h", "diag"] as const) : pick([-90, 0, 45])} width={130} height={130} />
      ),
      difficulty,
      step: {
        kind: "number",
        prompt: "The parts are equal. How many parts?",
        hint: "Count the parts.",
        explain: `${four ? 4 : 2} equal parts.`,
        answer: four ? 4 : 2,
      },
    },
  ];
};

/** Q5 — name the part: the other name from Q2 (C2-37); the prompt no longer says "4 equal parts". */
export const fourthsEqualNameQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const shape = pick(SHAPES);
  const four = opposite(lastNameFour);
  lastNameFour = null;
  return [
    {
      visual: <ShapePartition shape={shape} pattern={four ? "fourths-equal" : "halves-equal"} width={130} height={130} />,
      difficulty,
      step: choice(
        {
          prompt: "The parts are equal. What is each part?",
          hint: "Count the parts. 2 equal parts are halves. 4 are fourths.",
          explain: four ? "4 equal parts are fourths. Each part is a fourth. We also say 4 quarters." : "2 equal parts are halves. Each part is a half.",
        },
        four ? "A fourth" : "A half",
        [four ? "A half" : "A fourth"]
      ),
    },
  ];
};

/** Q6 — fourths: same size or not (1 time in 3 they ARE fourths). Squares only; Q10 is circles (C2-45). */
export const fourthsUnequalQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const shape: PartitionShape = "square";
  const same = Math.random() < 1 / 3;
  return [
    {
      visual: same ? (
        <ShapePartition shape={shape} pattern="fourths-equal" width={130} height={130} />
      ) : (
        <ShapePartition shape={shape} pattern="fourths-unequal" unequalFractions={fourUnequal(shape)} width={130} height={130} />
      ),
      difficulty,
      step: choice(
        {
          prompt: "This shape has 4 parts. Are they fourths?",
          hint: "Fourths are 4 parts. Same size.",
          explain: same ? "Yes. The 4 parts are the same size." : "No. The 4 parts are not all the same size.",
        },
        same ? "Yes. They are fourths." : "No. They are not fourths.",
        [same ? "No. They are not fourths." : "Yes. They are fourths."]
      ),
    },
  ];
};

/** Q7 — two ways to cut fourths: both fourths, or only one (an off-center cut) — the prompt never says "equal" (C1-29, E1-29). */
export const fourthsPatternVarietyQuestion = (): TestQuestion[] => {
  const both = Math.random() < 0.5;
  const plus = both ? (
    <ShapePartition key="p" shape="square" pattern="fourths-equal" cutStyle="plus" width={110} height={110} />
  ) : (
    <ShapePartition key="p" shape="square" pattern="fourths-unequal" unequalFractions={[randInt(22, 32) / 100, randInt(60, 70) / 100]} width={110} height={110} />
  );
  const x = <ShapePartition key="x" shape="square" pattern="fourths-equal" cutStyle="x" width={110} height={110} />;
  return [
    {
      visual: <div style={{ display: "flex", gap: 16 }}>{Math.random() < 0.5 ? [plus, x] : [x, plus]}</div>,
      difficulty: "hard",
      step: choice(
        {
          // "has", not "cut into" (round 1 review E1-15); Practice "Same size?" asks it too (C1-16).
          prompt: "Two squares. Each one has 4 parts. Do both have fourths?",
          hint: "Fourths are 4 parts, all the same size. The cuts can be different.",
          explain: both ? "Yes. Both have 4 equal parts. Both have fourths." : "No. Only one has fourths. The other has big and small parts.",
        },
        both ? "Yes. Both have 4 equal parts." : "No. Only one has fourths.",
        [both ? "No. Only one has fourths." : "Yes. Both have 4 equal parts."]
      ),
    },
  ];
};

/** Q8 — compare: which is bigger. */
export const compareSizeQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const shape = pick(SHAPES);
  const bigger = Math.random() < 0.5;
  // The two pictures switch sides, so "the left one" is never the answer by habit.
  const pics = [<ShapePartition key="h" shape={shape} pattern="halves-equal" width={110} height={110} />, <ShapePartition key="f" shape={shape} pattern="fourths-equal" width={110} height={110} />];
  return [
    {
      visual: <div style={{ display: "flex", gap: 16 }}>{Math.random() < 0.5 ? pics : [pics[1], pics[0]]}</div>,
      difficulty,
      step: choice(
        {
          prompt: bigger ? "Two shapes, the same size. Which part is bigger?" : "Two shapes, the same size. Which part is smaller?",
          hint: "More parts make smaller parts.",
          explain: bigger ? "A half is bigger than a fourth." : "A fourth is smaller than a half.",
        },
        bigger ? "A half" : "A fourth",
        [bigger ? "A fourth" : "A half", "The same"]
      ),
    },
  ];
};

/** Q9 — typed, with a picture (C1-01, C1-28): how many fourths cover a half, or how many halves / fourths make the whole. */
export const compareWhyQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const ask = pick(["cover", "halves", "fourths"] as const);
  const prompt = ask === "cover" ? "How many fourths cover a half?" : ask === "halves" ? "How many halves make the whole square?" : "How many fourths make the whole square?";
  const answer = ask === "fourths" ? 4 : 2;
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 16 }}>
          <ShapePartition shape="square" pattern="halves-equal" width={110} height={110} label="a square cut into halves" />
          <ShapePartition shape="square" pattern="fourths-equal" width={110} height={110} label="a same-size square cut into fourths" />
        </div>
      ),
      difficulty,
      step: {
        kind: "number",
        prompt,
        // The Practice hints: which square to look at is said (round 1 review E1-14).
        hint: ask === "cover" ? "Put a fourth on the half. Put one more fourth on the half." : ask === "halves" ? "Look at the shape with halves. Count its parts." : "Look at the shape with fourths. Count its parts.",
        explain: ask === "cover" ? "2 fourths cover a half." : ask === "halves" ? "2 halves make the whole square." : "4 fourths make the whole square.",
        answer,
      },
    },
  ];
};

/** Q10 — the count-vs-same-size trap (E1-30): 4 parts, fourths or not (1 time in 3 they are). */
export const countVsEqualTrapQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  // Circles only, so it is never the same question as Q6 (squares) (C2-45).
  const shape: PartitionShape = "circle";
  const same = Math.random() < 1 / 3;
  return [
    {
      visual: same ? (
        <ShapePartition shape={shape} pattern="fourths-equal" width={130} height={130} />
      ) : (
        <ShapePartition shape={shape} pattern="fourths-unequal" unequalFractions={fourUnequal(shape)} width={130} height={130} />
      ),
      difficulty,
      step: choice(
        {
          prompt: "This shape has 4 parts. Are they fourths?",
          hint: "Count. Then look at how big each part is.",
          explain: same ? "Yes. 4 parts, all the same size. Fourths." : "No. The 4 parts are not all the same size.",
        },
        same ? "Yes. They are fourths." : "No. They are not fourths.",
        same ? ["No. They are not fourths.", "They are halves."] : ["Yes. They are fourths.", "They are halves."]
      ),
    },
  ];
};

export const partitioningShapesTest: Unit["test"] = {
  questions: [
    () => halvesEqualCountQuestion("easy"),
    () => halvesEqualNameQuestion("easy"),
    () => halvesUnequalQuestion("medium"),
    () => fourthsEqualCountQuestion("easy"),
    () => fourthsEqualNameQuestion("medium"),
    () => fourthsUnequalQuestion("medium"),
    fourthsPatternVarietyQuestion,
    () => compareSizeQuestion("medium"),
    () => compareWhyQuestion("hard"),
    () => countVsEqualTrapQuestion("hard"),
  ],
  passScore: 9,
};
