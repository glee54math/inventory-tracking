import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, choice, type ChoiceStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { B, C, NAMES, countTrue, fitPts, hexaPts, kindOf, makeLook, nums, pentaPts, placed, sameAsFirst, squareCorners, type Look } from "../diagrams/qp";
import { countSidesFrames, cornersFrames, quadFrames, ringPlaceFrames, ringsFrames, sameSidesFrames } from "../diagrams/scenes1";
import { RingSort } from "../diagrams/tools";
import { attributesTest } from "./AttributesOfQuadrilateralsTest";

// ============================================================================
// WATCH (mockup, Unit 1; decisions 1-3, 15): Count the sides · Check the
// corners (pair), then the tabs Same-length sides and A square is both.
// Sides orange, corners violet.
// ============================================================================

const LOOK = {
  sides: { target: "u1-count", label: "Watch: Count the sides", say: "Look here. Count each side once." },
  pointsIn: { target: "u1-in", label: "Watch: Count the sides, the corner that points in", say: "Look here. This shape points in. It still has 4 sides." },
  corners: { target: "u1-corners", label: "Watch: Check the corners", say: "Look here. Lay the corner checker on each corner." },
  same: { target: "u1-same", label: "Watch: Same-length sides", say: "Look here. Lay the side strip on each side." },
  notRect: { target: "u1-same-corner", label: "Watch: Same-length sides, the corner", say: "Look here. The corner checker does not fit." },
  both: { target: "u1-rings", label: "Watch: A square is both", say: "Look here. A square goes where the rings overlap." },
};

