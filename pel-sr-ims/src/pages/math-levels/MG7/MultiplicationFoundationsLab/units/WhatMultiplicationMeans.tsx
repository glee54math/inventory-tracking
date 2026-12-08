import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import type { Problem, Step, VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { arrayScene, groupsScene, unequalScene } from "../diagrams/mfScenes";
import { drawArray, drawEqual, skipList } from "../mfLogic";
import { A, C, O, Rd } from "../mfWords";
import { ExploreWith, checkPic, planVisual, YN, hold, num, pickStep, still, yesNo } from "../mfKit";
import { drawBothWays, twoBagsPics, whatMultiplicationMeansTest } from "./WhatMultiplicationMeansTest";

// ============================================================================
// Unit 1: What × Means (3.OA.1). Rebuilt 2026-12-06 from the approved mockup
// (_planning/reviews/MG7_MultiplicationFoundationsLab/mockup/) with Mr. Lee's
// answers: × from the start in Area's words (1A: skip count, then "We write
// 3 × 4. We say 3 times 4."); groups (bags of dots) first, rows in a tab
// (2A: "Each row is a group."); the first number is the groups (5A); dots (6A);
// sizes as in Area (4A). U1 note: in "Not equal groups" a dot moves INTO the
// 2nd bag's picture. Unit id kept (saved progress).
// Round 1 fixes (2026-12-06): no picture prints the asked number (C1-06); the
// reversed order N × G is a choice everywhere, plus a two-picture "Which
// picture is G × N?" draw (C1-07); half the "Equal groups" draws are words
// only, up to 10 bags (C1-01); neutral screen-reader labels (C1-05).
// ============================================================================

// Watch numbers (never Check numbers): 3 bags of 4; bags 4, 2, 3 (one dot moves); 3 rows of 5.
const exGroups = groupsScene(3, 4, { watch: true, sayTimes: true });
const exUnequal = unequalScene([4, 2, 3], { move: [0, 1], capAsk: <>Three bags. Are they equal groups?</> });
const exRows = arrayScene(3, 5, { intro: true, countRows: true });

const LOOK = {
  groups: { target: "u1-groups", label: "Explore: 3 bags of 4", say: "Look here. Equal groups. Skip count." },
  write: { target: "u1-write", label: "Explore: 3 bags of 4", say: "Look here. The groups come first." },
  unequal: { target: "u1-unequal", label: "Explore: Not equal groups", say: "Look here. Do the bags match?" },
  rows: { target: "u1-rows", label: "Explore: Rows", say: "Look here. Each row is a group." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: 5 bags of 2; 2 bags of 5 (Lee says 5 × 2); 4 rows of 3; bags 4, 4, 3.
// ============================================================================

function MeansCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => groupsScene(5, 2, { full: true }), []);
  const q2 = useMemo(() => groupsScene(2, 5, { full: true }), []);
  const q3 = useMemo(() => arrayScene(4, 3, { countRows: true }), []);
  const q4 = useMemo(() => unequalScene([4, 4, 3]), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How many in each bag?"
            answer={2}
            tone="b"
            picture={checkPic(q1.frames, { ask: q1.at.bags, from: q1.at.bags, to: q1.at.fill }, { label: "Bags of dots" })}
            nudge="Count the dots in one bag."
            why={{ 5: "5 is how many bags. Count the dots in one bag.", 10: "That is all the dots. Count one bag." }}
            showText="Watch: each bag has 2 dots."
            praise="Yes! 2 in each bag."
            look={LOOK.groups}
            then={[
              {
                prompt: "Skip count by 2s: 2, 4, 6, 8, ☐",
                answer: 10,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.fill, from: q1.at.skip, to: q1.at.skip }),
                nudge: "Add 2 more to 8.",
                why: { 9: "Skip count by 2s. 8 and 2 more.", 5: "Say the next number when you count by 2s." },
                showText: "Watch: 2, 4, 6, 8, 10.",
                praise: "Yes! 10 in all.",
                look: LOOK.groups,
              },
              {
                prompt: "We write ☐ × 2. How many groups?",
                answer: 5,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.skip, from: q1.at.write, to: q1.at.total }),
                nudge: "The first number is the groups. Count the bags.",
                why: { 2: "2 is how many in each bag. Count the bags.", 10: "10 is the total. How many groups?" },
                showText: "Watch: 5 groups of 2. We write 5 × 2.",
                praise: "Yes! 5 × 2 = 10.",
                look: LOOK.write,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Lee says this picture is 5 × 2. Is he right?"
            picture={checkPic(q2.frames, { ask: q2.at.fill, from: q2.at.one, to: q2.at.fill })("ask")}
            // Round 3 (C3-01): the show-it (also the right-answer replay) stops at "5 in each bag";
            // the skip count and "2 × 5" are the next boxes' answers.
            showPicture={checkPic(q2.frames, { ask: q2.at.fill, from: q2.at.one, to: q2.at.fill })("show")}
            options={YN}
            answer="no"
            why={{ yes: "The first number is the groups. How many bags?" }}
            showText="Watch: 5 in each bag. The bags come first."
            praise="Right! The bags come first."
            look={LOOK.write}
            then={[
              {
                prompt: "Skip count by 5s: 5, ☐",
                answer: 10,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.fill, from: q2.at.skip, to: q2.at.skip }),
                nudge: "Add 5 more to 5.",
                why: { 6: "Skip count by 5s, not 1s.", 7: "Skip count by 5s, not 2s." },
                showText: "Watch: 5, 10.",
                praise: "Yes! 10 in all.",
                look: LOOK.groups,
              },
              {
                prompt: "☐ × 5 = 10",
                answer: 2,
                tone: "a",
                picture: checkPic(q2.frames, { ask: q2.at.skip, from: q2.at.write, to: q2.at.total }),
                nudge: "The first number is the groups. Count the bags.",
                why: { 5: "5 is how many in each bag. Count the bags.", 10: "10 is the total. How many groups?" },
                showText: "Watch: 2 groups of 5. 2 × 5 = 10.",
                praise: "Yes! 2 × 5 = 10.",
                look: LOOK.write,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="Each row is a group. How many rows?"
            answer={4}
            tone="a"
            picture={checkPic(q3.frames, { ask: q3.at.ask, from: q3.at.count, to: q3.at.count }, { label: "An array of dots" })}
            nudge="Count the rows. A row goes across."
            why={{ 3: "3 is how many in each row. Count the rows.", 12: "That is all the dots. Count the rows." }}
            showText="Watch: 1, 2, 3, 4 rows."
            praise="Yes! 4 rows."
            look={LOOK.rows}
            then={[
              // Round 3 (C3-01): the row size is asked before the skip count, which prints it.
              {
                prompt: "We write 4 × ☐. How many dots in each row?",
                answer: 3,
                tone: "b",
                picture: checkPic(q3.frames, { ask: q3.at.count, hint: q3.at.group, from: q3.at.group, to: q3.at.group }),
                nudge: "4 rows. Count the dots in one row.",
                why: { 4: "4 is the rows. Count the dots in one row.", 12: "That is all the dots. Count one row." },
                showText: "Watch: each row is a group of 3.",
                praise: "Yes! 4 rows of 3. We write 4 × 3.",
                look: LOOK.rows,
              },
              {
                prompt: "Skip count by 3s: 3, 6, 9, ☐",
                answer: 12,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.group, from: q3.at.skip, to: q3.at.total }),
                nudge: "Add 3 more to 9.",
                why: { 10: "Skip count by 3s, not 1s.", 13: "9 and 3 more. Count on 3." },
                showText: "Watch: 3, 6, 9, 12. 4 × 3 = 12.",
                praise: "Yes! 4 × 3 = 12.",
                look: LOOK.rows,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Are these equal groups?"
            picture={checkPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.labels })("ask")}
            showPicture={checkPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.labels })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Count each bag. Do they all match?" }}
            showText="Watch: 4, 4 and 3. Not the same. Not equal groups."
            praise="Right! 3 is not 4."
            look={LOOK.unequal}
            then={[
              {
                prompt: "Not equal groups, so add them: 4 + 4 + 3 = ☐",
                answer: 11,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.labels, from: q4.at.add, to: q4.at.add }),
                nudge: "4 + 4 = 8. Then add 3.",
                why: { 12: "That is 3 groups of 4. One bag has only 3.", 8: "Add the last bag too." },
                showText: "Watch: 4 + 4 = 8. 8 + 3 = 11.",
                praise: "Yes! 11 in all.",
                look: LOOK.unequal,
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
      pairLabel="Equal groups and not equal groups"
      examples={[
        { id: "groups", label: "3 bags of 4", spot: LOOK.groups.target, lookFrom: exGroups.at.one, frames: exGroups.frames, moreSpots: [{ spot: LOOK.write.target, lookFrom: exGroups.at.write }] },
        { id: "unequal", label: "Not equal groups", spot: LOOK.unequal.target, lookFrom: exUnequal.at.labels, frames: exUnequal.frames },
        { id: "rows", label: "Rows: each row is a group", spot: LOOK.rows.target, lookFrom: exRows.at.group, frames: exRows.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <MeansCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const MEANS_BUCKETS = ["groupsTotal", "arrayTotal", "pickPicture", "equalOrNot", "fromEquation"] as const;
type MeansBucket = (typeof MEANS_BUCKETS)[number];

/** The three ways to write G groups of N, the reversed order among them (round 1, C1-07). */
const orderPick = (prompt: string, G: number, N: number) => {
  const right = `${G} × ${N}`;
  const opts = shuffle([right, `${N} × ${G}`, `${G} + ${N}`]);
  return pickStep(prompt, opts, opts.indexOf(right), {
    hint: `The first number is the groups. ${N} × ${G} would be ${N} groups of ${G}.`,
    showMe: `${G} groups of ${N}. We write ${G} × ${N}.`,
    explain: `${G} groups of ${N} is ${G} × ${N}.`,
  });
};

/** "Equal groups", words only (round 1, C1-01: the Test asks "G bags. N in each bag." with no picture, up to 10 bags). */
function groupsWordsProblem(): Problem {
  const [G, N] = drawEqual();
  const T = G * N;
  const { frames, at } = groupsScene(G, N, { full: true });
  const steps: Step[] = [
    num("How many dots in all?", T, { hint: `Skip count by ${N}s, ${G} times.`, showMe: `${skipList(N, G)}.`, explain: `${skipList(N, G)}. ${T} in all.`, diagnose: (v) => (v === G + N ? `You added ${G} + ${N}. Skip count by ${N}s, one bag at a time.` : null) }),
    orderPick("Which one means these bags?", G, N),
  ];
  const plan: PicPlan[] = [
    { ask: at.fill, from: at.skip, to: at.skip },
    { ask: at.skip, from: at.write, to: at.write },
  ];
  hold(steps, frames, plan);
  return {
    title: "Equal groups",
    bucket: "groupsTotal",
    story: (
      <>
        <A>{G}</A> bags. <O>{N}</O> in each bag.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: true, label: "Bags of dots" }),
    wrapUp: (
      <>
        <A>{G}</A> × <O>{N}</O> = <C>{T}</C>.
      </>
    ),
  };
}

function groupsTotalProblem(): Problem {
  if (Math.random() < 0.5) return groupsWordsProblem();
  const [G, N] = drawEqual({ bags: true });
  const T = G * N;
  const { frames, at } = groupsScene(G, N, { full: true });
  const steps: Step[] = [
    num("How many in each bag?", N, { tone: "b", hint: "Count the dots in one bag.", showMe: `Each bag has ${N}.`, explain: `${N} in each bag.`, diagnose: (v) => (v === G ? `${G} is how many bags. Count one bag.` : v === T ? "That is all the dots. Count one bag." : null) }),
    num(`Skip count by ${N}s. How many in all?`, T, {
      hint: `Count by ${N}s, one bag at a time.`,
      showMe: `${skipList(N, G)}.`,
      explain: `${skipList(N, G)}. ${T} in all.`,
      diagnose: (v) => (v === G + N ? `You added ${G} + ${N}. Skip count by ${N}s, one bag at a time.` : null),
    }),
    num(`We write ☐ × ${N} = ${T}. How many groups?`, G, { tone: "a", hint: "The first number is the groups. Count the bags.", showMe: `${G} groups of ${N}. We write ${G} × ${N}.`, explain: `${G} × ${N} = ${T}.`, diagnose: (v) => (v === N ? `${N} is how many in each bag. Count the bags.` : null) }),
  ];
  // Round 1 (C1-06): step 1 is asked on bags with no numbers under them.
  const plan: PicPlan[] = [
    { ask: at.bags, from: at.bags, to: at.fill },
    { ask: at.fill, from: at.skip, to: at.skip },
    { ask: at.skip, from: at.write, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "Equal groups",
    bucket: "groupsTotal",
    story: <>Bags of dots. The same number of dots in each bag.</>,
    steps,
    visual: planVisual(frames, plan, { label: "Bags of dots" }),
    wrapUp: (
      <>
        <A>{G}</A> × <O>{N}</O> = <C>{T}</C>.
      </>
    ),
  };
}

function arrayTotalProblem(): Problem {
  const [R, Cn] = drawArray();
  const T = R * Cn;
  const { frames, at } = arrayScene(R, Cn, { countRows: true });
  const steps: Step[] = [
    num("Each row is a group. How many rows?", R, { tone: "a", hint: "A row goes across. Count the rows.", showMe: `${R} rows.`, explain: `${R} rows.`, diagnose: (v) => (v === Cn ? `${Cn} is how many in each row. Count the rows.` : null) }),
    // Round 2 (C2-08): the prompt doesn't name the row size, so step 3 makes the student look at one row.
    num("Skip count the rows. How many dots in all?", T, { tone: "c", hint: `Count by ${Cn}s, one row at a time.`, showMe: `${skipList(Cn, R)}.`, explain: `${skipList(Cn, R)}. ${T} in all.`, diagnose: (v) => (v === R + Cn ? `Skip count every row. Do not add ${R} + ${Cn}.` : null) }),
    num(`${R} × ☐ = ${T}`, Cn, { tone: "b", hint: `${R} rows. How many in each row?`, showMe: `${R} rows of ${Cn}. ${R} × ${Cn} = ${T}.`, explain: `${R} × ${Cn} = ${T}.`, diagnose: (v) => (v === R ? `${R} is the rows. How many in each row?` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.count, to: at.count },
    { ask: at.group, from: at.group, to: at.skip },
    { ask: at.count, hint: at.group, from: at.write, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "Rows",
    bucket: "arrayTotal",
    story: <>An array of dots. Each row is a group.</>,
    steps,
    visual: planVisual(frames, plan, { label: "An array of dots" }),
    wrapUp: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{T}</C>.
      </>
    ),
  };
}

/** "Which picture is G × N?" over G bags of N and N bags of G (round 1, C1-07), then the total. */
function twoPicturesProblem(): Problem {
  const [G, N] = drawBothWays();
  const T = G * N;
  const aFirst = Math.random() < 0.5;
  const right = aFirst ? "Picture A" : "Picture B";
  const steps: Step[] = [
    pickStep(`Which picture is ${G} × ${N}?`, ["Picture A", "Picture B"], aFirst ? 0 : 1, {
      hint: `The first number is the groups. Find ${G} bags.`,
      showMe: `${G} × ${N} is ${G} groups of ${N}: ${right}.`,
      explain: `${G} bags of ${N}: ${G} × ${N}.`,
    }),
    num(`${G} × ${N} = ☐`, T, { hint: `Skip count by ${N}s, one bag at a time.`, showMe: `${skipList(N, G)}.`, explain: `${G} × ${N} = ${T}.`, diagnose: (v) => (v === G + N ? `${G} × ${N} is not ${G} + ${N}. Skip count.` : null) }),
  ];
  const pics = twoBagsPics(G, N, aFirst, true);
  // Round 3 (C3-05): a wrong tap (or the hint) rings the G-bags picture: "G bags. G × N."
  const marked = twoBagsPics(G, N, aFirst, true, `${G} bags. ${G} × ${N}.`);
  // Then the product is asked on that picture alone; Show me skip counts its bags.
  const one = groupsScene(G, N, { full: true });
  const plan: PicPlan[] = [
    { ask: one.at.fill, from: one.at.fill, to: one.at.fill },
    { ask: one.at.fill, from: one.at.skip, to: one.at.total },
  ];
  hold(steps, one.frames, plan);
  steps[0].showMeHoldMs = undefined;
  const product = planVisual(one.frames, plan, { label: "Bags of dots" });
  return {
    title: "Write it with ×",
    bucket: "pickPicture",
    story: <>Two pictures. Find the one that matches.</>,
    steps,
    visual: (done: number, help?: VisualHelp) => {
      if (Math.min(help?.step ?? done, 1) > 0) return product(done, help);
      return help && (help.wrong > 0 || help.hint || help.showMe) ? marked : pics;
    },
    wrapUp: (
      <>
        <A>{G}</A> groups of <O>{N}</O>: <A>{G}</A> × <O>{N}</O> = <C>{T}</C>.
      </>
    ),
  };
}

function pickPictureProblem(): Problem {
  if (Math.random() < 0.4) return twoPicturesProblem();
  const [G, N] = drawEqual({ bags: true });
  const T = G * N;
  const { frames, at } = groupsScene(G, N, { full: true });
  const steps: Step[] = [
    orderPick("Which one means this picture?", G, N),
    num(`${G} × ${N} = ☐`, T, { hint: `Skip count by ${N}s, one bag at a time.`, showMe: `${skipList(N, G)}.`, explain: `${G} × ${N} = ${T}.`, diagnose: (v) => (v === G + N ? `${G} × ${N} is not ${G} + ${N}. Skip count.` : null) }),
  ];
  // Round 1 (C1-06): the total is asked before the running totals show.
  const plan: PicPlan[] = [
    { ask: at.fill, from: at.write, to: at.write },
    { ask: at.fill, from: at.skip, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "Write it with ×",
    bucket: "pickPicture",
    story: <>Look at the bags.</>,
    steps,
    visual: planVisual(frames, plan, { label: "Bags of dots" }),
    wrapUp: (
      <>
        <A>{G}</A> groups of <O>{N}</O>: <A>{G}</A> × <O>{N}</O> = <C>{T}</C>.
      </>
    ),
  };
}

function equalOrNotProblem(): Problem {
  const G = randInt(3, 4);
  const N = pick([2, 3, 4, 5]);
  const equal = Math.random() < 0.5;
  const counts = Array.from({ length: G }, () => N);
  if (!equal) {
    const k = randInt(0, G - 1);
    counts[k] = N === 2 ? 3 : N + (Math.random() < 0.5 ? -1 : 1);
  }
  const T = counts.reduce((a, b) => a + b, 0);
  const { frames, at } = unequalScene(counts);
  const steps: Step[] = [
    yesNo("Are these equal groups?", equal, {
      hint: "Count each bag. Do they all match?",
      showMe: equal ? `Every bag has ${N}.` : `${counts.join(", ")}. Not the same.`,
      explain: equal ? `Yes! Every bag has ${N}.` : "Right! The bags do not match.",
    }),
    equal
      ? num(`Skip count by ${N}s. How many in all?`, T, { hint: `Count by ${N}s, one bag at a time.`, showMe: `${skipList(N, G)}.`, explain: `${G} × ${N} = ${T}.` })
      : num(`Add them: ${counts.join(" + ")} = ☐`, T, { hint: "Add one bag at a time.", showMe: `${counts.join(" + ")} = ${T}.`, explain: `${counts.join(" + ")} = ${T}.`, diagnose: (v) => (v === G * N ? "One bag is different. Add each bag." : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.ask, to: at.labels, playOnMiss: true },
    { ask: at.labels, from: at.add, to: at.add },
  ];
  hold(steps, frames, plan);
  return {
    title: "Equal groups?",
    bucket: "equalOrNot",
    story: <>Look at the bags.</>,
    steps,
    visual: planVisual(frames, plan, { label: "Bags of dots" }),
    wrapUp: equal ? (
      <>
        Equal groups: <A>{G}</A> × <O>{N}</O> = <C>{T}</C>.
      </>
    ) : (
      <>
        <Rd>Not equal groups</Rd>, so we add: <C>{T}</C>.
      </>
    ),
  };
}

function fromEquationProblem(): Problem {
  const [G, N] = drawEqual({ bags: true });
  const T = G * N;
  const { frames, at } = groupsScene(G, N);
  // Round 1 (C1-07): which order, not a copy of the first number.
  const meanOpts = shuffle([`${G} groups of ${N}`, `${N} groups of ${G}`]);
  const steps: Step[] = [
    pickStep(`What does ${G} × ${N} mean?`, meanOpts, meanOpts.indexOf(`${G} groups of ${N}`), { hint: "The first number is the groups.", showMe: `${G} × ${N} means ${G} groups of ${N}.`, explain: `${G} groups of ${N}.` }),
    num(`${G} × ${N} = ☐`, T, { hint: `${G} groups of ${N}. Skip count by ${N}s.`, showMe: `${skipList(N, G)}.`, explain: `${G} × ${N} = ${T}.`, diagnose: (v) => (v === G + N ? `${G} × ${N} is not ${G} + ${N}. Skip count.` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.bags, from: at.bags, to: at.fill },
    { ask: at.fill, from: at.skip, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "From × to groups",
    bucket: "fromEquation",
    story: (
      <>
        {G} × {N}
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: true, label: "Bags of dots" }),
    wrapUp: (
      <>
        <A>{G}</A> groups of <O>{N}</O>: <C>{T}</C>.
      </>
    ),
  };
}

export function meansMake(target?: string): Problem {
  const b = (target as MeansBucket) ?? pick(MEANS_BUCKETS);
  if (b === "arrayTotal") return arrayTotalProblem();
  if (b === "pickPicture") return pickPictureProblem();
  if (b === "equalOrNot") return equalOrNotProblem();
  if (b === "fromEquation") return fromEquationProblem();
  return groupsTotalProblem();
}

function Preview() {
  return still(exGroups.frames, exGroups.at.total, "3 bags of 4 dots: 3 × 4 = 12");
}

export const whatMultiplicationMeans: Unit = {
  id: "whatMultiplicationMeans",
  title: "What × Means",
  goal: "See equal groups. Skip count them. Write them with ×.",
  standard: "3.OA.1",
  keyIdea: (
    <>
      <p>
        <A>Equal groups</A> each have the same number of dots. Skip count to find the total.
      </p>
      <p>
        The first number is the groups. <A>3</A> groups of <O>4</O>: we write <A>3</A> × <O>4</O>. We say 3 times 4.
      </p>
      <p>Each row of an array is a group.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Equal groups", make: () => groupsTotalProblem(), buckets: ["groupsTotal"] },
    { label: "Rows", make: () => arrayTotalProblem(), buckets: ["arrayTotal"] },
    { label: "Write it with ×", make: () => pickPictureProblem(), buckets: ["pickPicture"] },
    { label: "Equal groups?", make: () => equalOrNotProblem(), buckets: ["equalOrNot"] },
    { label: "From × to groups", make: () => fromEquationProblem(), buckets: ["fromEquation"] },
  ],
  requiredBuckets: [...MEANS_BUCKETS],
  test: whatMultiplicationMeansTest,
};
