import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { makeSymShape, nearMissLine, type SymGroup } from "../lib/unit5Gen";
import { candidateFolds, isSymmetryLine, symmetryLines } from "../lib/geometry";
import { LETTER_LIST, LETTER_SHAPES, allLinesFrames, foldFrames } from "../diagrams/scenes5";
import { newSymDraw, symDrawSpec } from "../diagrams/symDraw";
import { drawTest } from "../diagrams/drawSteps";
import { distinctTest, keyed, yesNoStep, type Sitting } from "./testKit";

// ---------- Unit 5 Test: Lines of Symmetry (4.G.3) ----------
// Rebuilt 2026-12-17 (round 1: groups drawn per sitting, near-miss folds on
// squares). 10 questions; pictures never show a fold; every Yes /
// No has a follow-up; Yes / No slots half and half; no repeats. Self-contained.

export const key = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");

/** A group not yet used by this kind in this sitting (round 1, C1-03: the answers spread). */
const groupFor = (s: Sitting, kind: string, groups: SymGroup[]): SymGroup => {
  const left = groups.filter((g) => !s.taken.has(`${kind}:${g}`));
  const g = pick(left.length ? left : groups);
  s.taken.add(`${kind}:${g}`);
  return g;
};

/**
 * Is the dashed line a line of symmetry? Then how many lines in all. The
 * shape's group is drawn per sitting (1 line, 2 or more, or none after a No),
 * so the follow-up count changes (C1-03).
 */
export const foldQ = (s: Sitting, slot: number): TestQuestion[] => {
  const yes = s.yes(slot);
  // (a No draws "none" twice as often, so no count is above about 40%)
  const group = groupFor(s, "fold", yes ? ["one", "many"] : ["one", "many", "none", "none"]);
  const sp = makeSymShape(group, { nearMiss: !yes });
  const lines = symmetryLines(sp.pts);
  const line = yes ? pick(lines) : nearMissLine(sp);
  const f = foldFrames(sp.pts, line);
  return keyed(
    [
      {
        visual: still(f.frames, f.at.ask, "A shape with a dashed line"),
        difficulty: "medium",
        step: yesNoStep(yes, "Is the dashed line a line of symmetry?", yes ? "Yes. The halves match." : "No. The halves do not match."),
        followUp: { kind: "number", prompt: "How many lines of symmetry does this shape have?", hint: "", explain: `${lines.length}.`, answer: lines.length },
      },
    ],
    `fold:${key(sp.pts)}`
  );
};

/** Each count slot draws its group once per sitting: 1 line, 2 or more, none (C1-03). */
export const countQ = (s: Sitting, difficulty: TestQuestion["difficulty"]): TestQuestion[] => {
  const sp = makeSymShape(groupFor(s, "count", ["one", "many", "none"]));
  const f = allLinesFrames(sp.pts);
  const n = sp.lines.length;
  return keyed([{ visual: still(f.frames, f.at.ask, "A shape"), difficulty, step: { kind: "number", prompt: "How many lines of symmetry does this shape have?", hint: "", explain: `${n}.`, answer: n } }], `count:${key(sp.pts)}`);
};

export const letterCountQ = (s: Sitting): TestQuestion[] => {
  const left = LETTER_LIST.filter((k) => !s.taken.has(`letter:${k}`));
  const k = pick(left.length ? left : LETTER_LIST);
  s.taken.add(`letter:${k}`);
  const pts = LETTER_SHAPES[k];
  const f = allLinesFrames(pts, { word: `letter ${k}` });
  const n = symmetryLines(pts).length;
  return keyed([{ visual: still(f.frames, f.at.ask, `The letter ${k}`), difficulty: "medium", step: { kind: "number", prompt: `How many lines of symmetry does the letter ${k} have?`, hint: "", explain: `${n}.`, answer: n } }], `letter:${k}`);
};

/** A letter with a dashed line (Yes / No slot), then its count. */
export const letterFoldQ = (s: Sitting, slot: number): TestQuestion[] => {
  const yes = s.yes(slot);
  for (;;) {
    const left = LETTER_LIST.filter((x) => !s.taken.has(`letter:${x}`));
    const k = pick(left.length ? left : LETTER_LIST);
    const pts = LETTER_SHAPES[k];
    const lines = symmetryLines(pts);
    const bad = candidateFolds(pts).filter((l) => !isSymmetryLine(pts, l));
    if (yes ? !lines.length : !bad.length) continue;
    s.taken.add(`letter:${k}`);
    const f = foldFrames(pts, yes ? pick(lines) : pick(bad));
    return keyed(
      [
        {
          visual: still(f.frames, f.at.ask, `The letter ${k} with a dashed line`),
          difficulty: "medium",
          step: yesNoStep(yes, "Is the dashed line a line of symmetry?", yes ? "Yes." : "No."),
          followUp: { kind: "number", prompt: `How many lines of symmetry does the letter ${k} have?`, hint: "", explain: `${lines.length}.`, answer: lines.length },
        },
      ],
      `letter:${k}`
    );
  }
};

export const drawQ = (): TestQuestion[] => {
  const t = newSymDraw();
  return keyed([{ visual: null, difficulty: "hard", step: drawTest("Draw a line of symmetry for the shape. Tap 2 dots.", symDrawSpec(t), "a line of symmetry", "A line where the halves match.") }], `draw:${key(t.pts)}`);
};

export const linesOfSymmetryTest: Unit["test"] = {
  questions: distinctTest(
    [
      (s) => foldQ(s, 0),
      (s) => countQ(s, "easy"),
      (s) => countQ(s, "medium"),
      (s) => letterCountQ(s),
      (s) => foldQ(s, 1),
      () => drawQ(),
      (s) => countQ(s, "medium"),
      (s) => letterFoldQ(s, 2),
      (s) => letterCountQ(s),
      (s) => foldQ(s, 3),
    ],
    4
  ),
  passScore: 9,
};
