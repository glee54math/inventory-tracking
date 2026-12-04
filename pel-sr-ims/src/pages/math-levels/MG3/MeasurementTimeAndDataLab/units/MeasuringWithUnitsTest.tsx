import { FixedTiles, TileRow, tileLayout } from "../diagrams";
import { randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Measure with Tiles ----------
// Words (MG3 round 1, 2026-12-02): "tiles", "end to end", "on top" (not unit
// tiles / overlap / classmate); short sentences; plain (no colors).
// 10 single-question generators, self-contained (not imported from
// MeasuringWithUnits.tsx). Exported individually so ModuleTest.tsx can draw
// a cumulative sample from this unit's own question shapes.
//
// SCOPE BOUNDARY (1.MD.2 stops at whole-number-of-units lengths): every
// generator below only ever produces an integer `length` — there is no
// "lands between two unit marks" / fractional-length scenario anywhere in
// this file, by construction (tileLayout always divides a whole-number span
// into whole tiles). That's a 3rd-grade skill (3.MD.4), out of scope here.

// Round 1 C1-07 (2026-12-03): every generator takes a length band, and each call
// in one sitting gets its own band (short 3–4 / 5–6, wide 7–9 / 10–12, gaps and
// on top 5–7 / 8–10), so a sitting can't repeat a question.

/** Clean, correct measurement — straightforward count. */
export const cleanCountQuestion = (range: "short" | "wide", lo = range === "short" ? 3 : 7, hi = range === "short" ? 6 : 12): TestQuestion[] => {
  const length = randInt(lo, hi);
  return [
    {
      // Round 3 C3-09: the same tile picture as Practice, not numbered (the count is the answer).
      visual: <TileRow len={length} mode="clean" count={length} tone="a" />,
      difficulty: range === "short" ? "easy" : "medium",
      step: { kind: "number", prompt: "The tiles are end to end. How many tiles long is the ribbon?", hint: "Count each tile one time.", explain: `There are ${length} tiles. The ribbon is ${length} tiles long.`, answer: length },
    },
  ];
};

/** 2 tiles off when the ribbon is 7 or more, so the mistake is easy to see
 *  (round 3 C3-03, 2026-12-02). */
const miscountFor = (length: number) => (length >= 7 ? 2 : randInt(1, 2));

// Round 1 C1-12 / E1-09 (2026-12-03): Practice's question and buttons, so "Yes"
// means the same thing on the Test ("Yes, gaps" = Sam made a mistake).
const MISTAKE_CHOICES = { gaps: "Yes, gaps", overlap: "Yes, tiles on top", none: "No, Sam is right." };

/** "Did Sam make a mistake?" pick, drawn with Practice's tile picture (round 3
 *  C3-09, 2026-12-02), in one plain color (round 1 C1-12: the color doesn't hint
 *  the kind of mistake). 1 time in 3 Sam is right. */
function isCorrectQuestion(mode: "gaps" | "overlap", lo = 5, hi = 10): TestQuestion[] {
  const length = randInt(lo, hi);
  const samRight = randInt(1, 3) === 1;
  const shown = samRight ? length : tileLayout(length, mode === "gaps" ? "gapped" : "overlap", miscountFor(length)).tilesShown;
  const right = samRight ? MISTAKE_CHOICES.none : MISTAKE_CHOICES[mode];
  return [
    {
      visual: <TileRow len={length} mode={samRight ? "clean" : mode} count={shown} numbered={shown} tone="a" />,
      difficulty: "medium",
      step: choice(
        {
          prompt: `Sam put down these tiles. Sam counted ${shown}. Did Sam make a mistake?`,
          hint: "Look at the tiles. Are there gaps? Are some on top?",
          explain: samRight ? "No. The tiles are end to end. Sam is right." : mode === "gaps" ? "Yes. There are gaps. The count is wrong." : "Yes. Some tiles are on top. The count is wrong.",
        },
        right,
        Object.values(MISTAKE_CHOICES).filter((c) => c !== right)
      ),
    },
  ];
}

/** Gapped flaw: fewer tiles counted than the true length. Distractor
 *  targets the exact named misconception: just reporting the tiles-shown
 *  count instead of recognizing the gaps invalidate it. */
export const gappedMistakeQuestion = (ask: "trueLength" | "isCorrect", lo = 5, hi = 10): TestQuestion[] => {
  if (ask === "isCorrect") return isCorrectQuestion("gaps", lo, hi);
  const length = randInt(lo, hi);
  const { tilesShown } = tileLayout(length, "gapped", miscountFor(length));
  // Round 2 C2-01: the end-to-end row is drawn under Sam's tiles (not numbered),
  // so the true length can be counted from the picture.
  return [
    {
      visual: <FixedTiles len={length} mode="gaps" count={tilesShown} showFixed tone="b" />,
      difficulty: "hard",
      step: {
        kind: "number",
        prompt: `These tiles have gaps. Sam counted ${tilesShown}. End to end, how many tiles long is the ribbon?`,
        hint: "Count the tiles that are end to end.",
        explain: `End to end, the ribbon is ${length} tiles long. That is more than ${tilesShown}.`,
        answer: length,
      },
    },
  ];
};

/** Overlap flaw: more tiles counted than the true length. */
export const overlapMistakeQuestion = (ask: "trueLength" | "isCorrect", lo = 5, hi = 10): TestQuestion[] => {
  if (ask === "isCorrect") return isCorrectQuestion("overlap", lo, hi);
  const length = randInt(lo, hi);
  const { tilesShown } = tileLayout(length, "overlap", miscountFor(length));
  return [
    {
      visual: <FixedTiles len={length} mode="overlap" count={tilesShown} showFixed tone="c" />,
      difficulty: "hard",
      step: {
        kind: "number",
        prompt: `Some tiles are on top. Sam counted ${tilesShown}. End to end, how many tiles long is the ribbon?`,
        hint: "Count the tiles that are end to end.",
        explain: `End to end, the ribbon is ${length} tiles long. That is less than ${tilesShown}.`,
        answer: length,
      },
    },
  ];
};

export const measuringWithUnitsTest: Unit["test"] = {
  questions: [
    () => cleanCountQuestion("short", 3, 4),
    () => cleanCountQuestion("short", 5, 6),
    () => cleanCountQuestion("wide", 7, 9),
    () => cleanCountQuestion("wide", 10, 12),
    // The two "Did Sam make a mistake?" picks get their own bands too: when Sam is right, both look the same.
    () => gappedMistakeQuestion("isCorrect", 5, 7),
    () => gappedMistakeQuestion("trueLength", 5, 7),
    () => gappedMistakeQuestion("trueLength", 8, 10),
    () => overlapMistakeQuestion("isCorrect", 8, 10),
    () => overlapMistakeQuestion("trueLength", 5, 7),
    () => overlapMistakeQuestion("trueLength", 8, 10),
  ],
  passScore: 9,
};
