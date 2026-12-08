import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts, Show, Still } from "../../../shared/anim/StepCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { A, B, C, tText, hr12 } from "../diagrams/kit";
import { hourFrames, lineFrames } from "../diagrams/timeScenes";
import { asNumbers, crossPair, longPair, samePair, hm, num, still, timeStep } from "./common";
import { elapsedTimeAndIntervalsTest } from "./ElapsedTimeAndIntervalsTest";

// ============================================================================
// Unit 2 · Get to the Hour (was "How Much Time Passed"; elapsed time, 3.MD.1), rebuilt
// 2026-12-06 (Claude's calls, Mr. Lee away). A time line in every Watch,
// Check and Show me (decision 4): start at the time you know, jump to the next
// hour, then jump the rest. 1 hour = 60 minutes, not 100.
// Blue = the times we know, orange = the jumps, violet = the answer.
// ============================================================================

const LOOK = {
  hour: { target: "u2-hour", label: "Watch: When does it end? Jump to the hour.", say: "Look here. Jump to the next hour first." },
  rest: { target: "u2-rest", label: "Watch: When does it end? Jump the rest.", say: "Look here. Then jump the rest of the minutes." },
  long: { target: "u2-long", label: "Watch: How long? Add the jumps.", say: "Look here. Add the two jumps." },
  // "How long?" Check steps point at the RIGHT example (2:50 to 3:20), the one that models them (Mr. Lee 2026-12-07).
  longHour: { target: "u2-long-hour", label: "Watch: How long? Jump to the hour.", say: "Look here. Jump to the next hour first." },
  longRest: { target: "u2-long-rest", label: "Watch: How long? Jump the rest.", say: "Look here. Then jump to the end time." },
  longAdd: { target: "u2-long-add", label: "Watch: How long? Add the jumps.", say: "Look here. Add the two jumps." },
  // Round 6 (C6-14): the same-hour Check q1 points at "Then jump to the end time", not at "Jump to the hour".
  longSame: { target: "u2-long-rest", label: "Watch: How long? Jump to the end time.", say: "Look here. Jump from one time to the other." },
  // Round 6 (C6-16): a trip of more than an hour has its own Watch tab.
  longTrip: { target: "u2-long-trip", label: "Watch: More than an hour", say: "Look here. Add the two jumps. 1 hour is 60 minutes." },
  back: { target: "u2-back", label: "Watch: When did it start? Jump back.", say: "Look here. Jump back to the hour, then back the rest." },
  sixty: { target: "u2-sixty", label: "Watch: 1 hour", say: "Look here. 1 hour is 60 minutes." },
};

/** Minutes since 12:00 for h:m. */
const T = (h: number, m: number) => h * 60 + m;

