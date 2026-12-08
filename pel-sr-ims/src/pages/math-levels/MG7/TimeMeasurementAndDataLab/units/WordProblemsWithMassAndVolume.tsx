import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts, Show, Still } from "../../../shared/anim/StepCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { A, B, C, JUG, list, upto, plural } from "../diagrams/kit";
import { compareFrames, groupsFrames, joinFrames, shareFrames, takeFrames, unitsTrapFrames } from "../diagrams/storyScenes";
import { COMPARE_PAIRS, YES_NO, compareAmounts, groupFact, num, rnd, shareFact, still, yn } from "./common";
import { wordProblemsWithMassAndVolumeTest } from "./WordProblemsWithMassAndVolumeTest";

// ============================================================================
// Unit 4 · Stories About Mass and Liquid Volume (3.MD.2), rebuilt
// 2026-12-06 (Claude's calls, Mr. Lee away). Every story first asks which
// kind it is (put together, take away, equal groups, compare), then solves it.
// No keyword decides the kind: each kind is told in several ways (round 1,
// C1-04; Compare is the lead's call while Mr. Lee is away).
// Sharing equally is equal groups with a missing number, "4 × ☐ = 20"
// (decision 1; no ÷ sign). Same units only: grams and liters are not added
// (decision 13). Blue = start, orange = the part that joins or leaves,
// violet = the answer.
// ============================================================================

const LOOK = {
  take: { target: "u4-take", label: "Watch: Take away", say: "Look here. Take away the tens, then the ones." },
  groups: { target: "u4-groups", label: "Watch: Equal groups", say: "Look here. Equal groups. Count by the amount in each." },
  share: { target: "u4-share", label: "Watch: Share", say: "Look here. Pour 1 in each jug. Count by the number of jugs." },
  compare: { target: "u4-compare", label: "Watch: Compare", say: "Look here. Start at the smaller one. Jump up to the bigger one." },
  units: { target: "u4-units", label: "Watch: Same units?", say: "Look here. Only add the same units." },
};

