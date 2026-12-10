import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { fourFactsScene, groupScene, rowsScene, shareScene, totalScene } from "../diagrams/dwScenes";
import { CHECKER, NAMES, THINGS, drawFactSmall, nsWord, plural, skipList } from "../dwLogic";
import { A, C, O, Q } from "../dwWords";
import { ExploreWith, checkPic, planVisual, YN, hold, num, pickStep, still, yesNo } from "../dwKit";
import { unknownFactorTest } from "./UnknownFactorTest";

// ============================================================================
// Unit 2: Division and Missing Numbers (3.OA.6, 3.OA.4). Mr. Lee 2026-12-09:
// the old Unit 4, Find the Missing Number, is merged in here (its "☐ × 4 = 12"
// kind repeated this unit's; its missing number you divide by, missing total
// and total-first kinds moved here with their Watch steps, Check questions and
// Test questions). Before that: Division and Missing Factors (3.OA.6). Rebuilt 2026-12-06 from the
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

// From the old Unit 4 (Watch numbers, never Check numbers): 24 ÷ ? = 6; 20 = 4 × ?; ? ÷ 3 = 5.
const exDivide = groupScene(24, 6, {
  capStart: (
    <>
      <C>24</C> ÷ <Q /> = <O>6</O>. Put <O>6</O> in each group. How many groups?
    </>
  ),
  workStart: (
    <>
      <C>24</C> ÷ <Q /> = <O>6</O>
    </>
  ),
  capEq: (
    <>
      {/* Round 4 (E4-47): "?" is read "what number", so it is never a noun. */}
      <A>4</A> groups of <O>6</O>. The missing number is <A>4</A>: <C>24</C> ÷ <A>4</A> = <O>6</O>.
    </>
  ),
  workEq: (
    <>
      <C>24</C> ÷ <A>4</A> = <O>6</O>
    </>
  ),
});
const exFirst = shareScene(20, 4, {
  capStart: (
    <>
      <C>20</C> = <A>4</A> × <Q />. The total can come first.
    </>
  ),
  workStart: (
    <>
      <C>20</C> = <A>4</A> × <Q />
    </>
  ),
  given: (
    <>
      <A>4</A> × <Q /> means <A>4 groups</A>. Share <C>20</C> into <A>4 groups</A>.
    </>
  ),
  capEq: (
    <>
      <O>5</O> in each group. <C>20</C> = <A>4</A> × <O>5</O>.
    </>
  ),
  workEq: (
    <>
      <C>20</C> = <A>4</A> × <O>5</O>
    </>
  ),
});
// Round 4 (C4-02): the missing total in a sharing story first ("shares" does not always mean divide).
const exTotal = totalScene(3, 5, {
  thing: THINGS[1],
  // Round 5 (E5-61 a): one tense, "equally", and the noun in the question, as in Practice.
  story: <>Ben shares some cookies equally onto 3 plates. Each plate gets 5. How many cookies does he share?</>,
});

