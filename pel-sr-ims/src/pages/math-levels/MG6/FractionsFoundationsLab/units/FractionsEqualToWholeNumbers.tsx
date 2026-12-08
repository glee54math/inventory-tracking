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
import { landOnEnd, lineWholesFrames, overOneFrames, wholeOrNotDraw, wholesFrames } from "../diagrams/scenes3";
import { ffSteps } from "../diagrams/practice";
import { Shade } from "../../../shared/anim/FractionTools";
import { fractionsEqualToWholeNumbersTest } from "./FractionsEqualToWholeNumbersTest";

// ============================================================================
// Unit 3 · Fractions Equal to Whole Numbers (3.NF.3c), built 2026-12-05 from
// the approved mockup. Watch pair: "4 fourths make 1 whole" and "6 thirds
// make 2 wholes"; tabs "Not a whole number" and "Write 3 as a fraction"
// (decision 6: 3 = 3 over 1). Words: "fills whole bars, no parts left over"
// (no "multiple", no "divides evenly": curriculum fix). Violet = the wholes.
// ============================================================================

const LOOK = {
  count: { target: "u3-count", label: "Watch: 4 fourths make 1 whole", say: "Look here. Count the parts until the whole bar is blue." },
  wholes: { target: "u3-wholes", label: "Watch: 6 thirds make 2 wholes", say: "Look here. Each full bar is 1 whole. Count on into the next bar." },
  line: { target: "u3-line", label: "Watch: 4 fourths make 1 whole, the number line", say: "Look here. Hop on the line. Where do you land?" },
  notWhole: { target: "u3-notwhole", label: "Watch: Not a whole number", say: "Look here. Are any parts left over?" },
  over1: { target: "u3-over1", label: "Watch: Write 3 as a fraction", say: "Look here. Each whole is 1 part." },
  cut: { target: "u3-cut", label: "Watch: Write 3 as a fraction, cut in half", say: "Look here. Cut each whole. Count all the parts." },
};

