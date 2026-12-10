import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, EquationCheck, PickCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { shareScene, shareTwiceScene, twoStepScene } from "../diagrams/dwScenes";
import { ADD_VERBS, NAMES, TAKE_VERBS, THINGS, drawDivFirst, drawMultFirst, letterFor, plural } from "../dwLogic";
import { A, C, Gn, O, Rd } from "../dwWords";
import { ExploreWith, checkPic, planVisual, YN, hold, num, pickStep, still, twoLine, writeEq, yesNo, type WrittenEq } from "../dwKit";
import { twoStepWordProblemsTest } from "./TwoStepWordProblemsTest";

// ============================================================================
// Unit 5: Two-Step Word Problems (3.OA.8). Rebuilt 2026-12-06 from the
// approved mockup with Mr. Lee's answers: ONE equation for the whole story
// with a letter ("6 × 8 − 19 = s", 8B), step-by-step help kept in Practice;
// Mr. Lee 2026-12-09: "Is it about right?" (rounding, 9A) removed from the
// unit (not the place to bring in estimation); a Yes / No asks
// one thing only ("Do you need another step?"). Colors (11A): groups blue, in
// each orange, total violet, taken red (slash), added green. Unit id kept.
// Mr. Lee 2026-12-08 (rule page B2, grades 3 and up): no step prints the
// computation it asks for, and the student WRITES the equation (types the
// numbers, taps the signs: writeEq) instead of picking it (3.OA.8).
// ============================================================================

const thing = (many: string) => THINGS.find((t) => t.many === many) ?? THINGS[0];
const APPLES = thing("apples");

// Watch numbers (never Check numbers): 6 packs of 8 − 19; 24 ÷ 4 ÷ 2.
const exTwo = twoStepScene({
  G: 6,
  S: 8,
  c: 19,
  op: "−",
  pack: ["pack", "packs"],
  many: "stickers",
  letter: "s",
  story: (
    <>
      Mia has <A>6 packs</A> of <O>8</O> stickers. She gives away <Rd>19</Rd>. How many stickers are left? Call it s.
    </>
  ),
});
const exTwice = shareTwiceScene(24, 4, 2, APPLES);

