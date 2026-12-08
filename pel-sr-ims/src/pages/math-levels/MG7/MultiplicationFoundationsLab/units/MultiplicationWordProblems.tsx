import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { addScene, arrayScene, groupsScene, ribbonScene, timesAsManyScene } from "../diagrams/mfScenes";
import { drawArray, drawEqual, skipList } from "../mfLogic";
import { A, C, O } from "../mfWords";
import { ExploreWith, checkPic, planVisual, NAMES, YN, hold, num, pickStep, still } from "../mfKit";
import { GROUP_THINGS, ROW_THINGS, LONG_THINGS, addMultStory, multiplicationWordProblemsTest } from "./MultiplicationWordProblemsTest";

// ============================================================================
// Unit 2: Word Problems (3.OA.3). Rebuilt 2026-12-06 from the approved mockup
// with Mr. Lee's answers: second (3A); groups, rows and lengths; "times as
// many" kept as an informal group (8B), and the student still decides the
// operation ("Add or multiply?"); lengths need no ruler: the story says the
// facts and the picture stays simple (9A). Mr. Lee's note on this unit
// (mockup U3): no counting on from 3 when a group joins; combine and say
// 3 + 6 = 9; skip counts by 2, 3, 5 and 10 run fast. Sizes as in Area (4A).
// Round 1 fixes (2026-12-06): the plates Watch is 5 plates of 3 (C1-09: it
// was Check Q2's numbers); no keyword decides "Add or multiply?" (C1-10);
// role steps ask the role ("What are the groups?", C1-03); the reversed order
// is a choice (C1-07); half the lengths, times-as-many and rows draws are
// words only or size first (C1-01); "Each box holds…" (E1-23).
// Mr. Lee 2026-12-08 (rule page B2, grades 3 and up): a step after the student
// picks the equation asks in words ("How many beans are there?"), never
// "4 × 5 = ☐"; the hint after a miss names the computation.
// ============================================================================

// Watch numbers (never Check numbers): 5 plates of 3; 4 apples + 5 more; 3 ribbons of 5 feet;
// "each bag holds 10" (3 bags); Mia 3, Jo 4 times as many.
const exPlates = groupsScene(5, 3, {
  noun: ["plate", "plates"],
  capBags: (
    <>
      Ana has <A>5 plates</A>.
    </>
  ),
  capFill: (
    <>
      She puts <O>3 cookies</O> on each plate. Equal groups.
    </>
  ),
  capTotal: (
    <>
      <A>5</A> × <O>3</O> = <C>15</C>. There are <C>15 cookies</C>.
    </>
  ),
});
const exAdd = addScene(4, 5, {
  capA: <>Ben has 4 apples.</>,
  capB: (
    <>
      Kim gives him <O>5 more</O>.
    </>
  ),
  capTotal: <>Add or multiply? A group joins another group. We add.</>,
});
// Round 2 (C2-06): two groups that are not the same size, nothing "joins" (the new Add stories).
const exTwoBoxes = addScene(4, 7, {
  full: true,
  labB: "7",
  capB: (
    <>
      Leo has <A>4</A> crayons in one box and <O>7</O> in another box.
    </>
  ),
  capTotal: <>4 in one box and 7 in another. Not equal groups. We add.</>,
});
const exRibbon = ribbonScene(3, 5);
const exSize = groupsScene(3, 10, {
  sizeFirst: true,
  capBags: (
    <>
      Each bag holds <O>10 marbles</O>.
    </>
  ),
  capFill: (
    <>
      Max has <A>3 bags</A>.
    </>
  ),
});
const exTimes = timesAsManyScene(3, 4);

