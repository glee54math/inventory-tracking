import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick } from "../../../shared/lib/math";
import { pictureChoice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, C, cap, Fr, fw, many, nums, one, QM } from "../../../shared/anim/FractionKit";
import { cutAgainFrames, twoBarsFrames, twoLinesFrames } from "../diagrams/scenes4";
import { CutAgain } from "../../../shared/anim/FractionTools";
import { ffSteps } from "../diagrams/practice";
import { equivalentFractionsTest } from "./EquivalentFractionsTest";

// ============================================================================
// Unit 4 · Equivalent Fractions (3.NF.3a/b), built 2026-12-05 from the
// approved mockup. Find equivalents by cutting each part again (decision 10:
// no "times 2" rule). Watch pair: "Cut each part again" and "Same point";
// tab "Not the same". "Same or not?" Practice is half Yes, half No. Since
// 2026-12-05 (Mr. Lee, rule page Q4) every Yes / No is followed by a typed
// question that asks the fact deciding it ("How many sixths make 1 half?").
// ============================================================================

const LOOK = {
  cut: { target: "u4-cut", label: "Watch: Cut each part again", say: "Look here. Cut each part again. Count the small blue parts." },
  eq: { target: "u4-eq", label: "Watch: Cut each part again, the same amount", say: "Look here. Same amount, more parts." },
  point: { target: "u4-point", label: "Watch: Same point", say: "Look here. Look straight down from the first point." },
  hops: { target: "u4-hops", label: "Watch: Same point, the hops", say: "Look here. Hop from 0 on the line. Count the hops." },
  not: { target: "u4-not", label: "Watch: Not the same", say: "Look here. Do the blue ends match?" },
};

const cutWord = (k: number) => (k === 2 ? "in half" : `into ${k} equal parts`);

