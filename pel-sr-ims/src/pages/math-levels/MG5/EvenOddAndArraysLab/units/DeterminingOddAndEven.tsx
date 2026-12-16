import { useState } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { playMs, type Run } from "../../../shared/anim/timing";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { CfuToggle } from "../../../shared/components/CfuQuestion";
import { Toned } from "../../../shared/components/colorWords";
import { Stepper } from "../../../shared/engine/controls";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { pick, randInt } from "../../../shared/lib/math";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import type { Unit } from "../../../shared/units/types";
import { FramePlayer, MADE_H, Ns, countBy2Frames, countersFrame, frameWaits, madePairsFrame, mixUpFrames, nWord, pairUpFrames, pairedFrame, rowsPairedFrame, type Frame } from "../../../shared/anim/DotFrames";
import { determiningOddAndEvenTest } from "./DeterminingOddAndEvenTest";

/*
 * Unit 1: Odd or Even (2.OA.3). Rebuilt 2026-12-03 (round-0 build, from the
 * approved mockup): moving pictures side by side (8 is even | 9 is odd), tabs
 * "Mix them up" and "Count by 2s"; a one-at-a-time Check (KCheck) with "Look
 * here" and show-it; Practice with the help ladder and colored words.
 * Odd and even come from pairing. "Ends in 0, 2, 4, 6, 8" is only something we
 * notice from the pairs (Mr. Lee 2026-12-03, decision 2).
 * Colors: counters blue, "pairs" blue, a counter with no partner and the
 * words "left over" violet.
 */

const showing = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;
const runOf = (m: CheckMode): Run => (m === "show" ? "once" : m === "done" ? "end" : "start");
const pairsW = (t = "pairs") => <Toned tone="a">{t}</Toned>;
const leftW = (t = "left over") => <Toned tone="c">{t}</Toned>;

/** A Check / Practice picture: frames played for a mode (no caption in Practice stills). */
function Pic({ frames, run, label, say = true }: { frames: Frame[]; run: Run; label: string; say?: boolean }) {
  return <FramePlayer key={run} frames={frames} run={run} label={label} noSay={!say} />;
}

// ============================================================================
// EXPLORE frames (fixed; the Check's numbers are not used here)
// ============================================================================

const EIGHT = pairUpFrames(8, 11);
const NINE = pairUpFrames(9, 23);
const MIX = mixUpFrames(12, 77);
const BY2 = countBy2Frames();