function Watch() {
  const ex = useMemo(() => ({ cs: countSidesFrames(), co: cornersFrames(), ss: sameSidesFrames(), ri: ringsFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Count the sides and Check the corners"
      examples={[
        { id: "count", label: "Count the sides", frames: ex.cs.frames, spot: LOOK.sides.target, lookFrom: ex.cs.at.count, moreSpots: [{ spot: LOOK.pointsIn.target, lookFrom: ex.cs.at.in }] },
        { id: "corners", label: "Check the corners", frames: ex.co.frames, spot: LOOK.corners.target, lookFrom: ex.co.at.check },
        { id: "same", label: "Same-length sides", frames: ex.ss.frames, spot: LOOK.same.target, lookFrom: ex.ss.at.sides, moreSpots: [{ spot: LOOK.notRect.target, lookFrom: ex.ss.at.corner }] },
        { id: "rings", label: "A square is both", frames: ex.ri.frames, spot: LOOK.both.target, lookFrom: ex.ri.at.sq },
      ]}
    />
  );
}

// ============================================================================
// CHECK (look-2026-12-05.md list): one question at a time; every Yes / No has
// a follow-up; 5 of 12 answers typed. Check shapes are kept off the Watch
// shapes (Watch: an arrowhead, a long rectangle, a slanted rhombus, the rings).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

// Q1: a lopsided shape with an angle that points in (not the Watch's arrowhead).
const Q1_PTS: Pt[] = [
  [40, 50],
  [230, 30],
  [190, 190],
  [140, 100],
];

// Q3: a slanted rhombus at a different slant from the Watch's.
const Q3_RAW: Pt[] = [
  [0, 0],
  [1, 0],
  [1.64, 0.77],
  [0.64, 0.77],
];

function QuadCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => quadFrames(Q1_PTS, { order: ["sides"] }), []);
  const sqPts = useMemo(() => fitPts(makeLook("square", 45), 150, 110, 140), []);
  const q2 = useMemo(() => quadFrames(sqPts, { marks: true, order: ["corners"] }), [sqPts]);
  const q2r = useMemo(() => ringPlaceFrames("square", 45), []);
  const rhPts = useMemo(() => fitPts(Q3_RAW, 150, 110, 190), []);
  const q3 = useMemo(() => quadFrames(rhPts, { marks: true, order: ["corners", "name"], name: "a rhombus" }), [rhPts]);
  const q4sq = useMemo(() => quadFrames(fitPts(makeLook("square", 20), 150, 110, 140), { order: ["strip"] }), []);
  const q4rh = useMemo(() => quadFrames(fitPts(makeLook("rhombus", -15), 150, 110, 180), { marks: true, order: ["corners"] }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Is this shape a quadrilateral?"
            picture={still(q1.frames, q1.at.ask, "A shape with a corner that points in")}
            showPicture={<GeoShow frames={q1.frames} from={q1.at.ask} to={q1.at.sidesDo} />}
            options={yesNo}
            answer="yes"
            why={{ no: "Count its sides. Pointing in does not take a side away." }}
            showText={
              <>
                Count each <B>side</B> once. A quadrilateral has 4 sides. This is a quadrilateral.
              </>
            }
            praise="Yes! It is a quadrilateral."
            look={LOOK.pointsIn}
            then={[
              {
                prompt: (
                  <>
                    How many <B>sides</B> does it have?
                  </>
                ),
                answer: 4,
                tone: "b",
                picture: geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.sidesDo, from: q1.at.ask, to: q1.at.sides }, "A shape with a corner that points in"),
                nudge: "Start at a corner. Go around once.",
                why: { 3: "Count the sides where it points in too.", 5: "Count each side only once." },
                showText: "Watch: 1, 2, 3, 4. 4 sides.",
                praise: (
                  <>
                    Yes! 4 <B>sides</B>. Any shape with 4 sides is a quadrilateral.
                  </>
                ),
                look: LOOK.sides,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is this shape a rectangle?"
            picture={still(q2.frames, q2.at.ask, "A shape with its marks")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ask} to={q2.at.cornersDo} />}
            options={yesNo}
            answer="yes"
            why={{ no: "It is turned. Check the corners, not how it looks." }}
            showText={
              <>
                The <C>corner checker</C> fits each corner. It is a rectangle.
              </>
            }
            praise="Yes! It is a rectangle. Turning does not change the corners."
            look={LOOK.corners}
            then={[
              {
                prompt: (
                  <>
                    How many <C>square corners</C> does it have?
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.ask, hint: q2.at.cornersDo, from: q2.at.ask, to: q2.at.corners }, "A shape with its marks"),
                nudge: "Look for the small square in each corner.",
                why: { 0: "It is turned, but the corners are still square. Look for the marks.", 2: "Check all 4 corners." },
                showText: "Watch: the corner checker fits 1, 2, 3, 4 corners.",
                praise: (
                  <>
                    Yes! 4 <C>square corners</C>.
                  </>
                ),
                look: LOOK.corners,
              },
              {
                prompt: "Its 4 sides are the same length too. Where does it go?",
                answer: "both",
                options: [
                  { id: "rect", label: "Rectangles ring" },
                  { id: "rh", label: "Rhombuses ring" },
                  { id: "both", label: "Both rings: the middle" },
                ],
                picture: geoPic(q2r.frames, { ask: q2r.at.ask, from: q2r.at.ask, to: q2r.at.go }, "The rings and the shape"),
                nudge: "It has square corners and same-length sides. Which rings need those?",
                why: { rect: "It has same-length sides too. It goes in the Rhombuses ring too.", rh: "It has 4 square corners too. It goes in the Rectangles ring too." },
                showText: "It goes where the rings overlap. A square is a rectangle and a rhombus.",
                praise: (
                  <>
                    Yes! A square is a <C>rectangle</C> and a <B>rhombus</B>.
                  </>
                ),
                look: LOOK.both,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Is this shape a rectangle?"
            picture={still(q3.frames, q3.at.ask, "A slanted shape with its marks")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.cornersDo} />}
            options={yesNo}
            answer="no"
            why={{ yes: "Check a corner. Does the corner checker fit?" }}
            showText={
              <>
                The <C>corner checker</C> does not fit this corner. It is not a rectangle.
              </>
            }
            praise="Right! It is not a rectangle."
            look={LOOK.notRect}
            then={[
              {
                prompt: (
                  <>
                    How many <C>square corners</C> does it have?
                  </>
                ),
                answer: 0,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.ask, hint: q3.at.cornersDo, from: q3.at.ask, to: q3.at.corners }, "A slanted shape with its marks"),
                nudge: "Look at the corner checker. Count the corners where it fits.",
                why: { 4: "4 corners, but are they square? Look for the small square marks.", 2: "Check each corner. The checker does not fit any of them." },
                showText: "Watch: the corner checker does not fit any corner. 0 square corners.",
                praise: (
                  <>
                    Right! 0 <C>square corners</C>.
                  </>
                ),
                look: LOOK.notRect,
              },
              {
                prompt: "Its 4 sides are the same length. What is it?",
                answer: "rhombus",
                options: [
                  { id: "rhombus", label: "a rhombus" },
                  { id: "rectangle", label: "a rectangle" },
                  { id: "square", label: "a square" },
                ],
                picture: geoPic(q3.frames, { ask: q3.at.corners, from: q3.at.corners, to: q3.at.name }, "A slanted shape with its marks"),
                nudge: "Same-length sides, but no square corners. Which shape is that?",
                why: { rectangle: "A rectangle has 4 square corners. This one has 0.", square: "A square has 4 square corners. This one has 0." },
                showText: "4 sides the same length, no square corners. It is a rhombus.",
                praise: (
                  <>
                    Yes! It is a <B>rhombus</B>.
                  </>
                ),
                look: LOOK.same,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Is every square a rhombus?"
            showPicture={<GeoShow frames={q4sq.frames} from={q4sq.at.ask} to={q4sq.at.stripDo} />}
            options={yesNo}
            answer="yes"
            why={{ no: "What makes a rhombus? Check a square's sides." }}
            showText={
              <>
                The <C>side strip</C> fits each side of a square. So a square is a rhombus.
              </>
            }
            praise="Yes! Every square is a rhombus."
            look={LOOK.both}
            then={[
              {
                prompt: (
                  <>
                    A square has ☐ <B>sides</B> the same length.
                  </>
                ),
                answer: 4,
                tone: "b",
                picture: geoPic(q4sq.frames, { ask: q4sq.at.ask, hint: q4sq.at.stripDo, from: q4sq.at.ask, to: q4sq.at.strip }, "A square"),
                nudge: "Look at the side strip. Check every side of the square.",
                why: { 2: "Check all 4 sides. They are all the same length." },
                showText: "Watch: the side strip fits 1, 2, 3, 4 sides.",
                praise: (
                  <>
                    Yes! 4 <B>sides</B> the same length.
                  </>
                ),
                look: LOOK.same,
              },
              {
                prompt: "Is every rhombus a rectangle?",
                answer: "no",
                options: yesNo,
                picture: geoPic(q4rh.frames, { ask: q4rh.at.ask, hint: q4rh.at.cornersDo, from: q4rh.at.ask, to: q4rh.at.cornersDo }, "A rhombus"),
                nudge: "Check the corners of this rhombus.",
                why: { yes: "Look at this rhombus. Does the corner checker fit?" },
                showText: "The corner checker does not fit this corner. This rhombus is not a rectangle.",
                praise: "Right! Not every rhombus is a rectangle.",
                look: LOOK.notRect,
              },
              {
                prompt: (
                  <>
                    How many <C>square corners</C> does this rhombus have?
                  </>
                ),
                answer: 0,
                tone: "c",
                picture: geoPic(q4rh.frames, { ask: q4rh.at.cornersDo, hint: q4rh.at.cornersDo, from: q4rh.at.cornersDo, to: q4rh.at.corners }, "A rhombus"),
                nudge: "Look at the corner checker. Check every corner.",
                why: { 4: "4 corners, but none of them is square." },
                showText: "Watch: the checker does not fit. 0 square corners.",
                praise: (
                  <>
                    Right! 0 <C>square corners</C>.
                  </>
                ),
                look: LOOK.notRect,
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
// EXPLORE: the Watch, then "Now you try" (decision 16: sort into the rings).
// ============================================================================

function NowTry() {
  return (
    <div {...lookHereSpot("u1-try")} className="qp-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Tap a shape. Then tap the place where it goes.
      </ReadAloud>
      <RingSort />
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
      {(introActive || showCheck) && <QuadCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE. Every kind has a typed count; every Yes / No has a follow-up;
// Yes and No are drawn half and half. "every" questions come with no
// picture until help (the Test asks them with no picture).
// ============================================================================

export const QUAD_BUCKETS = ["quad", "rectangle", "rhombus", "rings", "every"] as const;
type Bucket = (typeof QUAD_BUCKETS)[number];

/** A Yes / No step (Yes first). */
const yn = (yes: boolean, base: { prompt: ReactNode; hint: ReactNode; explain: ReactNode; showMe?: ReactNode; showMeHoldMs?: number }): ChoiceStep =>
  pictureChoice(
    base,
    [
      ["Yes", "Yes"],
      ["No", "No"],
    ],
    yes ? 0 : 1
  );

const NOT_QUAD_LOOKS: Look[] = ["lopsided", "dart", "kite", "trapezoid"];


/** Is it a quadrilateral? Then count its sides. Some are not (3, 5 or 6 sides). */
function quadProblem(): Problem {
  const yes = Math.random() < 0.45;
  const n = yes ? 4 : pick([3, 5, 5, 6]);
  const look = pick(NOT_QUAD_LOOKS);
  const pts =
    n === 4
      ? placed(look, 150, 110, 160)
      : n === 5
        ? pentaPts(150, 110, 160)
        : n === 6
          ? hexaPts(150, 110, 160)
          : fitPts(
              [
                [0, 0.1],
                [1, 0],
                [0.4, 1],
              ],
              150,
              110,
              160
            );
  const f = quadFrames(pts, { order: ["sides"] });
  const dented = n === 4 && look === "dart";
  return {
    title: "Is it a quadrilateral?",
    bucket: "quad",
    story: <>Look at the shape.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.sidesDo, from: f.at.ask, to: f.at.sidesDo }, label: "A shape" },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.sidesDo, from: f.at.ask, to: f.at.sides }, label: "A shape" },
    ]),
    steps: [
      yn(yes, {
        prompt: "Is it a quadrilateral?",
        hint: dented ? "Count its sides. Pointing in does not take a side away." : "Count its sides. A quadrilateral has 4.",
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
        diagnose: (v) => (v === n - 1 ? "Go around once. Count the last side too." : v === n + 1 ? "Count each side only once." : null),
      },
    ],
    wrapUp: yes ? (
      <>
        4 <B>sides</B>. It is a quadrilateral.
      </>
    ) : (
      <>
        {n} <B>sides</B>. It is not a quadrilateral.
      </>
    ),
  };
}

/** A rectangle or a look-alike (straight across top and bottom, slanted ends). Is it a rectangle? Then count the square corners. */
function rectangleProblem(): Problem {
  const yes = Math.random() < 0.5;
  const look: Look = yes ? pick(["rectangle", "rectangle", "square"] as Look[]) : pick(["trapezoid", "slant", "rightTrap"] as Look[]);
  const pts = placed(look, 150, 110, 190, pick([0, 0, -12, 18]));
  const k = countTrue(squareCorners(pts));
  const f = quadFrames(pts, { order: ["corners"] });
  return {
    title: "Is it a rectangle?",
    bucket: "rectangle",
    // Round 1 (C1-04 + E1-02): one story for both answers.
    story: <>Look at the corners.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersDo, from: f.at.ask, to: f.at.cornersDo }, label: "A shape" },
      // Round 2 (C2-10): the count step's hint lays the checker on every corner (no count).
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersAll, from: f.at.ask, to: f.at.corners }, label: "A shape" },
    ]),
    steps: [
      yn(yes, {
        prompt: "Is it a rectangle?",
        hint: "A rectangle has 4 square corners. Look at the corner checker.",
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
        diagnose: (v) => (v === 4 && k !== 4 ? "4 corners, but are they all square? Check each one." : null),
      },
    ],
    wrapUp: yes ? (
      <>
        4 <C>square corners</C>. It is a rectangle.
      </>
    ) : (
      <>
        {k} <C>square {k === 1 ? "corner" : "corners"}</C>. It is not a rectangle.
      </>
    ),
  };
}

/** A rhombus or a turned square (both have 4 same-length sides). Is it a rectangle? Count the square corners. Name it. */
function rhombusProblem(): Problem {
  const yes = Math.random() < 0.5; // yes: a turned square (it IS a rectangle)
  const pts = yes ? placed("square", 150, 105, 140, pick([45, 30, -30, 20])) : placed("rhombus", 150, 105, 180, pick([0, 30, -20, 45]));
  const k = countTrue(squareCorners(pts));
  const name = yes ? NAMES.square : NAMES.rhombus;
  const f = quadFrames(pts, { marks: false, order: ["strip", "corners", "name"], name: yes ? "a square" : "a rhombus" });
  return {
    title: "Square or rhombus?",
    bucket: "rhombus",
    story: <>All 4 sides of this shape are the same length.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.strip, hint: f.at.cornersDo, from: f.at.strip, to: f.at.cornersDo }, label: "A shape with 4 same-length sides" },
      { frames: f.frames, plan: { ask: f.at.strip, hint: f.at.cornersAll, from: f.at.strip, to: f.at.corners }, label: "A shape with 4 same-length sides" },
      { frames: f.frames, plan: { ask: f.at.corners, from: f.at.corners, to: f.at.name }, label: "A shape with 4 same-length sides" },
    ]),
    steps: [
      yn(yes, {
        prompt: "Is it a rectangle?",
        hint: "Check the corners, not how it looks. Are they square?",
        showMe: yes ? "The corner checker fits each corner." : "The corner checker does not fit this corner.",
        showMeHoldMs: playMs(f.frames, f.at.strip, f.at.cornersDo),
        explain: yes ? "Yes! It is a rectangle, even turned." : "Right! It is not a rectangle.",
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
        showMeHoldMs: playMs(f.frames, f.at.strip, f.at.corners),
        explain: `${k} square ${k === 1 ? "corner" : "corners"}.`,
        answer: k,
        tone: "c",
        diagnose: (v) => (yes && v === 0 ? "It is turned. Turning does not change the corners." : !yes && v === 4 ? "4 corners, but none of them is square." : null),
      },
      choice(
        {
          prompt: "What is it?",
          hint: yes ? "4 square corners and 4 same-length sides." : "4 same-length sides, but no square corners.",
          showMe: yes ? "Square corners and same-length sides: a square." : "Same-length sides, no square corners: a rhombus only.",
          explain: yes ? "A square. It is a rhombus and a rectangle too." : "A rhombus only. It is not a rectangle.",
        },
        name,
        Object.values(NAMES).filter((x) => x !== name)
      ),
    ],
    wrapUp: yes ? (
      <>
        4 <C>square corners</C> and 4 <B>sides</B> the same length. It is a square.
      </>
    ) : (
      <>
        4 <B>sides</B> the same length, no <C>square corners</C>. It is a rhombus.
      </>
    ),
  };
}

