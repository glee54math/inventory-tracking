import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { groupScene, rowsScene, shareScene } from "../diagrams/dwScenes";
import { NowYouTry } from "../diagrams/NowYouTry";
import { ROW_THINGS, THINGS, drawRows, drawShare, plural, skipList, type Thing } from "../dwLogic";
import { A, C, O } from "../dwWords";
import { ExploreWith, checkPic, planVisual, YN, hold, num, pickStep, still, yesNo } from "../dwKit";
import { whatDivisionMeansTest } from "./WhatDivisionMeansTest";

// ============================================================================
// Unit 1: What Division Means (3.OA.2). Rebuilt 2026-12-06 from the approved
// mockup (_planning/reviews/MG7_DivisionAndWordProblemsLab/mockup/) with Mr. Lee's
// answers: act it out first (1A: share in rounds / fill groups, skip count, then
// name ÷ once; Practice asks the story first, the equation second); "divide" and
// ÷ taught here, never "dividend" / "divisor" (3A); no remainders (4A); Now you
// try: the student deals the stickers (10A). Unit id kept (saved progress).
// ============================================================================

const COOKIES = THINGS[1];
const STICKERS = THINGS[0];
const APPLES = THINGS[2];

// Watch numbers (never Check numbers): 12 cookies on 3 plates; 12 cookies, 3 on each plate; 35 chairs, 5 in each row.
const exShare = shareScene(12, 3, { thing: COOKIES, sayDiv: true });
const exGroups = groupScene(12, 3, {
  thing: COOKIES,
  capEq: (
    <>
      <C>12</C> in groups of <O>3</O> is <A>4</A> groups. We write <C>12</C> ÷ <O>3</O> = <A>4</A>. Here <A>4</A> is the number of plates.
    </>
  ),
});
const exRows = rowsScene(35, 5, { noun: "chairs", flip: true });

