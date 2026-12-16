import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { ShowPlay, StillFrame, checkPic, ofIds, planVisual, showMs, wordFirst } from "../../../shared/anim/StepFrameKit";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { ClockG2, type ClockTimeG2 } from "../diagrams/ClockG2";
import { A, B } from "../diagrams/mmd";
import { almostFrames, amPmFrames, amPmOneFrames, count5Frames, laterFrames, readTimeFrames, timeText } from "../diagrams/scenesTime";
import { AM_THINGS, PM_THINGS, hours12, minute5, nextHour } from "../logic";
import { tellingTime5MinTest } from "./TellingTime5MinTest";

// ============================================================================
// WATCH (approved mockup, Unit 4): Count by 5s · Almost the next hour (pair),
// a.m. or p.m. and 10 minutes later (tabs, decision 9).
// Decision 2: "The short hand is the hour hand" once, then hour hand / minute hand.
// ============================================================================

const W = {
  count5: () => count5Frames(2, 35),
  almost: () => almostFrames(3, 50),
  amPm: () => amPmFrames(),
  later: () => laterFrames(2, 55, 10),
};

const LOOK = {
  count: { target: "u4-count", label: "Watch: Count by 5s", say: "Look here. Count by 5s to the minute hand." },
  hour: { target: "u4-hour", label: "Watch: Count by 5s, the hour hand", say: "Look here. Read the hour hand. That is the hour." },
  six: { target: "u4-six", label: "Watch: Almost the next hour, count on from 6", say: "Look here. The 6 is 30 minutes. Count on by 5s." },
  near: { target: "u4-near", label: "Watch: Almost the next hour", say: "Look here. The hour hand is near the next number. It is not there yet." },
  next: { target: "u4-next", label: "Watch: Almost the next hour, a new hour", say: "Look here. The minute hand gets to 12. The hour hand gets to the next number." },
  amPm: { target: "u4-ampm", label: "Watch: a.m. or p.m.", say: "Look here. What you are doing tells a.m. or p.m." },
  later: { target: "u4-later", label: "Watch: 10 minutes later", say: "Look here. Move 5 minutes at a time. Watch for the new hour." },
  hourFact: { target: "u4-60", label: "Watch: 10 minutes later, 1 hour", say: "Look here. All the way around is 60 minutes." },
};