function Watch() {
  const ex = useMemo(
    () => ({
      one: wholesFrames(4, 1, 4, { watch: true, line: true, wholeWord: true }),
      two: wholesFrames(3, 2, 6, { watch: true }),
      not: wholesFrames(4, 2, 5, { watch: true, line: true }),
      three: overOneFrames(3, 2),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="4 fourths make 1 whole and 6 thirds make 2 wholes"
      examples={[
        {
          id: "one",
          label: "4 fourths make 1 whole",
          frames: ex.one.frames,
          spot: LOOK.count.target,
          lookFrom: ex.one.at.count,
          moreSpots: [{ spot: LOOK.line.target, lookFrom: ex.one.at.line }],
        },
        { id: "two", label: "6 thirds make 2 wholes", frames: ex.two.frames, spot: LOOK.wholes.target, lookFrom: ex.two.at.count },
        { id: "not", label: "Not a whole number", frames: ex.not.frames, spot: LOOK.notWhole.target, lookFrom: ex.not.at.wholes },
        {
          id: "three",
          label: "Write 3 as a fraction",
          frames: ex.three.frames,
          spot: LOOK.over1.target,
          lookFrom: ex.three.at.count,
          moreSpots: [{ spot: LOOK.cut.target, lookFrom: ex.three.at.cut }],
        },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list): 4 questions, 9 of 11 answers typed (Q2 gets a typed
// Yes / No follow-up, Mr. Lee 2026-12-05 Q4; Q3 already had one). Q4 uses 4
// wholes (the Watch tab shows 3; decision 13 keeps the Check off it).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function WholesCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => wholesFrames(6, 1, 6), []);
  const q2 = useMemo(() => wholesFrames(4, 2, 8, { line: true }), []);
  const q3 = useMemo(() => wholesFrames(6, 2, 7), []);
  const q4 = useMemo(() => overOneFrames(4, 2), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <A>sixths</A> are blue?
              </>
            }
            answer={6}
            tone="a"
            picture={geoPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.count }, "A bar in sixths, all blue")}
            nudge="Count each blue part once."
            showText="Count the sixths: 1, 2, 3, 4, 5, 6."
            praise="Yes! 6 sixths."
            look={LOOK.count}
            then={[
              {
                prompt: "Write the blue part as a fraction. Top number first.",
                answer: "6/6",
                frac: true,
                // Round 3 C3-03: the show-it (and its replay on a right answer) is the count of 6 parts,
                // so "6 sixths fill 1 whole bar" is not said just before step 3 asks it.
                picture: geoPic(q1.frames, { ask: q1.at.count, from: q1.at.ask, to: q1.at.count }, "The bar in sixths"),
                nudge: "Bottom: the equal parts. Top: the blue parts.",
                why: { "1/6": "Count all the blue parts.", "6/1": "The bottom number tells the equal parts. Count them." },
                showText: "6 equal parts, 6 blue: 6 sixths.",
                look: LOOK.count,
                praise: (
                  <>
                    Yes! <Fr n={6} d={6} />.
                  </>
                ),
              },
              {
                prompt: (
                  <>
                    What whole number is the same as <Fr n={6} d={6} />{QM}
                  </>
                ),
                answer: 1,
                tone: "c",
                // Round 2 C2-02: asked on the counted bar; the "1 whole" ring is help after a miss.
                picture: geoPic(q1.frames, { ask: q1.at.count, hint: q1.at.wholes, from: q1.at.count, to: q1.at.eq }, "The bar, all blue"),
                nudge: "How many whole bars are blue?",
                why: { 6: "6 counts the parts. How many whole bars are blue?", 0: "The whole bar is blue." },
                showText: "6 sixths fill 1 whole bar. 6 sixths = 1.",
                praise: (
                  <>
                    Yes! <Fr n={6} d={6} /> = <C>1</C>.
                  </>
                ),
                look: LOOK.count,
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
                How many <A>fourths</A> are blue?
              </>
            }
            answer={8}
            tone="a"
            picture={geoPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.count }, "2 bars in fourths, all blue")}
            nudge="Count across both bars. Keep counting into the next bar."
            why={{ 4: "That is 1 bar. Count on into the next bar." }}
            showText="Count: 1, 2, 3, 4, then 5, 6, 7, 8. 8 fourths."
            praise="Yes! 8 fourths."
            look={LOOK.wholes}
            then={[
              {
                prompt: (
                  <>
                    How many <C>whole bars</C> are blue?
                  </>
                ),
                answer: 2,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.count, from: q2.at.count, to: q2.at.wholes }, "2 bars in fourths"),
                // 2026-12-05: "4 fourths fill 1 bar" moved to the follow-up (step 4), which asks it.
                nudge: "Each full bar is 1 whole. Count the full bars.",
                why: { 8: "8 counts the parts. How many full bars?" },
                showText: "Count the full bars: 1, 2. 8 fourths fill 2 bars.",
                praise: "Yes! 2 wholes.",
                look: LOOK.wholes,
              },
              {
                prompt: (
                  <>
                    Are <Fr n={8} d={4} /> and <C>2</C> at the same point on the line?
                  </>
                ),
                answer: "yes",
                options: yesNo,
                // Round 3 C3-05: asked with the number line on screen (dot at 0, no hops yet).
                picture: geoPic(q2.frames, { ask: q2.at.lineAsk, from: q2.at.lineAsk, to: q2.at.eq }, "2 bars and a number line"),
                nudge: "Hop 8 fourths on the line. Where do you land?",
                why: { no: "Hop 8 fourths from 0. You land on 2." },
                showText: "Hop 8 fourths. You land on 2. 8 fourths = 2.",
                look: LOOK.line,
                praise: (
                  <>
                    Yes! <Fr n={8} d={4} /> = 2. Same point, same number.
                  </>
                ),
              },
              {
                // Mr. Lee 2026-12-05 (Q4): the follow-up asks the fact that decides it.
                prompt: (
                  <>
                    How many <A>fourths</A> make <C>1</C>{QM}
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: geoPic(q2.frames, { ask: q2.at.eq, hint: q2.at.wholes, from: q2.at.count, to: q2.at.wholes }, "2 bars in fourths"),
                nudge: "Look at 1 whole bar. Count its fourths.",
                why: { 8: "8 fourths make 2. How many fill 1 bar?", 2: "2 counts the wholes. Count the fourths in 1 bar." },
                showText: "4 fourths fill 1 whole bar. 4 fourths = 1.",
                praise: "Yes! 4 fourths = 1. So 8 fourths = 2.",
                look: LOOK.wholes,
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
                <Fr n={7} d={6} /> is blue. Is <Fr n={7} d={6} /> a whole number?
              </>
            }
            options={yesNo}
            answer="no"
            picture={() => still(q3.frames, q3.at.ask, "2 bars in sixths, 7 blue")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.wholes} />}
            why={{ yes: "Look at the second bar. Is it full?" }}
            showText="7 sixths fill 1 bar and 1 more part. It is not a whole number."
            praise="Right! 1 part is left over. It is not a whole number."
            look={LOOK.notWhole}
            then={[
              {
                prompt: (
                  <>
                    How many more <A>sixths</A> make 2 wholes?
                  </>
                ),
                answer: 5,
                tone: "a",
                picture: geoPic(q3.frames, { ask: q3.at.wholes, from: q3.at.eq, to: q3.at.rest }, "2 bars in sixths, 7 blue"),
                nudge: "Count the white parts in the second bar.",
                why: { 6: "The second bar has 1 blue part already.", 12: "12 sixths make 2 wholes. How many more?" },
                showText: "Fill the second bar: 1, 2, 3, 4, 5. 5 more sixths.",
                look: LOOK.notWhole,
                praise: "Yes! 5 more sixths. Then 12 sixths = 2.",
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
                Here are 4 wholes. Each whole is 1 part. 4 = <Fr n="?" d={1} />. What is the top number?
              </>
            }
            answer={4}
            tone="a"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.over1 }, "4 whole bars")}
            nudge="Count the wholes. Each one is 1 part."
            why={{ 1: "1 is the bottom number. Count the wholes for the top." }}
            showText="Count the wholes: 1, 2, 3, 4. 4 is 4 over 1."
            praise={
              <>
                Yes! 4 = <Fr n={4} d={1} />.
              </>
            }
            look={LOOK.over1}
            then={[
              {
                prompt: (
                  <>
                    Cut each whole in half. 4 = <Fr n="?" d={2} />. What is the top number?
                  </>
                ),
                answer: 8,
                tone: "a",
                picture: geoPic(q4.frames, { ask: q4.at.over1, from: q4.at.cut, to: q4.at.eq2 }, "4 wholes, cut in half"),
                nudge: "Count all the halves.",
                why: { 4: "That counts the wholes. Count the halves.", 2: "2 is the bottom number. Count the halves." },
                showText: "Count the halves: 1 to 8. 8 halves make 4 wholes.",
                praise: (
                  <>
                    Yes! 4 = <Fr n={8} d={2} />.
                  </>
                ),
                look: LOOK.cut,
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
// EXPLORE: Watch, then "Now you try": shade fourths to make 2 wholes.
// ============================================================================

function NowTry() {
  const [fb, setFb] = useState<{ good: boolean; text: string } | null>(null);
  return (
    <div {...lookHereSpot("u3-try")} className="ff-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Shade fourths to fill 2 whole bars. No parts left over.
      </ReadAloud>
      <Shade
        ds={[4]}
        bars={3}
        onCheck={(_d, n, on) => {
          const full = [0, 1, 2].filter((b) => on.slice(b * 4, b * 4 + 4).every(Boolean)).length;
          const left = n - full * 4;
          if (full === 2 && left === 0) setFb({ good: true, text: "Yes! 8 fourths fill 2 whole bars. 8 fourths = 2." });
          else if (left > 0) setFb({ good: false, text: "Some parts are left over. Fill whole bars." });
          else setFb({ good: false, text: `You filled ${full} ${full === 1 ? "bar" : "bars"}. Fill 2 whole bars.` });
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
      {(introActive || showCheck) && <WholesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const WHOLES_BUCKETS = ["selfequal", "wholemultiple", "wholeline", "writewhole", "trap-notwhole"] as const;
type Bucket = (typeof WHOLES_BUCKETS)[number];

/** 1 whole bar all blue: count, write d / d, then how many make 2 wholes (counting on). */
function selfEqualProblem(): Problem {
  const d = pick([2, 3, 4, 6, 8]);
  const f = wholesFrames(d, 1, d);
  // Round 1 C1-21: step 3 has its own picture of 2 bars (the first full), counting on into the 2nd.
  const f2 = wholesFrames(d, 2, 2 * d, { watch: true, given: d });
  return {
    title: "Fill 1 whole",
    bucket: "selfequal",
    story: <>This bar is 1 whole. All its parts are blue.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count }, label: `A bar in ${many(d)}, all blue` },
      { frames: f.frames, plan: { ask: f.at.count, from: f.at.count, to: f.at.eq }, label: `The bar in ${many(d)}` },
      { frames: f2.frames, plan: { ask: f2.at.ask, from: f2.at.ask, to: f2.at.wholes }, label: `2 bars in ${many(d)}, the first one blue`, wordFirst: true },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> are blue?
          </>
        ),
        hint: "Count each blue part once.",
        showMe: `Count: ${nums(d)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${cap(fw(d, d))}.`,
        answer: d,
        tone: "a",
      },
      {
        kind: "ratio",
        prompt: "Write the blue part as a fraction. Top number first.",
        hint: "Bottom: the equal parts. Top: the blue parts.",
        showMe: `${d} equal parts, ${d} blue. It fills 1 whole.`,
        showMeHoldMs: playMs(f.frames, f.at.count, f.at.eq),
        explain: `${cap(fw(d, d))} = 1.`,
        answer: [d, d],
        stacked: true,
        tones: ["a", "b"],
        diagnose: (_a, b) => (b === 1 ? "The bottom number tells the equal parts. Count them." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> make 2 wholes?
          </>
        ),
        hint: `${cap(fw(d, d))} make 1 whole. Count on into a 2nd bar.`,
        showMe: `${d} ${many(d)} make 1 whole. Count on into the 2nd bar: ${nums(2 * d, d + 1)}.`,
        showMeHoldMs: playMs(f2.frames, f2.at.ask, f2.at.wholes),
        explain: `${2 * d} ${many(d)}.`,
        answer: 2 * d,
        tone: "a",
        diagnose: (v) => (v === d ? "That is 1 whole. Count on into a 2nd bar." : v === 2 ? "2 counts the wholes. How many parts?" : null),
      },
    ],
    wrapUp: (
      <>
        <Fr n={d} d={d} /> = <C>1</C>. <Fr n={2 * d} d={d} /> = <C>2</C>.
      </>
    ),
  };
}

/**
 * kd / d = k. About half the draws have no picture and no story (round 1
 * C1-08: the Test asks "12 over 3 = ?" bare; k up to 4); the rest show k whole
 * bars all blue: count across the bars, then the whole number.
 */
function wholeMultipleProblem(): Problem {
  const words = Math.random() < 0.5;
  const k = words ? pick([1, 2, 3, 4]) : pick([1, 2, 2, 3, 3]);
  const d = pick(k >= 3 ? [2, 3, 4] : [2, 3, 4, 6]);
  const f = wholesFrames(d, k, k * d, { line: !words && Math.random() < 0.5 });
  const wholeStep = {
    kind: "number" as const,
    prompt: words ? (
      <>
        <Fr n={k * d} d={d} /> = ?
      </>
    ) : (
      <>
        What whole number is the same as <Fr n={k * d} d={d} />{QM}
      </>
    ),
    hint: words ? `Count a whole at a time: ${Array.from({ length: Math.min(k, 2) }, (_, i) => (i + 1) * d).join(", ")}, and keep going.` : `${cap(fw(d, d))} fill 1 bar. How many full bars?`,
    showMe: `${cap(fw(k * d, d))} fill ${k} whole ${k === 1 ? "bar" : "bars"}.`,
    showMeHoldMs: playMs(f.frames, f.at.count, f.at.eq),
    explain: `${cap(fw(k * d, d))} = ${k}.`,
    answer: k,
    tone: "c" as const,
    diagnose: (v: number) => (v === k * d ? "That counts the parts. How many full bars?" : v === d ? `${d} is the bottom number. Count the full bars.` : null),
  };
  if (words)
    return {
      title: "Count the wholes",
      bucket: "wholemultiple",
      story: (
        <>
          There are some bars. Each bar is 1 whole, cut into {many(d)}. All the parts are blue: <Fr n={k * d} d={d} />.
        </>
      ),
      visual: ffSteps([
        { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.wholes, from: f.at.ask, to: f.at.wholes }, label: `Bars in ${many(d)}`, wordFirst: true },
        { frames: f.frames, plan: { ask: f.at.wholes, from: f.at.count, to: f.at.eq }, label: `${k} ${k === 1 ? "bar" : "bars"} in ${many(d)}`, wordFirst: true },
      ]),
      steps: [
        {
          kind: "number",
          prompt: (
            <>
              How many <A>{many(d)}</A> make 1 whole?
            </>
          ),
          hint: `The bottom number tells how many ${many(d)} make 1 whole.`,
          showMe: `${d} ${many(d)} make 1 whole.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.wholes),
          explain: `${d} ${many(d)}.`,
          answer: d,
          tone: "b",
        },
        wholeStep,
      ],
      wrapUp: (
        <>
          <Fr n={k * d} d={d} /> fills {k} whole {k === 1 ? "bar" : "bars"}, no parts left over. <Fr n={k * d} d={d} /> = <C>{k}</C>.
        </>
      ),
    };
  return {
    title: "Count the wholes",
    bucket: "wholemultiple",
    story: (
      <>
        Each bar is <C>1 whole</C>, cut into {many(d)}.
      </>
    ),
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count }, label: `${k} ${k === 1 ? "bar" : "bars"} in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.count, from: f.at.count, to: f.at.eq }, label: `${k} ${k === 1 ? "bar" : "bars"} in ${many(d)}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> are blue?
          </>
        ),
        hint: "Count across all the bars. Keep counting into the next bar.",
        showMe: `Count: ${nums(k * d)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${cap(fw(k * d, d))}.`,
        answer: k * d,
        tone: "a",
        diagnose: (v) => (k > 1 && v === d ? "That is 1 bar. Count on into the next bar." : null),
      },
      wholeStep,
    ],
    wrapUp: (
      <>
        <Fr n={k * d} d={d} /> fills {k} whole {k === 1 ? "bar" : "bars"}, no parts left over. <Fr n={k * d} d={d} /> = <C>{k}</C>.
      </>
    ),
  };
}

/**
 * On the number line (round 1 C1-09, 3.NF.3c "locate 4/4 and 1 at the same
 * point"): hop kd d-ths and say the whole number you land on; then the other
 * way, how many d-ths from 0 to the next whole number.
 */
function wholeLineProblem(): Problem {
  const d = pick([2, 3, 4]);
  const k = pick(d === 4 ? [1, 2] : [1, 2, 3]);
  // Round 2 C2-01: the line runs 1 or 2 wholes past k, so the end does not give the answer.
  const wn = landOnEnd(d, k);
  const f = lineWholesFrames(d, k, wn);
  const kd = k * d;
  const nd = (k + 1) * d;
  return {
    title: "Land on a whole number",
    bucket: "wholeline",
    story: <>Here is a number line in {many(d)}.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint, from: f.at.ask, to: f.at.land }, label: `A number line from 0 to ${wn} in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.land, from: f.at.land, to: f.at.next }, label: `A number line from 0 to ${wn} in ${many(d)}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            Hop <Fr n={kd} d={d} /> from 0. Which whole number do you land on?
          </>
        ),
        hint: `${cap(fw(d, d))} make 1 whole. Count a whole at a time.`,
        showMe: `Hop ${fw(kd, d)}: ${nums(kd)}. You land on ${k}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.land),
        explain: `${cap(fw(kd, d))} = ${k}. Same point.`,
        answer: k,
        tone: "c",
        diagnose: (v) => (v === kd ? "That counts the hops. Which whole number do you land on?" : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> from 0 to <C>{k + 1}</C>{QM}
          </>
        ),
        hint: `You are at ${k}. Keep hopping to ${k + 1}. Count every hop from 0.`,
        showMe: `Keep hopping: ${nums(nd, kd + 1)}. ${cap(fw(nd, d))} = ${k + 1}.`,
        showMeHoldMs: playMs(f.frames, f.at.land, f.at.next),
        explain: `${cap(fw(nd, d))}.`,
        answer: nd,
        tone: "a",
        diagnose: (v) => (v === d ? "That counts the hops in 1 whole. Count from 0." : v === k + 1 ? `${k + 1} is the whole number. How many ${many(d)}?` : null),
      },
    ],
    wrapUp: (
      <>
        <Fr n={kd} d={d} /> and <C>{k}</C> are the same point. <Fr n={nd} d={d} /> = <C>{k + 1}</C>.
      </>
    ),
  };
}

/**
 * Write a whole number as a fraction (round 1 C1-11 / E1-14: the story never
 * prints the count of wholes to copy).
 *   - About 1 in 3: over 1, no picture (the Test asks "5 = ? over 1" bare),
 *     then cut each whole in half (2w: a step that needs work).
 *   - The rest: over 2, 3 or 4. Picture draws: count the wholes in the
 *     picture, then w = ? over k. Words draws (they print w): only
 *     w = ? over k.
 */
function writeWholeProblem(): Problem {
  const w = pick([2, 3, 4, 5]);
  const overOne = Math.random() < 0.34;
  const k = overOne ? 2 : pick(w >= 4 ? [2] : [2, 3, 4]);
  const f = overOneFrames(w, k);
  const top = w * k;
  const cutW = k === 2 ? "in half" : `into ${k} equal parts`;
  const topStep = {
    kind: "number" as const,
    prompt: (
      <>
        {overOne ? "Cut each whole in half. " : ""}
        {w} = <Fr n="?" d={k} />. What is the top number?
      </>
    ),
    hint: `Each whole has ${k} parts. Count all the parts.`,
    showMe: `Count all the ${many(k)}: ${nums(top)}.`,
    showMeHoldMs: playMs(f.frames, f.at.cut, f.at.eq2),
    explain: `${w} = ${fw(top, k)}.`,
    answer: top,
    tone: "a" as const,
    overDen: k,
    diagnose: (v: number) => (v === w ? `That counts the wholes. Count the ${many(k)}.` : v === k ? "That is the bottom number. Count the parts for the top." : null),
  };
  if (overOne)
    return {
      title: "Write a whole number as a fraction",
      bucket: "writewhole",
      story: <>Write {w} as a fraction.</>,
      visual: ffSteps([
        { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.over1 }, label: `${w} whole bars`, wordFirst: true },
        { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.eq2 }, label: `${w} whole bars, cut in half`, wordFirst: true },
      ]),
      steps: [
        {
          kind: "number",
          prompt: (
            <>
              {w} = <Fr n="?" d={1} />. What is the top number?
            </>
          ),
          hint: "Each whole is 1 part. How many parts?",
          showMe: `Each whole is 1 part. ${w} wholes are ${w} parts: ${w} over 1.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.over1),
          explain: `${w} = ${w} over 1.`,
          answer: w,
          tone: "a",
          overDen: 1,
          diagnose: (v) => (v === 1 ? "1 is the bottom number. Count the wholes for the top." : null),
        },
        topStep,
      ],
      wrapUp: (
        <>
          {w} = <Fr n={w} d={1} /> = <Fr n={top} d={2} />.
        </>
      ),
    };
  const words = Math.random() < 0.3;
  return {
    title: "Write a whole number as a fraction",
    bucket: "writewhole",
    story: words ? (
      <>
        Here are {w} whole bars. Cut each whole {cutW}.
      </>
    ) : (
      <>
        Here are some whole bars. Each bar is 1 whole. Cut each whole {cutW}.
      </>
    ),
    visual: ffSteps(
      words
        ? [{ frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.eq2 }, label: `${w} whole bars, each cut ${cutW}`, wordFirst: true }]
        : [
            { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count }, label: "Some whole bars" },
            { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.eq2 }, label: `The bars, each cut ${cutW}` },
          ]
    ),
    // Words draws print the count of wholes (they need it), so they start at
    // "w = ? over k" (E1-14): no step copies a printed number.
    steps: words
      ? [topStep]
      : [
          {
            kind: "number",
            prompt: "How many wholes?",
            hint: "Count the bars.",
            showMe: `Count the wholes: ${nums(w)}.`,
            showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
            explain: `${w} wholes.`,
            answer: w,
            tone: "c",
          },
          topStep,
        ],
    wrapUp: (
      <>
        {w} = <Fr n={top} d={k} />.
      </>
    ),
  };
}

const yn = (yes: boolean) => pictureChoice({ prompt: "", hint: "", explain: "" }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

/**
 * Whole number or not (half and half): count, decide, then finish (= ? or how
 * many more). Round 1 C1-20: about 1 in 3 "not whole" draws are less than 1
 * (one bar, 1 or 2 parts white).
 */
function trapProblem(): Problem {
  // Round 2 C2-03 / C2-04: one draw shared with the Test (`wholeOrNotDraw`): the
  // bar count predicts nothing, and the last step's answers spread out.
  const whole = Math.random() < 0.5;
  const { d, k, count, r, n, more } = wholeOrNotDraw(whole);
  const f = wholesFrames(d, count, n);
  return {
    title: "A whole number?",
    bucket: "trap-notwhole",
    story: (
      <>
        Each bar is <C>1 whole</C>, cut into {many(d)}.
      </>
    ),
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count }, label: `${count} ${count === 1 ? "bar" : "bars"} in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.count, from: f.at.count, to: f.at.wholes }, label: `${count} ${count === 1 ? "bar" : "bars"} in ${many(d)}`, choice: true },
      {
        frames: f.frames,
        // Round 2 C2-02: "n over d = ?" is asked on the counted bars; the "k wholes" rings come only as help after a miss.
        plan: whole ? { ask: f.at.count, hint: f.at.wholes, from: f.at.count, to: f.at.eq } : { ask: f.at.wholes, from: f.at.eq, to: f.at.rest },
        label: `${count} ${count === 1 ? "bar" : "bars"} in ${many(d)}`,
      },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> are blue?
          </>
        ),
        hint: count > 1 ? "Count across the bars. Keep counting into the next bar." : "Count each blue part once.",
        showMe: `Count: ${nums(n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${cap(fw(n, d))}.`,
        answer: n,
        tone: "a",
      },
      {
        ...yn(whole),
        prompt: (
          <>
            Is <Fr n={n} d={d} /> a whole number?
          </>
        ),
        hint: "Does it fill whole bars, with no parts left over?",
        // Round 3 E3-58: name the part-blue bar (a Yes draw can end on an empty bar).
        showMe: whole ? "It fills whole bars. No parts are left over." : "One bar is only part blue.",
        showMeHoldMs: playMs(f.frames, f.at.count, f.at.wholes),
        explain: whole ? "Yes. It fills whole bars." : "No. One bar is only part blue.",
      },
      whole
        ? {
            kind: "number",
            prompt: (
              <>
                <Fr n={n} d={d} /> = ?
              </>
            ),
            hint: "How many full bars?",
            showMe: `${cap(fw(n, d))} fill ${k} ${k === 1 ? "bar" : "bars"}.`,
            showMeHoldMs: playMs(f.frames, f.at.count, f.at.eq),
            explain: `${cap(fw(n, d))} = ${k}.`,
            answer: k,
            tone: "c",
            diagnose: (v) => (v === n ? "That counts the parts. How many full bars?" : null),
          }
        : {
            kind: "number",
            prompt: (
              <>
                How many more <A>{many(d)}</A> fill the last bar?
              </>
            ),
            hint: "Count the white parts in the last bar.",
            showMe: `Fill the last bar: ${nums(more)}.`,
            showMeHoldMs: playMs(f.frames, f.at.eq, f.at.rest),
            explain: `${more} more.`,
            answer: more,
            tone: "a",
            diagnose: (v) => (v === r && r !== more ? "That counts the blue parts in the last bar. Count the white ones." : null),
          },
    ],
    wrapUp: whole ? (
      <>
        <Fr n={n} d={d} /> = <C>{k}</C>. It fills whole bars.
      </>
    ) : (
      <>
        <Fr n={n} d={d} /> is not a whole number. {more} more {more === 1 ? one(d) : many(d)} {more === 1 ? "makes" : "make"} {k + 1 === 1 ? "1 whole" : `${k + 1} wholes`}.
      </>
    ),
  };
}

