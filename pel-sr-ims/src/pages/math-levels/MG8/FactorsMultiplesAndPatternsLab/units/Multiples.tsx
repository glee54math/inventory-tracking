import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { YN, checkPic, hold, num, planVisual, yesNo } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { chartFrames, groupsFrames, hopsFrames, oddEvenMultFrames } from "../diagrams/fmScenes";
import { anyOfStep, rPair } from "../fmKit";
import { CHECKER, coin, drawClaim, drawMultiple, drawPast, oddEven, pick, randInt } from "../lib/fmLogic";
import { multiplesTest } from "./MultiplesTest";

// ============================================================================
// Unit 1: Multiples (4.OA.4). Rebuilt 2026-12-13 from Mr. Lee's mockup answers
// (1/16A order, 2B left over and R, 3A groups sentence past the times table).
// Watch numbers: multiples of 4 (28), 34 and 4, 84 and 7, multiples of 5.
// Check numbers: 9s to 90, 45 and 6, 91 and 7, multiples of 3.
// ============================================================================

export const UNIT_ID = "multiples";

export const LOOK = {
  chart: { target: "u1-chart", label: "Explore: multiples of 4", say: "Look here. Skip count. Each number we land on is a multiple." },
  named: { target: "u1-named", label: "Explore: multiples of 4", say: "Look here. A times fact names a multiple." },
  hops: { target: "u1-hops", label: "Explore: Is 34 a multiple of 4?", say: "Look here. Hop by the number. Do we land on it?" },
  between: { target: "u1-between", label: "Explore: Is 34 a multiple of 4?", say: "Look here. Find the two multiples it is between." },
  left: { target: "u1-left", label: "Explore: Is 34 a multiple of 4?", say: "Look here. Something left over means not a multiple." },
  groups: { target: "u1-groups", label: "Explore: 84 and 7", say: "Look here. Start with 10 groups. Then add more groups." },
  // Round 1, C1-17: name what to look at, not the answer.
  oddEven: { target: "u1-oddeven", label: "Explore: odd and even multiples", say: "Look here. Is each multiple odd?" },
  // Round 1, C1-05: the even case (multiples of 4) in the same tab.
  evenMult: { target: "u1-evenmult", label: "Explore: the multiples of 4", say: "Look here. Is each multiple of 4 odd or even?" },
};

