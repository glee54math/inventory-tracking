import { CompositeShape, LoosePiece, COMPOSITE_TARGET_NAME, COMPOSITE_PIECES_LABEL, COMPOSITE_FAMILY, COMPOSITE_PIECE, COMPOSITE_PAIR, ALL_COMPOSITES, TWO_PIECE, PIECE_PLURAL, outsideSides, type CompositeKind, type PieceKind } from "../diagrams/CompositeShape";
import { SolidTower, SOLID_NAMES, type SolidKind } from "../diagrams/SolidIcon";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Build Shapes (grade-1 English, 2026-12-02) ----------
// 10 single-question generators across the 4 Practice buckets. Self-contained
// (not importing from ComposingShapes.tsx). Exported so ModuleTest.tsx can
// reuse them.
// Round 1 (anim review): only taught shapes (no half / quarter circles: E1-03);
// every question has a picture (C1-01, E1-04); no two questions in a sitting
// share a picture and answer (C1-20: Q1 two pieces, Q2 three or four pieces,
// Q3 mixed pieces, Q5 a different kind of question); a tower's bottom is a
// cube or cylinder (C1-22); answers vary.

const TWO_SAME: CompositeKind[] = ALL_COMPOSITES.filter((k) => COMPOSITE_FAMILY[k] === "same-repeated");
const MANY_SAME: CompositeKind[] = ALL_COMPOSITES.filter((k) => COMPOSITE_FAMILY[k] === "same-many");
const DIFFERENT_COMBO: CompositeKind[] = ALL_COMPOSITES.filter((k) => COMPOSITE_FAMILY[k] === "different-combo");
const ALL_SOLID_KINDS: SolidKind[] = ["cube", "cone", "cylinder", "sphere"];
const BOTTOM_SOLIDS: SolidKind[] = ["cube", "cylinder"];

// Round 2 (anim review C2-43): Q4 and Q5 never reuse the made shape Q1 or Q3
// drew in this sitting (Q1's answer would give theirs away). Q1 / Q3 leave
// their shape here; Q1 starts a new sitting. A generator run alone (Module
// Test) just avoids nothing.
const usedThisSitting = new Set<CompositeKind>();
const fresh = (pool: CompositeKind[]) => {
  const left = pool.filter((k) => !usedThisSitting.has(k));
  return pick(left.length ? left : pool);
};

const distinctLabels = (kind: CompositeKind, pool: CompositeKind[]) =>
  shuffle(pool.filter((k) => COMPOSITE_PIECES_LABEL[k] !== COMPOSITE_PIECES_LABEL[kind]))
    .map((k) => COMPOSITE_PIECES_LABEL[k])
    .filter((l, i, a) => a.indexOf(l) === i)
    .slice(0, 2);

/** Q1 — 2 same pieces: which two shapes make it. */
export const sameRepeatedPiecesQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const kind = pick(TWO_SAME);
  usedThisSitting.clear();
  usedThisSitting.add(kind);
  const target = COMPOSITE_TARGET_NAME[kind];
  return [
    {
      visual: <CompositeShape kind={kind} width={150} height={120} />,
      difficulty,
      step: choice(
        {
          prompt: `Which two shapes make this ${target}?`,
          hint: "Look at the line inside. It shows the 2 parts.",
          explain: `${COMPOSITE_PIECES_LABEL[kind]} make this ${target}.`,
        },
        COMPOSITE_PIECES_LABEL[kind],
        distinctLabels(kind, TWO_PIECE)
      ),
    },
  ];
};

/** Q2 — 3 or 4 same pieces: how many (typed). */
export const sameRepeatedSingularQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  // Pick the count first (3 or 4, 50/50), then a shape with that count (anim review round 3, C3-54).
  const counts = [...new Set(MANY_SAME.map((k) => COMPOSITE_PIECE[k]!.n))];
  const n = pick(counts);
  const kind = pick(MANY_SAME.filter((k) => COMPOSITE_PIECE[k]!.n === n));
  const piece = COMPOSITE_PIECE[kind]!;
  const plural = PIECE_PLURAL[piece.kind];
  return [
    {
      visual: <CompositeShape kind={kind} width={170} height={130} />,
      difficulty,
      step: {
        kind: "number",
        prompt: `How many ${plural} make this ${COMPOSITE_TARGET_NAME[kind]}?`,
        hint: "Count the parts. Touch each one.",
        explain: `${piece.n} ${plural}.`,
        answer: piece.n,
      },
    },
  ];
};

