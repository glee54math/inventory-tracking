import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { ShowPlay, StillFrame, checkPic, ofIds, planVisual, showMs, wordFirst } from "../../../shared/anim/StepFrameKit";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, C } from "../diagrams/mmd";
import type { Built } from "../diagrams/scenesLength";
import { compareFrames, cutFrames, joinFrames, missingPartFrames, onesWord, readLineDraw, readLineFrames, startUnknownFrames, tensWord, tryJumpFrames, type LineSteps } from "../diagrams/scenesLine";
import { cutDraw, joinDraw } from "../logic";
import { lengthWordProblemsNumberLineTest } from "./LengthWordProblemsNumberLineTest";

// ============================================================================
// WATCH (approved mockup, Unit 3): Put together · Cut off (pair), What was there first? (tab).
// Decision 1: the cut part is INSIDE the whole bar (red slash). Decision 6: tens, then ones.
// ============================================================================

const W = {
  join: () =>
    joinFrames(
      35,
      24,
      <>
        Tia has <A>35</A> centimeters of ribbon. She gets <B>24</B> more.
      </>
    ),
  cut: () => cutFrames(62, 25),
  first: () => startUnknownFrames(22, 15),
  // Round 1 MMC1-08: how to read a dot on a line with only 0, 50, 100 written (Check Q4 points here).
  read: () => readLineFrames(35, 20),
};

const LOOK = {
  start: { target: "u3-join-start", label: "Watch: Put together, start", say: "Look here. Start at the number you have." },
  tens: { target: "u3-join-tens", label: "Watch: Put together, jump the tens", say: "Look here. Jump 10, then 10 more." },
  ones: { target: "u3-join-ones", label: "Watch: Put together, jump the ones", say: "Look here. Now jump the ones." },
  cutStart: { target: "u3-cut-start", label: "Watch: Cut off, start", say: "Look here. Start at the whole length. Jump back." },
  cutTens: { target: "u3-cut-tens", label: "Watch: Cut off, back the tens", say: "Look here. Jump back 10, then 10 more." },
  cutOnes: { target: "u3-cut-ones", label: "Watch: Cut off, back the ones", say: "Look here. Now jump back the ones." },
  first: { target: "u3-first", label: "Watch: What was there first?", say: "Look here. The part left and the part used make the whole ribbon." },
  read: { target: "u3-read", label: "Watch: Find the number", say: "Look here. Count the big marks by 10s." },
  readBack: { target: "u3-read-back", label: "Watch: Find the number, jump back", say: "Look here. Jump back 10 at a time." },
};