const exChart = chartFrames(4, 7, 40);
const exHops = hopsFrames(34, 4, { teach: true, extra: 2 });
const exGroups = groupsFrames(84, 7);
const exOdd5 = oddEvenMultFrames(5);
const exOdd4 = oddEvenMultFrames(4);
const exOdd = { frames: [...exOdd5.frames, ...exOdd4.frames], turns: exOdd5.at.turns, even: exOdd5.frames.length + exOdd4.at.start };

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Multiples of 4, then 34 and 4"
      examples={[
        { id: "chart", label: "Multiples of 4", spot: LOOK.chart.target, lookFrom: exChart.at.lit[0], frames: exChart.frames, moreSpots: [{ spot: LOOK.named.target, lookFrom: exChart.at.named }] },
        {
          id: "hops",
          label: "Is 34 a multiple of 4?",
          spot: LOOK.hops.target,
          lookFrom: exHops.at.hops[0],
          frames: exHops.frames,
          moreSpots: [
            { spot: LOOK.between.target, lookFrom: exHops.at.between },
            { spot: LOOK.left.target, lookFrom: exHops.at.between + 1 },
          ],
        },
        { id: "groups", label: "Past the times table: 84 and 7", spot: LOOK.groups.target, lookFrom: exGroups.at.ten, frames: exGroups.frames },
        { id: "oddeven", label: "Odd and even multiples", spot: LOOK.oddEven.target, lookFrom: exOdd.turns, frames: exOdd.frames, moreSpots: [{ spot: LOOK.evenMult.target, lookFrom: exOdd.even }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const ch = chartFrames(9, 10, 100);
  const hp = hopsFrames(45, 6, { extra: 2 });
  const gr = groupsFrames(91, 7);
  const oe = oddEvenMultFrames(3);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="Skip count by 9: 63, 72, 81, ☐"
            answer={90}
            tone="c"
            picture={checkPic(ch.frames, { ask: ch.at.lit[8], from: ch.at.lit[9], to: ch.at.lit[9], ring: idStarts("chart") }, { label: "A number chart with the 9s lit" })}
            nudge="Add 9 more to 81."
            why={{ 89: "Add 9 to 81. Count on carefully.", 91: "Add 9 to 81. Count on carefully.", 82: "Skip count by 9, not by 1." }}
            showText="Watch: 81 + 9 = 90."
            praise="Yes! 90 comes next."
            look={LOOK.chart}
            then={[
              {
                prompt: "9 × ☐ = 90",
                answer: 10,
                tone: "c",
                picture: checkPic(ch.frames, { ask: ch.at.lit[9], from: ch.at.named, to: ch.at.named }),
                nudge: "Count the 9s you landed on: 9, 18, 27, and so on, up to 90.",
                why: { 9: "Count the 9s you landed on. 9 is the 1st one. Which one is 90?", 81: "Find how many 9s make 90." },
                showText: "Watch: 9 × 10 = 90. 90 is a multiple of 9.",
                praise: "Yes! 9 × 10 = 90.",
                look: LOOK.named,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is 45 a multiple of 6?"
            picture={<Still frames={hp.frames} k={hp.at.start} label="A number line with hops of 6" />}
            showPicture={checkPic(hp.frames, { ask: hp.at.start, from: hp.at.blind, to: hp.at.decide })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Hop by 6. Do you land on 45?" }}
            showText="Watch: we hop by 6 from 0. We hop over 45."
            praise="Right! 45 is not a multiple of 6."
            look={LOOK.hops}
            then={[
              {
                prompt: "6 × 7 = ☐",
                answer: 42,
                tone: "c",
                picture: checkPic(hp.frames, { ask: hp.at.decide, from: hp.at.hops[0], to: hp.at.hops[6] }),
                nudge: "Skip count by 6 seven times.",
                why: { 13: "Multiply. Do not add.", 36: "That is 6 × 6. One more 6." },
                showText: "Watch: 6 × 7 = 42.",
                praise: "Yes! 42.",
                look: LOOK.between,
              },
              {
                prompt: "6 × 8 = ☐",
                answer: 48,
                tone: "c",
                picture: checkPic(hp.frames, { ask: hp.at.hops[6], from: hp.at.hops[7], to: hp.at.between }),
                nudge: "Add one more 6 to 42.",
                why: { 14: "Multiply. Do not add.", 46: "Add 6 to 42." },
                showText: "Watch: 42 + 6 = 48. 45 is between 42 and 48.",
                praise: "Yes! 45 is between 42 and 48.",
                look: LOOK.between,
              },
              {
                // Round 4, item 1: both the groups and the remainder are blanks.
                prompt: "45 ÷ 6 = ☐ R ☐",
                answer: "7 R 3",
                pair: " R ",
                tone: "c",
                picture: checkPic(hp.frames, { ask: hp.at.between, from: hp.at.verdict, to: hp.at.verdict }),
                nudge: "42 is 7 groups of 6. How many more to get to 45?",
                why: { "7 R 42": "42 is 6 × 7. How many are left over?", "7 R 6": "The remainder must be less than 6.", "6 R 9": "The remainder must be less than 6. One more group of 6 still fits.", "8 R 0": "6 × 8 = 48. That is more than 45.", "8 R 3": "6 × 8 = 48. That is more than 45. Use 6 × 7 = 42.", "7 R 2": "Count on from 42 to 45." },
                showText: "Watch: 45 − 42 = 3. 45 ÷ 6 = 7 R 3.",
                praise: "Yes! 3 left over, so not a multiple.",
                look: LOOK.left,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Is 91 a multiple of 7?"
            picture={<Still frames={gr.frames} k={gr.at.start} label="Groups of 7" />}
            showPicture={checkPic(gr.frames, { ask: gr.at.start, from: gr.at.ten, to: gr.at.decide })("show")}
            options={YN}
            answer="yes"
            why={{ no: "91 is past the times table. Start with 10 groups of 7. Is anything left over?" }}
            showText="Watch: 10 groups of 7 is 70. The rest is groups of 7 too. Nothing is left over."
            praise="Yes! 91 is a multiple of 7."
            look={LOOK.groups}
            then={[
              {
                prompt: "91 = 10 groups of 7 + ☐ groups of 7",
                answer: 3,
                tone: "c",
                picture: checkPic(gr.frames, { ask: gr.at.decide, from: gr.at.more, to: gr.at.more, ring: idStarts("bar") }),
                nudge: "10 groups of 7 is 70. 91 − 70 = 21. How many 7s make 21?",
                why: { 21: "21 is the part past 70. How many groups of 7 is 21?", 2: "7 × 2 = 14. Try one more group." },
                showText: "Watch: 91 − 70 = 21. 21 = 3 groups of 7.",
                praise: "Yes! 3 more groups.",
                look: LOOK.groups,
              },
              {
                prompt: "91 = 10 groups of 7 + 3 groups of 7 = ☐ groups of 7",
                answer: 13,
                tone: "c",
                picture: checkPic(gr.frames, { ask: gr.at.more, from: gr.at.sentence, to: gr.at.verdict }),
                nudge: "Add the groups: 10 + 3.",
                why: { 3: "Add the 10 groups too.", 30: "Add the groups. Do not multiply." },
                showText: "Watch: 10 + 3 = 13 groups. 13 × 7 = 91.",
                praise: "Yes! 13 groups of 7 is 91.",
                look: LOOK.groups,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={`${CHECKER.u1} says every multiple of 3 is odd. Is ${CHECKER.u1} right?`}
            picture={<Still frames={oe.frames} k={oe.at.start} label="The multiples of 3" />}
            showPicture={checkPic(oe.frames, { ask: oe.at.start, from: oe.at.turns, to: oe.at.turns })("show")}
            options={YN}
            answer="no"
            why={{ yes: "List the multiples of 3: 3, 6, 9. Is each one odd?" }}
            showText="Watch: odd, even, odd, even. Some multiples of 3 are even."
            praise="Right! Some multiples of 3 are even."
            look={LOOK.oddEven}
            then={[
              {
                // Round 1, C1-03: a multiple past the row on screen (3 to 18), so it is not a copy.
                prompt: "3 × 8 = ☐",
                answer: 24,
                tone: "c",
                picture: checkPic(oe.frames, { ask: oe.at.turns, from: oe.at.turns, to: oe.at.turns }),
                nudge: "Skip count past 18: 21. What comes next?",
                why: { 11: "Multiply. Do not add.", 21: "That is 3 × 7. One more 3." },
                showText: "Watch: 18, 21, 24. 3 × 8 = 24.",
                praise: "Yes! 24 is a multiple of 3.",
                look: LOOK.oddEven,
              },
              {
                prompt: "Is 24 odd or even?",
                answer: "even",
                options: [
                  { id: "odd", label: "odd" },
                  { id: "even", label: "even" },
                ],
                nudge: "Look at the ones. Can 4 be made of pairs?",
                why: { odd: "24 = 12 pairs. Nothing is left over." },
                showText: "Watch: 24 is 12 pairs. 24 is even.",
                praise: `Yes! 24 is even, so ${CHECKER.u1} is not right.`,
                look: LOOK.oddEven,
              },
            ]}
            onComplete={done}
          />
        ),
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
// PRACTICE (about half the draws start with no picture, as on the Test)
// ============================================================================

export const U1_BUCKETS = ["next", "isMult", "past", "near", "claim"];

/** Skip count: a, b, c, ☐; then k × ☐ = that. */
function nextProblem(): Problem {
  const k = randInt(3, 9);
  const i = randInt(4, 10);
  const shown = [i - 3, i - 2, i - 1].map((j) => j * k);
  const next = i * k;
  const { frames, at } = chartFrames(k, i, 10 * k);
  const steps: Step[] = [
    num(`Skip count by ${k}: ${shown.join(", ")}, ☐`, next, { hint: `Add ${k} to ${shown[2]}.`, explain: `${shown[2]} + ${k} = ${next}.`, diagnose: (v) => (v === shown[2] + 1 ? `Skip count by ${k}, not by 1.` : null) }),
    num(`${k} × ☐ = ${next}`, i, { hint: `How many ${k}s make ${next}? Count the multiples you landed on.`, explain: `${k} × ${i} = ${next}. ${next} is a multiple of ${k}.`, diagnose: (v) => (v === i - 1 ? "Count one more." : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.lit[i - 2], from: at.lit[i - 1], to: at.lit[i - 1], ring: idStarts("chart") },
    { ask: at.lit[i - 1], from: at.lit[0], to: at.lit[i - 1] },
  ];
  hold(steps, frames, plan);
  return { title: "Next multiple", bucket: "next", story: `Multiples of ${k}.`, steps, visual: planVisual(frames, plan, { words: coin(), label: `A number chart with the multiples of ${k}` }), wrapUp: `${k} × ${i} = ${next}.` };
}

/**
 * The follow-ups once a Yes / No is answered: a multiple → k × ☐ = n; not → the two multiples around
 * it, then n ÷ k = q R ☐, or (round 1, C1-15, half the time, as on the Test) n ÷ k = ☐ R ☐ with no
 * q printed. Round 2, C2-07: on those draws the between line prints no q either ("6 × ☐ = ☐,
 * 6 × ☐ = ☐"), so the student finds the multiple below n, as the Test asks.
 */
function followUps(n: number, k: number, bare: boolean): Step[] {
  const q = Math.floor(n / k);
  const r = n % k;
  if (!r) return [num(`${k} × ☐ = ${n}`, q, { hint: `How many ${k}s make ${n}?`, explain: `${k} × ${q} = ${n}. Nothing is left over.` })];
  if (bare)
    return [
      // Round 3, E3-06: "just before and just after", so only one filling is true.
      fillIn(`Find the multiples of ${k} just before and just after ${n}.`, [`${k} × `, { blank: q }, " = ", { blank: k * q }, `, ${k} × `, { blank: q + 1 }, " = ", { blank: k * (q + 1) }, `. ${n} is between.`], {
        hint: `Skip count by ${k}. What is the last multiple before ${n}? What is the next one?`,
        explain: `${k} × ${q} = ${k * q} and ${k} × ${q + 1} = ${k * (q + 1)}. ${n} is between.`,
        diagnose: (t) => (t[0] === q + 1 && t[2] === q ? "Write the smaller one first." : t[1] !== null && t[0] !== null && t[1] !== k * t[0] ? `${k} × ${t[0]} is not ${t[1]}.` : null),
      }),
      rPair(n, k, { hint: `Use the smaller multiple. How many ${k}s is it? How many more to get to ${n}?`, explain: `${n} ÷ ${k} = ${q} R ${r}. ${n} is not a multiple of ${k}.` }),
    ];
  return [
    fillIn(`${n} is between two multiples of ${k}.`, [`${k} × ${q} = `, { blank: k * q }, `, ${k} × ${q + 1} = `, { blank: k * (q + 1) }, `. ${n} is between.`], {
      hint: `Skip count by ${k}. Which two multiples is ${n} between?`,
      explain: `${k} × ${q} = ${k * q} and ${k} × ${q + 1} = ${k * (q + 1)}. ${n} is between.`,
      diagnose: (t) => (t[0] === k * (q + 1) && t[1] === k * q ? "Write the smaller one first." : null),
    }),
    num(`${n} ÷ ${k} = ${q} R ☐`, r, { hint: `${k} × ${q} = ${k * q}. How many more to get to ${n}?`, explain: `${n} − ${k * q} = ${r}. ${n} ÷ ${k} = ${q} R ${r}. ${n} is not a multiple of ${k}.`, diagnose: (v) => (v >= k ? `The remainder must be less than ${k}.` : v === k * q ? `That is ${k} × ${q}. How many are left over?` : null) }),
  ];
}

// Round 1, C1-03 / C1-04: a wrong Yes / No tap plays the hops with no numbers (blind → decide); each
// follow-up is asked on the decision frame and its Show me writes the numbers as the hops land.
const followPlan = (at: ReturnType<typeof hopsFrames>["at"], r: number): PicPlan[] =>
  r
    ? [
        { ask: at.start, from: at.blind, to: at.decide, ring: idStarts("nl"), playOnMiss: true },
        { ask: at.decide, from: at.hops[0], to: at.between },
        { ask: at.between, from: at.verdict, to: at.verdict },
      ]
    : [
        { ask: at.start, from: at.blind, to: at.decide, ring: idStarts("nl"), playOnMiss: true },
        { ask: at.decide, from: at.hops[0], to: at.between },
      ];

/** Is n a multiple of k? (Yes about half the time.) */
function isMultProblem(): Problem {
  const yes = coin();
  const { n, k } = drawMultiple(yes);
  const r = n % k;
  const { frames, at } = hopsFrames(n, k);
  const steps: Step[] = [
    // Round 1, C1-02 + E1-04: the explain says only the decision (it stays above the follow-ups).
    yesNo(`Is ${n} a multiple of ${k}?`, yes, { hint: `Hop by ${k} from 0. Do you land on ${n}?`, explain: yes ? `Yes! We land on ${n}.` : `Right! We hop over ${n}.` }),
    ...followUps(n, k, coin()),
  ];
  const plan = followPlan(at, r);
  hold(steps, frames, plan);
  // E1-30: a story the listener can use.
  return { title: "Is it a multiple?", bucket: "isMult", story: `Multiples of ${k}.`, steps, visual: planVisual(frames, plan, { words: coin(), label: `A number line with hops of ${k}` }), wrapUp: yes ? `${n} is a multiple of ${k}.` : `${n} is not a multiple of ${k}.` };
}

/** Sam's near miss: n is 1 or 2 away from a multiple, or right on one (about half). */
function nearProblem(): Problem {
  const right = coin();
  const { n, k } = drawMultiple(right, { near: true });
  const r = n % k;
  const who = CHECKER.u1;
  const { frames, at } = hopsFrames(n, k);
  const steps: Step[] = [
    yesNo(`${who} says ${n} is a multiple of ${k}. Is ${who} right?`, right, { hint: `Hop by ${k}. Do you land right on ${n}, or close to it?`, explain: right ? `Yes! We land on ${n}.` : `Right! We hop over ${n}. Something is left over.` }),
    ...followUps(n, k, coin()),
  ];
  const plan = followPlan(at, r);
  hold(steps, frames, plan);
  return { title: "Close, or a multiple?", bucket: "near", story: `Multiples of ${k}.`, steps, visual: planVisual(frames, plan, { words: coin(), label: `A number line with hops of ${k}` }), wrapUp: right ? `${n} is a multiple of ${k}.` : `${n} is not a multiple of ${k}.` };
}

/** Past the times table (3A): k 4 to 9, n past 10 × k (round 2, C2-03: see drawPast). */
function pastProblem(): Problem {
  const yes = coin();
  const { n, k, q, r } = drawPast(yes);
  const more = q - 10;
  const { frames, at } = groupsFrames(n, k);
  const rest = n - 10 * k;
  const grp = more === 1 ? "group" : "groups";
  const steps: Step[] = [
    yesNo(`Is ${n} a multiple of ${k}?`, yes, { hint: `${n} is past the times table. Start with 10 groups of ${k}. Is anything left over?`, explain: yes ? `Yes! Nothing is left over.` : `Right! Something is left over.` }),
    yes
      ? fillIn(`Write ${n} in groups of ${k}.`, [`${n} = 10 groups of ${k} + `, { blank: more }, ` ${grp} of ${k} = `, { blank: q }, ` groups of ${k}`], {
          hint: `10 groups of ${k} is ${10 * k}. ${n} − ${10 * k} = ${rest}. How many groups of ${k} is that?`,
          explain: `${n} = 10 groups of ${k} + ${more} ${grp} of ${k} = ${q} groups of ${k}.`,
          diagnose: (t) => (t[0] === rest ? `${rest} is the part past ${10 * k}. How many groups of ${k} is it?` : null),
        })
      : more === 0
        ? // Round 1, E1-08: with 0 more groups the middle part is left out ("85 = 10 groups of 8 + ☐").
          num(`${n} = 10 groups of ${k} + ☐`, r, {
            hint: `10 groups of ${k} is ${10 * k}. What is left over?`,
            explain: `${rest} is less than ${k}. ${n} = 10 groups of ${k} + ${r}.`,
            diagnose: (v) => (v >= k ? `What is left must be less than ${k}.` : null),
          })
        : fillIn(`Write ${n} in groups of ${k}.`, [`${n} = 10 groups of ${k} + `, { blank: more }, ` ${grp} of ${k} + `, { blank: r }], {
            hint: `10 groups of ${k} is ${10 * k}. ${n} − ${10 * k} = ${rest}. How many groups of ${k} fit? What is left over?`,
            explain: `${n} = 10 groups of ${k} + ${more} ${grp} of ${k} + ${r}.`,
            diagnose: (t) => (t[1] !== null && t[1] >= k ? `What is left must be less than ${k}.` : t[0] === rest ? `${rest} is the part past ${10 * k}. How many groups of ${k} fit in it?` : null),
          }),
    // Round 1, C1-16: on a Yes the groups sentence already gives n ÷ k, so only a No asks n ÷ k = ☐ R ☐.
    // Round 2, E2-04: with 0 more groups there is nothing to add.
    ...(yes ? [] : [rPair(n, k, { hint: more ? `Add the groups: 10 + ${more}. The remainder goes after R.` : `10 groups of ${k} is ${10 * k}. What is left over? The remainder goes after R.` })]),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.ten, to: at.decide, ring: idStarts("bar"), playOnMiss: true },
    { ask: at.decide, from: at.more, to: at.sentence },
    { ask: at.sentence, from: at.verdict, to: at.verdict },
  ].slice(0, steps.length);
  hold(steps, frames, plan);
  return { title: "Past the times table", bucket: "past", story: `Multiples of ${k}.`, steps, visual: planVisual(frames, plan, { words: coin(), label: `Groups of ${k}` }), wrapUp: yes ? `${q} × ${k} = ${n}. ${n} is a multiple of ${k}.` : `${n} ÷ ${k} = ${q} R ${r}. Not a multiple.` };
}

/** Sam's odd / even claim (round 1, C1-05): see drawClaim (fmLogic). */
function claimProblem(): Problem {
  const right = coin();
  const who = CHECKER.u1;
  const { k, word } = drawClaim(right);
  const { frames, at } = oddEvenMultFrames(k);
  const want = word === "odd" ? "even" : "odd";
  const j = pick([7, 8, 9, 11, 12]);
  const steps: Step[] = [
    yesNo(`${who} says every multiple of ${k} is ${word}. Is ${who} right?`, right, {
      hint: `List some multiples of ${k}: ${k}, ${2 * k}, ${3 * k}. Is each one ${word}?`,
      explain: right ? `Yes! Every multiple of ${k} is even.` : `Right! Not every multiple of ${k} is ${word}.`,
    }),
    right
      ? num(`${k} × ${j} = ☐`, k * j, {
          // Round 2, E2-06: "1 group of 4", never "1 4".
          hint: `${k} × 10 = ${10 * k}. ${j > 10 ? `Then add ${j - 10} more ${j - 10 === 1 ? "group" : "groups"} of ${k}.` : `Then take away ${10 - j} ${10 - j === 1 ? "group" : "groups"} of ${k}.`}`,
          explain: `${k} × ${j} = ${k * j}. It is even, like every multiple of ${k}.`,
        })
      : anyOfStep(`Type a multiple of ${k} that is ${want}.`, `A multiple of ${k}:`, want === "even" ? 2 * k : k, (v) => v > 0 && v % k === 0 && oddEven(v) === want, {
          hint: `Skip count by ${k}: ${k}, ${2 * k}, ${3 * k}. Which one is ${want}?`,
          explain: `${want === "even" ? 2 * k : k} is a multiple of ${k}, and it is ${want}. ${who} is not right.`,
          why: (v) => (v <= 0 || v % k ? `${v} is not a multiple of ${k}.` : `${v} is ${oddEven(v)}. Find one that is ${want}.`),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.turns, to: at.turns, playOnMiss: true },
    { ask: at.start, from: at.turns, to: at.turns },
  ];
  hold(steps, frames, plan);
  return { title: `Is ${who} right?`, bucket: "claim", story: `${who} looked at the multiples of ${k}.`, steps, visual: planVisual(frames, plan, { words: coin(), label: `The multiples of ${k}` }), wrapUp: right ? `Every multiple of ${k} is even.` : `Not every multiple of ${k} is ${word}.` };
}

export const multiplesUnit: Unit = {
  id: UNIT_ID,
  title: "Multiples",
  goal: "Skip count to find multiples. Tell if a number is a multiple. Do it past the times table too.",
  standard: "4.OA.4",
  keyIdea: (
    <>
      <p>Skip count by a number to find its multiples. They go on and on.</p>
      <p>A multiple has nothing left over when you divide. Past the times table, start with 10 groups.</p>
    </>
  ),
  preview: () => <Still frames={exChart.frames} k={exChart.at.named} label="The multiples of 4 on a number chart" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Next multiple", make: () => nextProblem(), buckets: ["next"] },
    { label: "Is it a multiple?", make: () => isMultProblem(), buckets: ["isMult"] },
    { label: "Past the times table", make: () => pastProblem(), buckets: ["past"] },
    { label: "Close, or a multiple?", make: () => nearProblem(), buckets: ["near"] },
    { label: `Is ${CHECKER.u1} right?`, make: () => claimProblem(), buckets: ["claim"] },
  ],
  requiredBuckets: [...U1_BUCKETS],
  test: multiplesTest,
};
