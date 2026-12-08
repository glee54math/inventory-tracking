import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { hr12, timeText } from "../diagrams/kit";
import { readFrames } from "../diagrams/timeScenes";
import { SetClockInput, setGrade, setText } from "../diagrams/SetClock";
import { num, rnd, still, timeStep, yn } from "./common";
import { distinctTest } from "./testKit";

// ---------- Unit 1 Test: Telling Time to the Minute (3.MD.1) ----------
// Rebuilt 2026-12-06. 10 questions: read clocks (on a 5, to the minute, past
// the 6), minutes only, words only, set the hands (2), near the hour Yes / No
// with a follow-up (Yes in one slot, No in the other), minutes to the hour (a clock).
// No colored words on a Test; every time is typed hour : minutes.

const offFive = (a: number, b: number) => {
  let m = rnd(a, b);
  while (m % 5 === 0) m = rnd(a, b);
  return m;
};

const CLOCK = "A clock";

/** Read the clock (a time on a 5, to the minute, or past the 6). */
export const readQuestion = (kind: "five" | "early" | "late"): TestQuestion[] => {
  const h = rnd(1, 12);
  const m = kind === "five" ? 5 * rnd(1, 11) : kind === "early" ? offFive(6, 29) : offFive(31, 57);
  const f = readFrames(h, m);
  return [{ visual: still(f.frames, f.at.ask, CLOCK), difficulty: kind === "five" ? "easy" : kind === "early" ? "medium" : "hard", step: timeStep(h, m, { prompt: "What time is it? Hour first, then minutes.", plain: true }) }];
};

/** How many minutes past the hour (a clock). */
export const minutesQuestion = (): TestQuestion[] => {
  const h = rnd(1, 12);
  const m = offFive(11, 54);
  const f = readFrames(h, m);
  return [{ visual: still(f.frames, f.at.ask, CLOCK), difficulty: "medium", step: num(m, { prompt: "How many minutes past the hour?", hint: "", explain: `${m} minutes.` }) }];
};

/** Words only: the minute hand is r small marks past the number k. */
export const wordsQuestion = (): TestQuestion[] => {
  const k = rnd(2, 10);
  const r = rnd(1, 4);
  return [{ visual: null, difficulty: "medium", step: num(5 * k + r, { prompt: `The minute hand is ${r} small ${r === 1 ? "mark" : "marks"} past the ${k}. How many minutes past the hour is it?`, hint: "", explain: `${5 * k} and ${r} more: ${5 * k + r} minutes.` }) }];
};

/** Set the hands (graded on Done). */
export const setQuestion = (late: boolean): TestQuestion[] => {
  const h = rnd(1, 12);
  const m = late ? offFive(31, 57) : offFive(6, 29);
  return [
    {
      visual: null,
      difficulty: late ? "hard" : "medium",
      step: {
        kind: "custom",
        prompt: `Show ${timeText(h, m)} on the clock. Then tap Done.`,
        hint: "",
        explain: `The clock shows ${timeText(h, m)}.`,
        resultText: timeText(h, m),
        grade: setGrade(h, m),
        inputText: setText,
        render: (onDone, _w, _e, prev) => <SetClockInput h={h} m={m} test prev={prev?.[0]} onDone={onDone} />,
      },
    },
  ];
};

/** Near the hour: "Is it past N o'clock?" (`yes` decides), then the time. */
export const nearHourQuestion = (yes: boolean): TestQuestion[] => {
  const N = rnd(1, 12);
  const h = yes ? N : hr12(N - 1);
  const m = yes ? rnd(1, 9) : rnd(46, 59);
  const f = readFrames(h, m);
  return [
    {
      visual: still(f.frames, f.at.ask, CLOCK),
      difficulty: "hard",
      step: yn(yes, `The hour hand is near ${N}. Is it past ${N} o'clock?`, yes ? `Yes. The minute hand is past the 12.` : `No. The minute hand is not at the 12 yet.`),
      // Follow-up (Mr. Lee 2026-12-05): the fact that decides it, asked the same way for Yes and No.
      followUp: timeStep(h, m, { prompt: "What time is it? Hour first, then minutes.", plain: true }),
    },
  ];
};

/** A clock just before the hour: how many minutes until the next hour. */
export const untilQuestion = (): TestQuestion[] => {
  const h = rnd(1, 12);
  const m = rnd(47, 57);
  const f = readFrames(h, m);
  return [{ visual: still(f.frames, f.at.ask, CLOCK), difficulty: "hard", step: num(60 - m, { prompt: `How many minutes until ${hr12(h + 1)}:00?`, hint: "", explain: `It is ${timeText(h, m)}. An hour is 60 minutes. ${m} + ${60 - m} = 60. ${60 - m} minutes.` }) }];
};

export const tellingTimeToTheMinuteTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => readQuestion("five"),
      () => readQuestion("early"),
      () => minutesQuestion(),
      () => wordsQuestion(),
      () => setQuestion(false),
      () => readQuestion("late"),
      (s) => nearHourQuestion(s.yes(0)),
      (s) => nearHourQuestion(s.yes(1)),
      () => setQuestion(true),
      () => untilQuestion(),
    ],
    2
  ),
  passScore: 9,
};
