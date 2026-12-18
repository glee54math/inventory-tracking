import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import { choice, pointing, type ChoiceStep, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoPlay, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { ACard, B, BLUE, C, Fig, G, GREEN, LScene, Seg, SqGrid, gridPx, hairName } from "../diagrams/kit";
import { fitTaps, picSteps, toolPic } from "../diagrams/tool";
import { clipLine } from "../diagrams/draw";
import { DrawCheck, drawPractice } from "../diagrams/drawSteps";
import {
  LH,
  LW,
  WATCH_LATER,
  WATCH_PAR,
  WATCH_TRAP,
  acrossFrames,
  drawLinesFrames,
  gapsOf,
  isParallel,
  makeAcross,
  makeDrawLines,
  perpWatchFrames,
  sidesFrames,
  sqApart,
  threeLinesFrames,
  type Across,
  type DrawLines,
} from "../diagrams/scenes2";
import { drawHint, linesDrawSpec } from "../diagrams/linesDraw";
import { makeSideFigure, makeThreeLinesFor, perpAskable, type FigKind, type PerpTo, type SideFigure, type ThreeLines } from "../lib/unit2Gen";
import { lineIntersection, lineRelation, parallelPairCount, rightAngleCount, sidesParallelTo, sidesPerpendicularTo } from "../lib/geometry";
import { whyBy, ynStep } from "./testKit";
import { parallelPerpendicularTest } from "./ParallelPerpendicularTest";

// ============================================================================
// Unit 2 · Parallel & Perpendicular Lines (4.G.1). Rebuilt 2026-12-17.
// Watch pair: Parallel · Perpendicular; tabs: Not touching yet · Sides of a
// shape. Parallel is checked with the gap strip (same gap everywhere), never
// by eye; perpendicular with the corner checker.
// ============================================================================

const LOOK = {
  par: { target: "u2-par", label: "Watch: Parallel", say: "Look here. Count the gap at dot 1 and at dot 2." },
  perp: { target: "u2-perp", label: "Watch: Perpendicular", say: "Look here. The corner checker fits where they cross." },
  marks: { target: "u2-marks", label: "Watch: Perpendicular, 4 right angles", say: "Look here. All 4 angles are right angles." },
  // Round 3 (C3-01): a method step for counting right angles (the marks step says the count).
  gapMethod: { target: "u2-gap-method", label: "Watch: Parallel, the gap", say: "Look here. Count the gap at both ends. The same gap means parallel." },
  perpEach: { target: "u2-perp-each", label: "Watch: Perpendicular, the corner checker", say: "Look here. Lay the checker in every angle at each crossing." },
  neither: { target: "u2-neither", label: "Watch: Perpendicular, neither", say: "Look here. Not parallel and not perpendicular: we call that neither." },
  perpDraw: { target: "u2-perp-draw", label: "Watch: Perpendicular, draw one through P", say: "Look here. Swap the numbers. Down becomes up." },
  later: { target: "u2-later", label: "Watch: Not touching yet", say: "Look here. The gap changes, so they will meet." },
  sides: { target: "u2-sides", label: "Watch: Sides of a shape", say: "Look here. Arrows show the parallel sides." },
  sidesPerp: { target: "u2-sides-perp", label: "Watch: Sides of a shape, the corner checker", say: "Look here. The corner checker fits where the sides meet." },
};

function Watch() {
  const ex = useMemo(() => ({ p: acrossFrames(WATCH_PAR, { mid: true }), q: perpWatchFrames(), l: acrossFrames(WATCH_LATER), s: sidesFrames(WATCH_TRAP, 0) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Parallel and Perpendicular"
      examples={[
        { id: "par", label: "Parallel", frames: ex.p.frames, spot: LOOK.par.target, lookFrom: ex.p.at.gap1, moreSpots: [{ spot: LOOK.gapMethod.target, lookFrom: ex.p.at.gap1 }] },
        {
          id: "perp",
          label: "Perpendicular",
          frames: ex.q.frames,
          spot: LOOK.perp.target,
          lookFrom: ex.q.at.check,
          moreSpots: [
            { spot: LOOK.marks.target, lookFrom: ex.q.at.marks },
            { spot: LOOK.perpEach.target, lookFrom: ex.q.at.check },
            { spot: LOOK.neither.target, lookFrom: ex.q.at.tilt },
            { spot: LOOK.perpDraw.target, lookFrom: ex.q.at.steps },
          ],
        },
        { id: "later", label: "Not touching yet", frames: ex.l.frames, spot: LOOK.later.target, lookFrom: ex.l.at.gap1 },
        { id: "sides", label: "Sides of a shape", frames: ex.s.frames, spot: LOOK.sides.target, lookFrom: ex.s.at.side, moreSpots: [{ spot: LOOK.sidesPerp.target, lookFrom: ex.s.at.corners }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions, 5 of 11 answers typed. Round 1: count the gaps first,
// decide last (C1-18); three lines (C1-02); perpendicular sides (C1-06); the
// drawing uses a 1-to-1 blue line and asks where the lines cross (C1-07).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const LINE_OPTS = [
  { id: "green", label: "the green line" },
  { id: "orange", label: "the orange line" },
  { id: "both", label: "both lines" },
  { id: "neither", label: "no line" },
];
// Round 3 (C3-01): gaps 4 then 1 (not the Watch's 3 / 3 or 5 / 2), so Look here never shows the answer.
const Q1_LINES: Across = { a1: 1, b1: 3, a2: 5, b2: 4 }; // gaps 4 then 1: they will meet
// Q2: blue goes 2 right, 1 down through (5, 3); green straight up and down (not perpendicular); orange perpendicular through (11, 6).
const Q2_LINES: ThreeLines = { d1: [2, 1], d2: [0, 1], d3: [1, -2], X: [5, 3], Y: [11, 6], Z: null, perpTo: "orange", greenPerp: false, orangePerp: true, goPerp: false, rights: 4 };
const Q3_TRAP: SideFigure = {
  kind: "rightTrapezoid",
  pts: [
    [0, 0],
    [3, 0],
    [6, 4],
    [0, 4],
  ],
  // Round 3 (C3-01): letters start at B, so the answers (DA, AB) are not the sides the Watch's Look-here steps name (AB, CD).
  letters: ["B", "C", "D", "A"],
  parallelPairs: 1,
};
// Q4: the blue line goes 1 right and 1 up; P is off it; the right line crosses it at M.
const Q4_DRAW: DrawLines = {
  want: "perpendicular",
  g: [
    [1, 4],
    [4, 1],
  ],
  P: [6, 3],
  Q: [5, 2],
  F: [4, 1],
  marks: [
    { cell: [2, 3], name: "K" },
    { cell: [3, 2], name: "L" },
    { cell: [4, 1], name: "M" },
  ],
};
const sideOpt = (id: string) => ({ id, label: <Seg n={id} /> });

function ParallelCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => acrossFrames(Q1_LINES), []);
  const q2 = useMemo(() => threeLinesFrames(Q2_LINES), []);
  const q3 = useMemo(() => sidesFrames(Q3_TRAP, 0), []);
  const q4 = useMemo(() => drawLinesFrames(Q4_DRAW), []);
  const spec4 = useMemo(() => linesDrawSpec(Q4_DRAW, true), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How many squares apart are the lines at dot 1?"
            answer={4}
            tone="c"
            picture={geoPic(q1.frames, { ask: q1.at.dots, hint: q1.at.gap1, from: q1.at.dots, to: q1.at.gap1 }, "Two lines on a grid, dot 1 and dot 2")}
            nudge="Count the squares straight down from dot 1 to the green line."
            why={{ 1: "That is the gap at dot 2. Look at dot 1." }}
            showText="Straight down from dot 1: 4 squares."
            praise="Yes! 4 squares apart."
            look={LOOK.par}
            then={[
              {
                prompt: "How many squares apart are they at dot 2?",
                answer: 1,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.gap1, hint: q1.at.gap2, from: q1.at.gap1, to: q1.at.gap2 }, "Two lines on a grid, dot 1 and dot 2"),
                nudge: "Count straight down from dot 2.",
                why: { 4: "That is the gap at dot 1. Look at dot 2." },
                showText: "1 square at dot 2.",
                praise: "Yes! 1 square apart.",
                look: LOOK.par,
              },
              {
                prompt: "So are the lines parallel?",
                answer: "no",
                options: yesNo,
                picture: geoPic(q1.frames, { ask: q1.at.gap2, from: q1.at.gap2, to: q1.at.verdict }, "Two lines on a grid, dot 1 and dot 2"),
                nudge: "Parallel lines keep the same gap everywhere.",
                why: { yes: "The gap is 4 squares, then 1 square. It changes, so they will meet." },
                showText: "The gap is 4 squares at dot 1 and 1 square at dot 2. They will meet. Not parallel.",
                praise: "Yes, you are correct! The gap changes, so they are not parallel.",
                look: LOOK.later,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                Which line is <C>perpendicular</C> to the blue line?
              </>
            }
            picture={toolPic(q2.frames, q2.at.ask, q2.spots, "A blue line, a green line and an orange line")}
            showPicture={<GeoPlay frames={q2.frames} from={q2.at.ask} to={q2.at.name} />}
            options={LINE_OPTS}
            answer="orange"
            why={{ green: "Lay the corner checker where the green line crosses. It does not fit.", both: "Check each crossing. The checker fits at only one of them.", neither: "Check where the orange line crosses the blue line." }}
            showText="The corner checker fits where the orange line crosses the blue line. Not where the green line crosses."
            praise={
              <>
                Yes! The orange line is <C>perpendicular</C> to the blue line.
              </>
            }
            look={LOOK.perp}
            then={[
              {
                prompt: (
                  <>
                    How many <C>right angles</C> are in the picture?
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.name, hint: q2.at.name, from: q2.at.name, to: q2.at.marks }, "A blue line, a green line and an orange line"),
                nudge: "Look at all the angles where the orange line crosses. Then check the other crossing.",
                why: { 1: "There are 4 angles around a crossing. Look at each one.", 8: "The green crossing has no right angle. Only one crossing has them." },
                showText: "The orange crossing has 4 right angles. The green crossing has none. That is 4.",
                praise: "Yes! 4 right angles.",
                look: LOOK.perpEach,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={
              <>
                Which side is parallel to side <Seg n="BC" />?
              </>
            }
            picture={still(q3.frames, q3.at.ask, "A shape with corners A, B, C and D")}
            showPicture={<GeoPlay frames={q3.frames} from={q3.at.ask} to={q3.at.side} />}
            options={[sideOpt("CD"), sideOpt("DA"), sideOpt("AB"), { id: "none", label: "no side" }]}
            answer="DA"
            why={{ CD: <><Seg n="CD" /> meets <Seg n="BC" /> at C. They are not parallel.</>, AB: <><Seg n="AB" /> meets <Seg n="BC" /> at B. They are not parallel.</>, none: <>Look again. One side runs the same way as <Seg n="BC" />.</> }}
            showText={<>The gap from <Seg n="BC" /> to <Seg n="DA" /> is the same at both ends. <Seg n="DA" /> runs the same way as <Seg n="BC" />.</>}
            praise={<>Yes! <Seg n="DA" /> is parallel to <Seg n="BC" />.</>}
            look={LOOK.gapMethod}
            then={[
              {
                prompt: (
                  <>
                    How many pairs of <C>parallel</C> sides does it have?
                  </>
                ),
                answer: 1,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.side, hint: q3.at.side, from: q3.at.side, to: q3.at.pairs }, "A shape with corners A, B, C and D"),
                nudge: <>Check <Seg n="CD" /> and <Seg n="AB" /> too. Would they meet if they kept going?</>,
                why: { 2: <><Seg n="CD" /> and <Seg n="AB" /> would meet if they kept going. They are not a pair.</> },
                showText: <>Only <Seg n="BC" /> and <Seg n="DA" />. 1 pair.</>,
                praise: "Yes! 1 pair of parallel sides.",
                look: LOOK.gapMethod,
              },
              {
                prompt: (
                  <>
                    Which side is <C>perpendicular</C> to side <Seg n="BC" />?
                  </>
                ),
                answer: "AB",
                options: [sideOpt("CD"), sideOpt("DA"), sideOpt("AB")],
                picture: (m: CheckMode) => (m === "ask" ? toolPic(q3.frames, q3.at.ask, q3.spots, "A shape with corners A, B, C and D") : geoPic(q3.frames, { ask: q3.at.ask, hint: q3.at.corners, from: q3.at.corners, to: q3.at.perp }, "A shape with corners A, B, C and D")(m)),
                nudge: <>Lay the corner checker at each end of <Seg n="BC" />.</>,
                why: { CD: <>The checker does not fit at C. <Seg n="CD" /> is not perpendicular to <Seg n="BC" />.</>, DA: <><Seg n="DA" /> runs the same way as <Seg n="BC" />. It never meets <Seg n="BC" />.</> },
                showText: <>The corner checker fits at B. <Seg n="AB" /> meets <Seg n="BC" /> at a right angle.</>,
                praise: (
                  <>
                    Yes! <Seg n="AB" /> is <C>perpendicular</C> to <Seg n="BC" />.
                  </>
                ),
                look: LOOK.perp,
              },
              {
                prompt: (
                  <>
                    How many <C>right angles</C> does the shape have?
                  </>
                ),
                answer: 2,
                tone: "c",
                // Round 2 (C2-03): the checker stays after a miss; nothing on the picture gives the count; the show-it lays it in every corner.
                picture: (m: CheckMode) => (m === "ask" || m === "wrong" ? toolPic(q3.frames, q3.at.ask, q3.spots, "A shape with corners A, B, C and D") : geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.allCards, to: q3.at.rights }, "A shape with corners A, B, C and D")(m)),
                nudge: "Lay the corner checker in each corner. Count where it fits.",
                why: { 1: <>Check A too. <Seg n="AB" /> meets <Seg n="DA" /> at a right angle.</>, 4: "Look at C and D. The checker does not fit there." },
                showText: "The checker fits at A and at B. 2 right angles.",
                praise: "Yes! 2 right angles.",
                look: LOOK.sidesPerp,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <DrawCheck
            n={4}
            prompt={
              <>
                Draw a line through P that is <C>perpendicular</C> to the blue line.
              </>
            }
            spec={spec4}
            look={LOOK.perpDraw}
            show={{ frames: q4.frames, from: q4.at.ask, to: q4.at.check }}
            showText={`${drawHint(Q4_DRAW)} The corner checker fits where they cross.`}
            after={(_d, fin) => (
              <PickCheck
                n={4}
                prompt="Which dot is where your line crosses the blue line?"
                picture={still(q4.frames, q4.at.after, "Your line and the blue line, with dots K, L and M")}
                showPicture={<GeoPlay frames={q4.frames} from={q4.at.after} to={q4.at.fit} />}
                options={[
                  { id: "K", label: "K" },
                  { id: "L", label: "L" },
                  { id: "M", label: "M" },
                ]}
                answer="M"
                why={{ K: "Your line does not go through K.", L: "Your line does not go through L." }}
                showText="Your line meets the blue line at M. The corner checker fits there."
                praise="Yes! They cross at M."
                look={LOOK.perpDraw}
                onComplete={fin}
              />
            )}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE + Now you try (decision 11A): turn the green line until it is
// parallel to the blue line, then until it is perpendicular.
// ============================================================================

const TRY_DIRS: Pt[] = [
  [3, 1],
  [2, 1],
  [3, 2],
  [1, 1],
  [1, 2],
  [0, 1],
  [-1, 2],
  [-1, 1],
  [-2, 1],
];
const BLUE_D: Pt = [2, 1];

function tryLinesFrames() {
  const px = gridPx(18, 18, 21);
  const box: [number, number, number, number] = [18, 18, LW - 18, LH - 18];
  const sc = new LScene(LW, LH);
  const b = clipLine(px([1, 1]), px([3, 2]), box);
  const G: Pt = [7, 6];
  const at: number[] = [];
  sc.add("grid", SqGrid, { x0: 18, y0: 18, cols: 14, rows: 9, s: 21 });
  sc.add("blue", Fig, { a: b[0], b: b[1], color: BLUE, arrows: [true, true] as [boolean, boolean], ext: 0 });
  TRY_DIRS.forEach((d, i) => {
    const g = clipLine(px(G), px([G[0] + d[0], G[1] + d[1]]), box);
    const rel = lineRelation(BLUE_D, d);
    const m = rel === "perpendicular" ? lineIntersection([1, 1], [3, 2], G, [G[0] + d[0], G[1] + d[1]]) : null;
    const meet = m ? px(m) : null;
    if (i === 0) sc.add("green", Fig, { a: g[0], b: g[1], color: GREEN, arrows: [true, true] as [boolean, boolean], ext: 0 });
    else sc.mod("green", { a: g[0], b: g[1] });
    if (meet) sc.add("card", ACard, { V: meet, alongPt: b[1], towardPt: g[0], fits: true, size: 36, verdict: false });
    else sc.drop("card");
    at.push(sc.snap(""));
  });
  return { frames: sc.frames, at };
}

function NowTry() {
  const t = useMemo(() => tryLinesFrames(), []);
  const [i, setI] = useState(4);
  const [checked, setChecked] = useState(-1);
  const [made, setMade] = useState({ parallel: false, perpendicular: false });
  const rel = lineRelation(BLUE_D, TRY_DIRS[i]);
  const check = () => {
    setChecked(i);
    if (rel !== "neither") setMade((m) => ({ ...m, [rel]: true }));
  };
  return (
    <div {...lookHereSpot("u2-try")} className="lasc-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Turn the green line. Make it parallel to the blue line. Then make it perpendicular.
      </ReadAloud>
      <div className="lasc-trypic">{still(t.frames, t.at[i], "A blue line and a green line you can turn")}</div>
      <div className="control-row" data-readaloud-part>
        <button type="button" className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
          Turn one way
        </button>
        <button type="button" className="btn ghost" disabled={i === TRY_DIRS.length - 1} onClick={() => setI(i + 1)}>
          Turn the other way
        </button>
        <button type="button" className="btn primary" onClick={check}>
          Check the lines
        </button>
      </div>
      {checked === i && (
        <ReadAloud as="p" className={`feedback ${rel === "neither" ? "" : "good"}`} role="status" style={{ margin: 0 }}>
          {rel === "parallel" ? (
            <>
              Same way, never meet. <C>Parallel</C>!
            </>
          ) : rel === "perpendicular" ? (
            <>
              The <C>corner checker</C> fits. <C>Perpendicular</C>!
            </>
          ) : (
            "Not yet. They will meet, but not at a right angle. That is neither. Keep turning."
          )}
        </ReadAloud>
      )}
      <p className="lasc-tally" data-readaloud-part data-tts-say={`Parallel: ${made.parallel ? "done" : "not yet"}. Perpendicular: ${made.perpendicular ? "done" : "not yet"}.${made.parallel && made.perpendicular ? " You made both!" : ""}`}>
        Parallel {made.parallel ? "✓" : "○"} · Perpendicular {made.perpendicular ? "✓" : "○"}
        {made.parallel && made.perpendicular ? " · You made both!" : ""}
      </p>
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <NowTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <ParallelCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U2_BUCKETS = ["parallel", "meetLater", "perpendicular", "oblique", "inShape", "perpSide", "draw"] as const;

/** Lines that do not cross here: the gap at dot 1 and at dot 2, then parallel? (count first, decide last: round 1, C1-18). */
function acrossProblem(bucket: "parallel" | "meetLater"): Problem {
  const l = makeAcross(bucket === "parallel");
  const f = acrossFrames(l);
  const g = gapsOf(l);
  const par = isParallel(l);
  const sq = (n: number) => `${n} ${n === 1 ? "square" : "squares"}`;
  return {
    title: "Parallel?",
    bucket,
    story: <>Look at the blue line and the green line.</>,
    visual: picSteps([
      { frames: f.frames, plan: { ask: f.at.dots, hint: f.at.gap1, from: f.at.dots, to: f.at.gap1 }, label: "Two lines on a grid" },
      { frames: f.frames, plan: { ask: f.at.gap1, hint: f.at.gap2, from: f.at.gap1, to: f.at.gap2 }, label: "Two lines on a grid" },
      { frames: f.frames, plan: { ask: f.at.gap2, hint: f.at.gap2, from: f.at.gap2, to: f.at.verdict }, label: "Two lines on a grid", playOnWrong: true },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "How many squares apart are they at dot 1?",
        hint: "Count the squares straight down from dot 1 to the green line.",
        showMe: `${sq(g.left)}.`,
        showMeHoldMs: playMs(f.frames, f.at.dots, f.at.gap1),
        explain: `${sqApart(g.left)}.`,
        answer: g.left,
        tone: "c",
        diagnose: (x) => (x === g.right && g.right !== g.left ? "That is the gap at dot 2. Look at dot 1." : x === g.left ? null : "Count again. Touch each square as you count."),
      },
      {
        kind: "number",
        prompt: "How many squares apart are they at dot 2?",
        hint: "Count the squares straight down from dot 2.",
        showMe: `${sq(g.right)}.`,
        showMeHoldMs: playMs(f.frames, f.at.gap1, f.at.gap2),
        explain: `${sqApart(g.right)}.`,
        answer: g.right,
        tone: "c",
        diagnose: (x) => (x === g.left && g.right !== g.left ? "That is the gap at dot 1. Look at dot 2." : x === g.right ? null : "Count again. Touch each square as you count."),
      },
      ynStep(
        par,
        {
          prompt: "So are the lines parallel?",
          hint: "Is the gap the same at dot 1 and at dot 2?",
          showMe: par ? `The gap is ${sq(g.left)} at both dots. They never meet.` : `The gap is ${sq(g.left)}, then ${sq(g.right)}. They will meet.`,
          showMeHoldMs: playMs(f.frames, f.at.gap2, f.at.verdict),
          explain: par ? "Yes! The same gap. They are parallel." : "Yes, you are correct! The gap changes, so they are not parallel.",
        },
        par ? `Watch. The gap is ${sq(g.left)} at both dots. It stays the same.` : `Watch. The gap is ${sq(g.left)}, then ${sq(g.right)}. It changes, so they will meet.`
      ),
    ],
    wrapUp: par ? (
      <>
        {g.left} and {g.left}: the same gap. They are <C>parallel</C>.
      </>
    ) : (
      <>
        {g.left}, then {g.right}: the gap changes. They are not <C>parallel</C>.
      </>
    ),
  };
}

/** Round 2 (E2-29): "neither" only names the relation (not parallel, not perpendicular), so the button says "no line". */
const LINE_WORD: Record<PerpTo, string> = { green: "the green line", orange: "the orange line", both: "both lines", neither: "no line" };

/**
 * Three lines (round 1, C1-02): is the green line perpendicular to the blue
 * one? Which line is (green, orange, both, neither)? How many right angles
 * in the picture (0, 4 or 8)? The checker is a tool on every crossing.
 */
function crossProblem(bucket: "perpendicular" | "oblique"): Problem {
  const t = makeThreeLinesFor(bucket === "perpendicular");
  const f = threeLinesFrames(t);
  const k = t.rights;
  return {
    title: "Perpendicular?",
    bucket,
    story: (
      <>
        Look at the blue, <G>green</G> and <B>orange</B> lines.
      </>
    ),
    visual: picSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.checkG, from: f.at.ask, to: f.at.checkG }, label: "A blue line, a green line and an orange line", spots: f.spots, playOnWrong: true },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.checkO, from: f.at.ask, to: f.at.name }, label: "A blue line, a green line and an orange line", spots: f.spots },
      { frames: f.frames, plan: { ask: f.at.name, hint: f.at.checkZ, from: f.at.name, to: f.at.marks }, label: "A blue line, a green line and an orange line", spots: f.spots, toolOnHint: true },
    ]),
    steps: [
      ynStep(
        t.greenPerp,
        {
          prompt: (
            <>
              Is the <G>green line</G> <C>perpendicular</C> to the blue line?
            </>
          ),
          hint: (
            <>
              Look at the <C>corner checker</C> where the green line crosses the blue line. Does it fit?
            </>
          ),
          showMe: t.greenPerp ? "The checker fits." : "There is a gap. The checker does not fit.",
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.checkG),
          explain: t.greenPerp ? "Yes! The green line is perpendicular to the blue line." : "Yes, you are correct! The checker does not fit where the green line crosses.",
        },
        t.greenPerp ? "Watch. The corner checker fits where the green line crosses." : "Watch. There is a gap at the corner checker."
      ),
      whyBy(
        choice(
          {
            prompt: (
              <>
                Which line is <C>perpendicular</C> to the blue line?
              </>
            ),
            hint: "Check where the orange line crosses the blue line too.",
            showMe: t.perpTo === "both" ? "The checker fits at both crossings." : t.perpTo === "neither" ? "The checker fits at no crossing." : `The checker fits only where ${LINE_WORD[t.perpTo]} crosses.`,
            showMeHoldMs: playMs(f.frames, f.at.ask, f.at.name),
            explain: `${LINE_WORD[t.perpTo][0].toUpperCase()}${LINE_WORD[t.perpTo].slice(1)}.`,
          },
          LINE_WORD[t.perpTo],
          Object.values(LINE_WORD).filter((x) => x !== LINE_WORD[t.perpTo])
        ),
        // Round 2 (C2-04, E2-30): every reason is true for the draw. A picked line that IS perpendicular (the answer is both) is told so.
        (x) =>
          x === "both lines"
            ? t.perpTo === "neither"
              ? "Check each crossing on the blue line. Look for a gap."
              : "The checker fits at only one crossing on the blue line. Look again."
            : x === "no line"
              ? "The checker fits at a crossing on the blue line. Look again."
              : (x === LINE_WORD.green && t.greenPerp) || (x === LINE_WORD.orange && t.orangePerp)
                ? "That line is perpendicular. Check the other line too."
                : `Lay the checker where ${x} crosses the blue line. Look for a gap.`
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>right angles</C> are in the picture?
          </>
        ),
        hint: t.Z ? "Lay the checker at every crossing, even where green and orange cross. Each fit is 4 right angles." : "Lay the checker at every crossing. Each fit is 4 right angles.",
        showMe: k === 0 ? "No crossing has a right angle." : `${k / 4} ${k === 4 ? "crossing has" : "crossings have"} 4 right angles.`,
        showMeHoldMs: playMs(f.frames, f.at.name, f.at.marks),
        explain: `${k} right angles.`,
        answer: k,
        tone: "c",
        // Round 2 (E2-38): a reason for every wrong count, so the engine's "Look at the diagram" never shows.
        diagnose: (x) =>
          x > 0 && x % 4 !== 0
            ? "Lay the checker in each angle around a crossing. A fit gives 4 right angles."
            : x === 4 && k === 8
              ? "Look at both crossings on the blue line."
              : x < k
                ? "Lay the checker at each crossing. It fits at more of them."
                : x > k
                  ? "Check again. Look for a gap at each crossing."
                  : null,
      },
    ],
    wrapUp: (
      <>
        {/* Round 3 (E3-42): true for every draw; green ⟂ orange gives right angles off the blue line. */}
        {t.perpTo === "both" ? "Both lines are" : t.perpTo === "neither" ? "No line is" : `${LINE_WORD[t.perpTo][0].toUpperCase()}${LINE_WORD[t.perpTo].slice(1)} is`} <C>perpendicular</C> to the blue line.{" "}
        {t.perpTo === "neither" && k > 0 ? `The green and orange lines cross at right angles: ${k} right angles.` : `The picture has ${k} right ${k === 1 ? "angle" : "angles"}.`}
      </>
    ),
  };
}

const sideNode = (fig: SideFigure, k: number) => `${fig.letters[k]}${fig.letters[(k + 1) % 4]}`;
/**
 * A side-name choice. Round 2 (E2-25, C2-21): a plain-text button with a hair
 * space between the letters ("A B" looks like "AB"): the voice says each
 * letter, the reader stops after each button (a picture button got no stop:
 * "C D D A B C"), and the answer chip shows "AB".
 */
const spaced = (x: string) => (x === "no side" ? x : hairName(x));
const sideChoice = (base: Omit<ChoiceStep, "kind" | "choices" | "correct" | "display" | "why">, right: string, others: string[]) => choice(base, spaced(right), others.map(spaced));
const S_ = (x: string) => (x === "no side" ? x : <Seg n={x} />);

/** A 4-sided shape: which side is parallel to side XY (or no side)? Then how many pairs. */
function inShapeProblem(): Problem {
  const kind = pick(["rectangle", "parallelogram", "rightTrapezoid", "trapezoid", "oneRight"] as FigKind[]);
  const fig = fitTaps(() => makeSideFigure(kind), (f) => sidesFrames(f, 0).spots);
  const i = pick([0, 1, 2, 3]);
  const f = sidesFrames(fig, i);
  const name = (k: number) => sideNode(fig, k);
  const par = sidesParallelTo(fig.pts, i);
  const right = par.length ? name(par[0]) : "no side";
  const others = [0, 1, 2, 3].filter((k) => k !== i).map(name);
  const k = parallelPairCount(fig.pts);
  const adj = [(i + 1) % 4, (i + 3) % 4];
  const meetAt = (q: number) => (q === (i + 1) % 4 ? fig.letters[(i + 1) % 4] : fig.letters[i]);
  return {
    title: "Parallel sides",
    bucket: "inShape",
    story: <>Look at the sides of the shape.</>,
    visual: picSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.gaps, from: f.at.ask, to: f.at.side }, label: "A shape with corners A, B, C and D" },
      // Round 2 (C2-11): the hint puts the gap strips on the other pair.
      { frames: f.frames, plan: { ask: f.at.side, hint: f.at.gaps2, from: f.at.side, to: f.at.pairs }, label: "A shape with corners A, B, C and D" },
    ]),
    steps: [
      whyBy(
        sideChoice(
          {
            prompt: (
              <>
                Which side is parallel to side <Seg n={name(i)} />?
              </>
            ),
            hint: (
              <>
                Count the gap from each end of <Seg n={name(i)} /> to the side across from it. Is it the same?
              </>
            ),
            showMe: par.length ? (
              <>
                {S_(right)} runs the same way as {S_(name(i))}.
              </>
            ) : (
              <>Every other side meets {S_(name(i))}, or would meet it if they kept going.</>
            ),
            showMeHoldMs: playMs(f.frames, f.at.ask, f.at.side),
            explain: par.length ? (
              <>
                {S_(right)} is parallel to {S_(name(i))}.
              </>
            ) : (
              <>No side is parallel to {S_(name(i))}.</>
            ),
          },
          right,
          [...others.filter((x) => x !== right), ...(right === "no side" ? [] : ["no side"])]
        ),
        (x) => {
          // Reasons are plain text, so they name corners (said as letters), not sides (round 1, E1-02).
          const q = [0, 1, 2, 3].find((z) => spaced(name(z)) === x);
          if (q !== undefined && adj.includes(q)) return `That side meets it at ${meetAt(q)}. They are not parallel.`;
          if (x === "no side") return "Look again. One side runs the same way.";
          return "The gap between those sides changes. They would meet if they kept going.";
        }
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many pairs of <C>parallel</C> sides does it have?
          </>
        ),
        hint: "Check both pairs of sides across from each other.",
        showMe: `${k} ${k === 1 ? "pair" : "pairs"}.`,
        showMeHoldMs: playMs(f.frames, f.at.side, f.at.pairs),
        explain: `${k} ${k === 1 ? "pair" : "pairs"} of parallel sides.`,
        answer: k,
        tone: "c",
        // Round 2 (C2-12): a 0-pair shape: both pairs would meet.
        diagnose: (x) =>
          x > 2 ? "A 4-sided shape has only 2 pairs of sides across from each other." : x > k ? (k === 0 ? "Check both pairs. Each pair would meet if they kept going." : "Check the gap for each pair. One pair would meet.") : x < k
              ? x === 1 && k === 2
                ? "Check the other pair of sides across from each other too."
                : "Check both pairs of sides across from each other. Look for a pair with the same gap."
              : null,
      },
    ],
    wrapUp: (
      <>
        {k} {k === 1 ? "pair" : "pairs"} of <C>parallel</C> sides.
      </>
    ),
  };
}

