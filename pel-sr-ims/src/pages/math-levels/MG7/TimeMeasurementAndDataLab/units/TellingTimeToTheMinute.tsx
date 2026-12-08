import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts } from "../../../shared/anim/StepCheck";
import { pick } from "../../../shared/lib/math";
import { customStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { A, B, C, TimeSay, list, timeText, upto, hr12, plural } from "../diagrams/kit";
import { readFrames, setFrames } from "../diagrams/timeScenes";
import { SetClockCheck, SetClockInput } from "../diagrams/SetClock";
import { InSlot, ToolSlot, makeSlot } from "../../../shared/anim/FractionTools";
import { YES_NO, num, rnd, still, timeStep, yn } from "./common";
import { tellingTimeToTheMinuteTest } from "./TellingTimeToTheMinuteTest";

// ============================================================================
// Unit 1 · Telling Time to the Minute (3.MD.1), rebuilt 2026-12-06 from the
// mockup and decisions-2026-12-06.md (Mr. Lee away; Claude's calls).
// Count by 5s to the last number the minute hand has passed (or "the 6 is
// 30"), then count on by 1s (decision 5). The hour hand near the next number
// is still this hour. Blue = hour hand, orange = minute hand, violet = answer.
// ============================================================================

const LOOK = {
  fives: { target: "u1-fives", label: "Watch: 4:23, count by 5s", say: "Look here. Count by 5s to the last number the minute hand passed." },
  ones: { target: "u1-ones", label: "Watch: 4:23, count on by 1s", say: "Look here. Then count on by 1s on the small marks." },
  six: { target: "u1-six", label: "Watch: 2:58, the 6 is 30", say: "Look here. The 6 is 30. Count on from there." },
  hour: { target: "u1-hour", label: "Watch: 2:58, the hour hand", say: "Look here. The hour hand is near 3, but not there yet." },
  // An hour hand BETWEEN two numbers is modeled by the LEFT example, 4:23 (Mr. Lee 2026-12-07: Look here goes to the matching example).
  hourBetween: { target: "u1-hour-between", label: "Watch: 4:23, the hour hand", say: "Look here. The hour hand is between 4 and 5. The hour is 4." },
  until: { target: "u1-until", label: "Watch: 2:58, 58 + 2 = 60", say: "Look here. An hour is 60 minutes. 58 plus what makes 60?" },
  set: { target: "u1-set", label: "Watch: Set the hands", say: "Look here. Turn the minute hand. Count by 5s, then 1s." },
};

function Watch() {
  const ex = useMemo(() => ({ a: readFrames(4, 23), b: readFrames(2, 58, { six: true, until: true, after: 2 }), c: setFrames(9, 14) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="4:23 and 2:58"
      examples={[
        { id: "a", label: "4:23", frames: ex.a.frames, spot: LOOK.fives.target, lookFrom: ex.a.at.fives, moreSpots: [{ spot: LOOK.ones.target, lookFrom: ex.a.at.ones }, { spot: LOOK.hourBetween.target, lookFrom: ex.a.at.hour }] },
        { id: "b", label: "2:58", frames: ex.b.frames, spot: LOOK.six.target, lookFrom: ex.b.at.fives, moreSpots: [{ spot: LOOK.hour.target, lookFrom: ex.b.at.hour }, { spot: LOOK.until.target, lookFrom: ex.b.at.make60 }] },
        { id: "c", label: "Set the hands", frames: ex.c.frames, spot: LOOK.set.target, lookFrom: ex.c.at.fives },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions, one at a time. 8 of 10 answers typed.
// ============================================================================

const clockRing = idStarts("clk", "f", "d");

function ClockCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => readFrames(4, 35), []);
  const q2 = useMemo(() => readFrames(9, 37), []);
  const q3 = useMemo(() => readFrames(7, 56, { six: true, until: true }), []);
  const q4 = useMemo(() => setFrames(11, 8), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <B>minutes</B> past the hour?
              </>
            }
            answer={35}
            tone="b"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.minutes, ring: clockRing }, { label: "A clock" })}
            nudge="Count by 5s to the minute hand: 5, 10, 15 …"
            why={{ 7: "7 is the number the minute hand is on. Count by 5s to it.", 4: "4 is the hour. The long hand shows the minutes." }}
            showText="Count by 5s: 5, 10, 15, 20, 25, 30, 35. 35 minutes."
            praise={
              <>
                Yes! <B>35 minutes</B>.
              </>
            }
            look={LOOK.fives}
            then={[
              {
                prompt: "What time is it? Hour first, then minutes.",
                answer: "4:35",
                time: true,
                picture: checkPic(q1.frames, { ask: q1.at.minutes, from: q1.at.minutes, to: q1.at.time, ring: clockRing }, { label: "A clock" }),
                nudge: "The short hour hand is between 4 and 5. The hour is 4.",
                why: { "5:35": "The hour hand is not at 5 yet. The hour is 4.", "35:04": "The hour goes first." },
                showText: "The hour hand is between 4 and 5. The hour is 4. It is 4:35.",
                praise: (
                  <>
                    Yes! It is <TimeSay h={4} m={35} />.
                  </>
                ),
                look: LOOK.hourBetween,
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
                Count by 5s to the last number the <B>minute hand</B> passed. How many minutes is that?
              </>
            }
            answer={35}
            tone="b"
            picture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.fives, ring: clockRing }, { label: "A clock" })}
            nudge="The minute hand is past the 7. Count by 5s to the 7."
            why={{ 7: "7 is the number on the clock. Count by 5s to it: how many minutes?", 40: "40 is the 8. The minute hand is not at the 8 yet." }}
            showText="Count by 5s: 5, 10, 15, 20, 25, 30, 35. Stop at 35."
            praise={
              <>
                Yes! The 7 is <B>35</B>.
              </>
            }
            look={LOOK.fives}
            then={[
              {
                prompt: (
                  <>
                    Count on by 1s. How many <B>minutes</B>?
                  </>
                ),
                answer: 37,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.fives, from: q2.at.fives, to: q2.at.ones, ring: clockRing }, { label: "A clock" }),
                nudge: "Start at 35. Count the small marks: 36, 37 …",
                why: { 40: "40 is the 8. The minute hand is not at the 8 yet.", 35: "Count on the small marks past the 7.", 38: "Start at 35 and count each small mark once." },
                showText: "35, then 36, 37. 37 minutes.",
                praise: (
                  <>
                    Yes! <B>37 minutes</B>.
                  </>
                ),
                look: LOOK.ones,
              },
              {
                prompt: "What time is it? Hour first, then minutes.",
                answer: "9:37",
                time: true,
                picture: checkPic(q2.frames, { ask: q2.at.ones, from: q2.at.minutes, to: q2.at.time, ring: clockRing }, { label: "A clock" }),
                nudge: "The short hour hand is between 9 and 10. The hour is 9.",
                why: { "10:37": "The hour hand is not at 10 yet. The hour is 9.", "37:09": "The hour goes first." },
                showText: "The hour hand is between 9 and 10. It is 9:37.",
                praise: (
                  <>
                    Yes! It is <TimeSay h={9} m={37} />.
                  </>
                ),
                look: LOOK.hourBetween,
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
                How many <B>minutes</B> past the hour?
              </>
            }
            answer={56}
            tone="b"
            picture={checkPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.ones, ring: clockRing }, { label: "A clock" })}
            nudge="The 6 is 30. Count on by 5s to the 11, then by 1s."
            why={{ 11: "11 is the number the minute hand is past. Count by 5s to it.", 55: "55 is the 11. Count on by 1s on the small marks.", 60: "The minute hand is not on the 12 yet." }}
            showText="The 6 is 30. 35, 40, 45, 50, 55. Then 56. 56 minutes."
            praise={
              <>
                Yes! <B>56 minutes</B>.
              </>
            }
            look={LOOK.six}
            then={[
              {
                prompt: (
                  <>
                    The <A>hour hand</A> is near 8. Is it 8 o'clock yet?
                  </>
                ),
                answer: "no",
                options: YES_NO,
                picture: checkPic(q3.frames, { ask: q3.at.minutes, from: q3.at.minutes, to: q3.at.hour, ring: idStarts("clk") }, { label: "A clock" }),
                nudge: "Is the minute hand on the 12?",
                why: { yes: "The minute hand is not on the 12 yet. It is not 8 o'clock." },
                showText: "The hour hand is near 8, but not there yet. It is still 7.",
                praise: "Right! Not yet. The hour is still 7.",
                look: LOOK.hour,
              },
              {
                prompt: (
                  <>
                    How many <C>more minutes</C> until 8:00? An hour is 60 minutes.
                  </>
                ),
                answer: 4,
                tone: "c",
                // "56 + ☐ = 60" is not printed: it shows under the clock after a miss (Mr. Lee 2026-12-08, B1).
                picture: checkPic(q3.frames, { ask: q3.at.hour, hint: q3.at.make60, from: q3.at.make60, to: q3.at.until, ring: clockRing }, { label: "A clock" }),
                nudge: "An hour is 60 minutes. 56 + ☐ = 60.",
                why: { 56: "56 is the minutes now. 56 + ☐ = 60.", 60: "60 is the whole hour. 56 + ☐ = 60.", 5: "56 + 5 = 61. That is past 60.", 3: "56 + 3 = 59. Not 60 yet." },
                showText: "56 + 4 = 60. 4 more minutes.",
                praise: (
                  <>
                    Yes! <C>4 more minutes</C>.
                  </>
                ),
                look: LOOK.until,
              },
              {
                prompt: "What time is it now? Hour first, then minutes.",
                answer: "7:56",
                time: true,
                picture: checkPic(q3.frames, { ask: q3.at.until, from: q3.at.until, to: q3.at.time, ring: clockRing }, { label: "A clock" }),
                nudge: "It is not 8 yet. The hour is 7.",
                why: { "8:56": "The hour hand is not at 8 yet. The hour is still 7.", "8:04": "It is 4 minutes BEFORE 8, not after. The hour is 7." },
                showText: "The hour is still 7. It is 7:56.",
                praise: (
                  <>
                    Yes! It is <TimeSay h={7} m={56} />.
                  </>
                ),
                look: LOOK.hour,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <SetClockCheck
            n={4}
            h={11}
            m={8}
            frames={q4.frames}
            from={q4.at.ask}
            to={q4.at.hour}
            look={LOOK.set}
            showText="Start at 11:00. Tap + 5 once: 5. Then tap + 1: 6, 7, 8."
            praise={
              <>
                Yes! <TimeSay h={11} m={8} />. The hour hand is just past 11.
              </>
            }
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
      {(introActive || showCheck) && <ClockCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const CLOCK_BUCKETS = ["on-five", "off-five", "near-hour", "set-hands"] as const;
type Bucket = (typeof CLOCK_BUCKETS)[number];

/** A minute that is not a multiple of 5 (a, b inclusive). */
const offFive = (a: number, b: number) => {
  let m = rnd(a, b);
  while (m % 5 === 0) m = rnd(a, b);
  return m;
};

function minutesStep(m: number, f: ReturnType<typeof readFrames>, six = false) {
  const k = Math.floor(m / 5);
  return num(m, {
    prompt: (
      <>
        How many <B>minutes</B> past the hour?
      </>
    ),
    hint: k === 0 ? "The minute hand is just past the 12. Count the small marks." : six && k >= 6 ? "The 6 is 30. Count on by 5s, then by 1s." : m % 5 ? "Count by 5s to the last number the minute hand passed. Then count on by 1s." : "Count by 5s to the minute hand.",
    showMe: k === 0 ? `Count the small marks: ${list(upto(1, m))}.` : m % 5 ? `${list(upto(5, k))}. Then ${list(upto(1, m - 5 * k, 5 * k))}.` : `Count by 5s: ${list(upto(5, k))}.`,
    showMeHoldMs: showMs(f.frames, f.at.ask, f.at.minutes),
    explain: `${m} ${plural(m, "minute", "minutes")}.`,
    tone: "b",
    diagnose: (v) => (v === k && k > 0 ? `${k} is the number the minute hand is ${m % 5 ? "past" : "on"}. Count by 5s.` : v === 5 * (k + 1) && m % 5 ? `${v} is the next number. The minute hand is not there yet.` : null),
  });
}

/** Read a time on a 5 (Unit 1 warm-up; the minute hand on a number). */
function onFiveProblem(): Problem {
  const h = rnd(1, 12);
  const m = 5 * rnd(1, 11);
  const f = readFrames(h, m, { six: m >= 35 });
  return {
    title: "Read the clock",
    bucket: "on-five",
    story: <>What time does the clock show?</>,
    visual: planVisual(f.frames, [
      { ask: f.at.ask, from: f.at.ask, to: f.at.minutes, ring: clockRing },
      { ask: f.at.minutes, from: f.at.minutes, to: f.at.time, ring: clockRing },
    ], { label: "A clock" }),
    steps: [
      minutesStep(m, f, m >= 35),
      timeStep(h, m, { prompt: "What time is it? Hour first, then minutes.", hint: m >= 40 ? `The hour hand is near ${hr12(h + 1)}, but not there yet.` : "Which number did the short hour hand pass last?", showMe: `The hour is ${h}. It is ${timeText(h, m)}.`, showMeHoldMs: showMs(f.frames, f.at.minutes, f.at.time) }),
    ],
    wrapUp: (
      <>
        It is <TimeSay h={h} m={m} />.
      </>
    ),
  };
}

/** Read a time to the minute: stop number, minutes, time. 3 in 10 are words first (as on the Test). */
function offFiveProblem(): Problem {
  const h = rnd(1, 12);
  const m = offFive(6, 44);
  const k = Math.floor(m / 5);
  const words = Math.random() < 0.3;
  const f = readFrames(h, m);
  return {
    title: "Read to the minute",
    bucket: "off-five",
    story: words ? (
      <>
        The minute hand is {m - 5 * k} small {m - 5 * k === 1 ? "mark" : "marks"} past the {k}. The hour hand is {m <= 15 ? `just past ${h}` : `between ${h} and ${hr12(h + 1)}`}.
      </>
    ) : (
      <>What time does the clock show?</>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.fives, ring: clockRing },
        { ask: f.at.fives, from: f.at.fives, to: f.at.minutes, ring: clockRing },
        { ask: f.at.minutes, from: f.at.minutes, to: f.at.time, ring: clockRing },
      ],
      { words, label: "A clock" }
    ),
    steps: [
      num(5 * k, {
        prompt: (
          <>
            Count by 5s to the {k}. How many minutes is that?
          </>
        ),
        hint: `Say the 5s: 5, 10, 15 … Stop at the ${k}.`,
        showMe: `Count by 5s: ${list(upto(5, k))}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.fives),
        explain: `The ${k} is ${5 * k}.`,
        tone: "b",
        diagnose: (v) => (v === k ? `${k} is the number on the clock. Count by 5s to it: how many minutes?` : v === 5 * (k + 1) ? "That is the next number. Stop at the last one the hand passed." : null),
      }),
      num(m, {
        prompt: (
          <>
            Count on by 1s. How many <B>minutes</B>?
          </>
        ),
        hint: `Start at ${5 * k}. Count the small marks.`,
        showMe: `${5 * k}, then ${list(upto(1, m - 5 * k, 5 * k))}.`,
        showMeHoldMs: showMs(f.frames, f.at.fives, f.at.minutes),
        explain: `${m} ${plural(m, "minute", "minutes")}.`,
        tone: "b",
        diagnose: (v) => (v === 5 * (k + 1) ? "That is the next number. Count the small marks past the last one." : v === m + 1 ? "Start at the last number. Count each small mark once." : null),
      }),
      timeStep(h, m, { prompt: "What time is it? Hour first, then minutes.", hint: "Which number did the short hour hand pass last?", showMe: `The hour is ${h}. It is ${timeText(h, m)}.`, showMeHoldMs: showMs(f.frames, f.at.minutes, f.at.time) }),
    ],
    wrapUp: (
      <>
        It is <TimeSay h={h} m={m} />.
      </>
    ),
  };
}

/**
 * Near the hour: "Is it N o'clock yet?" (Yes half the time: just past N; No:
 * just before N), then how many minutes until N:00 (No only), then the time.
 * On Yes the minutes after N:00 are step 1's answer again, so that step is left
 * out (round 2, C2-30).
 */
function nearHourProblem(): Problem {
  const yes = Math.random() < 0.5;
  const N = rnd(1, 12);
  const h = yes ? N : hr12(N - 1);
  const m = yes ? rnd(1, 9) : rnd(46, 59);
  const f = readFrames(h, m, { six: !yes, until: !yes });
  const gap = yes ? m : 60 - m;
  return {
    title: "Near the hour",
    bucket: "near-hour",
    story: (
      <>
        The <A>hour hand</A> is near {N}.
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.minutes, ring: clockRing },
        { ask: f.at.minutes, from: f.at.minutes, to: f.at.hour, ring: idStarts("clk"), playOnMiss: true },
        // No side: make 60 (m + ☐ = 60, the jump to the 12) while the box still shows "☐:mm", then the time
        // (round 3, C3-40; make 60 is the main way, Mr. Lee 2026-12-07).
        ...(yes ? [] : [{ ask: f.at.hour, hint: f.at.make60, from: f.at.make60, to: f.at.until, ring: clockRing }]),
        { ask: yes ? f.at.hour : f.at.until, from: yes ? f.at.hour : f.at.until, to: f.at.time, ring: clockRing },
      ],
      { label: "A clock" }
    ),
    steps: [
      minutesStep(m, f, !yes),
      {
        ...yn(
          yes,
          <>
            Is it past {N} o'clock?
          </>,
          yes ? `Yes. The minute hand went past the 12. It is past ${N} o'clock.` : `Right! Not yet. The minute hand is not at the 12 yet. The hour is still ${h}.`,
          "Is the minute hand past the 12?"
        ),
        showMe: yes ? `The minute hand is just past the 12. It is past ${N}.` : `The hour hand is near ${N}, but not there yet.`,
        showMeHoldMs: showMs(f.frames, f.at.minutes, f.at.hour),
      },
      ...(yes
        ? []
        : [
            num(gap, {
              prompt: (
                <>
                  How many <C>more minutes</C> until {N}:00? An hour is 60 minutes.
                </>
              ),
              hint: `${m} + ☐ = 60. What do you add to ${m} to make 60?`,
              showMe: `${m} + ${gap} = 60.`,
              showMeHoldMs: showMs(f.frames, f.at.make60, f.at.until),
              explain: `${m} + ${gap} = 60. ${gap} more ${plural(gap, "minute", "minutes")} until ${N}:00.`,
              tone: "c",
              diagnose: (v) =>
                v === m ? `${m} is the minutes now. ${m} + ☐ = 60.` : v === 60 ? `60 is the whole hour. ${m} + ☐ = 60.` : v > gap && v < 60 ? `${m} + ${v} = ${m + v}. That is past 60.` : v < gap && v > 0 ? `${m} + ${v} = ${m + v}. Not 60 yet.` : null,
            }),
          ]),
      timeStep(h, m, {
        prompt: "What time is it? Hour first, then minutes.",
        hint: yes ? `It is past ${N} o'clock. The hour is ${N}.` : `It is not ${N} yet. The hour is ${h}.`,
        showMe: `It is ${timeText(h, m)}.`,
        showMeHoldMs: showMs(f.frames, yes ? f.at.hour : f.at.until, f.at.time),
      }),
    ],
    wrapUp: (
      <>
        It is <TimeSay h={h} m={m} />.
      </>
    ),
  };
}

/** Set the hands to a time (start at 12:00), then say where the minute hand is. */
function setHandsProblem(): Problem {
  const h = rnd(1, 12);
  // Always past the 1 or later: "just past which number?" is never the 12 (C1-01; a clock has no 0).
  const m = pick([offFive(6, 29), offFive(31, 57)]);
  const k = Math.floor(m / 5);
  const f = setFrames(h, m);
  // The clock to turn sits in the picture box while step 1 is open (shared slot, as MG6 Fractions does).
  const slot = makeSlot();
  const pics = planVisual(
    f.frames,
    [
      { ask: f.at.ask, from: f.at.ask, to: f.at.hour },
      { ask: f.at.hour, from: f.at.ask, to: f.at.fives },
    ],
    { words: true, label: "A clock" }
  );
  return {
    title: "Set the hands",
    bucket: "set-hands",
    story: (
      <>
        Show <b>{timeText(h, m)}</b> on the clock.
      </>
    ),
    visual: (done, help) =>
      done === 0 ? (
        <>
          {pics(done, help)}
          <ToolSlot key="tap" slot={slot} />
        </>
      ) : (
        pics(done, help)
      ),
    steps: [
      customStep(
        {
          prompt: (
            <>
              Tap the buttons to show {timeText(h, m)}. Then tap Check.
            </>
          ),
          // The clock starts at 12:00, so at 12 there is no hour to tap (round 2, E2-39).
          hint: h === 12 ? `The hour hand is on 12 already. Tap + 5 to count by 5s to ${5 * k}. Then tap + 1.` : `Tap + 1 hour to get to ${h}. Then tap + 5 to count by 5s to ${5 * k}. Then tap + 1.`,
          showMe: `Go to ${h}:00. Count by 5s to ${5 * k}. Then on by 1s to ${m}.`,
          showMeHoldMs: showMs(f.frames, f.at.ask, f.at.hour),
          explain: `The clock shows ${timeText(h, m)}.`,
        },
        (onDone, onWrong) => (
          <InSlot slot={slot}>
            <SetClockInput h={h} m={m} onDone={onDone} onWrong={onWrong} />
          </InSlot>
        ),
        timeText(h, m)
      ),
      num(k, {
        prompt: (
          <>
            Which number is the <B>minute hand</B> just past?
          </>
        ),
        hint: `Count by 5s: which number is ${5 * k}?`,
        showMe: `${list(upto(5, k))}. ${5 * k} is the ${k}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.fives),
        explain: `The ${k} is ${5 * k}. ${m} is just past it.`,
        tone: "b",
        diagnose: (v) => (v === 5 * k ? `${5 * k} minutes is the number ${k} on the clock.` : v === k + 1 ? "That is the next number. The hand is not there yet." : null),
      }),
    ],
    wrapUp: (
      <>
        <TimeSay h={h} m={m} />: the minute hand is just past the {k}.
      </>
    ),
  };
}

export function clockProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...CLOCK_BUCKETS]);
  if (bucket === "on-five") return onFiveProblem();
  if (bucket === "near-hour") return nearHourProblem();
  if (bucket === "set-hands") return setHandsProblem();
  return offFiveProblem();
}

function Preview() {
  const f = useMemo(() => readFrames(4, 23), []);
  return <div className="tmd-preview">{still(f.frames, f.at.time, "A clock that shows 4:23")}</div>;
}

export const tellingTimeToTheMinute: Unit = {
  id: "tellingTimeToTheMinute",
  title: "Telling Time to the Minute",
  goal: "Read a clock to the minute. Set the hands to a time.",
  standard: "3.MD.1",
  keyIdea: (
    <>
      <p>
        Count by 5s to the last number the <B>minute hand</B> passed. Then count on by 1s on the small marks.
      </p>
      <p>
        The <A>hour hand</A> tells the hour. It may be near the next number. It is still this hour until the minute hand gets to 12.
      </p>
      <p>
        An hour is 60 minutes. To find the minutes until the next hour, make 60: minutes now + ☐ = 60.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Read the clock", make: () => onFiveProblem(), buckets: ["on-five"] },
    { label: "Read to the minute", make: () => offFiveProblem(), buckets: ["off-five"] },
    { label: "Near the hour", make: () => nearHourProblem(), buckets: ["near-hour"] },
    { label: "Set the hands", make: () => setHandsProblem(), buckets: ["set-hands"] },
  ],
  requiredBuckets: [...CLOCK_BUCKETS],
  test: tellingTimeToTheMinuteTest,
};
