import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick } from "../../../shared/lib/math";
import { pictureChoice, type Problem, type RatioStep } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, C, cap, DENOMS, Fr, fw, many, nums, one, QM } from "../../../shared/anim/FractionKit";
import { LETTERS, lineFrames, makeMarksFrames, placeFrames } from "../diagrams/scenes2";
import { InSlot, MakeMarks, TapMark, ToolSlot, makeSlot, marksWhy } from "../../../shared/anim/FractionTools";
import { ffSteps } from "../diagrams/practice";
import { fractionsOnANumberLineTest } from "./FractionsOnANumberLineTest";

// ============================================================================
// Unit 2 · Fractions on a Number Line (3.NF.2a/b), built 2026-12-05 from the
// approved mockup. Watch pair: "From a bar to a line" and "Count the spaces,
// not the marks" (decision 12); tabs "Past 1" and "Make the marks".
// Orange = the marks and the spaces (the bottom number); blue = the hops we
// count (the top number); violet = the whole (0 to 1).
// ============================================================================

const LOOK = {
  spaces: { target: "u2-spaces", label: "Watch: From a bar to a line, the spaces", say: "Look here. Count the spaces from 0 to 1." },
  hops: { target: "u2-hops", label: "Watch: From a bar to a line, the hops", say: "Look here. Hop from 0 to the point. Count the hops." },
  write: { target: "u2-write", label: "Watch: From a bar to a line, the fraction", say: "Look here. The spaces give the bottom number. The hops give the top number." },
  marks: { target: "u2-marks", label: "Watch: Count the spaces, not the marks", say: "Look here. Count the spaces, not the marks." },
  past: { target: "u2-past", label: "Watch: Past 1", say: "Look here. Where is 1 on the line?" },
  past1: { target: "u2-past1", label: "Watch: Past 1, more than 1", say: "Look here. Find 1. Is the point past it?" },
  make: { target: "u2-make", label: "Watch: Make the marks", say: "Look here. Cut it in half. Then cut each space into 3." },
};

