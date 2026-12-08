import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pick } from "../../../shared/lib/math";
import { tText } from "../diagrams/kit";
import { lineFrames } from "../diagrams/timeScenes";
import { crossPair, hm, longPair, num, rnd, still, timeStep } from "./common";

import { distinctTest } from "./testKit";

// ---------- Unit 2 Test: Get to the Hour (was How Much Time Passed; elapsed time, 3.MD.1) ----------
// 2026-12-07: the two "Is Ben right?" slots are now trips of more than an hour (longTripQuestion).
// Round 6 (C6-15): slot 7 draws not-nice minutes, slot 9 nice minutes; testKit keys every trip by its times.
// Rebuilt 2026-12-06; round 1 (C1-12, C1-13). 10 questions: end time (time
// line 15–30 minutes, words 31–42, words 43–55), how long (time line 15–32,
// words 33–50), start time (time line 15–35, words 36–55), "Is Ben right?"
// (Yes in one slot, No in the other; the follow-up is the first jump, never
// Ben's number, and the whole trip, 2026-12-07), and a trip of more than an hour (60 + 5 to 25 minutes).

// Round 7 (E7-10, lead's call): no "Mia" here; she is Unit 3's checker ("Mia's way"), and both can share a Module Test sitting.
const NAMES = ["Lena", "Ben", "Noor", "Omar", "Rosa", "Sam", "Kai", "Ava"];

export const endTimeQuestion = (words: boolean, min = 15, max = 30): TestQuestion[] => {
  const [s, e] = crossPair(min, max);
  const who = pick(NAMES);
  const f = lineFrames("end", s, e);
  return [
    {
      visual: words ? null : still(f.frames, f.at.ask, `A time line that starts at ${tText(s)}`),
      difficulty: max > 40 ? "hard" : "medium",
      step: timeStep(...hm(e), { prompt: words ? `${who} starts to read at ${tText(s)}. ${who} reads for ${e - s} minutes. When is ${who} done? Hour first, then minutes.` : `Start at ${tText(s)}. Jump ${e - s} minutes. What time is it then? Hour first, then minutes.`, explain: words ? `${who} is done at ${tText(e)}.` : undefined, plain: true }),
    },
  ];
};

export const howLongQuestion = (words: boolean): TestQuestion[] => {
  const [s, e] = words ? crossPair(33, 50) : crossPair(15, 32);
  const who = pick(NAMES);
  const f = lineFrames("long", s, e);
  return [
    {
      visual: words ? null : still(f.frames, f.at.ask, `A time line from ${tText(s)} to ${tText(e)}`),
      difficulty: words ? "hard" : "medium",
      step: num(e - s, { prompt: words ? `${who} plays from ${tText(s)} to ${tText(e)}. How many minutes is that?` : `How many minutes from ${tText(s)} to ${tText(e)}?`, hint: "", explain: `${e - s} minutes.` }),
    },
  ];
};

export const startTimeQuestion = (words: boolean): TestQuestion[] => {
  const [s, e] = words ? crossPair(36, 55) : crossPair(15, 35);
  const who = pick(NAMES);
  const f = lineFrames("start", s, e);
  return [
    {
      visual: words ? null : still(f.frames, f.at.ask, `A time line that ends at ${tText(e)}`),
      difficulty: "hard",
      step: timeStep(...hm(s), { prompt: words ? `${who} painted for ${e - s} minutes. ${who} stopped at ${tText(e)}. When did ${who} start? Hour first, then minutes.` : `A show ended at ${tText(e)}. The show lasted ${e - s} minutes. When did it start? Hour first, then minutes.`, explain: words ? `${who} started at ${tText(s)}.` : `The show started at ${tText(s)}.`, plain: true }),
    },
  ];
};

/**
 * A trip of more than an hour, any minutes (was "Is Ben right?"; Mr. Lee
 * 2026-12-07: no Ben Yes / No, a Yes put the total in the question). Words
 * only; the Practice "More than an hour" kind draws it with no picture half
 * the time.
 */
export const longTripQuestion = (nice?: boolean): TestQuestion[] => {
  const [s, e] = longPair(nice);
  const who = pick(NAMES);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: num(e - s, { prompt: `${who} goes on a trip from ${tText(s)} to ${tText(e)}. How many minutes is the trip?`, hint: "", explain: `${Math.ceil(s / 60) * 60 - s} + ${e - Math.ceil(s / 60) * 60} = ${e - s} minutes.` }),
    },
  ];
};

/** A trip of more than an hour: 60 + 5 to 25 minutes (C1-12; the Practice "Is Ben right?" kind). */
export const hourQuestion = (): TestQuestion[] => {
  const h = rnd(1, 12);
  const m = 5 * rnd(1, 7);
  const s = h * 60 + m;
  const e = s + 60 + 5 * rnd(1, 5);
  return [{ visual: null, difficulty: "medium", step: num(e - s, { prompt: `How many minutes is it from ${tText(s)} to ${tText(e)}?`, hint: "", explain: `1 hour is 60 minutes. It is ${e - s} minutes.` }) }];
};

export const elapsedTimeAndIntervalsTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => endTimeQuestion(false, 15, 30),
      () => howLongQuestion(false),
      () => hourQuestion(),
      () => endTimeQuestion(true, 31, 42),
      () => howLongQuestion(true),
      () => startTimeQuestion(false),
      () => longTripQuestion(false),
      () => startTimeQuestion(true),
      () => longTripQuestion(true),
      () => endTimeQuestion(true, 43, 55),
    ],
    0
  ),
  passScore: 9,
};