function Watch() {
  const ex = useMemo(() => ({ j: W.join(), c: W.cut(), f: W.first(), r: W.read() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Put together and Cut off"
      examples={[
        {
          id: "join",
          label: "Put together",
          frames: ex.j.frames,
          spot: LOOK.start.target,
          lookFrom: ex.j.at.start,
          moreSpots: [
            { spot: LOOK.tens.target, lookFrom: ex.j.at.split },
            { spot: LOOK.ones.target, lookFrom: ex.j.at.ones },
          ],
        },
        {
          id: "cut",
          label: "Cut off",
          frames: ex.c.frames,
          spot: LOOK.cutStart.target,
          lookFrom: ex.c.at.start,
          moreSpots: [
            { spot: LOOK.cutTens.target, lookFrom: ex.c.at.split },
            { spot: LOOK.cutOnes.target, lookFrom: ex.c.at.ones },
          ],
        },
        { id: "first", label: "What was there first?", frames: ex.f.frames, spot: LOOK.first.target, lookFrom: ex.f.at.parts },
        { id: "read", label: "Find the number", frames: ex.r.frames, spot: LOOK.read.target, lookFrom: ex.r.at.count, moreSpots: [{ spot: LOOK.readBack.target, lookFrom: ex.r.at.jumps }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list, decision 12)
// ============================================================================

function LineCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(
    () =>
      joinFrames(
        43,
        25,
        <>
          Max has <A>43</A> inches of string. He gets <B>25</B> more.
        </>,
        "inches"
      ),
    []
  );
  const q2 = useMemo(() => cutFrames(53, 26, "Ana", "rope"), []);
  const q3 = useMemo(() => startUnknownFrames(24, 18, "Zoe"), []);
  const q3t = useMemo(() => cutFrames(45, 12, "Leo", "rope"), []);
  const q4 = useMemo(() => readLineFrames(70, 30), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                Max has <A>43</A> inches of string. He gets <B>25</B> more. Start on the number line at ☐.
              </>
            }
            answer={43}
            tone="a"
            picture={checkPic(q1.frames, q1.at.eq, q1.at.start, ofIds(["dot"]))}
            nudge="Start at the number Max has."
            showText="Start at 43."
            praise="Yes! Start at 43."
            look={LOOK.start}
            then={[
              {
                prompt: (
                  <>
                    <B>25</B> is 2 tens and 5 ones. Jump 2 tens. You land on ☐.
                  </>
                ),
                answer: 63,
                tone: "b",
                picture: checkPic(q1.frames, q1.at.split, q1.at.tensEnd, ofIds(["dot"])),
                nudge: "Jump 10, then 10 more: 53, …",
                why: { 53: "That is 1 ten. Jump 1 more ten.", 45: "Jump tens, not ones. Jump 10 from 43." },
                showText: "53, 63.",
                praise: "Yes! 63.",
                look: LOOK.tens,
              },
              {
                prompt: (
                  <>
                    Jump 5 ones. <A>43</A> + <B>25</B> = ☐
                  </>
                ),
                answer: 68,
                tone: "c",
                picture: checkPic(q1.frames, q1.at.tensEnd, q1.at.answer, ofIds(["dot"])),
                nudge: "Count on from 63: 64, 65, …",
                showText: "64, 65, 66, 67, 68.",
                praise: (
                  <>
                    Yes! 43 + 25 = <C>68</C>.
                  </>
                ),
                look: LOOK.ones,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                A rope is <A>53</A> inches long. Ana cuts off <B>26</B> inches. Start on the number line at ☐.
              </>
            }
            answer={53}
            tone="a"
            picture={checkPic(q2.frames, q2.at.eq, q2.at.start, ofIds(["ba"]))}
            nudge="Start at the whole rope."
            why={{ 26: "26 is the part cut off. Start at the whole rope." }}
            showText="Start at 53. Jump back."
            praise="Yes! Start at 53."
            look={LOOK.cutStart}
            then={[
              {
                prompt: "Jump back 2 tens. You land on ☐.",
                answer: 33,
                tone: "b",
                picture: checkPic(q2.frames, q2.at.split, q2.at.tensEnd, ofIds(["dot"])),
                nudge: "Jump back 10, then 10 more: 43, …",
                why: { 43: "That is 1 ten back. Jump back 1 more ten.", 73: "Ana cuts off a part. The rope gets shorter. Jump back." },
                showText: "43, 33.",
                praise: "Yes! 33.",
                look: LOOK.cutTens,
              },
              {
                prompt: (
                  <>
                    Jump back 6 ones. <A>53</A> − <B>26</B> = ☐
                  </>
                ),
                answer: 27,
                tone: "c",
                picture: checkPic(q2.frames, q2.at.tensEnd, q2.at.answer, ofIds(["dot"])),
                nudge: "Count back from 33: 32, 31, …",
                showText: "32, 31, 30, 29, 28, 27.",
                praise: (
                  <>
                    Yes! 53 − 26 = <C>27</C>. 27 inches are left.
                  </>
                ),
                look: LOOK.cutOnes,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={
              <>
                Zoe used <B>18</B> inches of ribbon. <A>24</A> inches are left. How much did she have at first? Add or take away?
              </>
            }
            answer="add"
            options={[
              { id: "add", label: "Add" },
              { id: "sub", label: "Take away" },
            ]}
            picture={(m) => <StillFrame frames={q3.frames} k={q3.at.story} ring={m === "wrong" ? ofIds(["q"]) : undefined} />}
            showPicture={<ShowPlay frames={q3.frames} from={q3.at.story} to={q3.at.eq} />}
            why={{ sub: "She had more at first. Put the parts back together." }}
            showText="The part left and the part used make the whole ribbon. Add."
            praise="Yes! Add the parts."
            look={LOOK.first}
            then={[
              {
                prompt: (
                  <>
                    <A>24</A> + <B>18</B> = ☐
                  </>
                ),
                answer: 42,
                tone: "c",
                picture: checkPic(q3.frames, q3.at.start, q3.at.answer, ofIds(["dot"])),
                nudge: "Start at 24. Jump 1 ten, then 8 ones.",
                why: { 6: "Do not take away. Add the parts.", 34: "That is 1 ten. Now jump 8 ones." },
                showText: "34, then 35, 36, 37, 38, 39, 40, 41, 42.",
                praise: "Yes! She had 42 inches at first.",
                look: LOOK.first,
              },
            ]}
            twin={{
              prompt: (
                <>
                  A rope is <A>45</A> inches long. Leo cuts off <B>12</B> inches. How much is left? Add or take away?
                </>
              ),
              picture: <StillFrame frames={q3t.frames} k={q3t.at.eq} />,
              showPicture: <ShowPlay frames={q3t.frames} from={q3t.at.story} to={q3t.at.eq} />,
              options: [
                { id: "add", label: "Add" },
                { id: "sub", label: "Take away" },
              ],
              answer: "sub",
              why: { add: "Leo cuts off a part. Is there more or less now?" },
              showText: "Leo cuts off a part. There is less now. Take away.",
              praise: "Yes! Take away.",
              look: LOOK.cutStart,
              then: [
                {
                  prompt: (
                    <>
                      <A>45</A> − <B>12</B> = ☐
                    </>
                  ),
                  answer: 33,
                  tone: "c",
                  picture: checkPic(q3t.frames, q3t.at.start, q3t.at.answer, ofIds(["dot"])),
                  nudge: "Start at 45. Jump back 1 ten, then 2 ones.",
                  why: { 57: "Leo cuts off a part. The rope gets shorter. Jump back.", 35: "That is 1 ten back. Now jump back 2 ones." },
                  showText: "35, then 34, 33.",
                  praise: "Yes! 33 inches are left.",
                  look: LOOK.cutOnes,
                },
              ],
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="What number is at the dot?"
            answer={70}
            tone="a"
            picture={checkPic(q4.frames, q4.at.ask, q4.at.read, ofIds(["dot"]))}
            nudge="Count the big marks by 10s: 10, 20, 30, …"
            why={{ 7: "Each big mark is 10. Count by 10s.", 60: "Count the big marks again by 10s.", 80: "Count the big marks again by 10s." }}
            showText="10, 20, 30, 40, 50, 60, 70. The dot is at 70."
            praise="Yes! 70."
            look={LOOK.read}
            then={[
              {
                prompt: "Jump back 30. Where do you land?",
                answer: 40,
                tone: "c",
                picture: checkPic(q4.frames, q4.at.read, q4.at.land, ofIds(["dot"])),
                nudge: "Jump back 10 three times: 60, …",
                why: { 100: "Back means to the left.", 67: "Jump back 3 tens, not 3 ones." },
                showText: "60, 50, 40.",
                praise: (
                  <>
                    Yes! 70 − 30 = <C>40</C>.
                  </>
                ),
                look: LOOK.readBack,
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

function NowTry() {
  const [start, setStart] = useState(30);
  const [jump, setJump] = useState(15);
  const [dir, setDir] = useState<"f" | "b">("f");
  const sign = dir === "f" ? 1 : -1;
  // No negative jumps and no going past 0 or 100 (look owed: jumps 0 to 40 only).
  const maxJump = Math.min(40, sign > 0 ? 100 - start : start);
  const j = Math.min(jump, maxJump);
  const frames = useMemo(() => tryJumpFrames(start, j, sign), [start, j, sign]);
  const end = start + sign * j;
  return (
    <div {...lookHereSpot("u3-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick a start and a jump.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Start at" value={start} min={0} max={100} onChange={setStart} tone="a" />
        <Stepper label="Jump" value={j} min={0} max={maxJump} onChange={setJump} tone="b" />
        <Segmented
          label="Way"
          value={dir}
          onChange={setDir}
          options={[
            { id: "f", label: "Forward" },
            { id: "b", label: "Back" },
          ]}
        />
      </div>
      <div style={{ maxWidth: 440 }}>
        <StillFrame frames={frames} k={frames.length - 1} label="Jumps on a number line" />
      </div>
      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
        <>
          <A>{start}</A> {sign > 0 ? "+" : "−"} <B>{j}</B> = <C>{end}</C>
        </>
      </ReadAloud>
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <NowTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <LineCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const LINE_BUCKETS = ["join", "cut", "compare", "startUnknown", "numberLine"] as const;
type Bucket = (typeof LINE_BUCKETS)[number];

const WHO = ["Tia", "Max", "Ana", "Leo", "Mia", "Sam"] as const;
// Round 2 MME2-09: no "a tape" (a tape reads as a video; you don't tie on tape).
const THINGS = ["ribbon", "string", "rope"] as const;
const UNIT = () => pick(["inches", "centimeters"] as const);

const listFrom = (from: number, n: number, sign: 1 | -1) => Array.from({ length: n }, (_, i) => from + sign * (i + 1)).join(", ");

/**
 * The three jump steps every Unit 3 number-line problem shares: start, the
 * tens (land on ☐), the ones (the answer). Show me plays only its own frames.
 */
function jumpSteps(f: Built<LineSteps | "tensEnd">, a: number, b: number, sign: 1 | -1, startHint: string): NumberStep[] {
  const tens = Math.floor(b / 10);
  const ones = b % 10;
  const mid = a + sign * tens * 10;
  const end = a + sign * b;
  const way = sign > 0 ? "Jump" : "Jump back";
  return [
    {
      kind: "number",
      prompt: "Start on the number line at ☐.",
      hint: startHint,
      showMe: `Start at ${a}.`,
      showMeHoldMs: showMs(f.frames, f.at.eq, f.at.start),
      explain: `Start at ${a}.`,
      answer: a,
      tone: "a",
      diagnose: (v) => (v === b && b !== a ? `${b} is the jump. Start at ${a}.` : null),
    },
    {
      kind: "number",
      prompt: (
        <>
          {way} {tens} {tens === 1 ? "ten" : "tens"}. You land on ☐.
        </>
      ),
      // Round 1 MME1-05: with 1 ten the hint can't print the landing number.
      hint: tens > 1 ? `${way} 10, then 10 more: ${a + sign * 10}, …` : `${way} 10 from ${a}.`,
      showMe: `${Array.from({ length: tens }, (_, i) => a + sign * 10 * (i + 1)).join(", ")}.`,
      showMeHoldMs: showMs(f.frames, f.at.split, f.at.tensEnd),
      explain: `${mid}.`,
      answer: mid,
      tone: "b",
      diagnose: (v) => (v === a + sign * tens ? "Jump tens, not ones." : v === a - sign * tens * 10 ? (sign > 0 ? "Jump forward to add." : "Jump back to take away.") : null),
    },
    {
      kind: "number",
      prompt: (
        <>
          {way} {ones} {ones === 1 ? "one" : "ones"}. <A>{a}</A> {sign > 0 ? "+" : "−"} <B>{b}</B> = ☐
        </>
      ),
      hint: ones === 1 ? `Count ${sign > 0 ? "on" : "back"} 1 from ${mid}.` : `Count ${sign > 0 ? "on" : "back"} from ${mid}: ${listFrom(mid, Math.min(2, ones - 1), sign)}, …`,
      showMe: `${listFrom(mid, ones, sign)}.`,
      showMeHoldMs: showMs(f.frames, f.at.tensEnd, f.at.answer),
      explain: `${a} ${sign > 0 ? "+" : "−"} ${b} = ${end}.`,
      answer: end,
      tone: "c",
    },
  ];
}

const plan3 = (f: Built<LineSteps | "tensEnd">) => [
  { from: f.at.eq, to: f.at.start, ring: ofIds(["dot"]) },
  { from: f.at.split, to: f.at.tensEnd, ring: ofIds(["dot"]) },
  { from: f.at.tensEnd, to: f.at.answer, ring: ofIds(["dot"]) },
];

/** b with tens and ones (ones 1–9) so both jump steps happen. */
const withOnes = (draw: () => { a: number; b: number }) => {
  for (;;) {
    const d = draw();
    if (d.b % 10 !== 0) return d;
  }
};

/**
 * Round 1 MMC1-03: join and cut stories start words-first with "Add or take
 * away?" (the student decides the operation), then the jumps. The picture
 * comes in for the jumps, or as help on the first step.
 */
function opFirstVisual(f: Built<LineSteps | "tensEnd">, ring: string[]) {
  const rest = planVisual(f.frames, plan3(f));
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    if (i === 0) {
      if (help?.showMe) return <ShowPlay frames={f.frames} from={f.at.story} to={f.at.eq} />;
      return pointing(help, 0) ? <StillFrame frames={f.frames} k={f.at.story} ring={ofIds(ring)} /> : null;
    }
    return rest(done - 1, help ? { ...help, step: help.step - 1 } : undefined);
  };
}

const opStep = (add: boolean, thing: string) =>
  choice(
    {
      prompt: "Add or take away?",
      hint: `Does the ${thing} get longer or shorter?`,
      explain: add ? `The ${thing} gets longer. Add.` : `The ${thing} gets shorter. Take away.`,
    },
    add ? "Add" : "Take away",
    [add ? "Take away" : "Add"]
  );

function joinProblem(): Problem {
  const { a, b } = withOnes(joinDraw);
  const who = pick(WHO);
  const thing = pick(THINGS);
  const unit = UNIT();
  const story = (
    <>
      {who} has <A>{a}</A> {unit} of {thing}. {who} gets <B>{b}</B> more.
    </>
  );
  const f = joinFrames(a, b, story, unit);
  const words = pick([
    <>
      {who} has <A>{a}</A> {unit} of {thing}. {who} gets <B>{b}</B> more. How long is it now?
    </>,
    <>
      {who} has <A>{a}</A> {unit} of {thing}. {who} ties on <B>{b}</B> more {unit}. How long is it now?
    </>,
    <>
      A {thing} is <A>{a}</A> {unit} long. {who} adds <B>{b}</B> {unit} to it. How long is it now?
    </>,
  ]);
  return {
    title: "Length story", // Round 1 MMC1-03: a neutral title, so it does not say Add.
    bucket: "join",
    story: words,
    visual: opFirstVisual(f, ["ba", "bb"]),
    steps: [opStep(true, thing), ...jumpSteps(f, a, b, 1, `Start at the number ${who} has.`)],
    wrapUp: (
      <>
        {a} + {b} = <C>{a + b}</C>. Now it is {a + b} {unit}.
      </>
    ),
  };
}

function cutProblem(): Problem {
  const { a, b } = withOnes(cutDraw);
  const who = pick(WHO);
  const thing = pick(THINGS);
  const unit = UNIT();
  const f = cutFrames(a, b, who, thing, unit);
  const verb = pick(["cuts off", "uses", "gives away"] as const);
  return {
    title: "Length story", // Round 1 MMC1-03: a neutral title, so it does not say Take away.
    bucket: "cut",
    story: (
      <>
        A {thing} is <A>{a}</A> {unit} long. {who} {verb} <B>{b}</B> {unit}. How much is left?
      </>
    ),
    visual: opFirstVisual(f, ["ba"]),
    steps: [opStep(false, thing), ...jumpSteps(f, a, b, -1, `Start at the whole ${thing}.`)],
    wrapUp: (
      <>
        {a} − {b} = <C>{a - b}</C>. {a - b} {unit} are left.
      </>
    ),
  };
}

function compareProblem(): Problem {
  const { a, b } = withOnes(cutDraw);
  const unit = UNIT();
  const [na, nb] = pick([
    ["rope", "string"],
    ["ribbon", "tape"],
    ["red ribbon", "blue ribbon"],
  ] as const);
  const f = compareFrames(a, b, na, nb, unit);
  const words = Math.random() < 0.5;
  const story = (
    <>
      The {na} is <A>{a}</A> {unit}. The {nb} is <B>{b}</B> {unit}. How much longer is the {na}?
    </>
  );
  if (words) {
    // Words first, as on the Test: pick the number sentence, then find it.
    const last = jumpSteps(f, a, b, -1, "")[2];
    const addOn = Math.random() < 0.5;
    const right = addOn ? `${b} + ☐ = ${a}` : `${a} − ${b} = ☐`;
    return {
      title: "How much longer?",
      bucket: "compare",
      story,
      visual: wordFirst(planVisual(f.frames, [{ from: f.at.story, to: f.at.eq, ring: ofIds(["ex"]) }, { from: f.at.start, to: f.at.answer, ring: ofIds(["dot"]) }]), 2),
      steps: [
        // Round 1 MMC1-03: the right sentence is a minus one OR an add-on one (both find it).
        choice(
          { prompt: "Which number sentence finds it?", hint: "Start with the longer one. Take away the shorter one. Or count on from the shorter one.", explain: `${a} − ${b} = ☐ and ${b} + ☐ = ${a} both find it.` },
          right,
          [`${a} + ${b} = ☐`, `${b} − ${a} = ☐`]
        ),
        {
          ...last,
          prompt: <>{right}</>,
          // Round 2 MME2-10: an add-on sentence gets count-on words, not "Jump back".
          hint: addOn ? `Start at ${b}. Count on to ${a}: the tens, then the ones.` : `Start at ${a}. Jump back ${tensWord(Math.floor(b / 10))}, then ${onesWord(b % 10)}.`,
          showMe: addOn ? `${b} + ${a - b} = ${a}.` : `Jump back the tens, then the ones: ${a - b}.`,
          showMeHoldMs: showMs(f.frames, f.at.start, f.at.answer),
          // Round 3 MME3-07: the explain and wrap-up keep the sentence the student solved.
          explain: addOn ? `${b} + ${a - b} = ${a}.` : `${a} − ${b} = ${a - b}.`,
          diagnose: (v: number) => (v === a + b ? "Do not add. Start with the longer one. Take away the shorter one." : null),
        },
      ],
      wrapUp: (
        <>
          {addOn ? (
            <>
              {b} + <C>{a - b}</C> = {a}.
            </>
          ) : (
            <>
              {a} − {b} = <C>{a - b}</C>.
            </>
          )}{" "}
          The {na} is {a - b} {unit} longer.
        </>
      ),
    };
  }
  return {
    title: "How much longer?",
    bucket: "compare",
    story,
    visual: planVisual(f.frames, plan3(f)),
    steps: jumpSteps(f, a, b, -1, "Start at the longer one."),
    wrapUp: (
      <>
        {a} − {b} = <C>{a - b}</C>. The {na} is {a - b} {unit} longer.
      </>
    ),
  };
}

/**
 * "What was there first?" (round 1 MMC1-03 / MMC1-17 / MME1-07): the question
 * comes first, then "Add or take away?". Add half the time (used and left make
 * the whole), take away the other half: a start-unknown where she got more
 * ("Now she has 42"), or a change-unknown ("How much did she get?").
 */
function startUnknownProblem(): Problem {
  const who = pick(["Zoe", "Mia", "Ana", "Tia"] as const);
  const unit = UNIT();
  const kind = Math.random() < 0.5 ? "usedLeft" : pick(["gotNow", "hadNow"] as const);
  if (kind === "usedLeft") {
    const used = randInt(12, 29);
    let left = randInt(11, 99 - used);
    // Round 3 MMC3-08: the two parts are never the same (then a given number would be an answer too).
    while (left === used) left = randInt(11, 99 - used);
    const f = startUnknownFrames(left, used, who, unit);
    const total = left + used;
    return {
      title: "What was there first?",
      bucket: "startUnknown",
      story: (
        <>
          {who} had some ribbon. She used <B>{used}</B> {unit}. <A>{left}</A> {unit} are left.
        </>
      ),
      // Words first: the picture would give away the operation.
      visual: wordFirst(planVisual(f.frames, [{ from: f.at.parts, to: f.at.eq, ring: ofIds(["q"]) }, { from: f.at.start, to: f.at.answer, ring: ofIds(["dot"]) }]), 2),
      steps: [
        choice(
          { prompt: "How much did she have at first? Add or take away?", hint: "The part left and the part used make the whole ribbon.", explain: "Put the parts back together. Add." },
          "Add",
          ["Take away"]
        ),
        {
          kind: "number",
          prompt: (
            <>
              <A>{left}</A> + <B>{used}</B> = ☐
            </>
          ),
          hint: `Start at ${left}. Jump the tens of ${used}, then the ones.`,
          showMe: `${left} + ${used} = ${total}.`,
          showMeHoldMs: showMs(f.frames, f.at.start, f.at.answer),
          explain: `${left} + ${used} = ${total}.`,
          answer: total,
          tone: "c",
          diagnose: (v) => (v === Math.abs(left - used) ? "Do not take away. She had more at first. Add." : null),
        },
      ],
      wrapUp: `She had ${total} ${unit} at first.`,
    };
  }
  // Take away: the whole now and one part are known.
  const known = randInt(12, 29);
  let other = randInt(11, 99 - known);
  // Round 3 MMC3-08: never "had 24, now 48" (the answer would be the given number).
  while (other === known) other = randInt(11, 99 - known);
  const whole = known + other;
  const got = kind === "gotNow";
  const ask = got ? "How much did she have at first?" : "How much did she get?";
  const f = missingPartFrames(whole, got ? known : other, "", {
    unknownFirst: got,
    knownLabel: got ? "more" : "at first",
    unit,
    answerCap: got ? `She had ${other} ${unit} at first.` : `She got ${known} ${unit}.`,
  });
  const k = got ? known : other;
  const ans = whole - k;
  return {
    // Round 2 MME2-08: the title asks what the story asks.
    title: got ? "What was there first?" : "How much did she get?",
    bucket: "startUnknown",
    story: got ? (
      <>
        {who} had some ribbon. She got <B>{known}</B> more {unit}. Now she has <A>{whole}</A> {unit}.
      </>
    ) : (
      <>
        {who} had <B>{other}</B> {unit} of ribbon. She got some more. Now she has <A>{whole}</A> {unit}.
      </>
    ),
    visual: wordFirst(planVisual(f.frames, [{ from: f.at.parts, to: f.at.eq, ring: ofIds(["q"]) }, { from: f.at.start, to: f.at.answer, ring: ofIds(["dot"]) }]), 2),
    steps: [
      choice(
        { prompt: `${ask} Add or take away?`, hint: `${whole} is the whole ribbon now. Is the part you want more or less than ${whole}?`, explain: `Take the part you know away from the whole: ${whole} − ${k}.` },
        "Take away",
        ["Add"]
      ),
      {
        kind: "number",
        prompt: (
          <>
            <A>{whole}</A> − <B>{k}</B> = ☐
          </>
        ),
        hint: `Start at ${whole}. Jump back the tens of ${k}, then the ones. Or count on from ${k} to ${whole}.`,
        showMe: `${whole} − ${k} = ${ans}.`,
        showMeHoldMs: showMs(f.frames, f.at.start, f.at.answer),
        explain: `${whole} − ${k} = ${ans}.`,
        answer: ans,
        tone: "c",
        diagnose: (v) => (v === whole + k ? `Do not add. ${whole} is the whole ribbon now. Take away the part you know.` : null),
      },
    ],
    wrapUp: got ? `She had ${ans} ${unit} at first. ${ans} + ${k} = ${whole}.` : `She got ${ans} ${unit}. ${k} + ${ans} = ${whole}.`,
  };
}

function numberLineProblem(): Problem {
  // Round 1 MMC1-16: the dot is on a ten or on a five; the jump back may have a 5.
  const { at, back } = readLineDraw();
  const f = readLineFrames(at, back);
  const tens = Math.floor(at / 10);
  const hops = [...Array.from({ length: Math.floor(back / 10) }, () => 10), ...(back % 10 ? [back % 10] : [])];
  const lands = hops.reduce<number[]>((acc, h) => [...acc, (acc[acc.length - 1] ?? at) - h], []);
  return {
    title: "Read the number line",
    bucket: "numberLine",
    story: <>Each big mark is 10 more.</>,
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.read, ring: ofIds(["dot"]) },
      { from: f.at.read, to: f.at.land, ring: ofIds(["dot"]) },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "What number is at the dot?",
        hint: at % 10 === 5 ? "Count the big marks by 10s. The small mark is halfway: 5 more." : "Count the big marks by 10s, from 0 to the dot.",
        showMe: `${Array.from({ length: tens }, (_, i) => (i + 1) * 10).join(", ")}${at % 10 === 5 ? `, and 5 more` : ""}. The dot is at ${at}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.read),
        explain: `${at}.`,
        answer: at,
        tone: "a",
        diagnose: (v) => (v === tens ? "Each big mark is 10. Count by 10s." : at % 10 === 5 && v === tens * 10 ? "The dot is past that ten. The small mark is 5 more." : null),
      },
      {
        kind: "number",
        prompt: `Jump back ${back}. Where do you land?`,
        hint: lands.length > 1 ? `Jump back 10 at a time: ${at - 10}, …` : `Jump back ${back} from ${at}.`,
        showMe: `${lands.join(", ")}.`,
        showMeHoldMs: showMs(f.frames, f.at.read, f.at.land),
        explain: `${at} − ${back} = ${at - back}.`,
        answer: at - back,
        tone: "c",
        diagnose: (v) => (v === at + back ? "Back means to the left." : null),
      },
    ],
    wrapUp: (
      <>
        {at} − {back} = <C>{at - back}</C>.
      </>
    ),
  };
}

export function lineProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...LINE_BUCKETS]);
  if (bucket === "join") return joinProblem();
  if (bucket === "cut") return cutProblem();
  if (bucket === "compare") return compareProblem();
  if (bucket === "startUnknown") return startUnknownProblem();
  return numberLineProblem();
}

export const lengthWordProblemsNumberLine: Unit = {
  id: "lengthWordProblemsNumberLine",
  title: "Length Stories and the Number Line",
  goal: "Add and take away lengths. Jump the tens, then the ones, on a number line.",
  standard: "2.MD.5, 2.MD.6",
  keyIdea: (
    <>
      <p>Start at the number you know. Jump the tens, then the ones.</p>
      <p>Cut off: jump back. Need the whole? Put the parts together. Need a part? Take away the part you know.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    // Round 2 MMC2-15: neutral labels, so the menu doesn't answer "Add or take away?".
    { label: "Length story 1", make: joinProblem, buckets: ["join"] },
    { label: "Length story 2", make: cutProblem, buckets: ["cut"] },
    { label: "How much longer?", make: compareProblem, buckets: ["compare"] },
    { label: "What was there first?", make: startUnknownProblem, buckets: ["startUnknown"] },
    { label: "Read the number line", make: numberLineProblem, buckets: ["numberLine"] },
  ],
  requiredBuckets: [...LINE_BUCKETS],
  test: lengthWordProblemsNumberLineTest,
};
