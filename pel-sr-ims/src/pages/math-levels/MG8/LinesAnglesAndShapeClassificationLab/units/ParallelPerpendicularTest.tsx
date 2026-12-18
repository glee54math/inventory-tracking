import { pick } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { makeSideFigure, makeThreeLinesFor, perpAskable, type FigKind, type PerpTo, type ThreeLines } from "../lib/unit2Gen";
import { Seg, hairName } from "../diagrams/kit";
import { fitTaps, toolPic } from "../diagrams/tool";
import { parallelPairCount, sidesParallelTo, sidesPerpendicularTo } from "../lib/geometry";
import { acrossFrames, crossFrames, gapsOf, isParallel, makeAcross, makeCross, makeDrawLines, sidesFrames, threeLinesFrames, type Across, type Cross } from "../diagrams/scenes2";
import { linesDrawSpec } from "../diagrams/linesDraw";
import { drawTest } from "../diagrams/drawSteps";
import { distinctTest, keyed, yesNoStep, type Sitting } from "./testKit";

// ---------- Unit 2 Test: Parallel & Perpendicular Lines (4.G.1) ----------
// Rebuilt 2026-12-17; round 1 (2026-12-17): the gaps are counted before
// "parallel?" (C1-18); three lines, so the follow-ups are not settled by the
// Yes / No (C1-02); the right-angle count is 0, 4 or 8 (C1-03). No gap strips
// or right-angle marks on the pictures; the corner checker is a TOOL on every
// crossing and corner (C1-01: tap to lay it, no ✓ / ✗). Yes / No slots half
// and half; no repeats in a sitting. Self-contained (never imports the unit file).

type Diff = TestQuestion["difficulty"];
const REL = ["parallel", "perpendicular", "neither"];
const LINE_WORD: Record<PerpTo, string> = { green: "the green line", orange: "the orange line", both: "both lines", neither: "no line" };
export const acrossKey = (l: Across) => `${l.a1},${l.b1},${l.a2},${l.b2}`;
export const crossKey = (c: Cross) => `${c.l1.flat().join(",")}|${c.l2.flat().join(",")}`;
export const threeKey = (t: ThreeLines) => `${t.X.join(",")}|${t.Y.join(",")}|${t.d1.join(",")}|${t.d2.join(",")}|${t.d3.join(",")}`;
/**
 * Side names (round 1, E1-02; round 2, E2-25 / C2-21): plain-text buttons with
 * a hair space between the letters, so the voice says each letter, stops after
 * each button, and the review shows "AB".
 */
const sideText = (x: string) => (x === "no side" ? x : hairName(x));
const sideShow = (x: string) => (x === "no side" ? x : <Seg n={x} />);
const sq = (n: number) => `${n} ${n === 1 ? "square" : "squares"}`;

/**
 * The gap at one dot (typed), then "Are the lines parallel?" (Yes / No slot).
 * Round 3 (E3-43): the picture shows the gap strip at the other dot, so both
 * gaps are known before "parallel?", as in Practice.
 */
export const parallelQ = (s: Sitting, slot: number, dot: 1 | 2): TestQuestion[] => {
  const yes = s.yes(slot);
  const l = makeAcross(yes);
  const f = acrossFrames(l);
  const g = gapsOf(l);
  const gap = dot === 1 ? g.left : g.right;
  const other = dot === 1 ? 2 : 1;
  return keyed(
    [
      {
        visual: still(f.frames, dot === 1 ? f.at.only2 : f.at.gap1, `Two lines on a grid, dot 1 and dot 2, the gap at dot ${other} shown`),
        difficulty: "medium",
        step: { kind: "number", prompt: `How many squares apart are the lines at dot ${dot}?`, hint: "", explain: `${gap} ${gap === 1 ? "square" : "squares"}.`, answer: gap },
        followUp: yesNoStep(isParallel(l), "Are the lines parallel?", isParallel(l) ? "Yes. The gap is the same at both dots." : `No. The gap is ${sq(g.left)}, then ${sq(g.right)}.`),
      },
    ],
    `par:${acrossKey(l)}`
  );
};

/** Three lines: is the green line perpendicular to the blue line? (Yes / No slot), then which line is. */
export const rightQ = (s: Sitting, slot: number): TestQuestion[] => {
  const yes = s.yes(slot);
  const t = makeThreeLinesFor(yes);
  const f = threeLinesFrames(t);
  return keyed(
    [
      {
        visual: toolPic(f.frames, f.at.ask, f.spots, "A blue line, a green line and an orange line"),
        difficulty: "medium",
        step: yesNoStep(yes, "Is the green line perpendicular to the blue line?", yes ? "Yes. They cross at right angles." : "No. The angles where they cross are not square."),
        followUp: choice({ prompt: "Which line is perpendicular to the blue line?", hint: "", explain: `${LINE_WORD[t.perpTo][0].toUpperCase()}${LINE_WORD[t.perpTo].slice(1)}.` }, LINE_WORD[t.perpTo], Object.values(LINE_WORD).filter((x) => x !== LINE_WORD[t.perpTo])),
      },
    ],
    `three:${threeKey(t)}`
  );
};

/** Three lines: how many right angles are in the picture? (0, 4 or 8.) */
export const countRightQ = (): TestQuestion[] => {
  const t = makeThreeLinesFor(null);
  const f = threeLinesFrames(t);
  const k = t.rights;
  return keyed(
    [{ visual: toolPic(f.frames, f.at.ask, f.spots, "A blue line, a green line and an orange line"), difficulty: "hard", step: { kind: "number", prompt: "How many right angles are in the picture?", hint: "", explain: `${k} right angles.`, answer: k } }],
    `three:${threeKey(t)}`
  );
};