const LOOK = {
  share: { target: "u1-share", label: "Explore: Share equally", say: "Look here. Give 1 to each, round by round." },
  count: { target: "u1-share-count", label: "Explore: Share equally", say: "Look here. Count one plate." },
  write: { target: "u1-write", label: "Explore: Share equally", say: "Look here. We write it with the division sign." },
  groups: { target: "u1-groups", label: "Explore: Make groups of 3", say: "Look here. Fill a plate. Then count the plates." },
  rows: { target: "u1-rows", label: "Explore: Chairs in rows", say: "Look here. Rows of 5. Count the rows." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: 20 apples into 4 baskets; 18 cookies, 6 on each plate;
// Story A / Story B with 15 stickers; 24 chairs, 6 in each row.
// ============================================================================

function MeansCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => shareScene(20, 4, { thing: APPLES }), []);
  const q2 = useMemo(() => groupScene(18, 6, { thing: COOKIES }), []);
  const q3a = useMemo(() => shareScene(15, 3, { thing: STICKERS }), []);
  const q3b = useMemo(() => groupScene(15, 3, { thing: STICKERS }), []);
  const q4 = useMemo(() => rowsScene(24, 6, { noun: "chairs" }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="20 apples, 4 baskets. One round gives 1 to each basket. How many apples does one round use?"
            answer={4}
            tone="a"
            picture={checkPic(q1.frames, { ask: q1.at.start, from: q1.at.round1, to: q1.at.round1 }, { label: "20 apples and 4 baskets" })}
            nudge="Give 1 apple to each basket. Count them."
            why={{ 1: "Each basket gets 1. Count the baskets.", 20: "That is all the apples. One round is 1 for each basket." }}
            showText="Watch: 1 to each basket. One round uses 4."
            praise="Yes! One round uses 4."
            look={LOOK.share}
            then={[
              {
                prompt: "Skip count the rounds by 4s: 4, 8, 12, 16, 20. How many apples are in each basket?",
                answer: 5,
                tone: "b",
                picture: checkPic(q1.frames, { ask: q1.at.round1, from: q1.at.round1 + 1, to: q1.at.count }),
                nudge: "Each round puts 1 more in a basket. Count the rounds.",
                why: { 4: "4 is the number of baskets. How many in one basket?", 20: "That is all the apples. Count one basket." },
                showText: "Watch: 5 rounds. Each basket has 5.",
                praise: "Yes! 5 in each basket.",
                look: LOOK.count,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="18 cookies. Put 6 on each plate. How many plates?"
            answer={3}
            tone="a"
            picture={checkPic(q2.frames, { ask: q2.at.start, from: q2.at.fill1, to: q2.at.count }, { label: "18 cookies, 6 on each plate" })}
            nudge="Fill a plate with 6. Then the next. Count the plates."
            why={{ 6: "6 go on each plate. Count the plates.", 18: "That is all the cookies. Count the plates.", 12: "That is 18 take away 6. Fill plates of 6." }}
            showText="Watch: 6, 12, 18. 3 plates."
            praise="Yes! 3 plates."
            look={LOOK.groups}
            then={[
              {
                prompt: "Is 3 the number of cookies on each plate?",
                answer: "no",
                options: YN,
                picture: checkPic(q2.frames, { ask: q2.at.count, from: q2.at.fill1, to: q2.at.count }),
                nudge: "Look at one plate. How many cookies are on it?",
                why: { yes: "3 is what you counted. You counted the plates." },
                showText: "Watch: 3 is the number of plates. Each plate has 6.",
                praise: "Right! 3 is the number of plates.",
                look: LOOK.groups,
              },
              {
                prompt: "How many cookies are on each plate?",
                answer: 6,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.count, from: q2.at.fill1, to: q2.at.fill1 }),
                nudge: "Count the cookies on one plate.",
                why: { 3: "3 is the number of plates. Count one plate.", 18: "That is all the cookies. Count one plate." },
                showText: "Watch: 6 on a plate.",
                praise: "Yes! 6 on each plate.",
                look: LOOK.groups,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="Story A: 15 stickers. Share them equally into 3 bags. How many in each bag?"
            answer={5}
            tone="b"
            picture={checkPic(q3a.frames, { ask: q3a.at.start, from: q3a.at.round1, to: q3a.at.count }, { label: "Story A: 15 stickers and 3 bags" })}
            nudge="Give 1 to each bag, round by round. Count one bag."
            why={{ 3: "3 is the number of bags. Count the stickers in one bag.", 15: "That is all the stickers. Count one bag.", 12: "Do not take away. Share them out." }}
            showText="Watch: 3, 6, 9, 12, 15. 5 rounds. 5 in each bag."
            praise="Yes! 5 in each bag."
            look={LOOK.share}
            then={[
              {
                prompt: "Story B: 15 stickers. Put 3 in each bag. How many bags?",
                answer: 5,
                tone: "a",
                picture: checkPic(q3b.frames, { ask: q3b.at.start, from: q3b.at.fill1, to: q3b.at.count }, { label: "Story B: 15 stickers, 3 in each bag" }),
                nudge: "Fill a bag with 3. Then the next. Count the bags.",
                why: { 3: "3 go in each bag. Count the bags.", 15: "That is all the stickers. Count the bags." },
                showText: "Watch: 3, 6, 9, 12, 15. 5 bags.",
                praise: "Yes! 5 bags.",
                look: LOOK.groups,
              },
              {
                prompt: "Both answers are 5. In Story B, what does 5 count?",
                answer: "bags",
                options: [
                  { id: "bags", label: "the bags" },
                  { id: "each", label: "the stickers in each bag" },
                ],
                picture: checkPic(q3b.frames, { ask: q3b.at.count, from: q3b.at.count, to: q3b.at.eq }),
                nudge: "In Story B, you put 3 in each bag. What did you count?",
                why: { each: "In Story B, each bag has 3. You counted the bags." },
                showText: "Watch: Story B has 5 bags of 3.",
                praise: "Yes! In Story B, 5 counts the bags.",
                look: LOOK.groups,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="24 chairs. 6 in each row. How many rows?"
            answer={4}
            tone="a"
            picture={checkPic(q4.frames, { ask: q4.at.start, hint: q4.at.row1, from: q4.at.row1, to: q4.at.count }, { label: "24 chairs, 6 in each row" })}
            nudge="Make rows of 6. Skip count by 6s to 24."
            why={{ 6: "6 is in each row. Count the rows.", 24: "That is all the chairs. Count the rows.", 18: "That is 24 take away 6. Make rows of 6." }}
            showText="Watch: 6, 12, 18, 24. 4 rows."
            praise="Yes! 4 rows."
            look={LOOK.rows}
            then={[
              {
                prompt: "We write it 24 ÷ ☐ = 4. What goes in the blank?",
                answer: 6,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.count, from: q4.at.eq, to: q4.at.eq }),
                nudge: "The total comes first. Then the rows of how many?",
                why: { 4: "4 is the number of rows. The blank is how many in each row.", 24: "24 is the total. It comes first." },
                showText: "Watch: 24 in rows of 6 is 4 rows. 24 ÷ 6 = 4.",
                praise: "Yes! 24 ÷ 6 = 4.",
                look: LOOK.write,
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
      pairLabel="Share equally and make groups"
      examples={[
        {
          id: "share",
          label: "Share equally: 12 cookies on 3 plates",
          spot: LOOK.share.target,
          lookFrom: exShare.at.round1,
          frames: exShare.frames,
          moreSpots: [
            { spot: LOOK.count.target, lookFrom: exShare.at.count },
            { spot: LOOK.write.target, lookFrom: exShare.at.eq },
          ],
        },
        { id: "groups", label: "Make groups of 3: 12 cookies", spot: LOOK.groups.target, lookFrom: exGroups.at.fill1, frames: exGroups.frames },
        { id: "rows", label: "Chairs in rows: 35 chairs", spot: LOOK.rows.target, lookFrom: exRows.at.row1, frames: exRows.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return (
    <ExploreWith
      watch={
        <>
          <Watch />
          <NowYouTry />
        </>
      }
      check={(done) => <MeansCheck onComplete={done} />}
      onIntroDone={onIntroDone}
    />
  );
}

// ============================================================================
// PRACTICE (the story first, the equation second: 1A)
// ============================================================================

export const MEANS_BUCKETS = ["shareEach", "groupsCount", "arrayRows", "twoMeanings"] as const;
type MeansBucket = (typeof MEANS_BUCKETS)[number];

/** Half the draws have no picture until the student needs help (the Test asks some with words only). */
const wordsFirst = () => Math.random() < 0.5;

function shareEachProblem(): Problem {
  const [N, G, S] = drawShare();
  const th: Thing = pick(THINGS);
  const { frames, at } = shareScene(N, G, { thing: th });
  const steps: Step[] = [
    num(`How many ${th.many} go ${th.prep} each ${th.box}?`, S, {
      tone: "b",
      hint: `Give 1 to each ${th.box}, round by round. Count one ${th.box}.`,
      showMe: `Each round uses ${G}: ${skipList(G, S)}. That is ${S} rounds, so ${S} ${th.prep} each.`,
      explain: `${S} ${th.prep} each ${th.box}.`,
      diagnose: (v) => (v === G ? `${G} is the number of ${th.boxes}. How many go ${th.prep} one ${th.box}?` : v === N ? `That is all the ${th.many}. Share them out.` : v === N - G ? "Do not take away. Share them out." : null),
    }),
    // Round 1 (C1-07, lead's call): every choice is true; only one tells THIS story (share into G).
    pickStep("Which one tells the story?", `${N} ÷ ${G} = ${S}`, [`${N} ÷ ${S} = ${G}`, `${S} × ${G} = ${N}`], {
      hint: `This story shares ${N} ${th.prep === "on" ? "onto" : "into"} ${G} ${th.boxes}. Which one shares ${th.prep === "on" ? "onto" : "into"} ${G}?`,
      showMe: `${N} shared into ${G} groups is ${S} in each. We write ${N} ÷ ${G} = ${S}.`,
      explain: `${N} ÷ ${G} = ${S}. It shares ${N} into ${G} groups.`,
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.round1, to: at.count },
    { ask: at.count, from: at.eq, to: at.eq },
  ];
  hold(steps, frames, plan);
  return {
    title: "Share equally",
    bucket: "shareEach",
    story: (
      <>
        <C>{plural(N, th.one, th.many)}</C>. Share them equally {th.prep === "on" ? "onto" : "into"} <A>{plural(G, th.box, th.boxes)}</A>.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${N} ${th.many} and ${G} ${th.boxes}` }),
    wrapUp: (
      <>
        <C>{N}</C> ÷ <A>{G}</A> = <O>{S}</O>. <O>{S}</O> {th.prep} each {th.box}.
      </>
    ),
  };
}

function groupsCountProblem(): Problem {
  const [N, G, S] = drawShare();
  const th: Thing = pick(THINGS);
  const askBoxes = Math.random() < 0.5;
  const { frames, at } = groupScene(N, S, { thing: th });
  const steps: Step[] = [
    num(`How many ${th.boxes}?`, G, {
      tone: "a",
      hint: `Fill a ${th.box} with ${S}. Then the next. Count the ${th.boxes}.`,
      showMe: `${skipList(S, G)}. That is ${G} ${th.boxes}.`,
      explain: `${plural(G, th.box, th.boxes)}.`,
      diagnose: (v) => (v === S ? `${S} go ${th.prep} each ${th.box}. Count the ${th.boxes}.` : v === N ? `That is all the ${th.many}. Count the ${th.boxes}.` : v === N - S ? `That is ${N} take away ${S}. Fill ${th.boxes} of ${S}.` : null),
    }),
    yesNo(askBoxes ? `Is ${G} the number of ${th.boxes}?` : `Is ${G} the number of ${th.many} ${th.prep} each ${th.box}?`, askBoxes, {
      hint: "What did you count?",
      showMe: `${G} is the number of ${th.boxes}. Each ${th.box} has ${S}.`,
      explain: askBoxes ? `Yes! ${G} is the number of ${th.boxes}.` : `Right! ${G} is the number of ${th.boxes}.`,
    }),
    num(`The other way: share ${N} ${th.many} ${th.prep === "on" ? "onto" : "into"} ${G} ${th.boxes}. ${N} ÷ ${G} = ☐`, S, {
      tone: "b",
      hint: `${G} ${th.boxes}. How many ${th.prep} each?`,
      showMe: `${G} ${th.boxes} of ${S}. ${N} ÷ ${G} = ${S}.`,
      explain: `${N} ÷ ${G} = ${S}.`,
      diagnose: (v) => (v === G ? `${G} is the number of ${th.boxes}. How many ${th.prep} each?` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.fill1, to: at.count },
    { ask: at.count, from: at.count, to: at.count, playOnMiss: true },
    { ask: at.count, from: at.fill1, to: at.eq },
  ];
  hold(steps, frames, plan);
  return {
    title: "Make groups",
    bucket: "groupsCount",
    story: (
      <>
        <C>{plural(N, th.one, th.many)}</C>. Put <O>{S}</O> {th.prep} each {th.box}.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${N} ${th.many}, ${S} ${th.prep} each ${th.box}` }),
    wrapUp: (
      <>
        <C>{N}</C> ÷ <O>{S}</O> = <A>{G}</A>. <A>{plural(G, th.box, th.boxes)}</A>.
      </>
    ),
  };
}

/**
 * Rows: how many rows (the story gives how many in each row), or, in half the
 * draws (round 1, C1-08), how many in each row (the story gives the rows).
 * The asked picture is the pile of N dots (C1-01); a miss shows one row.
 */
function arrayRowsProblem(): Problem {
  const [N, R, Cn] = drawRows();
  const noun = pick(ROW_THINGS);
  const each = Math.random() < 0.5;
  const { frames, at } = rowsScene(N, Cn, { noun, eachUnknown: each });
  const steps: Step[] = each
    ? [
        num("How many in each row?", Cn, {
          tone: "b",
          hint: `${R} rows. Give 1 to each row, again and again. Count one row.`,
          showMe: `Each round uses ${R}: ${skipList(R, Cn)}. That is ${Cn} rounds, so ${Cn} in each row.`,
          explain: `${Cn} in each row.`,
          diagnose: (v) => (v === R ? `${R} is the number of rows. How many in each row?` : v === N ? `That is all the ${noun}. Count one row.` : v === N - R ? "Do not take away. Share them into the rows." : null),
        }),
        // C1-07 (lead's call): all three are true; only one tells this story.
        pickStep("Which one tells the story?", `${N} ÷ ${R} = ${Cn}`, [`${N} ÷ ${Cn} = ${R}`, `${Cn} × ${R} = ${N}`], {
          hint: `This story shares ${N} into ${R} rows. Which one shares into ${R}?`,
          showMe: `${N} in ${R} rows is ${Cn} in each row. We write ${N} ÷ ${R} = ${Cn}.`,
          explain: `${N} ÷ ${R} = ${Cn}. It shares ${N} into ${R} rows.`,
        }),
      ]
    : [
        num("How many rows?", R, {
          tone: "a",
          hint: `Make rows of ${Cn}. Skip count by ${Cn}s to ${N}.`,
          showMe: `${skipList(Cn, R)}. That is ${plural(R, "row")}.`,
          explain: `${plural(R, "row")}.`,
          diagnose: (v) => (v === Cn ? `${Cn} is in each row. Count the rows.` : v === N ? `That is all the ${noun}. Count the rows.` : v === N - Cn ? `That is ${N} take away ${Cn}. Make rows of ${Cn}.` : null),
        }),
        // C1-07 (lead's call): all three are true; only one tells this story.
        pickStep("Which one tells the story?", `${N} ÷ ${Cn} = ${R}`, [`${N} ÷ ${R} = ${Cn}`, `${Cn} × ${R} = ${N}`], {
          hint: `This story makes rows of ${Cn}. Which one makes rows of ${Cn}?`,
          showMe: `${N} in rows of ${Cn} is ${plural(R, "row")}. We write ${N} ÷ ${Cn} = ${R}.`,
          explain: `${N} ÷ ${Cn} = ${R}. It makes rows of ${Cn}.`,
        }),
      ];
  const plan: PicPlan[] = each
    ? [
        // Round 2 (C2-28): the hint shows the first round; Show me deals every round.
        { ask: at.start, hint: at.row1, from: at.row1, to: at.count },
        { ask: at.count, from: at.eq, to: at.eq },
      ]
    : [
        { ask: at.start, hint: at.row1, from: at.row1, to: at.count },
        { ask: at.count, from: at.eq, to: at.eq },
      ];
  hold(steps, frames, plan);
  return {
    title: "Rows",
    bucket: "arrayRows",
    story: each ? (
      <>
        <C>
          {N} {noun}
        </C>{" "}
        in <A>{R}</A> equal rows.
      </>
    ) : (
      <>
        <C>
          {N} {noun}
        </C>
        . <O>{Cn}</O> in each row.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: each ? `${N} ${noun} in ${R} rows` : `${N} ${noun}, ${Cn} in each row` }),
    wrapUp: each ? (
      <>
        <C>{N}</C> ÷ <A>{R}</A> = <O>{Cn}</O>. <O>{Cn}</O> in each row.
      </>
    ) : (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O> = <A>{R}</A>. <A>{plural(R, "row")}</A>.
      </>
    ),
  };
}

function twoMeaningsProblem(): Problem {
  const [N, G, S] = drawShare();
  const th: Thing = pick(THINGS);
  const askA = Math.random() < 0.5;
  const a = shareScene(N, G, { thing: th });
  const b = groupScene(N, G, { thing: th });
  const inEach = `the ${th.many} ${th.prep} each ${th.box}`;
  const boxes = `the ${th.boxes}`;
  const steps: Step[] = [
    num(
      <>
        Story A: share <C>{N}</C> {th.many} equally {th.prep === "on" ? "onto" : "into"} <A>{G}</A> {th.boxes}. How many {th.prep} each {th.box}?
      </>,
      S,
      { tone: "b", hint: `Give 1 to each ${th.box}, round by round. Count one ${th.box}.`, showMe: `${skipList(G, S)}. ${S} rounds, so ${S} ${th.prep} each.`, explain: `Story A: ${S} ${th.prep} each ${th.box}.`, diagnose: (v) => (v === G ? `${G} is the number of ${th.boxes}. Count one ${th.box}.` : null) }
    ),
    num(
      <>
        Story B: put <O>{G}</O> {th.prep} each {th.box}. How many {th.boxes}?
      </>,
      S,
      { tone: "a", hint: `Fill a ${th.box} with ${G}. Then the next. Count the ${th.boxes}.`, showMe: `${skipList(G, S)}. That is ${S} ${th.boxes}.`, explain: `Story B: ${S} ${th.boxes}.`, diagnose: (v) => (v === G ? `${G} go ${th.prep} each ${th.box}. Count the ${th.boxes}.` : null) }
    ),
    pickStep(`Both answers are ${S}. In Story ${askA ? "A" : "B"}, what does ${S} count?`, askA ? inEach : boxes, [askA ? boxes : inEach], {
      hint: askA ? `In Story A, you shared into ${G} ${th.boxes}. What did you find?` : `In Story B, you put ${G} ${th.prep} each. What did you count?`,
      showMe: askA ? `Story A has ${G} ${th.boxes} of ${S}. ${S} counts ${inEach}.` : `Story B has ${S} ${th.boxes} of ${G}. ${S} counts ${boxes}.`,
      explain: askA ? `In Story A, ${S} counts ${inEach}.` : `In Story B, ${S} counts ${boxes}.`,
    }),
  ];
  const plan: PicPlan[] = [
    { ask: a.at.start, from: a.at.round1, to: a.at.count, frames: a.frames },
    { ask: b.at.start, from: b.at.fill1, to: b.at.count, frames: b.frames },
    askA ? { ask: a.at.count, from: a.at.count, to: a.at.eq, frames: a.frames } : { ask: b.at.count, from: b.at.count, to: b.at.eq, frames: b.frames },
  ];
  hold(steps, a.frames, plan);
  return {
    title: "Two stories",
    bucket: "twoMeanings",
    story: (
      <>
        Two stories. Both have <C>{plural(N, th.one, th.many)}</C>.
      </>
    ),
    steps,
    visual: planVisual(a.frames, plan, { words: wordsFirst(), label: `${N} ${th.many}` }),
    wrapUp: (
      <>
        Both stories are {N} ÷ {G}. Both answers are {S}. In Story A, {S} counts <O>{inEach}</O>. In Story B, {S} counts <A>{boxes}</A>.
      </>
    ),
  };
}

export function meansMake(target?: string): Problem {
  const b = (target as MeansBucket) ?? pick(MEANS_BUCKETS);
  if (b === "groupsCount") return groupsCountProblem();
  if (b === "arrayRows") return arrayRowsProblem();
  if (b === "twoMeanings") return twoMeaningsProblem();
  return shareEachProblem();
}

function Preview() {
  return still(exShare.frames, exShare.at.eq, "12 cookies shared on 3 plates: 12 ÷ 3 = 4");
}

export const whatDivisionMeans: Unit = {
  id: "whatDivisionMeans",
  title: "What Division Means",
  goal: "Share equally, or make equal groups. Skip count. Then write it as a division.",
  standard: "3.OA.2",
  keyIdea: (
    <>
      <p>
        To <b>divide</b> is to share a total into equal groups.
      </p>
      <p>
        Sometimes you find how many go <O>in each</O> group. Sometimes you find how many <A>groups</A>. Skip count to find it.
      </p>
      <p>
        <span data-tts-say="We write it with the division sign.">
          We write <C>10</C> ÷ <A>2</A>.
        </span>{" "}
        We say 10 divided by 2.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Share equally", make: () => shareEachProblem(), buckets: ["shareEach"] },
    { label: "Make groups", make: () => groupsCountProblem(), buckets: ["groupsCount"] },
    { label: "Rows", make: () => arrayRowsProblem(), buckets: ["arrayRows"] },
    { label: "Two stories", make: () => twoMeaningsProblem(), buckets: ["twoMeanings"] },
  ],
  requiredBuckets: [...MEANS_BUCKETS],
  test: whatDivisionMeansTest,
};
