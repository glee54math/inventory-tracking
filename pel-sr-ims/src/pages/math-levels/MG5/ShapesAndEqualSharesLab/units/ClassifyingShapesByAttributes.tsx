import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, customStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { A, B, C, COUNT, NAME_OF, SHAPE_NAMES, GeoShow, dentAt, fitPts, geoPic, geoSteps, makeShape, playMs, regular, still, type ShapeName } from "../diagrams/ses";
import {
  FACE_ORDER,
  PAIR_OF,
  countFrames,
  countToNameFrames,
  cubeCountFrames,
  cubeFrames,
  cubePairFrames,
  drawItFrames,
  drawSampleFrames,
  lookLikeFrames,
  threeShapesFrames,
  type Face,
} from "../diagrams/scenes1";
import { DotGridDraw, dotsText, drawWhyText, type DrawBad } from "../../../shared/anim/DotGridDraw";
import { classifyingShapesTest } from "./ClassifyingShapesByAttributesTest";

// ============================================================================
// WATCH (approved mockup, Unit 1): Count to name it · Does it look like one?
// (pair), then the tabs A cube (decision 8: faces 1 to 6 in pairs order) and
// Draw it (decision 10). Sides orange, angles violet, faces blue (decision 5).
// ============================================================================

// Check numbers are kept off the Watch answers (Watch: a pentagon, a dented
// hexagon, a cube, a quadrilateral; Check: a hexagon, a dented pentagon, a
// dart, a cube's faces).
const LOOK = {
  sides: { target: "u1-count-sides", label: "Watch: Count to name it, the sides", say: "Look here. Start at the dot. Go around once." },
  angles: { target: "u1-count-angles", label: "Watch: Count to name it, the angles", say: "Look here. Count each angle once." },
  name: { target: "u1-count-name", label: "Watch: Count to name it, the name", say: "Look here. The count tells the name." },
  pointsIn: { target: "u1-look-in", label: "Watch: Does it look like one?", say: "Look here. This angle points in. It counts too." },
  lopsided: { target: "u1-draw-lopsided", label: "Watch: Draw it, the lopsided one", say: "Look here. Count the angles, not the look." },
  cube: { target: "u1-cube-pairs", label: "Watch: A cube", say: "Look here. Count the faces you can't see too." },
  cubeAll: { target: "u1-cube-all", label: "Watch: A cube, each face", say: "Look here. Look at each face." },
  // Round 2 (SHC2-02): "What shape is each face?" points at the step with ONE face lit (it doesn't say "square").
  oneFace: { target: "u1-cube-face", label: "Watch: A cube, one face", say: "Look here. Look at one face. Count its sides." },
};