/** What are these lines? (any of the three). */
export const relationQ = (s: Sitting, difficulty: Diff): TestQuestion[] => {
  const left = REL.filter((r) => !s.taken.has(`rel:${r}`));
  const rel = pick(left.length ? left : REL);
  s.taken.add(`rel:${rel}`);
  if (rel === "parallel") {
    const l = makeAcross(true);
    const f = acrossFrames(l);
    return keyed([{ visual: still(f.frames, f.at.ask, "Two lines on a grid"), difficulty, step: choice({ prompt: "What are these lines?", hint: "", explain: "Parallel." }, "parallel", ["perpendicular", "neither"]) }], `par:${acrossKey(l)}`);
  }
  const c = makeCross(rel === "perpendicular");
  const f = crossFrames(c);
  return keyed([{ visual: toolPic(f.frames, f.at.ask, f.spots, "Two lines that cross"), difficulty, step: choice({ prompt: "What are these lines?", hint: "", explain: `${rel[0].toUpperCase()}${rel.slice(1)}.` }, rel, REL.filter((x) => x !== rel)) }], `cross:${crossKey(c)}`);
};

export const shapeName = (letters: string[], k: number) => `${letters[k]}${letters[(k + 1) % 4]}`;
export const figKey = (pts: number[][]) => pts.map((p) => p.join(",")).join(" ");

/** Which side is parallel to side XY (or no side)? */
export const parSideQ = (): TestQuestion[] => {
  const fig = fitTaps(() => makeSideFigure(pick(["rectangle", "parallelogram", "rightTrapezoid", "trapezoid", "oneRight"] as FigKind[])), (f) => sidesFrames(f, 0).spots);
  const i = pick([0, 1, 2, 3]);
  const f = sidesFrames(fig, i);
  const par = sidesParallelTo(fig.pts, i);
  const right = par.length ? shapeName(fig.letters, par[0]) : "no side";
  const others = [0, 1, 2, 3].filter((k) => k !== i).map((k) => shapeName(fig.letters, k));
  const xy = shapeName(fig.letters, i);
  return keyed(
    [
      {
        visual: still(f.frames, f.at.ask, "A shape with corners A, B, C and D"),
        difficulty: "medium",
        step: choice(
          {
            prompt: (
              <>
                Which side is parallel to side <Seg n={xy} />?
              </>
            ),
            hint: "",
            explain: <>{sideShow(right)}.</>,
          },
          sideText(right),
          [...others.filter((x) => x !== right), ...(right === "no side" ? [] : ["no side"])].map(sideText)
        ),
      },
    ],
    `parSide:${figKey(fig.pts)}:${i}`
  );
};

/** Which side is perpendicular to side XY? (Asked only where exactly one side is.) */
export const perpSideQ = (): TestQuestion[] => {
  for (;;) {
    const fig = fitTaps(() => makeSideFigure(pick(["rightTrapezoid", "oneRight"] as FigKind[])), (f) => sidesFrames(f, 0).spots);
    const ok = perpAskable(fig).filter((i) => sidesPerpendicularTo(fig.pts, i).length === 1);
    if (!ok.length) continue;
    const i = pick(ok);
    const j = sidesPerpendicularTo(fig.pts, i)[0];
    const f = sidesFrames(fig, i);
    const right = shapeName(fig.letters, j);
    const others = [0, 1, 2, 3].filter((k) => k !== i && k !== j).map((k) => shapeName(fig.letters, k));
    const xy = shapeName(fig.letters, i);
    return keyed(
      [
        {
          visual: toolPic(f.frames, f.at.ask, f.spots, "A shape with corners A, B, C and D"),
          difficulty: "hard",
          step: choice(
            {
              prompt: (
                <>
                  Which side is perpendicular to side <Seg n={xy} />?
                </>
              ),
              hint: "",
              explain: <>{sideShow(right)}.</>,
            },
            sideText(right),
            others.map(sideText)
          ),
        },
      ],
      `perpSide:${figKey(fig.pts)}:${i}`
    );
  }
};

/** How many pairs of parallel sides? (a kind not used by the other shape slot is not needed: the key keeps them apart). */
export const pairsQ = (): TestQuestion[] => {
  const fig = fitTaps(() => makeSideFigure(pick(["rectangle", "parallelogram", "rightTrapezoid", "trapezoid", "oneRight"] as FigKind[])), (f) => sidesFrames(f, 0).spots);
  const f = sidesFrames(fig, 0);
  const k = parallelPairCount(fig.pts);
  return keyed(
    [{ visual: still(f.frames, f.at.ask, "A shape with corners A, B, C and D"), difficulty: "medium", step: { kind: "number", prompt: "How many pairs of parallel sides does this shape have?", hint: "", explain: `${k}.`, answer: k } }],
    `pairs:${figKey(fig.pts)}`
  );
};

export const drawQ = (): TestQuestion[] => {
  const want = pick(["parallel", "perpendicular"] as const);
  const t = makeDrawLines(want);
  return keyed(
    [{ visual: null, difficulty: "hard", step: drawTest(`Draw a line through P that is ${want} to the blue line. Tap P, then one more dot.`, linesDrawSpec(t), `a ${want} line`, `A line through P that is ${want} to the blue line.`) }],
    `draw:${want}:${t.g.flat().join(",")}:${t.P.join(",")}`
  );
};

export const parallelPerpendicularTest: Unit["test"] = {
  questions: distinctTest(
    [
      (s) => parallelQ(s, 0, 1),
      (s) => rightQ(s, 1),
      (s) => relationQ(s, "easy"),
      () => parSideQ(),
      () => pairsQ(),
      () => countRightQ(),
      () => perpSideQ(),
      () => drawQ(),
      (s) => parallelQ(s, 2, 2),
      (s) => rightQ(s, 3),
    ],
    4
  ),
  passScore: 9,
};
