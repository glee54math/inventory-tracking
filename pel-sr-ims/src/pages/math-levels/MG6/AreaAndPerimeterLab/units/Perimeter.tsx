import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, C, O, INK, ORANGE, PAPER, playOnMiss, rowsOf, runList, skipOk } from "../diagrams/apKit";
import { areaPerimFrames, compareRectFrames, fencePair, missingPerimFrames, rectHalfFrames, walkFrames } from "../diagrams/scenes5";
import { perimeterTest } from "./PerimeterTest";

// ============================================================================
// WATCH (approved mockup, Unit 5): Walk around · Area or perimeter? (pair),
// then the tabs Find a missing side and Same fence, different space.
// Perimeter is orange and goes around; area is blue squares inside, violet
// total. Rectangle perimeter the faster way: 5 + 3 = 8, 8 + 8 = 16 (decision
// 13). Watch 16, 15, 5, 12, 8, 9, 14; Check 24, 28, 22, 14, 6, 21, 24, No, 3
// (2026-12-05 rule page Q4: Q4's Yes / No gets a typed follow-up, 24 − 21).
// Mr. Lee 2026-12-08 (rule page B2, grades 3 and up): no Check or Practice step
// prints the sum or difference it asks for ("Add all the sides. 3 + 5 + 3 + 5
// = ☐."); each asks in words ("How far is it all the way around?") and the
// hint after a miss names the computation.
// ============================================================================

const LOOK = {
  walk: { target: "u5-walk", label: "Watch: Walk around", say: "Look here. Walk around and add each side." },
  fast: { target: "u5-fast", label: "Watch: Walk around, the faster way", say: "Look here. The top and a side are halfway around. Double it." },
  areaPerim: { target: "u5-ap", label: "Watch: Area or perimeter?", say: "Look here. Area covers the inside. Perimeter goes around." },
  missing: { target: "u5-missing", label: "Watch: Find a missing side", say: "Look here. Add the sides you know. Take them away from the perimeter." },
  fence: { target: "u5-fence", label: "Watch: Same fence, different space", say: "Look here. Count the fence, then count the squares inside." },
};

/** Two scenes played one after the other (piece ids differ). */
function fenceWatch() {
  const a = compareRectFrames({ rects: [[5, 1], [4, 2], [3, 3]], find: "area", prefix: "a" });
  const b = compareRectFrames({ rects: [[6, 2], [4, 3]], find: "perim", prefix: "b" });
  return { frames: a.frames.concat(b.frames), lookFrom: a.at.r0 };
}