export function wholesProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...WHOLES_BUCKETS]);
  if (bucket === "wholemultiple") return wholeMultipleProblem();
  if (bucket === "wholeline") return wholeLineProblem();
  if (bucket === "writewhole") return writeWholeProblem();
  if (bucket === "trap-notwhole") return trapProblem();
  return selfEqualProblem();
}

function Preview() {
  const f = useMemo(() => wholesFrames(3, 2, 6), []);
  return <div className="ff-preview">{still(f.frames, f.at.eq, "2 bars in thirds, 6 thirds = 2")}</div>;
}

export const fractionsEqualToWholeNumbers: Unit = {
  id: "fractionsEqualToWholeNumbers",
  title: "Fractions Equal to Whole Numbers",
  goal: "Find fractions that fill whole bars, like 4 fourths = 1. Write a whole number as a fraction.",
  standard: "3.NF.3c",
  keyIdea: (
    <>
      <p>
        A fraction is a whole number when it fills <C>whole bars</C>. No parts are left over.
      </p>
      <p>
        Each whole can be 1 part: put 1 on the bottom. Or <B>cut</B> each whole and count the parts.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Fill 1 whole", make: () => selfEqualProblem(), buckets: ["selfequal"] },
    { label: "Count the wholes", make: () => wholeMultipleProblem(), buckets: ["wholemultiple"] },
    { label: "Land on a whole number", make: () => wholeLineProblem(), buckets: ["wholeline"] },
    { label: "Write a whole number as a fraction", make: () => writeWholeProblem(), buckets: ["writewhole"] },
    { label: "A whole number?", make: () => trapProblem(), buckets: ["trap-notwhole"] },
  ],
  requiredBuckets: [...WHOLES_BUCKETS],
  test: fractionsEqualToWholeNumbersTest,
};