function Watch() {
  const ex = useMemo(() => ({ c: W.count5(), a: W.almost(), ap: W.amPm(), l: W.later() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Count by 5s and Almost the next hour"
      examples={[
        { id: "count5", label: "Count by 5s", frames: ex.c.frames, spot: LOOK.count.target, lookFrom: ex.c.at.count, moreSpots: [{ spot: LOOK.hour.target, lookFrom: ex.c.at.hour }] },
        { id: "almost", label: "Almost the next hour", frames: ex.a.frames, spot: LOOK.near.target, lookFrom: ex.a.at.near, moreSpots: [{ spot: LOOK.six.target, lookFrom: ex.a.at.six }, { spot: LOOK.next.target, lookFrom: ex.a.at.later }] },
        { id: "ampm", label: "a.m. or p.m.", frames: ex.ap.frames, spot: LOOK.amPm.target, lookFrom: ex.ap.at.am },
        { id: "later", label: "10 minutes later", frames: ex.l.frames, spot: LOOK.later.target, lookFrom: ex.l.at.ask, moreSpots: [{ spot: LOOK.hourFact.target, lookFrom: ex.l.at.hour }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list, decision 12)
// ============================================================================

function TimeCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => readTimeFrames(4, 25, 5), []);
  const q2 = useMemo(() => readTimeFrames(7, 50, 10), []);
  const bed = useMemo(() => amPmOneFrames(8, 15, "🛏️", true), []);
  const wake = useMemo(() => amPmOneFrames(6, 45, "⏰", false), []);
  const q4 = useMemo(() => laterFrames(9, 55, 10), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                Count by 5s. How many <B>minutes</B>?
              </>
            }
            answer={25}
            tone="b"
            picture={checkPic(q1.frames, q1.at.ask, q1.at.minutes, ofIds(["clk"]))}
            nudge="Count by 5s to the minute hand: 5, 10, 15, …"
            why={{ 5: "The minute hand is on 5. Count by 5s to it.", 4: "That is the hour hand. Count by 5s to the minute hand." }}
            showText="5, 10, 15, 20, 25. 25 minutes."
            praise="Yes! 25 minutes."
            look={LOOK.count}
            then={[
              {
                prompt: (
                  <>
                    What is the <A>hour</A>?
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: checkPic(q1.frames, q1.at.minutes, q1.at.time, ofIds(["clk"])),
                nudge: "Read the hour hand. It is between two numbers.",
                why: { 5: "The hour hand is not at 5 yet. Which number did it pass?" },
                showText: "The hour hand is between 4 and 5. The hour is 4.",
                praise: "Yes! It is 4:25.",
                look: LOOK.hour,
              },
              {
                prompt: "5 minutes later, it is 4:☐.",
                answer: 30,
                tone: "b",
                picture: checkPic(q1.frames, q1.at.time, q1.at.plus, ofIds(["clk"])),
                nudge: "Count 5 more: 25, then …",
                why: { 26: "Each mark is 5 minutes. Count by 5s." },
                showText: "25, 30. It is 4:30.",
                praise: "Yes! 4:30.",
                look: LOOK.count,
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
                How many <B>minutes</B>?
              </>
            }
            answer={50}
            tone="b"
            picture={checkPic(q2.frames, q2.at.ask, q2.at.minutes, ofIds(["clk"]))}
            nudge="The 6 is 30. Count on by 5s: 35, 40, …"
            why={{ 10: "The minute hand is on 10. Count by 5s to it." }}
            showText="5, 10, 15, … 45, 50. 50 minutes."
            praise="Yes! 50 minutes."
            look={LOOK.six}
            then={[
              {
                prompt: (
                  <>
                    What is the <A>hour</A>?
                  </>
                ),
                answer: 7,
                tone: "a",
                picture: checkPic(q2.frames, q2.at.minutes, q2.at.time, ofIds(["clk"])),
                nudge: "The hour hand is near 8. Is it there yet?",
                why: { 8: "Not 8 yet. Which number did the hour hand pass?" },
                showText: "The hour hand is near 8, but not there yet. The hour is 7.",
                praise: "Yes! It is 7:50.",
                look: LOOK.near,
              },
              {
                prompt: "In 10 minutes, it is ☐:00.",
                answer: 8,
                tone: "a",
                picture: checkPic(q2.frames, q2.at.time, q2.at.plus, ofIds(["clk"])),
                nudge: "When the minute hand gets to 12, a new hour starts.",
                // Round 3 MMC3-07: 7:50 + 10 lands on 12; the hand gets there, it doesn't pass it.
                why: { 7: "The minute hand gets to 12. A new hour starts." },
                showText: "7:50, 7:55, 8:00.",
                praise: "Yes! 8:00. A new hour.",
                look: LOOK.next,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Sam goes to bed at 8:15. a.m. or p.m.?"
            picture={<StillFrame frames={bed.frames} k={bed.at.ask} />}
            showPicture={<ShowPlay frames={bed.frames} from={bed.at.ask} to={bed.at.show} />}
            options={[
              { id: "am", label: "a.m." },
              { id: "pm", label: "p.m." },
            ]}
            answer="pm"
            why={{ am: "Bedtime is at night. Night is after noon." }}
            showText="Bedtime is at night. After noon is p.m."
            praise="Yes! 8:15 p.m."
            look={LOOK.amPm}
            twin={{
              prompt: "Sam wakes up at 6:45. a.m. or p.m.?",
              picture: <StillFrame frames={wake.frames} k={wake.at.ask} />,
              showPicture: <ShowPlay frames={wake.frames} from={wake.at.ask} to={wake.at.show} />,
              options: [
                { id: "am", label: "a.m." },
                { id: "pm", label: "p.m." },
              ],
              answer: "am",
              why: { pm: "Waking up is in the morning. Before noon is a.m." },
              showText: "Waking up is in the morning. Before noon is a.m.",
              praise: "Yes! 6:45 a.m.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                It is 9:55. What <A>hour</A> is it 10 minutes later?
              </>
            }
            answer={10}
            tone="a"
            // Round 1 MMC1-04: stop at the new hour (10:00); the minutes step has its own picture.
            picture={checkPic(q4.frames, q4.at.ask, q4.at.turn, ofIds(["clk"]))}
            nudge="Move 5 minutes. Does the minute hand pass 12?"
            why={{ 9: "The minute hand goes past 12. A new hour starts." }}
            showText="9:55, then 10:00. A new hour. The hour is 10."
            praise="Yes! The hour is 10."
            look={LOOK.later}
            then={[
              {
                prompt: (
                  <>
                    How many <B>minutes</B> past 10?
                  </>
                ),
                answer: 5,
                tone: "b",
                picture: checkPic(q4.frames, q4.at.turn, q4.at.last, ofIds(["clk"])),
                nudge: "10:00, then 5 more minutes.",
                why: { 65: "After 60 minutes a new hour starts at 0.", 0: "Count 5 more minutes after 10:00." },
                showText: "It is 10:05. 5 minutes past 10.",
                praise: "Yes! 10:05.",
                look: LOOK.later,
              },
              {
                prompt: "How many minutes are in 1 hour?",
                answer: 60,
                tone: "b",
                picture: checkPic(q4.frames, q4.at.last, q4.at.hour, ofIds(["clk"])),
                nudge: "Count by 5s all the way around: 12 jumps of 5.",
                why: { 12: "There are 12 numbers. Count the minutes by 5s.", 100: "An hour is not 100 minutes. Count by 5s." },
                showText: "All the way around is 60 minutes.",
                praise: "Yes! 60 minutes is 1 hour.",
                look: LOOK.hourFact,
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
  const [time, setTime] = useState<ClockTimeG2>({ hour: 3, minute: 0 });
  const { hour: h, minute: m } = time;
  const where = m === 0 ? `on ${h}` : m >= 40 ? `near ${nextHour(h)}, not there yet` : `between ${h} and ${nextHour(h)}`;
  return (
    <div {...lookHereSpot("u4-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Drag the hour hand slowly around the clock.
      </ReadAloud>
      <ClockG2 time={time} onChange={setTime} tone="a" />
      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
        <>
          It is <A>{h}</A>:<B>{String(m).padStart(2, "0")}</B>. The <A>hour hand</A> is {where}. The <B>minute hand</B> shows <B>{`${m} minutes`}</B>.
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
      {(introActive || showCheck) && <TimeCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const TIME_BUCKETS = ["exactFiveMinMark", "hourHandBetween", "amPmContext", "timeRelationships", "elapsedTimeCrossHour"] as const;
type Bucket = (typeof TIME_BUCKETS)[number];

function readClockProblem(bucket: "exactFiveMinMark" | "hourHandBetween"): Problem {
  const h = hours12();
  const m = bucket === "hourHandBetween" ? minute5(40, 55) : minute5(5, 35);
  const f = readTimeFrames(h, m);
  return {
    title: bucket === "hourHandBetween" ? "Almost the next hour" : "Read the clock",
    bucket,
    story: <>What time is it?</>,
    // Round 1 MMC1-15: step 2 stops before the time is written (☐:mm); step 3 writes it.
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.minutes, ring: ofIds(["clk"]) },
      { from: f.at.minutes, to: f.at.hour, ring: ofIds(["clk"]) },
      { from: f.at.hour, to: f.at.time },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            Count by 5s. How many <B>minutes</B>?
          </>
        ),
        hint: m > 30 ? "The 6 is 30. Count on by 5s from 30." : "Count by 5s to the minute hand: 5, 10, …",
        showMe: `${Array.from({ length: m / 5 }, (_, i) => (i + 1) * 5).join(", ")}. ${m} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.minutes),
        explain: `${m} minutes.`,
        answer: m,
        tone: "b",
        diagnose: (v) => (v === m / 5 ? `The minute hand is on ${m / 5}. Count by 5s to it.` : v === h && h !== m ? "That is the hour hand. Count by 5s to the minute hand." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the <A>hour</A>?
          </>
        ),
        hint: m >= 40 ? `The hour hand is near ${nextHour(h)}. Is it there yet?` : "Read the hour hand. Use the number it just passed.",
        showMe: m >= 40 ? `Near ${nextHour(h)}, but not there yet. The hour is ${h}.` : `The hour is ${h}.`,
        showMeHoldMs: showMs(f.frames, f.at.minutes, f.at.hour),
        explain: `The hour is ${h}.`,
        answer: h,
        tone: "a",
        diagnose: (v) => (v === nextHour(h) ? `Not ${nextHour(h)} yet. Which number did the hour hand pass?` : null),
      },
      {
        kind: "ratio",
        prompt: "Write the time.",
        hint: "The hour goes first. Then the minutes.",
        showMe: `It is ${timeText(h, m)}.`,
        showMeHoldMs: showMs(f.frames, f.at.hour, f.at.time),
        explain: `It is ${timeText(h, m)}.`,
        answer: [h, m],
        answerLabel: timeText(h, m),
        twoDigitB: true,
        frame: ["It is ", " : ", ""],
        tones: ["a", "b"],
        diagnose: (a, b) => (a === m && b === h && h !== m ? "The hour goes first. Then the minutes." : a === m / 5 && a !== h && b !== m ? "The minute hand tells the minutes. Count by 5s to it." : a === nextHour(h) ? `Not ${nextHour(h)} yet. Which number did the hour hand pass?` : null),
      },
    ],
    wrapUp: (
      <>
        It is <A>{h}</A>:<B>{String(m).padStart(2, "0")}</B>.
      </>
    ),
  };
}

function amPmProblem(): Problem {
  const pm = Math.random() < 0.5;
  const it = pick(pm ? PM_THINGS : AM_THINGS);
  const h = randInt(it.h[0], it.h[1]);
  const m = minute5(0, 55);
  const who = pick(["Sam", "Ana", "Leo", "Mia"] as const);
  // Round 1 MMC1-09: read the clock first (typed), then a.m. or p.m. from
  // what they are doing (the clock never tells it; the day strip is the help).
  const f = amPmOneFrames(h, m, it.icon, pm, true);
  return {
    title: "a.m. or p.m.?",
    bucket: "amPmContext",
    story: (
      <>
        {who} {it.what}. Look at the clock.
      </>
    ),
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.time, ring: ofIds(["clk"]) },
      { from: f.at.time, to: f.at.show },
    ]),
    steps: [
      {
        kind: "ratio",
        prompt: "What time is it?",
        // Round 2 MME2-14: on the hour, the hint doesn't say the minutes.
        hint: m === 0 ? "Read the hour hand. Where is the minute hand? It is the start of the hour." : "Read the hour hand. Then count by 5s to the minute hand.",
        showMe: `It is ${timeText(h, m)}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.time),
        explain: `It is ${timeText(h, m)}.`,
        answer: [h, m],
        answerLabel: timeText(h, m),
        twoDigitB: true,
        frame: ["It is ", " : ", ""],
        tones: ["a", "b"],
        diagnose: (a, b) => (a === m && b === h && h !== m ? "The hour goes first. Then the minutes." : a === m / 5 && a !== h && b !== m && m > 0 ? "The minute hand tells the minutes. Count by 5s to it." : null),
      },
      choice(
        { prompt: `${who} ${it.what} at ${timeText(h, m)}. a.m. or p.m.?`, hint: "Is it morning, or after noon?", explain: pm ? "After noon is p.m." : "Before noon is a.m." },
        pm ? "p.m." : "a.m.",
        [pm ? "a.m." : "p.m."]
      ),
    ],
    wrapUp: `${timeText(h, m)} ${pm ? "p.m." : "a.m."}`,
  };
}

function factsProblem(): Problem {
  const f = laterFrames(12, 0, 5);
  const half = Math.random() < 0.5;
  // Round 1 MMC1-21: a 2nd step uses the fact from a start time.
  const h = hours12();
  // Round 2 MMC2-09: half an hour from :05 … :30, so the 2nd answer isn't 30 again
  // (4:15 → 4:45; 4:30 → 5:00).
  const m0 = 5 * randInt(1, 6);
  const halfAns = m0 === 30 ? nextHour(h) : m0 + 30;
  // Round 3 MMC3-02: step 2's picture and Show me are built from step 2's own time
  // (4:15 counting on by 5s to 4:45; 7:00 counting on to 8:00), not the 12:00 facts clock.
  const g = half ? laterFrames(h, m0, 30, false) : laterFrames(h, 0, 60, false);
  const factsPic = planVisual(f.frames, [{ from: f.at.last, to: half ? f.at.half : f.at.hour }]);
  const startPic = planVisual(g.frames, [
    { from: g.at.ask, to: g.at.ask },
    { from: g.at.ask, to: g.at.last, ring: ofIds(["clk"]) },
  ]);
  return {
    title: "Time facts",
    bucket: "timeRelationships",
    story: half ? <>Think about half an hour.</> : <>Think about 1 hour.</>,
    visual: wordFirst((done, help) => ((help?.step ?? done) >= 1 ? startPic(done, help) : factsPic(done, help)), 2),
    steps: [
      {
        kind: "number",
        prompt: half ? "How many minutes are in half an hour?" : "How many minutes are in 1 hour?",
        hint: half ? "Halfway around the clock. Count by 5s to 6." : "All the way around the clock. Count by 5s to 12.",
        showMe: half ? "Halfway around is 30 minutes." : "All the way around is 60 minutes.",
        showMeHoldMs: showMs(f.frames, f.at.last, half ? f.at.half : f.at.hour),
        explain: half ? "Half an hour is 30 minutes." : "1 hour is 60 minutes.",
        answer: half ? 30 : 60,
        tone: "b",
        diagnose: (v) => (v === 12 || v === 6 ? "That is a clock number. Count the minutes by 5s." : v === 100 || v === 50 ? "An hour is not 100 minutes. Count by 5s." : null),
      },
      half
        ? {
            kind: "number",
            prompt: m0 === 30 ? `It is ${h}:30. Half an hour later, it is ☐:00.` : `It is ${timeText(h, m0)}. Half an hour later, it is ${h}:☐.`,
            // Round 2 MME2-13: the hint points; it doesn't say the answer.
            // Round 3 MME3-02: "Start at 5 minutes", so a bare 5 isn't read as the clock number 5;
            // MMC3-07: at :30 the hand gets to 12, it doesn't pass it.
            hint: m0 === 30 ? "Count on 30 minutes by 5s. Does the minute hand get to 12?" : `Start at ${m0} minutes. Count on 30 more minutes by 5s.`,
            showMe: m0 === 30 ? `${h}:30, then 30 minutes later: ${nextHour(h)}:00. A new hour.` : `${m0} + 30 = ${m0 + 30}. It is ${timeText(h, m0 + 30)}.`,
            showMeHoldMs: showMs(g.frames, g.at.ask, g.at.last),
            explain: m0 === 30 ? `${nextHour(h)}:00.` : `${timeText(h, m0 + 30)}.`,
            answer: halfAns,
            tone: m0 === 30 ? "a" : "b",
            diagnose: (v) =>
              m0 === 30
                ? v === h
                  ? "30 more minutes gets to 12. A new hour starts."
                  : v === 60
                    ? "Type the hour."
                    : null
                : v === 30
                  ? `30 minutes is how long. Start at ${m0} minutes and count on.`
                  : v === m0
                    ? `${m0} is the start. Count on 30 minutes.`
                    : null,
          }
        : {
            kind: "number",
            prompt: `It is ${h}:00. 1 hour later, it is ☐:00.`,
            hint: "1 hour later, the hour hand moves to the next number.",
            showMe: `${h}:00, then 1 hour later: ${nextHour(h)}:00.`,
            showMeHoldMs: showMs(g.frames, g.at.ask, g.at.last),
            explain: `${nextHour(h)}:00.`,
            answer: nextHour(h),
            tone: "a",
            diagnose: (v) => (v === h ? "1 hour later is a new hour." : v === h + 60 ? "Type the hour. The hour hand moves to the next number." : null),
          },
    ],
    wrapUp: "1 hour is 60 minutes. Half an hour is 30 minutes.",
  };
}

function elapsedProblem(): Problem {
  const h = hours12();
  // Round 2 MMC2-08: 10, 15 or 20 minutes from :40 … :55, landing on :00 … :15 (one of 9
  // pairs, so no minutes answer comes up more than about a third of the time). Landing on
  // the new hour (:00) is asked too, as on the Test.
  const [add, m] = pick([
    [10, 50], [10, 55],
    [15, 45], [15, 50], [15, 55],
    [20, 40], [20, 45], [20, 50], [20, 55],
  ] as const);
  const t2 = h * 60 + m + add;
  const h2 = Math.floor(t2 / 60) % 12 || 12;
  const m2 = t2 % 60;
  const f = laterFrames(h, m, add, false);
  return {
    title: "Minutes later",
    bucket: "elapsedTimeCrossHour",
    story: (
      <>
        It is {timeText(h, m)}. What time is it {add} minutes later?
      </>
    ),
    // Round 1 MMC1-04: the hour step stops at the new hour (h2:00); the minutes step starts there.
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.turn, ring: ofIds(["clk"]) },
      // Landing on the new hour: the step-2 picture is the start time again, so the
      // finished clock (h2:00) isn't on screen while it asks "how many minutes past".
      m2 === 0 ? { from: f.at.ask, to: f.at.last, ring: ofIds(["clk"]) } : { from: f.at.turn, to: f.at.last, ring: ofIds(["clk"]) },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "What is the hour?",
        // Round 3 MMC3-07: landing on :00 the hand gets to 12; it passes 12 otherwise.
        hint: m2 === 0 ? "Move 5 minutes at a time. Does the minute hand get to 12?" : "Move 5 minutes at a time. Does the minute hand pass 12?",
        showMe: `Move 5 at a time to ${h2}:00. A new hour. The hour is ${h2}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.turn),
        explain: `The hour is ${h2}.`,
        answer: h2,
        tone: "a",
        diagnose: (v) => (v === h ? (m2 === 0 ? "The minute hand gets to 12. A new hour starts." : "The minute hand goes past 12. A new hour starts.") : null),
      },
      {
        kind: "number",
        prompt: `How many minutes past ${h2}?`,
        hint: m2 === 0 ? `Count on ${add} minutes by 5s from ${timeText(h, m)}. Where does the minute hand stop?` : `${h2}:00, then count on by 5s.`,
        showMe: m2 === 0 ? `It is ${timeText(h2, 0)}. 0 minutes past ${h2}.` : `It is ${timeText(h2, m2)}.`,
        showMeHoldMs: m2 === 0 ? showMs(f.frames, f.at.ask, f.at.last) : showMs(f.frames, f.at.turn, f.at.last),
        explain: `${timeText(h2, m2)}.`,
        answer: m2,
        tone: "b",
        diagnose: (v) => (v === m + add ? "After 60 minutes a new hour starts at 0." : null),
      },
    ],
    wrapUp: `${timeText(h, m)} + ${add} minutes = ${timeText(h2, m2)}.`,
  };
}

export function timeProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...TIME_BUCKETS]);
  if (bucket === "exactFiveMinMark" || bucket === "hourHandBetween") return readClockProblem(bucket);
  if (bucket === "amPmContext") return amPmProblem();
  if (bucket === "timeRelationships") return factsProblem();
  return elapsedProblem();
}

export const tellingTime5Min: Unit = {
  id: "tellingTime5Min",
  title: "Telling Time to 5 Minutes",
  goal: "Read a clock to 5 minutes. Tell a.m. from p.m. Find the time a few minutes later.",
  standard: "2.MD.7",
  keyIdea: (
    <>
      <p>The short hand is the hour hand. The long hand is the minute hand. Count the minutes by 5s.</p>
      <p>Is the hour hand near the next number? The hour has not changed yet. Before noon is a.m. After noon is p.m.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: "Read the clock", make: (b) => readClockProblem(b === "hourHandBetween" ? "hourHandBetween" : "exactFiveMinMark"), buckets: ["exactFiveMinMark", "hourHandBetween"], bucketNames: { exactFiveMinMark: "Read the clock", hourHandBetween: "Almost the next hour" } },
    { label: "a.m. or p.m.?", make: amPmProblem, buckets: ["amPmContext"] },
    { label: "Time facts", make: factsProblem, buckets: ["timeRelationships"] },
    { label: "Minutes later", make: elapsedProblem, buckets: ["elapsedTimeCrossHour"] },
  ],
  requiredBuckets: [...TIME_BUCKETS],
  test: tellingTime5MinTest,
};