function Watch() {
  // Round 3 C3-07: a 2nd tab shows a Yes across two cuts that are not "cut again" pairs
  // (3 sixths and 4 eighths; Practice and the Tests use 2 fourths or 1 half vs 3 sixths).
  const ex = useMemo(() => ({ cut: cutAgainFrames(1, 3, 2), point: twoLinesFrames([3, 4], [6, 8]), not: twoBarsFrames([1, 3], [2, 4]), match: twoBarsFrames([3, 6], [4, 8]) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Cut each part again and Same point"
      examples={[
        { id: "cut", label: "Cut each part again", frames: ex.cut.frames, spot: LOOK.cut.target, lookFrom: ex.cut.at.cut, moreSpots: [{ spot: LOOK.eq.target, lookFrom: ex.cut.at.eq }] },
        {
          id: "point",
          label: "Same point",
          frames: ex.point.frames,
          spot: LOOK.point.target,
          lookFrom: ex.point.at.join,
          moreSpots: [{ spot: LOOK.hops.target, lookFrom: ex.point.at.hopsB }],
        },
        { id: "not", label: "Not the same", frames: ex.not.frames, spot: LOOK.not.target, lookFrom: ex.not.at.ends },
        { id: "match", label: "The ends match", frames: ex.match.frames },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list): 4 questions, 5 of 9 answers typed (round 1 C1-12:
// Q4's 2nd step asks what the cut means instead of the same count again).
// 2026-12-05 (Mr. Lee, Q4): every Yes / No has a follow-up right after it.
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function EquivCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => cutAgainFrames(1, 2, 4), []);
  const q2 = useMemo(() => twoBarsFrames([2, 3], [3, 6], 2), []);
  // Round 1 C1-01: the second point's label stays hidden until its hops are counted.
  const q3 = useMemo(() => twoLinesFrames([1, 2], [3, 6], { dots: true, hideB: true, down: true }), []);
  const q4 = useMemo(() => cutAgainFrames(1, 4, 2), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // Mr. Lee 2026-12-05 (rule page Q4): every Yes / No gets a follow-up, mostly typed. Q1 and Q2 now ask
        // the Yes / No first and the count that decides it right after ("How many eighths make 1 half?").
        (done) => (
          <PickCheck
            n={1}
            prompt={
              <>
                Cut each half into 4 equal parts. Is <Fr n={1} d={2} /> the same amount as <Fr n={4} d={8} />{QM}
              </>
            }
            options={yesNo}
            answer="yes"
            picture={() => still(q1.frames, q1.at.ask, "A bar, 1 half blue")}
            showPicture={<GeoShow frames={q1.frames} from={q1.at.cut} to={q1.at.cut} />}
            why={{ no: "The blue part did not change. Cutting makes more parts, not more blue." }}
            showText="Cut each half into 4 equal parts. The blue part does not change. Same amount, more parts."
            praise="Yes! Same amount, more parts."
            look={LOOK.eq}
            then={[
              {
                prompt: (
                  <>
                    How many <A>eighths</A> make <Fr n={1} d={2} />{QM}
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: geoPic(q1.frames, { ask: q1.at.cut, from: q1.at.cut, to: q1.at.count }, "The bar in eighths, 1 half blue"),
                nudge: "Count the small blue parts.",
                why: { 1: "Count the small parts, not the half.", 8: "That is all the parts. Count the blue ones." },
                showText: "Count the blue eighths: 1, 2, 3, 4.",
                praise: (
                  <>
                    Yes! <Fr n={1} d={2} /> = <Fr n={4} d={8} />.
                  </>
                ),
                look: LOOK.cut,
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
                Are <Fr n={2} d={3} /> and <Fr n={3} d={6} /> equivalent?
              </>
            }
            options={yesNo}
            answer="no"
            picture={() => still(q2.frames, q2.at.ask, "Two bars, 2 thirds and 3 sixths")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ends} to={q2.at.say} />}
            why={{ yes: "Look straight down from the end of the blue part in the first bar. The ends do not match." }}
            showText="Draw a line down from where the blue ends in the first bar. The ends do not match."
            praise="Right! The ends do not match. They are not equivalent."
            look={LOOK.not}
            then={[
              {
                prompt: (
                  <>
                    Cut each third in half. How many <A>sixths</A> make <Fr n={2} d={3} />{QM}
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: geoPic(q2.frames, { ask: q2.at.say, from: q2.at.cut, to: q2.at.count }, "Two bars, 2 thirds and 3 sixths"),
                nudge: "Cut each third in half. Count the small blue parts in the first bar.",
                why: { 2: "Count the small parts after the cut.", 3: "That is the second bar. Count the first bar." },
                showText: "Cut each third in half. Count: 1, 2, 3, 4. 4 sixths.",
                praise: (
                  <>
                    Yes! <Fr n={2} d={3} /> = <Fr n={4} d={6} />, not <Fr n={3} d={6} />.
                  </>
                ),
                look: LOOK.cut,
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
                How many <A>sixths</A> from 0 to the point on the line in sixths?
              </>
            }
            answer={3}
            tone="a"
            picture={geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.hopsB }, "Two number lines, halves and sixths")}
            nudge="Hop from 0 on the line in sixths. Count the hops."
            why={{ 4: "Count the hops, not the marks." }}
            showText="Hop from 0: 1, 2, 3. 3 sixths."
            praise="Yes! 3 sixths."
            look={LOOK.hops}
            then={[
              {
                prompt: (
                  <>
                    Is <Fr n={3} d={6} /> the same point as <Fr n={1} d={2} />{QM}
                  </>
                ),
                answer: "yes",
                options: yesNo,
                picture: geoPic(q3.frames, { ask: q3.at.hopsB, from: q3.at.hopsB, to: q3.at.say }, "Two number lines"),
                nudge: "Look straight down from the first point.",
                why: { no: "Look straight down from the first point. It lands on the second point." },
                showText: "The line lands on the second point. Same point.",
                praise: "Yes! Same point. They are equivalent.",
                look: LOOK.point,
              },
              {
                // Q4 follow-up: the fact that decides it, on the line in sixths.
                prompt: (
                  <>
                    How many <A>sixths</A> make <Fr n={1} d={2} />{QM}
                  </>
                ),
                answer: 3,
                tone: "a",
                picture: geoPic(q3.frames, { ask: q3.at.say, from: q3.at.say, to: q3.at.down }, "Two number lines"),
                nudge: "Look straight down from 1 half. Hop on the line in sixths.",
                why: { 6: "That is all the sixths. Hop only to the line down from 1 half.", 1: "Count every hop from 0." },
                showText: "Look straight down from 1 half. Hop: 1, 2, 3. 3 sixths.",
                praise: (
                  <>
                    Yes! <Fr n={3} d={6} /> = <Fr n={1} d={2} />.
                  </>
                ),
                look: LOOK.hops,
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
                Cut each fourth in half. How many <A>eighths</A> make <Fr n={1} d={4} />{QM}
              </>
            }
            answer={2}
            tone="a"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.cut, to: q4.at.count }, "A bar, 1 fourth blue")}
            nudge="Cut each fourth in half. Count the small blue parts."
            why={{ 1: "Count the small parts after the cut.", 8: "That is all the parts. Count the blue ones." }}
            showText="Cut in half. Count the blue eighths: 1, 2."
            praise={
              <>
                Yes! <Fr n={1} d={4} /> = <Fr n={2} d={8} />.
              </>
            }
            look={LOOK.cut}
            then={[
              {
                prompt: "What does equivalent mean?",
                answer: "same",
                options: [
                  { id: "same", label: "the same point, the same size" },
                  { id: "top", label: "the same top number" },
                  { id: "parts", label: "the same number of parts" },
                ],
                picture: geoPic(q4.frames, { ask: q4.at.count, from: q4.at.count, to: q4.at.eq }, "The bar in eighths"),
                nudge: "1 fourth and 2 eighths. What is the same?",
                why: { top: "1 fourth and 2 eighths have different top numbers.", parts: "4 parts and 8 parts. The amount is the same." },
                showText: "1 fourth and 2 eighths are the same amount. Equivalent means the same size.",
                praise: "Yes! Equivalent fractions are the same size and the same point.",
                look: LOOK.point,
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
// EXPLORE: Watch, then "Now you try": cut 3 fourths again, type the top number.
// ============================================================================

function NowTry() {
  return (
    <div {...lookHereSpot("u4-try")} className="ff-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Cut <Fr n={3} d={4} /> again. Then type the new top number.
      </ReadAloud>
      <CutAgain n={3} d={4} />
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
      {(introActive || showCheck) && <EquivCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const EQUIV_BUCKETS = ["recognize", "generate", "explain"] as const;
type Bucket = (typeof EQUIV_BUCKETS)[number];

/** A fraction and a cut: (d, k) with d·k at most 8. */
export const CUT_PAIRS: [number, number][] = [
  [2, 2],
  [2, 3],
  [2, 4],
  [3, 2],
  [4, 2],
];

/** A top number for n / d (0 < n < d). */
const topFor = (d: number) => 1 + Math.floor(Math.random() * (d - 1));

/** m for the bottom fraction: n·k (equal), or 1 more / less (not equal). */
export function otherTop(n: number, k: number, D: number, same: boolean): number {
  if (same) return n * k;
  const opts = [n * k - 1, n * k + 1].filter((m) => m >= 1 && m < D);
  return pick(opts);
}

/**
 * Near misses across two different cuts (round 1 C1-13): the Watch's "1 third
 * vs 2 fourths", and "add 1 to the top and the bottom" (1 half = 2 thirds?).
 * The first fraction is cut in half (k = 2) so the typed step still counts.
 */
export const CROSS: [[number, number], [number, number]][] = [
  [
    [1, 3],
    [2, 4],
  ],
  [
    [2, 3],
    [3, 4],
  ],
  [
    [1, 2],
    [2, 3],
  ],
  [
    [3, 4],
    [5, 6],
  ],
];

/**
 * Equivalent pairs across two different cuts (round 2 C2-05: cross pairs were
 * always No, so "a different bottom number → No" was a sure rule). The first
 * fraction is still cut in half: 1 half → 2 fourths vs 3 sixths; 2 fourths →
 * 4 eighths vs 3 sixths (twice, so the count "2" stays under 40%).
 */
const CROSS_YES: [[number, number], [number, number]][] = [
  [
    [1, 2],
    [3, 6],
  ],
  [
    [2, 4],
    [3, 6],
  ],
  // Twice, so the typed count is not "2" too often (round 2 brute force).
  [
    [2, 4],
    [3, 6],
  ],
];

const yn = (yes: boolean) => pictureChoice({ prompt: "", hint: "", explain: "" }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

/** Same or not? (half and half): decide (the ends), then cut the first fraction again and count (Q4 follow-up, 2026-12-05). About 1 in 3 Yes and 1 in 3 No draws are across two cuts. */
function recognizeProblem(): Problem {
  const same = Math.random() < 0.5;
  const cross = Math.random() < 0.34;
  let n: number, d: number, k: number, m: number, d2: number;
  if (cross) {
    [[n, d], [m, d2]] = pick(same ? CROSS_YES : CROSS);
    k = 2;
  } else {
    [d, k] = pick(CUT_PAIRS);
    n = topFor(d);
    d2 = d * k;
    m = otherTop(n, k, d2, same);
  }
  const D = d * k;
  const f = twoBarsFrames([n, d], [m, d2], k);
  return {
    title: "Same or not?",
    bucket: "recognize",
    story: (
      <>
        Two bars, the same whole: <Fr n={n} d={d} /> and <Fr n={m} d={d2} />.
      </>
    ),
    // Mr. Lee 2026-12-05 (rule page Q4): the Yes / No first, then the count that decides it (as the Test asks it).
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ends, to: f.at.say }, label: "Two bars, the same whole", choice: true },
      { frames: f.frames, plan: { ask: f.at.say, hint: f.at.cut, from: f.at.ask, to: f.at.count }, label: "Two bars, the same whole" },
    ]),
    steps: [
      {
        ...yn(same),
        prompt: (
          <>
            Are <Fr n={n} d={d} /> and <Fr n={m} d={d2} /> equivalent?
          </>
        ),
        hint: "Look straight down from the end of the blue part in the first bar. Do the ends match?",
        showMe: same ? "The ends match. Same amount." : "The ends do not match.",
        showMeHoldMs: playMs(f.frames, f.at.ends, f.at.say),
        explain: same ? "Yes. Same amount." : "No. The ends do not match.",
      },
      {
        kind: "number",
        prompt: (
          <>
            Cut each {one(d)} {cutWord(k)}. How many <A>{many(D)}</A> make <Fr n={n} d={d} />{QM}
          </>
        ),
        hint: `Cut each ${one(d)} ${cutWord(k)}. Count the small blue parts in the first bar.`,
        showMe: `Cut each ${one(d)} ${cutWord(k)}. Count: ${nums(n * k)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${cap(fw(n, d))} = ${fw(n * k, D)}.`,
        answer: n * k,
        tone: "a",
        diagnose: (v) => (v === n ? "Count the small parts after the cut." : v === m && m !== n * k ? "That is the second bar. Count the first bar." : null),
      },
    ],
    wrapUp: same ? (
      <>
        <Fr n={n} d={d} /> = <Fr n={m} d={d2} />. Same amount, more parts.
      </>
    ) : cross ? (
      <>
        <Fr n={n} d={d} /> and <Fr n={m} d={d2} /> are not the same amount. The ends do not match.
      </>
    ) : (
      <>
        <Fr n={n} d={d} /> = <Fr n={n * k} d={D} />, not <Fr n={m} d={D} />.
      </>
    ),
  };
}

/** Cut each part again: how many parts now, then n / d = ? / dk. Some draws are words only. */
function generateProblem(): Problem {
  const [d, k] = pick(CUT_PAIRS);
  const D = d * k;
  const n = topFor(d);
  const words = Math.random() < 0.3;
  const f = cutAgainFrames(n, d, k);
  return {
    title: "Cut each part again",
    bucket: "generate",
    story: (
      <>
        <Fr n={n} d={d} /> of a bar is blue. Cut each {one(d)} {cutWord(k)}.
      </>
    ),
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.cut }, label: `A bar, ${fw(n, d)} blue`, wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.eq }, label: `The bar in ${many(D)}`, wordFirst: words },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <B>equal parts</B> make the whole bar now?
          </>
        ),
        hint: `${d} parts, each cut ${cutWord(k)}.`,
        showMe: `Cut each of the ${d} parts ${cutWord(k)}. Now there are ${D} parts.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.cut),
        explain: `${D} equal parts: ${many(D)}.`,
        answer: D,
        tone: "b",
        diagnose: (v) => (v === d ? "That is before the cut. You cut each part again." : v === d + k ? "You cut each part. Count all the small parts." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            <Fr n={n} d={d} /> = <Fr n="?" d={D} />. What is the top number?
          </>
        ),
        hint: `Count the small blue parts. Each blue ${one(d)} is now ${k} parts.`,
        showMe: `Count the blue ${many(D)}: ${nums(n * k)}.`,
        showMeHoldMs: playMs(f.frames, f.at.cut, f.at.eq),
        explain: `${cap(fw(n, d))} = ${fw(n * k, D)}.`,
        answer: n * k,
        tone: "a",
        overDen: D,
        diagnose: (v) => (v === n ? "Count the small parts after the cut." : null),
      },
    ],
    wrapUp: (
      <>
        <Fr n={n} d={d} /> = <Fr n={n * k} d={D} />. Same amount, more parts.
      </>
    ),
  };
}

/** Same point? (half and half): hop on the bottom line, then compare the points. */
function explainProblem(): Problem {
  const [d, k] = pick(CUT_PAIRS);
  const D = d * k;
  const n = topFor(d);
  const same = Math.random() < 0.5;
  const m = otherTop(n, k, D, same);
  // Round 1 C1-01: the second point's label stays hidden until its hops are counted.
  const f = twoLinesFrames([n, d], [m, D], { dots: true, hideB: true, down: true });
  return {
    title: "Same point?",
    bucket: "explain",
    story: (
      <>
        Two number lines, the same length. The point on the line in {many(d)} is <Fr n={n} d={d} />.
      </>
    ),
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.hopsB }, label: `Two number lines, ${many(d)} and ${many(D)}` },
      { frames: f.frames, plan: { ask: f.at.hopsB, from: f.at.hopsB, to: f.at.say }, label: "Two number lines", choice: true },
      { frames: f.frames, plan: { ask: f.at.say, from: f.at.say, to: f.at.down }, label: "Two number lines" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(D)}</A> from 0 to the point on the line in {many(D)}{QM}
          </>
        ),
        hint: `Hop from 0 on the line in ${many(D)}. Count the hops.`,
        showMe: `Hop from 0: ${nums(m)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.hopsB),
        explain: `${cap(fw(m, D))}.`,
        answer: m,
        tone: "a",
        diagnose: (v) => (v === m + 1 ? "Count the hops, not the marks." : null),
      },
      {
        ...yn(same),
        prompt: (
          <>
            Is <Fr n={m} d={D} /> the same point as <Fr n={n} d={d} />{QM}
          </>
        ),
        hint: "Look straight down from the first point. Does it land on the second point?",
        showMe: same ? "The line lands on the second point." : "The line misses the second point.",
        showMeHoldMs: playMs(f.frames, f.at.hopsB, f.at.say),
        explain: same ? "Yes. Same point: equivalent." : "No. Not the same point.",
      },
      {
        // Mr. Lee 2026-12-05 (rule page Q4): the follow-up asks the fact that decides it.
        kind: "number",
        prompt: (
          <>
            How many <A>{many(D)}</A> make <Fr n={n} d={d} />{QM}
          </>
        ),
        hint: `Look straight down from ${fw(n, d)}. Hop on the line in ${many(D)}.`,
        showMe: `Look straight down from ${fw(n, d)}. Hop: ${nums(n * k)}.`,
        showMeHoldMs: playMs(f.frames, f.at.say, f.at.down),
        explain: `${cap(fw(n * k, D))} make ${fw(n, d)}.`,
        answer: n * k,
        tone: "a",
        diagnose: (v) => (v === n ? `Count the ${many(D)}, not the ${many(d)}.` : v === m && m !== n * k ? `That is the second point. Hop to the line down from ${fw(n, d)}.` : null),
      },
    ],
    wrapUp: same ? (
      <>
        <Fr n={m} d={D} /> and <Fr n={n} d={d} /> are the same point. They are equivalent.
      </>
    ) : (
      <>
        <Fr n={m} d={D} /> is not at <Fr n={n} d={d} />. <Fr n={n} d={d} /> = <Fr n={n * k} d={D} />.
      </>
    ),
  };
}

export function equivProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...EQUIV_BUCKETS]);
  if (bucket === "generate") return generateProblem();
  if (bucket === "explain") return explainProblem();
  return recognizeProblem();
}

function Preview() {
  const f = useMemo(() => cutAgainFrames(1, 3, 2), []);
  return <div className="ff-preview">{still(f.frames, f.at.eq, "1 third = 2 sixths")}</div>;
}

export const equivalentFractions: Unit = {
  id: "equivalentFractions",
  title: "Equivalent Fractions",
  goal: "Cut each part again. Find a fraction of the same size, like 1 half = 2 fourths.",
  standard: "3.NF.3a-b",
  keyIdea: (
    <>
      <p>
        To find an equivalent fraction, <B>cut each part again</B>. Count the small <A>blue parts</A>. The <C>whole</C> stays the same.
      </p>
      <p>To check two fractions, look at the blue ends. Do they match?</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Same or not?", make: () => recognizeProblem(), buckets: ["recognize"] },
    { label: "Cut each part again", make: () => generateProblem(), buckets: ["generate"] },
    { label: "Same point?", make: () => explainProblem(), buckets: ["explain"] },
  ],
  requiredBuckets: [...EQUIV_BUCKETS],
  test: equivalentFractionsTest,
};
