import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { fourFactsScene, rowsScene, shareScene } from "../diagrams/dwScenes";
import { NAMES, drawFactSmall, nsWord, plural, skipList } from "../dwLogic";
import { A, C, O, Q } from "../dwWords";
import { ExploreWith, checkPic, planVisual, YN, hold, num, pickStep, still, yesNo } from "../dwKit";
import { unknownFactorTest } from "./UnknownFactorTest";

// ============================================================================
// Unit 2: Division and Missing Factors (3.OA.6). Rebuilt 2026-12-06 from the
// approved mockup with Mr. Lee's answers: the same rows picture as Unit 1;
// "32 ÷ 8" turns into "? × 8 = 32" (the same grey ?), rows of 8 skip count to
// 32; one picture read four ways, with the fact triangle only as a small summary
// at the end (2A). No remainders (4A). Unit id kept (saved progress).
// ============================================================================

// Watch numbers (never Check numbers): 32 ÷ 8; 3 rows of 7 (21).
const exThink = rowsScene(32, 8, {
  think: true,
  // Round 1: teach "factor" once (E1-15, lead's call; the unit title keeps it, 14A).
  factorLine: true,
  capStart: (
    <>
      <C>32</C> ÷ <O>8</O> = <Q />. Let's find it.
    </>
  ),
  workStart: (
    <>
      <C>32</C> ÷ <O>8</O> = <Q />
    </>
  ),
});
const exFour = fourFactsScene(3, 7);

