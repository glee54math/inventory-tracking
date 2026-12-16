import { useState, type ReactNode } from "react";
import { Clock, clockAngles, clockLabel, type ClockTime } from "../diagrams";
import { ClockFace, DigitalTime, HalfPastPlayer, HourSweepPlayer } from "../../../shared/anim/ClockPlayer";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { randInt } from "../../../shared/lib/math";
import { choice, customStep, pointing, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { tellingTimeTest } from "./TellingTimeTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

function randomHour(): number {
  return randInt(1, 12);
}

// ============================================================================
// SET-THE-HANDS WIDGET — a CustomStep (shared/engine/types.ts's escape hatch):
// the student drags the SAME draggable Clock used in Explore and taps "Check
// hands". Round 1 C1-01 (2026-12-03): a wrong Check is reported to the engine
// with a short reason (`onWrong`), so the hint, Show me and "Try one like it"
// work and the solve isn't clean; dragging after a miss clears the old line
// (`onEdit`). The widget prints no "Not yet" line of its own.
// ============================================================================

/** Why a set clock is wrong, in a few words (round 1 C1-01 / E1-11: name only the short hand, which the student moves). */
function setClockReason(target: ClockTime, time: ClockTime): string {
  const next = target.hour === 12 ? 1 : target.hour + 1;
  if (target.half) {
    if (!time.half) return "Not yet. Half past: put the short hand between two numbers.";
    return `Not yet. Put the short hand between ${target.hour} and ${next}.`;
  }
  if (time.half) return "Not yet. O'clock: put the short hand on a number.";
  return `Not yet. Put the short hand on ${target.hour}.`;
}

function SetClockHandsStep({ target, onDone, onWrong, onEdit }: { target: ClockTime; onDone: () => void; onWrong: (reason?: string) => void; onEdit: () => void }) {
  // Starts deliberately wrong (shifted away from the target) so tapping
  // Check right away can't pass by accident.
  const start: ClockTime = { hour: target.hour === 12 ? 1 : target.hour + 1, half: !target.half };
  const [time, setTime] = useState<ClockTime>(start);
  const ok = time.hour === target.hour && time.half === target.half;

  return (
    <div className="clock-set-stage">
      <Clock
        time={time}
        onChange={(t) => {
          setTime(t);
          onEdit();
        }}
        colored
        size={220}
      />
      <div className="control-row" data-readaloud-part>
        <button className="btn primary" type="button" onClick={() => (ok ? onDone() : onWrong(setClockReason(target, time)))}>
          Check hands
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): K–1 design, one
// question at a time, 3 of 5 typed (number pad). Help ladder: hint → "Look here"
// on the 2nd miss → show it on the 3rd; two-button picks have a twin. The short
// hand is blue and the long hand orange in every picture and word, like Explore.
// CFU times (3, 10, 7, 4:30, 9:30, 2:00, 11:30) are not Explore's (5→6, 8:30).

const LOOK = {
  hands: { target: "u3-hands", label: "Explore: one hour", say: "Look here. The short hand tells the hour." },
  half: { target: "u3-half", label: "Explore: half past", say: "Look here. Watch the long hand go to 6." },
  trap: { target: "u3-trap", label: "Explore: half past 8", say: "Look here. The short hand is not on 9 yet." },
  // Writing the time (round 1, decided while Mr. Lee was away): the sweep's "We write 5:30." step.
  write: { target: "u3-write", label: "Explore: write the time", say: "Look here. See how we write half past." },
};

const S = (t: ReactNode = "short hand") => <Toned tone="a">{t}</Toned>;
const L = (t: ReactNode = "long hand") => <Toned tone="b">{t}</Toned>;

/** A Check clock (short hand blue, long hand orange), with an optional ring or band. */
const face = (t: ClockTime, opts: { ring?: "hour" | "minute"; band?: [number, number]; size?: number } = {}) => {
  const { hourAngle, minuteAngle } = clockAngles(t);
  return <ClockFace hourAngle={hourAngle} minuteAngle={minuteAngle} size={opts.size ?? 160} ring={opts.ring} band={opts.band} label={`A clock showing ${clockLabel(t)}`} />;
};

const handOptions = [
  { id: "short", label: <>The {S()}</> },
  { id: "long", label: <>The {L()}</> },
];

const timeOption = (id: string, t: ClockTime) => ({ id, label: face(t, { size: 110 }) });

function TimeCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Which hand tells the hour?"
            picture={face({ hour: 3, half: false })}
            showPicture={face({ hour: 3, half: false }, { ring: "hour" })}
            options={handOptions}
            answer="short"
            why={{ long: "Not yet. Look at the two hands." }}
            showText="The short hand tells the hour. It is on 3."
            praise="Yes! The short hand tells the hour."
            look={LOOK.hands}
            // Twin (round 1 E1-06 / C1-12): the same idea, no "minutes"; its answer sits on the
            // button tapped wrong (options turned around).
            twin={{
              prompt: "Which hand tells the hour?",
              picture: face({ hour: 10, half: false }),
              showPicture: face({ hour: 10, half: false }, { ring: "hour" }),
              options: [handOptions[1], handOptions[0]],
              answer: "short",
              why: { long: "That is the long hand. Look for the short hand." },
              showText: "The short hand tells the hour. It is on 10.",
              praise: "Yes! The short hand tells the hour.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={<>What hour is it? Look at the {S()}.</>}
            answer={7}
            tone="a"
            picture={(m) => face({ hour: 7, half: false }, { ring: m === "ask" ? undefined : "hour" })}
            nudge="Look at the short hand. See where it points."
            why={{ 12: "That is the long hand. Look at the short hand." }}
            // Round 2 E2-31: the line that stays on screen doesn't answer the follow-up.
            showText="The short hand is on 7. The hour is 7."
            praise="Yes! The short hand is on 7."
            look={LOOK.hands}
            then={[
              {
                prompt: <>The {L()} is on 12. Is it 7:00 or 7:30?</>,
                answer: "7:00",
                options: [
                  { id: "7:00", label: "7:00" },
                  { id: "7:30", label: "7:30" },
                ],
                nudge: "Long hand on 12 is o'clock.",
                why: { "7:30": "Long hand on 12 is o'clock." },
                showText: "Long hand on 12 is o'clock. It is 7:00.",
                praise: "Yes! 7:00.",
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={<>Half past. What hour is it? Look at the {S()}.</>}
            answer={4}
            tone="a"
            picture={(m) => (m === "ask" ? face({ hour: 4, half: true }) : face({ hour: 4, half: true }, { ring: "hour", band: m === "show" || m === "done" ? [4, 5] : undefined }))}
            nudge="Look at the short hand. It is not on 5 yet."
            why={{ 5: "The short hand is not on 5 yet.", 6: "That is the long hand. Look at the short hand." }}
            showText="The short hand is between 4 and 5. The hour is still 4."
            praise="Yes! The hour is still 4."
            look={LOOK.trap}
            then={[
              {
                prompt: "So is it 4:30 or 5:30?",
                answer: "4:30",
                options: [
                  { id: "4:30", label: "4:30" },
                  { id: "5:30", label: "5:30" },
                ],
                nudge: "The hour is still 4.",
                why: { "5:30": "The short hand is not on 5 yet. The hour is still 4." },
                showText: "The hour is still 4. It is 4:30.",
                praise: "Yes! 4:30.",
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Which clock shows 9:30?"
            picture={<DigitalTime hour={9} minutes="30" />}
            showPicture={<DigitalTime hour={9} minutes="30" />}
            options={[timeOption("nine", { hour: 9, half: false }), timeOption("ninethirty", { hour: 9, half: true })]}
            answer="ninethirty"
            why={{ nine: "Not yet. Look at the long hand." }}
            showText="9:30 is half past 9. The long hand is on 6."
            praise="Yes! The long hand is on 6. Half past 9."
            look={LOOK.half}
            twin={{
              prompt: "Which clock shows 2:00?",
              picture: <DigitalTime hour={2} minutes="00" />,
              showPicture: <DigitalTime hour={2} minutes="00" />,
              // Round 1 C1-12: the twin's answer is on the button tapped wrong (button 1).
              options: [timeOption("two", { hour: 2, half: false }), timeOption("twothirty", { hour: 2, half: true })],
              answer: "two",
              why: { twothirty: "Look at the long hand. On 12 is o'clock." },
              showText: "The long hand is on 12. It is 2 o'clock.",
              praise: "Yes! The long hand is on 12. 2 o'clock.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          // Round 1 E1-04 / C1-11 (decided while Mr. Lee was away): write the time, no
          // "minutes". The sweep shows "We write 5:30." for the Look here.
          <TypeCheck
            n={5}
            prompt={
              <>
                The {L()} is on 6. Finish the time: <Toned tone="a">11</Toned> : ☐
              </>
            }
            answer={30}
            tone="b"
            picture={(m) => (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                {face({ hour: 11, half: true }, { ring: m === "ask" ? undefined : "minute" })}
                {m === "show" || m === "done" ? (
                  <DigitalTime hour={11} minutes="30" />
                ) : (
                  <span style={{ fontSize: 28, fontWeight: 800 }}>
                    <Toned tone="a">11</Toned> : ☐
                  </span>
                )}
              </div>
            )}
            nudge="Long hand on 6 is half past. Look at how we write half past."
            why={{ 6: "That is where the long hand points. Look at how we write half past.", 0: "Long hand on 12 is o'clock. This one is on 6." }}
            showText="The long hand is on 6. Half past 11. We write 11:30."
            praise="Yes! Half past 11. We write 11:30."
            look={LOOK.write}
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

/**
 * The moving pictures (2026-12-02, built while Mr. Lee was away; side by side):
 * one hour on the clock (5 o'clock → half past 5 → 6 o'clock), and the
 * half-hour trap (half past 8: "The short hand is near 9. It has not got to 9.
 * It is still 8."). Not the CFU's times.
 */
function WatchClock() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      examples={[
        {
          id: "hour",
          label: "One hour",
          spot: LOOK.hands.target,
          lookFrom: 1,
          moreSpots: [
            { spot: LOOK.half.target, lookFrom: 3 },
            { spot: LOOK.write.target, lookFrom: 4 },
          ],
          say: "The short hand tells the hour. The long hand goes around. We write 5:30.",
          render: (p) => <HourSweepPlayer hour={5} {...p} />,
        },
        {
          id: "trap",
          label: "Half past 8",
          spot: LOOK.trap.target,
          lookFrom: 1,
          say: "Half past 8. The short hand is past 8. The hour is still 8.",
          render: (p) => <HalfPastPlayer hour={8} {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [time, setTime] = useState<ClockTime>({ hour: 12, half: false });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchClock />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
          Drag the {S()} around the clock.
        </ReadAloud>
        {!introActive && (
          <button
            type="button"
            className="btn ghost"
            style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}
            onClick={() => setShowCheck((v) => !v)}
          >
            Check for Understanding
          </button>
        )}
      </div>
      <Clock time={time} onChange={setTime} colored size={220} />
      <DigitalTime hour={time.hour} minutes={time.half ? "30" : "00"} />
      <ReadAloud as="p" className="feedback good" style={{ minHeight: 24 }}>
        {time.half ? (
          <>
            Half past {time.hour}. The {L()} is on 6.
          </>
        ) : (
          <>
            {time.hour} o'clock. The {L()} is on 12.
          </>
        )}
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <TimeCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PROBLEM TYPES
// ============================================================================

type Bucket = "exactHour" | "exactHalfHour" | "matchHour" | "matchHalfHour";
const BUCKETS: Bucket[] = ["exactHour", "exactHalfHour", "matchHour", "matchHalfHour"];

/**
 * Read the clock (round 2, 2026-12-02): half past asks the hour first (the trap),
 * then the full time (C2-05 / E2-31); o'clock asks only the time (its "where is
 * the long hand?" pick was always "On 12"). "Finish the time", no "minutes"
 * (E2-27). After a wrong try the clock rings the hand to look at; half past
 * also bands the short hand between the two numbers (C2-03).
 */
function readClockProblem(half: boolean): Problem {
  const hour = randomHour();
  const t: ClockTime = { hour, half };
  const bucket: Bucket = half ? "exactHalfHour" : "exactHour";
  const nextHour = hour === 12 ? 1 : hour + 1;
  const timeStep: Problem["steps"][number] = {
    kind: "ratio",
    prompt: "What time is it? Type the hour. Then finish the time.",
    hint: half ? (
      <>
        The {L()} is on 6. That is half past. The {S()} is past {hour}.
      </>
    ) : (
      <>
        The {L()} is on 12. That is o'clock.
      </>
    ),
    showMe: half ? `The short hand is past ${hour}. The long hand is on 6. It is ${hour}:30.` : `The short hand is on ${hour}. The long hand is on 12. It is ${hour}:00.`,
    explain: `It is ${clockLabel(t)}.`,
    answer: [hour, half ? 30 : 0],
    // Round 1 C1-02 (2026-12-03): the chip and Show me write the time ("7:00", "4:30"), never "7 : 0".
    // Mr. Lee 2026-12-08 (all labs): minutes have 2 digits, so o'clock is "00" ("3:0" is not 3:00).
    answerLabel: clockLabel(t),
    twoDigitB: true,
    // Round 3 C3-07 (2026-12-02): clock reasons, not the engine's ratio messages.
    diagnose: (h, m) => {
      if (h === (half ? 30 : 0) && m === hour) return "The hour goes first.";
      if (h !== hour) return half ? "Type the hour you found. Then finish the time." : "The short hand tells the hour.";
      if (half && m !== 30) return "The long hand is on 6. That is half past.";
      // Round 1 E1-10: no bare "00" for the voice.
      if (!half && m !== 0) return "The long hand is on 12. That is o'clock.";
      return null;
    },
    frame: ["", " : ", ""],
    tones: "none",
  };
  const steps: Problem["steps"] = half
    ? [
        choice(
          {
            prompt: (
              <>
                The {S()} is between {hour} and {nextHour}. What is the hour?
              </>
            ),
            hint: <>The {S()} is not on {nextHour} yet.</>,
            showMe: `The short hand is past ${hour}. It is not on ${nextHour} yet.`,
            explain: `The hour is still ${hour}.`,
          },
          `${hour}`,
          [`${nextHour}`]
        ),
        timeStep,
      ]
    : [timeStep];
  return {
    // Round 3 E3-45: the title names no part of the answer.
    title: "Read the clock",
    bucket,
    story: "Look at the clock.",
    visual: (_done, help) =>
      pointing(help, 0) || pointing(help, 1) ? (
        // Round 3 C3-13: an o'clock miss rings the short hand (the hour is the usual mistake).
        face(t, { ring: half && help?.step === 0 ? "hour" : half ? "minute" : "hour", band: half && help?.step === 0 ? [hour, nextHour] : undefined })
      ) : (
        <Clock time={t} colored />
      ),
    steps,
    wrapUp: `It is ${clockLabel(t)}.`,
  };
}

function matchClockProblem(half: boolean): Problem {
  const hour = randomHour();
  const t: ClockTime = { hour, half };
  const next = hour === 12 ? 1 : hour + 1;
  const bucket: Bucket = half ? "matchHalfHour" : "matchHour";
  return {
    title: "Set the clock",
    bucket,
    story: `Make the clock show ${clockLabel(t)}.`,
    // The diagram panel shows the DIGITAL time only — the clock the student
    // drags lives inside the CustomStep widget below (SetClockHandsStep).
    // Showing the set hands here too would hand over the answer. Round 1 C1-01
    // (2026-12-03): during Show me (and once solved) the clock is drawn set to
    // the time, with the short hand ringed (and banded between the two numbers
    // for half past).
    visual: (done, help) => (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div className="digital-display" aria-label={`Digital time ${clockLabel(t)}`}>
          {clockLabel(t)}
        </div>
        {(done >= 1 || !!help?.showMe) && face(t, { ring: "hour", band: half ? [hour, next] : undefined, size: 180 })}
      </div>
    ),
    // Round 2 C2-05: the "Which hand tells the hour?" pick (always "The short
    // hand") is gone; the Check and the drag already cover it.
    steps: [
      customStep(
        {
          prompt: (
            <>
              Drag the {S()}. Make the clock show {clockLabel(t)}.
            </>
          ),
          // Round 1 E1-11: the student moves only the short hand; the long hand follows.
          hint: half ? (
            <>
              Half past: put the {S()} between two numbers. Then the {L()} is on 6.
            </>
          ) : (
            <>
              O'clock: put the {S()} on the number. Then the {L()} is on 12.
            </>
          ),
          showMe: half ? (
            <>
              Half past {hour}. Put the {S()} between {hour} and {next}. Then the {L()} is on 6.
            </>
          ) : (
            <>
              {hour} o'clock. Put the {S()} on {hour}. Then the {L()} is on 12.
            </>
          ),
          explain: half ? `The short hand is between ${hour} and ${next}. The long hand is on 6.` : `The short hand is on ${hour}. The long hand is on 12.`,
        },
        (onDone, onWrong, onEdit) => <SetClockHandsStep target={t} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
        clockLabel(t)
      ),
    ],
    wrapUp: `${clockLabel(t)}. The short hand is ${half ? `between ${hour} and ${next}` : `on ${hour}`}. The long hand is on ${half ? 6 : 12}.`,
  };
}

function timeProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  if (bucket === "exactHour") return readClockProblem(false);
  if (bucket === "exactHalfHour") return readClockProblem(true);
  if (bucket === "matchHour") return matchClockProblem(false);
  return matchClockProblem(true);
}

export const tellingTime: Unit = {
  id: "tellingTime",
  title: "Tell Time",
  goal: "Tell time to the hour and half hour.",
  standard: "1.MD.3",
  keyIdea: (
    <>
      <p>
        The <Toned tone="a">short hand</Toned> tells the hour. The <Toned tone="b">long hand</Toned> shows o'clock or half past.
      </p>
      <p>
        <Toned tone="b">Long hand</Toned> on 12: o'clock. <Toned tone="b">Long hand</Toned> on 6: half past. At half past, the{" "}
        <Toned tone="a">short hand</Toned> is between two numbers. The hour is the number it just passed.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // This convention (which hand is which, what 12 vs 6 mean on the minute
  // hand, and the half-hour hour-hand rule) is meant to be memorized for the
  // long term, not re-derived — periodically re-gate Practice to confirm it
  // stuck, same convention/value as every other long-term-memorized-fact
  // unit in this app (Conversions, CountingTo120, MakingTen, ...).
  reintroEverySolved: 20,
  problems: [{ label: "Read & Set the Clock", make: timeProblem, buckets: BUCKETS, bucketNames: { exactHour: "Read the clock: o'clock", exactHalfHour: "Read the clock: half past", matchHour: "Match the clock: o'clock", matchHalfHour: "Match the clock: half past" } }],
  requiredBuckets: BUCKETS,
  test: tellingTimeTest,
};