const LOOK = {
  even: { target: "u1-even", label: "Explore: 8 is even", say: "Look here. Pair them up. Is one left over?" },
  odd: { target: "u1-odd", label: "Explore: 9 is odd", say: "Look here. 1 is left over." },
  mix: { target: "u1-mix", label: "Explore: Mix them up", say: "Look here. Mix them up. Pair them again." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING — 4 questions, one at a time (3 start typed)
// ============================================================================

// Round 1 (C1-01): Check 1 starts with 10 counters; 14 moved to Check 3 (10 there would repeat Check 1).
const Q1N = 10;
const Q2N = 11;
const Q3N = 14;
const Q3TWIN = 7;
const Q4N = 16;

function OddEvenCheck({ onComplete }: { onComplete?: () => void }) {
  // Show-its stop at the step asked (round 1, C1-04): Check 1 at the last
  // "Pairs: …" frame; Checks 2 and 4 before "n is odd / even" (their follow-up).
  const q1 = pairUpFrames(Q1N, 57).slice(0, Math.floor(Q1N / 2) + 1);
  const q2 = pairUpFrames(Q2N, 31, "rows").slice(0, -1);
  const q4 = pairUpFrames(Q4N, 41, "rows").slice(0, -1);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // 1. Pairs, then left over, then odd or even (mixed-up counters: pair them yourself).
        (done) => (
          <TypeCheck
            n={1}
            prompt={<>Pair them up. How many {pairsW()}?</>}
            answer={5}
            tone="a"
            picture={(m) => <Pic frames={q1} run={runOf(m)} label={`${Q1N} counters, mixed up`} />}
            nudge="Make pairs of 2. Count the pairs."
            why={{ 10: "That is how many counters. Count the pairs.", 4: "Count again. Touch each pair.", 6: "Count again. Touch each pair." }}
            showText={<>Watch. {pairsW("Pairs")}: 1, 2, 3, 4, 5.</>}
            praise={<>Yes! 5 {pairsW()}.</>}
            look={LOOK.even}
            then={[
              {
                prompt: <>How many are {leftW()}?</>,
                answer: 0,
                tone: "c",
                picture: () => <Pic frames={pairedFrame(Q1N, false)} run="end" label={`${Q1N} counters in 5 pairs`} say={false} />,
                nudge: "Look for a counter with no partner.",
                why: { 1: "Look again. Does every counter have a partner?" },
                showText: <>Every counter has a partner. 0 are {leftW()}.</>,
                praise: <>Yes! None are {leftW()}.</>,
              },
              {
                prompt: `Is ${Q1N} odd or even?`,
                answer: "even",
                options: [
                  { id: "odd", label: "Odd" },
                  { id: "even", label: "Even" },
                ],
                nudge: "Look at the pairs.",
                why: { odd: <>An odd number has 1 {leftW()}. Here none are {leftW()}.</> },
                showText: <>None are {leftW()}. {Q1N} is even.</>,
                praise: `Yes! ${Q1N} is even.`,
              },
            ]}
            onComplete={done}
          />
        ),
        // 2. An odd number: the counter with no partner.
        (done) => (
          <TypeCheck
            n={2}
            prompt={<>Pair them up. How many are {leftW()}?</>}
            answer={1}
            tone="c"
            picture={(m) => <Pic frames={q2} run={runOf(m)} label={`${Q2N} counters in rows`} />}
            nudge="Make pairs. Is one counter alone?"
            why={{ 0: "Look again. Does every counter have a partner?", 11: "That is all of them. How many have no partner?", 5: "That is how many pairs. How many have no partner?" }}
            showText={<>Watch. 5 {pairsW()}. 1 is {leftW()}.</>}
            praise={<>Yes! 1 is {leftW()}.</>}
            look={LOOK.odd}
            then={[
              {
                prompt: "Is 11 odd or even?",
                answer: "odd",
                options: [
                  { id: "odd", label: "Odd" },
                  { id: "even", label: "Even" },
                ],
                nudge: "Look at the counter with no partner.",
                why: { even: <>An even number has none {leftW()}. Here 1 is {leftW()}.</> },
                showText: <>1 is {leftW()}. 11 is odd.</>,
                praise: "Yes! 11 is odd.",
              },
            ]}
            onComplete={done}
          />
        ),
        // 3. Mixing them up does not change the number (or odd / even). Twin: 7, odd.
        (done) => (
          <PickCheck
            n={3}
            prompt={<>Sam had {Q3N} counters in {pairsW()}. He mixed them up. Did the number of counters change?</>}
            picture={<Pic frames={mixUpFrames(Q3N, 5)} run="start" label={`${Q3N} counters in pairs`} say={false} />}
            showPicture={<Pic frames={mixUpFrames(Q3N, 5).slice(0, 2)} run="once" label={`${Q3N} counters mixed up`} say={false} />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Mixing moves them. It does not add or take away." }}
            showText={<>Watch. Mix them up. We did not add any. We did not take any away. Still {Q3N}.</>}
            praise={<>Right! Still {Q3N}.</>}
            look={LOOK.mix}
            twin={{
              prompt: <>Ana had {Q3TWIN} counters. She mixed them up. Did the number of counters change?</>,
              // No ring at first (round 1): the follow-up asks "odd or even now?".
              picture: <Pic frames={mixUpFrames(Q3TWIN, 9, false)} run="start" label={`${Q3TWIN} counters`} say={false} />,
              showPicture: <Pic frames={mixUpFrames(Q3TWIN, 9, false).slice(0, 2)} run="once" label={`${Q3TWIN} counters mixed up`} say={false} />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "no",
              why: { yes: "Mixing moves them. It does not add or take away." },
              showText: <>Watch. Mix them up. We did not add any. We did not take any away. Still {Q3TWIN}.</>,
              praise: <>Right! Still {Q3TWIN}.</>,
              then: [
                {
                  prompt: "Is 7 odd or even now?",
                  answer: "odd",
                  options: [
                    { id: "odd", label: "Odd" },
                    { id: "even", label: "Even" },
                  ],
                  picture: () => <Pic frames={mixUpFrames(Q3TWIN, 9).slice(1, 2)} run="end" label="7 counters, mixed up" say={false} />,
                  nudge: "Pair them up.",
                  why: { even: <>Pair them up. 1 is {leftW()}.</> },
                  showText: <>3 {pairsW()}. 1 is {leftW()}. 7 is still odd.</>,
                  praise: "Yes! Still odd.",
                },
              ],
            }}
            then={[
              {
                prompt: `Is ${Q3N} odd or even now?`,
                answer: "even",
                options: [
                  { id: "odd", label: "Odd" },
                  { id: "even", label: "Even" },
                ],
                picture: (m) => <Pic frames={mixUpFrames(Q3N, 5).slice(1)} run={m === "show" ? "once" : m === "done" ? "end" : "start"} label={`${Q3N} counters, mixed up`} say={m === "show"} />,
                nudge: "Pair them up.",
                why: { odd: <>Pair them up. None are {leftW()}.</> },
                showText: <>7 {pairsW()}. None are {leftW()}. Still even.</>,
                praise: "Yes! Still even.",
              },
            ]}
            onComplete={done}
          />
        ),
        // 4. "It ends in 6": check by pairing (the pattern is noticed, pairing decides).
        (done) => (
          <TypeCheck
            n={4}
            prompt={<>Mia says 16 is even because it ends in 6. Pair them up. How many are {leftW()}?</>}
            answer={0}
            tone="c"
            picture={(m) => <Pic frames={q4} run={runOf(m)} label={`${Q4N} counters in rows`} />}
            nudge="Make pairs. Is any counter alone?"
            why={{ 1: "Look again. Does every counter have a partner?", 8: "That is how many pairs. How many have no partner?", 16: "That is all of them. How many have no partner?" }}
            showText={<>Watch. 8 {pairsW()}. None are {leftW()}.</>}
            praise={<>Yes! None are {leftW()}.</>}
            look={LOOK.even}
            then={[
              {
                prompt: "Is Mia right?",
                answer: "yes",
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                nudge: "Look at the pairs.",
                why: { no: "Look at the pairs. Is any counter alone?" },
                showText: <>8 {pairsW()}. None are {leftW()}. 16 is even.</>,
                praise: "Yes! The pairs show it. 16 is even.",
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

function WatchPairs() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="8 and 9"
      examples={[
        {
          id: "even8",
          label: "8 is even",
          spot: LOOK.even.target,
          lookFrom: 1,
          say: "Pair them up. No counter is left over. 8 is even.",
          render: (p) => <FramePlayer frames={EIGHT} label="8 counters pair up" {...p} />,
        },
        {
          id: "odd9",
          label: "9 is odd",
          spot: LOOK.odd.target,
          lookFrom: 3,
          say: "Pair them up. 1 is left over. It has no partner. 9 is odd.",
          render: (p) => <FramePlayer frames={NINE} label="9 counters pair up, 1 left over" {...p} />,
        },
        {
          id: "mix",
          label: "Mix them up",
          spot: LOOK.mix.target,
          say: "Mix them up. Pair them again. Still 12. Still even.",
          render: (p) => <FramePlayer frames={MIX} label="12 counters in pairs are mixed up and paired again" {...p} />,
        },
        {
          id: "by2",
          label: "Skip count by 2s",
          say: (
            <>
              Skip count by <Ns n={2} />. Even numbers end in 0, 2, 4, 6 or 8. Not sure? Pair them up.
            </>
          ),
          render: (p) => <FramePlayer frames={BY2} label="pairs counted by 2s up to 20" {...p} />,
        },
      ]}
    />
  );
}

/**
 * Now you try (round 1, C1-01, decided for Mr. Lee while away): the student
 * does the pairing. Each "Make a pair" tap slides the next 2 counters into a
 * pair column and says "Pairs: N". With 0 or 1 counter left the button grays
 * out; a counter with no partner moves beside the pairs with the violet ring.
 */
function MakePairs({ n }: { n: number }) {
  const [k, setK] = useState(0);
  const P = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const done = k >= P;
  const say =
    k === 0 ? (
      <>{nWord(n, "counter")}. A pair is 2.</>
    ) : !done ? (
      <>
        {pairsW("Pairs")}: {k}.
      </>
    ) : odd ? (
      <>
        {pairsW("Pairs")}: {k}. 1 is {leftW()}. {n} is <Toned tone="c">odd</Toned>.
      </>
    ) : (
      <>
        {pairsW("Pairs")}: {k}. None {leftW()}. {n} is <Toned tone="c">even</Toned>.
      </>
    );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <FramePlayer frames={[madePairsFrame(n, n * 13 + 5, k)]} height={MADE_H} run="end" label={`${n} counters, ${nWord(Math.min(k, P), "pair")} made`} noSay />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }} autoPlay={k > 0} autoPlayKey={`${n}-${k}`}>
        {say}
      </ReadAloud>
      <div className="control-row">
        <button type="button" className="btn" disabled={done} onClick={() => setK((v) => Math.min(P, v + 1))}>
          Make a pair
        </button>
        <button type="button" className="btn ghost" disabled={k === 0} onClick={() => setK(0)}>
          Start over
        </button>
      </div>
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // Starts at 6: no Check answer.
  const [n, setN] = useState(6);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchPairs />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try. Pick how many counters. Tap Make a pair.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Counters" value={n} min={2} max={20} step={1} onChange={setN} tone="a" />
        {!introActive && <CfuToggle on={showCheck} onToggle={() => setShowCheck((v) => !v)} />}
      </div>
      <MakePairs key={n} n={n} />
      {(introActive || showCheck) && <OddEvenCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — one problem type, 5 buckets (plan.md). Each problem: how many
// pairs (typed), how many left over (typed), then odd or even (small and
// mixed-up groups) or "Mia says … Is she right?" (larger groups; she is right
// half the time, so the button changes).
// ============================================================================

type Bucket = "smallEven" | "smallOdd" | "largerEven" | "largerOdd" | "scattered";
const BUCKETS: Bucket[] = ["smallEven", "smallOdd", "largerEven", "largerOdd", "scattered"];
const evens = (a: number, b: number) => Array.from({ length: (b - a) / 2 + 1 }, (_, k) => a + 2 * k);

function oddEvenProblem(target?: string): Problem {
  const bucket = (BUCKETS.includes(target as Bucket) ? target : pick(BUCKETS)) as Bucket;
  const n =
    bucket === "smallEven" ? pick(evens(4, 10)) : bucket === "smallOdd" ? pick(evens(3, 9)) : bucket === "largerEven" ? pick(evens(12, 20)) : bucket === "largerOdd" ? pick(evens(11, 19)) : randInt(6, 20);
  const larger = bucket === "largerEven" || bucket === "largerOdd";
  // Round 1 (C1-01): the "rows" buckets draw two lined-up rows (each column a pair, the odd one sticks out); mixed-up stays mixed up.
  // Round 2 (C2-02, decided for Mr. Lee while away): larger groups draw rows of 5 about half the time, as on the Test and Checks 2 and 4.
  // Round 3 (C3-01): small groups of 6+ also draw rows of 5 about half the time, as on the small Test questions (3-5 is one row either way).
  const from = bucket === "scattered" ? "scatter" : (larger || n >= 6) && Math.random() < 0.5 ? "rows" : "lines";
  const seed = randInt(1, 100000);
  const P = Math.floor(n / 2);
  const left = n % 2;
  const word = left ? "odd" : "even";
  // Mia is right half the time.
  const miaSays = Math.random() < 0.5 ? word : left ? "even" : "odd";
  const miaRight = miaSays === word;
  // Show me for "How many pairs?" stops at the last "Pairs: …" frame (round 1, C1-03).
  const play = pairUpFrames(n, seed, from).slice(0, P + 1);
  const still = countersFrame(n, seed, from);

  const story =
    bucket === "scattered" ? (
      <>Sam mixed up his counters. Pair them up.</>
    ) : larger ? (
      <>
        Mia says {n} is {miaSays}. Pair them up to check.
      </>
    ) : (
      <>Pair up the counters.</>
    );

  return {
    title: "Odd or even?",
    bucket,
    story,
    visual: (done, help) => {
      if (showing(help, 0)) return <Pic frames={play} run="once" label={`${n} counters pair up`} />;
      if (showing(help, 1)) return <Pic frames={pairedFrame(n, true)} run="end" label={`${n} counters in pairs`} say={false} />;
      // Round 3 (C3-03): a rows-of-5 group keeps its rows for the step-1 help picture, with the pairs drawn across the row break.
      if (done < 1 && pointing(help, 0) && from === "rows") return <Pic frames={rowsPairedFrame(n)} run="end" label={`${n} counters in rows of 5, in pairs`} say={false} />;
      if (done >= 1 || pointing(help, 0)) return <Pic frames={pairedFrame(n, done >= 2 || pointing(help, 1))} run="end" label={`${n} counters in pairs`} say={false} />;
      return <Pic frames={still} run="end" label={`${n} counters`} say={false} />;
    },
    steps: [
      {
        kind: "number",
        prompt: <>How many {pairsW()} can you make?</>,
        hint: from === "rows" ? "Make pairs of 2. The last one in a row can pair with the next row." : "Make pairs of 2. Count the pairs.",
        showMe: <>{pairsW("Pairs")}: {Array.from({ length: P }, (_, k) => k + 1).join(", ")}.</>,
        showMeHoldMs: playMs(frameWaits(play)),
        explain: <>{P} {pairsW(P === 1 ? "pair" : "pairs")}.</>,
        answer: P,
        tone: "a",
        diagnose: (v) => (v === n ? "That is how many counters. Count the pairs." : v === P + 1 ? "Count the pairs. A pair has 2." : null),
      },
      {
        kind: "number",
        prompt: <>How many are {leftW()}?</>,
        hint: "Look for a counter with no partner.",
        showMe: left ? <>One counter has no partner. 1 is {leftW()}.</> : <>Every counter has a partner. 0 are {leftW()}.</>,
        explain: left ? <>1 is {leftW()}.</> : <>None are {leftW()}.</>,
        answer: left,
        tone: "c",
        // Round 2 (C2-07): only when P is not also the right answer (n = 3: P = 1 = left over).
        diagnose: (v) => (v === P && P !== left ? "That is how many pairs. How many have no partner?" : v === n ? "That is all of them. How many have no partner?" : v > 1 ? "Look again. Make more pairs." : null),
      },
      larger
        ? choice(
            {
              prompt: `Mia says ${n} is ${miaSays}. Is she right?`,
              hint: <>Even: none {leftW()}. Odd: 1 {leftW()}.</>,
              showMe: <>{left ? <>1 is {leftW()}.</> : <>None are {leftW()}.</>} {n} is {word}.</>,
              explain: miaRight ? `Yes. ${n} is ${word}.` : `No. ${n} is ${word}.`,
            },
            miaRight ? "Yes" : "No",
            [miaRight ? "No" : "Yes"]
          )
        : choice(
            {
              prompt: `Is ${n} odd or even?`,
              hint: <>Even: none {leftW()}. Odd: 1 {leftW()}.</>,
              showMe: <>{left ? <>1 is {leftW()}.</> : <>None are {leftW()}.</>} {n} is {word}.</>,
              explain: `${n} is ${word}.`,
            },
            left ? "Odd" : "Even",
            [left ? "Even" : "Odd"]
          ),
    ],
    wrapUp: (
      <>
        {P} {pairsW(P === 1 ? "pair" : "pairs")}. {left ? <>1 is {leftW()}.</> : <>None are {leftW()}.</>} {n} is {word}.
        {bucket === "scattered" ? " Mixing them up does not change the number." : ""}
      </>
    ),
  };
}

function Preview() {
  return <FramePlayer frames={pairedFrame(9, true)} run="end" label="9 counters in pairs, 1 left over" noSay />;
}

export const determiningOddAndEven: Unit = {
  id: "determiningOddAndEven",
  title: "Odd or Even",
  goal: "Pair up the counters. None left over: even. 1 left over: odd.",
  standard: "2.OA.3",
  keyIdea: (
    <>
      <p>Pair them up. None left over: even. 1 left over: odd.</p>
      <p>Mixing them up does not change the number. Odd stays odd. Even stays even.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [{ label: "Odd or even?", make: oddEvenProblem, buckets: BUCKETS, bucketNames: { smallEven: "Small even number", smallOdd: "Small odd number", largerEven: "Bigger even number", largerOdd: "Bigger odd number", scattered: "Mixed-up dots" } }],
  requiredBuckets: BUCKETS,
  test: determiningOddAndEvenTest,
};
