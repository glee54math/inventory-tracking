import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import type { CustomStep, Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { factScene, type Built, type FactAt } from "../diagrams/mfScenes";
import { drawFact, drawNearMiss, factParts, factPlan, rowsW, startChoices, type FactBucket, type FactPart } from "../mfLogic";
import { A, C, G, O, Pk, Rd } from "../mfWords";
import { ExploreWith, checkPic, planVisual, NAMES, YN, hold, num, still, yesNo } from "../mfKit";
import { oneDigitFactsFluencyTest } from "./OneDigitFactsFluencyTest";

// ============================================================================
// Unit 4: Facts (3.OA.7). Rebuilt 2026-12-06 from the approved mockup with
// Mr. Lee's answers: fourth (3A); strategy steps every time, in Checks,
// Practice AND Tests (10B); bare-fact memory lives in the Fact Warm-up
// (shared/components/FactWarmup.tsx, the button at the top of Practice).
// "10 groups of 6 is 6 tens: 60" (11A); 9 × 6 is 10 rows take away 1 row,
// never "add a zero" (Mr. Lee's U4 note: an in-between step for 9 × 6).
// The fact a × b is a rows of b: 2s double, 4s double the 2s, 8s double the 4s,
// 5s skip count the columns, 10s are tens, 3s / 6s / 7s are 2 or 5 rows and
// more, 9s are 10 rows take away 1 row, squares and one more in each row.
// Unit id kept (saved progress); reintroEverySolved 20 kept.
// Round 1 fixes (2026-12-06): Watch adds the 5s (columns) and 10s (tens) and
// the 3s tail (C1-20); a step never copies a number (C1-03); near facts: the
// steps first, then the claim, then a follow-up (C1-18); in about a third of
// doubles / plus rows / 9s draws the student picks the start fact, ungraded
// (C1-21, lead's call with Mr. Lee away); half the draws are words only (C1-01).
// ============================================================================

// Watch numbers (never Check numbers): 4 × 6 (double), 9 × 6 (Mr. Lee's in-between step), 7 × 4, 7 × 8 (square and one more).
const exDouble = factScene(factPlan(4, 6));
const exNine = factScene(factPlan(9, 6));
const exPlus = factScene(factPlan(7, 4), { tail: <>The 3s work the same way: 3 rows is 2 rows and 1 more row.</> });
const exFive = factScene(factPlan(5, 6));
const exTen = factScene(factPlan(10, 6));
const exSquare = factScene(factPlan(7, 8, true));

const LOOK = {
  double: { target: "u4-double", label: "Explore: 4 × 6", say: "Look here. Double the 2 rows." },
  nine: { target: "u4-nine", label: "Explore: 9 × 6", say: "Look here. 10 rows take away 1 row." },
  plus: { target: "u4-plus", label: "Explore: 7 × 4", say: "Look here. 5 rows and 2 more rows." },
  square: { target: "u4-square", label: "Explore: 7 × 8", say: "Look here. The square and one more in each row." },
  five: { target: "u4-five", label: "Explore: 5 × 6", say: "Look here. Each column has 5." },
  ten: { target: "u4-ten", label: "Explore: 10 × 6", say: "Look here. Each column is a ten." },
};

/** The picture steps for each strategy step. */
function partPlan(at: Built<FactAt>["at"], parts: FactPart[]): PicPlan[] {
  if (parts.length === 1) return [{ ask: at.ask, from: at.known, to: at.total }];
  let prev = at.ask;
  let prevKey: FactPart["key"] | null = null;
  return parts.map((pt) => {
    // Round 1 (C1-03): "1 more row" / "take away 1 row" went into the total step, so that step plays the extra part too.
    const totalFrom = prevKey === "known" ? at.extra : at.total;
    const k = pt.key === "known" ? { ask: at.ask, from: at.add, to: at.known } : pt.key === "extra" ? { ask: prev, from: at.extra, to: at.extra } : { ask: prev, from: totalFrom, to: at.total };
    prev = k.to;
    prevKey = pt.key;
    return k;
  });
}

// ============================================================================
// CHECK FOR UNDERSTANDING: 4 × 8 (double); 9 × 7 (10 rows take away 1); 6 × 8 (5 rows and 1 more); Mia says 6 × 7 = 48.
// ============================================================================

function FactsCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => factScene(factPlan(4, 8)), []);
  const q2 = useMemo(() => factScene(factPlan(9, 7)), []);
  const q3 = useMemo(() => factScene(factPlan(6, 8)), []);
  const q4 = useMemo(() => factScene(factPlan(6, 7)), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="4 × 8. Start with 2 rows of 8. 2 × 8 = ☐"
            answer={16}
            tone="c"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.at.add, to: q1.at.known }, { label: "An array of dots" })}
            nudge="Double 8: 8 + 8."
            why={{ 10: "That is 2 + 8. Double 8.", 32: "That is all 4 rows. Find 2 rows first." }}
            showText="Watch: the top 2 rows. 2 × 8 = 16."
            praise="Yes! 2 × 8 = 16."
            look={LOOK.double}
            then={[
              {
                prompt: "Double it. 4 × 8 = 16 + 16 = ☐",
                answer: 32,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.known, from: q1.at.extra, to: q1.at.total }),
                nudge: "4 rows is 2 rows twice. 16 + 16.",
                why: { 22: "16 + 16. Add the tens: 10 + 10 = 20.", 24: "That is 3 × 8. Double 16." },
                showText: "Watch: 2 more rows. 16 + 16 = 32.",
                praise: "Yes! 4 × 8 = 32.",
                look: LOOK.double,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="9 × 7. Add 1 more row. 10 rows of 7. 10 × 7 = ☐"
            answer={70}
            tone="c"
            picture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.add, to: q2.at.known }, { label: "An array of dots" })}
            nudge="10 rows of 7 is 7 tens."
            why={{ 17: "That is 10 + 7. 10 rows of 7 is 7 tens.", 63: "That is 9 rows. Find 10 rows first." }}
            showText="Watch: add 1 more row. 10 rows of 7 is 7 tens: 70."
            praise="Yes! 10 × 7 = 70."
            look={LOOK.nine}
            then={[
              {
                prompt: "9 rows is 10 rows take away 1 row. Take away 1 row of ☐.",
                answer: 7,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.known, from: q2.at.extra, to: q2.at.extra }),
                nudge: "How many dots are in one row?",
                why: { 1: "Take away 1 row. How many dots are in a row?", 10: "Not 10. Count the dots in one row." },
                showText: "Watch: take away 1 row of 7.",
                praise: "Yes! Take away 7.",
                look: LOOK.nine,
              },
              {
                prompt: "9 × 7 = 70 − 7 = ☐",
                answer: 63,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.extra, from: q2.at.total, to: q2.at.total }),
                nudge: "Start at 70. Take away 7.",
                why: { 77: "Take away 7. Do not add.", 69: "Take away 7, not 1.", 60: "Count back 7 from 70." },
                showText: "Watch: 70 − 7 = 63.",
                praise: "Yes! 9 × 7 = 63.",
                look: LOOK.nine,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="6 × 8. Start with 5 rows. 5 × 8 = ☐"
            answer={40}
            tone="c"
            picture={checkPic(q3.frames, { ask: q3.at.ask, from: q3.at.add, to: q3.at.known }, { label: "An array of dots" })}
            nudge="Skip count by 5s, 8 times."
            why={{ 13: "That is 5 + 8. Count 8 fives.", 48: "That is all 6 rows. Find 5 rows first." }}
            showText="Watch: the top 5 rows. 5 × 8 = 40."
            praise="Yes! 5 × 8 = 40."
            look={LOOK.plus}
            then={[
              {
                prompt: "1 more row of 8. 6 × 8 = 40 + 8 = ☐",
                answer: 48,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.known, from: q3.at.extra, to: q3.at.total }),
                nudge: "Add 1 row of 8 to 40.",
                why: { 41: "Add a row of 8, not 1.", 46: "40 + 8. Count on 8 from 40." },
                showText: "Watch: 1 more row. 40 + 8 = 48.",
                praise: "Yes! 6 × 8 = 48.",
                look: LOOK.plus,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          // Round 3 (C3-01): the Practice near-fact order. The strategy is typed first, so the
          // right-answer replays never show a later box's answer; the Yes/No comes after it.
          <TypeCheck
            n={4}
            prompt="6 × 7. Start with 5 rows. 5 × 7 = ☐"
            answer={35}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.ask, from: q4.at.add, to: q4.at.known }, { label: "An array of dots" })}
            nudge="Skip count by 5s, 7 times."
            why={{ 12: "That is 5 + 7. Count 7 fives.", 30: "That is 6 fives. Count 7." }}
            showText="Watch: 5, 10, 15, 20, 25, 30, 35."
            praise="Yes! 35."
            look={LOOK.plus}
            then={[
              {
                prompt: "1 more row. 6 × 7 = 35 + 7 = ☐",
                answer: 42,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.known, from: q4.at.extra, to: q4.at.total }),
                nudge: "35 + 5 = 40. Then 2 more.",
                why: { 48: "That is 6 × 8. Add 7 to 35.", 36: "Add a row of 7, not 1." },
                showText: "Watch: 35 + 7 = 42.",
                praise: "Yes! 6 × 7 = 42.",
                look: LOOK.plus,
              },
              {
                prompt: "Mia says 6 × 7 = 48. Is she right?",
                options: YN,
                answer: "no",
                picture: checkPic(q4.frames, { ask: q4.at.total, from: q4.at.known, to: q4.at.total }),
                nudge: "Look at your answer. 6 × 7 = 42.",
                why: { yes: "Look at your answer. 6 × 7 = 42." },
                showText: "Watch: 5 × 7 = 35. 1 more row of 7. 42.",
                praise: "Right! 48 is too big.",
                look: LOOK.plus,
              },
              {
                prompt: "Mia mixed it up. 48 is 6 × ☐",
                answer: 8,
                tone: "b",
                nudge: "6 rows of 7 is 42. One more in each row?",
                why: { 7: "6 × 7 = 42, not 48. Try one more.", 6: "6 × 6 = 36. Too small." },
                showText: "Watch: 6 × 8 = 48. Close facts get mixed up.",
                praise: "Yes! 6 × 8 = 48.",
                look: LOOK.square,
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
// EXPLORE
// ============================================================================

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="4 × 6 and 9 × 6"
      examples={[
        { id: "double", label: "4 × 6: double the 2s", spot: LOOK.double.target, lookFrom: exDouble.at.known, frames: exDouble.frames },
        { id: "nine", label: "9 × 6: 10 rows take away 1", spot: LOOK.nine.target, lookFrom: exNine.at.extra, frames: exNine.frames },
        { id: "plus", label: "7 × 4: 5 rows and 2 more", spot: LOOK.plus.target, lookFrom: exPlus.at.known, frames: exPlus.frames },
        { id: "square", label: "7 × 8: the square and 1 more", spot: LOOK.square.target, lookFrom: exSquare.at.known, frames: exSquare.frames },
        { id: "five", label: "5 × 6: skip count the columns", spot: LOOK.five.target, lookFrom: exFive.at.known, frames: exFive.frames },
        { id: "ten", label: "10 × 6: 6 tens", spot: LOOK.ten.target, lookFrom: exTen.at.known, frames: exTen.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <FactsCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const FACT_BUCKETS = ["easy", "doubles", "plusRows", "nines", "squares", "nearMiss"] as const;

const TITLES: Record<FactBucket, string> = { easy: "0s, 1s, 5s and 10s", doubles: "Double it", plusRows: "Rows and more rows", nines: "The 9s", squares: "Squares", nearMiss: "Is it right?" };

/** The start-fact buttons (C1-21): two good starts, any pick is accepted. */
function StartButtons({ options, onPick }: { options: string[]; onPick: (i: number) => void }) {
  return (
    <div className="control-row" style={{ flexWrap: "wrap", gap: 10 }}>
      {options.map((o, i) => (
        <button key={o} type="button" className="btn" onClick={() => onPick(i)}>
          {o}
        </button>
      ))}
    </div>
  );
}

function strategyProblem(bucket: Exclude<FactBucket, "nearMiss">): Problem {
  const { a, b, neighbor } = drawFact(bucket);
  const p = factPlan(a, b, neighbor);
  const { frames, at } = factScene(p);
  const parts = factParts(p);
  const steps: Step[] = parts.map((pt) => num(pt.prompt, pt.answer, { tone: pt.tone, hint: pt.hint, showMe: pt.show, explain: pt.show, diagnose: (v) => (v === a + b && pt.key === "total" ? `That adds ${a} + ${b}. ${rowsW(a)} of ${b}.` : null) }));
  const plan = partPlan(at, parts);
  hold(steps, frames, plan);
  // Round 1 (C1-21): sometimes the student picks the start (ungraded); the short way's steps follow.
  const starts = bucket !== "easy" && bucket !== "squares" && Math.random() < 1 / 3 ? startChoices(p) : null;
  if (starts && p.base) {
    const options = shuffle([starts.short, starts.other]);
    let picked = "";
    const shortFact = `${p.base.rows} × ${b}`;
    const pickStart: CustomStep = {
      kind: "custom",
      prompt: <>Which fact will you start from?</>,
      hint: "Pick a fact you know.",
      showMe: `Start from ${shortFact}.`,
      get explain() {
        return picked === starts.other ? `That works too. Next time, start from ${shortFact}. It is quicker.` : `Yes! Start from ${shortFact}.`;
      },
      get resultText() {
        return picked || starts.short;
      },
      render: (onDone) => (
        <StartButtons
          options={options}
          onPick={(i) => {
            picked = options[i];
            onDone([picked]);
          }}
        />
      ),
    };
    steps.unshift(pickStart);
    plan.unshift({ ask: at.ask, from: at.ask, to: at.ask });
  }
  return {
    title: TITLES[bucket],
    bucket,
    story: (
      <>
        <A>{a}</A> × <O>{b}</O>: <A>{rowsW(a)}</A> of <O>{b}</O>.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: "An array of dots" }),
    wrapUp: (
      <>
        <A>{a}</A> × <O>{b}</O> = <C>{p.total}</C>.
      </>
    ),
  };
}

/** Round 1 (C1-18): the steps first, then the claim, then a follow-up on the close fact. */
function nearMissProblem(): Problem {
  const { a, b, claim, right, near } = drawNearMiss();
  const p = factPlan(a, b);
  const { frames, at } = factScene(p);
  const parts = factParts(p);
  const who = pick(NAMES);
  const strat: Step[] = parts.map((pt) => num(pt.prompt, pt.answer, { tone: pt.tone, hint: pt.hint, showMe: pt.show, explain: pt.show, diagnose: (v) => (v === claim && !right && pt.key === "total" ? `${claim} is the answer to a fact close by. Use the steps.` : null) }));
  const [na, nb] = near;
  // Round 3 (C3-07): when the fact with 1 more in each row was already typed (9 × 9 → 10 × 9 = 90),
  // use the close fact below instead.
  const upTyped = parts.some((pt) => pt.answer === a * nb);
  const follow: Step = right && upTyped
    ? num(`${a} × ${b - 1} has 1 fewer in each row than ${a} × ${b}. ${a} × ${b - 1} = ☐`, a * (b - 1), { tone: "c", hint: `Take ${a} away from ${p.total}.`, showMe: `${p.total} − ${a} = ${a * (b - 1)}.`, explain: `${a} × ${b - 1} = ${a * (b - 1)}.` })
    : right
    ? num(`${a} × ${nb} has 1 more in each row than ${a} × ${b}. ${a} × ${nb} = ☐`, a * nb, { tone: "c", hint: `Add ${a} to ${p.total}.`, showMe: `${p.total} + ${a} = ${a * nb}.`, explain: `${a} × ${nb} = ${a * nb}.` })
    : na === a
      ? num(`${who} mixed it up. ${claim} is ${a} × ☐`, nb, { tone: "b", hint: `${a} rows. How many in each row make ${claim}?`, showMe: `${a} × ${nb} = ${claim}.`, explain: `${a} × ${nb} = ${claim}. Close facts get mixed up.`, diagnose: (v) => (v === b ? `${a} × ${b} = ${p.total}, not ${claim}.` : null) })
      : num(`${who} mixed it up. ${claim} is ☐ × ${b}`, na, { tone: "a", hint: `How many rows of ${b} make ${claim}?`, showMe: `${na} × ${b} = ${claim}.`, explain: `${na} × ${b} = ${claim}. Close facts get mixed up.`, diagnose: (v) => (v === a ? `${a} × ${b} = ${p.total}, not ${claim}.` : null) });
  const steps: Step[] = [
    ...strat,
    yesNo(`${who} says ${a} × ${b} = ${claim}. Is that right?`, right, {
      hint: `You found ${a} × ${b}. Is it ${claim}?`,
      showMe: `${a} × ${b} = ${p.total}.`,
      explain: right ? `Yes! ${a} × ${b} = ${claim}.` : `Right! ${a} × ${b} = ${p.total}, not ${claim}.`,
    }),
    follow,
  ];
  const plan: PicPlan[] = [...partPlan(at, parts), { ask: at.total, from: at.total, to: at.total, playOnMiss: true }, { ask: at.total, from: at.total, to: at.total }];
  hold(steps, frames, plan);
  return {
    title: TITLES.nearMiss,
    bucket: "nearMiss",
    story: (
      <>
        Find <A>{a}</A> × <O>{b}</O>. Then check {who}&apos;s answer. Facts that are close get mixed up.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: true, label: "An array of dots" }),
    wrapUp: (
      <>
        <A>{a}</A> × <O>{b}</O> = <C>{p.total}</C>.
      </>
    ),
  };
}

export function factsMake(target?: string): Problem {
  const b = (target as FactBucket) ?? pick(FACT_BUCKETS);
  if (b === "nearMiss") return nearMissProblem();
  return strategyProblem(b);
}

function Preview() {
  return still(exNine.frames, exNine.at.total, "9 rows of 6: 10 rows take away 1 row");
}

export const oneDigitFactsFluency: Unit = {
  id: "oneDigitFactsFluency",
  title: "Facts",
  goal: "Use a fact you know to find a fact you don't.",
  standard: "3.OA.7",
  keyIdea: (
    <>
      <p>
        Start from a fact you know. <G>2 rows</G> doubled is 4 rows. <G>5 rows</G> and <Pk>1 more row</Pk> is 6 rows.
      </p>
      <p>
        9 rows is 10 rows take away <Rd>1 row</Rd>.
      </p>
      <p>Use the Fact Warm-up to get fast.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: TITLES.easy, make: () => strategyProblem("easy"), buckets: ["easy"] },
    { label: TITLES.doubles, make: () => strategyProblem("doubles"), buckets: ["doubles"] },
    { label: TITLES.plusRows, make: () => strategyProblem("plusRows"), buckets: ["plusRows"] },
    { label: TITLES.nines, make: () => strategyProblem("nines"), buckets: ["nines"] },
    { label: TITLES.squares, make: () => strategyProblem("squares"), buckets: ["squares"] },
    { label: TITLES.nearMiss, make: () => nearMissProblem(), buckets: ["nearMiss"] },
  ],
  requiredBuckets: [...FACT_BUCKETS],
  test: oneDigitFactsFluencyTest,
};
