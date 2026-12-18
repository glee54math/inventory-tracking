import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { GeoPlay, GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import { picSteps, toolPic } from "../diagrams/tool";
import { aAn, whyBy, ynStep } from "./testKit";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { C, Seg } from "../diagrams/kit";
import { BEST_WORD, PLURAL, RING_NAME, RingSort4, everyFrames, isEvery, pairsWatchFrames, quadFrames, quadTaps, ringsFrames, type Best } from "../diagrams/scenes4";
import { makeQuad, type QuadKind } from "../lib/unit4Gen";
import { fitTaps } from "../diagrams/tool";
import { quadBestName, quadInfo } from "../lib/geometry";
import { EVERY_PAIRS, FACTS, classifyingQuadrilateralsTest, factHint, factWhy } from "./ClassifyingQuadrilateralsTest";

// ============================================================================
// Unit 4 · Classifying Quadrilaterals (4.G.2, CA: special quadrilaterals).
// Rebuilt 2026-12-17. Decision 6A: trapezoid = at least 1 pair of parallel
// sides. Decision 7A: the MG7 rings grow (Quadrilaterals ⊃ Trapezoids ⊃
// Parallelograms ⊃ Rectangles and Rhombuses; squares in the overlap).
// Watch pair: Count parallel pairs · The rings grow; tab: Every square is a
// rectangle.
// ============================================================================

const LOOK = {
  pairs: { target: "u4-pairs", label: "Watch: Count parallel pairs", say: "Look here. Count the pairs of parallel sides." },
  trap: { target: "u4-trap", label: "Watch: Count parallel pairs, a trapezoid", say: "Look here. 1 pair of parallel sides is a trapezoid." },
  none: { target: "u4-none", label: "Watch: Count parallel pairs, no pairs", say: "Look here. No parallel sides: just a quadrilateral." },
  rights: { target: "u4-rights", label: "Watch: Count parallel pairs, the corner checker", say: "Look here. Lay the corner checker in each corner." },
  rings: { target: "u4-rings", label: "Watch: The rings grow", say: "Look here. Each ring sits inside a bigger ring." },
  every: { target: "u4-every", label: "Watch: Every square is a rectangle", say: "Look here. A ring inside another ring means every one." },
  // Round 3 (C3-01): ring steps that do not name that Check question's answer.
  ringTrap: { target: "u4-ring-trap", label: "Watch: The rings grow, trapezoids", say: "Look here. Each ring has its own rule. Does the shape fit it?" },
  ringRect: { target: "u4-ring-rect", label: "Watch: The rings grow, rectangles", say: "Look here. Each ring has its own rule. Which rules fit the shape?" },
  ringRh: { target: "u4-ring-rh", label: "Watch: The rings grow, rhombuses", say: "Look here. A ring inside another ring has its rules too." },
};


function Watch() {
  const ex = useMemo(() => ({ p: pairsWatchFrames(), r: ringsFrames(), s: everyFrames("square", "rectangle") }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Count parallel pairs and The rings grow"
      examples={[
        {
          id: "pairs",
          label: "Count parallel pairs",
          frames: ex.p.frames,
          spot: LOOK.pairs.target,
          // Round 3 (C3-01): the method steps ("Count the pairs…", "Lay the corner checker…"), not the results.
          lookFrom: ex.p.at.start,
          moreSpots: [
            { spot: LOOK.trap.target, lookFrom: ex.p.at.one },
            { spot: LOOK.rights.target, lookFrom: ex.p.at.check },
            { spot: LOOK.none.target, lookFrom: ex.p.at.none },
          ],
        },
        {
          id: "rings",
          label: "The rings grow",
          frames: ex.r.frames,
          spot: LOOK.rings.target,
          lookFrom: ex.r.at.para,
          moreSpots: [
            { spot: LOOK.every.target, lookFrom: ex.r.at.inside },
            { spot: LOOK.ringTrap.target, lookFrom: ex.r.at.trap },
            { spot: LOOK.ringRect.target, lookFrom: ex.r.at.rect },
            { spot: LOOK.ringRh.target, lookFrom: ex.r.at.rh },
          ],
        },
        { id: "square", label: "Every square is a rectangle", frames: ex.s.frames, spot: "u4-square", lookFrom: ex.s.at.lit },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions, 6 of 10 answers typed. Round 1: the right-angle steps
// point to the Watch step that lays the checker in each corner (C1-14), with
// the checker as a tool (C1-01); side names are said letter by letter (E1-02).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const nameOpts = (list: Best[]) => list.map((b) => ({ id: b, label: BEST_WORD[b] }));

const Q1: Pt[] = [
  [0, 0],
  [5, 0],
  [7, 3],
  [2, 3],
];
const Q3: Pt[] = [
  [0, 2],
  [3, 0],
  [6, 2],
  [3, 6],
];
const Q4: Pt[] = [
  [0, 0],
  [4, 0],
  [6, 4],
  [0, 4],
];

function QuadsCheck({ onComplete }: { onComplete?: () => void }) {
  const f1 = useMemo(() => quadFrames(Q1), []);
  const f2 = useMemo(() => everyFrames("rhombus", "parallelogram"), []);
  const f3 = useMemo(() => quadFrames(Q3), []);
  const f4 = useMemo(() => quadFrames(Q4), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many pairs of <C>parallel</C> sides does it have?
              </>
            }
            answer={2}
            tone="b"
            picture={geoPic(f1.frames, { ask: f1.at.ask, hint: f1.at.pairs, from: f1.at.ask, to: f1.at.pairs }, "A shape with corners A, B, C and D")}
            nudge={<>Check <Seg n="AB" /> with <Seg n="CD" />. Then check <Seg n="BC" /> with <Seg n="DA" />.</>}
            why={{ 1: "Check the other two sides too.", 0: <><Seg n="AB" /> and <Seg n="CD" /> run the same way.</> }}
            showText={<><Seg n="AB" /> and <Seg n="CD" /> are parallel. <Seg n="BC" /> and <Seg n="DA" /> are parallel. 2 pairs.</>}
            praise="Yes! 2 pairs."
            look={LOOK.pairs}
            then={[
              {
                prompt: (
                  <>
                    How many <C>right angles</C> does it have?
                  </>
                ),
                answer: 0,
                tone: "c",
                picture: (m: CheckMode) => (m === "ask" || m === "wrong" ? toolPic(f1.frames, f1.at.pairs, f1.spots, "A shape with corners A, B, C and D") : geoPic(f1.frames, { ask: f1.at.pairs, hint: f1.at.check, from: f1.at.check, to: f1.at.rights }, "A shape with corners A, B, C and D")(m)),
                nudge: "Lay the corner checker in each corner.",
                why: { 4: "These corners only look square. Look for a gap at the checker.", 2: "Look again. Look for a gap at each corner." },
                showText: "The checker fits no corner. 0 right angles.",
                praise: "Yes! 0 right angles.",
                look: LOOK.rights,
              },
              {
                prompt: "Which name tells the most about it?",
                answer: "parallelogram",
                options: nameOpts(["quadrilateral", "trapezoid", "parallelogram", "rectangle"]),
                picture: geoPic(f1.frames, { ask: f1.at.rights, from: f1.at.rights, to: f1.at.name }, "A shape with corners A, B, C and D"),
                nudge: "2 pairs of parallel sides, no right angles.",
                why: { quadrilateral: "True, but it has parallel sides. A smaller ring fits.", trapezoid: "True, but it has 2 pairs. A smaller ring fits.", rectangle: "A rectangle needs 4 right angles." },
                showText: "2 pairs and no right angles: a parallelogram.",
                praise: (
                  <>
                    Yes! A <C>parallelogram</C>.
                  </>
                ),
                look: LOOK.ringRect,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is every rhombus a parallelogram?"
            picture={still(f2.frames, f2.at.ask, "The rings")}
            showPicture={<GeoShow frames={f2.frames} from={f2.at.ask} to={f2.at.lit} />}
            options={yesNo}
            answer="yes"
            why={{ no: "Find the Rhombuses ring. Is it inside the Parallelograms ring?" }}
            showText="The Rhombuses ring is inside the Parallelograms ring."
            praise="Yes! Every rhombus is a parallelogram."
            look={LOOK.every}
            then={[
              {
                prompt: (
                  <>
                    How many pairs of <C>parallel</C> sides does every rhombus have?
                  </>
                ),
                answer: 2,
                tone: "b",
                picture: geoPic(f2.frames, { ask: f2.at.lit, from: f2.at.ask, to: f2.at.lit }, "The rings"),
                nudge: "Every rhombus is a parallelogram.",
                why: { 1: "A parallelogram has 2 pairs.", 4: "Count pairs, not sides. 4 sides make 2 pairs." },
                showText: "Like every parallelogram: 2 pairs.",
                praise: "Yes! 2 pairs.",
                look: LOOK.ringRh,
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
                How many pairs of <C>parallel</C> sides does it have?
              </>
            }
            answer={0}
            tone="b"
            picture={geoPic(f3.frames, { ask: f3.at.ask, hint: f3.at.pairs, from: f3.at.ask, to: f3.at.pairs }, "A shape with corners A, B, C and D")}
            nudge={<>Would <Seg n="AB" /> and <Seg n="CD" /> meet if they kept going? And <Seg n="BC" /> and <Seg n="DA" />?</>}
            why={{ 1: "Check again. Both pairs would meet if they kept going.", 2: "These sides do not run the same way." }}
            showText="No sides run the same way. 0 pairs."
            praise="Yes! 0 pairs."
            look={LOOK.trap}
            then={[
              {
                prompt: "Which name tells the most about it?",
                answer: "quadrilateral",
                options: nameOpts(["quadrilateral", "trapezoid", "parallelogram", "rhombus"]),
                picture: geoPic(f3.frames, { ask: f3.at.pairs, from: f3.at.pairs, to: f3.at.name }, "A shape with corners A, B, C and D"),
                nudge: "A trapezoid needs at least 1 pair of parallel sides.",
                why: { trapezoid: "A trapezoid needs a parallel pair. This has none.", parallelogram: "A parallelogram needs 2 parallel pairs.", rhombus: "A rhombus needs 4 sides the same length." },
                showText: "No parallel sides: it is just a quadrilateral.",
                praise: (
                  <>
                    Yes! Just a <C>quadrilateral</C>.
                  </>
                ),
                look: LOOK.ringTrap,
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
                How many pairs of <C>parallel</C> sides does it have?
              </>
            }
            answer={1}
            tone="b"
            picture={geoPic(f4.frames, { ask: f4.at.ask, hint: f4.at.pairs, from: f4.at.ask, to: f4.at.pairs }, "A shape with corners A, B, C and D")}
            nudge={<>Check <Seg n="AB" /> with <Seg n="CD" />. Then check <Seg n="BC" /> with <Seg n="DA" />.</>}
            why={{ 2: <><Seg n="BC" /> and <Seg n="DA" /> would meet if they kept going.</>, 0: <><Seg n="AB" /> and <Seg n="CD" /> run the same way.</> }}
            showText={<><Seg n="AB" /> and <Seg n="CD" /> are parallel. 1 pair.</>}
            praise="Yes! 1 pair."
            look={LOOK.pairs}
            then={[
              {
                prompt: (
                  <>
                    How many <C>right angles</C> does it have?
                  </>
                ),
                answer: 2,
                tone: "c",
                picture: (m: CheckMode) => (m === "ask" || m === "wrong" ? toolPic(f4.frames, f4.at.pairs, f4.spots, "A shape with corners A, B, C and D") : geoPic(f4.frames, { ask: f4.at.pairs, hint: f4.at.check, from: f4.at.check, to: f4.at.rights }, "A shape with corners A, B, C and D")(m)),
                nudge: "Lay the corner checker in each corner.",
                why: { 4: "B and C are not square corners.", 1: "Check D too." },
                showText: "It fits at A and D. 2 right angles.",
                praise: "Yes! 2 right angles.",
                look: LOOK.rights,
              },
              {
                prompt: "Which name tells the most about it?",
                answer: "trapezoid",
                options: nameOpts(["quadrilateral", "trapezoid", "parallelogram", "rectangle"]),
                picture: geoPic(f4.frames, { ask: f4.at.rights, from: f4.at.rights, to: f4.at.name }, "A shape with corners A, B, C and D"),
                nudge: "1 pair of parallel sides.",
                why: { rectangle: "A rectangle needs 4 right angles.", parallelogram: "A parallelogram needs 2 pairs.", quadrilateral: "True, but it has a parallel pair. A smaller ring fits." },
                showText: "1 pair of parallel sides: a trapezoid. 2 right angles do not make it a rectangle.",
                praise: (
                  <>
                    Yes! A <C>trapezoid</C>.
                  </>
                ),
                look: LOOK.ringRect,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <RingSort4 />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <QuadsCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U4_BUCKETS = ["trapezoid", "parallelogram", "special", "none", "every"] as const;

const ALL: Best[] = ["quadrilateral", "trapezoid", "parallelogram", "rectangle", "rhombus", "square"];
/**
 * The right name and 3 wrong ones (a true but bigger ring first, when there is
 * one). `sides` false (round 2, C2-06): no way to check the side lengths on
 * the picture, so "rhombus" and "square" are left out.
 */
export function nameChoices(best: Best, sides = true): string[] {
  const parent: Partial<Record<Best, Best>> = { trapezoid: "quadrilateral", parallelogram: "trapezoid", rectangle: "parallelogram", rhombus: "parallelogram", square: "rectangle" };
  const p = parent[best];
  const rest = shuffle(ALL.filter((b) => b !== best && b !== p && (sides || (b !== "rhombus" && b !== "square"))));
  return [...(p ? [p] : []), ...rest].slice(0, 3).map((b) => BEST_WORD[b]);
}

const pairsStep = (k: number, f: ReturnType<typeof quadFrames>) => ({
  kind: "number" as const,
  prompt: (
    <>
      How many pairs of <C>parallel</C> sides does it have?
    </>
  ),
  hint: "Check each side with the side across from it. Would they ever meet?",
  showMe: `${k} ${k === 1 ? "pair" : "pairs"}.`,
  showMeHoldMs: playMs(f.frames, f.at.ask, f.at.pairs),
  explain: `${k} ${k === 1 ? "pair" : "pairs"}.`,
  answer: k,
  tone: "b" as const,
  // Round 2 (C2-12): a 0-pair shape: both pairs would meet.
  diagnose: (x: number) =>
    x > 2 ? "4 sides make only 2 pairs across from each other." : x > k ? (k === 0 ? "Check both pairs. Each pair would meet if they kept going." : "Check each pair on the grid. One pair would meet if they kept going.") : x < k
        ? x === 1 && k === 2
          ? "Check the other pair of sides across from each other too."
          : "Check both pairs of sides across from each other. Look for a pair with the same gap."
        : null,
});
const rightsStep = (r: number, f: ReturnType<typeof quadFrames>) => ({
  kind: "number" as const,
  prompt: (
    <>
      How many <C>right angles</C> does it have?
    </>
  ),
  hint: "Lay the corner checker in each corner. Count where it fits.",
  showMe: `${r} right ${r === 1 ? "angle" : "angles"}.`,
  showMeHoldMs: playMs(f.frames, f.at.check, f.at.rights),
  explain: `${r}.`,
  answer: r,
  tone: "c" as const,
  // Round 1 (C1-19): the slanted-corner slip; round 2 (E2-37): the same words as Units 1 and 2.
  diagnose: (x: number) => (x > 4 ? "It has only 4 corners." : x > r ? "Some corners only look square. Look for a gap at the checker." : x < r ? "Lay the checker in every corner. It fits in more of them." : null),
});
const nameStep = (best: Best, f: ReturnType<typeof quadFrames>, sides = true) =>
  whyBy(
    choice(
      {
        prompt: "Which name tells the most about it?",
        // Round 2 (C2-11): no rings are on the Practice screen, so the hint names what to check.
        hint: "Check what it has: parallel sides, right angles, sides the same. Pick the name that tells the most.",
        showMe: `It is ${aAn(best)} ${best}.`,
        showMeHoldMs: playMs(f.frames, f.at.sides, f.at.name),
        explain: `${cap(BEST_WORD[best])}.`,
      },
      BEST_WORD[best],
      nameChoices(best, sides)
    ),
    (x) => {
      const b = x as Best;
      if (isEvery(best, b)) return "True, but another name tells more about it.";
      return b === "quadrilateral" ? "Look again." : `${cap(aAn(b))} ${b} needs ${NEEDS[b]}.`;
    }
  );
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
const NEEDS: Record<Exclude<Best, "quadrilateral">, string> = {
  trapezoid: "at least 1 pair of parallel sides",
  parallelogram: "2 pairs of parallel sides",
  rectangle: "4 right angles",
  rhombus: "4 sides the same length",
  square: "4 right angles and 4 sides the same length",
};

/** Round 1 (C1-04): right trapezoids, rectangles, right-angle kites and one-right shapes spread the typed counts. */
const kindFor = (bucket: "trapezoid" | "parallelogram" | "none"): QuadKind => {
  const r = Math.random();
  if (bucket === "trapezoid") return r < 2 / 3 ? "rightTrapezoid" : "trapezoid";
  if (bucket === "parallelogram") return r < 0.5 ? "rectangle" : "parallelogram";
  return r < 1 / 3 ? "rightKite" : r < 2 / 3 ? "oneRight" : pick(["kite", "irregular"] as QuadKind[]);
};

/**
 * Name the shape: count the pairs first, then decide (round 1, C1-18): "Is
 * it a trapezoid?" or "Is it a parallelogram?" (Yes half the time over the
 * 3 buckets, C1-05); then the right angles (with the checker as a tool) and
 * its name.
 */
function shapeProblem(bucket: "trapezoid" | "parallelogram" | "none"): Problem {
  const q = fitTaps(() => makeQuad(kindFor(bucket)), quadTaps);
  const f = quadFrames(q.pts);
  const best = quadBestName(q.pts) as Best;
  const askTrap = Math.random() < 0.5;
  const yes = askTrap ? q.parallelPairs >= 1 : q.parallelPairs === 2;
  const word = askTrap ? "trapezoid" : "parallelogram";
  const s = (ask: number, hint: number, from: number, to: number, extra: { spots?: boolean; playOnWrong?: boolean } = {}) => ({
    frames: f.frames,
    plan: { ask, hint, from, to },
    label: "A shape with corners A, B, C and D",
    spots: extra.spots ? f.spots : undefined,
    // Round 2 (C2-03 rule): the checker stays in the student's hands on the hint picture too.
    toolOnHint: extra.spots ? true : undefined,
    playOnWrong: extra.playOnWrong,
  });
  return {
    title: "Name the shape",
    bucket,
    story: <>Look at the sides and corners.</>,
    // Round 3 (C3-02): the right-angle hint is the plain picture with the checker (no ✓ / ✗ count); the marks are for Show me.
    visual: picSteps([s(f.at.ask, f.at.pairs, f.at.ask, f.at.pairs), s(f.at.pairs, f.at.pairs, f.at.ask, f.at.pairs, { playOnWrong: true }), s(f.at.pairs, f.at.pairs, f.at.check, f.at.rights, { spots: true }), s(f.at.rights, f.at.rights, f.at.sides, f.at.name)]),
    steps: [
      pairsStep(q.parallelPairs, f),
      ynStep(
        yes,
        {
          prompt: `So is it a ${word}?`,
          hint: askTrap ? "A trapezoid has at least 1 pair of parallel sides." : "A parallelogram has 2 pairs of parallel sides.",
          showMe: `It has ${q.parallelPairs} ${q.parallelPairs === 1 ? "pair" : "pairs"} of parallel sides.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.pairs),
          explain: yes ? `Yes! It is a ${word}.` : `Yes, you are correct! It is not a ${word}.`,
        },
        askTrap
          ? yes
            ? `Watch. It has ${q.parallelPairs === 1 ? "1 pair" : "2 pairs"}. A trapezoid needs at least 1 pair.`
            : "Watch. No sides are parallel. A trapezoid needs at least 1 pair."
          : yes
            ? "Watch. It has 2 pairs of parallel sides."
            : `Watch. It has ${q.parallelPairs === 1 ? "only 1 pair" : "no pairs"}. A parallelogram needs 2 pairs.`
      ),
      rightsStep(q.rightAngles, f),
      nameStep(best, f, false),
    ],
    wrapUp: (
      <>
        It is {aAn(best)} <C>{BEST_WORD[best]}</C>.
      </>
    ),
  };
}

/**
 * Special shapes: rectangle, rhombus, square or parallelogram, drawn evenly
 * (round 1, C1-04; the old "pairs" step was always 2). Right angles with the
 * checker; all 4 sides the same? with the side strip (C1-08); its name.
 */
function specialProblem(): Problem {
  const kind = pick(["rectangle", "rhombus", "square", "parallelogram"] as QuadKind[]);
  const q = fitTaps(() => makeQuad(kind), quadTaps);
  const f = quadFrames(q.pts);
  const best = quadBestName(q.pts) as Best;
  const same = quadInfo(q.pts).allSidesEqual;
  const s = (ask: number, hint: number, from: number, to: number, extra: { spots?: boolean; playOnWrong?: boolean } = {}) => ({
    frames: f.frames,
    plan: { ask, hint, from, to },
    label: "A shape with corners A, B, C and D",
    spots: extra.spots ? f.spots : undefined,
    // Round 2 (C2-03 rule): the checker stays in the student's hands on the hint picture too.
    toolOnHint: extra.spots ? true : undefined,
    playOnWrong: extra.playOnWrong,
  });
  return {
    title: "Special shapes",
    bucket: "special",
    story: <>Look at the sides and corners.</>,
    // Round 2 (C2-06): the side strip is a tool on the plain shape (tap a side), and it stays after a miss.
    // Round 3 (C3-02): the right-angle hint is the plain picture with the checker.
    visual: picSteps([s(f.at.ask, f.at.ask, f.at.check, f.at.rights, { spots: true }), { ...s(f.at.ask, f.at.ask, f.at.strip, f.at.sides, { playOnWrong: true }), sides: f.sides, toolOnHint: true }, s(f.at.sides, f.at.sides, f.at.sides, f.at.name)]),
    steps: [
      rightsStep(q.rightAngles, f),
      ynStep(
        same,
        {
          prompt: "Are all 4 sides the same length?",
          hint: (
            <>
              Lay the <C>side strip</C> on each side. It is as long as side <Seg n="AB" />. Does it match every side?
            </>
          ),
          showMe: same ? "The strip matches every side. All 4 are the same length." : "The strip does not match every side. 2 sides are longer than the other 2.",
          showMeHoldMs: playMs(f.frames, f.at.strip, f.at.sides),
          explain: same ? "Yes! All 4 are the same." : "Yes, you are correct! They are not all the same.",
        },
        same ? "Watch. The side strip matches every side." : "Watch. The side strip does not match every side."
      ),
      nameStep(best, f),
    ],
    wrapUp: (
      <>
        It is {aAn(best)} <C>{BEST_WORD[best]}</C>.
      </>
    ),
  };
}

function everyProblem(): Problem {
  const yes = Math.random() < 0.5;
  const [sub, sup] = pick(EVERY_PAIRS.filter(([a, b]) => isEvery(a, b) === yes));
  const f = everyFrames(sub, sup);
  const about = Math.random() < 0.5 ? sub : sup;
  const [fact, n] = pick(FACTS[about]);
  return {
    title: "Every?",
    bucket: "every",
    story: <>Think about the rings.</>,
    visual: (done: number, help?: VisualHelp) => {
      if (help?.showMe && help.step === 0) return <div className="lasc-zoom"><GeoPlay frames={f.frames} from={f.at.ask} to={f.at.lit} /></div>;
      if (help && help.step === 0 && help.wrong > 0) return <div className="lasc-zoom"><GeoPlay key={`w${help.wrong}`} frames={f.frames} from={f.at.ask} to={f.at.lit} /></div>;
      if (help && help.step === 0 && help.hint) return <div className="lasc-zoom">{still(f.frames, f.at.ask, "The rings")}</div>;
      if (done >= 1) return <div className="lasc-zoom">{still(f.frames, f.at.lit, "The rings")}</div>;
      return null;
    },
    steps: [
      ynStep(
        yes,
        {
          prompt: `Is every ${sub} a ${sup}?`,
          hint: sub === "square" ? `Squares sit where the Rectangles and Rhombuses rings overlap. Is that inside the ${RING_NAME[sup]} ring?` : sup === "square" ? `Squares are only where the Rectangles and Rhombuses rings overlap. Is the whole ${RING_NAME[sub]} ring there?` : `Is the ${RING_NAME[sub]} ring inside the ${RING_NAME[sup]} ring?`,
          showMe: yes ? `Every ${sub} is inside the ${RING_NAME[sup]} ring.` : `Some ${PLURAL[sub]} are outside the ${RING_NAME[sup]} ring.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.lit),
          explain: yes ? `Yes! Every ${sub} is a ${sup}.` : `Yes, you are correct! Not every ${sub} is a ${sup}.`,
        },
        yes ? `Watch. Every ${sub} is inside the ${RING_NAME[sup]} ring.` : `Watch. Some ${PLURAL[sub]} are outside the ${RING_NAME[sup]} ring.`
      ),
      { kind: "number", prompt: fact, hint: factHint(about), showMe: `${n}.`, explain: `${n}.`, answer: n, tone: "b", diagnose: (x: number) => (x === n ? null : factWhy(fact, about)) },
    ],
    wrapUp: yes ? (
      <>
        Every <C>{sub}</C> is a <C>{sup}</C>.
      </>
    ) : (
      <>
        Not every <C>{sub}</C> is a <C>{sup}</C>.
      </>
    ),
  };
}

function Preview() {
  const f = useMemo(() => ringsFrames(), []);
  return <div className="lasc-preview">{still(f.frames, f.at.square, "The rings")}</div>;
}

export const classifyingQuadrilaterals: Unit = {
  id: "classifyingQuadrilaterals",
  title: "Classifying Quadrilaterals",
  goal: "Name a 4-sided shape by its parallel sides, right angles and side lengths.",
  standard: "4.G.2",
  keyIdea: (
    <>
      <p>
        Count the pairs of <C>parallel</C> sides. At least 1 pair: a trapezoid. 2 pairs: a parallelogram.
      </p>
      <p>
        A parallelogram with 4 right angles is a rectangle. With 4 sides the same, a rhombus. With both, a square.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    {
      label: "Name the shape",
      make: (b) => shapeProblem(b === "parallelogram" ? "parallelogram" : b === "none" ? "none" : "trapezoid"),
      buckets: ["trapezoid", "parallelogram", "none"],
      bucketNames: { trapezoid: "Trapezoids", parallelogram: "Parallelograms", none: "No parallel sides" },
    },
    { label: "Special shapes", make: () => specialProblem(), buckets: ["special"] },
    { label: "Every?", make: () => everyProblem(), buckets: ["every"] },
  ],
  requiredBuckets: [...U4_BUCKETS],
  test: classifyingQuadrilateralsTest,
};