/** Ring choices (round 1, C1-09 + E1-08): they name the rings. */
export const RING_LABEL = { quad: "Quadrilaterals ring only", rect: "Rectangles ring", rh: "Rhombuses ring", both: "Both rings: the middle" } as const;

/** A shape with its marks: count the square corners, then pick where it goes in the rings. */
function ringsProblem(): Problem {
  // Round 1 (C1-10): more 4- and 2-corner looks, so 0 is not most of the answers.
  // Round 2 (C2-08): the ring is drawn first (both 20%, Rectangles 20%, Rhombuses 25%,
  // Quadrilaterals only 35%), so no count (4 at 40%) and no ring is most of the answers.
  const ring = pick(["both", "both", "both", "both", "rect", "rect", "rect", "rect", "rh", "rh", "rh", "rh", "rh", "quad", "quad", "quad", "quad", "quad", "quad", "quad"]);
  const look: Look = ring === "both" ? "square" : ring === "rect" ? "rectangle" : ring === "rh" ? "rhombus" : pick(["lopsided", "kite", "rightTrap", "rightTrap", "oneCorner"] as Look[]);
  const deg = pick([0, 20, 45, -30]);
  const raw = makeLook(look, deg);
  const kind = kindOf(raw);
  const pts = fitPts(raw, 150, 105, look === "rectangle" ? 190 : 150);
  const k = countTrue(squareCorners(pts));
  const same = sameAsFirst(pts).every(Boolean);
  const f = quadFrames(pts, { marks: true, order: ["corners"] });
  const rp = ringPlaceFrames(look, deg);
  const region = kind === "square" ? "both" : kind === "rectangle" ? "rect" : kind === "rhombus" ? "rh" : "quad";
  return {
    title: "Where does it go?",
    bucket: "rings",
    story: <>The marks show the square corners and the same-length sides.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.cornersAll, from: f.at.ask, to: f.at.corners }, label: "A shape with its marks" },
      { frames: rp.frames, plan: { ask: rp.at.ask, from: rp.at.ask, to: rp.at.go }, label: "The rings and the shape" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <C>square corners</C> does it have?
          </>
        ),
        hint: "A small square in a corner marks a square corner.",
        showMe: `The checker fits ${k} ${k === 1 ? "corner" : "corners"}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.corners),
        explain: `${k} square ${k === 1 ? "corner" : "corners"}.`,
        answer: k,
        tone: "c",
      },
      choice(
        {
          prompt: same ? "Its 4 sides are the same length. Where does it go in the rings?" : "Its sides are not all the same length. Where does it go in the rings?",
          hint: "Rectangles: 4 square corners. Rhombuses: 4 same-length sides. Both rings: the middle.",
          showMe: rp.frames[rp.at.go].cap,
          showMeHoldMs: playMs(rp.frames, rp.at.ask, rp.at.go),
          explain: RING_LABEL[region],
        },
        RING_LABEL[region],
        shuffle(Object.values(RING_LABEL).filter((l) => l !== RING_LABEL[region])).slice(0, 3)
      ),
    ],
    wrapUp: rp.frames[rp.at.go].cap,
  };
}

/**
 * "Is every … a …?" questions (round 1, C1-13 + E1-03 + C1-09): each one drawn
 * on its own (Yes half the time), so the second answer never follows from the
 * first. The follow-up never names an example that gives the answer away and
 * makes sense after either pick. The Test has the same list.
 *
 * Round 2 (C2-03 + E2-32, lead's call; C2-04): every follow-up is a positive
 * count of the fact that decides the Yes / No; none asks what a kind "must
 * have" when the answer is 0, and no prompt prints its own answer.
 * Round 2 (C2-01 + E2-33): the Yes / No step has its own picture (`qLook` /
 * `qOrder`: a shape of kind `a` checked with what kind `b` must have) and its
 * own Show me line (`why`); the follow-up keeps its picture (`look` / `order`).
 * No `why` states its follow-up's count.
 */
interface Every {
  a: string;
  b: string;
  yes: boolean;
  follow: ReactNode;
  answer: number;
  tone: "b" | "c";
  look: Look;
  order: "corners" | "strip" | "sides";
  fact: string;
  qLook: Look;
  qOrder: "corners" | "strip" | "sides";
  why: string;
  /** The follow-up's hint, when the picture's own hint does not fit the question. */
  hint?: string;
  /**
   * Round 3 (E3-44 + C3-03): the fact the follow-up asks. Two items with the
   * same topic ask it in different words, so a problem never draws both (the
   * first one's fact line would give the second one's answer).
   */
  topic: string;
}
const an = (w: string) => (/^[aeiou]/.test(w) ? `an ${w}` : `a ${w}`);
export const EVERY: Every[] = [
  {
    a: "square",
    b: "rectangle",
    yes: true,
    follow: <>How many <C>square corners</C> does every square have?</>,
    answer: 4,
    tone: "c",
    look: "square",
    order: "corners",
    fact: "Every square has 4 square corners.",
    qLook: "square",
    qOrder: "corners",
    why: "A rectangle must have square corners. Every square has them.",
    topic: "sq-corners",
  },
  {
    a: "square",
    b: "rhombus",
    yes: true,
    follow: <>How many <B>sides</B> of a rhombus must be the same length?</>,
    answer: 4,
    tone: "b",
    look: "rhombus",
    order: "strip",
    fact: "A rhombus must have 4 same-length sides.",
    qLook: "square",
    qOrder: "strip",
    why: "A rhombus must have same-length sides. Every square has them.",
    topic: "rh-sides",
  },
  {
    a: "rectangle",
    b: "quadrilateral",
    yes: true,
    follow: <>How many <B>sides</B> does every rectangle have?</>,
    answer: 4,
    tone: "b",
    look: "rectangle",
    order: "sides",
    fact: "Every rectangle has 4 sides.",
    qLook: "rectangle",
    qOrder: "sides",
    why: "Count the sides of this rectangle. A quadrilateral must have that many sides.",
    topic: "rect-sides",
  },
  {
    a: "rhombus",
    b: "quadrilateral",
    yes: true,
    follow: <>How many <B>sides</B> must a quadrilateral have?</>,
    answer: 4,
    tone: "b",
    look: "lopsided",
    order: "sides",
    fact: "A quadrilateral must have 4 sides.",
    qLook: "rhombus",
    qOrder: "sides",
    why: "Count the sides of this rhombus. A quadrilateral must have that many sides.",
    topic: "quad-sides",
  },
  {
    a: "rhombus",
    b: "rectangle",
    yes: false,
    follow: <>How many <C>square corners</C> must a rectangle have?</>,
    answer: 4,
    tone: "c",
    look: "rectangle",
    order: "corners",
    fact: "A rectangle must have 4 square corners.",
    qLook: "rhombus",
    qOrder: "corners",
    why: "A rectangle must have square corners. This rhombus has none.",
    topic: "rect-corners",
  },
  {
    a: "rhombus",
    b: "square",
    yes: false,
    follow: <>How many <C>square corners</C> must a square have?</>,
    answer: 4,
    tone: "c",
    look: "square",
    order: "corners",
    fact: "A square must have 4 square corners.",
    qLook: "rhombus",
    qOrder: "corners",
    why: "A square must have square corners. This rhombus has none.",
    topic: "sq-corners",
  },
  {
    a: "quadrilateral",
    b: "rectangle",
    yes: false,
    follow: <>How many <C>square corners</C> must a rectangle have?</>,
    answer: 4,
    tone: "c",
    look: "rectangle",
    order: "corners",
    fact: "A rectangle must have 4 square corners.",
    qLook: "lopsided",
    qOrder: "corners",
    why: "A rectangle must have square corners. This quadrilateral has none.",
    topic: "rect-corners",
  },
  {
    a: "rectangle",
    b: "square",
    yes: false,
    follow: <>How many <B>sides</B> of a long rectangle are short?</>,
    answer: 2,
    tone: "b",
    look: "rectangle",
    order: "sides",
    fact: "A long rectangle has 2 long sides and 2 short sides.",
    qLook: "rectangle",
    qOrder: "strip",
    why: "A square must have same-length sides. This rectangle has long and short sides.",
    topic: "long-rect",
    hint: "Look at this long rectangle. Count its short sides.",
  },
];
export const everyQ = (e: Every) => `Is every ${e.a} ${an(e.b)}?`;

type Decide = "cornersDo" | "stripDo" | "sidesDo";
const decideOf = (o: Every["order"]): Decide => (o === "corners" ? "cornersDo" : o === "strip" ? "stripDo" : "sidesDo");
// A little smaller and lower than the other pictures, so the side strip's ✓ marks stay on the stage.
const everyPts = (look: Look) => placed(look, 150, 118, look === "rectangle" ? 180 : 130, pick([0, 15]));

/** Two "Is every … a …?" questions, no picture until help, each with the fact that decides it. */
function everyProblem(): Problem {
  const draw = (not?: Every) => {
    const yes = Math.random() < 0.5;
    return pick(EVERY.filter((e) => e.yes === yes && e !== not && e.topic !== not?.topic));
  };
  const first = draw();
  const parts = [first, draw(first)];
  // The Yes / No picture (C2-01) and the follow-up picture.
  const qPics = parts.map((x) => quadFrames(everyPts(x.qLook), { order: [x.qOrder] }));
  const pics = parts.map((x) => quadFrames(everyPts(x.look), { order: [x.order] }));
  return {
    title: "Every one?",
    bucket: "every",
    story: <>Think about what each kind must have.</>,
    visual: geoSteps(
      parts.flatMap((x, i) => {
        const q = qPics[i];
        const f = pics[i];
        const d = decideOf(x.qOrder);
        // No picture until help (the Test asks these with no picture).
        return [
          { frames: q.frames, plan: { ask: q.at.ask, hint: q.at[d], from: q.at.ask, to: q.at[d] }, label: `A ${x.qLook === "lopsided" ? "quadrilateral" : x.qLook}`, wordFirst: true },
          { frames: f.frames, plan: { ask: f.at.ask, hint: f.at[decideOf(x.order)], from: f.at.ask, to: f.at[x.order] }, label: "A shape", wordFirst: true },
        ];
      })
    ),
    steps: parts.flatMap((x, i) => [
      yn(x.yes, {
        prompt: everyQ(x),
        hint: "What must each kind have? Square corners? Same-length sides? 4 sides?",
        showMe: x.why,
        showMeHoldMs: playMs(qPics[i].frames, qPics[i].at.ask, qPics[i].at[decideOf(x.qOrder)]),
        explain: x.yes ? `Yes! Every ${x.a} is ${an(x.b)}.` : `Right! Not every ${x.a} is ${an(x.b)}.`,
      }),
      {
        kind: "number" as const,
        prompt: x.follow,
        hint: x.hint ?? (x.order === "corners" ? "Look at the corner checker on this shape." : x.order === "strip" ? "Look at the side strip on this shape." : "Count the sides of this shape."),
        showMe: x.fact,
        showMeHoldMs: playMs(pics[i].frames, pics[i].at.ask, pics[i].at[x.order]),
        explain: x.fact,
        answer: x.answer,
        tone: x.tone,
      },
    ]),
    wrapUp: <>{parts.map((x) => x.fact).join(" ")}</>,
  };
}

export function quadsProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...QUAD_BUCKETS]);
  if (bucket === "rectangle") return rectangleProblem();
  if (bucket === "rhombus") return rhombusProblem();
  if (bucket === "rings") return ringsProblem();
  if (bucket === "every") return everyProblem();
  return quadProblem();
}

function Preview() {
  const f = useMemo(() => ringsFrames(), []);
  return <div className="qp-preview">{still(f.frames, f.at.both, "A square in both rings")}</div>;
}

export const attributesOfQuadrilaterals: Unit = {
  id: "attributesOfQuadrilaterals",
  title: "What Makes a Quadrilateral",
  goal: "Check the sides and corners of a shape. Name it, and find the kinds it belongs to.",
  standard: "3.G.1",
  keyIdea: (
    <>
      <p>
        Count the <B>sides</B>. Lay the <C>corner checker</C> on each corner and the <C>side strip</C> on each side.
      </p>
      <p>Check the corners and sides, not how it looks. A shape can be more than one kind.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Is it a quadrilateral?", make: () => quadProblem(), buckets: ["quad"] },
    { label: "Rectangle or not", make: (b) => (b === "rhombus" ? rhombusProblem() : rectangleProblem()), buckets: ["rectangle", "rhombus"], bucketNames: { rectangle: "Rectangle?", rhombus: "Rhombus?" } },
    { label: "The rings", make: () => ringsProblem(), buckets: ["rings"] },
    { label: "Every one?", make: () => everyProblem(), buckets: ["every"] },
  ],
  requiredBuckets: [...QUAD_BUCKETS],
  test: attributesTest,
};
