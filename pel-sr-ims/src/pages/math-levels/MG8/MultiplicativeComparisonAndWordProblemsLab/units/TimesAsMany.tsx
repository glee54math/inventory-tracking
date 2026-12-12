import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { BoardCheck, LinesBoard, lineCells, type WrittenLine } from "../../../shared/components/StepLines";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { barsFrames, groupsToBarsFrames, notMoreFrames, readEqFrames } from "../diagrams/mcScenes";
import { CHECKER, YN, pickTwo, checkPic, eqBits, eqStep, hold, nOf, num, pickStep, planVisual, yesNo } from "../mcKit";
import { COUNT_THINGS, drawTimes, wrongTimesClaim } from "../mcLogic";
import { B, O, V } from "../mcWords";
import { timesAsManyTest } from "./TimesAsManyTest";

// ============================================================================
// Unit 1: Times As Many (4.OA.1). Rebuilt 2026-12-12 from the approved mockup
// and Mr. Lee's answers (1A bags → blocks → bars, 2A colors, 3A "4 × 3 = n"
// in stories and "35 = 5 × 7" in reading questions, 4A both readings, note
// u1: "n" on top of the bracket). Watch numbers: Mia 3 / Jo 4 times; 35 = 5 × 7.
// ============================================================================

export const UNIT_ID = "timesAsMany";

export const LOOK = {
  blocks: { target: "u1-blocks", label: "Explore: From groups to bars", say: "Look here. 4 times as many is 4 blocks of 3." },
  eq: { target: "u1-eq", label: "Explore: From groups to bars", say: "Look here. Write the number of blocks first: 4 × 3 = n." },
  read: { target: "u1-read", label: "Explore: Read the equation", say: "Look here. 35 = 5 × 7. 35 is 5 times as many as 7." },
  turn: { target: "u1-turn", label: "Explore: Read the equation", say: "Look here. Turn it. 35 is also 7 times as many as 5." },
  more: { target: "u1-more", label: "Explore: Not more", say: "Look here. 4 times as many is not 4 more." },
};

const exGroups = groupsToBarsFrames(3, 4, "Mia", "Jo", "stickers");
const exRead = readEqFrames(5, 7);
const exMore = notMoreFrames(3, 4, "Mia");