/**
 * Round 1 (C1-06): which side is perpendicular to side XY? (right trapezoids
 * and one-right-angle shapes, where exactly one side is), with the checker
 * as a tool; then how many right angles the shape has.
 */
function perpSideProblem(): Problem {
  for (;;) {
    const fig = fitTaps(() => makeSideFigure(pick(["rightTrapezoid", "oneRight"] as FigKind[])), (f) => sidesFrames(f, 0).spots);
    const ok = perpAskable(fig).filter((i) => sidesPerpendicularTo(fig.pts, i).length === 1);
    if (!ok.length) continue;
    const i = pick(ok);
    const j = sidesPerpendicularTo(fig.pts, i)[0];
    const f = sidesFrames(fig, i);
    const name = (k: number) => sideNode(fig, k);
    const right = name(j);
    const others = [0, 1, 2, 3].filter((k) => k !== i && k !== j).map(name);
    const rights = rightAngleCount(fig.pts);
    return {
      title: "Perpendicular sides",
      bucket: "perpSide",
      story: <>Look at the sides of the shape.</>,
      visual: picSteps([
        { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.corners, from: f.at.corners, to: f.at.perp }, label: "A shape with corners A, B, C and D", spots: f.spots },
        // Round 2 (C2-03): the count is asked on the plain shape with the checker, which stays after a miss; Show me lays it in every corner.
        { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.ask, from: f.at.allCards, to: f.at.rights }, label: "A shape with corners A, B, C and D", spots: f.spots, toolOnHint: true },
      ]),
      steps: [
        whyBy(
          sideChoice(
            {
              prompt: (
                <>
                  Which side is <C>perpendicular</C> to side <Seg n={name(i)} />?
                </>
              ),
              hint: (
                <>
                  Look at the <C>corner checker</C> at each end of <Seg n={name(i)} />. Where does it fit?
                </>
              ),
              showMe: (
                <>
                  {S_(right)} meets {S_(name(i))} at a right angle.
                </>
              ),
              showMeHoldMs: playMs(f.frames, f.at.corners, f.at.perp),
              explain: (
                <>
                  {S_(right)} is perpendicular to {S_(name(i))}.
                </>
              ),
            },
            right,
            others
          ),
          (x) => {
            const q = [0, 1, 2, 3].find((z) => spaced(name(z)) === x);
            if (q === (i + 2) % 4) return "That side is across from it. They do not meet at a corner.";
            const at = q === (i + 1) % 4 ? fig.letters[(i + 1) % 4] : fig.letters[i];
            return `The corner checker does not fit at ${at}.`;
          }
        ),
        {
          kind: "number",
          prompt: (
            <>
              How many <C>right angles</C> does the shape have?
            </>
          ),
          hint: "Lay the corner checker in each corner. Count where it fits.",
          showMe: `The checker fits at ${rights === 1 ? "1 corner" : `${rights} corners`}.`,
          showMeHoldMs: playMs(f.frames, f.at.allCards, f.at.rights),
          explain: `${rights} right ${rights === 1 ? "angle" : "angles"}.`,
          answer: rights,
          tone: "c",
          diagnose: (x) => (x > 4 ? "It has only 4 corners." : x > rights ? "Some corners only look square. Look for a gap at the checker." : x < rights ? "Lay the checker in every corner. It fits in more of them." : null),
        },
      ],
      wrapUp: (
        <>
          <Seg n={right} /> is <C>perpendicular</C> to <Seg n={name(i)} />. {rights} right {rights === 1 ? "angle" : "angles"}.
        </>
      ),
    };
  }
}