function Watch() {
  const ex = useMemo(
    () => ({
      walk: walkFrames(5, 3, { unit: "centimeters", ask: "A card is 5 centimeters long and 3 centimeters wide. How far is it around the edge?" }),
      ap: areaPerimFrames(5, 3, { unit: "centimeters", ask: "The same card. Area or perimeter?" }),
      missing: missingPerimFrames([4, 6, 5, 5], 3),
      fence: fenceWatch(),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Walk around and Area or perimeter?"
      examples={[
        {
          id: "walk",
          label: "Walk around",
          frames: ex.walk.frames.slice(0, ex.walk.at.fast + 1),
          spot: LOOK.walk.target,
          lookFrom: ex.walk.at.s1,
          moreSpots: [{ spot: LOOK.fast.target, lookFrom: ex.walk.at.half }],
        },
        { id: "ap", label: "Area or perimeter?", frames: ex.ap.frames, spot: LOOK.areaPerim.target, lookFrom: ex.ap.at.area },
        { id: "missing", label: "Find a missing side", frames: ex.missing.frames, spot: LOOK.missing.target, lookFrom: ex.missing.at.known },
        { id: "fence", label: "Same fence, different space", frames: ex.fence.frames, spot: LOOK.fence.target, lookFrom: ex.fence.lookFrom },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 5). Yes / No answer: No.
// ============================================================================

function PerimeterCheck({ onComplete }: { onComplete?: () => void }) {
  // Round 1 (C1-22 / M2): the show-it ends on "= 24." with no unit before the unit pick.
  const q1 = useMemo(() => walkFrames(9, 3, { unit: "meters", ask: "A garden is 9 meters long and 3 meters wide.", bare: true }), []);
  const q2 = useMemo(() => areaPerimFrames(7, 4, { unit: "meters", ask: "A floor is 7 meters long and 4 meters wide." }), []);
  const q3 = useMemo(() => missingPerimFrames([3, 7, 4, 6], 3), []);
  const q4 = useMemo(() => compareRectFrames({ rects: [[7, 3], [6, 4]], find: "area" }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                A fence goes around a garden. How far is it all the way around?
              </>
            }
            answer={24}
            tone="b"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hintOpp, from: q1.at.ask, to: q1.at.s4 }, "A garden 9 meters long and 3 meters wide")}
            nudge="Add all 4 sides: 9 + 3 + 9 + 3. Walk around: 9, then 3 more, then 9, then 3."
            why={{ 12: "That is halfway around. Keep going.", 27: "That is the area, 3 rows of 9. The fence goes around." }}
            showText="9 + 3 + 9 + 3 = 24."
            praise={
              <>
                Yes! <O>24</O>.
              </>
            }
            look={LOOK.walk}
            then={[
              {
                prompt: "How long is the fence? Pick the right words.",
                answer: "m",
                options: [
                  { id: "m", label: "24 meters" },
                  { id: "sq", label: "24 square meters" },
                ],
                picture: geoPic(q1.frames, { ask: q1.at.s4, from: q1.at.s4, to: q1.at.s4 }, "The garden"),
                nudge: "A fence is a length.",
                why: { sq: "Square meters count squares inside. A fence goes around: meters." },
                showText: "The fence goes around. It is a length: 24 meters.",
                praise: "Yes! 24 meters. Perimeter is a length.",
                look: LOOK.areaPerim,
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
                A rug covers the whole floor. How much space does the <C>rug</C> cover?
              </>
            }
            answer={28}
            tone="c"
            picture={geoPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.area }, "A floor 7 meters long and 4 meters wide")}
            nudge="The rug covers the inside: 4 rows of 7."
            why={{ 22: "22 goes around. The rug covers the inside.", 11: "7 + 4 adds two sides. Skip count by 7s." }}
            showText="4 rows of 7: 7, 14, 21, 28. 28 square meters."
            praise={
              <>
                Yes! The rug covers <C>28</C> square meters.
              </>
            }
            look={LOOK.areaPerim}
            then={[
              {
                prompt: (
                  <>
                    Tape goes around the edge of the floor. How long is the <O>tape</O>?
                  </>
                ),
                answer: 22,
                tone: "b",
                picture: geoPic(q2.frames, { ask: q2.at.area, from: q2.at.area, to: q2.at.perim }, "The floor"),
                nudge: "Around: 7 + 4 = 11, 11 + 11.",
                why: { 28: "28 covers the inside. The tape goes around.", 11: "That is halfway around. Double it." },
                showText: "7 + 4 = 11, 11 + 11 = 22 meters.",
                praise: (
                  <>
                    Yes! <O>22</O> meters of tape.
                  </>
                ),
                look: LOOK.fast,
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
                The perimeter is 20 centimeters. One side has no number. How long are the sides you know, all together?
              </>
            }
            answer={14}
            tone="b"
            picture={geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.known }, "A shape with sides 3, 7, 4 and a missing side; perimeter 20")}
            nudge="Add the sides you know: 3 + 7 + 4. 3 + 7 = 10. Then 4 more."
            why={{ 20: "20 is the whole way around. Add only the sides you know." }}
            showText="3 + 7 + 4 = 14."
            praise={
              <>
                Yes! The sides you know make <O>14</O>.
              </>
            }
            look={LOOK.missing}
            then={[
              {
                prompt: (
                  <>
                    How long is the missing side?
                  </>
                ),
                answer: 6,
                tone: "b",
                picture: geoPic(q3.frames, { ask: q3.at.known, from: q3.at.known, to: q3.at.done }, "The shape"),
                nudge: "20 − 14. Count up from 14 to 20.",
                why: { 34: "Take away. Do not add: 20 − 14.", 14: "The sides you know make 14. Take 14 away from 20." },
                showText: "20 − 14 = 6. The missing side is 6 centimeters.",
                praise: (
                  <>
                    Yes! The missing side is <O>6</O> centimeters.
                  </>
                ),
                look: LOOK.missing,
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
                A and B both have a perimeter of 20 units. What is the <C>area</C> of A?
              </>
            }
            answer={21}
            tone="c"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.r0 }, "Rectangle A, 7 long and 3 wide, and rectangle B, 6 long and 4 wide")}
            nudge="A is 3 rows of 7."
            why={{ 20: "20 is the perimeter. Area counts the squares inside.", 10: "7 + 3 adds the sides. Skip count the rows." }}
            showText="3 rows of 7: 7, 14, 21."
            praise={
              <>
                Yes! A is <C>21</C> square units.
              </>
            }
            look={LOOK.fence}
            then={[
              {
                prompt: (
                  <>
                    What is the <C>area</C> of B?
                  </>
                ),
                answer: 24,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.r0, from: q4.at.r0, to: q4.at.r1 }, "Rectangle A and rectangle B"),
                nudge: "B is 4 rows of 6.",
                why: { 20: "20 is the perimeter. Count the squares inside.", 10: "6 + 4 adds the sides. Skip count the rows." },
                showText: "4 rows of 6: 6, 12, 18, 24.",
                praise: (
                  <>
                    Yes! B is <C>24</C> square units.
                  </>
                ),
                look: LOOK.fence,
              },
              {
                prompt: "Same perimeter. Do they have the same area?",
                answer: "no",
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                picture: geoPic(q4.frames, { ask: q4.at.r1, from: q4.at.r1, to: q4.at.end }, "Rectangle A and rectangle B"),
                nudge: "Look at 21 and 24.",
                why: { yes: "21 and 24 are not the same." },
                showText: "21 and 24. The same perimeter, but not the same area.",
                praise: "Right! Not the same area.",
                look: LOOK.fence,
              },
              {
                // Rule page Q4 (2026-12-05, MG6+): every Yes / No gets a follow-up, typed.
                prompt: (
                  <>
                    B covers more. How many more square units?
                  </>
                ),
                answer: 3,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.end, from: q4.at.r1, to: q4.at.end }, "Rectangle A, 21 square units, and rectangle B, 24 square units"),
                nudge: "24 − 21. Count up from 21 to 24.",
                why: { 45: "Take away. Do not add: 24 − 21.", 24: "24 is B. Take away A: 24 − 21." },
                showText: "21 and 3 more make 24. B covers 3 more square units.",
                praise: (
                  <>
                    Yes! B covers <C>3</C> more square units.
                  </>
                ),
                look: LOOK.fence,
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
// NOW YOU TRY (decision 9): tap each side to walk around a 6 by 4 rectangle,
// then type the perimeter.
// ============================================================================

const TRY_L = 6;
const TRY_W = 4;

function NowTry() {
  const [lit, setLit] = useState<number[]>([]);
  const [val, setVal] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; node: ReactNode } | null>(null);
  const s = 34;
  const x0 = 70;
  const y0 = 36;
  const w = TRY_L * s;
  const h = TRY_W * s;
  const P = 2 * (TRY_L + TRY_W);
  const sides: { a: [number, number]; b: [number, number]; n: number; lab: [number, number]; name: string }[] = [
    { a: [x0, y0], b: [x0 + w, y0], n: TRY_L, lab: [x0 + w / 2, y0 - 12], name: "top" },
    { a: [x0 + w, y0], b: [x0 + w, y0 + h], n: TRY_W, lab: [x0 + w + 34, y0 + h / 2 + 6], name: "right side" },
    { a: [x0 + w, y0 + h], b: [x0, y0 + h], n: TRY_L, lab: [x0 + w / 2, y0 + h + 26], name: "bottom" },
    { a: [x0, y0 + h], b: [x0, y0], n: TRY_W, lab: [x0 - 34, y0 + h / 2 + 6], name: "left side" },
  ];
  const tap = (i: number) => {
    if (lit.includes(i)) return;
    setLit([...lit, i]);
  };
  const reset = () => {
    setLit([]);
    setVal("");
    setFb(null);
  };
  const check = () => {
    if (val === "") return;
    const ok = Number(val) === P;
    setFb({
      ok,
      node: ok ? (
        <>
          Yes! {lit.map((i) => sides[i].n).join(" + ")} = <O>{P}</O> centimeters. Faster: 6 + 4 = 10, 10 + 10 = 20.
        </>
      ) : Number(val) === TRY_L * TRY_W ? (
        <>That is the area. Perimeter goes around: add the 4 sides.</>
      ) : (
        <>Add the 4 sides: {lit.map((i) => sides[i].n).join(" + ")}.</>
      ),
    });
    if (!ok) setVal("");
  };
  return (
    <div {...lookHereSpot("u5-try")} className="aap-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Tap each side to walk around the card. It is 6 centimeters long and 4 centimeters wide.
      </ReadAloud>
      <svg viewBox={`0 0 ${x0 + w + 70} ${y0 + h + 40}`} role="img" aria-label={`A rectangle; ${lit.length} of 4 sides walked`} style={{ width: "100%", maxWidth: 380, display: "block" }}>
        <rect x={x0} y={y0} width={w} height={h} style={{ fill: PAPER, stroke: INK, strokeWidth: 3 }} />
        {sides.map((sd, i) => {
          const on = lit.includes(i);
          const horiz = sd.a[1] === sd.b[1];
          return (
            <g key={sd.name} role="button" tabIndex={0} aria-label={`The ${sd.name}`} style={{ cursor: "pointer" }} onClick={() => tap(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(i)}>
              <rect
                x={Math.min(sd.a[0], sd.b[0]) - (horiz ? 0 : 16)}
                y={Math.min(sd.a[1], sd.b[1]) - (horiz ? 16 : 0)}
                width={horiz ? w : 32}
                height={horiz ? 32 : h}
                style={{ fill: "transparent" }}
              />
              <line x1={sd.a[0]} y1={sd.a[1]} x2={sd.b[0]} y2={sd.b[1]} style={{ stroke: on ? ORANGE : INK, strokeWidth: on ? 8 : 3, strokeDasharray: on ? undefined : "8 6" }} />
              {(on || i === 0 || i === 3) && (
                <text x={sd.lab[0]} y={sd.lab[1]} textAnchor="middle" style={{ fontSize: 18, fontWeight: 800, fill: on ? ORANGE : INK }}>
                  {sd.n}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <ReadAloud as="p" style={{ fontWeight: 700, margin: 0 }}>
        {lit.length < 4 ? (
          <>Sides walked: {lit.length ? lit.map((i) => sides[i].n).join(" + ") : "none yet"}.</>
        ) : (
          <>
            All 4 sides. What is the <O>perimeter</O>?
          </>
        )}
      </ReadAloud>
      {lit.length === 4 && (
        <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
          <input
            className="answer qb"
            inputMode="numeric"
            autoComplete="off"
            aria-label="The perimeter"
            value={val}
            maxLength={2}
            onChange={(e) => /^\d{0,2}$/.test(e.target.value) && setVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
          />
          <button type="button" className="btn primary" disabled={val === ""} onClick={check}>
            Check
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            Start over
          </button>
        </div>
      )}
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.ok ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {fb.node}
        </ReadAloud>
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
      {(introActive || showCheck) && <PerimeterCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE: walk around a rectangle (walk, half words-first), area or
// perimeter in one story (areaOrPerim), a missing side of a shape
// (missingSide), a rectangle's missing side from its perimeter (rectSide,
// halving; half words-first), same perimeter / same area (sameFence; the
// answer is A or B, drawn at random). Round 1: areaOrPerim opens words-first
// half the time (C1-23), holds the unit until the pick (C1-22) and never has
// area = perimeter (C1-36); walk draws a shape that is not a rectangle a third
// of the time (C1-34); Practice goes to 10 long like the Test (C1-35).
// ============================================================================

export const PERIM_BUCKETS = ["walk", "areaOrPerim", "missingSide", "rectSide", "sameFence"] as const;
type Bucket = (typeof PERIM_BUCKETS)[number];

const rectSize = (): [number, number] => {
  const L = randInt(3, 10);
  let W = randInt(2, 6);
  if (W === L) W = W > 2 ? W - 1 : W + 1;
  return [Math.max(L, W), Math.min(L, W)];
};

function perimWhy(L: number, W: number) {
  return (v: number): string | null => {
    if (v === 2 * (L + W)) return null;
    if (v === L * W && L * W !== 2 * (L + W)) return "That is the area. Perimeter goes around: add the sides.";
    if (v === L + W) return "That is halfway around. Double it.";
    if (v === 2 * L + W || v === L + 2 * W) return "That is 3 sides. Add all 4 sides.";
    return null;
  };
}

/** Round 1 (C1-24): 4 or 5 sides that make a real shape (each side shorter than the rest put together). */
function polySides(n: number, distinctAt = -1): number[] {
  for (;;) {
    const sides = Array.from({ length: n }, () => randInt(2, 9));
    const P = sides.reduce((a, b) => a + b, 0);
    if (sides.some((x) => 2 * x >= P)) continue;
    // The missing side never equals a printed side (M3).
    if (distinctAt >= 0 && sides.some((x, i) => i !== distinctAt && x === sides[distinctAt])) continue;
    return sides;
  }
}

/** Round 1 (C1-34): the perimeter of a shape that is not a rectangle (all sides known). */
function walkPolyProblem(): Problem {
  const n = Math.random() < 0.6 ? 4 : 5;
  const sides = polySides(n);
  const P = sides.reduce((a, b) => a + b, 0);
  const f = missingPerimFrames(sides, -1);
  return {
    title: "Walk around",
    bucket: "walk",
    story: <>Find the perimeter of this shape. The sides are in centimeters.</>,
    visual: geoSteps([{ frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.known }, label: `A shape with ${n} sides: ${sides.join(", ")}` }]),
    steps: [
      {
        kind: "number",
        // Rule B2: asked in words; the hint names the sum.
        prompt: <>How far is it all the way around?</>,
        hint: `Add all the sides: ${sides.join(" + ")}. Add two at a time.`,
        showMe: `${sides.join(" + ")} = ${P}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.known),
        explain: `${sides.join(" + ")} = ${P}.`,
        answer: P,
        tone: "b",
        suffix: "centimeters",
        diagnose: (v) => (sides.some((_, i) => v === P - sides[i]) ? "That leaves out a side. Add every side." : null),
      },
    ],
    wrapUp: (
      <>
        {sides.join(" + ")} = <O>{P}</O> centimeters.
      </>
    ),
  };
}

function walkProblem(): Problem {
  if (Math.random() < 1 / 3) return walkPolyProblem();
  const [L, W] = rectSize();
  const f = walkFrames(L, W);
  const words = Math.random() < 0.5;
  const P = 2 * (L + W);
  return {
    title: "Walk around",
    bucket: "walk",
    story: words ? (
      <>
        A rectangle is {L} units long and {W} units wide.
      </>
    ) : (
      <>Find the perimeter of this rectangle.</>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hintOpp, from: f.at.ask, to: f.at.s2 }, label: `A rectangle ${L} long and ${W} wide`, wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.s2, hint: f.at.hintOpp, from: f.at.half, to: f.at.fast }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            Halfway around is the top and one side. How far is that?
          </>
        ),
        hint: `Add the top and one side: ${L} + ${W}.`,
        showMe: `${L} + ${W} = ${L + W}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.s2),
        explain: `${L} + ${W} = ${L + W}.`,
        answer: L + W,
        tone: "b",
        diagnose: (v) => (v === L * W ? "That is the area. Just add the two sides." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the <O>perimeter</O>?
          </>
        ),
        hint: `Halfway is ${L + W}. Double it: ${L + W} + ${L + W}.`,
        showMe: `${L + W} + ${L + W} = ${P}.`,
        showMeHoldMs: playMs(f.frames, f.at.half, f.at.fast),
        explain: `${L} + ${W} + ${L} + ${W} = ${P}.`,
        answer: P,
        tone: "b",
        suffix: "units",
        diagnose: perimWhy(L, W),
      },
    ],
    wrapUp: (
      <>
        {L} + {W} = {L + W}, {L + W} + {L + W} = <O>{P}</O> units.
      </>
    ),
  };
}

// Round 1 (E1-06, C1-22): each story asks in plain words ("How much space does
// the rug cover?" / "How long is the tape?"); the unit words come only in the pick.
const STORIES = [
  { thing: "a garden", cover: "Grass covers the garden.", around: "A fence goes around it.", aWord: "grass", aVerb: "does", aCovers: "covers", pWord: "fence", unit: "meters" },
  { thing: "a floor", cover: "A rug covers the floor.", around: "Tape goes around the edge.", aWord: "rug", aVerb: "does", aCovers: "covers", pWord: "tape", unit: "meters" },
  { thing: "a poster", cover: "Paint covers the poster.", around: "A ribbon goes around the edge.", aWord: "paint", aVerb: "does", aCovers: "covers", pWord: "ribbon", unit: "feet" },
  { thing: "a card", cover: "Stickers cover the card.", around: "A string goes around the edge.", aWord: "stickers", aVerb: "do", aCovers: "cover", pWord: "string", unit: "centimeters" },
];

function areaOrPerimProblem(): Problem {
  // C1-36: area never equals the perimeter (then a wrong pick could be "right").
  let [L, W] = rectSize();
  // Rule page Q2: the area is easy to skip count (W rows of L, skipOk).
  while (L * W === 2 * (L + W) || !skipOk(W, L)) [L, W] = rectSize();
  const st = pick(STORIES);
  // M2: the picture's totals carry no unit; the show-it for a wrong unit pick uses the unit frames.
  const f = areaPerimFrames(L, W, { unit: st.unit, maxW: 200, bare: true });
  const fu = areaPerimFrames(L, W, { unit: st.unit, maxW: 200 });
  const area = L * W;
  const P = 2 * (L + W);
  const areaFirst = Math.random() < 0.5;
  const askPerimWord = Math.random() < 0.5;
  // C1-23 / M4: half the draws open with words only (the Test's story and unit questions have no picture).
  const words = Math.random() < 0.5;
  const areaQ = `How much space ${st.aVerb} the ${st.aWord} cover?`;
  const perimQ = `How long is the ${st.pWord}?`;
  const areaStep = {
    kind: "number" as const,
    prompt: (
      <>
        {st.cover} {areaQ}
      </>
    ),
    hint: `The ${st.aWord} ${st.aCovers} the inside: ${W} rows of ${L}. Skip count by ${L}s.`,
    showMe: `${W} rows of ${L}. Skip count by ${L}s: ${runList(L, W)}.`,
    showMeHoldMs: playMs(f.frames, f.at.ask, f.at.area),
    explain: `${W} × ${L} = ${area}.`,
    answer: area,
    tone: "c" as const,
    diagnose: (v: number) => (v === area ? null : v === P ? `${P} goes around. The ${st.aWord} ${st.aCovers} the inside.` : v === L + W ? "That adds two sides. Skip count the rows." : null),
  };
  const perimStep = {
    kind: "number" as const,
    prompt: (
      <>
        {st.around} {perimQ}
      </>
    ),
    hint: `The ${st.pWord} goes around: ${L} + ${W}, then double it.`,
    showMe: `${L} + ${W} = ${L + W}, ${L + W} + ${L + W} = ${P}.`,
    showMeHoldMs: playMs(f.frames, f.at.area, f.at.perim),
    explain: `${L} + ${W} + ${L} + ${W} = ${P}.`,
    answer: P,
    tone: "b" as const,
    diagnose: perimWhy(L, W),
  };
  const opts = askPerimWord ? [`${P} ${st.unit}`, `${P} square ${st.unit}`] : [`${area} ${st.unit}`, `${area} square ${st.unit}`];
  const thing = st.thing[0].toUpperCase() + st.thing.slice(1);
  return {
    title: "Area or perimeter?",
    bucket: "areaOrPerim",
    story: (
      <>
        {thing} is {L} {st.unit} long and {W} {st.unit} wide.
      </>
    ),
    visual: playOnMiss(
      geoSteps([
        { frames: f.frames, plan: { ask: f.at.ask, from: areaFirst ? f.at.ask : f.at.area, to: areaFirst ? f.at.area : f.at.perim }, label: `${st.thing}, ${L} ${st.unit} long and ${W} ${st.unit} wide`, wordFirst: words },
        { frames: f.frames, plan: { ask: f.at.ask, from: areaFirst ? f.at.area : f.at.ask, to: areaFirst ? f.at.perim : f.at.area }, label: st.thing, wordFirst: words },
        { frames: f.frames, plan: { ask: f.at.both, from: f.at.both, to: f.at.both }, label: st.thing, wordFirst: words },
      ]),
      // The two-button rule: a wrong unit pick keeps the question and plays the show-it, with its unit.
      2,
      fu.frames,
      askPerimWord ? fu.at.area : fu.at.ask,
      askPerimWord ? fu.at.perim : fu.at.area
    ),
    steps: [
      areaFirst ? areaStep : perimStep,
      areaFirst ? perimStep : areaStep,
      {
        ...choice(
          {
            prompt: `${askPerimWord ? perimQ : areaQ} Pick the right words.`,
            hint: askPerimWord ? "Going around is a length." : "Covering counts squares.",
            explain: askPerimWord ? `${P} ${st.unit}. Perimeter is a length.` : `${area} square ${st.unit}. Area counts squares.`,
          },
          askPerimWord ? opts[0] : opts[1],
          [askPerimWord ? opts[1] : opts[0]]
        ),
        choices: opts,
        correct: askPerimWord ? 0 : 1,
      },
    ],
    wrapUp: (
      <>
        <C>Area</C>: {area} square {st.unit}. <O>Perimeter</O>: {P} {st.unit}.
      </>
    ),
  };
}

function missingSideProblem(): Problem {
  const n = Math.random() < 0.6 ? 4 : 5;
  const missing = randInt(0, n - 1);
  const sides = polySides(n, missing);
  const P = sides.reduce((a, b) => a + b, 0);
  const known = sides.filter((_, i) => i !== missing);
  const kSum = known.reduce((a, b) => a + b, 0);
  const f = missingPerimFrames(sides, missing);
  return {
    title: "A missing side",
    bucket: "missingSide",
    story: (
      <>
        The <O>perimeter</O> is {P} centimeters. One side has no number.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.known }, label: `A shape with ${n} sides; one side is a question mark; perimeter ${P}` },
      { frames: f.frames, plan: { ask: f.at.known, from: f.at.known, to: f.at.done }, label: "The shape" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: <>How long are the sides you know, all together?</>,
        hint: `Add the sides you know: ${known.join(" + ")}. Add two at a time.`,
        showMe: `${known.join(" + ")} = ${kSum}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.known),
        explain: `${known.join(" + ")} = ${kSum}.`,
        answer: kSum,
        tone: "b",
        diagnose: (v) => (v === P ? `${P} is the whole way around. Add only the sides you know.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How long is the missing side?
          </>
        ),
        hint: `${P} − ${kSum}. Count up from ${kSum} to ${P}.`,
        showMe: `${P} − ${kSum} = ${sides[missing]}.`,
        showMeHoldMs: playMs(f.frames, f.at.known, f.at.done),
        explain: `${P} − ${kSum} = ${sides[missing]}.`,
        answer: sides[missing],
        tone: "b",
        suffix: "centimeters",
        diagnose: (v) => (v === sides[missing] ? null : v === P + kSum ? `Take away. Do not add: ${P} − ${kSum}.` : v === kSum ? `The sides you know make ${kSum}. Take ${kSum} away from ${P}.` : null),
      },
    ],
    wrapUp: (
      <>
        {P} − {kSum} = <O>{sides[missing]}</O> centimeters.
      </>
    ),
  };
}

function rectSideProblem(): Problem {
  const [L, W] = rectSize();
  const f = rectHalfFrames(L, W);
  const P = 2 * (L + W);
  const half = L + W;
  const words = Math.random() < 0.5;
  return {
    title: "A rectangle's missing side",
    bucket: "rectSide",
    story: words ? (
      <>
        A rectangle has a <O>perimeter</O> of {P} centimeters. Its top is {L} centimeters.
      </>
    ) : (
      <>
        The <O>perimeter</O> is {P}. The top is {L}.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.half }, label: `A rectangle: top ${L}, side unknown, perimeter ${P}`, wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.half, from: f.at.half, to: f.at.done }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: <>The top and one side are halfway around. How far is halfway around?</>,
        hint: `Find half of ${P}. What number plus itself makes ${P}?`,
        showMe: `${half} + ${half} = ${P}. Half of ${P} is ${half}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.half),
        explain: `${half} + ${half} = ${P}.`,
        answer: half,
        tone: "b",
        diagnose: (v) => (v === P - L ? `The top and the bottom are both ${L}. Find half of ${P} first.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How long is the side?
          </>
        ),
        hint: `${half} − ${L}. Halfway is ${half}. Take away the top, ${L}.`,
        showMe: `${half} − ${L} = ${W}.`,
        showMeHoldMs: playMs(f.frames, f.at.half, f.at.done),
        explain: `${half} − ${L} = ${W}. Check: ${L} + ${W} + ${L} + ${W} = ${P}.`,
        answer: W,
        tone: "b",
        suffix: "centimeters",
        diagnose: (v) => (v === P - 2 * L ? `That is both sides. One side is half of ${P - 2 * L}.` : v === half + L ? `Take away the top: ${half} − ${L}.` : null),
      },
    ],
    wrapUp: (
      <>
        {L} + <O>{W}</O> = {half}, {half} + {half} = {P}. The side is <O>{W}</O> centimeters.
      </>
    ),
  };
}

function sameFenceProblem(): Problem {
  const find: "area" | "perim" = Math.random() < 0.5 ? "area" : "perim";
  const rects = fencePair(find);
  const f = compareRectFrames({ rects, find });
  const val = (r: [number, number]) => (find === "area" ? r[0] * r[1] : 2 * (r[0] + r[1]));
  const [vA, vB] = rects.map(val);
  const more = vA > vB ? "A" : "B";
  const step = (i: number) => {
    const [L, W] = rects[i];
    const name = i === 0 ? "A" : "B";
    return find === "area"
      ? {
          kind: "number" as const,
          prompt: (
            <>
              What is the <C>area</C> of {name}?
            </>
          ),
          hint: `${name} is ${rowsOf(W, L)}. Skip count by ${L}s.`,
          showMe: `${rowsOf(W, L)}. Skip count by ${L}s: ${runList(L, W)}.`,
          showMeHoldMs: playMs(f.frames, i === 0 ? f.at.ask : f.at.r0, i === 0 ? f.at.r0 : f.at.r1),
          explain: `${W} × ${L} = ${L * W} square units.`,
          answer: L * W,
          tone: "c" as const,
          suffix: "square units",
          diagnose: (v: number) => (v === L * W ? null : v === 2 * (L + W) ? "That is the perimeter. Count the squares inside." : v === L + W ? "That adds two sides. Skip count the rows." : null),
        }
      : {
          kind: "number" as const,
          prompt: (
            <>
              What is the <O>perimeter</O> of {name}?
            </>
          ),
          hint: `${L} + ${W}, then double it.`,
          showMe: `${L} + ${W} = ${L + W}, ${L + W} + ${L + W} = ${2 * (L + W)}.`,
          showMeHoldMs: playMs(f.frames, i === 0 ? f.at.ask : f.at.r0, i === 0 ? f.at.r0 : f.at.r1),
          explain: `${L} + ${W} + ${L} + ${W} = ${2 * (L + W)} units.`,
          answer: 2 * (L + W),
          tone: "b" as const,
          suffix: "units",
          diagnose: perimWhy(L, W),
        };
  };
  return {
    title: "Same fence, different space",
    bucket: "sameFence",
    story: find === "area" ? <>A and B have the same perimeter.</> : <>A and B have the same area.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.r0 }, label: "Rectangle A and rectangle B" },
      { frames: f.frames, plan: { ask: f.at.r0, from: f.at.r0, to: f.at.r1 }, label: "Rectangle A and rectangle B" },
      { frames: f.frames, plan: { ask: f.at.r1, from: f.at.r1, to: f.at.end }, label: "Rectangle A and rectangle B" },
    ]),
    steps: [
      step(0),
      step(1),
      {
        ...choice(
          {
            prompt: find === "area" ? "Which has more area, or are they the same?" : "Which has the longer perimeter, or are they the same?",
            hint: `Look at ${vA} and ${vB}.`,
            explain: `${more}: ${Math.max(vA, vB)} is more than ${Math.min(vA, vB)}.`,
          },
          more,
          [more === "A" ? "B" : "A", "The same"]
        ),
        choices: ["A", "B", "The same"],
        correct: more === "A" ? 0 : 1,
      },
    ],
    wrapUp:
      find === "area" ? (
        <>
          The same perimeter, but not the same <C>area</C>: {vA} and {vB}.
        </>
      ) : (
        <>
          The same area, but not the same <O>perimeter</O>: {vA} and {vB}.
        </>
      ),
  };
}

