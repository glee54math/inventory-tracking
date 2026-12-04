import { Clock, clockLabel, type ClockTime } from "../diagrams";
import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, pictureChoice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Tell Time ----------
// Words (MG3 round 1, 2026-12-02): "short hand / long hand" as in Explore and the
// Check (not hour / minute hand); plain, no colors (Tests stay plain).
// 10 single-question generators, self-contained (not imported from
// TellingTime.tsx). Exported individually so ModuleTest.tsx can draw a
// cumulative sample from this unit's own question shapes.
// Round 1 C1-07 (2026-12-03): every generator takes an hour band, and each call
// in one sitting gets its own band, so a sitting can't repeat a question.

const nextOf = (hour: number) => (hour === 12 ? 1 : hour + 1);
const prevOf = (hour: number) => (hour === 1 ? 12 : hour - 1);

/** Reading an exact hour. Distractors: the half-hour of the same hour, and
 *  an adjacent wrong hour — never the half-hour-hand-position misconception
 *  (that's not possible when the minute hand is plainly on 12). */
export const exactHourReadQuestion = (difficulty: "easy" | "medium", lo = 1, hi = 12): TestQuestion[] => {
  const hour = randInt(lo, hi);
  const t: ClockTime = { hour, half: false };
  const wrongHour = ((hour + randInt(1, 3) - 1) % 12) + 1;
  return [
    {
      visual: <Clock time={t} tone="a" />,
      difficulty,
      step: choice(
        { prompt: "What time is it?", hint: "Look at the long hand. On 12 is o'clock.", explain: `It is ${clockLabel(t)}.` },
        clockLabel(t),
        [clockLabel({ hour, half: true }), clockLabel({ hour: wrongHour, half: false })]
      ),
    },
  ];
};

/** Reading a half hour. Distractor #1 targets the named misconception
 *  directly: reading the hour hand as the LATER hour it's approaching. */
export const exactHalfHourReadQuestion = (difficulty: "medium" | "hard", lo = 1, hi = 12): TestQuestion[] => {
  const hour = randInt(lo, hi);
  const t: ClockTime = { hour, half: true };
  const nextHour = nextOf(hour);
  return [
    {
      visual: <Clock time={t} tone="c" />,
      difficulty,
      step: choice(
        {
          prompt: "What time is it?",
          hint: "The short hand is between two numbers. The hour is the number it just passed.",
          explain: `It is ${clockLabel(t)}. The short hand is not on ${nextHour} yet.`,
        },
        clockLabel(t),
        [clockLabel({ hour: nextHour, half: true }), clockLabel({ hour, half: false })]
      ),
    },
  ];
};

/**
 * Digital time given: "Which clock shows 4:30?" — a pick of 3 plain clock
 * pictures (round 1 C1-01, Mr. Lee 2026-12-03; like Check Q4). Practice keeps
 * the drag; a Test can't use a widget that only moves on when it's right.
 * Half past: the right clock, the next-hour trap (5:30, short hand just past 5)
 * and the same hour o'clock (4:00). O'clock: the right clock, half past the
 * same hour (7:30) and the trap half past the hour before (6:30, short hand
 * near 7). The buttons are read as "Clock 1 / 2 / 3", so the voice doesn't
 * say the times.
 */
export const whichClockQuestion = (half: boolean, lo = 1, hi = 12): TestQuestion[] => {
  const hour = randInt(lo, hi);
  const t: ClockTime = { hour, half };
  const others: ClockTime[] = half
    ? [
        { hour: nextOf(hour), half: true }, // trap: reads the hour the short hand is heading to
        { hour, half: false }, // o'clock instead of half past
      ]
    : [
        { hour, half: true }, // half past instead of o'clock
        { hour: prevOf(hour), half: true }, // trap: short hand near the hour, long hand on 6
      ];
  const clocks = shuffle([t, ...others]);
  return [
    {
      visual: null,
      difficulty: half ? "hard" : "medium",
      step: pictureChoice(
        {
          prompt: `Which clock shows ${clockLabel(t)}?`,
          hint: half ? "Half past: the long hand is on 6. The short hand is between two numbers." : "O'clock: the long hand is on 12. The short hand is on the number.",
          // Round 2 E2-17: the explain names the right clock's number (the results page shows labels).
          explain: `Clock ${clocks.indexOf(t) + 1}. ` + (half ? `The short hand is between ${hour} and ${nextOf(hour)}. The long hand is on 6.` : `The short hand is on ${hour}. The long hand is on 12.`),
        },
        // Round 2 E2-17: the number the voice says is printed under each clock.
        clocks.map((c, k) => [
          `Clock ${k + 1}`,
          <span key={k} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <Clock time={c} tone="a" size={120} />
            <span style={{ fontWeight: 800, fontSize: 18 }}>{k + 1}</span>
          </span>,
        ]),
        clocks.indexOf(t)
      ),
    },
  ];
};

export const tellingTimeTest: Unit["test"] = {
  questions: [
    // Round 1 C1-07: hour bands 1–4 / 5–8 / 9–12 for the reads, 1–6 / 7–12 for the picks.
    () => exactHourReadQuestion("easy", 1, 4),
    () => exactHourReadQuestion("easy", 5, 8),
    () => exactHourReadQuestion("medium", 9, 12),
    () => exactHalfHourReadQuestion("medium", 1, 4),
    () => exactHalfHourReadQuestion("hard", 5, 8),
    () => exactHalfHourReadQuestion("hard", 9, 12),
    () => whichClockQuestion(false, 1, 6),
    () => whichClockQuestion(false, 7, 12),
    () => whichClockQuestion(true, 1, 6),
    () => whichClockQuestion(true, 7, 12),
  ],
  passScore: 9,
};
