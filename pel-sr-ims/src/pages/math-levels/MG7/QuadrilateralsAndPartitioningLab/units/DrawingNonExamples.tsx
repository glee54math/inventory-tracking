import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, customStep, pictureChoice, type ChoiceStep, type NumberStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoPlay, GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { DotGridDraw, dotsText, drawWhyText } from "../../../shared/anim/DotGridDraw";
import type { VisualHelp } from "../../../shared/engine/types";
import { B, C, NAMES, PEOPLE, countTrue, kindOf, nums, squareCorners } from "../diagrams/qp";
import { LOOKALIKE, NONE, NONE_ODD, NOT_QUAD, RHOMBI, TURNED, UPRIGHT, changeSquareFrames, dots, fiveSidesFrames, gridQuadFrames, idPts, latticePts, turnedFrames } from "../diagrams/scenes2";
import { DrawCountCheck, MiniShape, OwnShape, QuadDraw } from "../diagrams/tools";
import { kindsFrames } from "../diagrams/scenes1";
import { drawingTest } from "./DrawingNonExamplesTest";

// ============================================================================
// WATCH (mockup, Unit 2; decisions 6, 7, 15): Change a square · Still 4
// sides (pair), then the tab Turned is still a rectangle. Shapes sit on the
// dot grid the student draws on. Never the word "parallel" (decision 7).
// ============================================================================

const LOOK = {
  change: { target: "u2-change", label: "Watch: Change a square, the corners", say: "Look here. Check each corner with the corner checker." },
  changeSides: { target: "u2-change-sides", label: "Watch: Change a square, the sides", say: "Look here. Lay the side strip on the next side." },
  five: { target: "u2-five", label: "Watch: Still 4 sides", say: "Look here. Count the sides." },
  turned: { target: "u2-turned", label: "Watch: Turned is still a rectangle", say: "Look here. Turning does not change the corners." },
};