function Watch() {
  const ex = useMemo(
    () => ({
      bar: lineFrames(4, 1, 3, { fromBar: true }),
      marks: lineFrames(3, 1, 2, { marks: true }),
      past: lineFrames(4, 2, 5, { watch: true }),
      // Round 1 C1-18: the tab makes sixths (half, then each space into 3), the cut the Now you try needs.
      make: makeMarksFrames(6),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="From a bar to a line and Count the spaces, not the marks"
      examples={[
        {
          id: "bar",
          label: "From a bar to a line",
          frames: ex.bar.frames,
          spot: LOOK.spaces.target,
          lookFrom: ex.bar.at.spaces,
          moreSpots: [
            { spot: LOOK.hops.target, lookFrom: ex.bar.at.hops },
            { spot: LOOK.write.target, lookFrom: ex.bar.at.write },
          ],
        },
        { id: "marks", label: "Count the spaces, not the marks", frames: ex.marks.frames, spot: LOOK.marks.target, lookFrom: ex.marks.at.marks },
        { id: "past", label: "Past 1", frames: ex.past.frames, spot: LOOK.past.target, lookFrom: ex.past.at.hops, moreSpots: [{ spot: LOOK.past1.target, lookFrom: ex.past.at.past }] },
        // The tab stops at 1 sixth (the middle mark is not shown; decision 13).
        { id: "make", label: "Make the marks", frames: ex.make.frames.slice(0, ex.make.at.first + 1), spot: LOOK.make.target, lookFrom: ex.make.at.blank + 1 },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list): 4 questions, 10 of 11 answers typed (Q4 gets a typed
// Yes / No follow-up, Mr. Lee 2026-12-05 Q4).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function LineCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => lineFrames(6, 1, 4, { dotShown: true }), []);
  const q2 = useMemo(() => lineFrames(8, 1, 5, { dotShown: true }), []);
  // Round 1 C1-19: eighths, so the Look here (sixths) does not play the same problem.
  const q3 = useMemo(() => makeMarksFrames(8), []);
  const q3p = useMemo(() => placeFrames(8, 3, { letters: true }), []);
  const q4 = useMemo(() => lineFrames(3, 2, 4, { dotShown: true }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How many equal spaces are there from 0 to 1?"
            answer={6}
            tone="b"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hint, from: q1.at.ask, to: q1.at.spaces }, "A number line from 0 to 1 with a point")}
            nudge="Count the spaces between the marks, from 0 to 1."
            why={{ 7: "That counts the marks. Count the spaces between them.", 5: "That counts the marks between 0 and 1. Count the spaces." }}
            showText="Count the spaces: 1, 2, 3, 4, 5, 6. 6 spaces. Each one is 1 sixth."
            praise={
              <>
                Yes! <B>6 equal spaces</B>. Each space is 1 sixth.
              </>
            }
            look={LOOK.spaces}
            then={[
              {
                prompt: (
                  <>
                    How many <A>sixths</A> from 0 to the point?
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: geoPic(q1.frames, { ask: q1.at.spaces, from: q1.at.spaces, to: q1.at.hops }, "The line in sixths"),
                nudge: "Hop from 0 to the point. Count the hops.",
                why: { 5: "Count the hops, not the marks. Start at 0." },
                showText: "Hop from 0: 1, 2, 3, 4. 4 sixths.",
                praise: "Yes! 4 hops. 4 sixths.",
                look: LOOK.hops,
              },
              {
                prompt: "Write the point as a fraction. Top number first.",
                answer: "4/6",
                frac: true,
                picture: geoPic(q1.frames, { ask: q1.at.hops, from: q1.at.hops, to: q1.at.write }, "The line in sixths, 4 hops"),
                nudge: "Bottom: the spaces from 0 to 1. Top: the hops.",
                why: { "6/4": "You switched the numbers. The bottom number tells the spaces from 0 to 1." },
                showText: "6 spaces from 0 to 1: bottom 6. 4 hops: top 4.",
                praise: (
                  <>
                    Yes! The point is <Fr n={4} d={6} />.
                  </>
                ),
                look: LOOK.write,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="How many equal spaces are there from 0 to 1?"
            answer={8}
            tone="b"
            picture={geoPic(q2.frames, { ask: q2.at.ask, hint: q2.at.hint, from: q2.at.ask, to: q2.at.spaces }, "A number line from 0 to 1 with a point")}
            nudge="Count the spaces, not the marks."
            why={{ 9: "That counts the marks. Count the spaces between them.", 7: "That counts the marks between 0 and 1. Count the spaces." }}
            showText="Count the spaces: 1, 2, 3, 4, 5, 6, 7, 8. 8 spaces. Each is 1 eighth."
            praise="Yes! 8 equal spaces. Each is 1 eighth."
            look={LOOK.marks}
            then={[
              {
                prompt: "Write the point as a fraction. Top number first.",
                answer: "5/8",
                frac: true,
                picture: geoPic(q2.frames, { ask: q2.at.spaces, from: q2.at.spaces, to: q2.at.write }, "The line in eighths"),
                nudge: "Hop from 0 to the point. Count the hops.",
                why: { "6/8": "Count the spaces, not the marks.", "8/5": "You switched the numbers. The bottom number tells the spaces from 0 to 1." },
                showText: "Hop from 0: 1, 2, 3, 4, 5. 5 eighths.",
                praise: (
                  <>
                    Yes! The point is <Fr n={5} d={8} />.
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
            n={3}
            prompt="Cut each space in half, 3 times. How many equal spaces?"
            answer={8}
            tone="b"
            picture={geoPic(q3.frames, { ask: q3.at.blank, from: q3.at.blank, to: q3.at.spaces }, "A line from 0 to 1 with no marks")}
            nudge="Cut in half: 2 spaces. Again: 4 spaces. Again: how many?"
            why={{ 9: "9 counts the marks. Count the spaces.", 7: "7 counts the marks between 0 and 1. Count the spaces." }}
            showText="Cut each space in half, 3 times: 2, 4, 8. 8 equal spaces."
            praise="Yes! 8 equal spaces make eighths."
            look={LOOK.make}
            then={[
              {
                prompt: <>How many eighths from 0 to the middle mark?</>,
                answer: 4,
                tone: "a",
                picture: geoPic(q3.frames, { ask: q3.at.spaces, from: q3.at.spaces, to: q3.at.mid }, "The line in eighths"),
                nudge: "Hop from 0 to the middle mark. Count the hops.",
                why: { 1: "That is the first mark. Hop on to the middle.", 5: "Count the hops from 0, not the marks." },
                showText: "Hop from 0: 1, 2, 3, 4. The middle mark is 4 eighths.",
                praise: "Yes! The middle mark is 4 eighths.",
                look: LOOK.hops,
              },
              {
                // Round 1 C1-03: place a given fraction (3.NF.2 "represent").
                prompt: (
                  <>
                    Where does <Fr n={3} d={8} /> go? Tap the letter of its mark.
                  </>
                ),
                answer: "C",
                options: LETTERS.map((l) => ({ id: l, label: l })),
                picture: geoPic(q3p.frames, { ask: q3p.at.ask, hint: q3p.at.hint, from: q3p.at.spaces, to: q3p.at.done }, "The line in eighths, marks A to G"),
                nudge: "Count the spaces from 0. Each space is 1 eighth.",
                why: { B: "That counts 0 as a mark. Count the spaces from 0.", D: "That is 4 eighths. Count the spaces from 0 again." },
                showText: "Hop 3 spaces from 0: 1, 2, 3. 3 eighths goes at mark C.",
                praise: (
                  <>
                    Yes! <Fr n={3} d={8} /> goes at mark C.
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
            prompt="How many thirds from 0 to the point?"
            answer={4}
            tone="a"
            picture={geoPic(q4.frames, { ask: q4.at.ask, hint: q4.at.hint, from: q4.at.spaces, to: q4.at.hops }, "A number line from 0 to 2 with a point")}
            nudge="Each space is 1 third. Hop from 0 to the point."
            why={{ 1: "Start at 0, not at 1.", 5: "Count the hops, not the marks." }}
            showText="Hop from 0: 1, 2, 3, 4. 4 thirds."
            praise="Yes! 4 thirds."
            look={LOOK.past}
            then={[
              {
                prompt: "Write the point as a fraction. Top number first.",
                answer: "4/3",
                frac: true,
                picture: geoPic(q4.frames, { ask: q4.at.hops, from: q4.at.hops, to: q4.at.write }, "The line in thirds, 4 hops"),
                nudge: "Bottom: thirds, 3 spaces in 1 whole. Top: the hops.",
                why: { "3/4": "You switched the numbers. The bottom number tells the spaces in 1 whole.", "1/3": "Count all the hops from 0." },
                showText: "3 spaces in 1 whole: bottom 3. 4 hops: top 4.",
                praise: (
                  <>
                    Yes! <Fr n={4} d={3} />.
                  </>
                ),
                look: LOOK.write,
              },
              {
                prompt: (
                  <>
                    Is <Fr n={4} d={3} /> more than <C>1</C>{QM}
                  </>
                ),
                answer: "yes",
                options: yesNo,
                picture: geoPic(q4.frames, { ask: q4.at.write, from: q4.at.write, to: q4.at.past }, "The line from 0 to 2"),
                nudge: "Find 1 on the line. Is the point past it?",
                why: { no: "Find 1 on the line. The point is past 1." },
                // 2026-12-05: "3 thirds make 1" left out here; the follow-up asks it.
                showText: "Find 1 on the line. The point is past 1. 4 thirds is more than 1.",
                praise: "Yes! 4 thirds is more than 1.",
                look: LOOK.past1,
              },
              {
                // Mr. Lee 2026-12-05 (Q4): the follow-up asks the fact that decides it.
                prompt: (
                  <>
                    How many <B>thirds</B> make <C>1</C>{QM}
                  </>
                ),
                answer: 3,
                tone: "b",
                picture: geoPic(q4.frames, { ask: q4.at.past, hint: q4.at.hint, from: q4.at.hint, to: q4.at.spaces }, "The line from 0 to 2"),
                nudge: "Count the spaces from 0 to 1.",
                why: { 4: "That counts the hops to the point. Count the spaces from 0 to 1.", 6: "That is 0 to 2. Count the spaces from 0 to 1." },
                showText: "Count the spaces from 0 to 1: 1, 2, 3. 3 thirds make 1.",
                praise: "Yes! 3 thirds make 1.",
                look: LOOK.spaces,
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
// EXPLORE: Watch, then "Now you try": make sixths on a blank line.
// ============================================================================

function NowTry() {
  const [fb, setFb] = useState<{ good: boolean; text: string } | null>(null);
  return (
    <div {...lookHereSpot("u2-try")} className="ff-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Make sixths from 0 to 1.
      </ReadAloud>
      <MakeMarks
        onCheck={(s) => {
          const why = marksWhy(6, s);
          setFb(why ? { good: false, text: why } : { good: true, text: "Yes! 6 equal spaces. Each space is 1 sixth." });
        }}
      />
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.good ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {fb.text}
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
      {(introActive || showCheck) && <LineCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const LINE_BUCKETS = ["identify-unit", "identify-nonunit", "partition-then-place", "beyond-one"] as const;
type Bucket = (typeof LINE_BUCKETS)[number];

const fracStep = (n: number, d: number, base: Omit<RatioStep, "kind" | "answer" | "stacked" | "tones">): RatioStep => ({
  ...base,
  kind: "ratio",
  answer: [n, d],
  stacked: true,
  tones: ["a", "b"],
  equivalentHint: `That is the same point, but this line has ${d} spaces in 1 whole. Use ${d} for the bottom number.`,
  diagnose:
    base.diagnose ??
    ((a, b) => (a === d && b === n ? "You switched the numbers. The bottom number tells the spaces in 1 whole." : b === d + 1 ? "That counts the marks. Count the spaces from 0 to 1." : null)),
});

const spacesStep = (d: number, holdMs: number) => ({
  kind: "number" as const,
  prompt: (
    <>
      How many <B>equal spaces</B> are there from 0 to 1?
    </>
  ),
  hint: "Count the spaces between the marks, not the marks.",
  showMe: `Count the spaces: ${nums(d)}.`,
  showMeHoldMs: holdMs,
  explain: `${d} spaces. Each is 1 ${one(d)}.`,
  answer: d,
  tone: "b" as const,
  diagnose: (v: number) => (v === d + 1 ? "That counts the marks. Count the spaces between them." : v === d - 1 ? "That counts the marks between 0 and 1. Count the spaces." : null),
});

/** The point 1 / d. Some draws are words only (a picture on help). */
function unitPointProblem(): Problem {
  const d = pick([...DENOMS]);
  const words = Math.random() < 0.3;
  const f = lineFrames(d, 1, 1, { dotShown: true });
  return {
    title: "Name the first point",
    bucket: "identify-unit",
    story: words ? <>Mia cut a line from 0 to 1 into {many(d)}. A point is at the end of the first space.</> : <>A point is on this number line.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint, from: f.at.ask, to: f.at.spaces }, label: `A number line from 0 to 1 in ${many(d)}`, wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.spaces, from: f.at.spaces, to: f.at.write }, label: `The line in ${many(d)}`, wordFirst: words },
    ]),
    steps: [
      spacesStep(d, playMs(f.frames, f.at.ask, f.at.spaces)),
      fracStep(1, d, {
        prompt: "Write the point as a fraction. Top number first.",
        hint: "Bottom: the spaces from 0 to 1. Top: the hops from 0.",
        showMe: `${d} spaces: bottom ${d}. 1 hop: top 1.`,
        showMeHoldMs: playMs(f.frames, f.at.spaces, f.at.write),
        explain: `1 ${one(d)}.`,
      }),
    ],
    wrapUp: (
      <>
        The point is <Fr n={1} d={d} />: 1 space from 0.
      </>
    ),
  };
}

/** (n, d) with 2 ≤ n ≤ d − 1, d in 3, 4, 6, 8 (round 2 C2-03: "2 hops" was 48%). */
const pointPair = (): [number, number] => {
  // d is 3, 4, 6 or 8 at 15%, 20%, 30%, 35%, then n is even from 2 to d − 1:
  // no bottom number above 35% and no top number (or "how many left") above
  // about 38% (round 2 C2-03; a flat pair list put d = 8 at 46%).
  const u = Math.random();
  const d = u < 0.15 ? 3 : u < 0.35 ? 4 : u < 0.65 ? 6 : 8;
  return [2 + Math.floor(Math.random() * (d - 2)), d];
};

/** The point n / d (0 < n < d). */
function pointProblem(): Problem {
  const [n, d] = pointPair();
  const f = lineFrames(d, 1, n, { dotShown: true });
  return {
    title: "Name the point",
    bucket: "identify-nonunit",
    story: <>A point is on this number line.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint, from: f.at.ask, to: f.at.spaces }, label: `A number line from 0 to 1` },
      { frames: f.frames, plan: { ask: f.at.spaces, from: f.at.spaces, to: f.at.hops }, label: `The line in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.hops, from: f.at.hops, to: f.at.write }, label: `The line in ${many(d)}` },
    ]),
    steps: [
      spacesStep(d, playMs(f.frames, f.at.ask, f.at.spaces)),
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> from 0 to the point?
          </>
        ),
        hint: "Hop from 0 to the point. Count the hops.",
        showMe: `Hop from 0: ${nums(n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.spaces, f.at.hops),
        explain: `${cap(fw(n, d))}.`,
        answer: n,
        tone: "a",
        diagnose: (v) => (v === n + 1 ? "Count the hops, not the marks. Start at 0." : null),
      },
      fracStep(n, d, {
        prompt: "Write the point as a fraction. Top number first.",
        hint: "Bottom: the spaces from 0 to 1. Top: the hops.",
        showMe: `${d} spaces: bottom ${d}. ${n} ${n === 1 ? "hop" : "hops"}: top ${n}.`,
        showMeHoldMs: playMs(f.frames, f.at.hops, f.at.write),
        explain: `${cap(fw(n, d))}.`,
      }),
    ],
    wrapUp: (
      <>
        The point is <Fr n={n} d={d} />: {n} spaces from 0.
      </>
    ),
  };
}

/**
 * Make the marks (the student cuts the line), then place a given fraction on
 * it (round 1 C1-03, 3.NF.2 "represent": tap its mark), then count the marks
 * between 0 and 1 (not the spaces).
 */
function partitionProblem(): Problem {
  const d = pick([3, 4, 6, 8]);
  const n = 1 + Math.floor(Math.random() * (d - 1));
  const f = makeMarksFrames(d);
  const p = placeFrames(d, n);
  const pics = ffSteps([
    { frames: f.frames, plan: { ask: f.at.blank, from: f.at.blank, to: f.at.spaces }, label: "A line from 0 to 1", wordFirst: true },
    { frames: p.frames, plan: { ask: p.at.ask, hint: p.at.hint, from: p.at.spaces, to: p.at.done }, label: `The line in ${many(d)}`, wordFirst: true },
    { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.spaces, done: f.at.cut }, label: `The line in ${many(d)}` },
  ]);
  // Round 3 C3-01 / C3-02: while step 2 is open, its tap line is drawn in the
  // picture box (the hint picture, after a miss, sits above it).
  const slot = makeSlot();
  return {
    title: "Make the marks, then place it",
    bucket: "partition-then-place",
    story: <>Here is a line from 0 to 1 with no marks.</>,
    visual: (done, help) => {
      const pic = pics(done, help);
      if (done !== 1) return pic;
      return (
        <>
          {pic}
          <ToolSlot key="tap" slot={slot} />
        </>
      );
    },
    steps: [
      {
        kind: "custom",
        prompt: (
          <>
            Make <B>{many(d)}</B> from 0 to 1.
          </>
        ),
        hint: `${cap(many(d))}: ${d} equal spaces from 0 to 1. Cut in half or into 3.`,
        showMe: d === 6 ? "Cut it in half. Then cut each space into 3." : d === 3 ? "Cut it into 3." : d === 8 ? "Cut it in half. Cut each space in half. Then do it again." : "Cut it in half. Then cut each space in half.",
        showMeHoldMs: playMs(f.frames, f.at.blank, f.at.spaces),
        explain: `${d} equal spaces.`,
        resultText: `${d} spaces`,
        render: (onDone, onWrong) => (
          <MakeMarks
            onCheck={(s) => {
              const why = marksWhy(d, s);
              if (why) onWrong(why);
              else onDone();
            }}
          />
        ),
      },
      {
        kind: "custom",
        prompt: (
          <>
            Put <Fr n={n} d={d} /> on the line. Tap its mark.
          </>
        ),
        hint: `Count the spaces from 0. Each space is 1 ${one(d)}.`,
        showMe: `Hop from 0: ${nums(n)}. ${cap(fw(n, d))} goes there.`,
        showMeHoldMs: playMs(p.frames, p.at.spaces, p.at.done),
        explain: `${cap(fw(n, d))} is ${n === 1 ? "1 space" : `${n} spaces`} from 0.`,
        resultText: `${n}/${d}`,
        render: (onDone, onWrong) => (
          <InSlot slot={slot}>
            <TapMark
              d={d}
              onCheck={(k) => {
                if (k === n) onDone();
                else onWrong(k === n - 1 ? "That counts 0 as a mark. Count the spaces from 0." : "Not that mark. Count the spaces from 0.");
              }}
            />
          </InSlot>
        ),
      },
      {
        kind: "number",
        prompt: "How many marks are between 0 and 1? Do not count 0 and 1.",
        hint: "Count only the new marks you made.",
        showMe: `${d} spaces have ${d - 1} marks between them.`,
        showMeHoldMs: playMs(f.frames, f.at.cut, f.at.spaces),
        explain: `${d - 1} marks.`,
        answer: d - 1,
        tone: "b",
        diagnose: (v) => (v === d ? "That counts the spaces. Count the marks." : v === d + 1 ? "Do not count 0 and 1." : null),
      },
    ],
    wrapUp: (
      <>
        {d} equal spaces. Each space is <Fr n={1} d={d} />. <Fr n={n} d={d} /> is {n === 1 ? "1 space" : `${n} spaces`} from 0.
      </>
    ),
  };
}

const yn = (yes: boolean) => pictureChoice({ prompt: "", hint: "", explain: "" }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

/** A line from 0 to 2: name the point, then "more than 1?" (half Yes, half No). */
function beyondProblem(): Problem {
  const d = pick([2, 3, 4, 6]);
  const more = Math.random() < 0.5;
  const n = more ? d + 1 + Math.floor(Math.random() * (d - 1)) : 1 + Math.floor(Math.random() * (d - 1));
  const f = lineFrames(d, 2, n, { dotShown: true });
  return {
    title: "Past 1?",
    bucket: "beyond-one",
    story: <>A point is on a number line from 0 to 2.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint, from: f.at.spaces, to: f.at.hops }, label: "A number line from 0 to 2" },
      { frames: f.frames, plan: { ask: f.at.hops, from: f.at.hops, to: f.at.write }, label: `The line in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.write, from: f.at.write, to: f.at.past }, label: `The line in ${many(d)}`, choice: true },
      { frames: f.frames, plan: { ask: f.at.past, hint: f.at.hint, from: f.at.hint, to: f.at.spaces }, label: `The line in ${many(d)}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> from 0 to the point?
          </>
        ),
        hint: `${d} spaces make 1 whole. Hop from 0 and keep counting.`,
        showMe: `Hop from 0: ${nums(n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.spaces, f.at.hops),
        explain: `${cap(fw(n, d))}.`,
        answer: n,
        tone: "a",
        diagnose: (v) => (more && v === n - d ? "Start at 0, not at 1. Count every hop." : v === n + 1 ? "Count the hops, not the marks." : null),
      },
      fracStep(n, d, {
        prompt: "Write the point as a fraction. Top number first.",
        hint: `Bottom: ${d} spaces in 1 whole. Top: the hops.`,
        showMe: `${d} spaces in 1 whole: bottom ${d}. ${n} ${n === 1 ? "hop" : "hops"}: top ${n}.`,
        showMeHoldMs: playMs(f.frames, f.at.hops, f.at.write),
        explain: `${cap(fw(n, d))}.`,
        diagnose: (a, b) => (a === d && b === n ? "You switched the numbers." : b === 2 * d ? "The bottom number tells the spaces in 1 whole. Count them." : null),
      }),
      {
        ...yn(more),
        prompt: (
          <>
            Is <Fr n={n} d={d} /> more than <C>1</C>{QM}
          </>
        ),
        hint: "Find 1 on the line. Is the point past it?",
        showMe: more ? "The point is past 1." : "The point is before 1.",
        showMeHoldMs: playMs(f.frames, f.at.write, f.at.past),
        explain: more ? "Yes. It is past 1." : "No. It is before 1.",
      },
      {
        // Mr. Lee 2026-12-05 (rule page Q4): the follow-up asks the fact that decides it.
        kind: "number",
        prompt: (
          <>
            How many <B>{many(d)}</B> make <C>1</C>{QM}
          </>
        ),
        hint: "Count the spaces from 0 to 1.",
        showMe: `Count the spaces from 0 to 1: ${nums(d)}.`,
        showMeHoldMs: playMs(f.frames, f.at.hint, f.at.spaces),
        explain: `${d} ${many(d)} make 1.`,
        answer: d,
        tone: "b",
        diagnose: (v) => (v === n && n !== d ? "That counts the hops to the point. Count the spaces from 0 to 1." : v === 2 * d ? "That is 0 to 2. Count the spaces from 0 to 1." : null),
      },
    ],
    wrapUp: (
      <>
        <Fr n={n} d={d} /> is {more ? "more" : "less"} than 1. {d} {many(d)} make 1.
      </>
    ),
  };
}

export function lineProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...LINE_BUCKETS]);
  if (bucket === "identify-nonunit") return pointProblem();
  if (bucket === "partition-then-place") return partitionProblem();
  if (bucket === "beyond-one") return beyondProblem();
  return unitPointProblem();
}

function Preview() {
  const f = useMemo(() => lineFrames(4, 1, 3, { dotShown: true }), []);
  return <div className="ff-preview">{still(f.frames, f.at.write, "A number line from 0 to 1, the point 3 fourths")}</div>;
}

export const fractionsOnANumberLine: Unit = {
  id: "fractionsOnANumberLine",
  title: "Fractions on a Number Line",
  goal: "Cut a number line into equal spaces. Find and name a point, like 3 fourths.",
  standard: "3.NF.2a-b",
  keyIdea: (
    <>
      <p>
        Cut the line from 0 to <C>1</C> into <B>equal spaces</B>. The bottom number tells how many spaces.
      </p>
      <p>
        Hop from 0. The <A>top number</A> tells how many hops. Count the spaces, not the marks.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Name the first point", make: () => unitPointProblem(), buckets: ["identify-unit"] },
    { label: "Name the point", make: () => pointProblem(), buckets: ["identify-nonunit"] },
    { label: "Make the marks, then place it", make: () => partitionProblem(), buckets: ["partition-then-place"] },
    { label: "Past 1?", make: () => beyondProblem(), buckets: ["beyond-one"] },
  ],
  requiredBuckets: [...LINE_BUCKETS],
  test: fractionsOnANumberLineTest,
};