/** Q3 — mixed pieces: which two shapes make it. */
export const differentComboPiecesQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const kind = pick(DIFFERENT_COMBO);
  usedThisSitting.add(kind);
  const target = COMPOSITE_TARGET_NAME[kind];
  return [
    {
      visual: <CompositeShape kind={kind} width={160} height={140} />,
      difficulty,
      step: choice(
        {
          prompt: `Which two shapes make this ${target}?`,
          hint: "Look at the line inside. It shows the 2 parts.",
          explain: `${COMPOSITE_PIECES_LABEL[kind]} make this ${target}.`,
        },
        COMPOSITE_PIECES_LABEL[kind],
        distinctLabels(kind, TWO_PIECE)
      ),
    },
  ];
};

/** Q4 — are the 2 parts the same shape? (Any 2-piece shape, so Yes and No both happen.) */
export const differentComboSameOrDifferentQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const kind = fresh(TWO_PIECE);
  usedThisSitting.add(kind);
  const same = COMPOSITE_FAMILY[kind] === "same-repeated";
  return [
    {
      visual: <CompositeShape kind={kind} width={160} height={130} />,
      difficulty,
      step: choice(
        {
          prompt: "Are the 2 parts the same shape?",
          hint: "Look at one part. Then look at the other part.",
          explain: same ? "Yes. Both parts are the same shape." : `No. ${COMPOSITE_PIECES_LABEL[kind]}.`,
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
    },
  ];
};

function noPair(kind: CompositeKind): [PieceKind | "circle", PieceKind | "circle"] {
  const t = COMPOSITE_TARGET_NAME[kind];
  if (t === "rectangle") return pick([["square", "triangle"], ["circle", "square"]] as [PieceKind | "circle", PieceKind | "circle"][]);
  if (t === "square") return pick([["rectangle", "triangle"], ["circle", "triangle"]] as [PieceKind | "circle", PieceKind | "circle"][]);
  return pick([["square", "square"], ["circle", "triangle"]] as [PieceKind | "circle", PieceKind | "circle"][]);
}

/** Q5 — can these 2 shapes make it? (The outline only, 2 loose shapes; Yes or No 50/50.) */
export const decomposeQuestion = (difficulty: "easy" | "medium" | "hard"): TestQuestion[] => {
  const kind = fresh(TWO_PIECE);
  const yes = Math.random() < 0.5;
  const pair = yes ? COMPOSITE_PAIR[kind]! : noPair(kind);
  // The long rectangle is made of LONG triangles (C2-42a).
  const loose = (p: PieceKind | "circle") => (kind === "rect-from-triangles" && p === "triangle" ? "wideTriangle" : p);
  const target = COMPOSITE_TARGET_NAME[kind];
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <CompositeShape kind={kind} width={160} height={130} noInside />
          <div style={{ display: "flex", gap: 6 }}>
            <LoosePiece kind={loose(pair[0])} />
            <LoosePiece kind={loose(pair[1])} />
          </div>
        </div>
      ),
      difficulty,
      step: choice(
        {
          prompt: `Can these 2 shapes make the ${target}?`,
          hint: "Can they fill it with no gaps?",
          explain: yes ? `Yes. ${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.` : `No. ${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.`,
        },
        yes ? "Yes" : "No",
        [yes ? "No" : "Yes"]
      ),
    },
  ];
};

/** Q6 — the same rectangle 2 ways, or 2 different rectangles (a picture, not a rule: C1-01, E1-04). */
export const twoPathsTrueFalseQuestion = (): TestQuestion[] => {
  const same = Math.random() < 0.5;
  // Different: a square and a rectangle make a longer rectangle (2 pieces too, so "a different number of
  // pieces means No" never works: C2-43).
  const right: CompositeKind = same ? "rect-from-triangles" : "rect-from-square-rectangle";
  const left: CompositeKind = "rect-from-squares";
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <CompositeShape kind={left} width={140} height={90} />
          <CompositeShape kind={right} width={same ? 140 : 190} height={90} />
        </div>
      ),
      difficulty: "medium",
      step: choice(
        {
          prompt: "Look at both. Are they the same rectangle?",
          hint: "Look at the outside, not the lines inside.",
          explain: same ? "Yes. The same outside. 2 squares or 2 triangles make it." : "No. One is longer. They are not the same rectangle.",
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
    },
  ];
};

