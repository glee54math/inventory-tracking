import { useState, type ReactNode } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { playMs, type Run } from "../../../shared/anim/timing";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { CfuToggle } from "../../../shared/components/CfuQuestion";
import { Toned } from "../../../shared/components/colorWords";
import { Stepper } from "../../../shared/engine/controls";
import { choice, numberBlank, pointing, sentence, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import { pick, randInt } from "../../../shared/lib/math";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import type { Unit } from "../../../shared/units/types";
import { FramePlayer, countersFrame, fixFrames, frameWaits, pairedFrame, splitFrames, twoRowsFrame, type Frame } from "../../../shared/anim/DotFrames";
import { evenNumbersAsEqualAddendsTest } from "./EvenNumbersAsEqualAddendsTest";

/*
 * Unit 2: Even Numbers as Equal Addends (2.OA.3). Rebuilt 2026-12-03 (round-0
 * build, from the approved mockup): 12 -> pairs -> split rows 6 (blue) + 6
 * (orange) | 9 -> 5 + 4, not the same; tab 6 + 8 -> move 1 -> 7 + 7. The
 * split-the-pairs picture is the one model in Explore, the Check, Practice
 * and Test. Colors: the first part (top row) blue, the second part (bottom
 * row) orange, the whole and the counter with no partner violet, counters not
 * split yet grey.
 */

const showing = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;
const runOf = (m: CheckMode): Run => (m === "show" ? "once" : m === "done" ? "end" : "start");
const A = (t: ReactNode) => <Toned tone="a">{t}</Toned>;
const B = (t: ReactNode) => <Toned tone="b">{t}</Toned>;
const V = (t: ReactNode) => <Toned tone="c">{t}</Toned>;

function Pic({ frames, run, label, say = true }: { frames: Frame[]; run: Run; label: string; say?: boolean }) {
  return <FramePlayer key={run} frames={frames} run={run} label={label} noSay={!say} />;
}

// Explore teaches the words (round 1, E1-21 / C1-15): "6 and 6 are the numbers we add. They are addends." and "6 + 6 is a double."
const TWELVE = splitFrames(12, 31, true);
const NINE = splitFrames(9, 17);
const FIX = fixFrames(6, 8);

/** Split pairs, one per pair (round 1, E1-24: two short sentences). */
const SPLIT_HINT = "Count the pairs. Split each pair. 1 goes on top. 1 goes below.";

/**
 * A Check show-it that stops at "Split each pair." (round 1, C1-04): no
 * "1 is left over" caption and no ring, since the follow-up asks how many
 * are left over.
 */
const splitShow = (n: number, seed: number): Frame[] =>
  splitFrames(n, seed)
    .slice(0, 3)
    .map((f, i) => ({ ...f, say: i === 1 ? "Pair them up." : f.say, dots: f.dots.map((d) => ({ ...d, ring: false })) }));

const LOOK = {
  split: { target: "u2-split", label: "Explore: 12 = 6 + 6", say: "Look here. Split each pair. Are the parts the same?" },
  odd: { target: "u2-odd", label: "Explore: 9, no equal addends", say: "Look here. 1 is left over." },
  fix: { target: "u2-fix", label: "Explore: 6 + 8 to 7 + 7", say: "Look here. Are the rows the same?" },
};

// ============================================================================
// CHECK FOR UNDERSTANDING — 4 questions, one at a time
// ============================================================================

function EqualAddendsCheck({ onComplete }: { onComplete?: () => void }) {
  const s16 = splitFrames(16, 5).slice(1);
  const s18 = splitFrames(18, 7).slice(1);
  const s7 = splitShow(7, 3);
  const s11 = splitShow(11, 13);
  const bothTyped = (n: number, h: number, frames: Frame[], look: typeof LOOK.split, more: Parameters<typeof TypeCheck>[0]["then"] = []) => ({
    n,
    h,
    first: {
      prompt: (
        <>
          Split the pairs. {n} = {A("☐")} + {B("☐")}. Type the {A("first part")}.
        </>
      ),
      picture: (m: CheckMode) => <Pic frames={frames} run={runOf(m)} label={`${n} counters in pairs`} say={m === "show" || m === "done"} />,
      nudge: SPLIT_HINT,
      why: { [n]: "That is all of them. Count the pairs.", [h - 1]: `${h - 1} + ${h - 1} is ${2 * h - 2}. Count the pairs.`, [h + 1]: `${h + 1} + ${h + 1} is ${2 * h + 2}. Count the pairs.` } as Record<number, ReactNode>,
      look,
    },
    then: [
      {
        prompt: <>Type the {B("second part")}.</>,
        answer: h,
        tone: "b" as const,
        nudge: "The parts are the same.",
        why: { [n - h + 1]: "Both parts are the same. Look at the two rows." } as Record<number, ReactNode>,
        showText: (
          <>
            {A(h)} and {B(h)}. The same.
          </>
        ),
        praise: (
          <>
            Yes! {n} = {A(h)} + {B(h)}.
          </>
        ),
      },
      ...more,
    ],
  });
  const q1 = bothTyped(16, 8, s16, LOOK.split, [
    {
      prompt: "Is 16 even?",
      answer: "yes",
      options: [
        { id: "yes", label: "Yes" },
        { id: "no", label: "No" },
      ],
      nudge: "Is any counter left over?",
      why: { no: "Look at the pairs. Is any counter alone?" },
      showText: <>8 pairs. None are {V("left over")}. 16 is even.</>,
      praise: "Yes! 8 and 8 are equal addends. 16 is even.",
    },
  ]);
  const q4 = bothTyped(18, 9, s18, LOOK.split);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // 1. 16 = 8 + 8 (both parts typed), then: so 16 is even.
        (done) => (
          <TypeCheck
            n={1}
            prompt={q1.first.prompt}
            answer={8}
            tone="a"
            picture={q1.first.picture}
            nudge={q1.first.nudge}
            why={q1.first.why}
            showText={<>Watch. Split each pair. {A(8)} on top.</>}
            praise={<>Yes! The {A("first part")} is {A(8)}.</>}
            look={q1.first.look}
            then={q1.then}
            onComplete={done}
          />
        ),
        // 2. 10 = 4 + 6 adds up, but the parts are not the same. Twin: 12 = 5 + 7.
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                Lee wrote 10 = {A(4)} + {B(6)}. Are {A(4)} and {B(6)} equal addends?
              </>
            }
            picture={<Pic frames={twoRowsFrame(4, 6)} run="end" label="4 counters on top, 6 below" say={false} />}
            showPicture={<Pic frames={twoRowsFrame(4, 6, { ringExtra: true })} run="end" label="4 on top, 6 below, 2 extra ringed" say={false} />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Look at the two rows. Are they the same?" }}
            showText={<>The {B("bottom row")} has 2 more. Not the same. Not equal addends.</>}
            praise={<>Right! {A(4)} and {B(6)} are not the same.</>}
            look={LOOK.fix}
            twin={{
              prompt: (
                <>
                  Ana wrote 12 = {A(5)} + {B(7)}. Are {A(5)} and {B(7)} equal addends?
                </>
              ),
              picture: <Pic frames={twoRowsFrame(5, 7)} run="end" label="5 counters on top, 7 below" say={false} />,
              showPicture: <Pic frames={twoRowsFrame(5, 7, { ringExtra: true })} run="end" label="5 on top, 7 below, 2 extra ringed" say={false} />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "no",
              why: { yes: "Look at the two rows. Are they the same?" },
              showText: <>The {B("bottom row")} has 2 more. Not the same. Not equal addends.</>,
              praise: <>Right! {A(5)} and {B(7)} are not the same.</>,
              then: [
                {
                  prompt: (
                    <>
                      Make them the same. 12 = {A("☐")} + {B("☐")}. Type the {A("first part")}.
                    </>
                  ),
                  answer: 6,
                  tone: "a",
                  picture: (m) => <Pic frames={fixFrames(5, 7).slice(1)} run={runOf(m)} label="5 and 7 made equal" say={m === "show" || m === "done"} />,
                  nudge: "Move some from the bottom row up.",
                  why: { 5: "Move 1 up. Then count the top row.", 7: "Both parts must be the same." },
                  showText: <>Move 1 up. {A(6)} and {B(6)}.</>,
                  praise: <>Yes! {A(6)} on top.</>,
                },
                { prompt: <>Type the {B("second part")}.</>, answer: 6, tone: "b", nudge: "The parts are the same.", showText: <>{A(6)} and {B(6)}. The same.</>, praise: <>Yes! 12 = {A(6)} + {B(6)}.</> },
              ],
            }}
            then={[
              {
                prompt: (
                  <>
                    Make them the same. 10 = {A("☐")} + {B("☐")}. Type the {A("first part")}.
                  </>
                ),
                answer: 5,
                tone: "a",
                picture: (m) => <Pic frames={fixFrames(4, 6).slice(1)} run={runOf(m)} label="4 and 6 made equal" say={m === "show" || m === "done"} />,
                nudge: "Move some from the bottom row up.",
                why: { 4: "Move 1 up. Then count the top row.", 6: "Both parts must be the same." },
                showText: <>Move 1 up. {A(5)} and {B(5)}.</>,
                praise: <>Yes! {A(5)} on top.</>,
              },
              { prompt: <>Type the {B("second part")}.</>, answer: 5, tone: "b", nudge: "The parts are the same.", showText: <>{A(5)} and {B(5)}. The same.</>, praise: <>Yes! 10 = {A(5)} + {B(5)}.</> },
            ]}
            onComplete={done}
          />
        ),
        // 3. An odd number has no equal addends. Twin: 11.
        (done) => (
          <PickCheck
            n={3}
            prompt="Here are 7 counters. Can 7 split into equal addends?"
            picture={<Pic frames={countersFrame(7, 3, "scatter", "g")} run="end" label="7 counters" say={false} />}
            showPicture={<Pic frames={s7} run="once" label="7 counters paired and split" />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Pair them up. Is one left over?" }}
            showText="Watch. Split each pair. The parts are not the same."
            praise="Right! 7 has no equal addends."
            look={LOOK.odd}
            twin={{
              prompt: "Here are 11 counters. Can 11 split into equal addends?",
              picture: <Pic frames={countersFrame(11, 13, "scatter", "g")} run="end" label="11 counters" say={false} />,
              showPicture: <Pic frames={s11} run="once" label="11 counters paired and split" />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "no",
              why: { yes: "Pair them up. Is one left over?" },
              showText: "Watch. Split each pair. The parts are not the same.",
              praise: "Right! 11 has no equal addends.",
              then: [
                {
                  prompt: <>Pair them up. How many are {V("left over")}?</>,
                  answer: 1,
                  tone: "c",
                  picture: () => <Pic frames={pairedFrame(11, false, "g")} run="end" label="11 counters in pairs" say={false} />,
                  nudge: "Look for a counter with no partner.",
                  why: { 0: "Look again. Does every counter have a partner?" },
                  showText: <>5 pairs. 1 is {V("left over")}.</>,
                  praise: <>Yes! 1 is {V("left over")}. 11 is odd.</>,
                },
              ],
            }}
            then={[
              {
                prompt: <>Pair them up. How many are {V("left over")}?</>,
                answer: 1,
                tone: "c",
                picture: () => <Pic frames={pairedFrame(7, false, "g")} run="end" label="7 counters in pairs" say={false} />,
                nudge: "Look for a counter with no partner.",
                why: { 0: "Look again. Does every counter have a partner?" },
                showText: <>3 pairs. 1 is {V("left over")}.</>,
                praise: <>Yes! 1 is {V("left over")}. 7 is odd.</>,
              },
            ]}
            onComplete={done}
          />
        ),
        // 4. 18 = 9 + 9.
        (done) => (
          <TypeCheck
            n={4}
            prompt={q4.first.prompt}
            answer={9}
            tone="a"
            picture={q4.first.picture}
            nudge={q4.first.nudge}
            why={q4.first.why}
            showText={<>Watch. Split each pair. {A(9)} on top.</>}
            praise={<>Yes! The {A("first part")} is {A(9)}.</>}
            look={q4.first.look}
            then={q4.then}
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

function WatchSplit() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="12 and 9"
      examples={[
        {
          id: "twelve",
          label: "12 = 6 + 6",
          spot: LOOK.split.target,
          lookFrom: 1,
          say: "Pair them up. Split each pair. 6 and 6 are the same. They are addends. They are equal addends. 6 + 6 is a double. 12 = 6 + 6.",
          render: (p) => <FramePlayer frames={TWELVE} label="12 counters split into 6 and 6" {...p} />,
        },
        {
          id: "nine",
          label: "9: no equal addends",
          spot: LOOK.odd.target,
          lookFrom: 1,
          say: "Pair them up. 1 is left over. 5 and 4 are not the same. 9 is odd. It has no equal addends.",
          render: (p) => <FramePlayer frames={NINE} label="9 counters split into 5 and 4" {...p} />,
        },
        {
          id: "fix",
          label: "6 + 8 to 7 + 7",
          spot: LOOK.fix.target,
          say: "6 + 8 = 14. The parts are not the same. Move 1 up. 7 and 7. 14 = 7 + 7.",
          render: (p) => <FramePlayer frames={FIX} label="6 and 8 become 7 and 7" {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // Starts at 8: no Check answer.
  const [n, setN] = useState(8);
  const frames = splitFrames(n, n * 11 + 3, true);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchSplit />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try. Pick how many counters. Tap Play.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Counters" value={n} min={2} max={20} step={1} onChange={setN} tone="a" />
        {!introActive && <CfuToggle on={showCheck} onToggle={() => setShowCheck((v) => !v)} />}
      </div>
      <ExploreCarousel key={n} autoplay={false} loop={false} examples={[{ id: `try${n}`, label: `${n}`, render: (p) => <FramePlayer frames={frames} label={`${n} counters split`} {...p} /> }]} />
      {(introActive || showCheck) && <EqualAddendsCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — 3 problem types, 4 buckets (plan.md)
// ============================================================================

type Bucket = "smallEvenSplit" | "largerEvenSplit" | "invalidEqualAddendsTrap" | "oddNumberTrap";
const evens = (a: number, b: number) => Array.from({ length: (b - a) / 2 + 1 }, (_, k) => a + 2 * k);
const sizeBucket = (n: number): Bucket => (n <= 10 ? "smallEvenSplit" : "largerEvenSplit");

/** "n = ☐ + ☐" with both parts typed (equal addends). */
function splitStep(n: number, frames: Frame[], prompt: ReactNode, hint: ReactNode = SPLIT_HINT): Step {
  const h = n / 2;
  return {
    ...sentence(
      {
        prompt,
        hint,
        showMe: (
          <>
            Split each pair. {A(h)} on top. {B(h)} below. The same.
          </>
        ),
        showMeHoldMs: playMs(frameWaits(frames)),
        explain: (
          <>
            {n} = {A(h)} + {B(h)}.
          </>
        ),
      },
      `${n} = `,
      numberBlank(h),
      " + ",
      numberBlank(h),
      ""
    ),
    diagnose: (v: string[]) => {
      const [a, b] = v.map(Number);
      if (a + b === n && a !== b) return `That makes ${n}. But the parts are not the same.`;
      if (a === b && a + b !== n) return `${a} + ${b} is ${a + b}. Count the pairs.`;
      return null;
    },
  };
}

/**
 * Even n: how many pairs (typed), then n = ☐ + ☐. About 1 time in 3 the
 * problem is words only, as on the Test (round 1, C1-02): "Write 16 as equal
 * addends." with just the n = ☐ + ☐ step; the counters appear after a wrong
 * try, and Show me pairs and splits them.
 */
function evenSplitProblem(size: "small" | "larger"): Problem {
  const n = size === "small" ? pick(evens(4, 10)) : pick(evens(12, 20));
  const h = n / 2;
  const seed = randInt(1, 100000);
  const play = splitFrames(n, seed);
  const wrapUp = (
    <>
      {n} = {A(h)} + {B(h)}. They are equal addends.
    </>
  );
  if (Math.random() < 1 / 3)
    return {
      title: "Equal addends",
      bucket: sizeBucket(n),
      story: <>Write {n} as equal addends.</>,
      visual: (done, help) => {
        if (showing(help, 0)) return <Pic frames={play} run="once" label={`${n} counters paired and split`} />;
        if (done >= 1) return <Pic frames={play.slice(-1)} run="end" label={`${n} counters split`} say={false} />;
        if (pointing(help, 0)) return <Pic frames={countersFrame(n, seed, "scatter", "g")} run="end" label={`${n} counters`} say={false} />;
        return null;
      },
      steps: [
        splitStep(
          n,
          play,
          <>
            {n} = {A("☐")} + {B("☐")}.
          </>
        ),
      ],
      wrapUp,
    };
  return {
    title: "Equal addends",
    bucket: sizeBucket(n),
    story: <>Here are {n} counters. Write {n} as equal addends.</>,
    visual: (done, help) => {
      if (showing(help, 1)) return <Pic frames={play.slice(1)} run="once" label={`${n} counters split`} />;
      if (showing(help, 0)) return <Pic frames={play.slice(0, 2)} run="once" label={`${n} counters pair up`} say={false} />;
      if (done >= 2 || pointing(help, 1)) return <Pic frames={play.slice(2, 3)} run="end" label={`${n} counters split into two rows`} say={false} />;
      if (done >= 1 || pointing(help, 0)) return <Pic frames={pairedFrame(n, false, "g")} run="end" label={`${n} counters in pairs`} say={false} />;
      return <Pic frames={countersFrame(n, seed, "scatter", "g")} run="end" label={`${n} counters`} say={false} />;
    },
    steps: [
      {
        kind: "number",
        prompt: "Pair them up. How many pairs?",
        hint: "Make pairs of 2. Count the pairs.",
        showMe: `Pair them up. ${h} pairs.`,
        explain: `${h} pairs.`,
        answer: h,
        diagnose: (v) => (v === n ? "That is how many counters. Count the pairs." : null),
      },
      splitStep(
        n,
        play.slice(1),
        <>
          Split each pair. {n} = {A("☐")} + {B("☐")}.
        </>
      ),
    ],
    wrapUp,
  };
}

/** Lee wrote n = a + b. Right (equal) 1 time in 3; else fix it. */
function leeProblem(): Problem {
  const n = pick(evens(6, 20));
  const h = n / 2;
  const right = Math.random() < 1 / 3;
  const m = right ? 0 : pick(h >= 3 ? [1, 2] : [1]);
  const a = h - m;
  const b = h + m;
  const next = pick(evens(4, 20).filter((x) => x !== n));
  const nextSeed = randInt(1, 100000);
  const nextPlay = splitFrames(next, nextSeed);
  const fix = right ? null : fixFrames(a, b);
  return {
    title: "Is Lee right?",
    bucket: right ? sizeBucket(n) : "invalidEqualAddendsTrap",
    story: (
      <>
        Lee wrote {n} = {A(a)} + {B(b)}.
      </>
    ),
    visual: (done, help) => {
      if (fix && showing(help, 1)) return <Pic frames={fix.slice(1)} run="once" label={`${a} and ${b} made equal`} />;
      if (fix && done >= 2) return <Pic frames={fix.slice(3, 4)} run="end" label={`${h} and ${h}`} say={false} />;
      if (right && showing(help, 1)) return <Pic frames={nextPlay} run="once" label={`${next} counters split`} />;
      if (right && done >= 2) return <Pic frames={nextPlay.slice(-1)} run="end" label={`${next} counters split`} say={false} />;
      if (right && done >= 1) return <Pic frames={pointing(help, 1) ? pairedFrame(next, false, "g") : countersFrame(next, nextSeed, "scatter", "g")} run="end" label={`${next} counters`} say={false} />;
      return <Pic frames={twoRowsFrame(a, b, { ringExtra: pointing(help, 0) || (!!fix && (done >= 1 || pointing(help, 1))) })} run="end" label={`${a} counters on top, ${b} below`} say={false} />;
    },
    steps: [
      choice(
        {
          prompt: (
            <>
              Are {A(a)} and {B(b)} equal addends?
            </>
          ),
          hint: "Look at the two rows. Are they the same?",
          showMe: right ? "Both rows are the same." : <>The {B("bottom row")} has more.</>,
          explain: right ? <>Yes. {A(a)} and {B(b)} are the same.</> : <>No. {A(a)} and {B(b)} are not the same.</>,
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
      right
        ? splitStep(next, nextPlay, <>Lee is right. Now you try. Here are {next} counters. {next} = {A("☐")} + {B("☐")}.</>)
        : splitStep(
            n,
            fix!.slice(1),
            <>
              Fix it. {n} = {A("☐")} + {B("☐")}. Use equal addends.
            </>,
            // The picture is two rows here, not pairs (round 1, C1-08).
            <>Move some from the {B("bottom row")} up. Make the rows the same.</>
          ),
    ],
    wrapUp: right ? (
      <>
        {n} = {A(h)} + {B(h)} and {next} = {A(next / 2)} + {B(next / 2)}.
      </>
    ) : (
      <>
        {A(a)} + {B(b)} makes {n}, but the parts are not the same. {n} = {A(h)} + {B(h)}.
      </>
    ),
  };
}

/**
 * Can n split into equal addends? Odd 2 times in 3 (the trap); an even one
 * counts for its size bucket. About 1 time in 3 it is words only, as on the
 * Test (round 1, C1-02): "Can 15 split into equal addends?" first, the
 * counters only after a wrong try (pairs on Show me), then the rest of the
 * problem (the left-over counter, or n = ☐ + ☐).
 */
function canSplitProblem(target?: string): Problem {
  const odd = target === "oddNumberTrap" ? Math.random() < 2 / 3 : Math.random() < 0.5;
  const n = odd ? randInt(2, 9) * 2 + 1 : pick(evens(6, 20));
  const P = Math.floor(n / 2);
  const seed = randInt(1, 100000);
  const play = splitFrames(n, seed);
  const ask = (k: number) =>
    choice(
      {
        prompt: `Can ${n} split into equal addends?`,
        hint: k === 0 ? "Pair them up. Is one left over?" : "Split each pair. Are the two parts the same?",
        showMe: odd ? (
          <>
            {A(P + 1)} and {B(P)}. Not the same.
          </>
        ) : (
          <>
            {A(P)} and {B(P)}. The same.
          </>
        ),
        // Round 3 (E3-53): words-only step 1 (k = 0) gives the reason only; the next step asks the left over / the addends.
        explain: k === 0 ? (odd ? <>No. {n} is odd.</> : <>Yes. {n} is even.</>) : odd ? <>No. {n} is odd. 1 is {V("left over")}.</> : <>Yes. {n} = {A(P)} + {B(P)}.</>,
      },
      odd ? "No" : "Yes",
      [odd ? "Yes" : "No"]
    );
  const leftStep: Step = {
    kind: "number",
    prompt: <>How many are {V("left over")}?</>,
    hint: "Look for a counter with no partner.",
    showMe: odd ? <>One counter has no partner. 1 is {V("left over")}.</> : <>Every counter has a partner. 0 are {V("left over")}.</>,
    explain: odd ? <>1 is {V("left over")}.</> : <>None are {V("left over")}.</>,
    answer: n % 2,
    tone: "c",
  };
  const wrapUp = odd ? (
    <>
      {n} is odd. It has no equal addends. {A(P + 1)} and {B(P)} are not the same.
    </>
  ) : (
    <>
      {n} is even. {n} = {A(P)} + {B(P)}.
    </>
  );
  if (Math.random() < 1 / 3)
    return {
      title: "Can it split?",
      bucket: odd ? "oddNumberTrap" : sizeBucket(n),
      story: null,
      visual: (done, help) => {
        // Round 2 (C2-05): step 1's Show me stops at "Split each pair." (no ring, no "1 is left over", no filled equation).
        if (showing(help, 0)) return <Pic frames={splitShow(n, seed)} run="once" label={`${n} counters paired and split`} />;
        if (showing(help, 1)) return <Pic frames={play} run="once" label={`${n} counters paired and split`} />;
        if (done >= 2) return <Pic frames={play.slice(-1)} run="end" label={`${n} counters split`} say={false} />;
        // Step 2 works from the pairs (no ring, no sentence): the split picture would show its answer.
        if (done >= 1) return <Pic frames={pairedFrame(n, false, "g")} run="end" label={`${n} counters in pairs`} say={false} />;
        if (pointing(help, 0)) return <Pic frames={countersFrame(n, seed, "scatter", "g")} run="end" label={`${n} counters`} say={false} />;
        return null;
      },
      steps: [
        ask(0),
        odd
          ? // Round 2 (E2-48): the picture already shows the pairs.
            { ...leftStep, prompt: <>Look at the pairs. How many are {V("left over")}?</> }
          : splitStep(
              n,
              play,
              <>
                {n} = {A("☐")} + {B("☐")}.
              </>
            ),
      ],
      wrapUp,
    };
  return {
    title: "Can it split?",
    bucket: odd ? "oddNumberTrap" : sizeBucket(n),
    story: <>Here are {n} counters.</>,
    visual: (done, help) => {
      if (showing(help, 2)) return <Pic frames={play.slice(1)} run="once" label={`${n} counters split`} />;
      // Round 2 (C2-05): no ring on the "How many pairs?" Show me (the next step asks how many are left over).
      if (showing(help, 0)) return <Pic frames={splitShow(n, seed).slice(0, 2)} run="once" label={`${n} counters pair up`} say={false} />;
      if (done >= 3) return <Pic frames={play.slice(-1)} run="end" label={`${n} counters split`} say={false} />;
      if (done >= 1 || pointing(help, 0)) return <Pic frames={pairedFrame(n, done >= 2 || pointing(help, 1) || showing(help, 1), "g")} run="end" label={`${n} counters in pairs`} say={false} />;
      return <Pic frames={countersFrame(n, seed, "scatter", "g")} run="end" label={`${n} counters`} say={false} />;
    },
    steps: [
      {
        kind: "number",
        prompt: "Pair them up. How many pairs?",
        hint: "Make pairs of 2. Count the pairs.",
        showMe: `Pair them up. ${P} pairs.`,
        explain: `${P} pairs.`,
        answer: P,
        diagnose: (v) => (v === n ? "That is how many counters. Count the pairs." : null),
      },
      leftStep,
      ask(2),
    ],
    wrapUp,
  };
}

function Preview() {
  return <FramePlayer frames={splitFrames(12, 31).slice(-1)} run="end" label="12 counters split into 6 and 6" noSay />;
}

export const evenNumbersAsEqualAddends: Unit = {
  id: "evenNumbersAsEqualAddends",
  title: "Equal Addends",
  goal: "Write an even number as two equal addends, like 14 = 7 + 7.",
  standard: "2.OA.3",
  keyIdea: (
    <>
      <p>7 and 7 are equal addends. They are the same. 14 = 7 + 7.</p>
      <p>Pair up the counters. Split each pair. An even number splits into equal addends. An odd number has 1 left over. It has no equal addends.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Equal addends", make: (b) => evenSplitProblem(b === "largerEvenSplit" ? "larger" : b === "smallEvenSplit" ? "small" : Math.random() < 0.5 ? "small" : "larger"), buckets: ["smallEvenSplit", "largerEvenSplit"], bucketNames: { smallEvenSplit: "Small number", largerEvenSplit: "Bigger number" } },
    { label: "Is Lee right?", make: leeProblem, buckets: ["invalidEqualAddendsTrap"] },
    { label: "Can it split?", make: canSplitProblem, buckets: ["oddNumberTrap"] },
  ],
  requiredBuckets: ["smallEvenSplit", "largerEvenSplit", "invalidEqualAddendsTrap", "oddNumberTrap"],
  test: evenNumbersAsEqualAddendsTest,
};