function Watch() {
  const ex = useMemo(() => ({ ch: changeSquareFrames(), fv: fiveSidesFrames(), tu: turnedFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Change a square and Still 4 sides"
      examples={[
        { id: "change", label: "Change a square", frames: ex.ch.frames, spot: LOOK.change.target, lookFrom: ex.ch.at.corners, moreSpots: [{ spot: LOOK.changeSides.target, lookFrom: ex.ch.at.sides }] },
        { id: "five", label: "Still 4 sides", frames: ex.fv.frames, spot: LOOK.five.target, lookFrom: ex.fv.at.count },
        { id: "turned", label: "Turned is still a rectangle", frames: ex.tu.frames, spot: LOOK.turned.target, lookFrom: ex.tu.at.fit },
      ]}
    />
  );
}

// ============================================================================
// CHECK (look list): one question at a time; every Yes / No has a follow-up;
// Q4: the student draws one, then counts the square corners of their own
// shape. Shapes kept off the Watch's (Watch: a 3-by-3 square, Maya's 5 sides,
// a rectangle turned on its corner).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

const Q1_PTS = dots([
  [1, 0],
  [5, 0],
  [6, 3],
  [2, 4],
  [0, 2],
]);
const Q2_PTS = dots([
  [4, 0],
  [5, 2],
  [1, 4],
  [0, 2],
]);
const Q3_PTS = dots([
  [1, 0],
  [3, 1],
  [4, 3],
  [2, 2],
]);

function DrawCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => gridQuadFrames(Q1_PTS, { order: ["sides"] }), []);
  const q2 = useMemo(() => gridQuadFrames(Q2_PTS, { order: ["corners"] }), []);
  const q3 = useMemo(() => gridQuadFrames(Q3_PTS, { marks: true, order: ["strip", "name"], name: "a rhombus" }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Maya wants a quadrilateral that is none of the 3 kinds. She draws this. Is it a quadrilateral?"
            picture={still(q1.frames, q1.at.ask, "Maya's shape on dots")}
            showPicture={<GeoShow frames={q1.frames} from={q1.at.ask} to={q1.at.sidesDo} />}
            options={yesNo}
            answer="no"
            why={{ yes: "Count its sides. A quadrilateral has 4." }}
            showText={
              <>
                Count each <B>side</B> once. A quadrilateral has 4 sides. Maya's shape is not one.
              </>
            }
            praise="Right! It is not a quadrilateral."
            look={LOOK.five}
            then={[
              {
                prompt: (
                  <>
                    How many <B>sides</B> does Maya's shape have?
                  </>
                ),
                answer: 5,
                tone: "b",
                picture: geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.sidesDo, from: q1.at.ask, to: q1.at.sides }, "Maya's shape on dots"),
                nudge: "Start at a corner. Go around once.",
                why: { 4: "Go around once. Count the last side too.", 6: "Count each side only once." },
                showText: "Watch: 1, 2, 3, 4, 5. 5 sides.",
                praise: (
                  <>
                    Yes! 5 <B>sides</B>. Maya can take one <C>corner</C> dot away.
                  </>
                ),
                look: LOOK.five,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Leo says his shape is none of the 3 kinds. Is Leo right?"
            picture={still(q2.frames, q2.at.ask, "Leo's shape on dots, turned")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ask} to={q2.at.cornersDo} />}
            options={yesNo}
            answer="no"
            why={{ yes: "It is turned. Check its corners, not how it looks." }}
            showText={
              <>
                The <C>corner checker</C> fits each corner. It is a rectangle.
              </>
            }
            praise="Right! It is a rectangle. It is just turned."
            look={LOOK.turned}
            then={[
              {
                prompt: (
                  <>
                    How many <C>square corners</C> does Leo's shape have?
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.ask, hint: q2.at.cornersDo, from: q2.at.ask, to: q2.at.corners }, "Leo's shape on dots, turned"),
                nudge: "Look at the corner checker. Check every corner.",
                why: { 0: "Turning does not change the corners. Look at the corner checker.", 2: "Check all 4 corners." },
                showText: "Watch: the corner checker fits 1, 2, 3, 4 corners.",
                praise: (
                  <>
                    Yes! 4 <C>square corners</C>. It is still a rectangle.
                  </>
                ),
                look: LOOK.turned,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Ana says her shape is none of the 3 kinds. Is Ana right?"
            picture={still(q3.frames, q3.at.ask, "Ana's slanted shape on dots, with tick marks")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.stripDo} />}
            options={yesNo}
            answer="no"
            why={{ yes: "Look at the tick marks. They show sides of the same length." }}
            showText={
              <>
                The <C>side strip</C> fits each side. Ana's shape is one of the 3 kinds.
              </>
            }
            praise="Right! Ana's shape is one of the kinds."
            look={LOOK.changeSides}
            then={[
              {
                prompt: (
                  <>
                    How many <B>sides</B> are the same length?
                  </>
                ),
                answer: 4,
                tone: "b",
                picture: geoPic(q3.frames, { ask: q3.at.ask, hint: q3.at.stripDo, from: q3.at.ask, to: q3.at.strip }, "Ana's slanted shape on dots, with tick marks"),
                nudge: "Each tick mark shows a side of the same length. Count them.",
                why: { 2: "Check all 4 sides. Each one has a tick mark." },
                showText: "Watch: the side strip fits 1, 2, 3, 4 sides.",
                praise: (
                  <>
                    Yes! 4 <B>sides</B> the same length.
                  </>
                ),
                look: LOOK.changeSides,
              },
              {
                prompt: "So what is Ana's shape?",
                answer: "rhombus",
                options: [
                  { id: "rhombus", label: "a rhombus" },
                  { id: "rectangle", label: "a rectangle" },
                  { id: "none", label: "none of the 3 kinds" },
                ],
                picture: geoPic(q3.frames, { ask: q3.at.strip, from: q3.at.strip, to: q3.at.name }, "Ana's slanted shape on dots"),
                nudge: "4 same-length sides. Which kind is that?",
                why: { rectangle: "A rectangle has 4 square corners. Ana's corners are not square.", none: "4 same-length sides make it one of the kinds." },
                showText: "4 sides the same length. It is a rhombus.",
                praise: (
                  <>
                    Yes! It is a <B>rhombus</B>.
                  </>
                ),
                look: LOOK.changeSides,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <DrawCountCheck n={4} look={LOOK.change} onComplete={done} />,
      ]}
    />
  );
}

// ============================================================================
// EXPLORE: the Watch, then "Now you try" (decision 16: draw one that is none
// of the 3 kinds, then Check my shape).
// ============================================================================

function NowTry() {
  return (
    <div {...lookHereSpot("u2-try")} className="qp-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Draw a quadrilateral that is none of the 3 kinds. Tap 4 dots. Then tap Check my shape.
      </ReadAloud>
      <QuadDraw />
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
      {(introActive || showCheck) && <DrawCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const DRAW_BUCKETS = ["draw", "fiveSides", "stillKind", "lookAlike", "gallery"] as const;
type Bucket = (typeof DRAW_BUCKETS)[number];

const yn = (yes: boolean, base: { prompt: ReactNode; hint: ReactNode; explain: ReactNode; showMe?: ReactNode; showMeHoldMs?: number }): ChoiceStep =>
  pictureChoice(
    base,
    [
      ["Yes", "Yes"],
      ["No", "No"],
    ],
    yes ? 0 : 1
  );

/** What a drawn shape is, as plain words (a Practice wrong-try reason). */
function kindWhy(pts: Pt[]): string | null {
  const k = kindOf(pts);
  if (k === "square") return "It is a square: 4 square corners and same-length sides. Tap Undo. Then tap a different dot.";
  if (k === "rectangle") return "It is a rectangle: 4 square corners. Tap Undo. Then tap a different dot.";
  if (k === "rhombus") return "It is a rhombus: 4 same-length sides. Tap Undo. Then tap a different dot.";
  return null;
}

/** Draw one that is none of the 3 kinds; then count the square corners of the student's own shape. */
function drawProblem(): Problem {
  const own: { ids: number[] } = { ids: [] };
  const ch = changeSquareFrames();
  const kinds = kindsFrames();
  const count: NumberStep = {
    kind: "number",
    prompt: (
      <>
        How many <C>square corners</C> does your shape have?
      </>
    ),
    hint: "Look at the corner checker. Count the corners where it fits.",
    showMe: "Watch the corner checker on each corner.",
    showMeHoldMs: 3400,
    tone: "c",
    // The answer is the student's own shape's count (read when they check).
    get answer() {
      return countTrue(squareCorners(idPts(own.ids)));
    },
    get explain() {
      const k = countTrue(squareCorners(idPts(own.ids)));
      return `Your shape has ${k} square ${k === 1 ? "corner" : "corners"}.`;
    },
    diagnose: (v) => (v === 4 ? "A shape with 4 square corners is a rectangle. Check each corner again." : null),
  };
  return {
    title: "Draw one",
    bucket: "draw",
    story: <>Draw a quadrilateral that is none of the 3 kinds.</>,
    visual: (done: number, help?: VisualHelp) => {
      if (done === 0) return help?.showMe ? <GeoPlay frames={ch.frames} from={ch.at.move} to={ch.at.none} /> : still(kinds.frames, kinds.at.ask, "Not these 3 kinds: a square, a rectangle, a rhombus");
      const mode = done >= 2 ? "done" : help?.showMe ? "show" : help && help.wrong > 0 ? "wrong" : "ask";
      return <OwnShape ids={own.ids} mode={mode} />;
    },
    steps: [
      customStep(
        {
          prompt: (
            <>
              Tap 4 dots. Make a shape that is not a square, not a rectangle and not a rhombus.
            </>
          ),
          hint: "Make the corners not all square. Make the sides not all the same length.",
          showMe: "Start with a square. Move one dot. Now only 1 corner is square.",
          showMeHoldMs: playMs(ch.frames, ch.at.move, ch.at.none),
          explain: "It is a quadrilateral, and none of the 3 kinds.",
        },
        (onDone, onWrong, onEdit) => (
          <DotGridDraw
            target={4}
            className="qp-dotgrid"
            shapeFill="var(--qp-shape, #dfe7f5)"
            onBuilt={(ids) => {
              const why = kindWhy(idPts(ids));
              if (why) onWrong(why);
              else {
                own.ids = ids;
                onDone([dotsText(ids)]);
              }
            }}
            onBad={(b) => onWrong(drawWhyText(b))}
            onEdit={onEdit}
          />
        ),
        "none of the 3 kinds"
      ),
      count,
    ],
    wrapUp: <>You drew a quadrilateral that is none of the 3 kinds.</>,
  };
}

/** Someone draws a shape for "none of the 3 kinds": is it a quadrilateral? Then count its sides. */
function fiveSidesProblem(): Problem {
  const yes = Math.random() < 0.5;
  const pts = latticePts(yes ? NONE : NOT_QUAD, pick);
  const n = pts.length;
  const who = pick(PEOPLE);
  const f = gridQuadFrames(pts, { order: ["sides"] });
  return {
    title: "Is it a quadrilateral?",
    bucket: "fiveSides",
    story: <>{who} wants a quadrilateral that is none of the 3 kinds.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.sidesDo, from: f.at.ask, to: f.at.sidesDo }, label: `${who}'s shape on dots` },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.sidesDo, from: f.at.ask, to: f.at.sides }, label: `${who}'s shape on dots` },
    ]),
    steps: [
      yn(yes, {
        prompt: `Is ${who}'s shape a quadrilateral?`,
        hint: "Count its sides. A quadrilateral has 4.",
        showMe: "Count each side once. Go all the way around. A quadrilateral has 4 sides.",
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.sidesDo),
        explain: yes ? "Yes! It is a quadrilateral." : "Right! It is not a quadrilateral.",
      }),
      {
        kind: "number",
        prompt: (
          <>
            How many <B>sides</B> does it have?
          </>
        ),
        hint: "The sides are lit. Start at a corner. Go around once.",
        showMe: `Count: ${nums(n)}. ${n} sides.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.sides),
        explain: `${n} sides.`,
        answer: n,
        tone: "b",
        diagnose: (v) => (v === n - 1 ? "Go around once. Count the last side too." : null),
      },
    ],
    wrapUp: yes ? (
      <>
        4 <B>sides</B>. It is a quadrilateral.
      </>
    ) : (
      <>
        {n} <B>sides</B>. It is not a quadrilateral. {n === 5 ? "Take one corner dot away." : "Add one corner dot."}
      </>
    ),
  };
}

/** The naming step (round 1, C1-08, lead's call): the same "only" choices as Unit 1 and the Tests. */
function nameStep(kind: ReturnType<typeof kindOf>, why: string) {
  const right = kind === "notQuad" ? NAMES.none : NAMES[kind];
  return choice(
    {
      prompt: "What is it?",
      hint: "Square corners? Same-length sides? Both? Or none?",
      showMe: why,
      explain: `${right[0].toUpperCase()}${right.slice(1)}.`,
    },
    right,
    Object.values(NAMES).filter((x) => x !== right)
  );
}

/** Someone says a shape is none of the 3 kinds. Turned rectangles and squares and rhombuses are still kinds (No); lopsided ones are none (Yes). */
function stillKindProblem(): Problem {
  const yes = Math.random() < 0.5;
  const pts = latticePts(yes ? NONE_ODD : [...TURNED, ...RHOMBI], pick);
  const k = countTrue(squareCorners(pts));
  const kind = kindOf(pts);
  const who = pick(PEOPLE);
  const rh = kind === "rhombus";
  // The check that decides it comes first: the side strip for a rhombus, the corner checker for the others.
  const f = gridQuadFrames(pts, { order: rh ? ["strip", "corners"] : ["corners", "strip"] });
  const decide = rh ? f.at.stripDo : f.at.cornersDo;
  // Round 3 (C3-01): the name step plays from the first check's result to the second's
  // (for a rhombus the strip comes first, so corners → strip ran backwards and crashed).
  const first = rh ? f.at.strip : f.at.corners;
  const second = rh ? f.at.corners : f.at.strip;
  const kindWord = kind === "square" ? "a square" : rh ? "a rhombus" : "a rectangle";
  return {
    title: "None of the 3 kinds?",
    bucket: "stillKind",
    story: <>{who} says this shape is none of the 3 kinds.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: decide, from: f.at.ask, to: decide }, label: `${who}'s shape on dots` },
      // Round 2 (C2-10): the count step's hint lays the checker on every corner (no count).
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersAll, from: f.at.ask, to: f.at.corners }, label: `${who}'s shape on dots` },
      { frames: f.frames, plan: { ask: first, from: first, to: second }, label: `${who}'s shape on dots` },
    ]),
    steps: [
      yn(yes, {
        prompt: `Is ${who} right?`,
        hint: "Check the corners and the sides, not how it looks.",
        showMe: yes ? "Not every corner is square. The sides are not all the same length." : rh ? "The side strip fits each side. It is a rhombus." : `The corner checker fits each corner. It is ${kindWord}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, decide),
        // Round 1 (C1-02, C1-16 + E1-15): the decision only; "just turned" only for a turned rectangle or square.
        explain: yes ? `Yes! ${who} is right.` : rh ? "Right! It is a rhombus." : `Right! It is ${kindWord}. It is just turned.`,
      }),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>square corners</C> does it have?
          </>
        ),
        hint: "Look at the corner checker. Check every corner.",
        showMe: `The checker fits ${k} ${k === 1 ? "corner" : "corners"}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.corners),
        explain: `${k} square ${k === 1 ? "corner" : "corners"}.`,
        answer: k,
        tone: "c",
        diagnose: (v) => (k === 4 && v === 0 ? "It is turned. Turning does not change the corners." : null),
      },
      nameStep(kind, yes ? "Corners not all square. Sides not all the same length. None of the 3 kinds." : rh ? "4 same-length sides, no square corners: a rhombus only." : kind === "square" ? "4 square corners and 4 same-length sides: a square." : "4 square corners, sides not all the same length: a rectangle only."),
    ],
    wrapUp: yes ? <>Not all corners square, not all sides the same length: none of the 3 kinds.</> : rh ? <>4 same-length sides. It is a rhombus.</> : <>4 square corners. Turning does not change the corners.</>,
  };
}