const LOOK = {
  groups: { target: "u2-groups", label: "Explore: 5 plates of 3", say: "Look here. Equal groups. Multiply." },
  add: { target: "u2-add", label: "Explore: 5 more", say: "Look here. A group joins. We add." },
  two: { target: "u2-two", label: "Explore: Two boxes", say: "Look here. Not equal groups. We add." },
  ribbon: { target: "u2-ribbon", label: "Explore: Ribbons", say: "Look here. Skip count the lengths." },
  size: { target: "u2-size", label: "Explore: Each bag holds 10", say: "Look here. Find the groups first." },
  times: { target: "u2-times", label: "Explore: Times as many", say: "Look here. Times as many means groups." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: eggs (3 boxes of 6, size first); garden 4 rows of 5; Kim 3 + 6; ribbons 4 feet × 3.
// ============================================================================

function StoriesCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => groupsScene(3, 6, { sizeFirst: true, noun: ["box", "boxes"] }), []);
  const q2 = useMemo(() => arrayScene(4, 5), []);
  const q3 = useMemo(() => addScene(3, 6), []);
  const q4 = useMemo(() => ribbonScene(3, 4), []);
  const eqOpts = (right: string, wrong: string[]) => shuffle([right, ...wrong]).map((t) => ({ id: t, label: t }));
  const q1Opts = useMemo(() => eqOpts("3 × 6", ["3 + 6", "6 − 3"]), []);
  const q2Opts = useMemo(() => eqOpts("4 × 5", ["4 + 5"]), []);
  const q1Groups = useMemo(() => shuffle([{ id: "boxes", label: "the boxes" }, { id: "eggs", label: "the eggs" }]), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Each box holds 6 eggs. Sam has 3 boxes. What are the groups?"
            picture={(m) => checkPic(q1.frames, { ask: q1.at.one, from: q1.at.one, to: q1.at.fill }, { words: true, label: "Boxes of eggs" })(m)}
            showPicture={checkPic(q1.frames, { ask: q1.at.one, from: q1.at.one, to: q1.at.fill })("show")}
            options={q1Groups}
            answer="boxes"
            why={{ eggs: "The eggs go in the boxes. What holds them?" }}
            showText="Watch: one box holds 6. Sam has 3 boxes. The boxes are the groups."
            praise="Yes! 3 boxes. Each box is a group."
            look={LOOK.size}
            then={[
              // Round 3 (C3-01): the skip count comes first; "Which one fits?" replays "3 × 6",
              // and its show-it no longer runs on to the total.
              {
                prompt: "Skip count by 6s: 6, 12, ☐",
                answer: 18,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.fill, from: q1.at.skip, to: q1.at.skip }),
                nudge: "12 and 6 more.",
                why: { 13: "Skip count by 6s, not 1s.", 9: "That is 3 + 6. Skip count by 6s." },
                showText: "Watch: 6, 12, 18.",
                praise: "Yes! 18 eggs.",
                look: LOOK.size,
              },
              {
                prompt: "Which one fits the story?",
                options: q1Opts,
                answer: "3 × 6",
                picture: checkPic(q1.frames, { ask: q1.at.skip, from: q1.at.write, to: q1.at.total }),
                nudge: "3 equal groups of 6.",
                why: { "3 + 6": "The boxes are equal groups. Multiply.", "6 − 3": "Nothing is taken away. 3 groups of 6." },
                showText: "Watch: 3 groups of 6. 3 × 6 = 18.",
                praise: "Yes! 3 × 6 = 18.",
                look: LOOK.size,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Kai plants 4 rows of beans. There are 5 in each row. Which one fits?"
            // Round 3 (C3-01): the show-it (and right-answer replay) stops at "Each row is a group of 5".
            picture={(m) => checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.group, to: q2.at.group })(m)}
            showPicture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.group, to: q2.at.group })("show")}
            options={q2Opts}
            answer="4 × 5"
            why={{ "4 + 5": "Each row is a group. 4 equal rows. Multiply." }}
            showText="Watch: each row is a group. 4 rows of 5. 4 × 5."
            praise="Yes! 4 × 5."
            look={LOOK.groups}
            then={[
              {
                prompt: "How many beans are there?",
                answer: 20,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.group, from: q2.at.skip, to: q2.at.total }),
                nudge: "4 × 5. Skip count by 5s, one row at a time.",
                why: { 9: "That is 4 + 5. Skip count 4 rows of 5.", 25: "That is 5 rows. Count 4 rows." },
                showText: "Watch: 5, 10, 15, 20.",
                praise: "Yes! 4 × 5 = 20. 20 beans.",
                look: LOOK.groups,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Kim has 3 shells. She finds 6 more. Are these equal groups?"
            picture={(m) => checkPic(q3.frames, { ask: q3.at.b, from: q3.at.b, to: q3.at.notEq })(m)}
            showPicture={checkPic(q3.frames, { ask: q3.at.b, from: q3.at.b, to: q3.at.notEq })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Look at the two groups. Are they the same size?" }}
            showText="Watch: a group of 3 and a group of 6. Not the same size."
            praise="Right! A group of 3 and a group of 6. Not the same size."
            look={LOOK.add}
            then={[
              {
                prompt: "Which one fits the story?",
                options: [
                  { id: "add", label: "3 + 6" },
                  { id: "mult", label: "3 × 6" },
                ],
                answer: "add",
                nudge: "The 6 join the 3. One group joins another.",
                why: { mult: "3 × 6 is 3 groups of 6. Here 6 join 3. Add." },
                showText: "Watch: the 6 join the 3. 3 + 6.",
                praise: "Yes! We add.",
                look: LOOK.add,
              },
              {
                prompt: "How many shells does Kim have now?",
                answer: 9,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.notEq, from: q3.at.join, to: q3.at.join }),
                nudge: "3 + 6. Put the two groups together.",
                why: { 18: "That is 3 × 6. Add 3 + 6.", 3: "Add the 6 to the 3." },
                showText: "Watch: the 6 join the 3. 3 + 6 = 9.",
                praise: "Yes! 3 + 6 = 9. 9 shells.",
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Each ribbon is 4 feet long. Ella has 3 ribbons. She lays them end to end. Skip count: 4, 8, ☐"
            answer={12}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.all, from: q4.at.line, to: q4.at.skip }, { label: "3 ribbons, each 4 feet" })}
            nudge="Skip count by 4s, one ribbon at a time."
            why={{ 7: "That is 3 + 4. Skip count by 4s.", 9: "Skip count by 4s, not 1s." }}
            showText="Watch: end to end. 4, 8, 12."
            praise="Yes! 12."
            look={LOOK.ribbon}
            then={[
              {
                prompt: "12 what?",
                options: [
                  { id: "feet", label: "12 feet" },
                  { id: "ribbons", label: "12 ribbons" },
                ],
                answer: "feet",
                nudge: "We counted the length. Each ribbon is 4 feet.",
                why: { ribbons: "There are only 3 ribbons. We counted feet." },
                showText: "Watch: 3 × 4 = 12. That is 12 feet.",
                praise: "Yes! 12 feet long.",
                picture: checkPic(q4.frames, { ask: q4.at.skip, from: q4.at.total, to: q4.at.total }),
                look: LOOK.ribbon,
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
      pairLabel="Multiply or add?"
      examples={[
        { id: "plates", label: "5 plates of 3", spot: LOOK.groups.target, lookFrom: exPlates.at.fill, frames: exPlates.frames },
        { id: "add", label: "5 more", spot: LOOK.add.target, lookFrom: exAdd.at.notEq, frames: exAdd.frames },
        { id: "two", label: "Two boxes", spot: LOOK.two.target, lookFrom: exTwoBoxes.at.notEq, frames: exTwoBoxes.frames },
        { id: "ribbon", label: "Ribbons", spot: LOOK.ribbon.target, lookFrom: exRibbon.at.line, frames: exRibbon.frames },
        { id: "size", label: "Each bag holds 10", spot: LOOK.size.target, lookFrom: exSize.at.one, frames: exSize.frames },
        { id: "times", label: "Times as many", spot: LOOK.times.target, lookFrom: exTimes.at.groups, frames: exTimes.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <StoriesCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const STORY_BUCKETS = ["groupsStory", "arrayStory", "measureStory", "addOrMultiply", "sizeFirst", "timesAsMany"] as const;
type StoryBucket = (typeof STORY_BUCKETS)[number];

const eqPick = (G: number, N: number, unitWord: string) => {
  const right = `${G} × ${N}`;
  // Round 1 (C1-07): the reversed order is a choice.
  const opts = shuffle([right, `${N} × ${G}`, `${G} + ${N}`]);
  return pickStep("Which one fits the story?", opts, opts.indexOf(right), {
    hint: `${G} equal groups of ${N}. The first number is the groups.`,
    showMe: `${G} groups of ${N} ${unitWord}. ${G} × ${N}.`,
    explain: `${G} equal groups of ${N}: ${G} × ${N}.`,
  });
};

function groupsStoryProblem(size: boolean): Problem {
  const [G, N] = drawEqual({ bags: true });
  const T = G * N;
  const t = pick(GROUP_THINGS);
  const who = pick(NAMES);
  const { frames, at } = groupsScene(G, N, { full: !size, sizeFirst: size, noun: [t.box, t.boxes], prep: t.prep });
  const story = size ? (
    <>
      Each {t.box} holds <O>{N}</O> {t.things}. {who} has <A>{G}</A> {t.boxes}.
    </>
  ) : (
    <>
      {who} has <A>{G}</A> {t.boxes}. There are <O>{N}</O> {t.things} {t.prep} each {t.box}.
    </>
  );
  const steps: Step[] = [];
  const plan: PicPlan[] = [];
  if (size) {
    // Round 1 (C1-03): ask the role, not a number copied from the story.
    const roles = shuffle([`the ${t.boxes}`, `the ${t.things}`]);
    steps.push(pickStep("What are the groups?", roles, roles.indexOf(`the ${t.boxes}`), { hint: `The ${t.things} go ${t.prep} the ${t.boxes}. What holds them?`, showMe: `${G} ${t.boxes}. Each ${t.box} is a group.`, explain: `The ${t.boxes} are the groups: ${G} ${t.boxes}, ${N} in each.` }));
    plan.push({ ask: at.one, from: at.one, to: at.fill });
  }
  steps.push(eqPick(G, N, t.things));
  // Round 3 (C3-02): no step's help picture prints the running count; it shows only in the total's Show me.
  plan.push({ ask: at.fill, from: at.one, to: at.fill });
  steps.push(num(`How many ${t.things} in all?`, T, { hint: `Skip count by ${N}s, one ${t.box} at a time.`, showMe: `${skipList(N, G)}.`, explain: `${G} × ${N} = ${T} ${t.things}.`, diagnose: (v) => (v === G + N ? `That adds ${G} + ${N}. Skip count ${G} groups of ${N}.` : null) }));
  plan.push({ ask: at.fill, from: at.skip, to: at.total });
  hold(steps, frames, plan);
  return {
    title: size ? "Each box holds…" : "Equal groups story",
    bucket: size ? "sizeFirst" : "groupsStory",
    story,
    steps,
    visual: planVisual(frames, plan, { words: true, label: `${t.boxes} of ${t.things}` }),
    wrapUp: (
      <>
        <A>{G}</A> × <O>{N}</O> = <C>{T}</C> {t.things}.
      </>
    ),
  };
}

function arrayStoryProblem(): Problem {
  const [R, Cn] = drawArray();
  const T = R * Cn;
  const t = pick(ROW_THINGS);
  const who = pick(NAMES);
  const { frames, at } = arrayScene(R, Cn);
  const steps: Step[] = [eqPick(R, Cn, t.things), num(`How many ${t.things} in all?`, T, { hint: `Each row is a group. Skip count by ${Cn}s.`, showMe: `${skipList(Cn, R)}.`, explain: `${R} × ${Cn} = ${T} ${t.things}.`, diagnose: (v) => (v === R + Cn ? `Skip count ${R} rows of ${Cn}. Do not add.` : null) })];
  const plan: PicPlan[] = [
    // Round 3 (C3-02): the total is asked on "C in each row", before the running count.
    { ask: at.ask, from: at.group, to: at.group },
    { ask: at.group, from: at.skip, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "Rows story",
    bucket: "arrayStory",
    // Round 1 (C1-01): the Test's "in rows of C. There are R rows." layout, in about half the draws.
    story:
      Math.random() < 0.5 ? (
        <>
          {who} {t.verb} {t.things} in rows of <O>{Cn}</O>. There are <A>{R}</A> rows.
        </>
      ) : (
        <>
          {who} {t.verb} <A>{R}</A> rows of {t.things}. There are <O>{Cn}</O> in each row.
        </>
      ),
    steps,
    visual: planVisual(frames, plan, { words: true, label: `Rows of ${t.things}` }),
    wrapUp: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{T}</C> {t.things}.
      </>
    ),
  };
}

function measureStoryProblem(): Problem {
  const [G, L] = drawEqual({ maxTotal: 50 });
  const t = pick(LONG_THINGS);
  const who = pick(NAMES);
  const T = G * L;
  const { frames, at } = ribbonScene(G, L, { thing: [t.one, t.many], unit: t.unit });
  const unitOpts = shuffle([`${T} ${t.unit}`, `${T} ${t.many}`]);
  const steps: Step[] = [
    num(`Skip count by ${L}s, one ${t.one} at a time. ☐`, T, { hint: `${G} ${t.many}, ${L} ${t.unit} each. Skip count by ${L}s.`, showMe: `${skipList(L, G)}.`, explain: `${G} × ${L} = ${T}.`, diagnose: (v) => (v === G + L ? `Skip count ${G} lengths of ${L}. Do not add.` : null) }),
    pickStep(`${T} what?`, unitOpts, unitOpts.indexOf(`${T} ${t.unit}`), { hint: `There are only ${G} ${t.many}. We counted the length.`, showMe: `${T} ${t.unit} long.`, explain: `${T} ${t.unit} long.` }),
  ];
  const plan: PicPlan[] = [
    { ask: at.line, from: at.line, to: at.skip },
    { ask: at.skip, from: at.total, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "Lengths story",
    bucket: "measureStory",
    story: (
      <>
        Each {t.one} is <O>{L} {t.unit}</O> long. {who} has <A>{G}</A> {t.many}. They go end to end.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${t.many} end to end` }),
    wrapUp: (
      <>
        <A>{G}</A> × <O>{L}</O> = <C>{T}</C> {t.unit}.
      </>
    ),
  };
}

/**
 * Add or multiply? (round 1, C1-10; lead's call): no keyword decides it. The
 * stories come from the Test file's `addMultStory` ("more", "each" or neither
 * on both sides); the student decides from equal groups vs. a group joining.
 */
function addOrMultiplyProblem(): Problem {
  let st = addMultStory(Math.random() < 0.5);
  // The picture draws at most 8 bags of 40 dots.
  while (st.mult && (st.x > 8 || st.total > 40)) st = addMultStory(true);
  const t = { box: st.box, boxes: st.boxes, things: st.things, prep: st.prep };
  if (st.mult) {
    const [G, N] = [st.x, st.y];
    const { frames, at } = groupsScene(G, N, { full: true, noun: [t.box, t.boxes], prep: t.prep });
    const steps: Step[] = [
      pickStep("Add or multiply?", ["Add", "Multiply"], 1, { hint: `Are there equal groups? Look at the ${t.boxes}.`, showMe: `${G} equal groups of ${N}. Multiply.`, explain: `Equal groups: multiply. ${G} × ${N}.` }),
      num(st.ask, G * N, { hint: `Skip count by ${N}s.`, showMe: `${skipList(N, G)}.`, explain: `${G} × ${N} = ${G * N}.`, diagnose: (v) => (v === G + N ? `That adds ${G} + ${N}. There are ${G} groups of ${N}.` : null) }),
    ];
    // Round 3: a wrong tap plays "G bags. N in each bag." (C3-05); the total is asked
    // before the running count shows (C3-02).
    const plan: PicPlan[] = [
      { ask: at.fill, from: at.bags, to: at.fill, playOnMiss: true },
      { ask: at.fill, from: at.skip, to: at.total },
    ];
    hold(steps, frames, plan);
    return {
      title: "Add or multiply?",
      bucket: "addOrMultiply",
      story: <>{st.story}</>,
      steps,
      visual: planVisual(frames, plan, { words: true, label: `${t.boxes} of ${t.things}` }),
      wrapUp: (
        <>
          <A>{G}</A> × <O>{N}</O> = <C>{G * N}</C>.
        </>
      ),
    };
  }
  const [a, b] = [st.x, st.y];
  // Only a "more" story has a group that comes later; the others show two groups from the start.
  const { frames, at } = st.kind === "more" ? addScene(a, b, { labB: `${b} more` }) : addScene(a, b, { full: true, labB: String(b), capB: <>Two groups.</> });
  const steps: Step[] = [
    pickStep("Add or multiply?", ["Add", "Multiply"], 0, { hint: "Are there equal groups? Or two groups that are not the same size?", showMe: `A group of ${a} and a group of ${b}. Not equal groups. We add.`, explain: `Two groups that are not the same size. Add: ${a} + ${b}.` }),
    // Rule B2 (Mr. Lee 2026-12-08): the story's own question, not "a + b = ☐"; the hint names a + b.
    num(st.ask, a + b, { hint: `${a} + ${b}. Put the two groups together.`, showMe: `${a} + ${b} = ${a + b}.`, explain: `${a} + ${b} = ${a + b}.`, diagnose: (v) => (v === a * b ? `That is ${a} × ${b}. Add ${a} + ${b}.` : null) }),
  ];
  const plan: PicPlan[] = [
    // Round 3 (C3-05): a wrong tap plays "Not the same size. Not equal groups." (it stops before the sum).
    { ask: at.b, from: at.b, to: at.notEq, playOnMiss: true },
    { ask: at.notEq, from: at.join, to: at.join },
  ];
  hold(steps, frames, plan);
  return {
    title: "Add or multiply?",
    bucket: "addOrMultiply",
    story: <>{st.story}</>,
    steps,
    visual: planVisual(frames, plan, { words: true, label: `Two groups of ${t.things}` }),
    wrapUp: (
      <>
        <A>{a}</A> + <O>{b}</O> = <C>{a + b}</C>.
      </>
    ),
  };
}

function timesAsManyProblem(): Problem {
  let small = 0;
  let k = 0;
  do {
    [k, small] = drawEqual({ bags: true, maxTotal: 40 });
  } while (k > 5);
  const [p1, p2] = shuffle(NAMES).slice(0, 2);
  const thing = pick(["stickers", "cards", "stamps", "beads"]);
  const { frames, at } = timesAsManyScene(small, k, { who: [p1, p2], thing });
  // Round 1 (C1-03, C1-07): what "k times as many" means, with the reversed order as a choice.
  const means = shuffle([`${k} groups of ${small}`, `${small} groups of ${k}`, `${k} + ${small}`]);
  const steps: Step[] = [
    pickStep(`What does ${k} times as many mean here?`, means, means.indexOf(`${k} groups of ${small}`), { hint: `${p1} has ${small}. ${p2} has that many, ${k} times.`, showMe: `${k} times as many: ${k} groups of ${small}.`, explain: `${k} groups of ${small}.` }),
    num(`How many ${thing} does ${p2} have?`, k * small, { hint: `Skip count by ${small}s.`, showMe: `${skipList(small, k)}.`, explain: `${k} × ${small} = ${k * small}.`, diagnose: (v) => (v === k + small ? `That adds ${k} + ${small}. ${p2} has ${k} groups of ${small}.` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.small, from: at.groups, to: at.groups },
    { ask: at.groups, from: at.skip, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: "Times as many",
    bucket: "timesAsMany",
    story: (
      <>
        {p1} has <O>{small}</O> {thing}. {p2} has <A>{k}</A> times as many.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${p1}'s ${thing} and ${p2}'s ${thing}` }),
    wrapUp: (
      <>
        <A>{k}</A> × <O>{small}</O> = <C>{k * small}</C> {thing}.
      </>
    ),
  };
}

export function storiesMake(target?: string): Problem {
  const b = (target as StoryBucket) ?? pick(STORY_BUCKETS);
  if (b === "arrayStory") return arrayStoryProblem();
  if (b === "measureStory") return measureStoryProblem();
  if (b === "addOrMultiply") return addOrMultiplyProblem();
  if (b === "sizeFirst") return groupsStoryProblem(true);
  if (b === "timesAsMany") return timesAsManyProblem();
  return groupsStoryProblem(false);
}

function Preview() {
  return still(exPlates.frames, exPlates.at.total, "5 plates of 3 cookies: 5 × 3 = 15");
}

export const multiplicationWordProblems: Unit = {
  id: "multiplicationWordProblems",
  title: "Word Problems",
  goal: "Find the equal groups in a story. Multiply or add.",
  standard: "3.OA.3",
  keyIdea: (
    <>
      <p>
        Find the <A>groups</A> and how many are <O>in each</O>. Equal groups: multiply.
      </p>
      <p>Groups that are not the same size: we add.</p>
      <p>Lengths end to end: skip count the lengths.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Equal groups story", make: () => groupsStoryProblem(false), buckets: ["groupsStory"] },
    { label: "Rows story", make: () => arrayStoryProblem(), buckets: ["arrayStory"] },
    { label: "Lengths story", make: () => measureStoryProblem(), buckets: ["measureStory"] },
    { label: "Add or multiply?", make: () => addOrMultiplyProblem(), buckets: ["addOrMultiply"] },
    { label: "Each box holds…", make: () => groupsStoryProblem(true), buckets: ["sizeFirst"] },
    { label: "Times as many", make: () => timesAsManyProblem(), buckets: ["timesAsMany"] },
  ],
  requiredBuckets: [...STORY_BUCKETS],
  test: multiplicationWordProblemsTest,
};