/** Draw a line through P, parallel or perpendicular to the blue line; then a question about the drawing (round 1, C1-02). */
function drawProblem(): Problem {
  const want = pick(["parallel", "perpendicular"] as const);
  const t = makeDrawLines(want);
  const spec = linesDrawSpec(t);
  const show = drawLinesFrames(t);
  const cross = t.marks?.find((m) => m.cell[0] === t.F?.[0] && m.cell[1] === t.F?.[1])?.name ?? "";
  return {
    title: "Draw it",
    bucket: "draw",
    story: (
      <>
        Draw a line through P that is <C>{want}</C> to the blue line.
      </>
    ),
    visual: (done: number, help?: VisualHelp) => {
      if (help?.showMe && help.step === 0) return <GeoPlay frames={show.frames} from={show.at.ask} to={show.at.check} />;
      if (done >= 1 && help?.showMe && help.step === 1) return <GeoPlay frames={show.frames} from={show.at.after} to={show.at.fit} />;
      // Round 2 (C2-13): the parallel help picture shows the strip with no number.
      if (done >= 1 && help && help.step === 1 && pointing(help, 1)) return still(show.frames, want === "parallel" ? show.at.hint : show.at.fit, "Your line and the blue line");
      if (done >= 1) return still(show.frames, show.at.after, "Your line and the blue line");
      return null;
    },
    steps: [
      drawPractice(
        {
          prompt: "Tap P, then tap one more dot.",
          hint: drawHint(t),
          showMe: want === "parallel" ? "This line runs the same way as the blue line." : "This line crosses the blue line at a right angle. The corner checker fits.",
          showMeHoldMs: playMs(show.frames, show.at.ask, show.at.check),
          explain: `Your line is ${want} to the blue line.`,
        },
        spec,
        `a ${want} line`
      ),
      want === "parallel"
        ? {
            kind: "number",
            prompt: `How many squares is it from P straight ${t.across ? "across" : "up or down"} to the blue line?`,
            hint: `Count the squares from P straight ${t.across ? "across" : "up or down"} until you reach the blue line.`,
            showMe: `${t.gap} ${t.gap === 1 ? "square" : "squares"}.`,
            showMeHoldMs: playMs(show.frames, show.at.after, show.at.fit),
            explain: `${t.gap} ${t.gap === 1 ? "square" : "squares"}. Your line keeps that gap everywhere.`,
            answer: t.gap ?? 0,
            tone: "c",
            diagnose: (x: number) => (x === (t.gap ?? 0) ? null : "Count again. Touch each square as you count."),
          }
        : whyBy(
            choice(
              {
                prompt: "Which dot is where your line crosses the blue line?",
                hint: "Follow your line from P until it meets the blue line.",
                showMe: `They cross at ${cross}. The corner checker fits there.`,
                showMeHoldMs: playMs(show.frames, show.at.after, show.at.fit),
                explain: `They cross at ${cross}.`,
              },
              cross,
              (t.marks ?? []).map((m) => m.name).filter((x) => x !== cross)
            ),
            (x) => `Your line does not go through ${x}.`
          ),
    ],
    wrapUp:
      want === "parallel" ? (
        <>
          Your line stays {t.gap} {t.gap === 1 ? "square" : "squares"} from the blue line. They are <C>parallel</C>.
        </>
      ) : (
        <>
          Your line crosses the blue line at {cross}, at a right angle. They are <C>perpendicular</C>.
        </>
      ),
  };
}