const LOOK = {
  think: { target: "u2-think", label: "Explore: 32 ÷ 8", say: "Look here. Think: what times 8 is 32?" },
  skip: { target: "u2-skip", label: "Explore: 32 ÷ 8", say: "Look here. Skip count the rows of 8." },
  four: { target: "u2-four", label: "Explore: One picture, four facts", say: "Look here. One picture, four facts." },
  divide: { target: "u4-divide", label: "Explore: 24 ÷ ? = 6", say: "Look here. Put 6 in each group. Count the groups." },
  first: { target: "u4-first", label: "Explore: 20 = 4 × ?", say: "Look here. The total can come first." },
  total: { target: "u4-total", label: "Explore: ? ÷ 3 = 5", say: "Look here. The total is missing. Multiply." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: 30 ÷ 6 (and 30 ÷ 5); 28 ÷ 4 (Ella says 28 ÷ 7 = 5);
// 6 × 8 = 48 tells 48 ÷ 6 = 8 (and 48 ÷ 8); 18 = 3 × ☐; ☐ ÷ 4 = 9 (2026-12-09:
// "which helps with 45 ÷ 5" gave its place to the old Unit 4's two kinds).
// ============================================================================

function MissingCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => rowsScene(30, 6, { think: true, flip: true, other: true }), []);
  const q2 = useMemo(() => rowsScene(28, 4, { think: true, flip: true }), []);
  const q4 = useMemo(() => fourFactsScene(6, 8), []);
  const q5 = useMemo(() => shareScene(18, 3, { given: <>3 groups of ☐. Share 18 into 3 groups.</> }), []);
  const q6 = useMemo(() => totalScene(4, 9, { plusOne: true }), []);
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
              // Mr. Lee 2026-12-09: Ella's claim (round 6, E6-66: the lab's one checker) is about the other ÷ fact (28 ÷ 7), not the one just typed.
              {
                prompt: "Ella says 28 ÷ 7 = 5. Is she right?",
                answer: "no",
                options: YN,
                picture: checkPic(q2.frames, { ask: q2.at.eq, from: q2.at.eq, to: q2.at.eq }),
                nudge: "Check Ella: is 7 × 5 equal to 28?",
                why: { yes: "7 × 5 is 35, not 28. Use the same 3 numbers: 7, 4 and 28." },
                showText: "Watch: 7 rows of 4 is 28. 7 × 5 is 35, not 28.",
                praise: "Right! 7 × 5 is 35, not 28.",
                look: LOOK.four,
              },
              {
                // E4-48 b: the blank after the question.
                prompt: "Now find it: 28 ÷ 7 = ☐",
                answer: 4,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.eq, from: q2.at.flip, to: q2.at.flip }),
                nudge: "Use the same 3 numbers. 28 in 7 rows: how many in each row?",
                why: { 5: "That is Ella's answer. 7 × 5 is 35.", 7: "7 is the number of rows. How many in each row?", 21: "Divide. Do not take away." },
                showText: "Watch: 7 rows of 4. 28 ÷ 7 = 4.",
                praise: "Yes! 28 ÷ 7 = 4.",
                look: LOOK.four,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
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
        // From the old Unit 4 (Mr. Lee 2026-12-09 merge): the total first, then the total missing.
        (done) => (
          <PickCheck
            n={4}
            prompt="18 = 3 × ☐. Is the missing number 18?"
            picture={checkPic(q5.frames, { ask: q5.at.start, from: q5.at.given, to: q5.at.count })("ask")}
            showPicture={checkPic(q5.frames, { ask: q5.at.start, from: q5.at.given, to: q5.at.count })("show")}
            options={YN}
            answer="no"
            why={{ yes: "18 is the total. It is already there. 3 groups of what make 18?" }}
            showText="Watch: share 18 into 3 groups. 18 is the total, not the missing number."
            praise="Right! 18 is the total."
            look={LOOK.first}
            then={[
              {
                prompt: "18 = 3 × ☐. What goes in the blank?",
                answer: 6,
                tone: "b",
                picture: checkPic(q5.frames, { ask: q5.at.given, from: q5.at.round1, to: q5.at.count }),
                nudge: "3 groups of what make 18? Share 18 into 3 groups.",
                why: { 3: "3 is the number of groups. How many in each?", 15: "Divide. Do not take away.", 54: "Divide 18. Do not multiply it." },
                showText: "Watch: 18 shared into 3 groups is 6 in each.",
                praise: "Yes! 18 = 3 × 6.",
                look: LOOK.first,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={5}
            prompt="☐ ÷ 4 = 9. 4 groups, 9 in each. How many in all?"
            answer={36}
            tone="c"
            picture={checkPic(q6.frames, { ask: q6.at.start, from: q6.at.fill, to: q6.at.total }, { label: "4 groups of 9 dots" })}
            nudge="The total is missing. Multiply: 4 groups of 9."
            why={{ 13: "You added. 4 groups of 9.", 5: "You took away. The total is missing: multiply.", 9: "9 is in each group. How many in all?" }}
            showText="Watch: 9, 18, 27, 36. 36 in all."
            praise="Yes! 4 × 9 = 36."
            look={LOOK.total}
            // Round 4 (C4-10): the follow-up needs new work (Mr. Lee 2026-12-09: no follow-up repeats
            // what was given); it is the Unit Test's "Now this one" follow-up.
            then={[
              {
                prompt: "Now this one: ☐ ÷ 4 = 10",
                answer: 40,
                tone: "c",
                picture: checkPic(q6.frames, { ask: q6.at.eq, hint: q6.at.more, from: q6.at.more, to: q6.at.total2 }),
                nudge: "One more in each group. Multiply: 4 groups of 10.",
                why: { 36: "That is 4 groups of 9. Now each group has 10.", 14: "You added. Multiply: 4 groups of 10.", 10: "10 is in each group. How many in all?", 6: "The total is missing. Multiply." },
                showText: "Watch: 1 more in each group. 10, 20, 30, 40.",
                praise: "Yes! 4 × 10 = 40.",
                look: LOOK.total,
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
        { id: "divide", label: "24 ÷ ? = 6", spot: LOOK.divide.target, lookFrom: exDivide.at.fill1, frames: exDivide.frames },
        { id: "first", label: "20 = 4 × ?", spot: LOOK.first.target, lookFrom: exFirst.at.given, frames: exFirst.frames },
        { id: "total", label: "? ÷ 3 = 5", spot: LOOK.total.target, lookFrom: exTotal.at.fill, frames: exTotal.frames },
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

export const MISSING_BUCKETS = ["thinkMult", "checkClaim", "whichHelps", "sameFacts", "missingDivisor", "missingTotal", "equalsFirst"] as const;

/** The old Unit 4 kinds (titles kept). */
const U4_TITLES = {
  // Round 4 (E4-48 a): its partner tab was dropped, so "Divide" read like an order.
  missingDivisor: "How many groups?",
  // Round 5 (C5-07): a neutral title; "The total is missing" told the student the decision the
  // sharing story checks. It stays in the Watch, the Look here and the hint.
  missingTotal: "Find the missing number",
  equalsFirst: "The total comes first",
} as const;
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

/**
 * Is it right? Mr. Lee 2026-12-09: the claim is about the OTHER ÷ fact (N ÷ R),
 * so it is not the fact the student just typed; it is judged with the same 3
 * numbers. A wrong claim is finished: the student types the right N ÷ R. A
 * right claim stops at the Yes (a check would repeat R × C = N again).
 */
function checkClaimProblem(): Problem {
  const [N, Cn, R] = drawFactSmall();
  const right = Math.random() < 0.5;
  // The mix-up: the rows number twice (N ÷ R = R), or one off.
  const claim = right ? Cn : pick([R, Cn - 1, Cn + 1].filter((v) => v >= 1 && v !== Cn));
  const who = CHECKER;
  const { frames, at } = rowsScene(N, Cn, { think: true, flip: true });
  const steps: Step[] = [
    num(`${N} ÷ ${Cn} = ☐`, R, {
      tone: "a",
      hint: `Think: what times ${Cn} is ${N}? Skip count by ${Cn}s.`,
      showMe: `${skipList(Cn, R)}. ${R} rows of ${Cn}.`,
      explain: `${R} × ${Cn} = ${N}.`,
      diagnose: (v) => (v === N - Cn ? "Divide. Do not take away." : v === Cn ? `${Cn} is in each row. How many rows?` : null),
    }),
    yesNo(`${who.name} says ${N} ÷ ${R} = ${claim}. Is ${who.he.toLowerCase()} right?`, right, {
      hint: `Check ${who.name}: is ${R} × ${claim} equal to ${N}?`,
      showMe: right ? `The same 3 numbers: ${R} × ${Cn} = ${N}. So ${N} ÷ ${R} = ${Cn}.` : `${R} × ${claim} = ${R * claim}. That is not ${N}.`,
      explain: right ? `Yes! ${R} × ${Cn} = ${N}, so ${N} ÷ ${R} = ${Cn}.` : `Right! ${R} × ${claim} is ${R * claim}, not ${N}.`,
    }),
  ];
  if (!right)
    steps.push(
      num(`Now find it: ${N} ÷ ${R} = ☐`, Cn, {
        tone: "b",
        hint: `Use the same 3 numbers. ${N} in ${R} rows: how many in each row?`,
        showMe: `${R} rows of ${Cn} is ${N}. ${N} ÷ ${R} = ${Cn}.`,
        explain: `${N} ÷ ${R} = ${Cn}, not ${claim}.`,
        diagnose: (v) => (v === claim ? `That is ${who.name}'s answer. ${R} × ${claim} is not ${N}.` : v === R ? `${R} is the number of rows. How many in each row?` : null),
      })
    );
  const plan: PicPlan[] = [
    { ask: at.think, hint: at.row1, from: at.row1, to: at.eq },
    { ask: at.eq, from: at.eq, to: at.eq, playOnMiss: true },
    { ask: at.eq, from: at.flip, to: at.flip },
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
    // Mr. Lee 2026-12-09: a right Yes already says N ÷ C = R, so only a No asks it (fix the wrong fact).
    // E1-06: the hint points at the picture, not the answer.
    ...(yes ? [] : [num(`${N} ÷ ${Cn} = ☐`, R, { tone: "a", hint: `Rows of ${Cn} make ${N}. Count the rows.`, showMe: `Rows of ${Cn}: ${R} rows.`, explain: `${N} ÷ ${Cn} = ${R}.`, diagnose: (v) => (v === Cn ? `${Cn} is in each row. How many rows?` : v === shown ? `That is the fact that does not match. Count the rows.` : null) })]),
    num(`${N} ÷ ${R} = ☐`, Cn, { tone: "b", hint: `Share ${N} into ${R} rows. How many in each?`, showMe: `${R} rows of ${Cn}. ${N} ÷ ${R} = ${Cn}.`, explain: `${N} ÷ ${R} = ${Cn}.`, diagnose: (v) => (v === R ? `${R} is the number of rows. How many in each row?` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.rows, from: at.groups, to: at.groups, playOnMiss: true },
    ...(yes ? [] : [{ ask: at.rows, from: at.groups, to: at.groups }]),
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

/**
 * N ÷ ☐ = S: put S in each group, count the groups; then which fact checks it.
 * Round 4 (C4-11): in half the draws the step is the bare equation, as the
 * Test asks it; the words "Put S in each group" move to the hint.
 */
function missingDivisorProblem(): Problem {
  const [N, S, G] = drawFactSmall();
  const bare = Math.random() < 0.5;
  const { frames, at } = groupScene(N, S);
  const steps: Step[] = [
    num(bare ? `${N} ÷ ☐ = ${S}. What goes in the blank?` : `${N} ÷ ☐ = ${S}. Put ${S} in each group. How many groups?`, G, {
      tone: "a",
      hint: bare ? `Put ${S} in each group. How many groups? Skip count by ${S}s to ${N}.` : `Skip count by ${S}s to ${N}. Count the ${S}s.`,
      showMe: `${skipList(S, G)}. ${G} groups.`,
      explain: `${N} ÷ ${G} = ${S}.`,
      diagnose: (v) => (v === S ? `${S} is in each group. How many groups?` : v === N - S ? "Divide. Do not take away." : null),
    }),
    pickStep(`${N} ÷ ${G} = ${S}. Which fact checks it?`, `${G} × ${S} = ${N}`, [`${G} + ${S} = ${N}`, `${N} × ${S} = ${G}`].filter((w) => w !== `${G} + ${S} = ${N}` || G + S !== N), {
      hint: `${G} groups of ${S}. Multiply.`,
      showMe: `${G} groups of ${S} is ${N}: ${G} × ${S} = ${N}.`,
      explain: `This fact checks it: ${G} × ${S} = ${N}.`,
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.fill1, to: at.count },
    { ask: at.count, from: at.eq, to: at.eq },
  ];
  hold(steps, frames, plan);
  return {
    title: U4_TITLES.missingDivisor,
    bucket: "missingDivisor",
    story: (
      <>
        <C>{N}</C> ÷ <Q /> = <O>{S}</O>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${N} dots in groups of ${S}` }),
    wrapUp: (
      <>
        <C>{N}</C> ÷ <A>{G}</A> = <O>{S}</O>, and <A>{G}</A> × <O>{S}</O> = <C>{N}</C>.
      </>
    ),
  };
}

/**
 * ☐ ÷ G = S: the total is missing, so multiply. Round 4: in half the draws it
 * is a sharing story with the total missing (C4-02: the Module Test asks it;
 * "shares" pulls to divide), in the other half the bare equation (C4-11, as
 * the Test asks it; "G groups, S in each" moves to the hint). Then (C4-10)
 * "Now this one: ☐ ÷ G = S + 1", the Unit Test's follow-up: new work, not a
 * copy of a number on screen.
 */
function missingTotalProblem(): Problem {
  const [N, S, G] = drawFactSmall();
  const story = Math.random() < 0.5;
  const th = pick(THINGS);
  const who = pick(NAMES);
  const she = who.he.toLowerCase();
  const into = th.prep === "on" ? "onto" : "into";
  // Round 5 (E5-61 c): the caption states the picture; the step asks the one question.
  const { frames, at } = totalScene(G, S, { plusOne: true, ...(story ? { thing: th, capStart: <>{plural(G, th.box, th.boxes)}, {S} {th.prep} each.</> } : {}) });
  const S2 = S + 1;
  const steps: Step[] = [
    num(story ? `How many ${th.many} does ${she} share?` : `☐ ÷ ${G} = ${S}. What goes in the blank?`, N, {
      tone: "c",
      // Round 5 (E5-61 b): "how many jars", not "the jars".
      hint: story ? `${who.he} shares them out. You know how many ${th.boxes}, and how many ${th.prep} each. Multiply.` : `The total is missing. ${G} groups, ${S} in each. Multiply: ${G} groups of ${S}.`,
      showMe: `${skipList(S, G)}. ${N} in all.`,
      // Round 5 (E5-59): a story draw writes its equation, so "Now this one" has one to compare with.
      // Round 6 (E6-68): a story has an equation; it is not one.
      explain: story ? `${G} × ${S} = ${N}. The story's equation is ${N} ÷ ${G} = ${S}.` : `${G} × ${S} = ${N}.`,
      diagnose: (v) =>
        v === G + S
          ? `You added. ${G} groups of ${S}.`
          : v === Math.abs(G - S)
            ? "The total is missing: multiply."
            : v === S
              ? `${S} is ${story ? `${th.prep} each ${th.box}` : "in each group"}. How many in all?`
              : story && v === G
                ? `${G} is the number of ${th.boxes}. How many ${th.many} in all?`
                : null,
    }),
    num(`Now this one: ☐ ÷ ${G} = ${S2}`, G * S2, {
      tone: "c",
      // Round 5 (E5-59): a story draw says the story's word ("jar"), not "group".
      hint: story ? `One more ${th.prep} each ${th.box}. Multiply: ${G} ${th.boxes} of ${S2}.` : `One more in each group. Multiply: ${G} groups of ${S2}.`,
      // Round 6 (E6-69): the Show me and reasons say the story's word too.
      showMe: story ? `1 more ${th.prep} each ${th.box}: ${skipList(S2, G)}. ${G} × ${S2} = ${G * S2}.` : `1 more in each group: ${skipList(S2, G)}. ${G} × ${S2} = ${G * S2}.`,
      explain: `${G} × ${S2} = ${G * S2}.`,
      diagnose: (v) =>
        v === N
          ? story
            ? `That is ${G} ${th.boxes} of ${S}. Now each ${th.box} has ${S2}.`
            : `That is ${G} groups of ${S}. Now each group has ${S2}.`
          : v === G + S2
            ? `You added. Multiply: ${G} ${story ? th.boxes : "groups"} of ${S2}.`
            : v === S2
              ? story
                ? `${S2} is ${th.prep} each ${th.box}. How many in all?`
                : `${S2} is in each group. How many in all?`
              : null,
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.fill, to: at.total },
    { ask: at.eq, hint: at.more, from: at.more, to: at.total2 },
  ];
  hold(steps, frames, plan);
  return {
    title: U4_TITLES.missingTotal,
    bucket: "missingTotal",
    story: story ? (
      <>
        {who.name} shares some <C>{th.many}</C> equally {into} <A>{plural(G, th.box, th.boxes)}</A>. Each {th.box} gets <O>{S}</O>.
      </>
    ) : (
      <>
        <Q /> ÷ <A>{G}</A> = <O>{S}</O>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: story ? `${G} ${th.boxes}, ${S} ${th.prep} each` : `${G} groups of ${S} dots` }),
    wrapUp: (
      <>
        The total is missing: multiply. <A>{G}</A> × <O>{S}</O> = <C>{N}</C>, and <A>{G}</A> × <O>{S2}</O> = <C>{G * S2}</C>.
      </>
    ),
  };
}

/** N = G × ☐ (☐ is the number in each group) or N = ☐ × S (☐ is the groups): what does the box count, then the box. */
function equalsFirstProblem(): Problem {
  const [N, S, G] = drawFactSmall();
  const boxEach = Math.random() < 0.5; // N = G × ☐
  const askEach = Math.random() < 0.5; // "Is ☐ the number in each group?" or "... the number of groups?"
  const yes = boxEach === askEach;
  const eq = boxEach ? `${N} = ${G} × ☐` : `${N} = ☐ × ${S}`;
  const ans = boxEach ? S : G;
  // Round 1 (C1-15): both kinds are asked over the same loose pile; the bags come with the show-it.
  const sh = shareScene(N, G, { given: <>{G} groups of ☐. Share {N} into {G} groups.</>, bagsLater: true });
  const gr = groupScene(N, S);
  const frames = boxEach ? sh.frames : gr.frames;
  const steps: Step[] = [
    // Round 4 (E4-46): "the blank" in the sentence (☐ only inside the equation).
    yesNo(`${eq}. Is the blank ${askEach ? "the number in each group" : "the number of groups"}?`, yes, {
      hint: boxEach ? `${G} × ☐ is ${G} groups of ☐.` : `☐ × ${S} is ☐ groups of ${S}.`,
      showMe: boxEach ? `${G} groups of ☐: the blank is the number in each group.` : `☐ groups of ${S}: the blank is the number of groups.`,
      explain: yes ? `Yes! The blank is ${askEach ? "the number in each group" : "the number of groups"}.` : `Right! The blank is ${boxEach ? "the number in each group" : "the number of groups"}.`,
    }),
    num(`${eq}. What goes in the blank?`, ans, {
      tone: boxEach ? "b" : "a",
      hint: boxEach ? `Share ${N} into ${G} groups. How many in each?` : `Put ${S} in each group. How many groups?`,
      showMe: boxEach ? `${N} shared into ${G} groups is ${S} in each.` : `${skipList(S, G)}. ${G} groups.`,
      explain: `${N} = ${G} × ${S}.`,
      diagnose: (v) => (v === N ? `${N} is the total. It is already there.` : v === (boxEach ? G : S) ? (boxEach ? `${G} is the number of groups. How many in each?` : `${S} is in each group. How many groups?`) : null),
    }),
  ];
  const plan: PicPlan[] = boxEach
    ? [
        { ask: sh.at.start, from: sh.at.given, to: sh.at.given, playOnMiss: true },
        { ask: sh.at.given, from: sh.at.round1, to: sh.at.count },
      ]
    : [
        { ask: gr.at.start, from: gr.at.fill1, to: gr.at.fill1, playOnMiss: true },
        { ask: gr.at.fill1, from: gr.at.fill, to: gr.at.count },
      ];
  hold(steps, frames, plan);
  return {
    title: U4_TITLES.equalsFirst,
    bucket: "equalsFirst",
    story: <>{eq}</>,
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${N} dots` }),
    wrapUp: (
      <>
        <C>{N}</C> = <A>{G}</A> × <O>{S}</O>: <A>{G}</A> groups of <O>{S}</O>.
      </>
    ),
  };
}

export function missingMake(target?: string): Problem {
  const b = (target as MissingBucket) ?? pick(MISSING_BUCKETS);
  if (b === "checkClaim") return checkClaimProblem();
  if (b === "whichHelps") return whichHelpsProblem();
  if (b === "sameFacts") return sameFactsProblem();
  if (b === "missingDivisor") return missingDivisorProblem();
  if (b === "missingTotal") return missingTotalProblem();
  if (b === "equalsFirst") return equalsFirstProblem();
  return thinkMultProblem();
}

function Preview() {
  return still(exFour.frames, exFour.at.tri, "One picture, four facts: 3 × 7, 7 × 3, 21 ÷ 3, 21 ÷ 7");
}

export const unknownFactor: Unit = {
  id: "unknownFactor",
  title: "Division and Missing Numbers",
  goal: "To divide, think of a × fact. The missing number can be in any place.",
  standard: "3.OA.6, 3.OA.4",
  keyIdea: (
    <>
      <p>
        To divide, think of a times fact. <C>20</C> ÷ <O>4</O> asks: <Q /> × <O>4</O> = <C>20</C>.
      </p>
      <p>Skip count to find the missing number.</p>
      <p>One times fact gives two division facts. They use the same 3 numbers.</p>
      <p>
        The missing number can be in any place. A times fact is <A>groups</A> × <O>in each</O>. If the total is missing, multiply.
      </p>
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
    { label: U4_TITLES.missingDivisor, make: () => missingDivisorProblem(), buckets: ["missingDivisor"] },
    { label: U4_TITLES.missingTotal, make: () => missingTotalProblem(), buckets: ["missingTotal"] },
    { label: U4_TITLES.equalsFirst, make: () => equalsFirstProblem(), buckets: ["equalsFirst"] },
  ],
  requiredBuckets: [...MISSING_BUCKETS],
  test: unknownFactorTest,
};