const LOOK = {
  think: { target: "u2-think", label: "Explore: 32 ÷ 8", say: "Look here. Think: what times 8 is 32?" },
  skip: { target: "u2-skip", label: "Explore: 32 ÷ 8", say: "Look here. Skip count the rows of 8." },
  four: { target: "u2-four", label: "Explore: One picture, four facts", say: "Look here. One picture, four facts." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: 30 ÷ 6 (and 30 ÷ 5); 28 ÷ 4 (Sam says 6); which helps
// with 45 ÷ 5; 6 × 8 = 48 tells 48 ÷ 6 = 8 (and 48 ÷ 8).
// ============================================================================

function MissingCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => rowsScene(30, 6, { think: true, flip: true, other: true }), []);
  const q2 = useMemo(() => rowsScene(28, 4, { think: true }), []);
  const q3 = useMemo(() => rowsScene(45, 5, { think: true }), []);
  const q4 = useMemo(() => fourFactsScene(6, 8), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="30 ÷ 6. Think: ☐ × 6 = 30. Skip count by 6s. How many 6s?"
            answer={5}
            tone="a"
            picture={checkPic(q1.frames, { ask: q1.at.think, hint: q1.at.row1, from: q1.at.row1, to: q1.at.count }, { label: "Rows of 6 dots" })}
            nudge="Say 6, 12, 18 … Stop at 30. Count the 6s."
            why={{ 6: "6 is in each row. How many rows of 6?", 30: "30 is the total. How many 6s make it?", 4: "That is 24. One more 6 makes 30." }}
            showText="Watch: 6, 12, 18, 24, 30. 5 rows of 6."
            praise="Yes! 5 × 6 = 30, so 30 ÷ 6 = 5."
            look={LOOK.skip}
            then={[
              {
                prompt: "The other way: 30 ÷ 5 = ☐",
                answer: 6,
                tone: "b",
                picture: checkPic(q1.frames, { ask: q1.at.other, from: q1.at.flip, to: q1.at.flip }),
                nudge: "5 rows. How many in each row?",
                why: { 5: "5 is the number of rows. How many in each row?", 25: "Divide. Do not take away." },
                showText: "Watch: 30 in 5 rows is 6 in each row.",
                praise: "Yes! 30 ÷ 5 = 6.",
                look: LOOK.four,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="28 ÷ 4 = ☐"
            answer={7}
            tone="a"
            picture={checkPic(q2.frames, { ask: q2.at.think, hint: q2.at.row1, from: q2.at.row1, to: q2.at.eq }, { label: "Rows of 4 dots" })}
            nudge="Think: what times 4 is 28? Skip count by 4s."
            why={{ 6: "6 × 4 is 24. One more 4.", 8: "8 × 4 is 32. That is too many.", 24: "Divide. Do not take away." }}
            showText="Watch: 4, 8, 12, 16, 20, 24, 28. 7 rows."
            praise="Yes! 7 × 4 = 28."
            look={LOOK.think}
            then={[
              {
                prompt: "Sam says 28 ÷ 4 = 6. Is he right?",
                answer: "no",
                options: YN,
                picture: checkPic(q2.frames, { ask: q2.at.eq, from: q2.at.rows, to: q2.at.count }),
                nudge: "Check Sam: what is 6 × 4?",
                why: { yes: "Count the rows of 4 in 28." },
                showText: "Watch: 28 makes 7 rows of 4, not 6.",
                praise: "Right! 28 ÷ 4 is 7, not 6.",
                look: LOOK.skip,
              },
              {
                prompt: "Check Sam's answer: 6 × 4 = ☐",
                answer: 24,
                tone: "c",
                nudge: "6 rows of 4. Skip count by 4s.",
                why: { 28: "That is 7 × 4. Sam said 6.", 10: "That is 6 + 4. Multiply." },
                showText: "Watch: 4, 8, 12, 16, 20, 24. 6 × 4 = 24.",
                praise: "Yes! 6 × 4 = 24, not 28.",
                look: LOOK.skip,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Which one helps with 45 ÷ 5?"
            picture={checkPic(q3.frames, { ask: q3.at.start, from: q3.at.think, to: q3.at.think })("ask")}
            showPicture={checkPic(q3.frames, { ask: q3.at.start, from: q3.at.think, to: q3.at.think })("show")}
            options={[
              { id: "mult", label: "☐ × 5 = 45" },
              { id: "times", label: "45 × 5 = ☐" },
              { id: "add", label: "5 + ☐ = 45" },
            ]}
            answer="mult"
            why={{ times: "That makes a big number. What times 5 is 45?", add: (
              <>
                That adds. What <b>times</b> 5 is 45?
              </>
            ) }}
            showText="Watch: 45 ÷ 5. Think: what times 5 is 45?"
            praise="Yes! It asks: what times 5 is 45?"
            look={LOOK.think}
            then={[
              {
                prompt: "☐ × 5 = 45. What goes in the blank?",
                answer: 9,
                tone: "a",
                picture: checkPic(q3.frames, { ask: q3.at.think, hint: q3.at.row1, from: q3.at.row1, to: q3.at.eq }),
                nudge: "Skip count by 5s to 45. Count the 5s.",
                why: { 5: "5 is in each row. How many rows?", 40: "Divide. Do not take away.", 8: "8 × 5 is 40. One more 5." },
                showText: "Watch: 5, 10, 15 … 45. 9 rows.",
                praise: "Yes! 9 × 5 = 45, so 45 ÷ 5 = 9.",
                look: LOOK.skip,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="6 × 8 = 48. Does that tell you 48 ÷ 6 = 8?"
            picture={checkPic(q4.frames, { ask: q4.at.rows, from: q4.at.rows, to: q4.at.share })("ask")}
            showPicture={checkPic(q4.frames, { ask: q4.at.rows, from: q4.at.rows, to: q4.at.share })("show")}
            options={YN}
            answer="yes"
            why={{ no: "6 rows of 8 is 48. Share 48 into 6 rows. How many in each row?" }}
            showText="Watch: share 48 into 6 rows. 8 in each row."
            praise="Yes! The same 3 numbers: 6, 8 and 48."
            look={LOOK.four}
            then={[
              {
                prompt: "48 ÷ 8 = ☐",
                answer: 6,
                tone: "a",
                picture: checkPic(q4.frames, { ask: q4.at.share, from: q4.at.groups, to: q4.at.groups }),
                nudge: "Rows of 8 make 48. How many rows?",
                why: { 8: "8 is in each row. How many rows?", 40: "Divide. Do not take away." },
                showText: "Watch: rows of 8. 6 rows.",
                praise: "Yes! 48 ÷ 8 = 6.",
                look: LOOK.four,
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
      pairLabel="Think of a × fact"
      examples={[
        { id: "think", label: "32 ÷ 8: what times 8 is 32?", spot: LOOK.think.target, lookFrom: exThink.at.think, frames: exThink.frames, moreSpots: [{ spot: LOOK.skip.target, lookFrom: exThink.at.row1 }] },
        { id: "four", label: "One picture, four facts", spot: LOOK.four.target, lookFrom: exFour.at.rows, frames: exFour.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <MissingCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const MISSING_BUCKETS = ["thinkMult", "checkClaim", "whichHelps", "sameFacts"] as const;
type MissingBucket = (typeof MISSING_BUCKETS)[number];

const wordsFirst = () => Math.random() < 0.5;

function thinkMultProblem(): Problem {
  const [N, Cn, R] = drawFactSmall();
  const { frames, at } = rowsScene(N, Cn, { think: true, flip: true, other: true });
  const steps: Step[] = [
    num(`Think: ☐ × ${Cn} = ${N}. What goes in the blank?`, R, {
      tone: "a",
      hint: `Skip count by ${Cn}s to ${N}. Count the ${Cn}s.`,
      showMe: `${skipList(Cn, R)}. That is ${R} rows of ${Cn}.`,
      explain: `${R} × ${Cn} = ${N}, so ${N} ÷ ${Cn} = ${R}.`,
      diagnose: (v) => (v === Cn ? `${Cn} is in each row. How many rows of ${Cn}?` : v === N - Cn ? "Divide. Do not take away." : v * Cn === N - Cn ? `${v} × ${Cn} is ${v * Cn}. One more ${Cn}.` : null),
    }),
    num(`The other way: ${N} ÷ ${R} = ☐`, Cn, {
      tone: "b",
      hint: `${R} rows. How many in each row?`,
      showMe: `${N} in ${R} rows is ${Cn} in each row.`,
      explain: `${N} ÷ ${R} = ${Cn}.`,
      diagnose: (v) => (v === R ? `${R} is the number of rows. How many in each row?` : null),
    }),
  ];
  // Round 1: asked over the pile, one row after a miss (C1-01); "the other way" over the rows with no label (C1-04).
  const plan: PicPlan[] = [
    { ask: at.think, hint: at.row1, from: at.row1, to: at.eq },
    { ask: at.other, from: at.flip, to: at.flip },
  ];
  hold(steps, frames, plan);
  return {
    title: "Think of a × fact",
    bucket: "thinkMult",
    story: (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O> = <Q />
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `Rows of ${Cn} dots` }),
    wrapUp: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{N}</C>. So <C>{N}</C> ÷ <O>{Cn}</O> = <A>{R}</A> and <C>{N}</C> ÷ <A>{R}</A> = <O>{Cn}</O>.
      </>
    ),
  };
}

function checkClaimProblem(): Problem {
  const [N, Cn, R] = drawFactSmall();
  const right = Math.random() < 0.5;
  const claim = right ? R : pick([R - 1, R + 1].filter((v) => v >= 1));
  const who = pick(NAMES);
  // Round 2 (C2-29): step 3 is asked over the rows with the running totals hidden.
  // Round 3 (C3-41): a claim one row too many gets room for one more row; its
  // step-3 Show me (own frames) ends on that dashed row and its total.
  const more = claim === R + 1;
  const rowsOpts = (extraRow?: "room" | "show") => ({
    think: true,
    other: true,
    extraRow,
    otherCap: {
      cap: (
        <>
          Check {who.name}'s answer: <A>{claim}</A> × <O>{Cn}</O>.
        </>
      ),
      work: (
        <>
          <A>{claim}</A> × <O>{Cn}</O> = <Q />
        </>
      ),
    },
  });
  const { frames, at } = rowsScene(N, Cn, rowsOpts(more ? "room" : undefined));
  const x = more ? rowsScene(N, Cn, rowsOpts("show")) : null;
  const steps: Step[] = [
    num(`${N} ÷ ${Cn} = ☐`, R, {
      tone: "a",
      hint: `Think: what times ${Cn} is ${N}? Skip count by ${Cn}s.`,
      showMe: `${skipList(Cn, R)}. ${R} rows of ${Cn}.`,
      explain: `${R} × ${Cn} = ${N}.`,
      diagnose: (v) => (v === N - Cn ? "Divide. Do not take away." : v === Cn ? `${Cn} is in each row. How many rows?` : null),
    }),
    yesNo(`${who.name} says ${N} ÷ ${Cn} = ${claim}. Is ${who.he.toLowerCase()} right?`, right, {
      hint: `Check: what is ${claim} × ${Cn}?`,
      // Round 3 (E3-40 d): a right claim says the ÷ fact, not "That is 35." again.
      showMe: right ? `${claim} × ${Cn} = ${N}. So ${N} ÷ ${Cn} = ${claim}.` : `${claim} × ${Cn} = ${claim * Cn}. That is not ${N}.`,
      // Round 1 (E1-05): the explain stays on screen, so it never says the next step's answer.
      explain: right ? `Yes! ${who.name} is right.` : `Right! ${N} ÷ ${Cn} is ${R}, not ${claim}.`,
    }),
    num(`Check ${who.name}'s answer: ${claim} × ${Cn} = ☐`, claim * Cn, {
      hint: `${plural(claim, "row")} of ${Cn}. Skip count by ${Cn}s.`,
      showMe: `${skipList(Cn, claim)}.`,
      explain: `${claim} × ${Cn} = ${claim * Cn}.`,
      diagnose: (v) => (v === claim + Cn ? "That adds. Multiply." : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.think, hint: at.row1, from: at.row1, to: at.eq },
    { ask: at.eq, from: at.rows, to: at.count, playOnMiss: true },
    x ? { ask: x.at.other, hint: x.at.rows, from: x.at.row1, to: x.at.extra, frames: x.frames } : { ask: at.other, hint: at.rows, from: at.row1, to: at.rows },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "checkClaim",
    story: (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `Rows of ${Cn} dots` }),
    wrapUp: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{N}</C>, so <C>{N}</C> ÷ <O>{Cn}</O> = <A>{R}</A>.
      </>
    ),
  };
}

/**
 * Which × fact helps? The blank first (☐ × C = N: ☐ rows of C) or second
 * (round 1, C1-13: C × ☐ = N is C groups with ☐ in each, so it is pictured by
 * sharing N into C groups, as Multiplication's "the first number is the groups").
 */
function whichHelpsProblem(): Problem {
  const [N, Cn, R] = drawFactSmall();
  const boxFirst = Math.random() < 0.5;
  const right = boxFirst ? `☐ × ${Cn} = ${N}` : `${Cn} × ☐ = ${N}`;
  const rows = rowsScene(N, Cn, { think: true });
  const sh = shareScene(N, Cn);
  const steps: Step[] = [
    pickStep(`Which one helps with ${N} ÷ ${Cn}?`, right, [`${N} × ${Cn} = ☐`, `${Cn} + ☐ = ${N}`, `${N} − ${Cn} = ☐`].sort(() => Math.random() - 0.5).slice(0, 2), {
      hint: boxFirst ? `Think: what times ${Cn} is ${N}?` : `Think: ${Cn} groups of what make ${N}?`,
      showMe: boxFirst ? `${N} ÷ ${Cn}: what times ${Cn} is ${N}? This one helps: ${right}.` : `${N} ÷ ${Cn}: share ${N} into ${Cn} groups. This one helps: ${right}.`,
      explain: `This one helps: ${right}.`,
    }),
    boxFirst
      ? num(`${right}. What goes in the blank?`, R, {
          tone: "a",
          hint: `Skip count by ${Cn}s to ${N}.`,
          showMe: `${skipList(Cn, R)}. That is ${R} ${nsWord(Cn)}.`,
          explain: `${R} × ${Cn} = ${N}. So ${N} ÷ ${Cn} = ${R}.`,
          diagnose: (v) => (v === Cn ? `${Cn} is in each row. How many ${nsWord(Cn)}?` : v === N - Cn ? "Multiply. Do not take away." : null),
        })
      : num(`${right}. What goes in the blank?`, R, {
          tone: "b",
          hint: `${Cn} groups. Share ${N} into ${Cn} groups. How many in each?`,
          showMe: `${N} shared into ${Cn} groups is ${R} in each. That is ${Cn} groups of ${R}.`,
          explain: `${Cn} × ${R} = ${N}. So ${N} ÷ ${Cn} = ${R}.`,
          diagnose: (v) => (v === Cn ? `${Cn} is the number of groups. How many in each?` : v === N - Cn ? "Multiply. Do not take away." : null),
        }),
  ];
  const plan: PicPlan[] = boxFirst
    ? [
        { ask: rows.at.start, from: rows.at.think, to: rows.at.think, frames: rows.frames },
        { ask: rows.at.think, hint: rows.at.row1, from: rows.at.row1, to: rows.at.eq, frames: rows.frames },
      ]
    : [
        { ask: sh.at.start, from: sh.at.start, to: sh.at.start, frames: sh.frames },
        { ask: sh.at.start, hint: sh.at.round1, from: sh.at.round1, to: sh.at.count, frames: sh.frames },
      ];
  const frames = boxFirst ? rows.frames : sh.frames;
  hold(steps, frames, plan);
  return {
    title: "Which × fact helps?",
    bucket: "whichHelps",
    story: (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: boxFirst ? `Rows of ${Cn} dots` : `${N} dots and ${Cn} groups` }),
    wrapUp: boxFirst ? (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{N}</C>, so <C>{N}</C> ÷ <O>{Cn}</O> = <A>{R}</A>.
      </>
    ) : (
      <>
        <A>{Cn}</A> × <O>{R}</O> = <C>{N}</C>, so <C>{N}</C> ÷ <A>{Cn}</A> = <O>{R}</O>.
      </>
    ),
  };
}

function sameFactsProblem(): Problem {
  const [N, Cn, R] = drawFactSmall();
  const yes = Math.random() < 0.5;
  // The mix-up: the in-each number twice (N ÷ C = C), or one off.
  const shown = yes ? R : pick([Cn, R + 1].filter((v) => v !== R));
  // Round 3 (C3-37): the "rows of C" Show me's start on a bare frame (no "share" answer on it).
  const { frames, at } = fourFactsScene(R, Cn, { bare: true });
  const steps: Step[] = [
    yesNo(`${R} × ${Cn} = ${N}. Does that tell you ${N} ÷ ${Cn} = ${shown}?`, yes, {
      hint: `${R} rows of ${Cn} is ${N}. Rows of ${Cn}: how many rows?`,
      showMe: `Rows of ${Cn} make ${N}: ${R} rows. ${N} ÷ ${Cn} = ${R}.`,
      // Round 1 (E1-05): no answer of the next step in the explain line.
      explain: yes ? `Yes! The same 3 numbers: ${R}, ${Cn} and ${N}.` : "Right! That is not the same fact.",
    }),
    // E1-06: the hint points at the picture, not the answer.
    num(`${N} ÷ ${Cn} = ☐`, R, { tone: "a", hint: `Rows of ${Cn} make ${N}. Count the rows.`, showMe: `Rows of ${Cn}: ${R} rows.`, explain: `${N} ÷ ${Cn} = ${R}.`, diagnose: (v) => (v === Cn ? `${Cn} is in each row. How many rows?` : null) }),
    num(`${N} ÷ ${R} = ☐`, Cn, { tone: "b", hint: `Share ${N} into ${R} rows. How many in each?`, showMe: `${R} rows of ${Cn}. ${N} ÷ ${R} = ${Cn}.`, explain: `${N} ÷ ${R} = ${Cn}.`, diagnose: (v) => (v === R ? `${R} is the number of rows. How many in each row?` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.rows, from: at.groups, to: at.groups, playOnMiss: true },
    { ask: at.rows, from: at.groups, to: at.groups },
    { ask: at.groups, from: at.share, to: at.share },
  ];
  hold(steps, frames, plan);
  return {
    title: "The same 3 numbers",
    bucket: "sameFacts",
    story: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{N}</C>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${R} rows of ${Cn} dots` }),
    wrapUp: (
      <>
        One picture, four facts: <A>{R}</A> × <O>{Cn}</O>, <O>{Cn}</O> × <A>{R}</A>, <C>{N}</C> ÷ <A>{R}</A> and <C>{N}</C> ÷ <O>{Cn}</O>.
      </>
    ),
  };
}

export function missingMake(target?: string): Problem {
  const b = (target as MissingBucket) ?? pick(MISSING_BUCKETS);
  if (b === "checkClaim") return checkClaimProblem();
  if (b === "whichHelps") return whichHelpsProblem();
  if (b === "sameFacts") return sameFactsProblem();
  return thinkMultProblem();
}

function Preview() {
  return still(exFour.frames, exFour.at.tri, "One picture, four facts: 3 × 7, 7 × 3, 21 ÷ 3, 21 ÷ 7");
}

export const unknownFactor: Unit = {
  id: "unknownFactor",
  title: "Division and Missing Factors",
  goal: "To divide, think of a × fact. 32 ÷ 8 asks what times 8 is 32.",
  standard: "3.OA.6",
  keyIdea: (
    <>
      <p>
        To divide, think of a × fact. <C>20</C> ÷ <O>4</O> asks: <Q /> × <O>4</O> = <C>20</C>.
      </p>
      <p>Skip count to find the missing number.</p>
      <p>One times fact gives two division facts. They use the same 3 numbers.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Think of a × fact", make: () => thinkMultProblem(), buckets: ["thinkMult"] },
    { label: "Is it right?", make: () => checkClaimProblem(), buckets: ["checkClaim"] },
    { label: "Which × fact helps?", make: () => whichHelpsProblem(), buckets: ["whichHelps"] },
    { label: "The same 3 numbers", make: () => sameFactsProblem(), buckets: ["sameFacts"] },
  ],
  requiredBuckets: [...MISSING_BUCKETS],
  test: unknownFactorTest,
};
