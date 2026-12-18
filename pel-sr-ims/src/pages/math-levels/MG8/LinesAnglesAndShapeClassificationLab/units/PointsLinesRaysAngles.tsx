import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoPlay, GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { ACard, Arc, C, Fig, Pts, RMark, LScene, Seg, hairName, polar, type Built } from "../diagrams/kit";
import {
  FIG_ENDS,
  FIG_NAME,
  LETTERS_FOR,
  NAME_PAIRS,
  angleDegFor,
  angleFrames,
  figureFrames,
  kindOfDeg,
  makeAngleSpec,
  makeFigSpec,
  namedAngleFrames,
  nearRightFrames,
  oneAngleFrames,
  segRayLineFrames,
  shapeAnglesFrames,
  shapeFrames,
  threeAnglesFrames,
  type FigKind,
} from "../diagrams/scenes1";
import { dotAt } from "../diagrams/draw";
import { drawPractice } from "../diagrams/drawSteps";
import { fitTaps, picSteps, toolPic } from "../diagrams/tool";
import { whyBy, ynStep } from "./testKit";
import { letterStep } from "../diagrams/letterStep";
import { DRAW_GRID, drawPoints, drawPrompt, figureDrawSpec } from "../diagrams/figDraw";
import { makeQuadWithRights, makeShapeWithOne } from "../lib/unit1Gen";
import type { AngleType } from "../lib/geometry";
import { pointsLinesRaysAnglesTest } from "./PointsLinesRaysAnglesTest";

// ============================================================================
// Unit 1 · Points, Lines, Rays & Angles (4.G.1). Rebuilt 2026-12-17 from
// look-2026-12-11.md + mockup (every decision's Recommended option; Mr. Lee
// did not answer the mockup). Watch pair: Segment, ray, line · What makes an
// angle; tabs: Almost a right angle · Angles inside a shape.
// ============================================================================

const LOOK = {
  seg: { target: "u1-seg", label: "Watch: Segment, ray, line", say: "Look here. A line segment stops at both ends." },
  ray: { target: "u1-ray", label: "Watch: Segment, ray, line, the ray", say: "Look here. An arrow means it keeps going." },
  // Round 3 (C3-01): Check Look-heres open a method step, never a step that says that question's answer.
  ends: { target: "u1-ends", label: "Watch: Segment, ray, line, the endpoints", say: "Look here. An endpoint is where it stops. An arrow keeps going." },
  line0: { target: "u1-line0", label: "Watch: Segment, ray, line, the line", say: "Look here. Count the endpoints. Each figure has its own number." },
  rayStart: { target: "u1-ray-start", label: "Watch: What makes an angle, one ray", say: "Look here. Count the rays that start at the point." },
  acute: { target: "u1-acute", label: "Watch: What makes an angle, turned in", say: "Look here. Inside the card is acute. Where is your ray?" },
  angle: { target: "u1-angle", label: "Watch: What makes an angle", say: "Look here. Two rays from one point make an angle." },
  vertex: { target: "u1-vertex", label: "Watch: What makes an angle, the vertex", say: "Look here. The rays meet at the vertex." },
  right: { target: "u1-right", label: "Watch: What makes an angle, the corner checker", say: "Look here. Lay the corner checker in the angle." },
  obtuse: { target: "u1-obtuse", label: "Watch: What makes an angle, open wide", say: "Look here. The ray is outside the corner checker." },
  near: { target: "u1-near", label: "Watch: Almost a right angle", say: "Look here. Almost square is not a right angle." },
  shape: { target: "u1-shape", label: "Watch: Angles inside a shape", say: "Look here. Check each corner." },
  shapeObtuse: { target: "u1-shape-obtuse", label: "Watch: Angles inside a shape, the wide corner", say: "Look here. This angle is bigger than a right angle." },
  shapeAcute: { target: "u1-shape-acute", label: "Watch: Angles inside a shape, the narrow corner", say: "Look here. This angle is smaller than a right angle." },
};

