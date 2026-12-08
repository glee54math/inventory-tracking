import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { groupScene, shareScene, totalScene } from "../diagrams/dwScenes";
import { drawFactSmall, nsWord, plural, skipList } from "../dwLogic";
import { A, C, O, Q } from "../dwWords";
import { ExploreWith, checkPic, planVisual, YN, hold, num, pickStep, still, yesNo } from "../dwKit";
import { determiningUnknownTest } from "./DeterminingUnknownTest";

// ============================================================================
// Unit 4: Find the Missing Number (3.OA.4). Rebuilt 2026-12-06 from the
// approved mockup with Mr. Lee's answers: the unknown is the same dashed grey
// "?" everywhere (11A); the box can be in any place, and "12 = 3 × ?" is read
// as 3 groups of ?; no remainders (4A). The Key Idea never prints a Check
// answer (look-bug fix). Unit id kept (saved progress).
// ============================================================================

// Watch numbers (never Check numbers): ? × 4 = 12; 24 ÷ ? = 6; 20 = 4 × ?; ? ÷ 3 = 5.
const exTimes = groupScene(12, 4, {
  capStart: (
    <>
      <Q /> × <O>4</O> = <C>12</C>. How many groups of <O>4</O> make <C>12</C>?
    </>
  ),
  workStart: (
    <>
      <Q /> × <O>4</O> = <C>12</C>
    </>
  ),
  capEq: (
    <>
      <A>3</A> groups of <O>4</O> make <C>12</C>. The <Q /> is <A>3</A>: <A>3</A> × <O>4</O> = <C>12</C>.
    </>
  ),
  workEq: (
    <>
      <A>3</A> × <O>4</O> = <C>12</C>
    </>
  ),
});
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
      <A>4</A> groups of <O>6</O>. The <Q /> is <A>4</A>: <C>24</C> ÷ <A>4</A> = <O>6</O>.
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
      <A>4</A> × <Q /> is <A>4 groups</A> of <Q />. Share <C>20</C> into <A>4 groups</A>.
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
const exTotal = totalScene(3, 5);