// ============================================================================
// CHECK FOR UNDERSTANDING (plan Unit 1, 5 questions)
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const kb = barsFrames({ a: "Kim", b: "Ben", one: 5, kind: "times", k: 3, thing: "shells" });
  const r42 = readEqFrames(6, 7);
  // Round 1, C1-05a / C1-06: not the Watch's numbers (4 times as many is 12); the times total stays "?" until the follow-up's Show me.
  const nm = notMoreFrames(9, 5, "", "stickers", { hideTimes: true });
  const r24 = readEqFrames(3, 8);
  const lines: WrittenLine[] = [
    { label: "Equation.", bits: eqBits([3, "×", 5, "=", "n"], "e", { signs: "print", digits: 2 }) },
    { label: "Answer.", bits: eqBits(["n", "=", 15], "a", { tone: "c" }) },
  ];
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="Kim has 5 shells. Ben has 3 times as many. How many blocks of 5 is Ben's bar?"
            answer={3}
            tone="a"
            picture={checkPic(kb.frames, { ask: kb.at.start, from: kb.at.blocks, to: kb.at.blocks }, { label: "Kim's bar and Ben's bar" })}
            nudge="3 times as many: Ben has 3 blocks of 5."
            why={{ 15: "This asks how many blocks. Count the blocks of 5.", 5: "5 is in one block. How many blocks?", 8: "Times as many. Do not add." }}
            showText="Watch: 3 times as many is 3 blocks of 5."
            praise="Yes! 3 blocks of 5."
            look={LOOK.blocks}
            onComplete={done}
          />
        ),
        (done) => (
          <BoardCheck
            n={2}
            prompt="Call Ben's shells n. Write the equation. Then find n."
            board={(cell, view) => <LinesBoard lines={lines} cell={cell} now={view.finished ? 2 : view.step} />}
            steps={[
              {
                cells: lineCells(lines[0]),
                name: "Write the equation.",
                hint: "Ben has 3 blocks of 5. Write the number of blocks first.",
                show: "Watch: 3 × 5 = n.",
                look: LOOK.eq,
                diagnose: (v) => (v[0] === 5 && v[1] === 3 ? "Same total. Write the number of blocks first." : v[0] === 15 || v[1] === 15 ? "Write the number of blocks first, then what is in each block." : null),
              },
              {
                cells: lineCells(lines[1]),
                name: "Find n.",
                hint: "3 × 5 = ?",
                show: "Watch: 3 × 5 = 15. n = 15.",
                look: LOOK.eq,
                diagnose: (v) => (v[0] === 8 ? "Multiply. Do not add." : null),
                praise: "Yes! n = 15. Ben has 15 shells.",
              },
            ]}
            picture={(i, mode) => checkPic(kb.frames, i === 0 ? { ask: kb.at.blocks, from: kb.at.eq, to: kb.at.eq } : { ask: kb.at.eq, from: kb.at.end, to: kb.at.end }, { label: "Kim's bar and Ben's bar" })(mode)}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={`42 = 6 × 7. ${CHECKER.u1} says 42 is 6 times as many as 7. Is she right?`}
            picture={checkPic(r42.frames, { ask: r42.at.start, from: r42.at.blocks, to: r42.at.read }, { label: "42 = 6 × 7 on bars" })}
            showPicture={checkPic(r42.frames, { ask: r42.at.start, from: r42.at.blocks, to: r42.at.read })("show")}
            options={YN}
            answer="yes"
            why={{ no: "6 blocks of 7 make 42. Look at the picture." }}
            showText="Watch: 6 blocks of 7 make 42. 42 is 6 times as many as 7."
            praise="Yes! 42 is 6 times as many as 7."
            look={LOOK.read}
            then={[
              {
                prompt: "42 is also ☐ times as many as 6.",
                answer: 7,
                tone: "a",
                picture: checkPic(r42.frames, { ask: r42.at.read, from: r42.at.turn, to: r42.at.read2 }, { label: "42 = 7 × 6 on bars" }),
                nudge: "Turn it: 6 × 7 = 7 × 6. How many blocks of 6 make 42?",
                why: { 6: "6 is in each block now. How many blocks?", 42: "42 is the total. How many times?", 36: "Times as many. Do not take away." },
                showText: "Watch: 7 blocks of 6 make 42. 42 is 7 times as many as 6.",
                praise: "Yes! 42 is 7 times as many as 6.",
                look: LOOK.turn,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={`${CHECKER.u1} says 5 times as many as 9 is 14. Is she right?`}
            picture={checkPic(nm.frames, { ask: nm.at.start, from: nm.at.times, to: nm.at.more }, { label: "5 times as many and 5 more" })}
            showPicture={checkPic(nm.frames, { ask: nm.at.start, from: nm.at.times, to: nm.at.more })("show")}
            options={YN}
            answer="no"
            why={{ yes: "14 is 5 more than 9. 5 times as many is 5 blocks of 9." }}
            showText="Watch: 5 times as many as 9 is 5 blocks of 9. 14 is only 5 more."
            praise="Right! 14 is 5 more than 9, not 5 times as many."
            look={LOOK.more}
            then={[
              {
                prompt: "5 times as many as 9 is ☐.",
                answer: 45,
                tone: "c",
                picture: checkPic(nm.frames, { ask: nm.at.more, from: nm.at.end, to: nm.at.end }, { label: "5 blocks of 9" }),
                nudge: "5 blocks of 9. That is 5 × 9.",
                why: { 14: "That is 5 more than 9.", 36: "Count the blocks: 5 blocks of 9.", 54: "5 blocks, not 6." },
                showText: "Watch: 5 × 9 = 45.",
                praise: "Yes! 5 × 9 = 45.",
                look: LOOK.blocks,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={5}
            prompt="Which sentence matches 24 = 3 × 8?"
            picture={checkPic(r24.frames, { ask: r24.at.start, from: r24.at.blocks, to: r24.at.read }, { label: "24 = 3 × 8 on bars" })}
            showPicture={checkPic(r24.frames, { ask: r24.at.start, from: r24.at.blocks, to: r24.at.read })("show")}
            options={[
              { id: "a", label: "24 is 3 times as many as 8." },
              { id: "b", label: "8 is 3 times as many as 24." },
              { id: "c", label: "24 is 3 more than 8." },
            ]}
            answer="a"
            why={{ b: "8 is the small one. 24 is the big one.", c: "3 blocks of 8 make 24. That is times as many, not more." }}
            showText="Watch: 3 blocks of 8 make 24. 24 is 3 times as many as 8."
            praise="Yes! 24 is 3 times as many as 8."
            look={LOOK.read}
            then={[
              {
                prompt: "24 is also ☐ times as many as 3.",
                answer: 8,
                tone: "a",
                picture: checkPic(r24.frames, { ask: r24.at.read, from: r24.at.turn, to: r24.at.read2 }, { label: "24 = 8 × 3 on bars" }),
                nudge: "Turn it: 3 × 8 = 8 × 3. How many blocks of 3 make 24?",
                why: { 3: "3 is in each block now. How many blocks?", 24: "24 is the total. How many times?" },
                showText: "Watch: 8 blocks of 3 make 24.",
                praise: "Yes! 24 is 8 times as many as 3.",
                look: LOOK.turn,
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
      pairLabel="Groups to bars, and read the equation"
      examples={[
        { id: "groups", label: "Mia 3, Jo 4 times as many", spot: LOOK.blocks.target, lookFrom: exGroups.at.blocks, frames: exGroups.frames, moreSpots: [{ spot: LOOK.eq.target, lookFrom: exGroups.at.eq }] },
        { id: "read", label: "35 = 5 × 7", spot: LOOK.read.target, lookFrom: exRead.at.blocks, frames: exRead.frames, moreSpots: [{ spot: LOOK.turn.target, lookFrom: exRead.at.turn }] },
        { id: "more", label: "Not more", spot: LOOK.more.target, lookFrom: exMore.at.times, frames: exMore.frames },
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
      {(introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE (4 buckets)
// ============================================================================

export const U1_BUCKETS = ["timesStory", "readEq", "claimTimes", "sentToEq"] as const;


/** Kim has 5 shells. Ben has 3 times as many. Blocks → ☐ × ☐ = n → n. Half the time words only until help. */
function timesStoryProblem(): Problem {
  const { one, k } = drawTimes({ big: Math.random() < 0.4 });
  const [a, b] = pickTwo();
  const thing = pick(COUNT_THINGS);
  const { frames, at } = barsFrames({ a, b, one, kind: "times", k, thing });
  const steps: Step[] = [
    num(
      <>
        How many <O>{one}</O>s make {b}&apos;s {thing}?
      </>,
      k,
      {
        hint: `${k} times as many: ${b} has ${k} blocks of ${one}.`,
        explain: `${k} blocks of ${one}.`,
        tone: "a",
        diagnose: (v) => (v === k * one ? `This asks how many blocks of ${one}. Read the times.` : v === one ? `${one} is in one block. How many blocks?` : v === k + one ? "Times as many. Do not add." : null),
      }
    ),
    eqStep([k, "×", one, "=", "n"], "e", {
      prompt: <>Call {b}&apos;s {thing} n. Write the equation.</>,
      hint: `${b} has ${k} blocks of ${one}. Write the number of blocks first.`,
      showMe: `${k} × ${one} = n.`,
      signs: "print",
      label: "Equation:",
      turned: "Same total. Write the number of blocks first.",
      digits: 2,
    }),
    num("n = ☐", k * one, {
      hint: `${k} × ${one} = ?`,
      explain: `${k} × ${one} = ${k * one}. ${b} has ${k * one} ${thing}.`,
      diagnose: (v) => (v === k + one ? "Multiply. Do not add." : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.blocks, to: at.blocks },
    { ask: at.blocks, from: at.eq, to: at.eq },
    { ask: at.eq, from: at.end, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "Times as many story",
    bucket: "timesStory",
    story: `${a} has ${one} ${thing}. ${b} has ${k} times as many.`,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${a}'s bar and ${b}'s bar` }),
    wrapUp: `${k} × ${one} = ${k * one}. ${b} has ${k * one} ${thing}.`,
  };
}

/** 56 = 7 × 8: pick the sentence, then the other reading (typed). */
function readEqProblem(): Problem {
  const { one, k } = drawTimes({ max: 120 });
  const N = k * one;
  const { frames, at } = readEqFrames(k, one);
  const steps: Step[] = [
    pickStep(`Which sentence matches ${N} = ${k} × ${one}?`, `${N} is ${k} times as many as ${one}.`, [`${one} is ${k} times as many as ${N}.`, `${N} is ${k} more than ${one}.`], {
      hint: `${k} blocks of ${one} make ${N}. Which number is the big one?`,
      explain: `${N} is ${k} times as many as ${one}.`,
      showMe: `${k} blocks of ${one} make ${N}. So ${N} is ${k} times as many as ${one}.`,
    }),
    num(
      <>
        {N} is also ☐ times as many as <O>{k}</O>.
      </>,
      one,
      {
        hint: `Turn it: ${k} × ${one} = ${one} × ${k}. How many blocks of ${k} make ${N}?`,
        explain: `${one} blocks of ${k} make ${N}.`,
        tone: "a",
        diagnose: (v) => (v === k ? `${k} is in each block now. How many blocks?` : v === N ? `${N} is the total. How many times?` : null),
      }
    ),
    // Round 1, C1-07: write the turned reading as an equation (the step can't be done by elimination).
    eqStep([N, "=", one, "×", k], "t", {
      prompt: (
        <>
          {N} is {one} times as many as <O>{k}</O>. Write it as an equation.
        </>
      ),
      hint: `${one} blocks of ${k} make ${N}. Write the total first. Then the number of blocks.`,
      showMe: `${N} = ${one} × ${k}.`,
      signs: "print",
      label: "Equation:",
      turned: "Same total. Write the number of blocks first.",
      extra: (v) => (v[0] !== null && v[0] !== N && (v[1] === N || v[2] === N) ? `Write the total, ${N}, first.` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.blocks, to: at.read },
    { ask: at.read, from: at.turn, to: at.read2 },
    // Round 2, C2-16: the Show me plays from the first reading to the turned one (not one still frame).
    { ask: at.read2, from: at.read, to: at.read2 },
  ];
  hold(steps, frames, plan);
  return {
    title: "Read the equation",
    bucket: "readEq",
    story: `${N} = ${k} × ${one}. The = means the same as.`,
    steps,
    visual: planVisual(frames, plan, { label: `${N} = ${k} × ${one} on bars` }),
    wrapUp: `${N} is ${k} times as many as ${one}. ${N} is also ${one} times as many as ${k}.`,
  };
}

/**
 * Ana says 4 times as many as 8 is 12. Yes / No (half each), then the answer
 * typed. Round 2, C2-01 (+ E2-41): after a right claim the follow-up asks a
 * Unit 1 skill the claim did not print, (k + 1) times as many (one more
 * block), with its own Show me frame; never a difference (Unit 2 teaches it).
 */
function claimTimesProblem(): Problem {
  // k ≥ 3: with k = 2, a "one group off" wrong claim could be the one amount itself.
  // A right claim asks k + 1 next. Round 3, C3-01: right and wrong claims use the
  // same k (3–9); a right k = 9 claim asks 8 times as many next (one block fewer),
  // never "10 times as many", so no k is always No.
  const right = Math.random() < 0.5;
  let { one, k } = drawTimes();
  while (k === 2) ({ one, k } = drawTimes());
  const k2 = k === 9 ? 8 : k + 1;
  const wrong = wrongTimesClaim(one, k);
  const claim = right ? k * one : wrong.claim;
  const { frames, at } = barsFrames({
    a: "",
    b: "",
    one,
    kind: "times",
    k,
    plusOne: right && k2 > k,
    minusOne: right && k2 < k,
    caps: {
      start: (
        <>
          Start with <O>{one}</O>.
        </>
      ),
      eq: (
        <>
          <B>{k}</B> times as many as <O>{one}</O> is <B>{k}</B> × <O>{one}</O>.
        </>
      ),
      end: (
        <>
          <B>{k}</B> × <O>{one}</O> = <V>{k * one}</V>.
        </>
      ),
    },
  });
  const who = CHECKER.u1;
  const steps: Step[] = [
    yesNo(`Is ${who} right?`, right, {
      hint: `${k} times as many as ${one} is ${k} blocks of ${one}.`,
      explain: right ? `Yes! ${k} × ${one} = ${k * one}.` : `Right! ${claim} is not ${k} times as many as ${one}.`,
      showMe: right ? `${k} blocks of ${one} make ${k * one}. ${who} is right.` : wrong.why === "added" ? `${claim} is ${k} more than ${one}. ${k} times as many is ${k} blocks of ${one}.` : `${claim} is ${nOf(claim / one, "block")} of ${one}, not ${k}.`,
    }),
    // Round 1, C1-02 / round 2, C2-01: a right claim's follow-up asks what the claim did not say.
    right
      ? k2 > k
        ? num(`${k2} times as many as ${one} is ☐.`, k2 * one, {
            hint: `${k} blocks of ${one} make ${k * one}. Add one more block of ${one}.`,
            explain: `${k * one} + ${one} = ${k2 * one}. ${k2} × ${one} = ${k2 * one}.`,
            diagnose: (v) =>
              v === k * one ? `That is ${k} times as many. This asks ${k2} times as many.` : v === k * one + 1 ? `Add one more block of ${one}, not 1.` : v === k2 + one ? "Times as many. Do not add." : null,
          })
        : num(`${k2} times as many as ${one} is ☐.`, k2 * one, {
            hint: `${k} blocks of ${one} make ${k * one}. Take away one block of ${one}.`,
            explain: `${k * one} − ${one} = ${k2 * one}. ${k2} × ${one} = ${k2 * one}.`,
            diagnose: (v) =>
              v === k * one ? `That is ${k} times as many. This asks ${k2} times as many.` : v === k * one - 1 ? `Take away one block of ${one}, not 1.` : v === k2 + one ? "Times as many. Do not add." : null,
          })
      : num(`${k} times as many as ${one} is ☐.`, k * one, {
          hint: `${k} blocks of ${one}. That is ${k} × ${one}.`,
          explain: `${k} × ${one} = ${k * one}.`,
          diagnose: (v) => (v === one + k ? `That is ${k} more than ${one}.` : v === (k + 1) * one || v === (k - 1) * one ? `Count the blocks: ${k} blocks of ${one}.` : null),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.blocks, to: at.eq, playOnMiss: true },
    right ? { ask: at.end, from: at.end, to: at.plus } : { ask: at.eq, from: at.end, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "claimTimes",
    story: `${who} says ${k} times as many as ${one} is ${claim}.`,
    steps,
    visual: planVisual(frames, plan, { label: `${k} times as many as ${one}` }),
    wrapUp: `${k} times as many as ${one} is ${k} × ${one} = ${k * one}.`,
  };
}

/** "☐ is 7 times as many as 8": the number, then ☐ = ☐ × ☐ (how many times first). */
function sentToEqProblem(): Problem {
  const { one, k } = drawTimes({ max: 120 });
  const N = k * one;
  const { frames, at } = barsFrames({
    a: "",
    b: "",
    one,
    kind: "times",
    k,
    letter: "?",
    caps: {
      start: (
        <>
          Start with <O>{one}</O>.
        </>
      ),
      // Round 1, E1-06: no "Call 's amount ?." caption.
      eq: (
        <>
          <B>{k}</B> times as many as <O>{one}</O> is <B>{k}</B> × <O>{one}</O>.
        </>
      ),
      end: (
        <>
          <V>{N}</V> = <B>{k}</B> × <O>{one}</O>.
        </>
      ),
    },
  });
  const steps: Step[] = [
    num(
      <>
        What number is <B>{k}</B> times as many as <O>{one}</O>?
      </>,
      N,
      { hint: `${k} blocks of ${one}. That is ${k} × ${one}.`, explain: `${k} × ${one} = ${N}.`, diagnose: (v) => (v === one + k ? "Times as many. Do not add." : null) }
    ),
    eqStep([N, "=", k, "×", one], "e", {
      prompt: `${N} is ${k} times as many as ${one}. Write it as an equation.`,
      hint: `The total first. Then how many times, then the one amount.`,
      showMe: `${N} = ${k} × ${one}.`,
      signs: "print",
      label: "Equation:",
      turned: "Same total. Write how many times first.",
      extra: (v) => (v[0] !== null && v[0] !== N && (v[1] === N || v[2] === N) ? `Write the total, ${N}, first.` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.blocks, to: at.end },
    // Round 2, C2-16: the Show me plays the equation, then the total (not one still frame).
    { ask: at.end, from: at.eq, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "Sentence to equation",
    bucket: "sentToEq",
    story: `☐ is ${k} times as many as ${one}.`,
    steps,
    visual: planVisual(frames, plan, { label: `${k} times as many as ${one}` }),
    wrapUp: `${N} = ${k} × ${one}. ${N} is ${k} times as many as ${one}.`,
  };
}

export const timesAsMany: Unit = {
  id: UNIT_ID,
  title: "Times As Many",
  goal: "Read an equation like 35 = 5 × 7: 35 is 5 times as many as 7. Write an equation for times as many.",
  standard: "4.OA.1",
  keyIdea: (
    <>
      <p>4 times as many as 3 is 4 blocks of 3: 4 × 3 = 12. Write the number of blocks first.</p>
      <p>35 = 5 × 7. That means 35 is 5 times as many as 7. It also means 35 is 7 times as many as 5.</p>
    </>
  ),
  preview: () => <Still frames={exGroups.frames} k={exGroups.at.blocks} label="Blocks of 3" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Times as many story", make: () => timesStoryProblem(), buckets: ["timesStory"] },
    { label: "Read the equation", make: () => readEqProblem(), buckets: ["readEq"] },
    { label: "Is it right?", make: () => claimTimesProblem(), buckets: ["claimTimes"] },
    { label: "Sentence to equation", make: () => sentToEqProblem(), buckets: ["sentToEq"] },
  ],
  requiredBuckets: [...U1_BUCKETS],
  test: timesAsManyTest,
};