function Watch() {
  const ex = useMemo(() => ({ ctn: countToNameFrames(), ll: lookLikeFrames(), cube: cubeFrames(), draw: drawItFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Count to name it and Does it look like one?"
      examples={[
        {
          id: "count",
          label: "Count to name it",
          frames: ex.ctn.frames,
          spot: LOOK.sides.target,
          lookFrom: ex.ctn.at.sides,
          moreSpots: [
            { spot: LOOK.angles.target, lookFrom: ex.ctn.at.angles },
            { spot: LOOK.name.target, lookFrom: ex.ctn.at.name },
          ],
        },
        { id: "looklike", label: "Does it look like one?", frames: ex.ll.frames, spot: LOOK.pointsIn.target, lookFrom: ex.ll.at.pointsIn },
        {
          id: "cube",
          label: "A cube",
          frames: ex.cube.frames,
          spot: LOOK.cube.target,
          lookFrom: ex.cube.at.fb,
          moreSpots: [
            { spot: LOOK.cubeAll.target, lookFrom: ex.cube.at.all },
            { spot: LOOK.oneFace.target, lookFrom: ex.cube.at.faces },
          ],
        },
        { id: "draw", label: "Draw it", frames: ex.draw.frames, spot: LOOK.lopsided.target, lookFrom: ex.draw.at.lopsided },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (approved list): one question at a time; each
// finishes the problem (count, then name).
// ============================================================================

// Round 1 (SHC1-20): two corners pushed out so it looks lopsided, not like a plain hexagon.
const Q1_PTS: Pt[] = [
  [92, 32],
  [196, 40],
  [210, 128],
  [150, 196],
  [70, 182],
  [22, 128],
];
const Q2_PTS: Pt[] = [
  [60, 40],
  [200, 40],
  [200, 170],
  [130, 110],
  [60, 170],
];
// The twins of Q2's Yes / No step (Mr. Lee 2026-12-04, SHC1-14: in this lab the
// twin's answer is Yes or No at random): a hexagon with an angle that points
// in (No, not a pentagon), or another pentagon that points in on its side (Yes).
const Q2_TWIN_NO: Pt[] = [
  [50, 50],
  [130, 30],
  [210, 60],
  [200, 180],
  [130, 120],
  [60, 170],
];
const Q2_TWIN_YES: Pt[] = [
  [40, 50],
  [200, 50],
  [140, 115],
  [200, 180],
  [40, 180],
];
const Q3_SHAPES: Pt[][] = [
  [
    [0, 0.1],
    [0.8, 0],
    [1, 0.55],
    [0.45, 1],
    [0.05, 0.7],
  ],
  [
    [0, 0],
    [1, 0.5],
    [0, 1],
    [0.35, 0.5],
  ],
  [
    [0.5, 0],
    [1, 1],
    [0, 0.85],
  ],
];

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function ShapesCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => countFrames(Q1_PTS, { first: "angles", name: "hexagon", W: 250 }), []);
  const q2 = useMemo(() => countFrames(Q2_PTS, { first: "sides", name: "pentagon", dent: 3, W: 260 }), []);
  // The twin's answer, drawn once per visit: Yes or No at random (this lab only).
  const twinYes = useMemo(() => Math.random() < 0.5, []);
  const q2t = useMemo(
    () => (twinYes ? countFrames(Q2_TWIN_YES, { first: "angles", name: "pentagon", dent: 2, W: 260 }) : countFrames(Q2_TWIN_NO, { first: "angles", name: "hexagon", dent: 4, W: 260 })),
    [twinYes]
  );
  const q3 = useMemo(() => threeShapesFrames(Q3_SHAPES), []);
  const q3b = useMemo(() => threeShapesFrames(Q3_SHAPES, 1), []);
  const q3a = useMemo(() => threeShapesFrames(Q3_SHAPES, 0), []);
  const q4 = useMemo(() => cubeCountFrames(0), []);
  const cube = useMemo(() => cubeFrames(), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <C>angles</C> does this shape have?
              </>
            }
            answer={6}
            tone="c"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hint1, from: q1.at.ask, to: q1.at.first }, "A shape with a dot at one angle")}
            nudge="Start at the dot. Count each angle once."
            why={{ 5: "Go around once. Count the last angle too.", 7: "Count each angle only once. Stop at the dot." }}
            showText="Watch: 1, 2, 3, 4, 5, 6. 6 angles."
            praise={
              <>
                Yes! 6 <C>angles</C>.
              </>
            }
            look={LOOK.angles}
            then={[
              {
                prompt: "What is this shape?",
                answer: "hexagon",
                options: [
                  { id: "quadrilateral", label: "quadrilateral" },
                  { id: "pentagon", label: "pentagon" },
                  { id: "hexagon", label: "hexagon" },
                ],
                picture: geoPic(q1.frames, { ask: q1.at.first, from: q1.at.first, to: q1.at.name }, "The shape"),
                nudge: "It has 6 angles. Which shape has 6 angles?",
                why: { pentagon: "A pentagon has 5 angles. This one has 6.", quadrilateral: "A quadrilateral has 4 angles. This one has 6." },
                showText: "6 sides and 6 angles. It is a hexagon.",
                praise: "Yes! It is a hexagon.",
                look: LOOK.name,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                How many <B>sides</B> does this shape have?
              </>
            }
            answer={5}
            tone="b"
            picture={geoPic(q2.frames, { ask: q2.at.ask, hint: q2.at.hint1, from: q2.at.ask, to: q2.at.first }, "A shape with an angle that points in")}
            nudge="Start at the dot. Go around once."
            why={{ 4: "Count the sides where it points in. Go around once.", 6: "Count each side only once. Stop at the dot." }}
            showText="Watch: 1, 2, 3, 4, 5. 5 sides."
            praise={
              <>
                Yes! 5 <B>sides</B>.
              </>
            }
            look={LOOK.sides}
            then={[
              {
                prompt: "Is it a pentagon?",
                answer: "yes",
                options: yesNo,
                picture: geoPic(q2.frames, { ask: q2.at.first, hint: q2.at.hint2, from: q2.at.first, to: q2.at.name }, "The shape that points in"),
                nudge: "Count the angles too. A pentagon has 5.",
                why: { no: "It looks different. Count the angles. The angle that points in counts too." },
                showText: "5 sides and 5 angles. It is a pentagon.",
                praise: "Yes! It is a pentagon. Pointing in does not change the name.",
                look: LOOK.pointsIn,
                twin: {
                  prompt: "Is this shape a pentagon?",
                  answer: twinYes ? "yes" : "no",
                  options: yesNo,
                  picture: geoPic(q2t.frames, { ask: q2t.at.ask, hint: q2t.at.hint1, from: q2t.at.ask, to: q2t.at.name }, "Another shape that points in"),
                  nudge: "Count the angles. A pentagon has 5.",
                  why: twinYes ? { no: "Count the angles. The angle that points in counts too." } : { yes: "Count the angles. The angle that points in counts too." },
                  showText: twinYes ? "5 angles. It is a pentagon too." : "6 angles. It is a hexagon, not a pentagon.",
                  praise: twinYes ? "Yes! It has 5 angles. It is a pentagon." : "Right! It has 6 angles. It is a hexagon.",
                },
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Which shape is a quadrilateral?"
            picture={still(q3.frames, q3.at.ask, "Three shapes: A, B and C")}
            showPicture={<GeoShow frames={q3b.frames} from={q3b.at.ask} to={q3b.at.count} />}
            options={[
              { id: "A", label: "A" },
              { id: "B", label: "B" },
              { id: "C", label: "C" },
            ]}
            answer="B"
            why={{ A: "Count the angles of shape A. A quadrilateral has 4.", C: "Shape C has 3 angles. It is a triangle." }}
            showText="Count shape B: 1, 2, 3, 4. 4 angles. It is a quadrilateral."
            praise={
              <>
                Yes! Shape B has 4 <C>angles</C>. It is a quadrilateral.
              </>
            }
            look={LOOK.lopsided}
            then={[
              {
                prompt: (
                  <>
                    Count shape A. How many <C>angles</C>?
                  </>
                ),
                answer: 5,
                tone: "c",
                picture: geoPic(q3a.frames, { ask: q3a.at.ask, from: q3a.at.ask, to: q3a.at.count }, "Three shapes: A, B and C"),
                nudge: "Count the angles of shape A. Go around once.",
                why: { 4: "Count each angle of shape A. Go around once.", 6: "Count each angle only once." },
                showText: "Shape A: 1, 2, 3, 4, 5. 5 angles. It is a pentagon.",
                praise: "Yes! 5 angles. Shape A is a pentagon.",
                look: LOOK.angles,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                How many <A>faces</A> does a cube have?
              </>
            }
            answer={6}
            tone="a"
            picture={geoPic(q4.frames, { ask: q4.at.ask, hint: q4.at.hint, from: q4.at.ask, to: q4.at.rest, done: q4.at.all }, "A cube")}
            nudge="Count the faces you can't see too."
            why={{ 3: "You can see 3 faces. Count the faces you can't see too.", 4: "Count the faces in pairs. Each face has a pair on the other side." }}
            showText="Watch: front 1, back 2, top 3, bottom 4, left 5, right 6."
            praise={
              <>
                Yes! A cube has 6 <A>faces</A>.
              </>
            }
            look={LOOK.cube}
            then={[
              {
                prompt: (
                  <>
                    What shape is each <A>face</A>?
                  </>
                ),
                answer: "square",
                options: [
                  { id: "square", label: "a square" },
                  { id: "triangle", label: "a triangle" },
                  { id: "circle", label: "a circle" },
                ],
                picture: geoPic(cube.frames, { ask: cube.at.lr, from: cube.at.lr, to: cube.at.all }, "A cube's 6 faces"),
                nudge: "Look at one face. Count its sides.",
                why: { triangle: "A face has 4 sides, not 3.", circle: "A face has straight sides." },
                showText: "Each face is a square. They are all the same size.",
                praise: "Yes! Each face is a square.",
                look: LOOK.oneFace,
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
// EXPLORE: the Watch, then "Now you try" (decision 6: tap 4 dots, the sides
// join, name the shape).
// ============================================================================

const TRY_NAMES: ShapeName[] = ["triangle", "quadrilateral", "pentagon", "hexagon"];

function NowTry() {
  const [n, setN] = useState(4);
  const [round, setRound] = useState(0);
  const [built, setBuilt] = useState(false);
  const [bad, setBad] = useState<DrawBad | null>(null);
  const [named, setNamed] = useState<ShapeName | null>(null);
  const right = NAME_OF[n];
  const reset = (k: number) => {
    setN(k);
    setRound((r) => r + 1);
    setBuilt(false);
    setBad(null);
    setNamed(null);
  };
  return (
    <div {...lookHereSpot("u1-try")} className="seas-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick how many <C>angles</C>. Then tap that many dots.
      </ReadAloud>
      {/* Big buttons, not a small Segmented (round 1, SHC1-23 / SHE1-13). */}
      <div className="choices" role="group" aria-label="Angles" data-readaloud-part style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {[3, 4, 5, 6].map((k) => (
          <button key={k} type="button" className="choice" aria-pressed={n === k} onClick={() => reset(k)}>
            {k} <C>angles</C>
          </button>
        ))}
      </div>
      <DotGridDraw
        key={`${n}-${round}`}
        target={n}
        onBuilt={() => {
          setBuilt(true);
          setBad(null);
        }}
        onBad={(w) => setBad(w)}
        onEdit={() => {
          setBuilt(false);
          setBad(null);
          setNamed(null);
        }}
      />
      {bad && (
        <ReadAloud as="p" className="feedback bad" style={{ margin: 0 }}>
          {drawWhyText(bad)}
        </ReadAloud>
      )}
      {built && (
        <>
          <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
            What is your shape?
          </ReadAloud>
          <div className="choices" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {TRY_NAMES.map((nm) => (
              <button key={nm} type="button" className="choice" aria-pressed={named === nm} onClick={() => setNamed(nm)}>
                {nm}
              </button>
            ))}
          </div>
          {named && (
            <ReadAloud as="p" className={`feedback ${named === right ? "good" : "bad"}`} style={{ margin: 0 }}>
              {named === right ? (
                <>
                  Yes! {n} <B>sides</B> and {n} <C>angles</C>. It is a {right}.
                </>
              ) : (
                <>
                  Count the <C>angles</C>: {n}. A {named} has {COUNT[named]}.
                </>
              )}
            </ReadAloud>
          )}
          {named === right && (
            <div className="control-row">
              <button type="button" className="btn ghost" onClick={() => reset(n)}>
                Draw another one
              </button>
            </div>
          )}
        </>
      )}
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
      {(introActive || showCheck) && <ShapesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const SHAPE_BUCKETS = ["name2d", "lopsided", "draw", "cube", "twoRules"] as const;
type Bucket = (typeof SHAPE_BUCKETS)[number];

const nums = (n: number) => Array.from({ length: n }, (_, i) => i + 1).join(", ");
/** A shape that fits the 260 × 230 count picture. */
const shapePts = (n: number, look: "regular" | "lopsided" | "dented") => fitPts(makeShape(n, look), 130, 108, 160);
/** The name choices: the right one and its two neighbors. */
const nameChoices = (n: number) => {
  const right = NAME_OF[n];
  const near = SHAPE_NAMES.filter((s) => s !== right).sort((a, b) => Math.abs(COUNT[a] - n) - Math.abs(COUNT[b] - n));
  return { right, wrong: near.slice(0, 2) };
};

/** Count the sides or the angles, then name it. */
function nameProblem(): Problem {
  const n = randInt(3, 6);
  // Round 1 (SHC1-13a): a shape that points in about 1 time in 4 (as Test Q2 asks), never a triangle.
  const dented = n >= 4 && Math.random() < 0.3;
  const pts = shapePts(n, dented ? "dented" : pick(["regular", "lopsided", "lopsided"] as const));
  const first = pick(["sides", "angles"] as const);
  const f = countFrames(pts, { first, name: NAME_OF[n], dent: dented ? dentAt(pts) : undefined });
  const c = nameChoices(n);
  return {
    title: "Name the shape",
    bucket: "name2d",
    story: <>Count to find the name.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint1, from: f.at.ask, to: f.at.first }, label: dented ? "A shape with an angle that points in" : "A shape" },
      { frames: f.frames, plan: { ask: f.at.first, hint: f.at.hint2, from: f.at.first, to: f.at.name }, label: "A shape" },
    ]),
    steps: [
      {
        kind: "number",
        prompt:
          first === "sides" ? (
            <>
              How many <B>sides</B> does it have?
            </>
          ) : (
            <>
              How many <C>angles</C> does it have?
            </>
          ),
        hint: first === "sides" ? "Start at the dot. Go around once." : "Start at the dot. Count each angle once.",
        showMe: `Count: ${nums(n)}. ${n} ${first}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.first),
        explain: `${n} ${first}.`,
        answer: n,
        tone: first === "sides" ? "b" : "c",
        diagnose: (v) =>
          v === n - 1
            ? dented
              ? first === "sides"
                ? "Count the sides where it points in too."
                : "The angle that points in counts too."
              : "Go around once. Count the last one too."
            : v === n + 1
              ? "Count each one only once. Stop at the dot."
              : null,
      },
      choice(
        {
          prompt: "What is this shape?",
          hint: `It has ${n} ${first}. Which shape has ${n} ${first}?`,
          showMe: `${n} sides and ${n} angles. It is a ${c.right}.`,
          showMeHoldMs: playMs(f.frames, f.at.first, f.at.name),
          explain: `${n} sides and ${n} angles: a ${c.right}.`,
        },
        c.right,
        c.wrong
      ),
    ],
    wrapUp: (
      <>
        {n} <B>sides</B> and {n} <C>angles</C>. It is a {c.right}.
      </>
    ),
  };
}

/** A lopsided or dented shape: Sam names it; count the angles, then say if Sam is right (half Yes, half No). */
function lopsidedProblem(): Problem {
  const n = randInt(4, 6);
  const dented = Math.random() < 0.6;
  const pts = shapePts(n, dented ? "dented" : "lopsided");
  const yes = Math.random() < 0.5;
  const claim = yes ? NAME_OF[n] : NAME_OF[n === 6 ? 5 : n === 4 ? 5 : pick([4, 6])];
  const f = countFrames(pts, { first: "angles", name: NAME_OF[n], dent: dented ? dentAt(pts) : undefined });
  return {
    title: "Is Sam right?",
    bucket: "lopsided",
    story: <>Sam says this shape is a {claim}.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint1, from: f.at.ask, to: f.at.first }, label: dented ? "A shape with an angle that points in" : "A lopsided shape" },
      { frames: f.frames, plan: { ask: f.at.first, from: f.at.first, to: f.at.name }, label: "The shape" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <C>angles</C> does it have?
          </>
        ),
        hint: dented ? "Count each angle once. The angle that points in counts too." : "Start at the dot. Count each angle once.",
        showMe: `Count: ${nums(n)}. ${n} angles.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.first),
        explain: `${n} angles.`,
        answer: n,
        tone: "c",
        diagnose: (v) => (v === n - 1 ? (dented ? "The angle that points in counts too." : "Count the last angle too.") : null),
      },
      choice(
        {
          prompt: `Sam says it is a ${claim}. Is Sam right?`,
          hint: `How many angles does a ${claim} have? Look at your count.`,
          showMe: `${n} angles. It is a ${NAME_OF[n]}.`,
          explain: yes ? `Yes. ${n} angles: a ${claim}. The look does not change the name.` : `No. A ${claim} has ${COUNT[claim]} angles. This one has ${n}.`,
        },
        yes ? "Yes" : "No",
        [yes ? "No" : "Yes"]
      ),
    ],
    wrapUp: `${n} angles. It is a ${NAME_OF[n]}. The count tells the name, not the look.`,
  };
}

/** No picture first: how many angles a shape name has (or which name has n angles); then draw it on the dot grid. */
function drawProblem(): Problem {
  const n = randInt(3, 6);
  const name = NAME_OF[n];
  const byName = Math.random() < 0.5;
  const pf = countFrames(fitPts(regular(n), 130, 108, 160), { first: "angles", name });
  const df = drawSampleFrames(n, name);
  const c = nameChoices(n);
  const first = byName
    ? {
        kind: "number" as const,
        prompt: (
          <>
            How many <C>angles</C> does a {name} have?
          </>
        ),
        hint: `Think of a ${name}. Count its angles.`,
        showMe: `A ${name}: ${nums(n)}. ${n} angles.`,
        explain: `A ${name} has ${n} angles.`,
        answer: n,
        tone: "c" as const,
      }
    : choice(
        {
          prompt: `A shape has ${n} angles. What is it?`,
          hint: `Which shape has ${n} angles?`,
          showMe: `${n} angles: a ${name}.`,
          explain: `${n} angles: a ${name}.`,
        },
        c.right,
        c.wrong
      );
  return {
    title: "Draw a shape",
    bucket: "draw",
    // Round 2 (SHE2-08): a name-first draw has nothing to name.
    // Round 3 (SHE3-04): the story names the thing first (it is read before the prompt).
    story: byName ? <>Count the angles of a {name}. Then draw it.</> : <>Name the shape. Then draw it.</>,
    visual: geoSteps([
      { frames: pf.frames, plan: { ask: pf.at.first, from: pf.at.ask, to: pf.at.name }, label: `A ${name}`, wordFirst: true },
      { frames: df.frames, plan: { ask: df.at.ask, from: df.at.ask, to: df.at.join }, label: `A ${name} on a dot grid`, wordFirst: true },
    ]),
    steps: [
      first,
      customStep(
        {
          // Round 2 (SHC2-08): when the student picked the name, the number of dots is theirs to find.
          prompt: byName ? (
            <>
              Draw a {name}. Tap {n} dots. The <B>sides</B> join.
            </>
          ) : (
            <>
              Draw a {name}. Tap one dot for each <C>angle</C>. The <B>sides</B> join.
            </>
          ),
          hint: byName ? `Tap ${n} dots. Each dot is an angle. Do not tap 3 in a line.` : `How many angles does a ${name} have? Each dot is an angle.`,
          showMe: `Tap ${n} dots. Then join them with straight sides.`,
          showMeHoldMs: playMs(df.frames, df.at.ask, df.at.join),
          explain: `${n} dots, ${n} angles: a ${name}.`,
        },
        (onDone, onWrong, onEdit) => <DotGridDraw target={n} showTarget={byName} onBuilt={(ids) => onDone([dotsText(ids)])} onBad={(b) => onWrong(drawWhyText(b))} onEdit={onEdit} />,
        `a ${name}`
      ),
    ],
    wrapUp: `${n} angles and ${n} sides. You drew a ${name}.`,
  };
}

/**
 * A cube: some faces already have numbers; how many more (round 1, SHC1-09: so
 * the typed answer is not always 6; round 2, SHC2-01: the new faces are violet
 * and counted from 1, so the count ends on the answer); then a face's pair or,
 * 1 time in 4, the faces' shape (SHC2-03: that answer is always "a square").
 */
function cubeProblem(): Problem {
  // 3 is left out: "3 faces have numbers" would print the answer 3 (6 − 3).
  const lit = pick([0, 0, 2, 4]);
  const cf = cubeCountFrames(lit);
  const face: Face = pick(FACE_ORDER);
  const pf = cubePairFrames(face);
  const other = PAIR_OF[face];
  const wrong = shuffle(FACE_ORDER.filter((k) => k !== face && k !== other)).slice(0, 2);
  const faceShape = Math.random() < 0.25;
  const all = cubeFrames();
  const more = 6 - lit;
  const rest = FACE_ORDER.slice(lit)
    .map((k, j) => `${k} ${j + 1}`)
    .join(", ");
  return {
    title: "A cube",
    bucket: "cube",
    story: lit ? <>{lit} faces have numbers.</> : <>A cube.</>,
    visual: geoSteps([
      { frames: cf.frames, plan: { ask: cf.at.ask, hint: cf.at.hint, from: cf.at.ask, to: cf.at.rest, done: cf.at.all }, label: "A cube" },
      faceShape
        ? { frames: all.frames, plan: { ask: all.at.lr, from: all.at.lr, to: all.at.all }, label: "A cube's 6 faces" }
        : { frames: pf.frames, plan: { ask: pf.at.ask, from: pf.at.ask, to: pf.at.pair }, label: `A cube, the ${face} face` },
    ]),
    steps: [
      lit
        ? {
            kind: "number",
            prompt: (
              <>
                How many <C>more</C> <A>faces</A>?
              </>
            ),
            hint: "Count the faces that are not blue. Count the faces you can't see too.",
            showMe: `Count the new faces: ${rest}. ${more} more faces.`,
            showMeHoldMs: playMs(cf.frames, cf.at.ask, cf.at.rest),
            explain: `${more} more faces. ${lit} + ${more} = 6.`,
            answer: more,
            tone: "c",
            // Round 3 (SHC3-01, SHE3-05): a reason for each slip that fits "how many more".
            diagnose: (v) =>
              v === 6
                ? "6 is all the faces. Count only the new faces."
                : v === lit
                  ? `${lit} faces have numbers. Count the faces that are not blue.`
                  : v === 3
                    ? "Count only the faces that are not blue. Some are at the back."
                    : null,
          }
        : {
            kind: "number",
            prompt: (
              <>
                How many <A>faces</A> does a cube have in all?
              </>
            ),
            hint: "Count the faces in pairs. Count the ones you can't see too.",
            showMe: `Count in pairs: front, back, top, bottom, left, right. 6 faces.`,
            showMeHoldMs: playMs(cf.frames, cf.at.ask, cf.at.rest),
            explain: "A cube has 6 faces.",
            answer: 6,
            tone: "a",
            diagnose: (v) => (v === 3 ? "You can see 3 faces. Count the faces you can't see too." : null),
          },
      faceShape
        ? choice(
            {
              prompt: "What shape is each face of a cube?",
              hint: "Look at one face. Count its sides. Are they all the same?",
              showMe: "Each face is a square. They are all the same size.",
              showMeHoldMs: playMs(all.frames, all.at.lr, all.at.all),
              explain: "Each face is a square.",
            },
            "a square",
            ["a triangle", "a circle"]
          )
        : choice(
            {
              prompt: `Which face makes a pair with the ${face} face?`,
              hint: "Look at the other side of the cube. That face makes the pair.",
              showMe: `The ${face} and the ${other} are a pair.`,
              explain: `The ${face} and the ${other} are a pair.`,
            },
            `the ${other}`,
            wrong.map((k) => `the ${k}`)
          ),
    ],
    wrapUp: (
      <>
        6 <A>faces</A> in 3 pairs. Each face is a square.
      </>
    ),
  };
}

/** Three shapes: count one, then find the one with n angles AND sides all the same length. */
function twoRulesProblem(): Problem {
  const n = randInt(3, 6);
  const m = pick([3, 4, 5, 6].filter((k) => k !== n));
  const shapes = shuffle([
    { pts: makeShape(n, "regular"), right: true },
    { pts: makeShape(n, "lopsided"), right: false },
    { pts: makeShape(m, "regular"), right: false },
  ]);
  const raw = shapes.map((s) => s.pts);
  const t = shapes.findIndex((s) => s.right);
  const askI = randInt(0, 2);
  const L = ["A", "B", "C"];
  const f0 = threeShapesFrames(raw, askI);
  const f1 = threeShapesFrames(raw, t, true);
  return {
    // Round 2 (SHE2-12, lead call): "rule" is never taught; the title says what to look at.
    title: "Angles and sides",
    bucket: "twoRules",
    // Round 1 (SHC1-02): the rule (and its number) comes only at step 2, so the count is not printed first.
    story: <>Here are shapes A, B and C.</>,
    visual: geoSteps([
      { frames: f0.frames, plan: { ask: f0.at.ask, from: f0.at.ask, to: f0.at.count }, label: "Three shapes: A, B and C" },
      // SHC2-04: the Show me ends on the tick marks ("all its sides are the same length").
      { frames: f1.frames, plan: { ask: f1.at.ask, from: f1.at.ask, to: f1.at.same }, label: "Three shapes: A, B and C" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            Count shape {L[askI]}. How many <C>angles</C>?
          </>
        ),
        hint: `Count the angles of shape ${L[askI]}. Go around once.`,
        showMe: `Shape ${L[askI]}: ${nums(raw[askI].length)}.`,
        explain: `Shape ${L[askI]} has ${raw[askI].length} angles.`,
        answer: raw[askI].length,
        tone: "c",
      },
      choice(
        {
          prompt: (
            <>
              Which shape has {n} <C>angles</C> and all <B>sides</B> the same length?
            </>
          ),
          hint: `Find the shapes with ${n} angles. Then look at the sides.`,
          showMe: `Shape ${L[t]} has ${n} angles. Its sides are all the same length.`,
          showMeHoldMs: playMs(f1.frames, f1.at.ask, f1.at.same),
          explain: `Shape ${L[t]}: ${n} angles, sides all the same.`,
        },
        `Shape ${L[t]}`,
        L.filter((_, i) => i !== t).map((l) => `Shape ${l}`)
      ),
    ],
    wrapUp: `Shape ${L[t]} has ${n} angles. All its sides are the same length.`,
  };
}

export function shapesProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...SHAPE_BUCKETS]);
  if (bucket === "lopsided") return lopsidedProblem();
  if (bucket === "draw") return drawProblem();
  if (bucket === "cube") return cubeProblem();
  if (bucket === "twoRules") return twoRulesProblem();
  return nameProblem();
}

function Preview() {
  const f = useMemo(() => countToNameFrames(), []);
  return still(f.frames, f.at.name, "A pentagon, counted");
}

export const classifyingShapes: Unit = {
  id: "classifyingShapes",
  title: "Name a Shape by Counting",
  goal: "Count sides and angles to name a shape. Count the faces of a cube.",
  standard: "2.G.1",
  keyIdea: (
    <>
      <p>
        Count the <B>sides</B> and the <C>angles</C>. The count tells the name, not the look.
      </p>
      <p>
        Start at the dot. Go around once. Count the <A>faces</A> of a cube in pairs.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Name the shape", make: (b) => (b === "lopsided" ? lopsidedProblem() : nameProblem()), buckets: ["name2d", "lopsided"], bucketNames: { name2d: "Name the shape", lopsided: "Lopsided shape" } },
    { label: "Draw a shape", make: () => drawProblem(), buckets: ["draw"] },
    { label: "A cube", make: () => cubeProblem(), buckets: ["cube"] },
    { label: "Angles and sides", make: () => twoRulesProblem(), buckets: ["twoRules"] },
  ],
  requiredBuckets: [...SHAPE_BUCKETS],
  test: classifyingShapesTest,
};