function Watch() {
  const ex = useMemo(() => ({ s: segRayLineFrames(), a: angleFrames(), n: nearRightFrames(), sh: shapeAnglesFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Segment, ray, line and What makes an angle"
      examples={[
        { id: "srl", label: "Segment, ray, line", frames: ex.s.frames, spot: LOOK.seg.target, lookFrom: ex.s.at.seg, moreSpots: [{ spot: LOOK.ray.target, lookFrom: ex.s.at.ray }, { spot: LOOK.ends.target, lookFrom: ex.s.at.ends }, { spot: LOOK.line0.target, lookFrom: ex.s.at.line0 }] },
        {
          id: "angle",
          label: "What makes an angle",
          frames: ex.a.frames,
          spot: LOOK.angle.target,
          lookFrom: ex.a.at.angle,
          moreSpots: [
            { spot: LOOK.vertex.target, lookFrom: ex.a.at.vertex },
            { spot: LOOK.rayStart.target, lookFrom: ex.a.at.start + 1 },
            { spot: LOOK.right.target, lookFrom: ex.a.at.right },
            { spot: LOOK.acute.target, lookFrom: ex.a.at.acute },
            { spot: LOOK.obtuse.target, lookFrom: ex.a.at.obtuse },
          ],
        },
        { id: "near", label: "Almost a right angle", frames: ex.n.frames, spot: LOOK.near.target, lookFrom: ex.n.at.gap },
        {
          id: "shape",
          label: "Angles inside a shape",
          frames: ex.sh.frames,
          spot: LOOK.shape.target,
          lookFrom: ex.sh.at.check,
          moreSpots: [
            { spot: LOOK.shapeObtuse.target, lookFrom: ex.sh.at.obtuse },
            { spot: LOOK.shapeAcute.target, lookFrom: ex.sh.at.acute },
          ],
        },
      ]}
    />
  );
}

// ============================================================================
// CHECK: one question at a time; 4 of 9 answers typed; every Yes / No has a
// follow-up. Check pictures differ from the Watch's.
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const KIND_OPTS = [
  { id: "acute", label: "acute" },
  { id: "right", label: "right" },
  { id: "obtuse", label: "obtuse" },
];

// Q3: 1 right angle (at B), A and C acute, D obtuse; not the Watch's shape (right angles at A and D).
// Round 3 (C3-01): the answer (1) is not the Watch's count (2 right angles).
const Q3_PTS: Pt[] = [
  [0, 0],
  [5, 0],
  [5, 4],
  [1, 3],
];

function PointsCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => figureFrames({ kind: "ray", names: ["M", "N"], deg: 20, start: 1 }), []);
  // Round 1 (C1-16): not the Watch's last angle (100°, first ray flat).
  const q2 = useMemo(() => oneAngleFrames({ deg: 104, base: 15, ccw: true }), []);
  const q3 = useMemo(() => shapeFrames(Q3_PTS, { target: 3 }), []);
  const q3a = useMemo(() => shapeFrames(Q3_PTS, { target: [0, 2] }), []);
  const q4 = useMemo(() => namedAngleFrames({ deg: 60, base: 200, ccw: false, names: ["K", "G", "H"] }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <C>endpoints</C> does this figure have?
              </>
            }
            answer={1}
            tone="c"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.endsDo, from: q1.at.ask, to: q1.at.ends }, "A figure through M and N")}
            nudge="Look at each end. An arrow means it keeps going."
            why={{ 2: "One end has an arrow. That end keeps going.", 0: "One end stops at a dot. That is an endpoint." }}
            showText="Watch: one end stops at a dot. The other keeps going. 1 endpoint."
            praise={
              <>
                Yes! 1 <C>endpoint</C>.
              </>
            }
            look={LOOK.ends}
            then={[
              {
                prompt: "So what is it?",
                answer: "ray",
                options: [
                  { id: "segment", label: "a line segment" },
                  { id: "ray", label: "a ray" },
                  { id: "line", label: "a line" },
                ],
                picture: geoPic(q1.frames, { ask: q1.at.ends, from: q1.at.ends, to: q1.at.name }, "A figure through M and N"),
                nudge: "1 endpoint, and it keeps going one way.",
                why: { segment: "A line segment has 2 endpoints.", line: "A line has 0 endpoints." },
                showText: "It starts at one end and keeps going. It is a ray.",
                praise: "Yes! It is a ray.",
                look: LOOK.line0,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is this a right angle?"
            picture={toolPic(q2.frames, q2.at.ask, q2.spots, "An angle")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ask} to={q2.at.check} />}
            options={yesNo}
            answer="no"
            why={{ yes: "It looks almost square. Lay the corner checker in it." }}
            showText={
              <>
                The ray is outside the <C>corner checker</C>. It is not a right angle.
              </>
            }
            praise="Yes, you are correct! The corner checker does not fit."
            look={LOOK.near}
            then={[
              {
                prompt: "What kind of angle is it?",
                answer: "obtuse",
                options: KIND_OPTS,
                picture: geoPic(q2.frames, { ask: q2.at.check, from: q2.at.check, to: q2.at.kind }, "An angle with the corner checker"),
                nudge: "Is the ray inside or outside the corner checker?",
                why: { acute: "Inside the checker is acute. This ray is outside.", right: "The checker does not fit. It is not a right angle." },
                showText: "The ray is outside the corner checker. The angle is bigger than a right angle. It is obtuse.",
                praise: (
                  <>
                    Yes! It is <C>obtuse</C>.
                  </>
                ),
                look: LOOK.acute,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                How many <C>right angles</C> does this shape have?
              </>
            }
            answer={1}
            tone="c"
            picture={(m) => (m === "ask" || m === "wrong" ? toolPic(q3.frames, q3.at.ask, q3.spots, "A shape with corners A, B, C and D") : geoPic(q3.frames, { ask: q3.at.ask, hint: q3.at.ask, from: q3.at.ask, to: q3.at.rights }, "A shape with corners A, B, C and D")(m))}
            nudge="Lay the corner checker in each corner. Count where it fits."
            why={{ 0: "Check every corner. It fits in one of them.", 2: "Some corners only look square. Look for a gap.", 4: "Not every corner is square. Look for a gap.", 3: "Check again. Look for a gap at each corner." }}
            showText="Watch: the corner checker fits only at B. 1 right angle."
            praise={
              <>
                Yes! 1 <C>right angle</C>.
              </>
            }
            look={LOOK.shape}
            then={[
              {
                prompt: "At which vertex is the obtuse angle?",
                answer: "D",
                options: LETTERS_FOR(4).map((l) => ({ id: l, label: l })),
                picture: geoPic(q3.frames, { ask: q3.at.rights, from: q3.at.rights, to: q3.at.target }, "A shape with corners A, B, C and D"),
                nudge: "Obtuse is bigger than a right angle. Find the widest corner.",
                why: { A: "The angle at A is narrow. It is smaller than a right angle.", B: "The checker fits at B. It is a right angle.", C: "The angle at C is smaller than a right angle. Look for a wider corner." },
                showText: "The angle at D is wider than a right angle. It is obtuse.",
                praise: "Yes! The angle at D is obtuse.",
                look: LOOK.shapeObtuse,
              },
              {
                prompt: (
                  <>
                    How many <C>acute</C> angles does this shape have?
                  </>
                ),
                answer: 2,
                tone: "c",
                picture: geoPic(q3a.frames, { ask: q3a.at.rights, hint: q3a.at.rights, from: q3a.at.rights, to: q3a.at.target }, "A shape with corners A, B, C and D"),
                nudge: "Acute is smaller than a right angle. Find the narrow corners.",
                why: { 1: "Check every corner. Is C smaller than a right angle too?", 3: "B is a right angle and D is obtuse. They are not acute.", 0: "Look at A. Is it smaller than a right angle?" },
                showText: "The angles at A and C are smaller than a right angle. 2 acute angles.",
                praise: (
                  <>
                    Yes! 2 <C>acute</C> angles, at A and C.
                  </>
                ),
                look: LOOK.shapeAcute,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="How many rays make this angle?"
            answer={2}
            tone="c"
            picture={geoPic(q4.frames, { ask: q4.at.ask, hint: q4.at.rays, from: q4.at.ask, to: q4.at.rays }, "An angle with points K, G and H")}
            nudge="Look for the arrows. Each ray has one."
            why={{ 1: "Count both rays. Each one has an arrow.", 3: "There are only 2 arrows. Count the rays again." }}
            showText="Watch: 2 rays start at the same point. 2 rays make an angle."
            praise="Yes! 2 rays make an angle."
            look={LOOK.rayStart}
            then={[
              {
                // Round 3 (C3-01): which point, not the word "vertex" (the Watch step says the word).
                prompt: (
                  <>
                    Which point is the <C>vertex</C>?
                  </>
                ),
                answer: "G",
                options: [
                  { id: "K", label: "K" },
                  { id: "G", label: "G" },
                  { id: "H", label: "H" },
                ],
                picture: geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.vertex }, "An angle with points K, G and H"),
                nudge: "The vertex is the point where the two rays meet.",
                why: { K: "K is a point on one ray. The vertex is where the 2 rays meet.", H: "H is a point on one ray. The vertex is where the 2 rays meet." },
                showText: "The rays meet at G. G is the vertex.",
                praise: (
                  <>
                    Yes! G is the <C>vertex</C>.
                  </>
                ),
                look: LOOK.vertex,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE: the Watch, then "Now you try" (decision 11A): turn a ray to make
// each kind of angle. The corner checker checks each one (it is never
// praised before it is right).
// ============================================================================

const TRY_DEGS = [30, 45, 60, 80, 90, 100, 120, 135, 150];

/** One frame per angle size: a ray that turns, with the corner checker laid in it. */
function tryFrames() {
  const W = 320;
  const H = 210;
  const V: Pt = [150, 180];
  const p1 = polar(V, 0, 130);
  const sc = new LScene(W, H);
  const at: number[] = [];
  TRY_DEGS.forEach((deg, i) => {
    const p2 = polar(V, -deg, 120);
    const right = kindOfDeg(deg) === "right";
    const parts = { arc: { V, p1, p2, r: 30 }, card: { V, alongPt: p1, towardPt: p2, size: 56, fits: right, verdict: false }, b: { a: V, b: p2, arrows: [false, true] as [boolean, boolean], ext: 16 }, rm: { V, p1, p2, on: right } };
    if (i === 0) {
      sc.add("card", ACard, parts.card);
      sc.add("arc", Arc, parts.arc);
      sc.add("a", Fig, { a: V, b: p1, arrows: [false, true] as [boolean, boolean], ext: 16 });
      sc.add("b", Fig, parts.b);
      sc.add("rm", RMark, parts.rm);
      sc.add("pts", Pts, { pts: [{ p: V }] });
    } else {
      sc.mod("card", parts.card).mod("arc", parts.arc).mod("b", parts.b).mod("rm", parts.rm);
    }
    at.push(sc.snap(""));
  });
  return { frames: sc.frames, at };
}

function NowTry() {
  const t = useMemo(() => tryFrames(), []);
  const [i, setI] = useState(2);
  const [checked, setChecked] = useState(-1);
  const [made, setMade] = useState<Record<AngleType, boolean>>({ acute: false, right: false, obtuse: false });
  const kind = kindOfDeg(TRY_DEGS[i]);
  const mark = () => {
    setChecked(i);
    setMade((m) => ({ ...m, [kind]: true }));
  };
  const all = made.acute && made.right && made.obtuse;
  return (
    <div {...lookHereSpot("u1-try")} className="lasc-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Turn the ray. Make an acute, a right and an obtuse angle.
      </ReadAloud>
      <div className="lasc-trypic">{still(t.frames, t.at[i], "An angle you can open and close")}</div>
      <div className="control-row" data-readaloud-part>
        <button type="button" className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
          Close it
        </button>
        <button type="button" className="btn ghost" disabled={i === TRY_DEGS.length - 1} onClick={() => setI(i + 1)}>
          Open it
        </button>
        <button type="button" className="btn primary" onClick={mark}>
          Check this angle
        </button>
      </div>
      {checked === i && (
        <ReadAloud as="p" className="feedback good" role="status" style={{ margin: 0 }}>
          {kind === "right" ? (
            <>
              The <C>corner checker</C> fits. A right angle!
            </>
          ) : kind === "acute" ? (
            <>
              The ray is inside the <C>corner checker</C>. An acute angle!
            </>
          ) : (
            <>
              The ray is outside the <C>corner checker</C>. An obtuse angle!
            </>
          )}
        </ReadAloud>
      )}
      <p className="lasc-tally" data-readaloud-part data-tts-say={`Acute: ${made.acute ? "done" : "not yet"}. Right: ${made.right ? "done" : "not yet"}. Obtuse: ${made.obtuse ? "done" : "not yet"}.${all ? " You made all 3!" : ""}`}>
        Acute {made.acute ? "✓" : "○"} · Right {made.right ? "✓" : "○"} · Obtuse {made.obtuse ? "✓" : "○"}
        {all ? " · You made all 3!" : ""}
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
      {(introActive || showCheck) && <PointsCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE. Every kind has a typed step; every Yes / No has a follow-up and
// is Yes about half the time. Near-right angles are 10 to 14 degrees off.
// ============================================================================

export const U1_BUCKETS = ["figure", "angle", "nearRight", "inShape", "draw"] as const;

const FIG_CHOICE: Record<FigKind | "angle", string> = { segment: "a line segment", ray: "a ray", line: "a line", angle: "an angle" };
const ANGLE_NAMES: [string, string, string][] = [
  ["A", "B", "C"],
  ["P", "Q", "R"],
  ["X", "Y", "Z"],
  ["D", "E", "F"],
  ["K", "L", "M"],
];

/** Segment, ray, line: count its endpoints, then name it. Angle: name it, then its vertex (round 1, C1-04: the "2 rays" count is gone). */
function figureProblem(): Problem {
  const kind = pick(["segment", "ray", "line", "angle"] as const);
  if (kind === "angle") {
    const names = pick(ANGLE_NAMES);
    // The vertex is not always the middle letter of the list on screen.
    const order = shuffle([0, 1, 2]);
    const shown = order.map((k) => names[k]) as [string, string, string];
    const s = { ...makeAngleSpec(angleDegFor(pick(["acute", "right", "obtuse"] as const))), names: shown };
    const f = namedAngleFrames(s);
    const v = shown[1];
    return {
      title: "What is it?",
      bucket: "figure",
      story: <>Look at the figure.</>,
      visual: picSteps([
        { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.rays, from: f.at.ask, to: f.at.rays }, label: "A figure" },
        { frames: f.frames, plan: { ask: f.at.rays, hint: f.at.rays, from: f.at.rays, to: f.at.vertex }, label: "A figure" },
      ]),
      steps: [
        choice(
          {
            prompt: "What is it?",
            hint: "Count the rays. Do they start at the same point?",
            showMe: "2 rays start at one point. They make an angle.",
            showMeHoldMs: playMs(f.frames, f.at.ask, f.at.rays),
            explain: "It is an angle.",
          },
          FIG_CHOICE.angle,
          [FIG_CHOICE.segment, FIG_CHOICE.ray, FIG_CHOICE.line]
        ),
        // Round 3 (C3-06, lead call): the vertex is typed (its letter), not picked.
        letterStep(
          {
            prompt: "Which point is the vertex? Type its letter.",
            hint: "The vertex is the point where the two rays meet.",
            showMe: `The rays meet at ${v}.`,
            showMeHoldMs: playMs(f.frames, f.at.rays, f.at.vertex),
            explain: `${v} is the vertex.`,
          },
          v,
          (x) => (shown.includes(x) ? `${x} is a point on one ray. The vertex is where the 2 rays meet.` : null)
        ),
      ],
      wrapUp: (
        <>
          2 rays meet at {v}. It is an angle with vertex {v}.
        </>
      ),
    };
  }
  const spec = makeFigSpec(kind);
  const f = figureFrames(spec);
  const k = FIG_ENDS[kind];
  return {
    title: "What is it?",
    bucket: "figure",
    story: <>Look at the figure.</>,
    visual: picSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.endsDo, from: f.at.ask, to: f.at.ends }, label: "A figure" },
      { frames: f.frames, plan: { ask: f.at.ends, hint: f.at.ends, from: f.at.ends, to: f.at.name }, label: "A figure" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <C>endpoints</C> does it have?
          </>
        ),
        hint: "Look at each end. An arrow means it keeps going.",
        showMe: `${k} ${k === 1 ? "end stops" : "ends stop"} at a dot. ${k} ${k === 1 ? "endpoint" : "endpoints"}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.ends),
        explain: `${k} ${k === 1 ? "endpoint" : "endpoints"}.`,
        answer: k,
        tone: "c",
        diagnose: (x) => (x > k ? "An end with an arrow keeps going. It is not an endpoint." : x < k ? "An end that stops at a dot, with no arrow, is an endpoint." : null),
      },
      choice(
        {
          prompt: "What is it?",
          hint: "2 endpoints: a line segment. 1: a ray. 0: a line.",
          showMe: k === 2 ? "It stops at both ends. A line segment." : k === 1 ? "It starts at one end and keeps going. A ray." : "It keeps going both ways. A line.",
          showMeHoldMs: playMs(f.frames, f.at.ends, f.at.name),
          explain: `It is ${FIG_CHOICE[kind]}.`,
        },
        FIG_CHOICE[kind],
        (["segment", "ray", "line", "angle"] as const).filter((x) => x !== kind).map((x) => FIG_CHOICE[x])
      ),
    ],
    wrapUp: (
      <>
        {k} <C>{k === 1 ? "endpoint" : "endpoints"}</C>. It is {FIG_CHOICE[kind]}.
      </>
    ),
  };
}

const KIND_WORD: Record<AngleType, string> = { acute: "acute", right: "right", obtuse: "obtuse" };

const OUT_WORD: Record<AngleType, string> = { acute: "The ray lands inside the corner checker.", right: "The corner checker fits.", obtuse: "The ray is outside the corner checker." };

/**
 * Three angles. Is angle k a right angle (Yes half the time)? Then the kind of
 * an angle the Yes / No did not settle: after a Yes another angle, after a No
 * angle k itself (acute or obtuse). Then how many right angles in all (each
 * other angle is right half the time, so the count spreads 0 to 3).
 * "nearRight": the "No" angle is 10 to 14 degrees from a right angle. The
 * student can lay the corner checker on every angle (round 1, C1-01).
 */
function angleProblem(bucket: "angle" | "nearRight"): Problem {
  const k = pick([0, 1, 2]);
  const yes = Math.random() < 0.5;
  const kDeg = yes ? 90 : bucket === "nearRight" ? angleDegFor(pick(["nearAcute", "nearObtuse"] as const)) : angleDegFor(pick(["acute", "obtuse"] as const));
  const degs = [0, 1, 2].map((i) => (i === k ? kDeg : Math.random() < 0.5 ? 90 : angleDegFor(pick(["acute", "obtuse", "nearAcute", "nearObtuse"] as const))));
  const kind = kindOfDeg(kDeg);
  const n = degs.filter((d) => kindOfDeg(d) === "right").length;
  // Round 1 (C1-02): the kind question is about an angle the Yes / No did not settle.
  const j = yes ? pick([0, 1, 2].filter((i) => i !== k)) : k;
  const jKind = kindOfDeg(degs[j]);
  const one = threeAnglesFrames(degs, k);
  const oneJ = threeAnglesFrames(degs, j);
  const all = threeAnglesFrames(degs);
  return {
    title: "Right angle?",
    bucket,
    story: <>Look at angles 1, 2 and 3.</>,
    visual: picSteps([
      { frames: one.frames, plan: { ask: one.at.ask, hint: one.at.check, from: one.at.ask, to: one.at.check }, label: "Angles 1, 2 and 3", spots: one.spots, playOnWrong: true },
      { frames: oneJ.frames, plan: { ask: j === k ? oneJ.at.check : oneJ.at.ask, hint: oneJ.at.check, from: oneJ.at.ask, to: oneJ.at.check }, label: "Angles 1, 2 and 3", spots: j === k ? undefined : oneJ.spots },
      { frames: all.frames, plan: { ask: all.at.ask, hint: all.at.check, from: all.at.ask, to: all.at.count }, label: "Angles 1, 2 and 3", spots: all.spots, toolOnHint: true },
    ]),
    steps: [
      ynStep(
        yes,
        {
          prompt: `Is angle ${k + 1} a right angle?`,
          hint: (
            <>
              Look at the <C>corner checker</C> in angle {k + 1}. Does it fit?
            </>
          ),
          showMe: OUT_WORD[kind],
          showMeHoldMs: playMs(one.frames, one.at.ask, one.at.check),
          explain: yes ? `Yes! Angle ${k + 1} is a right angle.` : `Yes, you are correct! The corner checker does not fit angle ${k + 1}.`,
        },
        yes ? `Watch. The corner checker fits angle ${k + 1}.` : kind === "acute" ? "Watch. The ray lands inside the corner checker. There is a gap." : "Watch. The ray is outside the corner checker."
      ),
      whyBy(
        choice(
          {
            prompt: `What kind of angle is angle ${j + 1}?`,
            hint: j === k ? "Is the ray inside or outside the corner checker?" : `Look at the corner checker in angle ${j + 1}. Is the ray inside, on the edge or outside?`,
            showMe: jKind === "right" ? "It fits: a right angle." : jKind === "acute" ? "Inside the checker: smaller than a right angle. Acute." : "Outside the checker: bigger than a right angle. Obtuse.",
            showMeHoldMs: playMs(oneJ.frames, oneJ.at.ask, oneJ.at.check),
            explain: `Angle ${j + 1} is ${KIND_WORD[jKind]}.`,
          },
          KIND_WORD[jKind],
          (["acute", "right", "obtuse"] as AngleType[]).filter((x) => x !== jKind).map((x) => KIND_WORD[x])
        ),
        (x) => (x === "right" ? "The corner checker does not fit. It is not a right angle." : x === "acute" ? "Acute means the ray lands inside the checker. Look again." : "Obtuse means the ray is outside the checker. Look again.")
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many of the 3 angles are <C>right angles</C>?
          </>
        ),
        hint: "Lay the corner checker in each angle. Count where it fits.",
        showMe: `It fits in ${n === 0 ? "none of them" : n === 1 ? "1 angle" : `${n} angles`}.`,
        showMeHoldMs: playMs(all.frames, all.at.ask, all.at.count),
        explain: `${n} right ${n === 1 ? "angle" : "angles"}.`,
        answer: n,
        tone: "c",
        diagnose: (x) => (x > 3 ? "There are only 3 angles." : x > n ? "Some angles only look square. Look for a gap at the checker." : x < n ? "Lay the checker in every angle. It fits in more of them." : null),
      },
    ],
    wrapUp: (
      <>
        {n} <C>right {n === 1 ? "angle" : "angles"}</C>.{bucket === "nearRight" ? " Almost square is not a right angle." : ""}
      </>
    ),
  };
}

/** A shape: count its right angles; then at which vertex is the one obtuse (acute, right) angle. */
function inShapeProblem(): Problem {
  let pts: Pt[];
  let types: AngleType[];
  for (;;) {
    // Round 3 (C3-04): tap circles at least 44 px apart.
    const s = fitTaps(() => (Math.random() < 0.65 ? makeQuadWithRights(pick([0, 1, 2] as const)) : makeShapeWithOne(pick(["obtuse", "right"] as AngleType[]), 3)), (x) => shapeFrames(x.pts).spots);
    pts = s.pts;
    types = s.types;
    if ((["obtuse", "acute", "right"] as AngleType[]).some((t) => types.filter((x) => x === t).length === 1)) break;
  }
  const once = (["obtuse", "acute", "right"] as AngleType[]).filter((t) => types.filter((x) => x === t).length === 1);
  const t = pick(once);
  const target = types.indexOf(t);
  const f = shapeFrames(pts, { target });
  const names = LETTERS_FOR(pts.length);
  const k = types.filter((x) => x === "right").length;
  return {
    title: "Angles in a shape",
    bucket: "inShape",
    story: <>Look at the corners of the shape.</>,
    visual: picSteps([
      // Round 3 (C3-02): the hint picture is the plain picture with the tool (no ✓ / ✗ count); the marks are for Show me.
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.ask, from: f.at.ask, to: f.at.rights }, label: "A shape with named corners", spots: f.spots, toolOnHint: true },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.ask, from: f.at.rights, to: f.at.target }, label: "A shape with named corners", spots: f.spots, toolOnHint: true },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <C>right angles</C> does it have?
          </>
        ),
        hint: "Lay the corner checker in each corner. Count where it fits.",
        showMe: `The checker fits ${k === 0 ? "no corner" : k === 1 ? "1 corner" : `${k} corners`}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.rights),
        explain: `${k} right ${k === 1 ? "angle" : "angles"}.`,
        answer: k,
        tone: "c",
        diagnose: (x) => (x > pts.length ? `It has only ${pts.length} corners.` : x > k ? "Some corners only look square. Lay the checker in each one and look for a gap." : x < k ? "Lay the checker in every corner. It fits in more of them." : null),
      },
      whyBy(
        choice(
        {
          prompt: `At which vertex is the ${KIND_WORD[t]} angle?`,
          hint: t === "obtuse" ? "Obtuse is bigger than a right angle. Find the widest corner." : t === "acute" ? "Acute is smaller than a right angle. Find the narrow corner." : "Find the corner where the checker fits.",
          showMe: `The angle at ${names[target]} is ${KIND_WORD[t]}.`,
          showMeHoldMs: playMs(f.frames, f.at.rights, f.at.target),
          explain: `${names[target]}.`,
        },
        names[target],
        names.filter((x) => x !== names[target])
        ),
        (x) => {
          const tx = types[names.indexOf(x)];
          return tx === "right" ? `The checker fits at ${x}. It is a right angle.` : tx === "acute" ? `The angle at ${x} is smaller than a right angle. It is acute.` : `The angle at ${x} is bigger than a right angle. It is obtuse.`;
        }
      ),
    ],
    wrapUp: (
      <>
        {k} <C>right {k === 1 ? "angle" : "angles"}</C>. The angle at {names[target]} is {KIND_WORD[t]}.
      </>
    ),
  };
}

// ---------------------------------------------------------------------------
// Draw it (decision 4A): tap 2 dots, then add the arrows
// ---------------------------------------------------------------------------

/** Show me for the drawing: the figure drawn between P and Q (its kind). */
function drawShowFrames(kind: FigKind, p: number, q: number): Built<"ask" | "drawn"> {
  const g = DRAW_GRID;
  const W = g.x0 * 2 + (g.cols - 1) * g.gap;
  const H = g.y0 * 2 + (g.rows - 1) * g.gap;
  const at = dotAt(g);
  const sc = new LScene(W, H);
  const a = at(p);
  const b = at(q);
  sc.add("fig", Fig, { a, b, drawn: false, arrows: [false, false] as [boolean, boolean] });
  sc.add("pts", Pts, { pts: [{ p: a }, { p: b }] });
  const ask = sc.snap("Tap the 2 dots.");
  sc.mod("fig", { drawn: true });
  sc.snap("The dots join.");
  sc.mod("fig", { arrows: kind === "line" ? [true, true] : kind === "ray" ? [false, true] : [false, false] });
  const drawn = sc.snap(kind === "segment" ? "No arrows: it stops at both ends." : kind === "ray" ? "One arrow, past the second point." : "An arrow at each end.");
  return { frames: sc.frames, at: { ask, drawn } };
}

function drawProblem(): Problem {
  const kind = pick(["segment", "ray", "line"] as FigKind[]);
  const n = pick(NAME_PAIRS);
  const { p, q } = drawPoints();
  const spec = figureDrawSpec(kind, p, q, n);
  const show = drawShowFrames(kind, p, q);
  const k = FIG_ENDS[kind];
  return {
    title: "Draw it",
    bucket: "draw",
    story: <>{drawPrompt(kind, n)}</>,
    visual: (done: number, help?: VisualHelp) => {
      if (help?.showMe && help.step === 0) return <GeoPlay frames={show.frames} from={show.at.ask} to={show.at.drawn} />;
      if (done >= 1 && help?.showMe) return still(show.frames, show.at.drawn, "The drawing");
      return null;
    },
    steps: [
      drawPractice(
        {
          prompt: `Tap ${n[0]} and ${n[1]}. Then add any arrows it needs.`,
          hint: kind === "segment" ? "A line segment stops at both ends: no arrows." : kind === "ray" ? `A ray starts at ${n[0]} and keeps going past ${n[1]}: one arrow.` : "A line keeps going both ways: 2 arrows.",
          showMe: `Join ${n[0]} and ${n[1]}. ${kind === "segment" ? "No arrows." : kind === "ray" ? `Add an arrow past ${n[1]}.` : "Add an arrow at each end."}`,
          showMeHoldMs: playMs(show.frames, show.at.ask, show.at.drawn),
          // Round 2 (E2-33): the name is spoken letter by letter; the chip shows "PQ" (hair space).
          explain: (
            <>
              You drew {FIG_NAME[kind]} <Seg n={`${n[0]}${n[1]}`} />.
            </>
          ),
        },
        spec,
        `${FIG_NAME[kind]} ${hairName(`${n[0]}${n[1]}`)}`
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>endpoints</C> does your drawing have?
          </>
        ),
        hint: "An end with no arrow stops. It is an endpoint.",
        showMe: `${k} ${k === 1 ? "endpoint" : "endpoints"}.`,
        explain: `${k} ${k === 1 ? "endpoint" : "endpoints"}.`,
        answer: k,
        tone: "c",
        diagnose: (x: number) => (x === k ? null : x > k ? "An end with an arrow keeps going. It is not an endpoint." : "Look at each end. Does it stop at a dot?"),
      },
    ],
    wrapUp: (
      <>
        A {FIG_NAME[kind]} has {k} <C>{k === 1 ? "endpoint" : "endpoints"}</C>.
      </>
    ),
  };
}

function Preview() {
  const f = useMemo(() => angleFrames(), []);
  return <div className="lasc-preview">{still(f.frames, f.at.right, "A right angle with the corner checker")}</div>;
}

export const pointsLinesRaysAngles: Unit = {
  id: "pointsLinesRaysAngles",
  title: "Points, Lines, Rays & Angles",
  goal: "Name a line segment, a ray and a line. Check if an angle is acute, right or obtuse.",
  standard: "4.G.1",
  keyIdea: (
    <>
      <p>
        Count the <C>endpoints</C>: a line segment has 2, a ray has 1, a line has 0. An arrow means it keeps going.
      </p>
      <p>
        Lay the <C>corner checker</C> in an angle. It fits: right. The ray is inside: acute. Outside: obtuse.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "What is it?", make: () => figureProblem(), buckets: ["figure"] },
    { label: "Right angle?", make: (b) => angleProblem(b === "nearRight" ? "nearRight" : "angle"), buckets: ["angle", "nearRight"], bucketNames: { angle: "Right angle or not", nearRight: "Almost a right angle" } },
    { label: "Angles in a shape", make: () => inShapeProblem(), buckets: ["inShape"] },
    { label: "Draw it", make: () => drawProblem(), buckets: ["draw"] },
  ],
  requiredBuckets: [...U1_BUCKETS],
  test: pointsLinesRaysAnglesTest,
};