/** It looks like a rectangle (straight across top and bottom). Is it one? Then count the square corners, and name it. */
function lookAlikeProblem(): Problem {
  const yes = Math.random() < 0.5;
  const pts = latticePts(yes ? UPRIGHT : LOOKALIKE, pick);
  const k = countTrue(squareCorners(pts));
  const f = gridQuadFrames(pts, { order: ["corners"] });
  return {
    title: "It looks like a rectangle",
    bucket: "lookAlike",
    story: <>This shape looks like a rectangle.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersDo, from: f.at.ask, to: f.at.cornersDo }, label: "A shape on dots" },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersAll, from: f.at.ask, to: f.at.corners }, label: "A shape on dots" },
      // Round 3 (C3-05): the checker is laid again as the name is said.
      { frames: f.frames, plan: { ask: f.at.corners, from: f.at.ask, to: f.at.corners }, label: "A shape on dots" },
    ]),
    steps: [
      yn(yes, {
        prompt: "Is it a rectangle?",
        hint: "It looks like one. Check the corners.",
        showMe: yes ? "The corner checker fits each corner." : "The corner checker does not fit this corner.",
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.cornersDo),
        explain: yes ? "Yes! It is a rectangle." : "Right! It is not a rectangle.",
      }),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>square corners</C> does it have?
          </>
        ),
        hint: "Look at the corner checker. Count the corners where it fits.",
        showMe: `The checker fits ${k} ${k === 1 ? "corner" : "corners"}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.corners),
        explain: `${k} square ${k === 1 ? "corner" : "corners"}.`,
        answer: k,
        tone: "c",
        diagnose: (v) => (v === 4 && k !== 4 ? "Two sides go straight across. Check the slanted sides too." : null),
      },
      nameStep(kindOf(pts), yes ? "4 square corners, sides not all the same length: a rectangle only." : "Corners not all square. Sides not all the same length. None of the 3 kinds."),
    ],
    wrapUp: yes ? (
      <>
        4 <C>square corners</C>. It is a rectangle.
      </>
    ) : (
      <>
        {k} <C>square {k === 1 ? "corner" : "corners"}</C>. It looks like a rectangle, but it is not one.
      </>
    ),
  };
}

/** Three shapes: which one is none of the 3 kinds? Then count its square corners. */
function galleryProblem(): Problem {
  // Round 1 (C1-10b): the odd ones (0, 1 or 2 square corners) and two look-alikes, so 0 is not most answers.
  // Round 2 (C2-08): the count is drawn first (0, 1 or 2 square corners, a third each), then a shape with it.
  const pool = [...NONE_ODD, LOOKALIKE[0], LOOKALIKE[4]];
  const want = pick([0, 1, 2]);
  const none = latticePts(pool.filter((cr) => countTrue(squareCorners(dots(cr))) === want), pick);
  const others = shuffle([latticePts(TURNED, pick), latticePts(RHOMBI, pick), latticePts(UPRIGHT, pick)]).slice(0, 2);
  const shapes = shuffle([{ pts: none, right: true }, ...others.map((p) => ({ pts: p, right: false }))]);
  const L = ["A", "B", "C"];
  const t = shapes.findIndex((s) => s.right);
  const k = countTrue(squareCorners(none));
  const f = gridQuadFrames(none, { order: ["corners"] });
  const kinds = kindsFrames();
  return {
    title: "Find the one",
    bucket: "gallery",
    story: <>Look at shapes A, B and C. Their marks show the square corners and the same-length sides.</>,
    visual: geoSteps([
      { frames: kinds.frames, plan: { ask: kinds.at.ask, from: kinds.at.ask, to: kinds.at.ask }, label: "Not these 3 kinds: a square, a rectangle, a rhombus" },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersAll, from: f.at.ask, to: f.at.corners }, label: `Shape ${L[t]}` },
    ]),
    steps: [
      pictureChoice(
        {
          prompt: "Which shape is none of the 3 kinds?",
          // Round 1 (E1-17): short sentences, no long negative noun phrase.
          hint: "Its corners are not all square. Its sides are not all the same length. Find that shape.",
          showMe: `Shape ${L[t]}. Its corners are not all square. Its sides are not all the same length.`,
          explain: `Shape ${L[t]}.`,
        },
        shapes.map((s, i) => [`Shape ${L[i]}`, <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><b>{L[i]}</b><MiniShape pts={s.pts} kind={kindOf(s.pts)} size={80} /></span>] as [string, ReactNode]),
        t
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>square corners</C> does shape {L[t]} have?
          </>
        ),
        hint: "Look for the small squares in its corners.",
        showMe: `The checker fits ${k} ${k === 1 ? "corner" : "corners"}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.corners),
        explain: `${k} square ${k === 1 ? "corner" : "corners"}.`,
        answer: k,
        tone: "c",
      },
    ],
    wrapUp: <>Shape {L[t]} is a quadrilateral, and none of the 3 kinds.</>,
  };
}

