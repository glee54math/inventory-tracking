import { CompositeShape, LoosePiece, COMPOSITE_TARGET_NAME, COMPOSITE_PIECES_LABEL, COMPOSITE_FAMILY, COMPOSITE_PIECE, COMPOSITE_PAIR, ALL_COMPOSITES, TWO_PIECE, PIECE_PLURAL, outsideSides, buildMatch, type CompositeKind, type PieceKind } from "../diagrams/CompositeShape";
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
// The rectangular prism joins the solids (round 1 review C1-13).
const ALL_SOLID_KINDS: SolidKind[] = ["cube", "cone", "cylinder", "sphere", "prism"];
const BOTTOM_SOLIDS: SolidKind[] = ["cube", "cylinder", "prism"];

// Round 2 (anim review C2-43): Q4 and Q5 never reuse the made shape Q1 or Q3
// drew in this sitting (Q1's answer would give theirs away). Q1 / Q3 leave
// their shape here; Q1 starts a new sitting. A generator run alone (Module
// Test) just avoids nothing.
const usedThisSitting = new Set<CompositeKind>();
const fresh = (pool: CompositeKind[]) => {
  const left = pool.filter((k) => !usedThisSitting.has(k));
  return pick(left.length ? left : pool);
};

/** The 2 pieces of a made shape (2-piece shapes and the half circles). */
const piecesOf = (k: CompositeKind): string[] => (COMPOSITE_PAIR[k] ? [...COMPOSITE_PAIR[k]!] : COMPOSITE_PIECE[k] ? Array(COMPOSITE_PIECE[k]!.n).fill(COMPOSITE_PIECE[k]!.kind) : []);
/**
 * A square is a rectangle too (the lab's rule, C1-06), so a label is TRUE for a made shape when it
 * names its pieces with any square called a rectangle: "2 rectangles" for 2 squares, "A rectangle
 * and a triangle" for the house (round 1 review C1-08). Such a label is never a wrong choice.
 */
export const trueUnderSquareRule = (right: CompositeKind, other: CompositeKind): boolean => {
  const a = piecesOf(right);
  const b = piecesOf(other);
  if (a.length !== b.length || a.length !== 2) return false;
  const fits = (want: string, got: string) => want === got || (want === "square" && got === "rectangle");
  return (fits(a[0], b[0]) && fits(a[1], b[1])) || (fits(a[0], b[1]) && fits(a[1], b[0]));
};
const isDifferent = (k: CompositeKind) => COMPOSITE_FAMILY[k] === "different-combo";

/** True when the pair this made shape is built from would also fill `kind`'s outline (the Practice build accepts it). */
const alsoFills = (kind: CompositeKind, other: CompositeKind): boolean => {
  const pair = COMPOSITE_PAIR[other];
  return !!pair && !!buildMatch(kind, pair[0], pair[1]);
};
/** Wrong-label pool for Q1 / Q3: the 2-part shapes plus the 2 half circles (a "2 same shapes" label that never fills a straight outline). */
const LABEL_POOL: CompositeKind[] = [...TWO_PIECE, "circle-from-2-halves"];

/**
 * 2 wrong labels, each false for `kind` (C1-08). For a made shape of 2 different shapes, one wrong
 * label also names 2 different shapes, so the answer is never the only such button (C1-11); for 2
 * same shapes, one wrong label also names 2 same shapes. Round 3 review C3-01: no wrong label is a
 * pair the Practice build accepts for this outline (2 triangles also make the squares rectangle).
 */
