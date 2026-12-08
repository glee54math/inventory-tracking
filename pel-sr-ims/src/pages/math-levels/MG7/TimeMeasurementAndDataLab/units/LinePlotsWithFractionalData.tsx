import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { BuildCheck, CheckSequence, PickCheck, TapBuildInput, TypeCheck } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts, Show, Still } from "../../../shared/anim/StepCheck";
import { pick } from "../../../shared/lib/math";
import { customStep, fractionStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { A, B, C, Fr, Len, inchWord, lenWords, plural } from "../diagrams/kit";
import { InSlot, ToolSlot, makeSlot } from "../../../shared/anim/FractionTools";
import { Cards, measureFrames, plotFrames, plotPlan, plotSpec } from "../diagrams/rulerScenes";
import { YES_NO, anyLength, num, rnd, still, yn } from "./common";
import { linePlotsWithFractionalDataTest } from "./LinePlotsWithFractionalDataTest";

// ============================================================================
// Unit 6 · Line Plots with Fractional Measurement Data (3.MD.4), rebuilt
// 2026-12-06 (Claude's calls, Mr. Lee away). Fractions Foundations is on the
// needs list (decision 2): equal parts, count the fourths, stacked fractions
// typed top number first. Count the fourths past the whole inch; the middle
// mark is 2 fourths, the same as 1 half (decision 10). X's (decision 11).
// Blue = whole inches, orange = fourths, violet = the length or the count.
// ============================================================================

const LOOK = {
  past: { target: "u6-past", label: "Watch: Measure, past which inch", say: "Look here. Line up with 0. Which inch does it go past?" },
  fourths: { target: "u6-fourths", label: "Watch: Measure, count the fourths", say: "Look here. Each inch has 4 equal parts. Count the fourths." },
  half: { target: "u6-half", label: "Watch: Measure, the middle mark", say: "Look here. 2 fourths is the same as 1 half." },
  plot: { target: "u6-plot", label: "Watch: Make a line plot", say: "Look here. Put an X above each length." },
  more: { target: "u6-more", label: "Watch: How many more? How many in all?", say: "Look here. Count the X's above each length." },
};

const WATCH_DATA = [9, 10, 11, 11, 11, 12, 13, 13];

function Watch() {
  const ex = useMemo(
    () => ({
      a: measureFrames(11, { half: true }),
      b: plotFrames(WATCH_DATA, 8, 16, { who: 11 }),
      c: plotFrames(WATCH_DATA, 8, 16, { who: 11, cmp: 13, all: true, quick: true }),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Measure and Make a line plot"
      examples={[
        { id: "a", label: "Measure", frames: ex.a.frames, spot: LOOK.past.target, lookFrom: ex.a.at.past, moreSpots: [{ spot: LOOK.fourths.target, lookFrom: ex.a.at.parts }, { spot: LOOK.half.target, lookFrom: ex.a.at.half }] },
        { id: "b", label: "Make a line plot", frames: ex.b.frames, spot: LOOK.plot.target, lookFrom: ex.b.at.xs },
        { id: "c", label: "How many more? How many in all?", frames: ex.c.frames, spot: LOOK.more.target, lookFrom: ex.c.at.count },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions. 7 of 9 answers typed (and one line plot made).
// ============================================================================

const ringRuler = idStarts("t", "w", "cr", "d", "f");
const ringPlot = idStarts("x", "lb");

// Check numbers differ from the Watch (C1-14): Q2 asks about 2 2/4 (4 crayons; the Watch has 3
// crayons at 2 3/4, round 2), Q3 uses 3 2/4.
const Q2_DATA = [9, 10, 12, 10, 11, 10, 10, 12];
const Q4_DATA = [8, 10, 10, 11, 11, 11, 11, 12, 14, 14];

function PlotCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => measureFrames(13), []);
  const q2p = useMemo(() => plotFrames(Q2_DATA, 8, 14, { who: 10, quick: true }), []);
  const q3 = useMemo(() => measureFrames(14, { half: true }), []);
  const q4 = useMemo(() => plotFrames(Q4_DATA, 8, 16, { who: 11, cmp: 14, all: true, quick: true }), []);
  const spec = useMemo(() => plotSpec(Q2_DATA, 8, 14), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                Which whole <A>inch</A> does the crayon go past?
              </>
            }
            answer={3}
            tone="a"
            // The parts follow the measuring picture's order: past which inch, then equal parts, then
            // the fourths (round 3, C3-42). So a right-answer replay never prints a later answer.
            picture={checkPic(q1.frames, { ask: q1.at.line, from: q1.at.line, to: q1.at.past, ring: ringRuler }, { label: "A crayon on a ruler" })}
            nudge="Find the last whole number the crayon passes."
            why={{ 4: "The crayon does not get to 4.", 13: "Look at the big numbers on the ruler." }}
            showText="The crayon goes past 3. It is not up to 4."
            praise={
              <>
                Yes! Past <A>3</A>.
              </>
            }
            look={LOOK.past}
            then={[
              {
                prompt: (
                  <>
                    How many <B>equal parts</B> are in each inch?
                  </>
                ),
                answer: 4,
                tone: "b",
                picture: checkPic(q1.frames, { ask: q1.at.past, from: q1.at.past, to: q1.at.parts, ring: ringRuler }, { label: "A crayon on a ruler" }),
                nudge: "Count the spaces from one whole number to the next.",
                why: { 3: "That counts the small marks. Count the spaces between them.", 5: "Count the spaces, not the marks." },
                showText: "From 3 to 4: 1, 2, 3, 4 equal parts. Fourths.",
                praise: (
                  <>
                    Yes! <B>4 equal parts</B>: fourths.
                  </>
                ),
                look: LOOK.fourths,
              },
              {
                prompt: "How far past 3? Write the fourths as a fraction. Top number first.",
                answer: "1/4",
                frac: true,
                picture: checkPic(q1.frames, { ask: q1.at.parts, from: q1.at.parts, to: q1.at.name, ring: ringRuler }, { label: "A crayon on a ruler" }),
                nudge: "Count the fourths past 3. The bottom number is 4.",
                why: { "4/1": "You switched the numbers. 4 equal parts: the bottom number is 4.", "2/4": "Count the fourths past 3 again." },
                showText: "1 fourth past 3. The crayon is 3 and 1 fourth inches.",
                praise: (
                  <>
                    Yes! <Fr n={1} d={4} />. The crayon is <C><Len q={13} /> inches</C>.
                  </>
                ),
                look: LOOK.fourths,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <BuildCheck
            n={2}
            prompt="Make a line plot of these crayons. Tap above each length to put an X."
            picture={<Cards data={Q2_DATA} />}
            spec={spec}
            thing="crayons"
            nudge="Put 1 X for each card. Find its length on the line."
            showText="Each card gets 1 X above its length."
            praise={
              <>
                Yes! <C>8</C> X's for 8 crayons.
              </>
            }
            look={LOOK.plot}
            then={[
              {
                prompt: (
                  <>
                    How many crayons are <Len q={10} /> inches long?
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: checkPic(q2p.frames, { ask: q2p.at.xs, from: q2p.at.xs, to: q2p.at.count, ring: ringPlot }, { label: "The line plot" }),
                nudge: "Count the X's above 2 and 2 fourths.",
                why: { 2: "Count the X's above 2 and 2 fourths, not 2 and 3 fourths.", 3: "Count every X above 2 and 2 fourths.", 1: "Look above 2 and 2 fourths. Count every X there." },
                showText: "4 X's above 2 and 2 fourths. 4 crayons.",
                praise: (
                  <>
                    Yes! <C>4</C> crayons.
                  </>
                ),
                look: LOOK.more,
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
                Is <Len q={14} /> the same mark as 3 and <Fr n={1} d={2} />?
              </>
            }
            picture={<Still frames={q3.frames} k={q3.at.name} label="A crayon on a ruler" />}
            showPicture={<Show frames={q3.frames} from={q3.at.name} to={q3.at.half} />}
            options={YES_NO}
            answer="yes"
            why={{ no: "Look at the middle mark. 2 fourths is half the inch." }}
            showText="The middle mark is 2 fourths, the same as 1 half."
            praise="Yes! The same mark."
            look={LOOK.half}
            then={[
              {
                prompt: (
                  <>
                    How many <B>fourths</B> make 1 half?
                  </>
                ),
                answer: 2,
                tone: "b",
                picture: checkPic(q3.frames, { ask: q3.at.half, from: q3.at.parts, to: q3.at.half, ring: ringRuler }, { label: "A crayon on a ruler" }),
                nudge: "Count the fourths from 3 to the middle mark.",
                why: { 1: "Count to the middle mark: 1, 2.", 4: "4 fourths make the whole inch. The middle is half of that." },
                showText: "1, 2 fourths to the middle. 2 fourths make 1 half.",
                praise: (
                  <>
                    Yes! <B>2 fourths</B> make 1 half.
                  </>
                ),
                look: LOOK.half,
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
                How many more crayons are <Len q={11} /> inches long than <Len q={14} /> inches long?
              </>
            }
            answer={2}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.xs, from: q4.at.xs, to: q4.at.more, ring: ringPlot }, { label: "A line plot of crayon lengths" })}
            nudge="Count the X's above each length. Then take away."
            why={{ 6: "Line up the 2 stacks of X's. Count the extra X's.", 4: "4 crayons are 2 and 3 fourths inches long. Take away the other count." }}
            showText="4 X's and 2 X's. 4 − 2 = 2 more."
            praise={
              <>
                Yes! 4 − 2 = <C>2</C> more.
              </>
            }
            look={LOOK.more}
            then={[
              {
                prompt: (
                  <>
                    How many crayons in <C>all</C>?
                  </>
                ),
                answer: 10,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.more, from: q4.at.more, to: q4.at.all, ring: ringPlot }, { label: "A line plot of crayon lengths" }),
                nudge: "Count every X.",
                why: { 6: "Count every X, not only 2 lengths." },
                showText: "Count every X: 10 crayons.",
                praise: (
                  <>
                    Yes! <C>10</C> crayons.
                  </>
                ),
                look: LOOK.more,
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
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <PlotCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const PLOT_BUCKETS = ["measure", "make-plot", "compare", "half-same"] as const;
type Bucket = (typeof PLOT_BUCKETS)[number];

/** Measure: past which inch, how many fourths, the length (whole box + stacked fraction). 3 in 10 words first: the words tell the steps, so only the length is asked (C1-09). */
function measureProblem(): Problem {
  const q = anyLength();
  const w = Math.floor(q / 4);
  const r = q % 4;
  const words = Math.random() < 0.3;
  const f = measureFrames(q);
  const lengthStep = fractionStep(
    {
      prompt: (
        <>
          How long is the crayon? Type the whole inches, then the fourths. Top number first.
        </>
      ),
      hint: `${w} and ${r} ${plural(r, "fourth", "fourths")}.`,
      showMe: `${lenWords(q)} inches.`,
      showMeHoldMs: showMs(f.frames, f.at.count, f.at.name),
      explain: (
        <>
          <Len q={q} /> inches.
        </>
      ),
    },
    q,
    4,
    { mixed: true, diagnose: (num, den) => (num * 4 === (w + 1) * den ? `The crayon does not get to ${w + 1}.` : null) }
  );
  return {
    title: "Measure",
    bucket: "measure",
    story: words ? (
      <>
        A crayon starts at 0. The crayon goes past {w}. It ends {r} {plural(r, "fourth", "fourths")} past {w}.
      </>
    ) : (
      <>How long is the crayon?</>
    ),
    visual: words
      ? planVisual(f.frames, [{ ask: f.at.line, from: f.at.line, to: f.at.name, ring: ringRuler }], { words, label: "A crayon on a ruler" })
      : planVisual(
          f.frames,
          [
            { ask: f.at.line, from: f.at.line, to: f.at.past, ring: ringRuler },
            { ask: f.at.past, from: f.at.past, to: f.at.count, ring: ringRuler },
            { ask: f.at.count, from: f.at.count, to: f.at.name, ring: ringRuler },
          ],
          { label: "A crayon on a ruler" }
        ),
    steps: words
      ? [{ ...lengthStep, hint: `${w} whole inches and ${r} ${plural(r, "fourth", "fourths")}. The bottom number is 4.`, showMeHoldMs: showMs(f.frames, f.at.line, f.at.name) }]
      : [
          num(w, {
            prompt: (
              <>
                Which whole <A>inch</A> does the crayon go past?
              </>
            ),
            hint: "Find the last whole number the crayon passes.",
            showMe: `Past ${w}, not up to ${w + 1}.`,
            showMeHoldMs: showMs(f.frames, f.at.line, f.at.past),
            explain: `Past ${w}.`,
            tone: "a",
            diagnose: (v) => (v === w + 1 ? `The crayon does not get to ${w + 1}.` : null),
          }),
          num(r, {
            prompt: (
              <>
                How many <B>fourths</B> past {w}?
              </>
            ),
            hint: `Each inch has 4 equal parts. Count the parts past ${w}.`,
            showMe: `Count: ${["", "1", "1, 2", "1, 2, 3"][r]}. ${r} ${plural(r, "fourth", "fourths")}.`,
            showMeHoldMs: showMs(f.frames, f.at.past, f.at.count),
            explain: `${r} ${plural(r, "fourth", "fourths")}.`,
            tone: "b",
            diagnose: (v) => (v === q ? `Count only the fourths past ${w}.` : v === r + 1 ? "Count the spaces, not the marks." : null),
          }),
          lengthStep,
        ],
    wrapUp: (
      <>
        The crayon is <C><Len q={q} /> inches</C>.
      </>
    ),
  };
}

/** A hint for a length on a plot with whole-number labels only: start at the whole number, count the marks (C1-06). */
const findHint = (q: number, wholeOnly: boolean) => {
  const w = Math.floor(q / 4);
  const r = q % 4;
  if (!wholeOnly || r === 0) return `Find ${lenWords(q)} on the line.`;
  return `Start at ${w}. Count the marks: ${["", "1 fourth", "1, 2 fourths", "1, 2, 3 fourths"][r]}.`;
};

/** Make a line plot from cards on the tap board, then count one length. Half the plots label whole numbers only, like the Test. */
function makePlotProblem(): Problem {
  const from = pick([4, 8]);
  const to = from + 6;
  const wholeOnly = Math.random() < 0.5;
  const { data, who } = plotPlan(from, to, { lo: 2, hi: 4, others: [3, 3] });
  const spec = plotSpec(data, from, to, wholeOnly);
  const c = data.filter((d) => d === who).length;
  const f = plotFrames(data, from, to, { who, quick: true, wholeOnly });
  const slot = makeSlot();
  return {
    title: "Make a line plot",
    bucket: "make-plot",
    story: <>Make a line plot of these crayons.</>,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.xs },
        { ask: f.at.xs, from: f.at.xs, to: f.at.count, ring: ringPlot },
      ],
      {
        words: true,
        label: "A line plot",
        extra: (i) => (
          <>
            <Cards data={data} />
            {i === 0 && <ToolSlot key="tap" slot={slot} />}
          </>
        ),
      }
    ),
    steps: [
      customStep(
        {
          prompt: <>Tap above each length to put an X. 1 X for each crayon.</>,
          hint: wholeOnly ? "Find each card's length on the line. For a fourth, start at the whole number and count the marks." : "Find each card's length on the line. Put 1 X above it.",
          showMe: "Each card gets 1 X above its length.",
          showMeHoldMs: showMs(f.frames, f.at.ask, f.at.xs),
          explain: `${data.length} X's for ${data.length} crayons.`,
        },
        (onDone, onWrong, onEdit) => (
          <InSlot slot={slot}>
            <TapBuildInput spec={spec} thing="crayons" onDone={onDone} onWrong={onWrong} onEdit={onEdit} />
          </InSlot>
        ),
        "line plot made"
      ),
      num(c, {
        prompt: (
          <>
            How many crayons are <Len q={who} /> {inchWord(who)} long?
          </>
        ),
        hint: `${findHint(who, wholeOnly)} Count the X's above it.`,
        showMe: `${c} ${plural(c, "X", "X's")}.`,
        showMeHoldMs: showMs(f.frames, f.at.xs, f.at.count),
        explain: `${c} ${plural(c, "crayon", "crayons")}.`,
        tone: "c",
      }),
    ],
    wrapUp: (
      <>
        <C>{c}</C> {c === 1 ? "crayon is" : "crayons are"} <Len q={who} /> {inchWord(who)} long.
      </>
    ),
  };
}

/** Read a line plot: how many more at one length than another, then in all. Counts are chosen (C1-07). */
function comparePlotProblem(): Problem {
  const from = pick([4, 8]);
  const to = from + 8;
  const wholeOnly = Math.random() < 0.5;
  const { data, who: a, cmp: b } = plotPlan(from, to, { cmp: true, others: [2, 4] });
  const ca = data.filter((d) => d === a).length;
  const cb = data.filter((d) => d === b).length;
  const f = plotFrames(data, from, to, { who: a, cmp: b, all: true, quick: true, wholeOnly });
  return {
    title: "How many more? How many in all?",
    bucket: "compare",
    story: <>Read the line plot of crayon lengths.</>,
    visual: planVisual(f.frames, [
      { ask: f.at.xs, from: f.at.xs, to: f.at.count, ring: ringPlot },
      { ask: f.at.count, from: f.at.count, to: f.at.cmp, ring: ringPlot },
      { ask: f.at.cmp, from: f.at.cmp, to: f.at.more, ring: ringPlot },
      { ask: f.at.more, from: f.at.more, to: f.at.all, ring: ringPlot },
    ], { label: "A line plot" }),
    steps: [
      num(ca, { prompt: <>How many crayons are <Len q={a} /> {inchWord(a)} long?</>, hint: `${findHint(a, wholeOnly)} Count the X's above it.`, showMe: `${ca} ${plural(ca, "X", "X's")}.`, showMeHoldMs: showMs(f.frames, f.at.xs, f.at.count), explain: `${ca}.`, tone: "c" }),
      num(cb, { prompt: <>How many crayons are <Len q={b} /> {inchWord(b)} long?</>, hint: `${findHint(b, wholeOnly)} Count the X's above it.`, showMe: `${cb} ${plural(cb, "X", "X's")}.`, showMeHoldMs: showMs(f.frames, f.at.count, f.at.cmp), explain: `${cb}.`, tone: "c" }),
      num(ca - cb, {
        prompt: (
          <>
            How many <C>more</C> crayons are <Len q={a} /> {inchWord(a)} long than <Len q={b} /> {inchWord(b)} long?
          </>
        ),
        hint: `Line up the 2 stacks of X's. Count the extra X's: ${ca} − ${cb}.`,
        showMe: `${ca} − ${cb} = ${ca - cb}.`,
        showMeHoldMs: showMs(f.frames, f.at.cmp, f.at.more),
        explain: `${ca - cb} more.`,
        tone: "c",
        diagnose: (v) => (v === ca + cb ? "Line up the 2 stacks of X's. Count the extra X's." : null),
      }),
      num(data.length, {
        prompt: <>How many crayons in <C>all</C>?</>,
        hint: "Count every X.",
        showMe: `${data.length} X's.`,
        showMeHoldMs: showMs(f.frames, f.at.more, f.at.all),
        explain: `${data.length} crayons.`,
        tone: "c",
        diagnose: (v) => (v === ca + cb ? "Count every X, not only 2 lengths." : null),
      }),
    ],
    wrapUp: (
      <>
        {ca} − {cb} = <C>{ca - cb}</C> more. <C>{data.length}</C> crayons in all.
      </>
    ),
  };
}

/**
 * The crayon on the ruler, no length printed (C1-02): "Is the crayon w and 1/2 inches long?"
 * (Yes when it ends on the middle mark, half the time), then "How long is the crayon?"
 * (whole + fourths), a number the claim does not say.
 */
function halfProblem(): Problem {
  const yes = Math.random() < 0.5;
  const w = rnd(1, 4);
  const r = yes ? 2 : pick([1, 3]);
  const q = 4 * w + r;
  const f = measureFrames(q, { half: true });
  // The Yes/No picture lights the middle mark only; no fourths counted, no length (round 3, English note).
  const fm = measureFrames(q, { mid: true });
  return {
    title: "On the middle mark?",
    bucket: "half-same",
    story: <>A crayon starts at 0 on a ruler.</>,
    visual: planVisual(f.frames, [
      // Both start on the ask picture (round 3, C3-43).
      { frames: fm.frames, ask: fm.at.line, from: fm.at.line, to: fm.at.midEnd, ring: ringRuler, playOnMiss: true },
      { ask: f.at.line, from: f.at.line, to: f.at.half, ring: ringRuler },
    ], { label: "A crayon on a ruler" }),
    steps: [
      {
        ...yn(
          yes,
          <>
            Is the crayon {w} and <Fr n={1} d={2} /> inches long?
          </>,
          // Says only whether the claim holds: the follow-up asks the length (round 2, C2-28).
          yes ? "Yes. It ends on the middle mark." : "Right! It does not end on the middle mark.",
          `Find the middle mark between ${w} and ${w + 1}. Does the crayon end there?`
        ),
        showMe: yes ? "The crayon ends on the middle mark. 1 half is 2 fourths." : "The crayon does not end on the middle mark.",
        showMeHoldMs: showMs(fm.frames, fm.at.line, fm.at.midEnd),
      },
      fractionStep(
        {
          prompt: <>How long is the crayon? Type the whole inches, then how many fourths.</>,
          hint: `Count the fourths past ${w}. 1 half is 2 fourths.`,
          showMe: `Past ${w}, then ${r} ${plural(r, "fourth", "fourths")}: ${lenWords(q)} inches.${yes ? " 1 half is 2 fourths." : ""}`,
          showMeHoldMs: showMs(f.frames, f.at.line, f.at.half),
          explain: (
            <>
              <Len q={q} /> inches.
            </>
          ),
        },
        q,
        4,
        // The bottom number is printed (4), so a Yes is typed in fourths (2 2/4), not copied from the claim (C1-02).
        { mixed: true, den: 4, diagnose: (num, den) => (num * 4 === (4 * w + 2) * den && !yes ? "That is the middle mark. Count the fourths again." : null) }
      ),
    ],
    wrapUp: (
      <>
        {yes ? (
          <>
            <Len q={q} /> is the same mark as {w} and <Fr n={1} d={2} />.
          </>
        ) : (
          <>
            The crayon is <Len q={q} /> inches. The middle mark is <Len q={4 * w + 2} />.
          </>
        )}
      </>
    ),
  };
}

export function plotProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...PLOT_BUCKETS]);
  if (bucket === "make-plot") return makePlotProblem();
  if (bucket === "compare") return comparePlotProblem();
  if (bucket === "half-same") return halfProblem();
  return measureProblem();
}

function Preview() {
  const f = useMemo(() => plotFrames(WATCH_DATA, 8, 16, { quick: true }), []);
  return <div className="tmd-preview">{still(f.frames, f.at.xs, "A line plot of crayon lengths")}</div>;
}

export const linePlotsWithFractionalData: Unit = {
  id: "linePlotsWithFractionalData",
  title: "Measure to a Fourth Inch, Then Make a Line Plot",
  goal: "Measure to the closest fourth inch. Show the lengths on a line plot and read it.",
  standard: "3.MD.4",
  keyIdea: (
    <>
      <p>
        Line up the end of the crayon with 0. Find the last whole <A>inch</A> it passes. Then count the <B>fourths</B> past it.
      </p>
      <p>Put 1 X above each length. The middle mark is 2 fourths, the same as 1 half.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Measure", make: () => measureProblem(), buckets: ["measure"] },
    { label: "Make a line plot", make: () => makePlotProblem(), buckets: ["make-plot"] },
    { label: "How many more? How many in all?", make: () => comparePlotProblem(), buckets: ["compare"] },
    { label: "On the middle mark?", make: () => halfProblem(), buckets: ["half-same"] },
  ],
  requiredBuckets: [...PLOT_BUCKETS],
  test: linePlotsWithFractionalDataTest,
};
