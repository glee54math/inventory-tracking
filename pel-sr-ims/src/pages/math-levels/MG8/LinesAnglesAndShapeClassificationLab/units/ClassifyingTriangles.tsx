import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import { choice, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import { picSteps, toolPic, type PicStep } from "../diagrams/tool";
import { aAn, whyBy, ynStep } from "./testKit";
import { C, LScene, INK, ORANGE, SHAPE } from "../diagrams/kit";
import { fitGrid } from "../diagrams/scenes1";
import { ANGLE_NAME, SIDE_NAME, TH, TW, bigFrames, bigVertex, byAnglesWatch, bySidesWatch, equalSides, fixedTri, rowCellSpots, rowFrames, triFrames } from "../diagrams/scenes3";
import { lensWords, makeTriangle, oneBiggest, unitWordOf, type TriSpec } from "../lib/unit3Gen";
import { fitTaps } from "../diagrams/tool";
import type { AngleType, SideClass } from "../lib/geometry";
import { classifyingTrianglesTest } from "./ClassifyingTrianglesTest";

// ============================================================================
// Unit 3 · Classifying Triangles (4.G.2, CA: special triangles). Rebuilt
// 2026-12-17. Decision 5A: isosceles = at least 2 sides the same (an
// equilateral triangle is isosceles too). Watch pair: Name it by its sides ·
// Name it by its angles; tab: Two names at once.
// ============================================================================

const LOOK = {
  sides: { target: "u3-sides", label: "Watch: Name it by its sides", say: "Look here. Count the sides that are the same length." },
  both: { target: "u3-isotoo", label: "Watch: Name it by its sides, isosceles too", say: "Look here. At least 2 sides the same is isosceles." },
  angles: { target: "u3-angles", label: "Watch: Name it by its angles", say: "Look here. Check each corner with the corner checker." },
  // Round 3 (C3-01): Look-here steps that never say that Check question's answer.
  iso: { target: "u3-iso", label: "Watch: Name it by its sides, isosceles", say: "Look here. Read each length. Count the sides that match." },
  big: { target: "u3-big", label: "Watch: Two names at once, the biggest angle", say: "Look here. The biggest angle is across from the longest side." },
  obtuse: { target: "u3-obtuse", label: "Watch: Name it by its angles, obtuse", say: "Look here. One angle is bigger than a right angle." },
  two: { target: "u3-two", label: "Watch: Two names at once", say: "Look here. A triangle gets a name by sides and a name by angles." },
};

// Round 1 (C1-09): every side labeled (a whole-number right triangle, not a right isosceles one).
const TWO_NAMES = fixedTri([5, 12, 13], 0);

function Watch() {
  const ex = useMemo(() => ({ s: bySidesWatch(), a: byAnglesWatch(), t: triFrames(TWO_NAMES) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Name it by its sides and Name it by its angles"
      examples={[
        { id: "sides", label: "Name it by its sides", frames: ex.s.frames, spot: LOOK.sides.target, lookFrom: ex.s.at.eq, moreSpots: [{ spot: LOOK.both.target, lookFrom: ex.s.at.both }, { spot: LOOK.iso.target, lookFrom: ex.s.at.iso }] },
        { id: "angles", label: "Name it by its angles", frames: ex.a.frames, spot: LOOK.angles.target, lookFrom: ex.a.at.check, moreSpots: [{ spot: LOOK.obtuse.target, lookFrom: ex.a.at.obtuse }] },
        { id: "two", label: "Two names at once", frames: ex.t.frames, spot: LOOK.two.target, lookFrom: ex.t.at.ticks, moreSpots: [{ spot: LOOK.big.target, lookFrom: ex.t.at.big }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions, 4 of 10 answers typed. Round 1: Q2 asks where the
// right angle is (C1-02) with the checker as a tool (C1-01); Q4 asks "Do you
// agree with Mia?" (E1-01).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const SIDE_OPTS = [
  { id: "equilateral", label: "equilateral" },
  { id: "isosceles", label: "isosceles" },
  { id: "scalene", label: "scalene" },
];
const ANGLE_OPTS = [
  { id: "acute", label: "acute triangle" },
  { id: "right", label: "right triangle" },
  { id: "obtuse", label: "obtuse triangle" },
];

function TrianglesCheck({ onComplete }: { onComplete?: () => void }) {
  // Round 3 (C3-01): not the Watch's triangles (6-6-6, 7-5-7, 6-8-10).
  const t1 = useMemo(() => triFrames(fixedTri([9, 9, 9], 15)), []);
  const t2t = useMemo(() => fixedTri([8, 17, 15], 90), []);
  const t2 = useMemo(() => triFrames(t2t), [t2t]);
  const t2b = useMemo(() => bigFrames(t2t), [t2t]);
  const t3 = useMemo(() => triFrames(fixedTri([6, 10, 6], 0)), []);
  const t4 = useMemo(() => triFrames(fixedTri([8, 9, 8], 0)), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How many sides are the same length?"
            answer={3}
            tone="b"
            picture={geoPic(t1.frames, { ask: t1.at.ask, hint: t1.at.ticks, from: t1.at.ask, to: t1.at.ticks }, "A triangle with its side lengths")}
            nudge="Read all 3 side lengths."
            why={{ 2: "Read the third side too.", 0: "Read the lengths. Are any the same?" }}
            showText="All 3 sides are 9 cm."
            praise="Yes! All 3 sides are the same."
            look={LOOK.iso}
            then={[
              {
                prompt: "Is it isosceles too?",
                answer: "yes",
                options: yesNo,
                picture: geoPic(t1.frames, { ask: t1.at.ticks, from: t1.at.ticks, to: t1.at.sides }, "A triangle with its side lengths"),
                nudge: "Isosceles means at least 2 sides the same.",
                why: { no: "Isosceles means at least 2 the same. It has 3 the same." },
                showText: "At least 2 sides are the same. So it is isosceles too.",
                praise: (
                  <>
                    Yes! It is <C>equilateral</C> and <C>isosceles</C>.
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
            n={2}
            prompt="At which vertex is the biggest angle?"
            picture={toolPic(t2.frames, t2.at.ask, t2.spots, "A triangle with its side lengths")}
            showPicture={<GeoShow frames={t2b.frames} from={t2b.at.ask} to={t2b.at.big} />}
            options={[
              { id: "A", label: "A" },
              { id: "B", label: "B" },
              { id: "C", label: "C" },
            ]}
            answer="A"
            why={{ B: "The angle at B is smaller. Find the longest side. Look across from it.", C: "The angle at C is smaller. Find the longest side. Look across from it." }}
            showText="The longest side is 17 cm. The biggest angle is across from it, at A."
            praise="Yes! The biggest angle is at A."
            look={LOOK.big}
            then={[
              {
                // Round 3 (C3-03): the right-angle question comes after "which vertex", so no replay ✓ answers a later step.
                prompt: "Is it a right triangle?",
                answer: "yes",
                options: yesNo,
                picture: (m: CheckMode) => (m === "ask" || m === "wrong" ? toolPic(t2.frames, t2.at.ask, t2.spots, "A triangle with its side lengths") : geoPic(t2.frames, { ask: t2.at.ask, from: t2.at.check, to: t2.at.fit }, "A triangle with the corner checker")(m)),
                nudge: "Lay the corner checker in each corner. Does it fit one?",
                why: { no: "Lay the corner checker at A. It fits." },
                showText: "The corner checker fits at A. It is a right triangle.",
                praise: "Yes! It is a right triangle.",
                look: LOOK.angles,
              },
              {
                prompt: "What is the most right angles one triangle can have?",
                answer: 1,
                tone: "c",
                picture: geoPic(t2.frames, { ask: t2.at.angles, from: t2.at.check, to: t2.at.angles }, "A right triangle"),
                nudge: "With 2 square corners, the other 2 sides would never meet.",
                why: { 2: "2 square corners make 2 sides parallel. They never meet, so no triangle.", 3: "3 square corners cannot close a 3-sided shape." },
                showText: "A triangle can have only 1 right angle.",
                praise: "Yes! Only 1.",
                look: LOOK.angles,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="How many sides are the same length?"
            answer={2}
            tone="b"
            picture={geoPic(t3.frames, { ask: t3.at.ask, hint: t3.at.ticks, from: t3.at.ask, to: t3.at.ticks }, "A triangle with its side lengths")}
            nudge="Read all 3 side lengths. Which are the same?"
            why={{ 3: "One side is 10 cm. It is not the same.", 0: "Two sides are 6 cm." }}
            showText="Two sides are 6 cm."
            praise="Yes! 2 sides are the same."
            look={LOOK.sides}
            then={[
              {
                prompt: "Name it by its sides.",
                answer: "isosceles",
                options: SIDE_OPTS,
                picture: geoPic(t3.frames, { ask: t3.at.ticks, from: t3.at.ticks, to: t3.at.sides }, "A triangle with its side lengths"),
                nudge: "2 sides the same.",
                why: { equilateral: "Equilateral needs all 3 the same.", scalene: "Scalene has no sides the same." },
                showText: "2 sides the same: isosceles.",
                praise: (
                  <>
                    Yes! It is <C>isosceles</C>.
                  </>
                ),
                look: LOOK.sides,
              },
              {
                prompt: "Name it by its angles.",
                answer: "obtuse",
                options: ANGLE_OPTS,
                picture: geoPic(t3.frames, { ask: t3.at.sides, hint: t3.at.check, from: t3.at.check, to: t3.at.angles }, "A triangle with its side lengths"),
                nudge: "Look at the angle at A, across from the long side.",
                why: { acute: "One angle is bigger than a right angle.", right: "The checker does not fit any corner." },
                showText: "The angle at A is bigger than a right angle. An obtuse triangle.",
                praise: (
                  <>
                    Yes! An <C>obtuse</C> <C>isosceles</C> triangle.
                  </>
                ),
                look: LOOK.angles,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Mia says this triangle is equilateral. Do you agree with Mia?"
            picture={still(t4.frames, t4.at.ask, "A triangle with its side lengths")}
            showPicture={<GeoShow frames={t4.frames} from={t4.at.ask} to={t4.at.read} />}
            options={yesNo}
            answer="no"
            why={{ yes: "It looks almost equilateral. Read all 3 lengths." }}
            showText="The sides are 8 cm, 9 cm and 8 cm. Not all the same."
            praise="Yes, you are correct! It is not equilateral."
            look={LOOK.sides}
            then={[
              {
                prompt: "How many sides are 8 cm?",
                answer: 2,
                tone: "b",
                picture: geoPic(t4.frames, { ask: t4.at.ask, hint: t4.at.ticks, from: t4.at.ask, to: t4.at.ticks }, "A triangle with its side lengths"),
                nudge: "Read each side length.",
                why: { 3: "One side is 9 cm.", 1: "Two sides say 8 cm." },
                showText: "2 sides are 8 cm. It is isosceles.",
                praise: (
                  <>
                    Yes! 2 sides. It is <C>isosceles</C>.
                  </>
                ),
                look: LOOK.sides,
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
// EXPLORE + Now you try (decision 11A): pick the sides and the angles to make
// a triangle with two given names. Some pairs cannot be made.
// ============================================================================

type Combo = `${SideClass}-${AngleType}`;
const BUILDS: Partial<Record<Combo, [number, number, number]>> = {
  "equilateral-acute": [6, 6, 6],
  "isosceles-acute": [6, 5, 6],
  "isosceles-right": [5, 7.07, 5],
  "isosceles-obtuse": [4, 7, 4],
  "scalene-acute": [5, 6, 7],
  "scalene-right": [6, 8, 10],
  "scalene-obtuse": [4, 6, 9],
};
const GOALS: [SideClass, AngleType][] = [
  ["isosceles", "right"],
  ["scalene", "obtuse"],
];

function buildFrames() {
  const sc = new LScene(TW, TH);
  const at: Partial<Record<Combo, number>> = {};
  (Object.keys(BUILDS) as Combo[]).forEach((k) => {
    const t = fixedTri(BUILDS[k] as [number, number, number], 0);
    const pts = fitGrid(t.pts, TW / 2, TH / 2, TW - 120, TH - 80);
    sc.shape("s", { pts, fill: SHAPE, stroke: INK });
    sc.ticks("tk", { pts, at: equalSides(t), lit: equalSides(t).length, color: ORANGE });
    sc.corners("cm", { pts, at: t.rightAt === null ? [] : [t.rightAt], lit: t.rightAt === null ? 0 : 1 });
    at[k] = sc.snap("");
  });
  return { frames: sc.frames, at };
}

function NowTry() {
  const b = useMemo(() => buildFrames(), []);
  const [side, setSide] = useState<SideClass>("scalene");
  const [angle, setAngle] = useState<AngleType>("acute");
  const [goal, setGoal] = useState(0);
  const [msg, setMsg] = useState<ReactNode>(null);
  const k = `${side}-${angle}` as Combo;
  const ok = !!BUILDS[k];
  const shown = b.at[ok ? k : "scalene-acute"] as number;
  const g = GOALS[Math.min(goal, GOALS.length - 1)];
  const check = () => {
    if (!ok) return setMsg("No triangle can be both. Pick again.");
    if (side === g[0] && angle === g[1]) {
      setMsg(
        <>
          Yes! {cap(aAn(ANGLE_NAME[angle]))} {ANGLE_NAME[angle]} {SIDE_NAME[side]} triangle.
        </>
      );
      setGoal(goal + 1);
    } else setMsg(`That is ${aAn(ANGLE_NAME[angle])} ${ANGLE_NAME[angle]} ${SIDE_NAME[side]} triangle. Look at the goal again.`);
  };
  return (
    <div {...lookHereSpot("u3-try")} className="lasc-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        {goal < GOALS.length ? `Now you try. Make ${aAn(ANGLE_NAME[g[1]])} ${ANGLE_NAME[g[1]]} ${SIDE_NAME[g[0]]} triangle.` : "You made both triangles! Try other pairs too."}
      </ReadAloud>
      <div className="lasc-trypic" style={{ opacity: ok ? 1 : 0.3 }}>
        {still(b.frames, shown, ok ? `${cap(aAn(ANGLE_NAME[angle]))} ${ANGLE_NAME[angle]} ${SIDE_NAME[side]} triangle` : "No triangle")}
      </div>
      <div className="control-row" data-readaloud-part role="group" aria-label="Sides">
        {(["equilateral", "isosceles", "scalene"] as SideClass[]).map((s) => (
          <button key={s} type="button" className={`btn ghost${side === s ? " lasc-on" : ""}`} aria-pressed={side === s} onClick={() => (setSide(s), setMsg(null))}>
            {SIDE_NAME[s]}
          </button>
        ))}
      </div>
      <div className="control-row" data-readaloud-part role="group" aria-label="Angles">
        {(["acute", "right", "obtuse"] as AngleType[]).map((a) => (
          <button key={a} type="button" className={`btn ghost${angle === a ? " lasc-on" : ""}`} aria-pressed={angle === a} onClick={() => (setAngle(a), setMsg(null))}>
            {ANGLE_NAME[a]}
          </button>
        ))}
        <button type="button" className="btn primary" onClick={check}>
          Check my triangle
        </button>
      </div>
      {msg && (
        <ReadAloud as="p" className="feedback" role="status" style={{ margin: 0 }}>
          {msg}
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
      {(introActive || showCheck) && <TrianglesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U3_BUCKETS = ["sides", "nearMiss", "angles", "both"] as const;

const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
/** "8 cm, 9 cm and 8 cm" (round 1, E1-17); round 3 (E3-41): "8 inches", "8 meters" in full. */
const lensText = lensWords;

const unit = () => pick(["cm", "cm", "in", "m"]);
/** The unit as a word for sentences and answer boxes (round 3, E3-41: "inches", "meters"; "cm" stays). */
const unitOf = unitWordOf;
const sameCount = (t: TriSpec) => equalSides(t).length;
const NAMES = ["A", "B", "C"];
type TriF = ReturnType<typeof triFrames>;

const countStep = (t: TriSpec, f: TriF) => {
  const k = sameCount(t);
  return {
    kind: "number" as const,
    prompt: "How many sides are the same length?",
    hint: "Read all 3 side lengths. Which match?",
    showMe: k === 0 ? "No two lengths match. 0." : `${k} sides are the same length.`,
    showMeHoldMs: playMs(f.frames, f.at.ask, f.at.ticks),
    explain: `${k}.`,
    answer: k,
    tone: "b" as const,
    diagnose: (x: number) => (x === 1 ? "A side can only match another side. Try 0, 2 or 3." : x === 3 && k < 3 ? "Read each length. Not all 3 match." : x === 0 && k > 0 ? "Read the lengths again. Some match." : x === k ? null : x === 2 && k === 3 ? "Read all 3 lengths. Is the third one the same too?" : "Read all 3 side lengths. Count the sides that match."),
  };
};

/**
 * Round 2 (C2-05 a): a typed length after the count. 2 or 3 sides match: "How
 * long is each of the matching sides?" None match: "How long is the longest
 * side?" (it sets up "the biggest angle is across from the longest side").
 */
const lenStep = (t: TriSpec) => {
  const u = unitOf(t);
  const eq = equalSides(t);
  const match = eq.length > 0;
  const n = match ? t.sides[eq[0]] : Math.max(...t.sides);
  const others = t.sides.filter((x) => x !== n);
  return {
    kind: "number" as const,
    prompt: match ? "How long is each of the matching sides?" : "How long is the longest side?",
    hint: match ? "Find the sides with the same mark. Read their length." : "Read all 3 lengths. Which is the biggest?",
    showMe: match ? `The matching sides are ${n} ${u} each.` : `The longest side is ${n} ${u}.`,
    explain: `${n} ${u}.`,
    answer: n,
    suffix: u,
    tone: "b" as const,
    diagnose: (x: number) => (others.includes(x) ? (match ? "That side does not match another side. Look for the same mark." : "That side is not the longest. Read all 3 lengths.") : x === n ? null : "Read the number written on the side."),
  };
};

const sidesPick = (t: TriSpec, f: TriF) =>
  whyBy(
    choice(
      {
        prompt: "Name it by its sides.",
        hint: "All 3 the same: equilateral. 2 the same: isosceles. None: scalene.",
        showMe: t.sideClass === "equilateral" ? "All 3 sides the same: equilateral." : t.sideClass === "isosceles" ? "2 sides the same: isosceles." : "No sides the same: scalene.",
        showMeHoldMs: playMs(f.frames, f.at.ticks, f.at.sides),
        explain: `${cap(SIDE_NAME[t.sideClass])}.`,
      },
      SIDE_NAME[t.sideClass],
      ["equilateral", "isosceles", "scalene"].filter((x) => x !== t.sideClass)
    ),
    (x) =>
      t.sideClass === "equilateral" && x === "isosceles"
        ? "It is isosceles too. But all 3 sides match. Pick the name that tells more."
        : x === "equilateral"
          ? "Equilateral needs all 3 sides the same."
          : x === "isosceles"
            ? "Isosceles needs at least 2 sides the same."
            : "Scalene has no sides the same."
  );
const anglesPick = (t: TriSpec, f: TriF) =>
  whyBy(
    choice(
      {
        prompt: "Name it by its angles.",
        hint: "Find the biggest angle. Is it smaller than, the same as or bigger than a right angle?",
        showMe: t.angleClass === "right" ? "The corner checker fits one corner: a right triangle." : t.angleClass === "obtuse" ? "One angle is bigger than a right angle: obtuse." : "All 3 angles are smaller than a right angle: acute.",
        showMeHoldMs: playMs(f.frames, f.at.check, f.at.angles),
        explain: `${cap(ANGLE_NAME[t.angleClass])} triangle.`,
      },
      `${ANGLE_NAME[t.angleClass]} triangle`,
      (["acute", "right", "obtuse"] as AngleType[]).filter((x) => x !== t.angleClass).map((x) => `${ANGLE_NAME[x]} triangle`)
    ),
    (x) => (x.startsWith("right") ? "The corner checker does not fit any corner." : x.startsWith("acute") ? "Look at the biggest angle. It is not smaller than a right angle." : "No angle is bigger than a right angle.")
  );

const pic =
  (f: TriF) =>
  (ask: number, hint: number, from: number, to: number, extra: { spots?: boolean; playOnWrong?: boolean } = {}): PicStep => ({
    frames: f.frames,
    plan: { ask, hint, from, to },
    label: "A triangle",
    spots: extra.spots ? f.spots : undefined,
    // Round 2 (C2-02 / C2-03): the checker stays in the student's hands after a miss.
    toolOnHint: extra.spots,
    playOnWrong: extra.playOnWrong,
  });

/**
 * By sides: count the matching sides; how long they are (round 2, C2-05 a);
 * is it isosceles? (Yes 60%: equilateral and isosceles; No: scalene, round 1,
 * C1-05); then its name by sides. Round 2 (C2-01): the Yes / No replay ends
 * on the ticks, never on the name.
 */
function sidesProblem(): Problem {
  const r = Math.random();
  const side: SideClass = r < 0.3 ? "equilateral" : r < 0.6 ? "isosceles" : "scalene";
  const t = fitTaps(() => makeTriangle({ side }, unit()), (t) => triFrames(t).spots);
  const f = triFrames(t);
  const p = pic(f);
  const iso = side !== "scalene";
  return {
    title: "Name it by its sides",
    bucket: "sides",
    story: <>Read the side lengths.</>,
    visual: picSteps([p(f.at.ask, f.at.ticks, f.at.ask, f.at.ticks), p(f.at.ticks, f.at.ticks, f.at.ticks, f.at.ticks), p(f.at.ticks, f.at.ticks, f.at.ask, f.at.ticks, { playOnWrong: true }), p(f.at.ticks, f.at.ticks, f.at.ticks, f.at.sides)]),
    steps: [
      countStep(t, f),
      lenStep(t),
      ynStep(
        iso,
        {
          prompt: "Is it isosceles?",
          hint: "Isosceles means at least 2 sides the same.",
          showMe: iso ? `${sameCount(t)} sides the same is at least 2.` : "No sides the same. Not isosceles.",
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.ticks),
          explain: iso ? "Yes! At least 2 sides are the same." : "Yes, you are correct! No sides are the same.",
        },
        iso ? `Watch. ${sameCount(t)} sides are the same. That is at least 2.` : "Watch. No two sides are the same."
      ),
      sidesPick(t, f),
    ],
    wrapUp:
      side === "equilateral" ? (
        <>
          All 3 sides the same: <C>equilateral</C>, and <C>isosceles</C> too.
        </>
      ) : (
        <>
          {sameCount(t) === 0 ? "No sides the same" : `${sameCount(t)} sides the same`}: <C>{SIDE_NAME[t.sideClass]}</C>.
        </>
      ),
  };
}

/** Looks equilateral: is it? (Yes about 42%, round 1, C1-12.) Then how long each side is (Yes) or how many sides match (No). */
function nearMissProblem(): Problem {
  const yes = Math.random() < 0.42;
  const t = yes ? fitTaps(() => makeTriangle({ side: "equilateral" }, unit()), (t) => triFrames(t).spots) : fitTaps(() => makeTriangle({ nearMiss: true }, unit()), (t) => triFrames(t).spots);
  const f = triFrames(t);
  const p = pic(f);
  const u = unitOf(t);
  const each = t.sides[0];
  return {
    title: "Equilateral?",
    bucket: "nearMiss",
    story: <>This triangle looks like all its sides are the same.</>,
    // Round 2 (C2-01): the replay ends on "read the 3 lengths" (no count, no ticks).
    visual: picSteps([p(f.at.ask, f.at.read, f.at.ask, f.at.read, { playOnWrong: true }), p(f.at.ask, f.at.ticks, f.at.ask, f.at.ticks)]),
    steps: [
      ynStep(
        yes,
        {
          prompt: "Is it equilateral?",
          hint: "Do not go by how it looks. Read all 3 lengths.",
          showMe: yes ? "All 3 lengths are the same." : `The sides are ${lensText(t)}. Not all the same.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.read),
          explain: yes ? "Yes! It is equilateral." : "Yes, you are correct! It is not equilateral.",
        },
        yes ? "Watch. Read the lengths. All 3 are the same." : `Watch. The sides are ${lensText(t)}. They are not all the same.`
      ),
      // Round 1 (C1-02): after a Yes the count would always be 3, so it asks the length instead.
      yes
        ? {
            kind: "number" as const,
            prompt: "How long is each side? Type the number.",
            hint: "Read the length on any side.",
            showMe: `Each side is ${each} ${u}.`,
            showMeHoldMs: playMs(f.frames, f.at.ask, f.at.ticks),
            explain: `${each} ${u}.`,
            answer: each,
            suffix: u,
            tone: "b" as const,
            diagnose: (x: number) => (x === each ? null : "Read the number written on any side."),
          }
        : countStep(t, f),
    ],
    wrapUp: yes ? (
      <>
        All 3 the same: <C>equilateral</C>.
      </>
    ) : (
      <>
        The lengths are not all the same. It is <C>{SIDE_NAME[t.sideClass]}</C>.
      </>
    ),
  };
}

/**
 * Round 2 (C2-05 b): 4 small triangles; each is the asked kind 2 times in 5,
 * so the count spreads (0: 13%, 1: 35%, 2: 35%, 3: 15%, 4: 3%). The asked
 * kind rotates: right, obtuse, acute.
 */
function makeRow(kind: AngleType): TriSpec[] {
  const others = (["acute", "right", "obtuse"] as AngleType[]).filter((x) => x !== kind);
  // Round 3 (C3-04): each small triangle's tap circles are 44 px apart.
  return [0, 1, 2, 3].map(() => fitTaps(() => makeTriangle({ angle: Math.random() < 0.4 ? kind : pick(others), labeled: false }, "cm"), rowCellSpots));
}
/** A typed miss on the row count (round 2, E2-38: never the engine's "Look at the diagram"). */
const ROW_WHY: Record<AngleType, string> = {
  right: "Check each triangle again. Does the checker fit one of its corners?",
  obtuse: "Check each triangle again. Is one angle bigger than a right angle?",
  acute: "Check each triangle again. Are all 3 angles smaller than a right angle?",
};
const ROW_HINT: Record<AngleType, string> = {
  right: "Lay the corner checker in each corner. Count the triangles with a right angle.",
  obtuse: "Lay the corner checker in each corner. Count the triangles with an angle bigger than a right angle.",
  acute: "Lay the corner checker in each corner. Count the triangles with all 3 angles smaller than a right angle.",
};

/**
 * Round 3 (C3-09): on the row step the picture box gets "lasc-row", so in one
 * column (portrait) it stays in view above the question (lab CSS).
 */
const rowSticky =
  (inner: (done: number, help?: VisualHelp) => ReactNode, rowStep: number) =>
  (done: number, help?: VisualHelp): ReactNode => {
    const v = inner(done, help);
    return Math.min(help?.step ?? done, rowStep) === rowStep && done <= rowStep ? <div className="lasc-row">{v}</div> : v;
  };

/**
 * By angles. Round 3 (C3-03): at which vertex is the biggest angle (one clear
 * biggest angle; its Show me has no checker, so no ✓ answers a later step),
 * then its name by angles (acute, right, obtuse about a third each; the
 * right-triangle Yes / No is gone from this kind, so no step is settled by an
 * earlier one), then how many of 4 triangles are one kind (round 2, C2-05 b).
 * The checker is a tool on every ask picture and stays after a miss (C1-01,
 * C2-02). Labels show half the time; a right isosceles triangle only without
 * labels (C1-09).
 */
function anglesProblem(): Problem {
  const angle: AngleType = pick(["acute", "right", "obtuse"] as AngleType[]);
  const labels = Math.random() < 0.5;
  let t = fitTaps(() => makeTriangle({ angle, labeled: labels }, unit()), (t) => triFrames(t).spots);
  for (let k = 0; k < 200 && !oneBiggest(t); k++) t = fitTaps(() => makeTriangle({ angle, labeled: labels }, unit()), (t) => triFrames(t).spots);
  const f = triFrames(t, { labels });
  const bf = bigFrames(t, { labels });
  const p = pic(f);
  const v = bigVertex(t);
  const kind = pick(["right", "obtuse", "acute"] as AngleType[]);
  const row = makeRow(kind);
  const rf = rowFrames(row, kind);
  const n = row.filter((x) => x.angleClass === kind).length;
  const kindName = `${ANGLE_NAME[kind]} ${n === 1 ? "triangle" : "triangles"}`;
  return {
    title: "Name it by its angles",
    bucket: "angles",
    story: <>Look at the angles of the triangle.</>,
    visual: rowSticky(
      picSteps([
        { frames: bf.frames, plan: { ask: bf.at.ask, hint: bf.at.ask, from: bf.at.ask, to: bf.at.big }, label: "A triangle", spots: bf.spots, toolOnHint: true },
        p(f.at.ask, f.at.ask, f.at.check, f.at.angles, { spots: true }),
        { frames: rf.frames, plan: { ask: rf.at.ask, hint: rf.at.ask, from: rf.at.ask, to: rf.at.count }, label: "4 triangles", spots: rf.spots, toolOnHint: true },
      ]),
      2
    ),
    steps: [
      whyBy(
        choice(
          {
            prompt: "At which vertex is the biggest angle?",
            hint: "Find the longest side. The biggest angle is across from it.",
            showMe: `The biggest angle is at ${NAMES[v]}.`,
            showMeHoldMs: playMs(bf.frames, bf.at.ask, bf.at.big),
            explain: `${NAMES[v]}.`,
          },
          NAMES[v],
          NAMES.filter((x) => x !== NAMES[v])
        ),
        (x) => `The angle at ${x} is not the biggest. Look across from the longest side.`
      ),
      anglesPick(t, f),
      {
        kind: "number" as const,
        prompt: (
          <>
            How many of these triangles are <C>{ANGLE_NAME[kind]} triangles</C>?
          </>
        ),
        hint: ROW_HINT[kind],
        showMe: n === 0 ? `No triangle is ${aAn(ANGLE_NAME[kind])} ${ANGLE_NAME[kind]} triangle. 0.` : n === 1 ? `1 triangle is ${aAn(ANGLE_NAME[kind])} ${ANGLE_NAME[kind]} triangle.` : `${n} triangles are ${ANGLE_NAME[kind]} triangles.`,
        showMeHoldMs: playMs(rf.frames, rf.at.ask, rf.at.count),
        explain: `${n}.`,
        answer: n,
        tone: "c" as const,
        diagnose: (x: number) => (x > 4 ? "There are only 4 triangles." : x === n ? null : ROW_WHY[kind]),
      },
    ],
    // Round 3 (E3-39): each sentence names its subject; "a right triangle", never "is right".
    wrapUp: (
      <>
        The big triangle is {aAn(ANGLE_NAME[t.angleClass])} <C>{ANGLE_NAME[t.angleClass]} triangle</C>.{" "}
        {n === 0 ? `None of the 4 small triangles is ${aAn(ANGLE_NAME[kind])} ${ANGLE_NAME[kind]} triangle.` : n === 1 ? `1 of the 4 small triangles is ${aAn(ANGLE_NAME[kind])} ${ANGLE_NAME[kind]} triangle.` : `${n} of the 4 small triangles are ${kindName}.`}
      </>
    ),
  };
}

/**
 * Two names (round 2, C2-07): the side class first (equilateral 25%,
 * isosceles 35%, scalene 40%), then an angle class that fits, so each angle
 * name is 26-40%. No right isosceles (its long side is not a whole number).
 */
function bothPair(): [SideClass, AngleType] {
  const r = Math.random();
  if (r < 0.25) return ["equilateral", "acute"];
  if (r < 0.6) return ["isosceles", Math.random() < 0.3 ? "acute" : "obtuse"];
  const q = Math.random();
  return ["scalene", q < 0.1 ? "acute" : q < 0.75 ? "right" : "obtuse"];
}

/** Two names: count the matching sides, how long they are, name it by sides, then by angles. */
function bothProblem(): Problem {
  const [side, angle] = bothPair();
  const t = fitTaps(() => makeTriangle({ side, angle }, unit()), (t) => triFrames(t).spots);
  const f = triFrames(t);
  const p = pic(f);
  return {
    title: "Two names",
    bucket: "both",
    story: <>Read the side lengths and look at the angles.</>,
    visual: picSteps([p(f.at.ask, f.at.ticks, f.at.ask, f.at.ticks), p(f.at.ticks, f.at.ticks, f.at.ticks, f.at.ticks), p(f.at.ticks, f.at.ticks, f.at.ticks, f.at.sides), p(f.at.sides, f.at.sides, f.at.check, f.at.angles, { spots: true })]),
    steps: [countStep(t, f), lenStep(t), sidesPick(t, f), anglesPick(t, f)],
    wrapUp: (
      <>
        {cap(aAn(ANGLE_NAME[t.angleClass]))} <C>{ANGLE_NAME[t.angleClass]}</C> <C>{SIDE_NAME[t.sideClass]}</C> triangle.
      </>
    ),
  };
}

function Preview() {
  const f = useMemo(() => triFrames(fixedTri([6, 6, 6], 0)), []);
  return <div className="lasc-preview">{still(f.frames, f.at.ticks, "An equilateral triangle")}</div>;
}


export const classifyingTriangles: Unit = {
  id: "classifyingTriangles",
  title: "Classifying Triangles",
  goal: "Name a triangle by its sides and by its angles.",
  standard: "4.G.2",
  keyIdea: (
    <>
      <p>
        By sides: all 3 the same is <C>equilateral</C>. At least 2 the same is <C>isosceles</C>. None the same is <C>scalene</C>.
      </p>
      <p>
        By angles: one right angle is a <C>right triangle</C>. One angle bigger than a right angle is <C>obtuse</C>. All 3 smaller is <C>acute</C>.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "By sides", make: (b) => (b === "nearMiss" ? nearMissProblem() : sidesProblem()), buckets: ["sides", "nearMiss"], bucketNames: { sides: "Name it by its sides", nearMiss: "Looks equilateral" } },
    { label: "By angles", make: () => anglesProblem(), buckets: ["angles"] },
    { label: "Two names", make: () => bothProblem(), buckets: ["both"] },
  ],
  requiredBuckets: [...U3_BUCKETS],
  test: classifyingTrianglesTest,
};
