import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { laterFrames, readTimeFrames, timeText } from "../diagrams/scenesTime";
import { AM_THINGS, PM_THINGS, hours12, minute5, nextHour, noRepeat } from "../logic";

// ---------- Unit 4 Test: Telling Time to 5 Minutes ----------
// Self-contained (never imports the unit file). Plain words (no colors).

/**
 * Read a clock: the minutes (count by 5s) or the hour (near the next number is
 * the trap). `range` (round 1 MMC1-20): the two near-hour questions draw from
 * different minutes, so they are never the same question.
 */
export const readClockQuestion = (near: boolean, ask: "minutes" | "hour", range?: [number, number]): TestQuestion[] => {
  const h = hours12();
  const m = range ? minute5(range[0], range[1]) : near ? minute5(40, 55) : minute5(5, 35);
  const f = readTimeFrames(h, m);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.ask} label="A clock" />,
      difficulty: near ? "hard" : "easy",
      step:
        ask === "minutes"
          ? { kind: "number", prompt: "How many minutes?", hint: "", explain: `${timeText(h, m)}: ${m} minutes.`, answer: m }
          : choice({ prompt: "What time is it?", hint: "", explain: `It is ${timeText(h, m)}.` }, timeText(h, m), 
              // Reads the next hour; swaps the hands.
              [timeText(nextHour(h), m), timeText(m / 5, (h % 12) * 5)].filter((x, i, a) => a.indexOf(x) === i && x !== timeText(h, m))
            ),
    },
  ];
};

/** a.m. or p.m. from what someone is doing (words only). */
const amPmQuestionOnce = (): TestQuestion[] => {
  const pm = Math.random() < 0.5;
  const it = pick(pm ? PM_THINGS : AM_THINGS);
  const h = randInt(it.h[0], it.h[1]);
  const m = minute5(0, 55);
  const who = pick(["Sam", "Ana", "Leo", "Mia"] as const);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: choice({ prompt: `${who} ${it.what} at ${timeText(h, m)}. a.m. or p.m.?`, hint: "", explain: pm ? "After noon is p.m." : "Before noon is a.m." }, pm ? "p.m." : "a.m.", [pm ? "a.m." : "p.m."]),
    },
  ];
};

/** Minutes in an hour / half an hour (words only). */
export const factsQuestion = (half: boolean): TestQuestion[] => [
  {
    visual: null,
    difficulty: "easy",
    step: { kind: "number", prompt: half ? "How many minutes are in half an hour?" : "How many minutes are in 1 hour?", hint: "", explain: half ? "30 minutes." : "60 minutes.", answer: half ? 30 : 60 },
  },
];

/** Time later, across the hour: pick the new time. */
export const elapsedQuestion = (): TestQuestion[] => {
  const h = hours12();
  const add = pick([10, 15]);
  const m = 5 * randInt((60 - add) / 5, 11);
  const t2 = h * 60 + m + add;
  const h2 = Math.floor(t2 / 60) % 12 || 12;
  const m2 = t2 % 60;
  const f = laterFrames(h, m, add, false);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.ask} label="A clock" />,
      difficulty: "hard",
      step: choice(
        { prompt: `It is ${timeText(h, m)}. What time is it ${add} minutes later?`, hint: "", explain: `${timeText(h, m)} + ${add} minutes = ${timeText(h2, m2)}.` },
        timeText(h2, m2),
        // Keeps the old hour; adds past 60.
        [timeText(h, m2), `${h}:${m + add}`]
      ),
    },
  ];
};

/** Round 2: the two in a sitting are never the same question (noRepeat). */
export const amPmQuestion = noRepeat(amPmQuestionOnce);

export const tellingTime5MinTest: Unit["test"] = {
  questions: [
    () => readClockQuestion(false, "minutes"),
    () => readClockQuestion(false, "hour"),
    () => readClockQuestion(true, "minutes"),
    () => readClockQuestion(true, "hour", [40, 45]),
    () => readClockQuestion(true, "hour", [50, 55]),
    () => amPmQuestion(),
    () => amPmQuestion(),
    () => factsQuestion(false),
    () => factsQuestion(true),
    () => elapsedQuestion(),
  ],
  passScore: 9,
};
