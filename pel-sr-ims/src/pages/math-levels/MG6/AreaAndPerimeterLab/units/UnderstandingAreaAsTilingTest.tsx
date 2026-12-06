import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still, yesNoSlots } from "../../../shared/anim/GeoCheck";
import { keyed } from "../../../shared/engine/noRepeat";
import { compareFrames, gapsFrames, gridFrames, partialFrames, shapeFrames, unevenRows, type GapKind } from "../diagrams/scenes1";
import type { RowSpec } from "../diagrams/apKit";

// ---------- Unit 1 Test: Cover a Shape with Squares ----------
// Self-contained (never imports the unit file). Plain words (no colors).
// No × yet (decision 1): every explanation adds the rows.
// 2026-12-05 (rule page Q4): the Yes / No question has a follow-up
// (`followUp`). Questions that show a covered R × Cn rectangle share one repeat
// key per size (`rectKey`), so a sitting never shows the same rectangle twice.
const rectKey = (R: number, Cn: number) => `ap-u1-rect|${R}|${Cn}`;

const plus = (c: number, r: number) => Array.from({ length: r }, () => c).join(" + ");

/** Area of a small covered rectangle (2–3 rows). */
export const smallAreaQuestion = (): TestQuestion[] => {
  const R = randInt(2, 3);
  const Cn = randInt(3, 6);
  const g = gridFrames(R, Cn);
  return keyed([{ visual: still(g.frames, g.at.ask, `A rectangle covered by ${R} rows of squares`), difficulty: "easy", step: { kind: "number", prompt: "What is the area?", hint: "", explain: `${plus(Cn, R)} = ${R * Cn} square units.`, answer: R * Cn, suffix: "square units" } }], rectKey(R, Cn));
};

/** Area of a bigger covered rectangle (4–6 rows, 6–10 in a row). */
export const bigAreaQuestion = (): TestQuestion[] => {
  const R = randInt(4, 6);
  const Cn = randInt(6, R >= 5 ? 8 : 10);
  const g = gridFrames(R, Cn);
  return keyed([{ visual: still(g.frames, g.at.ask, `A rectangle covered by ${R} rows of squares`), difficulty: "hard", step: { kind: "number", prompt: "What is the area?", hint: "", explain: `${plus(Cn, R)} = ${R * Cn} square units. Every square inside counts.`, answer: R * Cn, suffix: "square units" } }], rectKey(R, Cn));
};

/** Squares in one row. */
export const oneRowQuestion = (): TestQuestion[] => {
  const R = randInt(2, 5);
  let Cn = randInt(3, 8);
  if (Cn === R) Cn += 1;
  const g = gridFrames(R, Cn);
  return [{ visual: still(g.frames, g.at.ask, "A rectangle covered by squares"), difficulty: "easy", step: { kind: "number", prompt: "How many squares are in one row?", hint: "", explain: `${Cn} in each row. A row goes across.`, answer: Cn } }];
};

/** No picture: rows of squares, the area. */
export const wordsAreaQuestion = (): TestQuestion[] => {
  const R = randInt(2, 6);
  const Cn = randInt(3, R >= 5 ? 6 : 9);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `Squares cover a rectangle. It has ${R} rows. Each row has ${Cn} squares. What is the area?`, hint: "", explain: `${plus(Cn, R)} = ${R * Cn} square units.`, answer: R * Cn, suffix: "square units" },
    },
  ];
};

/** Only marks drawn: the area. */
export const partialQuestion = (): TestQuestion[] => {
  const R = randInt(2, 5);
  let Cn = randInt(3, 8);
  if (Cn === R) Cn += 1;
  const p = partialFrames(R, Cn);
  return [{ visual: still(p.frames, p.at.ask, "A rectangle with marks on the top and the side"), difficulty: "medium", step: { kind: "number", prompt: "This rectangle has only a few marks. How many unit squares cover it?", hint: "", explain: `${Cn} in each row, ${R} rows. ${plus(Cn, R)} = ${R * Cn}.`, answer: R * Cn } }];
};

/**
 * Laid right (Yes) or a gap / an overlap (No). `right` decides the answer.
 * Follow-up (rule page Q4): how many squares cover the rectangle with no gaps
 * and no overlaps. It reads the same after a Yes or a No (the picture always
 * has R × Cn squares), so it does not tell which was right.
 */