function Watch() {
  const ex = useMemo(
    () => ({
      a: lineFrames("end", T(3, 45), T(4, 15)),
      b: lineFrames("long", T(2, 50), T(3, 20), { elapsed: true }),
      c: lineFrames("start", T(4, 30), T(5, 10)),
      d: hourFrames(1),
      e: lineFrames("long", T(6, 28), T(7, 42), { note: "1 hour = 60 minutes, not 100." }),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="When does it end? and How long?"
      examples={[
        { id: "a", label: "When does it end?", frames: ex.a.frames, spot: LOOK.hour.target, lookFrom: ex.a.at.hourJump, moreSpots: [{ spot: LOOK.rest.target, lookFrom: ex.a.at.rest }] },
        {
          id: "b",
          label: "How long?",
          frames: ex.b.frames,
          spot: LOOK.long.target,
          lookFrom: ex.b.at.hourJump,
          moreSpots: [
            { spot: LOOK.longHour.target, lookFrom: ex.b.at.hourJump },
            { spot: LOOK.longRest.target, lookFrom: ex.b.at.rest },
            { spot: LOOK.longAdd.target, lookFrom: ex.b.at.total },
          ],
        },
        { id: "c", label: "When did it start?", frames: ex.c.frames, spot: LOOK.back.target, lookFrom: ex.c.at.hourJump },
        { id: "d", label: "1 hour", frames: ex.d.frames, spot: LOOK.sixty.target, lookFrom: ex.d.at.around },
        { id: "e", label: "More than an hour", frames: ex.e.frames, spot: LOOK.longTrip.target, lookFrom: ex.e.at.total },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions. 11 of 13 answers typed (q1 was "Is Ben right?", now typed, Mr. Lee 2026-12-07).
// ============================================================================

const lineRing = idStarts("j", "t");

function ElapsedCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => lineFrames("long", T(3, 20), T(3, 45)), []);
  const q2 = useMemo(() => lineFrames("long", T(6, 40), T(7, 15)), []);
  const q3 = useMemo(() => lineFrames("end", T(10, 50), T(11, 25)), []);
  const q3h = useMemo(() => hourFrames(10), []);
  const q4 = useMemo(() => lineFrames("start", T(7, 40), T(8, 15)), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          // Was "Ben says she read for 45 minutes. Is he right?" (Mr. Lee 2026-12-07: no Ben Yes / No).
          // The trap stays: 45 is in the end time, 3:45. It is not how long.
          <TypeCheck
            n={1}
            prompt={
              <>
                Lena reads from <A>3:20</A> to <A>3:45</A>. How many <C>minutes</C> does Lena read?
              </>
            }
            answer={25}
            tone="c"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.total, ring: lineRing }, { label: "A time line from 3:20 to 3:45" })}
            nudge="Jump from 3:20 to 3:45. 20 + ☐ = 45."
            why={{ 45: "45 is in 3:45, the end time. It is not how long.", 65: "Take away: 45 − 20.", 20: "20 is in 3:20, the start time. It is not how long." }}
            showText="From 20 to 45: 25 minutes."
            praise={
              <>
                Yes! <C>25 minutes</C>. 45 is in the end time. It is not how long.
              </>
            }
            look={LOOK.longSame}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                Soccer is from <A>6:40</A> to <A>7:15</A>. Jump to 7:00. How many <B>minutes</B> is that jump?
              </>
            }
            answer={20}
            tone="b"
            picture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.hourJump, ring: lineRing }, { label: "A time line from 6:40 to 7:15" })}
            nudge="An hour is 60 minutes. 40 + ☐ = 60."
            why={{ 60: "7:00 is 60 minutes past 6. 40 + ☐ = 60.", 40: "40 is where you start. 40 + ☐ = 60." }}
            showText="40 + 20 = 60. 20 minutes to 7:00."
            praise={
              <>
                Yes! <B>20 minutes</B> to 7:00.
              </>
            }
            look={LOOK.longHour}
            then={[
              {
                prompt: (
                  <>
                    Now jump from 7:00 to <A>7:15</A>. How many <B>minutes</B>?
                  </>
                ),
                answer: 15,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.hourJump, from: q2.at.hourJump, to: q2.at.rest, ring: lineRing }, { label: "The time line" }),
                nudge: "How many minutes past 7:00 is 7:15?",
                why: { 75: "Jump from 7:00, not from 6:00." },
                showText: "7:00 to 7:15: 15 minutes.",
                praise: (
                  <>
                    Yes! <B>15 minutes</B>.
                  </>
                ),
                look: LOOK.longRest,
              },
              {
                prompt: (
                  <>
                    How many <C>minutes</C> long is soccer?
                  </>
                ),
                answer: 35,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.rest, from: q2.at.rest, to: q2.at.total, ring: lineRing }, { label: "The time line" }),
                nudge: "Add the two jumps: 20 + 15.",
                why: { 75: "An hour is 60 minutes, not 100. Add the jumps: 20 + 15.", 25: "Add the jumps: 20 + 15." },
                showText: "20 + 15 = 35 minutes.",
                praise: (
                  <>
                    Yes! <B>20</B> + <B>15</B> = <C>35 minutes</C>.
                  </>
                ),
                look: LOOK.longAdd,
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
                A game starts at <A>10:50</A>. It lasts <B>35 minutes</B>. How many minutes to 11:00?
              </>
            }
            answer={10}
            tone="b"
            picture={checkPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.hourJump, ring: lineRing }, { label: "A time line from 10:50" })}
            nudge="An hour is 60 minutes. 50 + ☐ = 60."
            why={{ 35: "35 is the whole game. First jump to 11:00.", 50: "50 is where you start. 50 + ☐ = 60." }}
            showText="50 + 10 = 60. 10 minutes to 11:00."
            praise={
              <>
                Yes! <B>10 minutes</B> to 11:00.
              </>
            }
            look={LOOK.hour}
            then={[
              {
                prompt: (
                  <>
                    35 minutes in all. How many <B>minutes</B> are left to jump?
                  </>
                ),
                answer: 25,
                tone: "b",
                picture: checkPic(q3.frames, { ask: q3.at.hourJump, from: q3.at.hourJump, to: q3.at.rest, ring: lineRing }, { label: "The time line" }),
                nudge: "35 − 10 = ☐.",
                why: { 45: "Take away the jump you made: 35 − 10.", 35: "You already jumped 10. Take it away." },
                showText: "35 − 10 = 25 minutes left.",
                praise: (
                  <>
                    Yes! <B>25 minutes</B> left.
                  </>
                ),
                look: LOOK.rest,
              },
              {
                prompt: "When does the game end? Hour first, then minutes.",
                answer: "11:25",
                time: true,
                picture: checkPic(q3.frames, { ask: q3.at.rest, from: q3.at.rest, to: q3.at.total, ring: lineRing }, { label: "The time line" }),
                nudge: "11:00 and 25 more minutes.",
                why: { "10:85": "An hour is 60 minutes. After 10:59 comes 11:00. The hour is 11.", "10:25": "You jumped past 11:00. The hour is 11.", "11:35": "Only 25 minutes are left after 11:00." },
                showText: "11:00 and 25 more minutes is 11:25.",
                praise: (
                  <>
                    Yes! It ends at <C>11:25</C>.
                  </>
                ),
                look: LOOK.rest,
              },
              {
                prompt: (
                  <>
                    How many <C>minutes</C> are in 1 hour?
                  </>
                ),
                answer: 60,
                tone: "c",
                picture: checkPic(q3h.frames, { ask: q3h.at.ask, from: q3h.at.ask, to: q3h.at.sixty, ring: idStarts("clk") }, { label: "A clock at 10:00" }),
                nudge: "The minute hand goes all the way around once. Count by 5s.",
                why: { 100: "Not 100. Count by 5s all the way around: 60." },
                showText: "5, 10, 15 … 55, 60. 1 hour is 60 minutes.",
                praise: (
                  <>
                    Yes! <C>1 hour = 60 minutes</C>.
                  </>
                ),
                look: LOOK.sixty,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                A show ended at <A>8:15</A>. It lasted <B>35 minutes</B>. Did it start before 8:15 or after?
              </>
            }
            picture={<Still frames={q4.frames} k={q4.at.ask} label="A time line that ends at 8:15" />}
            showPicture={<Show frames={q4.frames} from={q4.at.ask} to={q4.at.hourJump} />}
            options={[
              { id: "before", label: "Before" },
              { id: "after", label: "After" },
            ]}
            answer="before"
            why={{ after: "It ended at 8:15. It started before that. Jump back." }}
            showText="It ended at 8:15, so it started before. Jump back."
            praise="Yes! Before. Jump back."
            look={LOOK.back}
            then={[
              {
                prompt: (
                  <>
                    Jump back from 8:15 to 8:00. How many <B>minutes</B>?
                  </>
                ),
                answer: 15,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.hourJump, ring: lineRing }, { label: "The time line" }),
                nudge: "8:15 is 15 minutes past 8:00.",
                why: { 35: "35 is the whole show. First jump back to 8:00." },
                showText: "8:15 back to 8:00: 15 minutes.",
                praise: (
                  <>
                    Yes! <B>15 minutes</B> back.
                  </>
                ),
                look: LOOK.back,
              },
              {
                prompt: (
                  <>
                    How many more <B>minutes</B> back?
                  </>
                ),
                answer: 20,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.hourJump, from: q4.at.hourJump, to: q4.at.rest, ring: lineRing }, { label: "The time line" }),
                nudge: "35 − 15 = ☐.",
                why: { 50: "Take away the jump you made: 35 − 15." },
                showText: "35 − 15 = 20 more minutes back.",
                praise: (
                  <>
                    Yes! <B>20</B> more.
                  </>
                ),
                look: LOOK.back,
              },
              {
                prompt: "When did the show start? Hour first, then minutes.",
                answer: "7:40",
                time: true,
                picture: checkPic(q4.frames, { ask: q4.at.rest, from: q4.at.rest, to: q4.at.total, ring: lineRing }, { label: "The time line" }),
                nudge: "20 minutes before 8:00. 8:00 is 60 minutes past 7.",
                why: { "8:40": "Before 8:00 the hour is 7.", "7:80": "An hour is 60 minutes. 60 − 20 = 40.", "8:20": "Jump back, not forward." },
                showText: "20 minutes before 8:00 is 7:40.",
                praise: (
                  <>
                    Yes! It started at <C>7:40</C>.
                  </>
                ),
                look: LOOK.back,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

/** The Watch's tallest height (C8-01: every tab with all its steps listed; measured at 820 px). */
const WATCH_H = 837;

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Round 8 (C8-01, lead's call): the Watch holds its tallest height (measured), so the Check below never slides while it plays. */}
      <div data-watch-hold style={{ minHeight: WATCH_H }}>
        <Watch />
      </div>
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <ElapsedCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const ELAPSED_BUCKETS = ["end-time", "how-long", "start-time", "hour-60"] as const;
type Bucket = (typeof ELAPSED_BUCKETS)[number];

// Round 7 (E7-10, lead's call): no "Mia" here; she is Unit 3's checker ("Mia's way"), and both can share a Module Test sitting.
const NAMES = ["Lena", "Ben", "Noor", "Omar", "Rosa", "Sam", "Kai", "Ava"];
/** What they do: [to …, today, past] (E1-16/E1-17: starts / ends / how long, one tense per story). */
const DOING: [string, string, string][] = [
  ["read", "reads", "read"],
  ["play soccer", "plays soccer", "played soccer"],
  ["paint", "paints", "painted"],
  ["practice piano", "practices piano", "practiced piano"],
  ["swim", "swims", "swam"],
  ["play a game", "plays a game", "played a game"],
  ["bake bread", "bakes bread", "baked bread"],
  ["build a fort", "builds a fort", "built a fort"],
];

const label = (s: number, e: number) => `A time line from ${tText(s)} to ${tText(e)}`;
const hourOf = (t: number) => hr12(Math.floor(t / 60));

/** Jump to the hour, the rest, then the end time. Half the draws are words first; 1 in 5 stay in one hour (C1-11). */
function endTimeProblem(): Problem {
  const same = Math.random() < 0.2;
  const [s, e] = same ? samePair() : crossPair();
  const len = e - s;
  const hourT = Math.ceil(s / 60) * 60;
  const toHour = hourT - s;
  const words = Math.random() < 0.5;
  const who = pick(NAMES);
  const [base, now] = pick(DOING);
  const f = lineFrames("end", s, e);
  const story = (
    <>
      {who} starts to {base} at <A>{tText(s)}</A>. {who} {now} for <B>{len} minutes</B>. When is {who} done?
    </>
  );
  const endStep = (hint: string, showMe: string, from: number) =>
    timeStep(...hm(e), {
      prompt: `When is ${who} done? Hour first, then minutes.`,
      hint,
      showMe,
      showMeHoldMs: showMs(f.frames, from, f.at.total),
      explain: `${who} is done at ${tText(e)}.`,
    });
  if (same)
    return {
      title: "When does it end?",
      bucket: "end-time",
      story,
      visual: planVisual(
        f.frames,
        [
          { ask: f.at.ask, from: f.at.ask, to: f.at.rest, ring: lineRing },
          { ask: f.at.rest, from: f.at.rest, to: f.at.total, ring: lineRing },
        ],
        { words, label: label(s, e) }
      ),
      steps: [
        num(e % 60, {
          prompt: (
            <>
              It ends in the same hour. How many <B>minutes</B> past {hourOf(s)} is {who} done?
            </>
          ),
          hint: `Start at ${s % 60}. Add the ${len} minutes: ${s % 60} + ${len}.`,
          showMe: `${s % 60} + ${len} = ${e % 60}.`,
          showMeHoldMs: showMs(f.frames, f.at.ask, f.at.rest),
          explain: `${e % 60} minutes past ${hourOf(s)}.`,
          tone: "b",
          diagnose: (v) => (v === len ? `${len} is how long. Start at ${s % 60} and add ${len}.` : null),
        }),
        endStep(`${e % 60} minutes past ${hourOf(s)}.`, `It is ${tText(e)}.`, f.at.rest),
      ],
      wrapUp: (
        <>
          <A>{tText(s)}</A>, then <B>{len} minutes</B>: <C>{tText(e)}</C>.
        </>
      ),
    };
  return {
    title: "When does it end?",
    bucket: "end-time",
    story,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.hourJump, ring: lineRing },
        { ask: f.at.hourJump, from: f.at.hourJump, to: f.at.rest, ring: lineRing },
        { ask: f.at.rest, from: f.at.rest, to: f.at.total, ring: lineRing },
      ],
      { words, label: label(s, e) }
    ),
    steps: [
      num(toHour, {
        prompt: (
          <>
            Jump to {tText(hourT)}. How many <B>minutes</B>?
          </>
        ),
        hint: `An hour is 60 minutes. ${s % 60} + ☐ = 60.`,
        showMe: `${s % 60} + ${toHour} = 60. ${tText(s)} to ${tText(hourT)}: ${toHour} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.hourJump),
        explain: `${toHour} minutes to ${tText(hourT)}.`,
        tone: "b",
        diagnose: (v) => (v === len ? `${len} is the whole time. First jump to ${tText(hourT)}.` : v === s % 60 ? `${s % 60} is where you start. ${s % 60} + ☐ = 60.` : null),
      }),
      num(len - toHour, {
        prompt: (
          <>
            How many <B>minutes</B> are left to jump?
          </>
        ),
        hint: `${len} − ${toHour} = ☐.`,
        showMe: `${len} − ${toHour} = ${len - toHour}.`,
        showMeHoldMs: showMs(f.frames, f.at.hourJump, f.at.rest),
        explain: `${len - toHour} minutes left.`,
        tone: "b",
        diagnose: (v) => (v === len + toHour ? `Take away the jump you made: ${len} − ${toHour}.` : null),
      }),
      endStep(`${tText(hourT)} and ${len - toHour} more minutes.`, `${tText(hourT)} and ${len - toHour} more is ${tText(e)}.`, f.at.rest),
    ],
    wrapUp: (
      <>
        <A>{tText(s)}</A>, then <B>{toHour} minutes</B>, then <B>{len - toHour} minutes</B>: <C>{tText(e)}</C>.
      </>
    ),
  };
}


/** How long: jump to the hour, the rest, add. Half the draws are words first; 1 in 5 stay in one hour (C1-11). */
function howLongProblem(): Problem {
  const same = Math.random() < 0.2;
  const [s, e] = same ? samePair() : crossPair(15, 50);
  const len = e - s;
  const hourT = Math.ceil(s / 60) * 60;
  const words = Math.random() < 0.5;
  const who = pick(NAMES);
  const f = lineFrames("long", s, e);
  const trap = asNumbers(s, e);
  const story = (
    <>
      {who} {pick(DOING)[1]} from <A>{tText(s)}</A> to <A>{tText(e)}</A>. How long is that?
    </>
  );
  if (same)
    return {
      title: "How long?",
      bucket: "how-long",
      story,
      visual: planVisual(f.frames, [{ ask: f.at.ask, from: f.at.ask, to: f.at.total, ring: lineRing }], { words, label: label(s, e) }),
      steps: [
        num(len, {
          prompt: (
            <>
              Both times are in the same hour. How many <C>minutes</C> from {s % 60} to {e % 60}?
            </>
          ),
          hint: `${e % 60} − ${s % 60} = ☐.`,
          showMe: `${e % 60} − ${s % 60} = ${len}.`,
          showMeHoldMs: showMs(f.frames, f.at.ask, f.at.total),
          explain: `${len} minutes.`,
          tone: "c",
          diagnose: (v) => (v === e % 60 ? `${v} is in ${tText(e)}, the end time. It is not how long.` : v === e % 60 + (s % 60) ? `Take away: ${e % 60} − ${s % 60}.` : null),
        }),
      ],
      wrapUp: (
        <>
          From <A>{tText(s)}</A> to <A>{tText(e)}</A>: <C>{len} minutes</C>.
        </>
      ),
    };
  return {
    title: "How long?",
    bucket: "how-long",
    story,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.hourJump, ring: lineRing },
        { ask: f.at.hourJump, from: f.at.hourJump, to: f.at.rest, ring: lineRing },
        { ask: f.at.rest, from: f.at.rest, to: f.at.total, ring: lineRing },
      ],
      { words, label: label(s, e) }
    ),
    steps: [
      num(hourT - s, {
        prompt: (
          <>
            Jump from <A>{tText(s)}</A> to {tText(hourT)}. How many <B>minutes</B>?
          </>
        ),
        hint: `An hour is 60 minutes. ${s % 60} + ☐ = 60.`,
        showMe: `${s % 60} + ${hourT - s} = 60. ${tText(s)} to ${tText(hourT)}: ${hourT - s} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.hourJump),
        explain: `${hourT - s} minutes.`,
        tone: "b",
      }),
      num(e - hourT, {
        prompt: (
          <>
            Jump from {tText(hourT)} to <A>{tText(e)}</A>. How many <B>minutes</B>?
          </>
        ),
        hint: `The minutes past ${tText(hourT)}.`,
        showMe: `${tText(hourT)} to ${tText(e)}: ${e - hourT} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.hourJump, f.at.rest),
        explain: `${e - hourT} minutes.`,
        tone: "b",
      }),
      num(len, {
        prompt: (
          <>
            How many <C>minutes</C> is it in all?
          </>
        ),
        hint: `Add the jumps: ${hourT - s} + ${e - hourT}.`,
        showMe: `${hourT - s} + ${e - hourT} = ${len}.`,
        showMeHoldMs: showMs(f.frames, f.at.rest, f.at.total),
        explain: `${len} minutes.`,
        tone: "c",
        diagnose: (v) => (v === trap ? "An hour is 60 minutes, not 100. Add the two jumps." : null),
      }),
    ],
    wrapUp: (
      <>
        <B>{hourT - s}</B> + <B>{e - hourT}</B> = <C>{len} minutes</C>.
      </>
    ),
  };
}

/** Started when: jump back to the hour, back the rest, the start time. Half the draws are words first. */
function startTimeProblem(): Problem {
  const [s, e] = crossPair();
  const len = e - s;
  const hourT = Math.floor(e / 60) * 60;
  const back1 = e - hourT;
  const words = Math.random() < 0.5;
  const who = pick(NAMES);
  const past = pick(DOING)[2];
  const f = lineFrames("start", s, e);
  return {
    title: "When did it start?",
    bucket: "start-time",
    story: (
      <>
        {who} {past} for <B>{len} minutes</B>. {who} stopped at <A>{tText(e)}</A>. When did {who} start?
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.hourJump, ring: lineRing },
        { ask: f.at.hourJump, from: f.at.hourJump, to: f.at.rest, ring: lineRing },
        { ask: f.at.rest, from: f.at.rest, to: f.at.total, ring: lineRing },
      ],
      { words, label: `A time line that ends at ${tText(e)}` }
    ),
    steps: [
      num(back1, {
        prompt: (
          <>
            Jump back from <A>{tText(e)}</A> to {tText(hourT)}. How many <B>minutes</B>?
          </>
        ),
        hint: `${tText(e)} is ${back1} minutes past ${tText(hourT)}.`,
        showMe: `${tText(e)} back to ${tText(hourT)}: ${back1} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.hourJump),
        explain: `${back1} minutes back.`,
        tone: "b",
        diagnose: (v) => (v === len ? `${len} is the whole time. First jump back to ${tText(hourT)}.` : null),
      }),
      num(len - back1, {
        prompt: (
          <>
            How many more <B>minutes</B> back?
          </>
        ),
        hint: `${len} − ${back1} = ☐.`,
        showMe: `${len} − ${back1} = ${len - back1}.`,
        showMeHoldMs: showMs(f.frames, f.at.hourJump, f.at.rest),
        explain: `${len - back1} more minutes back.`,
        tone: "b",
      }),
      {
        ...timeStep(...hm(s), {
          prompt: `When did ${who} start? Hour first, then minutes.`,
          hint: `${len - back1} minutes before ${tText(hourT)}. Before ${tText(hourT)} the hour is ${hourOf(s)}.`,
          showMe: `${len - back1} minutes before ${tText(hourT)} is ${tText(s)}.`,
          showMeHoldMs: showMs(f.frames, f.at.rest, f.at.total),
          explain: `${who} started at ${tText(s)}.`,
        }),
      },
    ],
    wrapUp: (
      <>
        <A>{tText(e)}</A>, back <B>{back1} minutes</B>, back <B>{len - back1} minutes</B>: <C>{tText(s)}</C>.
      </>
    ),
  };
}

