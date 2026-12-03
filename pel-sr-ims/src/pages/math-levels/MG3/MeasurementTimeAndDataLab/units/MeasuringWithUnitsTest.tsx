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

/** Clean, correct measurement — straightforward count. */
export const cleanCountQuestion = (range: "short" | "wide"): TestQuestion[] => {
  const length = range === "short" ? randInt(3, 6) : randInt(7, 12);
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

const IS_RIGHT = { yes: "Yes. It is right.", gaps: "No. There are gaps.", overlap: "No. Tiles are on top." };

/** "Is Sam right?" pick, drawn with Practice's tile picture (round 3 C3-09,
 *  2026-12-02). 1 time in 3 Sam is right, so "Yes" is sometimes the answer. */
function isCorrectQuestion(mode: "gaps" | "overlap"): TestQuestion[] {
  const length = randInt(5, 10);
  const samRight = randInt(1, 3) === 1;
  const shown = samRight ? length : tileLayout(length, mode === "gaps" ? "gapped" : "overlap", miscountFor(length)).tilesShown;
  const right = samRight ? IS_RIGHT.yes : IS_RIGHT[mode];
  return [
    {
      visual: <TileRow len={length} mode={samRight ? "clean" : mode} count={shown} numbered={shown} tone={mode === "gaps" ? "b" : "c"} />,
      difficulty: "medium",
      step: choice(
        {
          prompt: `Sam counted ${shown} tiles. Is the ribbon ${shown} tiles long?`,
          hint: "Look at the tiles. Are there gaps? Are some on top?",
          explain: samRight ? "Yes. The tiles are end to end. Sam is right." : mode === "gaps" ? "No. There are gaps. The count is wrong." : "No. Some tiles are on top. The count is wrong.",
        },
        right,
        Object.values(IS_RIGHT).filter((c) => c !== right)
      ),
    },
  ];
}

/** Gapped flaw: fewer tiles counted than the true length. Distractor
 *  targets the exact named misconception: just reporting the tiles-shown
 *  count instead of recognizing the gaps invalidate it. */
export const gappedMistakeQuestion = (ask: "trueLength" | "isCorrect"): TestQuestion[] => {
  if (ask === "isCorrect") return isCorrectQuestion("gaps");
  const length = randInt(5, 10);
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
export const overlapMistakeQuestion = (ask: "trueLength" | "isCorrect"): TestQuestion[] => {
  if (ask === "isCorrect") return isCorrectQuestion("overlap");
  const length = randInt(5, 10);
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
    () => cleanCountQuestion("short"),
    () => cleanCountQuestion("short"),
    () => cleanCountQuestion("wide"),
    () => cleanCountQuestion("wide"),
    () => gappedMistakeQuestion("isCorrect"),
    () => gappedMistakeQuestion("trueLength"),
    () => gappedMistakeQuestion("trueLength"),
    () => overlapMistakeQuestion("isCorrect"),
    () => overlapMistakeQuestion("trueLength"),
    () => overlapMistakeQuestion("trueLength"),
  ],
  passScore: 9,
};