export const gapsQuestion = (right: boolean): TestQuestion[] => {
  const kind: GapKind = right ? "right" : pick(["gap", "overlap"] as GapKind[]);
  const R = randInt(2, 4);
  const Cn = randInt(3, 6);
  const g = gapsFrames(R, Cn, kind, "");
  return keyed([
    {
      visual: still(g.frames, g.at.ask, "Squares on a rectangle"),
      difficulty: "medium",
      step: choice({ prompt: "Do the squares cover it with no gaps and no overlaps?", hint: "", explain: right ? "Yes. No gaps and no overlaps." : kind === "gap" ? "No. There is a gap." : "No. Two squares overlap." }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
      followUp: {
        kind: "number",
        prompt: "With no gaps and no overlaps, how many squares cover the rectangle?",
        hint: "",
        explain: `${R} rows of ${Cn}: ${plus(Cn, R)} = ${R * Cn} squares.`,
        answer: R * Cn,
        suffix: "squares",
      },
    },
  ], rectKey(R, Cn));
};

/** Pick the area: only the edge and "add the two sides" are the traps. */
export const edgeTrapQuestion = (): TestQuestion[] => {
  const R = randInt(3, 5);
  const Cn = randInt(4, 7);
  const g = gridFrames(R, Cn);
  const edge = 2 * Cn + 2 * (R - 2);
  return keyed([
    {
      visual: still(g.frames, g.at.ask, `A rectangle covered by ${R} rows of squares`),
      difficulty: "hard",
      // Distractors: only the edge squares (the middle forgotten); the two sides added.
      step: choice({ prompt: "What is the area?", hint: "", explain: `${plus(Cn, R)} = ${R * Cn}. The middle squares count too.` }, `${R * Cn} square units`, [`${edge} square units`, `${R + Cn} square units`]),
    },
  ], rectKey(R, Cn));
};

/** Which shape has more area: A, B or the same (a third each). */
export const compareQuestion = (): TestQuestion[] => {
  const want = pick(["A", "B", "Same"] as const);
  const R = randInt(2, 4);
  const Cn = randInt(3, 6);
  const tA = R * Cn;
  const diff = Math.min(randInt(1, 3), tA - 5);
  const tB = want === "Same" ? tA : want === "A" ? tA - diff : tA + diff;
  const rect: RowSpec[] = Array.from({ length: R }, () => ({ c0: 0, n: Cn }));
  const other = unevenRows(tB, Math.min(5, Math.max(R + 1, Math.ceil(tB / 6)), tB - 1));
  const swap = Math.random() < 0.5;
  const tL = swap ? tB : tA;
  const tR = swap ? tA : tB;
  const f = compareFrames(swap ? other : rect, swap ? rect : other);
  const ans = tL === tR ? "The same" : tL > tR ? "A" : "B";
  const opts = ["A", "B", "The same"];
  return [
    {
      visual: still(f.frames, f.at.ask, "Shape A and shape B"),
      difficulty: "hard",
      // The trap: picking the shape that LOOKS bigger (longer or taller).
      step: { kind: "choice", prompt: "Which has more area, or are they the same?", hint: "", explain: `A is ${tL} square units. B is ${tR} square units.`, choices: opts, correct: opts.indexOf(ans) },
    },
  ];
};

/** Rows of different sizes: the area. */
export const shapeQuestion = (): TestQuestion[] => {
  const nRows = randInt(3, 5);
  const total = randInt(nRows * 2 + 1, Math.min(nRows * 7, 30));
  const rows = shuffle(unevenRows(total, nRows));
  const f = shapeFrames(rows, { ask: "" });
  return [{ visual: still(f.frames, f.at.ask, "A shape covered by squares"), difficulty: "hard", step: { kind: "number", prompt: "What is the area of this shape?", hint: "", explain: `${rows.map((r) => r.n).join(" + ")} = ${total} square units.`, answer: total, suffix: "square units" } }];
};

// Which of the two Yes / No slots is Yes is drawn again each sitting.
const yn = yesNoSlots(2);

export const understandingAreaAsTilingTest: Unit["test"] = {
  questions: [
    () => smallAreaQuestion(),
    () => oneRowQuestion(),
    () => gapsQuestion(yn(0)),
    () => wordsAreaQuestion(),
    () => partialQuestion(),
    () => edgeTrapQuestion(),
    () => compareQuestion(),
    () => gapsQuestion(yn(1)),
    () => shapeQuestion(),
    () => bigAreaQuestion(),
  ],
  passScore: 9,
};