export function perimeterProblemOf(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...PERIM_BUCKETS]);
  if (bucket === "areaOrPerim") return areaOrPerimProblem();
  if (bucket === "missingSide") return missingSideProblem();
  if (bucket === "rectSide") return rectSideProblem();
  if (bucket === "sameFence") return sameFenceProblem();
  return walkProblem();
}

function Preview() {
  const f = useMemo(() => walkFrames(5, 3), []);
  return still(f.frames, f.at.s4, "A rectangle with all 4 sides lit");
}

export const perimeter: Unit = {
  id: "perimeter",
  title: "Perimeter: the Distance Around",
  goal: "Add the sides to find the perimeter. Find a missing side. Know when to find area and when to find perimeter.",
  standard: "3.MD.8",
  keyIdea: (
    <>
      <p>
        <O>Perimeter</O> is the distance around. Add all the sides. It is a length: centimeters, meters, feet.
      </p>
      <p>
        A rectangle: add the top and one side, then double it. <C>Area</C> covers the inside, in <A>square</A> units.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: "Walk around", make: () => walkProblem(), buckets: ["walk"] },
    { label: "Area or perimeter?", make: () => areaOrPerimProblem(), buckets: ["areaOrPerim"] },
    { label: "A missing side", make: () => missingSideProblem(), buckets: ["missingSide"] },
    { label: "A rectangle's missing side", make: () => rectSideProblem(), buckets: ["rectSide"] },
    { label: "Same fence, different space", make: () => sameFenceProblem(), buckets: ["sameFence"] },
  ],
  requiredBuckets: [...PERIM_BUCKETS],
  test: perimeterTest,
};