const LOOK = {
  times: { target: "u4-times", label: "Explore: ? × 4 = 12", say: "Look here. How many groups of 4 make 12?" },
  divide: { target: "u4-divide", label: "Explore: 24 ÷ ? = 6", say: "Look here. Put 6 in each group. Count the groups." },
  first: { target: "u4-first", label: "Explore: 20 = 4 × ?", say: "Look here. The total can come first." },
  total: { target: "u4-total", label: "Explore: ? ÷ 3 = 5", say: "Look here. The total is missing. Multiply." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: ☐ × 5 = 35; 18 = 3 × ☐; 28 ÷ ☐ = 4; ☐ ÷ 6 = 5.
// ============================================================================

function UnknownCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => groupScene(35, 5), []);
  const q2 = useMemo(() => shareScene(18, 3, { given: <>3 groups of ☐. Share 18 into 3 groups.</> }), []);
  const q3 = useMemo(() => groupScene(28, 4), []);
  const q4 = useMemo(() => totalScene(6, 5), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="☐ × 5 = 35. What goes in the blank?"
            answer={7}
            tone="a"
            picture={checkPic(q1.frames, { ask: q1.at.start, from: q1.at.fill1, to: q1.at.count }, { label: "35 dots in groups of 5" })}
            nudge="How many groups of 5 make 35? Skip count by 5s."
            why={{ 5: "5 is in each group. How many groups?", 30: "Multiply. Do not take away.", 40: "That is 35 + 5. How many 5s make 35?", 6: "6 × 5 is 30. One more 5." }}
            showText="Watch: 5, 10, 15 … 35. 7 groups of 5."
            praise="Yes! 7 × 5 = 35."
            look={LOOK.times}
            then={[
              {
                prompt: "Which one asks the same thing?",
                answer: "div",
                options: [
                  { id: "div", label: "35 ÷ 5 = ☐" },
                  { id: "times", label: "35 × 5 = ☐" },
                  { id: "minus", label: "35 − 5 = ☐" },
                ],
                picture: checkPic(q1.frames, { ask: q1.at.count, from: q1.at.eq, to: q1.at.eq }),
                nudge: "How many 5s make 35? That is division.",
                why: { times: "That makes a big number. How many 5s make 35?", minus: "That takes one 5 away. How many 5s make 35?" },
                showText: "Watch: 35 in groups of 5. 35 ÷ 5 = 7.",
                praise: "Yes! They ask the same thing.",
                look: LOOK.times,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="18 = 3 × ☐. Is the missing number 18?"
            picture={checkPic(q2.frames, { ask: q2.at.start, from: q2.at.given, to: q2.at.count })("ask")}
            showPicture={checkPic(q2.frames, { ask: q2.at.start, from: q2.at.given, to: q2.at.count })("show")}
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
                picture: checkPic(q2.frames, { ask: q2.at.given, from: q2.at.round1, to: q2.at.count }),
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
            n={3}
            prompt="28 ÷ ☐ = 4. Put 4 in each group. Skip count by 4s to 28. How many groups?"
            answer={7}
            tone="a"
            picture={checkPic(q3.frames, { ask: q3.at.start, from: q3.at.fill1, to: q3.at.count }, { label: "28 dots in groups of 4" })}
            nudge="Say 4, 8, 12 … Stop at 28. Count the 4s."
            why={{ 4: "4 is in each group. How many groups?", 24: "Divide. Do not take away.", 6: "6 groups of 4 is 24. One more group." }}
            showText="Watch: 4, 8, 12, 16, 20, 24, 28. 7 groups."
            praise="Yes! 28 ÷ 7 = 4."
            look={LOOK.divide}
            then={[
              {
                prompt: "Which fact checks it?",
                answer: "mult",
                options: [
                  { id: "mult", label: "7 × 4 = 28" },
                  { id: "add", label: "7 + 4 = 28" },
                  { id: "div", label: "28 × 4 = 7" },
                ],
                picture: checkPic(q3.frames, { ask: q3.at.count, from: q3.at.eq, to: q3.at.eq }),
                nudge: "7 groups of 4. What is 7 groups of 4?",
                why: { add: "7 + 4 is 11. 7 groups of 4 means multiply.", div: "28 × 4 is a big number. Not 7." },
                showText: "Watch: 7 groups of 4 is 28. 7 × 4 = 28.",
                praise: "Yes! This fact checks it: 7 × 4 = 28.",
                look: LOOK.divide,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="☐ ÷ 6 = 5. 6 groups, 5 in each. How many in all?"
            answer={30}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.start, from: q4.at.fill, to: q4.at.total }, { label: "6 groups of 5 dots" })}
            nudge="The total is missing. Multiply: 6 groups of 5."
            why={{ 11: "You added. 6 groups of 5.", 1: "You took away. The total is missing: multiply.", 5: "5 is in each group. How many in all?" }}
            showText="Watch: 5, 10, 15, 20, 25, 30. 30 in all."
            praise="Yes! 6 × 5 = 30."
            look={LOOK.total}
            then={[
              {
                prompt: "Check it: 30 ÷ 6 = ☐",
                answer: 5,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.total, from: q4.at.eq, to: q4.at.eq }),
                nudge: "30 shared into 6 groups. How many in each?",
                why: { 6: "6 is the number of groups. How many in each?", 24: "Divide. Do not take away." },
                showText: "Watch: 6 groups of 5 is 30. 30 ÷ 6 = 5.",
                praise: "Yes! 30 ÷ 6 = 5. It checks.",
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
      pairLabel="? × 4 = 12 and 24 ÷ ? = 6"
      examples={[
        { id: "times", label: "? × 4 = 12", spot: LOOK.times.target, lookFrom: exTimes.at.fill1, frames: exTimes.frames },
        { id: "divide", label: "24 ÷ ? = 6", spot: LOOK.divide.target, lookFrom: exDivide.at.fill1, frames: exDivide.frames },
        { id: "first", label: "20 = 4 × ?", spot: LOOK.first.target, lookFrom: exFirst.at.given, frames: exFirst.frames },
        { id: "total", label: "? ÷ 3 = 5", spot: LOOK.total.target, lookFrom: exTotal.at.fill, frames: exTotal.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <UnknownCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const UNKNOWN_BUCKETS = ["missingFactor", "missingDivisor", "missingTotal", "equalsFirst"] as const;
type UnknownBucket = (typeof UNKNOWN_BUCKETS)[number];

const TITLES: Record<UnknownBucket, string> = {
  missingFactor: "How many groups? Times",
  missingDivisor: "How many groups? Divide",
  missingTotal: "The total is missing",
  equalsFirst: "The total comes first",
};

const wordsFirst = () => Math.random() < 0.5;

/**
 * ☐ × C = N (or C × ☐ = N, or N ÷ C = ☐), then which one asks the same thing.
 * Round 1 (C1-13 + E1-07, lead's call): the first number is the groups, as in
 * Multiplication, so C × ☐ = N is C groups with ☐ in each: shared into C groups.
 */
function missingFactorProblem(): Problem {
  const [N, Cn, R] = drawFactSmall();
  const form = pick(["boxFirst", "boxSecond", "divide"] as const);
  const second = form === "boxSecond";
  const asked = form === "boxFirst" ? `☐ × ${Cn} = ${N}` : second ? `${Cn} × ☐ = ${N}` : `${N} ÷ ${Cn} = ☐`;
  const gr = groupScene(N, Cn);
  const sh = shareScene(N, Cn);
  const same =
    form === "divide"
      ? pickStep(`Which × fact asks the same thing as ${N} ÷ ${Cn} = ☐?`, `☐ × ${Cn} = ${N}`, [`${N} × ${Cn} = ☐`, `${Cn} + ☐ = ${N}`], {
          hint: `${N} ÷ ${Cn}: how many ${nsWord(Cn)} make ${N}?`,
          showMe: `How many ${nsWord(Cn)} make ${N}? ☐ × ${Cn} = ${N}.`,
          explain: `This one asks the same thing: ☐ × ${Cn} = ${N}.`,
        })
      : pickStep(`Which one asks the same thing as ${asked}?`, `${N} ÷ ${Cn} = ☐`, [`${N} × ${Cn} = ☐`, `${N} − ${Cn} = ☐`], {
          hint: second ? `${Cn} groups of what make ${N}? That is division.` : `How many ${nsWord(Cn)} make ${N}? That is division.`,
          showMe: second ? `Share ${N} into ${Cn} groups: ${N} ÷ ${Cn} = ☐.` : `How many ${nsWord(Cn)} make ${N}: ${N} ÷ ${Cn} = ☐.`,
          explain: `They ask the same thing: ${asked} and ${N} ÷ ${Cn} = ☐.`,
        });
  const steps: Step[] = [
    second
      ? num(`${asked}. What goes in the blank?`, R, {
          tone: "b",
          hint: `${Cn} groups. Share ${N} into ${Cn} groups. How many in each?`,
          showMe: `${N} shared into ${Cn} groups is ${R} in each.`,
          explain: `${Cn} × ${R} = ${N}.`,
          diagnose: (v) => (v === Cn ? `${Cn} is the number of groups. How many in each?` : v === N - Cn ? "Divide. Do not take away." : v === N + Cn ? `${Cn} groups of what make ${N}?` : null),
        })
      : num(`${asked}. What goes in the blank?`, R, {
          tone: "a",
          hint: `How many groups of ${Cn} make ${N}? Skip count by ${Cn}s.`,
          showMe: `${skipList(Cn, R)}. ${plural(R, "group")} of ${Cn}.`,
          // Round 3 (C3-43): the divide form's explain is the ÷ fact, not the × fact the next pick asks for.
          explain: form === "divide" ? `${N} ÷ ${Cn} = ${R}.` : `${R} × ${Cn} = ${N}.`,
          diagnose: (v) => (v === Cn ? `${Cn} is in each group. How many groups?` : v === N - Cn ? "Divide. Do not take away." : v === N + Cn ? `How many ${nsWord(Cn)} make ${N}?` : null),
        }),
    same,
  ];
  const plan: PicPlan[] = second
    ? [
        { ask: sh.at.start, from: sh.at.round1, to: sh.at.count },
        { ask: sh.at.count, from: sh.at.eq, to: sh.at.eq },
      ]
    : [
        { ask: gr.at.start, from: gr.at.fill1, to: gr.at.count },
        { ask: gr.at.count, from: gr.at.eq, to: gr.at.eq },
      ];
  const frames = second ? sh.frames : gr.frames;
  hold(steps, frames, plan);
  return {
    title: TITLES.missingFactor,
    bucket: "missingFactor",
    story: <>{asked}</>,
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: second ? `${N} dots and ${Cn} groups` : `${N} dots in groups of ${Cn}` }),
    wrapUp: second ? (
      <>
        <A>{Cn}</A> × <O>{R}</O> = <C>{N}</C> and <C>{N}</C> ÷ <A>{Cn}</A> = <O>{R}</O>.
      </>
    ) : (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{N}</C> and <C>{N}</C> ÷ <O>{Cn}</O> = <A>{R}</A>.
      </>
    ),
  };
}

/** N ÷ ☐ = S: put S in each group, count the groups; then which fact checks it. */
function missingDivisorProblem(): Problem {
  const [N, S, G] = drawFactSmall();
  const { frames, at } = groupScene(N, S);
  const steps: Step[] = [
    num(`${N} ÷ ☐ = ${S}. Put ${S} in each group. How many groups?`, G, {
      tone: "a",
      hint: `Skip count by ${S}s to ${N}. Count the ${S}s.`,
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
    title: TITLES.missingDivisor,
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

/** ☐ ÷ G = S: the total is missing, so multiply; then check with ÷. */
function missingTotalProblem(): Problem {
  const [N, S, G] = drawFactSmall();
  const { frames, at } = totalScene(G, S);
  const steps: Step[] = [
    num(`☐ ÷ ${G} = ${S}. ${G} groups, ${S} in each. How many in all?`, N, {
      tone: "c",
      hint: `The total is missing. Multiply: ${G} groups of ${S}.`,
      showMe: `${skipList(S, G)}. ${N} in all.`,
      explain: `${G} × ${S} = ${N}.`,
      diagnose: (v) => (v === G + S ? `You added. ${G} groups of ${S}.` : v === Math.abs(G - S) ? "The total is missing: multiply." : v === S ? `${S} is in each group. How many in all?` : null),
    }),
    num(`Check it: ${N} ÷ ${G} = ☐`, S, {
      tone: "b",
      hint: `${N} shared into ${G} groups. How many in each?`,
      showMe: `${G} groups of ${S} is ${N}. ${N} ÷ ${G} = ${S}.`,
      explain: `${N} ÷ ${G} = ${S}. It checks.`,
      diagnose: (v) => (v === G ? `${G} is the number of groups. How many in each?` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.fill, to: at.total },
    { ask: at.total, from: at.eq, to: at.eq },
  ];
  hold(steps, frames, plan);
  return {
    title: TITLES.missingTotal,
    bucket: "missingTotal",
    story: (
      <>
        <Q /> ÷ <A>{G}</A> = <O>{S}</O>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${G} groups of ${S} dots` }),
    wrapUp: (
      <>
        <C>{N}</C> ÷ <A>{G}</A> = <O>{S}</O>. The total: <A>{G}</A> × <O>{S}</O> = <C>{N}</C>.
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
    yesNo(`${eq}. Is ☐ ${askEach ? "the number in each group" : "the number of groups"}?`, yes, {
      hint: boxEach ? `${G} × ☐ is ${G} groups of ☐.` : `☐ × ${S} is ☐ groups of ${S}.`,
      showMe: boxEach ? `${G} groups of ☐: the blank is the number in each group.` : `☐ groups of ${S}: the blank is the number of groups.`,
      explain: yes ? `Yes! ☐ is ${askEach ? "the number in each group" : "the number of groups"}.` : `Right! ☐ is ${boxEach ? "the number in each group" : "the number of groups"}.`,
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
    title: TITLES.equalsFirst,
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

export function unknownMake(target?: string): Problem {
  const b = (target as UnknownBucket) ?? pick(UNKNOWN_BUCKETS);
  if (b === "missingDivisor") return missingDivisorProblem();
  if (b === "missingTotal") return missingTotalProblem();
  if (b === "equalsFirst") return equalsFirstProblem();
  return missingFactorProblem();
}

function Preview() {
  return still(exTimes.frames, exTimes.at.eq, "? × 4 = 12: 3 groups of 4");
}

export const determiningUnknown: Unit = {
  id: "determiningUnknown",
  title: "Find the Missing Number",
  goal: "The missing number can be in any place. Think: groups, in each, total.",
  standard: "3.OA.4",
  keyIdea: (
    <>
      <p>
        These three ask the same thing. <Q /> × <O>3</O> = <C>12</C>. <C>12</C> ÷ <O>3</O> = <Q />. <C>12</C> = <Q /> × <O>3</O>. How many <O>3s</O> make <C>12</C>?
      </p>
      <p>
        A × fact is <A>groups</A> × <O>in each</O>. The total can come first.
      </p>
      <p>If the total is missing, multiply. Then divide to check.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: TITLES.missingFactor, make: () => missingFactorProblem(), buckets: ["missingFactor"] },
    { label: TITLES.missingDivisor, make: () => missingDivisorProblem(), buckets: ["missingDivisor"] },
    { label: TITLES.missingTotal, make: () => missingTotalProblem(), buckets: ["missingTotal"] },
    { label: TITLES.equalsFirst, make: () => equalsFirstProblem(), buckets: ["equalsFirst"] },
  ],
  requiredBuckets: [...UNKNOWN_BUCKETS],
  test: determiningUnknownTest,
};