function Watch() {
  const ex = useMemo(
    () => ({
      a: takeFrames(45, 18, "liters", { icon: "🐠", volume: true }),
      b: groupsFrames(4, 5, "kilograms"),
      c: shareFrames(4, 20, "liters"),
      e: compareFrames(43, 6, "kilograms", ["Dog", "Cat"], ["🐶", "🐱"]),
      d: unitsTrapFrames(300, "grams", "🌾", 2, "liters", "🥛", { a: 300, b: 200, unit: "grams", icons: ["🌾", "🍚"] }),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Take away and Equal groups"
      examples={[
        { id: "a", label: "Take away", frames: ex.a.frames, spot: LOOK.take.target, lookFrom: ex.a.at.take },
        { id: "b", label: "Equal groups", frames: ex.b.frames, spot: LOOK.groups.target, lookFrom: ex.b.at.count },
        { id: "c", label: "Share", frames: ex.c.frames, spot: LOOK.share.target, lookFrom: ex.c.at.pour },
        { id: "e", label: "Compare", frames: ex.e.frames, spot: LOOK.compare.target, lookFrom: ex.e.at.jump },
        { id: "d", label: "Same units?", frames: ex.d.frames, spot: LOOK.units.target, lookFrom: ex.d.at.units },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions. 5 of 9 answers typed.
// ============================================================================

const KINDS = [
  { id: "join", label: "Put together" },
  { id: "take", label: "Take away" },
  { id: "groups", label: "Equal groups" },
  { id: "compare", label: "Compare" },
];
const ringBar = idStarts("b", "p", "l", "e", "c", "n", "j", "g");

function StoryCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => takeFrames(52, 17, "liters", { icon: "🛁" }), []);
  const q2 = useMemo(() => groupsFrames(3, 4, "kilograms"), []);
  const q3 = useMemo(() => shareFrames(3, 18, "liters", { quiet: true }), []);
  const q4 = useMemo(() => unitsTrapFrames(300, "grams", "🌾", 2, "liters", "🥛"), []);
  const q4b = useMemo(() => joinFrames(2, 2, "liters", { icon: "🥛" }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt={
              <>
                A big tub has <A>52 liters</A> of water. <B>17 liters</B> drain out. What kind of story is it?
              </>
            }
            picture={<Still frames={q1.frames} k={q1.at.ask} label="A bar for 52 liters" />}
            showPicture={<Show frames={q1.frames} from={q1.at.ask} to={q1.at.take} />}
            options={KINDS}
            answer="take"
            why={{ join: "The water drains OUT. Some goes away.", groups: "There are no equal groups. Some water goes away.", compare: "There is only one tub. Some of its water goes away." }}
            showText="Water drains out: take away."
            praise="Yes! Take away."
            look={LOOK.take}
            then={[
              {
                prompt: (
                  <>
                    First take away the tens in 17. How many <A>liters</A> are left then?
                  </>
                ),
                answer: 42,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.take, from: q1.at.take, to: q1.at.tens, ring: ringBar }, { label: "A bar for 52 liters" }),
                nudge: "17 is 10 and 7. 52 − 10 = ☐.",
                why: { 62: "Take away, not add.", 51: "Take away a ten, not a one." },
                showText: "52 − 10 = 42.",
                praise: "Yes! 42.",
                look: LOOK.take,
              },
              {
                prompt: (
                  <>
                    Now take away the rest of the 17. How many <C>liters</C> are left?
                  </>
                ),
                answer: 35,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.tens, from: q1.at.tens, to: q1.at.left, ring: ringBar }, { label: "A bar for 52 liters" }),
                nudge: "17 is 10 and 7. 42 − 7: 42 − 2 = 40. Then 5 more.",
                why: { 69: "Water drains out. Take away, not add.", 45: "Start at 42, not 52. 42 − 7.", 25: "You took away 17 from 42. Take away only 7 more." },
                showText: "42 − 7 = 35. 35 liters are left.",
                praise: (
                  <>
                    Yes! <C>35 liters</C> are left.
                  </>
                ),
                look: LOOK.take,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                Sam has 3 bags of sand. Each bag is <B>4 kilograms</B>. What kind of story is it?
              </>
            }
            picture={<Still frames={q2.frames} k={q2.at.ask} label="3 bags" />}
            showPicture={<Show frames={q2.frames} from={q2.at.ask} to={q2.at.count} />}
            options={KINDS}
            answer="groups"
            why={{ join: "Each bag is the same: equal groups.", take: "Nothing goes away. Each bag is the same.", compare: "There is only one kind of bag. Each bag is the same." }}
            showText="3 bags, 4 kilograms in each: equal groups."
            praise="Yes! Equal groups."
            look={LOOK.groups}
            then={[
              {
                prompt: (
                  <>
                    How many <C>kilograms</C> of sand in all?
                  </>
                ),
                answer: 12,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.total, ring: ringBar }, { label: "3 bags" }),
                nudge: "Count by 4s. Say 3 numbers: one for each bag.",
                why: { 7: "That adds 3 + 4. There are 3 bags of 4: count by 4s.", 34: "Count by 4s: 4, 8 …" },
                showText: "4, 8, 12. 3 × 4 = 12 kilograms.",
                praise: (
                  <>
                    Yes! 3 × 4 = <C>12 kilograms</C>.
                  </>
                ),
                look: LOOK.groups,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                Kai has <A>18 liters</A> of juice. He pours the same amount into each of 3 jugs. How many <C>liters</C> go in each jug?
              </>
            }
            answer={6}
            tone="c"
            picture={checkPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.each, ring: ringBar }, { label: "3 jugs" })}
            nudge="3 × ☐ = 18. Pour 1 liter in each jug. Count by 3s to 18. How many numbers did you say?"
            why={{ 15: "That takes 3 away. Count by 3s to 18.", 54: "That is 3 groups of 18. Share the 18.", 21: "Share, do not add." }}
            showText="3, 6, 9, 12, 15, 18. You said 6 numbers. 6 liters go in each jug."
            praise={
              <>
                Yes! 3 × <C>6</C> = 18. <C>6 liters</C> in each jug.
              </>
            }
            look={LOOK.share}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                Jada has <A>300 grams</A> of flour and <B>2 liters</B> of milk. Can she add 300 and 2?
              </>
            }
            picture={<Still frames={q4.frames} k={q4.at.ask} label="Flour and milk" />}
            showPicture={<Show frames={q4.frames} from={q4.at.ask} to={q4.at.why} />}
            options={YES_NO}
            answer="no"
            why={{ yes: "Grams and liters measure different things." }}
            showText="Grams tell how heavy. Liters tell how much milk. They are different units."
            praise="Right! Different units. Do not add them."
            look={LOOK.units}
            then={[
              {
                prompt: "Which one tells how heavy?",
                answer: "flour",
                options: [
                  { id: "milk", label: "2 liters of milk" },
                  { id: "flour", label: "300 grams of flour" },
                ],
                picture: checkPic(q4.frames, { ask: q4.at.why, from: q4.at.ask, to: q4.at.units }, { label: "Flour and milk" }),
                nudge: "Grams tell how heavy.",
                why: { milk: "Liters tell how much milk. Grams tell how heavy." },
                showText: "Grams tell how heavy: 300 grams of flour.",
                praise: "Yes! 300 grams tells how heavy.",
                look: LOOK.units,
              },
              {
                prompt: (
                  <>
                    Jada gets <B>2 more liters</B> of milk. How many <C>liters</C> of milk now?
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: checkPic(q4b.frames, { ask: q4b.at.ask, from: q4b.at.ask, to: q4b.at.sum, ring: ringBar }, { label: "Milk" }),
                nudge: "Liters and liters: add them. 2 + 2.",
                why: { 302: "Add liters to liters only.", 304: "Add liters to liters only." },
                showText: "2 + 2 = 4 liters.",
                praise: (
                  <>
                    Yes! <C>4 liters</C> of milk.
                  </>
                ),
                look: LOOK.units,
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
      {(introActive || showCheck) && <StoryCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const STORY_BUCKETS = ["add", "take-away", "equal-groups", "share", "compare", "same-units"] as const;
type Bucket = (typeof STORY_BUCKETS)[number];
type Kind = "join" | "take" | "groups" | "compare";
const KIND_IDS: Kind[] = ["join", "take", "groups", "compare"];

/** The kind step. The hint says what to picture, never a keyword (C1-04). */
const kindStep = (answer: Kind, holdMs: number): Step => ({
  ...pictureChoice(
    {
      prompt: "What kind of story is it?",
      // Put together vs. Compare: what the story asks for (both together, or how far apart; round 2, C2-35).
      hint: answer === "join" ? "Picture it. Does it ask for both amounts together?" : answer === "take" ? "Picture it. Does some of it go away?" : answer === "groups" ? "Picture it. Is each one the same amount?" : "Picture it. Does it ask how far apart the two amounts are?",
      explain: answer === "join" ? "Put together." : answer === "take" ? "Take away." : answer === "groups" ? "Equal groups." : "Compare.",
    },
    KINDS.map((k) => [k.label, k.label] as [string, string]),
    KIND_IDS.indexOf(answer)
  ),
  showMe: answer === "join" ? "Both amounts go together: put together." : answer === "take" ? "Some goes away: take away." : answer === "groups" ? "Each one is the same: equal groups." : "Two things side by side: compare. Find the difference.",
  showMeHoldMs: holdMs,
});

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** One title for every kind of story: a kind's name above "What kind of story is it?" gave the answer (round 2, C2-25). */
const STORY_TITLE = "A story";

/** Put together: three ways to say it, some with "more" and some without (C1-04). Half the draws are words first. */
function addProblem(): Problem {
  const form = rnd(0, 3);
  const liters = form === 0 || form === 1;
  const grams = form === 3 && Math.random() < 0.5;
  const a = grams ? 100 * rnd(2, 6) + pick([0, 50]) : rnd(12, 58);
  const b = grams ? 100 * rnd(1, 3) : rnd(11, 39);
  const unit = liters ? "liters" : grams ? "grams" : "kilograms";
  const words = Math.random() < 0.5;
  const icon = form === 0 ? "🐠" : form === 1 ? "🛁" : form === 2 ? "🛒" : "🧺";
  const f = joinFrames(a, b, unit, { icon });
  const story =
    form === 0 ? (
      <>
        A fish tank has <A>{`${a} liters`}</A> of water. Lena pours in <B>{`${b} more liters`}</B>. How many liters now?
      </>
    ) : form === 1 ? (
      <>
        Ben fills a big tub with <A>{`${a} liters`}</A> of water. Then he fills a second tub with <B>{`${b} liters`}</B>. How many liters is that in all?
      </>
    ) : form === 2 ? (
      <>
        A cart has <A>{`${a} kilograms`}</A> of rice. Omar adds <B>{`${b} kilograms`}</B>. How many kilograms are in the cart now?
      </>
    ) : grams ? (
      <>
        Sam buys <A>{`${a} grams`}</A> of apples and <B>{`${b} grams`}</B> of pears. How many grams is that in all?
      </>
    ) : (
      <>
        A farm stand has <A>{`${a} kilograms`}</A> of apples and <B>{`${b} kilograms`}</B> of pears. How many kilograms is that in all?
      </>
    );
  return {
    title: STORY_TITLE,
    bucket: "add",
    story,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.join, ring: ringBar },
        { ask: f.at.join, from: f.at.join, to: f.at.sum, ring: ringBar },
      ],
      { words, label: "A bar" }
    ),
    steps: [
      kindStep("join", showMs(f.frames, f.at.ask, f.at.join)),
      num(a + b, {
        prompt: (
          <>
            How many <C>{unit}</C> in all?
          </>
        ),
        hint: `${a} + ${b}. ${grams ? "Add the hundreds, then the tens." : "Add the tens, then the ones."}`,
        showMe: `${a} + ${b} = ${a + b}.`,
        showMeHoldMs: showMs(f.frames, f.at.join, f.at.sum),
        explain: `${a + b} ${unit}.`,
        tone: "c",
        diagnose: (v) => (v === Math.abs(a - b) ? "Both amounts go together. Add, do not take away." : null),
      }),
    ],
    wrapUp: (
      <>
        {a} + {b} = <C>{`${a + b} ${unit}`}</C>.
      </>
    ),
  };
}

/** Take away: the kind, the tens jump, the answer. Four ways to say it (C1-04, E1-13). Half the draws are words first. */
function takeProblem(): Problem {
  let total = rnd(41, 95);
  let part = rnd(13, 38);
  while (part % 10 === 0 || part >= total - 5) {
    total = rnd(41, 95);
    part = rnd(13, 38);
  }
  const form = rnd(0, 3);
  const unit = form === 2 ? "kilograms" : "liters";
  const icon = form === 0 ? "🛁" : form === 1 ? "🚰" : form === 2 ? "📚" : "🧃";
  const tens = Math.floor(part / 10) * 10;
  const words = Math.random() < 0.5;
  const f = takeFrames(total, part, unit, { icon });
  const story =
    form === 0 ? (
      <>
        A big tub has <A>{`${total} liters`}</A> of water. <B>{`${part} liters`}</B> drain out. How many liters are left?
      </>
    ) : form === 1 ? (
      <>
        A water tank has <A>{`${total} liters`}</A>. Lena uses <B>{`${part} liters`}</B> to water the garden. How many liters are left?
      </>
    ) : form === 2 ? (
      <>
        A cart of books is <A>{`${total} kilograms`}</A>. Omar takes out <B>{`${part} kilograms`}</B> of books. How heavy is the cart now?
      </>
    ) : (
      <>
        The school has <A>{`${total} liters`}</A> of juice for a party. The children drink <B>{`${part} liters`}</B>. How much juice is left?
      </>
    );
  return {
    title: STORY_TITLE,
    bucket: "take-away",
    story,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.take, ring: ringBar },
        { ask: f.at.take, from: f.at.take, to: f.at.tens, ring: ringBar },
        { ask: f.at.tens, from: f.at.tens, to: f.at.left, ring: ringBar },
      ],
      { words, label: "A bar" }
    ),
    steps: [
      kindStep("take", showMs(f.frames, f.at.ask, f.at.take)),
      num(total - tens, {
        prompt: (
          <>
            First take away the tens in {part}. How many <A>{unit}</A> are left then?
          </>
        ),
        // No "total − tens = ☐" in the prompt (Mr. Lee 2026-12-07, grade 3 and up): the student finds the tens in the part.
        hint: `${part} is ${tens} and ${part - tens}. ${total} − ${tens} = ☐.`,
        showMe: `${total} − ${tens} = ${total - tens}.`,
        showMeHoldMs: showMs(f.frames, f.at.take, f.at.tens),
        explain: `${total - tens}.`,
        tone: "a",
        diagnose: (v) => (v === total + tens ? "Take away, not add." : null),
      }),
      num(total - part, {
        prompt: (
          <>
            Now take away the rest of the {part}. How many <C>{unit}</C> are left?
          </>
        ),
        hint: `${part} is ${tens} and ${part - tens}. ${total - tens} − ${part - tens}. Take away to the ten first.`,
        showMe: `${total - tens} − ${part - tens} = ${total - part}.`,
        showMeHoldMs: showMs(f.frames, f.at.tens, f.at.left),
        explain: `${total - part} ${unit} are left.`,
        tone: "c",
        diagnose: (v) => (v === total + part ? "Some goes away. Take away, not add." : v === total - tens + (part - tens) ? "Take away, not add." : null),
      }),
    ],
    wrapUp: (
      <>
        {total} − {part} = <C>{`${total - part} ${unit}`}</C>.
      </>
    ),
  };
}

/** Equal groups: the kind, then the total. Three ways to say it. Half the draws are words first. */
function groupsProblem(): Problem {
  const [n, each] = groupFact();
  const form = rnd(0, 2);
  const kg = form !== 1;
  const unit = kg ? "kilograms" : "liters";
  const icon = kg ? "🛍️" : JUG;
  const thing = kg ? "bag" : "jug";
  const words = Math.random() < 0.5;
  const f = groupsFrames(n, each, unit, icon);
  const story =
    form === 0 ? (
      <>
        Sam has {n} bags of sand. Each bag is <B>{`${each} kilograms`}</B>. How many kilograms is that in all?
      </>
    ) : form === 1 ? (
      <>
        Rosa fills {n} jugs. She puts <B>{`${each} liters`}</B> in every jug. How many liters is that?
      </>
    ) : (
      <>
        Ben buys {n} bags of rice. They are <B>{`${each} kilograms`}</B> each. How heavy are the bags together?
      </>
    );
  return {
    title: STORY_TITLE,
    bucket: "equal-groups",
    story,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.count, ring: ringBar },
        // Show me starts on the ask picture, so the count by each plays (round 3, C3-43).
        { ask: f.at.ask, from: f.at.ask, to: f.at.total, ring: ringBar },
      ],
      { words, label: `${n} ${thing}s` }
    ),
    steps: [
      kindStep("groups", showMs(f.frames, f.at.ask, f.at.count)),
      num(n * each, {
        prompt: (
          <>
            How many <C>{unit}</C> in all?
          </>
        ),
        hint: `Count by ${each}s. Say ${n} numbers: one for each ${thing}.`,
        showMe: `${list(upto(each, n))}. ${n} × ${each} = ${n * each}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.total),
        explain: `${n} × ${each} = ${n * each} ${unit}.`,
        tone: "c",
        diagnose: (v) => (v === n + each ? `That adds ${n} + ${each}. There are ${n} groups of ${each}: count by ${each}s.` : null),
      }),
    ],
    wrapUp: (
      <>
        {n} × {each} = <C>{`${n * each} ${unit}`}</C>.
      </>
    ),
  };
}

/** Share equally: the kind (equal groups), then how many in each (n × ☐ = total, in the hint only). Half the draws are words first. */
function shareProblem(): Problem {
  const [n, each] = shareFact();
  const total = n * each;
  const words = Math.random() < 0.5;
  const f = shareFrames(n, total, "liters", { quiet: true });
  return {
    title: STORY_TITLE,
    bucket: "share",
    story: (
      <>
        Kai has <A>{`${total} liters`}</A> of water. He pours the same amount into each of {n} jugs. How many liters go in each jug?
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.pour, ring: ringBar },
        { ask: f.at.pour, from: f.at.pour, to: f.at.each, ring: ringBar },
      ],
      { words, label: `${n} jugs` }
    ),
    steps: [
      kindStep("groups", showMs(f.frames, f.at.ask, f.at.pour)),
      num(each, {
        prompt: (
          <>
            How many <C>liters</C> go in each jug?
          </>
        ),
        hint: `${n} × ☐ = ${total}. Pour 1 liter in each jug. Count by ${n}s to ${total}. How many numbers did you say?`,
        showMe: `${list(upto(n, each))}. You said ${each} numbers. ${n} × ${each} = ${total}.`,
        showMeHoldMs: showMs(f.frames, f.at.pour, f.at.each),
        explain: `${n} × ${each} = ${total}. ${each} liters go in each jug.`,
        tone: "c",
        diagnose: (v) => (v === total - n ? `That takes ${n} away. Count by ${n}s to ${total}.` : v === total * n ? `That is ${n} groups of ${total}. Share the ${total}.` : v === total + n ? "Share, do not add." : null),
      }),
    ],
    wrapUp: (
      <>
        {n} × <C>{each}</C> = {total}. <C>{`${each} liters`}</C> in each jug.
      </>
    ),
  };
}

/** Two things to compare: [name, picture] pairs, the bigger one first. */

/** Compare stories: "how much heavier", "how many more liters", "how much less", "the difference". About half use "more". */
export function compareStory(): { big: number; small: number; unit: string; names: [string, string]; icons: [string, string]; text: string; more: boolean } {
  const mass = Math.random() < 0.5;
  const pair = pick(COMPARE_PAIRS.filter((p) => p.mass === mass));
  const [[bn, bi], [sn, si]] = [pair.big, pair.small];
  const [big, small] = compareAmounts(pair);
  const unit = mass ? "kilograms" : "liters";
  const more = Math.random() < 0.5;
  const first = mass ? `${cap(bn)} is ${big} kilograms. ${cap(sn)} is ${small} kilograms.` : `${cap(bn)} holds ${big} liters. ${cap(sn)} holds ${small} liters.`;
  const ask = more
    ? mass
      ? `How many more kilograms is ${bn} than ${sn}?`
      : `How many more liters does ${bn} hold than ${sn}?`
    : pick(mass ? [`How much heavier is ${bn}?`, `How much lighter is ${sn}?`] : [`How much less does ${sn} hold?`, `What is the difference in liters between ${bn} and ${sn}?`]);
  return { big, small, unit, names: [cap(bn.slice(4)), cap(sn.slice(4))], icons: [bi, si], text: `${first} ${ask}`, more };
}

/** Compare (C1-04): the kind, then start at the smaller and jump up to the bigger. */
function compareProblem(): Problem {
  const c = compareStory();
  const d = c.big - c.small;
  const words = Math.random() < 0.5;
  const f = compareFrames(c.big, c.small, c.unit, c.names, c.icons);
  return {
    title: STORY_TITLE,
    bucket: "compare",
    story: <>{c.text}</>,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.jump, ring: ringBar },
        { ask: f.at.jump, from: f.at.jump, to: f.at.diff, ring: ringBar },
      ],
      { words, label: "Two bars" }
    ),
    steps: [
      kindStep("compare", showMs(f.frames, f.at.ask, f.at.jump)),
      num(d, {
        prompt: (
          <>
            Start at <A>{c.small}</A>. Jump up to {c.big}. How many <C>{c.unit}</C>?
          </>
        ),
        hint: `${c.small} + ☐ = ${c.big}. Jump to the next ten first.`,
        showMe: `${c.small} + ${d} = ${c.big}. ${c.big} − ${c.small} = ${d}.`,
        showMeHoldMs: showMs(f.frames, f.at.jump, f.at.diff),
        explain: `${c.big} − ${c.small} = ${d} ${c.unit}.`,
        tone: "c",
        diagnose: (v) => (v === c.big + c.small ? "Compare: find the jump from one to the other. Do not add them." : v === c.big || v === c.small ? `${v} is one of the amounts. Find the jump between them.` : null),
      }),
    ],
    wrapUp: (
      <>
        {c.big} − {c.small} = <C>{`${d} ${c.unit}`}</C>.
      </>
    ),
  };
}

const HEAVY_THINGS = [
  { what: "flour", icon: "🌾", unit: "grams" },
  { what: "rice", icon: "🍚", unit: "grams" },
  { what: "sugar", icon: "🧂", unit: "grams" },
];
const WET_THINGS = [
  { what: "milk", icon: "🥛", unit: "liters" },
  { what: "juice", icon: "🧃", unit: "liters" },
];

/** "Can we add them?" Yes half the time (same units). No → which one tells how heavy (or how much it holds; buttons shuffled, C1-18), then a same-unit sum. */
function sameUnitsProblem(): Problem {
  const yes = Math.random() < 0.5;
  const m = pick(HEAVY_THINGS);
  const w = pick(WET_THINGS);
  if (yes) {
    const a = 100 * rnd(1, 5);
    const b = 100 * rnd(1, 4);
    const m2 = pick(HEAVY_THINGS.filter((x) => x !== m));
    const f = unitsTrapFrames(a, "grams", m.icon, b, "grams", m2.icon);
    return {
      title: "Same units?",
      bucket: "same-units",
      story: (
        <>
          Jada has <A>{`${a} grams`}</A> of {m.what} and <B>{`${b} grams`}</B> of {m2.what}.
        </>
      ),
      visual: planVisual(f.frames, [
        { ask: f.at.ask, from: f.at.ask, to: f.at.units, ring: ringBar, playOnMiss: true },
        { ask: f.at.units, from: f.at.units, to: f.at.why, ring: ringBar },
      ]),
      steps: [
        { ...yn(true, <>Can she add {a} and {b}?</>, "Yes. Both are grams.", "Are both in the same unit?"), showMe: "Both are grams: the same unit.", showMeHoldMs: showMs(f.frames, f.at.ask, f.at.units) },
        num(a + b, {
          prompt: (
            <>
              How many <C>grams</C> in all?
            </>
          ),
          hint: `${a} + ${b}.`,
          showMe: `${a} + ${b} = ${a + b}.`,
          showMeHoldMs: showMs(f.frames, f.at.units, f.at.why),
          explain: `${a + b} grams.`,
          tone: "c",
        }),
      ],
      wrapUp: (
        <>
          Same unit: {a} + {b} = <C>{`${a + b} grams`}</C>.
        </>
      ),
    };
  }
  const a = 100 * rnd(1, 5);
  const b = rnd(1, 4);
  const more = rnd(1, 5);
  const f = unitsTrapFrames(a, "grams", m.icon, b, "liters", w.icon);
  const j = joinFrames(b, more, "liters", { icon: w.icon });
  const gramsText = `${a} grams of ${m.what}`;
  const litersText = `${b} ${plural(b, "liter", "liters")} of ${w.what}`;
  const askHeavy = Math.random() < 0.5;
  const opts = shuffle([gramsText, litersText]);
  const right = askHeavy ? gramsText : litersText;
  return {
    title: "Same units?",
    bucket: "same-units",
    story: (
      <>
        Jada has <A>{`${a} grams`}</A> of {m.what} and <B>{`${b} ${plural(b, "liter", "liters")}`}</B> of {w.what}.
      </>
    ),
    visual: planVisual(f.frames, [
      { ask: f.at.ask, from: f.at.ask, to: f.at.why, ring: ringBar, playOnMiss: true },
      { ask: f.at.why, from: f.at.ask, to: f.at.units, ring: ringBar },
      { frames: j.frames, ask: j.at.ask, from: j.at.ask, to: j.at.sum, ring: ringBar },
    ]),
    steps: [
      { ...yn(false, <>Can she add {a} and {b}?</>, "Right! Grams and liters are different units.", "Are both in the same unit?"), showMe: "Grams tell how heavy. Liters tell how much water, milk or juice. Different units.", showMeHoldMs: showMs(f.frames, f.at.ask, f.at.why) },
      {
        ...pictureChoice(
          { prompt: askHeavy ? "Which one tells how heavy?" : "Which one tells the liquid volume?", hint: askHeavy ? "Grams tell how heavy." : "Liters tell liquid volume: how much milk, water or juice.", explain: `${right}.` },
          opts.map((o) => [o, o] as [string, string]),
          opts.indexOf(right)
        ),
        showMe: askHeavy ? "Grams tell how heavy." : "Liters tell liquid volume: how much milk, water or juice.",
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.units),
      },
      num(b + more, {
        prompt: (
          <>
            She gets <B>{more} more {plural(more, "liter", "liters")}</B> of {w.what}. How many <C>liters</C> of {w.what} now?
          </>
        ),
        hint: `Liters and liters: ${b} + ${more}.`,
        showMe: `${b} + ${more} = ${b + more}.`,
        showMeHoldMs: showMs(j.frames, j.at.ask, j.at.sum),
        explain: `${b + more} liters.`,
        tone: "c",
        diagnose: (v) => (v === a + b + more ? "Add liters to liters only." : null),
      }),
    ],
    wrapUp: (
      <>
        Add the same units only. {b} + {more} = <C>{`${b + more} liters`}</C>.
      </>
    ),
  };
}

export function storyProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...STORY_BUCKETS]);
  if (bucket === "take-away") return takeProblem();
  if (bucket === "equal-groups") return groupsProblem();
  if (bucket === "share") return shareProblem();
  if (bucket === "same-units") return sameUnitsProblem();
  if (bucket === "compare") return compareProblem();
  return addProblem();
}

function Preview() {
  const f = useMemo(() => takeFrames(45, 18, "liters"), []);
  return <div className="tmd-preview">{still(f.frames, f.at.left, "A bar: 45 liters take away 18")}</div>;
}

export const wordProblemsWithMassAndVolume: Unit = {
  id: "wordProblemsWithMassAndVolume",
  title: "Stories About Mass and Liquid Volume",
  goal: "Solve stories about grams, kilograms and liters: put together, take away, equal groups, share, compare.",
  standard: "3.MD.2",
  keyIdea: (
    <>
      <p>Picture the story first. What does it ask?</p>
      <p>
        Gets bigger, or both together: <B>add</B>.
      </p>
      <p>
        Some goes away: <B>take away</B>.
      </p>
      <p>Each one the same: count by the amount in each.</p>
      <p>How far apart two things are: find the difference.</p>
      <p>Sharing: count by the number of jugs until you get the total.</p>
      <p>Only add or take away the same units.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Put together", make: () => addProblem(), buckets: ["add"] },
    { label: "Take away", make: () => takeProblem(), buckets: ["take-away"] },
    { label: "Equal groups", make: () => groupsProblem(), buckets: ["equal-groups"] },
    { label: "Share", make: () => shareProblem(), buckets: ["share"] },
    { label: "Compare", make: () => compareProblem(), buckets: ["compare"] },
    { label: "Same units?", make: () => sameUnitsProblem(), buckets: ["same-units"] },
  ],
  requiredBuckets: [...STORY_BUCKETS],
  test: wordProblemsWithMassAndVolumeTest,
};