export function drawingProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...DRAW_BUCKETS]);
  if (bucket === "fiveSides") return fiveSidesProblem();
  if (bucket === "stillKind") return stillKindProblem();
  if (bucket === "lookAlike") return lookAlikeProblem();
  if (bucket === "gallery") return galleryProblem();
  return drawProblem();
}

function Preview() {
  const f = useMemo(() => changeSquareFrames(), []);
  return <div className="qp-preview">{still(f.frames, f.at.notRect, "A square with one dot moved")}</div>;
}

export const drawingNonExamples: Unit = {
  id: "drawingNonExamples",
  title: "Draw One That Is None of the 3 Kinds",
  goal: "Draw a quadrilateral that is not a square, a rectangle or a rhombus.",
  standard: "3.G.1",
  keyIdea: (
    <>
      <p>
        Start with 4 <B>sides</B>. Make the corners not all square. Make the sides not all the same length.
      </p>
      <p>Turning a shape does not change its corners or its sides.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Draw one", make: () => drawProblem(), buckets: ["draw"] },
    { label: "Is it a quadrilateral?", make: () => fiveSidesProblem(), buckets: ["fiveSides"] },
    { label: "Turned or look-alike", make: (b) => (b === "lookAlike" ? lookAlikeProblem() : stillKindProblem()), buckets: ["stillKind", "lookAlike"], bucketNames: { stillKind: "Turned, but still the same kind", lookAlike: "Looks like a rectangle" } },
    { label: "Find the one", make: () => galleryProblem(), buckets: ["gallery"] },
  ],
  requiredBuckets: [...DRAW_BUCKETS],
  test: drawingTest,
};