/** Q7 — a made shape and the same one turned, or a different one: the same shape? (A picture, not a rule.) */
export const rotatedCompositeTrueFalseQuestion = (): TestQuestion[] => {
  const same = Math.random() < 0.5;
  const first: CompositeKind = pick(["house-square-triangle", "tallhouse-rectangle-triangle"]);
  // "No" is a shape with a different number of outside sides, not a taller house: size does not change a
  // shape (Unit 1), so a tall house is not "a new shape" (anim review round 2, C2-38).
  const second: CompositeKind = same ? first : pick(["rect-from-squares", "square-from-triangles"]);
  const firstName = COMPOSITE_TARGET_NAME[first];
  const turn = pick([90, 180, 270]);
  return [
    {
      visual: (
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <CompositeShape kind={first} width={130} height={130} />
          <div style={{ transform: `rotate(${turn}deg)` }}>
            <CompositeShape kind={second} width={130} height={130} label="a turned shape" />
          </div>
        </div>
      ),
      difficulty: "hard",
      step: choice(
        {
          prompt: "This one is turned. Is it the same shape?",
          hint: "Turning does not change the sides. Look at the sides.",
          explain: same ? "Yes. It is only turned. It is the same shape." : `No. It is a different shape. It has 4 outside sides. The ${firstName} has 5.`,
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
    },
  ];
};

/** Q8 — which solid is on top. */
export const solidCountQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const b = pick(BOTTOM_SOLIDS);
  const t = pick(ALL_SOLID_KINDS.filter((k) => k !== b));
  return [
    {
      visual: <SolidTower solids={[b, t]} />,
      difficulty,
      step: choice(
        {
          prompt: "Which solid is on top?",
          hint: "Look at the top part.",
          explain: `A ${SOLID_NAMES[t]} is on top.`,
        },
        `A ${SOLID_NAMES[t]}`,
        shuffle(ALL_SOLID_KINDS.filter((k) => k !== t)).slice(0, 2).map((k) => `A ${SOLID_NAMES[k]}`)
      ),
    },
  ];
};

/** Q9 — which two solids make the tower. */
export const solidWhichTwoQuestion = (difficulty: "medium" | "hard"): TestQuestion[] => {
  const b = pick(BOTTOM_SOLIDS);
  const t = pick(ALL_SOLID_KINDS.filter((k) => k !== b));
  const correctLabel = `A ${SOLID_NAMES[b]} and a ${SOLID_NAMES[t]}`;
  const seenSets = new Set<string>([[b, t].sort().join("|")]);
  const otherPairs = shuffle(ALL_SOLID_KINDS.flatMap((a) => ALL_SOLID_KINDS.filter((x) => x !== a).map((x) => [a, x] as [SolidKind, SolidKind]))).filter(([a, x]) => {
    const key = [a, x].sort().join("|");
    if (seenSets.has(key)) return false;
    seenSets.add(key);
    return true;
  });
  const distractorLabels = otherPairs.slice(0, 2).map(([a, x]) => `A ${SOLID_NAMES[a]} and a ${SOLID_NAMES[x]}`);
  return [
    {
      visual: <SolidTower solids={[b, t]} />,
      difficulty,
      step: choice(
        {
          prompt: "Which 2 solids make this tower?",
          hint: "Look at the bottom. Then look at the top.",
          explain: `${correctLabel} make the tower.`,
        },
        correctLabel,
        distractorLabels
      ),
    },
  ];
};

/** Q10 — count the outside sides of a made shape (typed; practiced in "Mixed pieces" and "Can they make it?"). */
export const composeDecomposeVocabQuestion = (): TestQuestion[] => {
  const kind = pick(["rect-from-squares", "square-from-triangles", "house-square-triangle", "tallhouse-rectangle-triangle"] as CompositeKind[]);
  const sides = outsideSides(kind);
  return [
    {
      visual: <CompositeShape kind={kind} width={160} height={140} />,
      difficulty: "medium",
      step: {
        kind: "number",
        prompt: "How many outside sides does this shape have?",
        hint: "Count only the outside sides. Go around the shape.",
        explain: `${sides} outside sides.`,
        answer: sides,
      },
    },
  ];
};

export const composingShapesTest: Unit["test"] = {
  questions: [
    () => sameRepeatedPiecesQuestion("easy"),
    () => sameRepeatedSingularQuestion("medium"),
    () => differentComboPiecesQuestion("medium"),
    () => differentComboSameOrDifferentQuestion("easy"),
    () => decomposeQuestion("medium"),
    twoPathsTrueFalseQuestion,
    rotatedCompositeTrueFalseQuestion,
    () => solidCountQuestion("easy"),
    () => solidWhichTwoQuestion("hard"),
    composeDecomposeVocabQuestion,
  ],
  passScore: 9,
};