const distinctLabels = (kind: CompositeKind, pool: CompositeKind[]) => {
  const ok = shuffle(pool.filter((k) => COMPOSITE_PIECES_LABEL[k] !== COMPOSITE_PIECES_LABEL[kind] && !trueUnderSquareRule(kind, k) && !alsoFills(kind, k)));
  const firstPick = isDifferent(kind) ? ok.find(isDifferent) : ok.find((k) => !isDifferent(k));
  const ordered = firstPick ? [firstPick, ...ok.filter((k) => k !== firstPick)] : ok;
  return ordered
    .map((k) => COMPOSITE_PIECES_LABEL[k])
    .filter((l, i, a) => a.indexOf(l) === i)
    .slice(0, 2);
};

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
          // Round 3 review C3-01: ask about the parts drawn, not "what can make it" (2 ways can).
          prompt: `Look at the line inside. What are the 2 parts?`,
          hint: kind === "circle-from-2-halves" ? "Look at one part. It is half of a circle." : "Look at one part. Count its sides. Then look at the other part.",
          explain: `The parts are ${COMPOSITE_PIECES_LABEL[kind][0].toLowerCase()}${COMPOSITE_PIECES_LABEL[kind].slice(1)}.`,
        },
        COMPOSITE_PIECES_LABEL[kind],
        distinctLabels(kind, LABEL_POOL)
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
          // Round 3 review C3-01: ask about the parts drawn, not "what can make it" (2 ways can).
          prompt: `Look at the line inside. What are the 2 parts?`,
          hint: kind === "circle-from-2-halves" ? "Look at one part. It is half of a circle." : "Look at one part. Count its sides. Then look at the other part.",
          explain: `The parts are ${COMPOSITE_PIECES_LABEL[kind][0].toLowerCase()}${COMPOSITE_PIECES_LABEL[kind].slice(1)}.`,
        },
        COMPOSITE_PIECES_LABEL[kind],
        distinctLabels(kind, LABEL_POOL)
      ),
    },
  ];
};

/** Q4 — are the 2 parts the same shape? (Any 2-piece shape, so Yes and No both happen.) */
export const differentComboSameOrDifferentQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  // No square and rectangle here: "Are the 2 parts the same shape?" is arguable when a square is a
  // rectangle too (round 1 review C1-08).
  const kind = fresh(TWO_PIECE.filter((k) => k !== "rect-from-square-rectangle"));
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
          explain: same ? "Yes. Both parts are the same shape." : `No. ${COMPOSITE_PIECES_LABEL[kind]}. They are not the same.`,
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
          // A statement, not the question again; "No." names the shapes on screen first (round 1 review E1-11).
          hint: "Put them on the shape. Look for gaps.",
          explain: yes ? `Yes. ${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.` : `No. These 2 do not fit. ${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.`,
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
          // Which one is turned is said, not "This one" (round 1 review E1-12).
          prompt: "Look at both. One is turned. Are they the same shape?",
          hint: "Turning does not change the sides. Look at the sides.",
          explain: same ? "Yes. It is only turned. It is the same shape." : `No. It is a different shape. It has 4 outside sides. The ${firstName} has 5.`,
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
    },
  ];
};

// Round 1 review C1-12: Q9 never draws Q8's tower in the same sitting (Q8's answer would be half of
// Q9's). Q8 leaves its tower here; Q9 reads and clears it. Run alone (Module Test), Q9 avoids nothing.
let lastTower: string | null = null;
const towerKey = (b: SolidKind, t: SolidKind) => `${b}|${t}`;

/** Q8 — which solid is on top. */
export const solidCountQuestion = (difficulty: "easy" | "medium"): TestQuestion[] => {
  const b = pick(BOTTOM_SOLIDS);
  const t = pick(ALL_SOLID_KINDS.filter((k) => k !== b));
  lastTower = towerKey(b, t);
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
  let b = pick(BOTTOM_SOLIDS);
  let t = pick(ALL_SOLID_KINDS.filter((k) => k !== b));
  for (let i = 0; i < 30 && lastTower === towerKey(b, t); i++) {
    b = pick(BOTTOM_SOLIDS);
    t = pick(ALL_SOLID_KINDS.filter((k) => k !== b));
  }
  lastTower = null;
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