const LOOK = {
  two: { target: "u5-two", label: "Explore: 6 × 8 − 19 = s", say: "Look here. One equation for the whole story." },
  twice: { target: "u5-twice", label: "Explore: share, then share again", say: "Look here. Share, then share again." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: Leo 5 bags of 7 marbles + 8; 30 apples, 5 baskets,
// 3 friends; 4 tables of 6 kids − 7; Max 6 packs of 9 cards − 21 (Mr. Lee
// 2026-12-09: written as ONE equation in one go, then the letter; no estimate).
// Round 1: letters from the safe set (E1-03), every story names its letter
// first (E1-13), Q2 picks the sign (C1-19).
// Mr. Lee 2026-12-08 (rule page B2, no printed computation; students write the
// equation): no step prints the computation it asks for ("5 × 7 = ☐", "One
// equation: … n = ☐", "Now the real answer: 54 − 21 = ☐"); each asks in words
// and the hint after a miss names the computation. Q2 and Q3 have the student
// write the equation, one sign at a time (a Check asks one thing at a time),
// then answer the story's question.
// ============================================================================

const SIGN_OPTS = (ops: string[]) => ops.map((o) => ({ id: o, label: o }));

function TwoStepCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => twoStepScene({ G: 5, S: 7, c: 8, op: "+", pack: ["bag", "bags"], many: "marbles", letter: "n", noEqStep: true }), []);
  const q2 = useMemo(() => shareTwiceScene(30, 5, 3, APPLES, "n", { build: true }), []);
  const q3 = useMemo(() => twoStepScene({ G: 4, S: 6, c: 7, op: "−", pack: ["table", "tables"], many: "kids", letter: "k", noEqStep: true }), []);
  const q4a = useMemo(() => twoStepScene({ G: 6, S: 9, c: 21, op: "−", pack: ["pack", "packs"], many: "cards", letter: "n" }), []);
  const q4pic = checkPic(q4a.frames, { ask: q4a.at.start, from: q4a.at.start, to: q4a.at.start }, { label: "6 packs of 9 cards" });
  const q1pic = checkPic(q1.frames, { ask: q1.at.start, from: q1.at.skip, to: q1.at.skip });
  const q2pic = checkPic(q2.frames, { ask: q2.at.start, from: q2.at.share, to: q2.at.step1 }, { label: "30 apples and 5 baskets" });
  // Rule B2: the first sign's show-it stops on the 4 tables (no frame names the second sign yet).
  const q3pic = checkPic(q3.frames, { ask: q3.at.start, from: q3.at.start, to: q3.at.start });
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt={twoLine("Leo has 5 bags of 7 marbles. He finds 8 more. How many marbles does he have now? Call it n.", "Step 1: find the marbles in the bags. Which one?")}
            picture={q1pic("ask")}
            showPicture={q1pic("show")}
            options={[
              { id: "times", label: "5 × 7" },
              { id: "plus", label: "5 + 7" },
              { id: "minus", label: "7 − 5" },
            ]}
            answer="times"
            why={{ plus: "That adds the numbers. 5 bags of 7 is equal groups.", minus: "Nothing is taken away. 5 bags of 7 is equal groups." }}
            showText="Watch: 5 bags of 7. Equal groups: 5 × 7."
            praise="Yes! 5 bags of 7 is 5 × 7."
            look={LOOK.two}
            then={[
              {
                // Round 4 (E4-52): "altogether" is new here; one line links it to "in all".
                // Round 5 (E5-62): the meaning first, so the step ends on its question.
                prompt: "Altogether means in all. How many marbles are in the bags altogether?",
                answer: 35,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.skip, from: q1.at.skip, to: q1.at.total }),
                nudge: "5 × 7. Skip count by 7s, 5 times.",
                why: { 12: "That is 5 + 7. Multiply.", 30: "That is 5 × 6. One more 5." },
                showText: "Watch: 7, 14, 21, 28, 35.",
                praise: "Yes! 35 marbles in the bags.",
                look: LOOK.two,
              },
              {
                prompt: "Do you need another step?",
                answer: "yes",
                options: YN,
                picture: checkPic(q1.frames, { ask: q1.at.total, from: q1.at.change, to: q1.at.change }),
                nudge: "Read the story again. What else happens?",
                why: { no: "Leo finds 8 more. Add them." },
                showText: "Watch: he finds 8 more. That is step 2.",
                praise: "Yes! He finds 8 more. Add them.",
                look: LOOK.two,
              },
              {
                prompt: "How many marbles does Leo have now? n = ☐",
                answer: 43,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.change, from: q1.at.change, to: q1.at.end }),
                nudge: "35 + 8. 35 + 5 is 40. Then 3 more.",
                why: { 35: "That is step 1. Add the 8.", 27: "He finds 8. Add, do not take away.", 42: "35 + 8. Count on 8 from 35." },
                showText: "Watch: 35 + 8 = 43.",
                praise: "Yes! 5 × 7 + 8 = 43. n = 43.",
                look: LOOK.two,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={twoLine("Kim shares 30 apples equally into 5 baskets. Then 3 friends share 1 basket equally. How many apples does each friend get? Call it n.", "Write one equation: 30 ☐ 5 ☐ 3 = n. Which sign goes in the first blank?")}
            picture={q2pic("ask")}
            showPicture={q2pic("show")}
            options={SIGN_OPTS(["÷", "×", "−"])}
            answer="÷"
            why={{ "×": "Kim shares the 30 apples. Sharing is dividing.", "−": "Kim shares the 30 apples. She does not take 5 away. Divide." }}
            showText="Watch: 30 shared into 5 baskets. 6 in each."
            praise="Yes! Kim shares 30 into 5 baskets: 30 ÷ 5."
            look={LOOK.twice}
            then={[
              {
                // Round 4 (E4-54 a): only one blank is on screen now.
                prompt: "30 ÷ 5 ☐ 3 = n. Which sign goes in the blank?",
                options: SIGN_OPTS(["÷", "×", "−"]),
                answer: "÷",
                picture: checkPic(q2.frames, { ask: q2.at.step1, from: q2.at.friends, to: q2.at.friends }),
                nudge: "3 friends share 1 basket. What do we do when we share?",
                why: { "×": "The friends share 1 basket. Sharing is dividing.", "−": "The friends share. They do not take 3 away. Divide." },
                showText: "Watch: 3 friends share 1 basket. Divide by 3.",
                praise: "Yes! 30 ÷ 5 ÷ 3 = n.",
                look: LOOK.twice,
              },
              {
                prompt: "How many apples does each friend get? n = ☐",
                answer: 2,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.friends, from: q2.at.friends, to: q2.at.end }),
                nudge: "Step 1: 30 ÷ 5 = 6 in each basket. Step 2: 3 friends share the 6.",
                why: { 10: "That is 30 ÷ 3. Share 1 basket: 6 apples.", 3: "3 is the number of friends. How many does each get?", 6: "That is step 1. Now 3 friends share the 6." },
                showText: "Watch: 3 friends share 6 apples. 2 each.",
                praise: "Yes! n = 2. Each friend gets 2.",
                look: LOOK.twice,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            // Round 3 (E3-36): the story, then the step on its own line.
            prompt={twoLine("4 tables have 6 kids at each. 7 kids go home. How many kids are left? Call it k.", "Write one equation: 4 ☐ 6 ☐ 7 = k. Which sign goes in the first blank?")}
            picture={q3pic("ask")}
            showPicture={q3pic("show")}
            options={SIGN_OPTS(["×", "+", "−"])}
            answer="×"
            why={{ "+": "4 tables of 6 is equal groups. Multiply.", "−": "Nothing goes away yet. 4 tables of 6 is equal groups." }}
            showText="Watch: 4 tables, 6 kids at each. Equal groups: 4 × 6."
            praise="Yes! 4 tables of 6 is 4 × 6."
            look={LOOK.two}
            then={[
              {
                prompt: "4 × 6 ☐ 7 = k. Which sign goes in the blank?",
                options: SIGN_OPTS(["−", "+", "×"]),
                answer: "−",
                picture: checkPic(q3.frames, { ask: q3.at.start, from: q3.at.change, to: q3.at.change }),
                nudge: "7 kids go home. Are there more kids or fewer?",
                why: { "+": "7 kids go home. Fewer kids are left. Take away.", "×": "7 is not a group. 7 kids go home. Take away." },
                showText: "Watch: 7 kids go home. Take them away.",
                praise: "Yes! 4 × 6 − 7 = k.",
                look: LOOK.two,
              },
              {
                prompt: "How many kids are left? k = ☐",
                answer: 17,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.start, from: q3.at.skip, to: q3.at.end }),
                nudge: "Step 1: 4 × 6. Step 2: take away 7.",
                why: { 24: "That is step 1. 7 go home.", 3: "Multiply 4 × 6 first.", 31: "7 go home. Take away." },
                showText: "Watch: 4 × 6 = 24. 24 − 7 = 17.",
                praise: "Yes! k = 17.",
                look: LOOK.two,
              },
            ]}
            onComplete={done}
          />
        ),
        // Mr. Lee 2026-12-09: Q4 writes the WHOLE equation in one go (the unit's goal), on one line;
        // the 1st miss writes "6 ×" in as the hint. Then the letter.
        (done) => (
          <EquationCheck
            n={4}
            prompt={twoLine(
              <>
                Max has <A>6 packs</A> of <O>9</O> cards. He gives away <Rd>21</Rd>. How many cards are left? Call it n.
              </>,
              "Write one equation for the whole story. Use the numbers from the story."
            )}
            picture={q4pic("ask")}
            nums={[6, 9, 21]}
            ops={["×", "−"]}
            letter="n"
            hintFirst
            // Round 4 (E4-49): the reason and the nudge say it once each, in the prompt's own words.
            nudge="6 packs of 9 is 6 × 9. Keep 6 × 9 in the equation. Then he gives 21 away."
            why={eqWhy([6, 9], 54, ["×", "−"], {
              worked: "54 is not in the story. Use the numbers from the story: 6 × 9.",
              swap: "Write the number of packs first: 6 × 9.",
              first: "6 packs of 9 is equal groups. Multiply.",
              second: "He gives 21 away. Take them away.",
            })}
            showText="Watch: 6 packs of 9 is 6 × 9. He gives away 21: − 21. 6 × 9 − 21 = n."
            praise="Yes! 6 × 9 − 21 = n."
            look={LOOK.two}
            then={[
              {
                prompt: "How many cards are left? n = ☐",
                answer: 33,
                tone: "c",
                picture: checkPic(q4a.frames, { ask: q4a.at.eq, from: q4a.at.skip, to: q4a.at.end }),
                nudge: "Step 1: 6 × 9 = 54. Step 2: 54 − 21.",
                why: { 54: "That is step 1, before he gives any away. Take away 21.", 75: "He gives away. Take away.", 34: "That takes away 20. Take 1 more.", 43: "Take away 2 tens, not 1." },
                showText: "Watch: 6 × 9 = 54. 54 − 21 = 33.",
                praise: "Yes! n = 33. 33 cards are left.",
                look: LOOK.two,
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
      pairLabel="One equation for the whole story"
      examples={[
        { id: "two", label: "6 × 8 − 19 = s", spot: LOOK.two.target, lookFrom: exTwo.at.eq, frames: exTwo.frames },
        { id: "twice", label: "24 ÷ 4 ÷ 2 = n", spot: LOOK.twice.target, lookFrom: exTwice.at.eq, frames: exTwice.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <TwoStepCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const TWO_STEP_BUCKETS = ["multFirst", "divFirst", "anotherStep"] as const;
type TwoBucket = (typeof TWO_STEP_BUCKETS)[number];

const TITLES: Record<TwoBucket, string> = {
  multFirst: "Groups, then more or less",
  divFirst: "Share, then one more step",
  anotherStep: "Do you need another step?",
};

const wordsFirst = () => Math.random() < 0.5;
const verbOf = (op: "−" | "+") => (op === "−" ? pick(TAKE_VERBS) : pick(ADD_VERBS));
/** "gives away 9 shells" / "loses 9" / "gets 9 more" / "buys 9 more shells" / "finds 9 more" (round 1, C1-22). */
const changeWords = (op: "−" | "+", verb: string, c: number, what = "") => `${verb} ${c}${op === "+" ? " more" : ""}${what ? ` ${what}` : ""}`;

/**
 * Named reasons for a wrong written equation (rule B2), most useful first: step 1
 * worked out and its answer written (Mr. Lee 2026-12-09), the first two numbers switched, then the first sign, then the second sign.
 * Anything else gets the engine's "check each one" (each part turns red or green).
 */
const eqWhy =
  (nums: [number, number], worked: number, ops: [string, string], why: { worked: string; swap: string; first: string; second: string }) =>
  (w: WrittenEq): string | null => {
    // Mr. Lee 2026-12-09: the hardest part is NOT working out step 1 in your head and writing its answer.
    // Round 4 (C4-15): only when the worked-out number is in the first number box.
    if (w.nums[0] === worked && !nums.includes(worked)) return why.worked;
    if (w.nums[0] === nums[1] && w.nums[1] === nums[0]) return why.swap;
    if (w.ops[0] && w.ops[0] !== ops[0]) return why.first;
    if (w.ops[1] && w.ops[1] !== ops[1]) return why.second;
    return null;
  };

/**
 * Equal groups, then take away or add: the student writes one equation for
 * the story, then step 1, then the letter. Mr. Lee 2026-12-08 (rule page B2):
 * the equation is written (numbers typed, signs tapped), not picked, and no
 * step prints the computation it asks for; the hint after a miss names it.
 */
function multFirstProblem(): Problem {
  const op = pick(["−", "+"] as const);
  const { G, S, T, c, L } = drawMultFirst(op);
  const th = pick(THINGS);
  const who = pick(NAMES);
  const x = letterFor(th);
  const he = who.he;
  const verb = verbOf(op);
  const ask = op === "−" ? `How many ${th.many} are left?` : `How many ${th.many} does ${he.toLowerCase()} have now?`;
  const { frames, at } = twoStepScene({ G, S, c, op, pack: [th.box, th.boxes], many: th.many, letter: x });
  const eq = `${G} × ${S} ${op} ${c} = ${x}`;
  const change = op === "−" ? "take away" : "add";
  const steps: Step[] = [
    // Mr. Lee 2026-12-09: strong help. The prompt says to use the story's numbers; the hint writes
    // "G ×" in (hintFirst) and says not to write the worked-out G × S.
    writeEq("Write one equation for the whole story. Use the numbers from the story.", [G, S, c], ["×", op], x, {
      hintFirst: true,
      // Round 4 (E4-49): no "not T" (step 1's answer before step 1 is asked).
      hint: `${G} ${th.boxes} of ${S} is ${G} × ${S}. Keep ${G} × ${S} in the equation. Then ${change} ${c}.`,
      showMe: `Equal groups: ${G} × ${S}. Then ${op} ${c}. ${eq}.`,
      explain: `${eq}.`,
      diagnose: eqWhy([G, S], T, ["×", op], {
        worked: `${T} is not in the story. Use the numbers from the story: ${G} × ${S}.`,
        swap: `Write the number of ${th.boxes} first: ${G} × ${S}.`,
        first: `${G} ${th.boxes} of ${S} is equal groups. Multiply first.`,
        second: op === "−" ? `${he} ${verb} ${c}. Take them away.` : `${he} ${verb} ${c} more. Add them.`,
      }),
    }),
    num(`Step 1: How many ${th.many} are ${th.prep} the ${th.boxes} altogether?`, T, {
      tone: "c",
      hint: `${G} × ${S}. Skip count by ${S}s, ${G} times.`,
      showMe: `${G} × ${S} = ${T}.`,
      explain: `${G} × ${S} = ${T}. ${T} ${th.many} ${th.prep} the ${th.boxes}.`,
      diagnose: (v) => (v === G + S ? "That adds. Multiply." : null),
    }),
    num(`Step 2: ${ask} ${x} = ☐`, L, {
      tone: "c",
      hint: `${T} ${op} ${c}.`,
      showMe: `${T} ${op} ${c} = ${L}.`,
      explain: `${x} = ${L}.`,
      diagnose: (v) => (v === T ? `That is step 1. Now ${op === "−" ? "take away" : "add"} ${c}.` : v === (op === "−" ? T + c : T - c) ? (op === "−" ? `${he} ${verb} some. Take away.` : `${he} ${verb} more. Add.`) : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.eq, to: at.eq },
    { ask: at.eq, from: at.skip, to: at.total },
    { ask: at.total, from: at.change, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: TITLES.multFirst,
    bucket: "multFirst",
    story: (
      <>
        {who.name} has <A>{G} {th.boxes}</A> of <O>{S}</O> {th.many}.{" "}
        {op === "−" ? (
          <>
            {he} {verb} <Rd>{c}</Rd>.
          </>
        ) : (
          <>
            {he} {verb} <Gn>{c}</Gn> more.
          </>
        )}{" "}
        {ask} Call it {x}.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${G} ${th.boxes} of ${S} ${th.many}` }),
    wrapUp: (
      <>
        {eq}. <C>{T}</C> {op} {c} = <C>{L}</C>. {op === "−" ? `${plural(L, th.one, th.many)} ${L === 1 ? "is" : "are"} left.` : `${he} has ${plural(L, th.one, th.many)} now.`}
      </>
    ),
  };
}

/**
 * Share first, then one box changes or friends share one box. Round 1 (C1-19):
 * the whole equation comes first, then step 1, then the letter. Active
 * stories (E1-04). Mr. Lee 2026-12-08 (rule page B2): the student writes the
 * equation (numbers typed, signs tapped) instead of picking it, and step 1 and
 * step 2 ask in words; the hint after a miss names the computation.
 */
function divFirstProblem(): Problem {
  const op = pick(["−", "+", "÷"] as const);
  const { N, G, S, c, L } = drawDivFirst(op);
  const th = pick(THINGS);
  const who = pick(NAMES);
  const she = who.he.toLowerCase();
  const x = letterFor(th);
  const into = th.prep === "on" ? "onto" : "into";
  const out = th.prep === "on" ? "off" : "out of";
  const question = op === "÷" ? "How many does each friend get?" : `How many are ${th.prep} that ${th.box} now?`;
  // Mr. Lee 2026-12-09: the second number is colored too (taken red, added green, the friends blue as groups).
  const thenNode =
    op === "÷" ? (
      <>
        Then <A>{c} friends</A> share 1 {th.box} equally. {question}
      </>
    ) : op === "−" ? (
      <>
        Then {she} takes <Rd>{c}</Rd> {out} 1 {th.box}. {question}
      </>
    ) : (
      <>
        Then {she} puts <Gn>{c}</Gn> more {th.prep} 1 {th.box}. {question}
      </>
    );
  const eq = `${N} ÷ ${G} ${op} ${c} = ${x}`;
  // Round 4 (E4-53 a): the story's own preposition ("on 1 plate" / "off 1 plate").
  const second = op === "÷" ? `${c} friends share 1 ${th.box}: ÷ ${c}` : op === "−" ? `${she} takes ${c} ${th.prep === "on" ? "off" : "out"}: − ${c}` : `${she} puts ${c} more ${th.prep}: + ${c}`;
  const tw = op === "÷" ? shareTwiceScene(N, G, c, th, x) : null;
  // Round 4 (C4-16): the "Write one equation" Show me ends on the equation in the work line.
  const sh =
    op === "÷"
      ? null
      : shareScene(N, G, {
          thing: th,
          eqTwo: {
            cap: (
              <>
                One equation for the whole story: <C>{N}</C> ÷ <A>{G}</A> {op} {op === "−" ? <Rd>{c}</Rd> : <Gn>{c}</Gn>} = {x}.
              </>
            ),
            work: (
              <>
                <C>{N}</C> ÷ <A>{G}</A> {op} {op === "−" ? <Rd>{c}</Rd> : <Gn>{c}</Gn>} = {x}
              </>
            ),
          },
        });
  const frames = tw ? tw.frames : sh!.frames;
  const steps: Step[] = [
    writeEq("Write one equation for the whole story. Use the numbers from the story.", [N, G, c], ["÷", op], x, {
      hintFirst: true,
      // Round 4 (E4-49): no "not S" (step 1's answer before step 1 is asked).
      hint: `${who.name} shares ${N} ${into} ${G} ${th.boxes}: ${N} ÷ ${G}. Keep ${N} ÷ ${G} in the equation. Then what happens?`,
      showMe: `Share: ${N} ÷ ${G}. Then ${second}. ${eq}.`,
      explain: `${eq}.`,
      diagnose: eqWhy([N, G], S, ["÷", op], {
        worked: `${S} is not in the story. Use the numbers from the story: ${N} ÷ ${G}.`,
        swap: `Start with all ${N} ${th.many}. Share them ${into} ${G} ${th.boxes}: ${N} ÷ ${G}.`,
        first: `${who.name} shares ${N} ${th.many} equally. Sharing is dividing.`,
        second: op === "÷" ? `${c} friends share 1 ${th.box}. Divide.` : op === "−" ? `${who.name} takes ${c} ${th.prep === "on" ? "off" : "out"}. Take away.` : `${who.name} puts ${c} more ${th.prep}. Add.`,
      }),
    }),
    num(`Step 1: How many ${th.many} are ${th.prep} each ${th.box}?`, S, {
      tone: "b",
      hint: `${N} ÷ ${G}. Share ${N} ${into} ${G} ${th.boxes}. Think: what times ${G} is ${N}?`,
      showMe: `${S} × ${G} = ${N}. ${S} ${th.prep} each ${th.box}.`,
      explain: `${N} ÷ ${G} = ${S}.`,
      diagnose: (v) => (v === G ? `${G} is the number of ${th.boxes}. How many ${th.prep} each?` : v === N - G ? "Divide. Do not take away." : null),
    }),
    num(`Step 2: ${question} ${x} = ☐`, L, {
      tone: "b",
      // Round 4 (E4-53 b): "5 friends share the 10", not "share … by".
      hint: op === "÷" ? `${c} friends share the ${S}.` : `${S} ${op} ${c}.`,
      showMe: `${S} ${op} ${c} = ${L}.`,
      explain: `${x} = ${L}.`,
      diagnose: (v) => (v === S ? `That is step 1. Now ${op === "÷" ? `${c} friends share it` : op === "−" ? `take away ${c}` : `add ${c}`}.` : op === "÷" && v === N / c ? `That shares all ${N}. Share 1 ${th.box}: ${S}.` : null),
    }),
  ];
  const plan: PicPlan[] = tw
    ? [
        { ask: tw.at.start, from: tw.at.eq, to: tw.at.eq },
        { ask: tw.at.eq, from: tw.at.share, to: tw.at.step1 },
        { ask: tw.at.step1, from: tw.at.friends, to: tw.at.end },
      ]
    : [
        { ask: sh!.at.start, from: sh!.at.eqTwo, to: sh!.at.eqTwo },
        { ask: sh!.at.start, from: sh!.at.round1, to: sh!.at.count },
        { ask: sh!.at.count, from: sh!.at.count, to: sh!.at.count },
      ];
  hold(steps, frames, plan);
  return {
    title: TITLES.divFirst,
    bucket: "divFirst",
    story: (
      <>
        {who.name} shares{" "}
        <C>
          {N} {th.many}
        </C>{" "}
        equally {into} <A>{G} {th.boxes}</A>. {thenNode} Call it {x}.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${N} ${th.many} and ${G} ${th.boxes}` }),
    wrapUp: (
      <>
        {eq}. <O>{S}</O> {op} {c} = <O>{L}</O>.
      </>
    ),
  };
}

/**
 * Step 1, then "Do you need another step?" (one question only), then finish
 * the problem. Round 1 (C1-22): the two-step stories vary the verb (gives
 * away, loses, gets, buys, finds); the one-step stories use the same verbs
 * about something else, so no verb means "another step".
 */
function anotherStepProblem(): Problem {
  const two = Math.random() < 0.5;
  const op = pick(["−", "+"] as const);
  const { G, S, T, c, L } = drawMultFirst(op);
  const th = pick(THINGS);
  const who = pick(NAMES);
  const x = letterFor(th);
  const he = who.he;
  const verb = verbOf(op);
  const { frames, at } = twoStepScene({ G, S, c, op, pack: [th.box, th.boxes], many: th.many, letter: x, noEqStep: true, eqAfter: two });
  // One step: the other number is about something else (it does not change the answer).
  const other = th.many === "pencils" ? "stickers" : "pencils";
  const extraText = two ? `${he} ${changeWords(op, verb, c, th.many)}.` : `${he} ${verb} ${c} ${other}.`;
  const ask = two && op === "−" ? `How many ${th.many} are left?` : `How many ${th.many} does ${he.toLowerCase()} have${two ? " now" : ""}?`;
  const steps: Step[] = [
    num(`Step 1: How many ${th.many} are ${th.prep} the ${th.boxes} altogether?`, T, {
      tone: "c",
      hint: `${G} ${th.boxes} of ${S}: ${G} × ${S}. Skip count by ${S}s.`,
      showMe: `${G} × ${S} = ${T}.`,
      explain: `${G} × ${S} = ${T}. ${T} ${th.many} ${th.prep} the ${th.boxes}.`,
      diagnose: (v) => (v === G + S ? "That adds. Multiply." : null),
    }),
    yesNo("Do you need another step?", two, {
      hint: `Read the story again: "${extraText}" Does that change how many ${th.many} ${he.toLowerCase()} has?`,
      showMe: two ? `${extraText} ${op === "−" ? "Take them away" : "Add them"}: step 2.` : `The ${other} are not ${th.many}. ${T} is the answer.`,
      explain: two ? `Yes! ${extraText} ${op === "−" ? "Take them away." : "Add them."}` : `Right! The ${other} do not change the ${th.many}.`,
    }),
    // Mr. Lee 2026-12-09: a two-step story is also WRITTEN as one equation before it is solved.
    ...(two
      ? [
          writeEq("Write one equation for the whole story. Use the numbers from the story.", [G, S, c], ["×", op], x, {
            hintFirst: true,
            // Round 4 (E4-49): the hint and the reason each say it once, in the prompt's words.
            hint: `${G} ${th.boxes} of ${S} is ${G} × ${S}. Keep ${G} × ${S} in the equation. Then ${op === "−" ? "take away" : "add"} ${c}.`,
            showMe: `${G} × ${S}, then ${op} ${c}. ${G} × ${S} ${op} ${c} = ${x}.`,
            explain: `${G} × ${S} ${op} ${c} = ${x}.`,
            diagnose: eqWhy([G, S], T, ["×", op], {
              worked: `${T} is not in the story. Use the numbers from the story: ${G} × ${S}.`,
              swap: `Write the number of ${th.boxes} first: ${G} × ${S}.`,
              first: `${G} ${th.boxes} of ${S} is equal groups. Multiply first.`,
              second: op === "−" ? `${he} ${verb} ${c}. Take them away.` : `${he} ${verb} ${c} more. Add them.`,
            }),
          }),
        ]
      : []),
    // Rule B2 (Mr. Lee 2026-12-08): step 2 asks in words; the hint names the computation.
    two
      ? num(`${ask} ${x} = ☐`, L, {
          tone: "c",
          hint: `${T} ${op} ${c}.`,
          showMe: `${T} ${op} ${c} = ${L}.`,
          explain: `${x} = ${L}.`,
          diagnose: (v) => (v === T ? `That is step 1. ${op === "−" ? "Take away" : "Add"} ${c}.` : v === (op === "−" ? T + c : T - c) ? (op === "−" ? "Take away. Do not add." : "Add. Do not take away.") : null),
        })
      : pickStep("Which equation tells the whole story?", `${G} × ${S} = ${x}`, [`${G} × ${S} − ${c} = ${x}`, `${G} × ${S} + ${c} = ${x}`], {
          hint: `Only the ${th.many} count. The ${other} do not.`,
          showMe: `${G} ${th.boxes} of ${S}: ${G} × ${S} = ${x}.`,
          explain: `${G} × ${S} = ${x}. ${x} = ${T}.`,
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.skip, to: at.total },
    two ? { ask: at.total, from: at.change, to: at.change, playOnMiss: true } : { ask: at.total, from: at.skip, to: at.total, playOnMiss: true },
    // Round 4 (C4-16): the equation step's Show me ends on the written equation.
    ...(two ? [{ ask: at.change, from: at.eqAfter, to: at.eqAfter }] : []),
    two ? { ask: at.eqAfter, from: at.eqAfter, to: at.end } : { ask: at.total, from: at.total, to: at.total },
  ];
  hold(steps, frames, plan);
  return {
    title: TITLES.anotherStep,
    bucket: "anotherStep",
    story: (
      <>
        {/* Mr. Lee 2026-12-09: the extra number is colored by its verb in BOTH kinds, so the color never tells "another step". */}
        {who.name} has <A>{G} {th.boxes}</A> of <O>{S}</O> {th.many}. {he} {verb} {op === "−" ? <Rd>{c}</Rd> : <Gn>{c}</Gn>}
        {two ? (op === "+" ? " more" : "") + ` ${th.many}` : ` ${other}`}. {ask} Call it {x}.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `${G} ${th.boxes} of ${S} ${th.many}` }),
    wrapUp: two ? (
      <>
        {G} × {S} {op} {c} = {x}. {x} = <C>{L}</C>.
      </>
    ) : (
      <>
        One step: {G} × {S} = <C>{T}</C>.
      </>
    ),
  };
}

export function twoStepMake(target?: string): Problem {
  const b = (target as TwoBucket) ?? pick(TWO_STEP_BUCKETS);
  if (b === "divFirst") return divFirstProblem();
  if (b === "anotherStep") return anotherStepProblem();
  return multFirstProblem();
}

function Preview() {
  return still(exTwo.frames, exTwo.at.end, "6 × 8 − 19 = s: 6 packs of 8, take away 19");
}

export const twoStepWordProblems: Unit = {
  id: "twoStepWordProblems",
  title: "Two-Step Word Problems",
  goal: "Write one equation for the whole story. Solve it step by step.",
  standard: "3.OA.8",
  keyIdea: (
    <>
      <p>Some stories need two steps. Write one equation for the whole story. Use a letter for the number you need to find.</p>
      <p>
        <A>3 boxes</A> of <O>4</O> cookies. Sam eats <Rd>2</Rd>. How many are left? Call it k. <A>3</A> × <O>4</O> − <Rd>2</Rd> = k.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: TITLES.multFirst, make: () => multFirstProblem(), buckets: ["multFirst"] },
    { label: TITLES.divFirst, make: () => divFirstProblem(), buckets: ["divFirst"] },
    { label: TITLES.anotherStep, make: () => anotherStepProblem(), buckets: ["anotherStep"] },
  ],
  requiredBuckets: [...TWO_STEP_BUCKETS],
  test: twoStepWordProblemsTest,
};