/**
 * More than an hour (bucket id "hour-60" kept from "Is Ben right?", so stars
 * already earned there still count). Mr. Lee 2026-12-07: Ben is no longer a
 * Yes / No (a Yes put the total in the question). Steps in words only: jump to
 * the hour, jump the rest, then "How many minutes is the trip?" (no printed
 * sum, grade 3 rule). "1 hour is 60 minutes, not 100" is the named wrong
 * answer (135 for 6:15 → 7:50) and the Key Idea.
 */
function longTripProblem(): Problem {
  const [s, e] = longPair();
  const f = lineFrames("long", s, e);
  const hourT = Math.ceil(s / 60) * 60;
  const right = e - s;
  const j1 = hourT - s;
  const j2 = e - hourT;
  const slip = asNumbers(s, e);
  const who = pick(NAMES);
  return {
    title: "More than an hour",
    bucket: "hour-60",
    story: (
      <>
        {who} goes on a trip from <A>{tText(s)}</A> to <A>{tText(e)}</A>. How long is the trip?
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.hourJump, ring: lineRing },
        { ask: f.at.hourJump, from: f.at.hourJump, to: f.at.rest, ring: lineRing },
        { ask: f.at.rest, from: f.at.rest, to: f.at.total, ring: lineRing },
      ],
      { words: Math.random() < 0.5, label: label(s, e) }
    ),
    steps: [
      num(j1, {
        prompt: (
          <>
            Jump from <A>{tText(s)}</A> to {tText(hourT)}. How many <B>minutes</B>?
          </>
        ),
        hint: `An hour is 60 minutes. ${s % 60} + ☐ = 60.`,
        showMe: `${s % 60} + ${j1} = 60. ${tText(s)} to ${tText(hourT)}: ${j1} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.hourJump),
        explain: `${j1} minutes to ${tText(hourT)}.`,
        tone: "b",
        diagnose: (v) => (v === right ? `${right} is the whole trip. Jump only to ${tText(hourT)}.` : v === s % 60 ? `${s % 60} is where you start. ${s % 60} + ☐ = 60.` : v === 100 - (s % 60) ? `From ${s % 60} to 60, not to 100.` : null),
      }),
      num(j2, {
        prompt: (
          <>
            Now jump from {tText(hourT)} to <A>{tText(e)}</A>. How many <B>minutes</B>?
          </>
        ),
        hint: `How many minutes past ${tText(hourT)} is ${tText(e)}?`,
        showMe: `${tText(hourT)} to ${tText(e)}: ${j2} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.hourJump, f.at.rest),
        explain: `${j2} minutes from ${tText(hourT)} to ${tText(e)}.`,
        tone: "b",
        diagnose: (v) => (v === right ? `${right} is the whole trip. Jump only from ${tText(hourT)}.` : v === j2 + 60 ? `Jump from ${tText(hourT)}, not from ${tText(hourT - 60)}.` : v === j1 && j1 !== j2 ? `${j1} is the first jump. Now jump from ${tText(hourT)} to ${tText(e)}.` : null),
      }),
      num(right, {
        prompt: (
          <>
            How many <C>minutes</C> is the trip?
          </>
        ),
        // No sum in the prompt (grade 3 and up): the hint (after a miss or Show hint) says to add the jumps.
        // Round 6 (E6-18): say where the 28 and the 14 come from.
        hint: `Add the two jumps: ${j1} + ${j2}. Make 60 first: ${j1} + ${60 - j1} = 60. ${j2} − ${60 - j1} = ${j2 - (60 - j1)}. Then ${j2 - (60 - j1)} more.`,
        showMe: `${j1} + ${j2} = ${right} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.rest, f.at.total),
        explain: `${j1} + ${j2} = ${right}. The trip is ${right} minutes.`,
        tone: "c",
        diagnose: (v) => (v === slip && v !== right ? "1 hour is 60 minutes, not 100. Add the two jumps." : v === j1 || v === j2 ? `That is one jump. Add both: ${j1} + ${j2}.` : v === right - 60 ? "Add the 1 hour too. 1 hour is 60 minutes." : null),
      }),
    ],
    wrapUp: (
      <>
        <B>{j1}</B> + <B>{j2}</B> = <C>{right} minutes</C>. That is more than 1 hour. 1 hour = 60 minutes.
      </>
    ),
  };
}

export function elapsedProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...ELAPSED_BUCKETS]);
  if (bucket === "how-long") return howLongProblem();
  if (bucket === "start-time") return startTimeProblem();
  if (bucket === "hour-60") return longTripProblem();
  return endTimeProblem();
}

function Preview(): ReactNode {
  const f = useMemo(() => lineFrames("end", T(3, 45), T(4, 15)), []);
  return <div className="tmd-preview">{still(f.frames, f.at.total, "A time line from 3:45 to 4:15")}</div>;
}

export const elapsedTimeAndIntervals: Unit = {
  id: "elapsedTimeAndIntervals",
  title: "Get to the Hour",
  goal: "Find when something ends, starts, or how long it takes. Jump to the hour on a time line.",
  standard: "3.MD.1",
  keyIdea: (
    <>
      <p>
        Start at the time you know. <B>Jump</B> to the hour. Then jump the rest. Know only the end time? Jump back.
      </p>
      <p>
        1 hour = 60 minutes, not 100. A trip can be more than 1 hour. Jump to the hour, jump the rest, then add the jumps.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: "When does it end?", make: () => endTimeProblem(), buckets: ["end-time"] },
    { label: "How long?", make: () => howLongProblem(), buckets: ["how-long"] },
    { label: "When did it start?", make: () => startTimeProblem(), buckets: ["start-time"] },
    { label: "More than an hour", make: () => longTripProblem(), buckets: ["hour-60"] },
  ],
  requiredBuckets: [...ELAPSED_BUCKETS],
  test: elapsedTimeAndIntervalsTest,
};