function Preview() {
  const f = useMemo(() => acrossFrames(WATCH_PAR), []);
  return <div className="lasc-preview">{still(f.frames, f.at.verdict, "Two parallel lines")}</div>;
}

export const parallelPerpendicular: Unit = {
  id: "parallelPerpendicular",
  title: "Parallel & Perpendicular Lines",
  goal: "Check if two lines are parallel, perpendicular or neither. Find parallel and perpendicular sides in a shape.",
  standard: "4.G.1",
  keyIdea: (
    <>
      <p>
        <C>Parallel</C> lines keep the same gap everywhere. They never meet.
      </p>
      <p>
        <C>Perpendicular</C> lines cross at right angles. Lay the corner checker where they cross.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Parallel?", make: (b) => acrossProblem(b === "meetLater" ? "meetLater" : "parallel"), buckets: ["parallel", "meetLater"], bucketNames: { parallel: "Parallel lines", meetLater: "Lines that meet off the page" } },
    { label: "Perpendicular?", make: (b) => crossProblem(b === "oblique" ? "oblique" : "perpendicular"), buckets: ["perpendicular", "oblique"], bucketNames: { perpendicular: "Perpendicular lines", oblique: "Lines that cross, not at a right angle" } },
    // Round 2 (E2-27): each kind on its own tab, named for its question word.
    { label: "Parallel sides", make: () => inShapeProblem(), buckets: ["inShape"] },
    { label: "Perpendicular sides", make: () => perpSideProblem(), buckets: ["perpSide"] },
    { label: "Draw it", make: () => drawProblem(), buckets: ["draw"] },
  ],
  requiredBuckets: [...U2_BUCKETS],
  test: parallelPerpendicularTest,
};
