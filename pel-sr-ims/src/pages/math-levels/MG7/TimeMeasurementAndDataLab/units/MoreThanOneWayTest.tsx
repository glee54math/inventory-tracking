import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pick } from "../../../shared/lib/math";
import { tText } from "../diagrams/kit";
import { hm, num, timeStep, yn } from "./common";
import { drawFor, miaDraw, miaWords, wayFits, type WayId } from "./waysLogic";
import { distinctTest } from "./testKit";

// ---------- Unit 3 Test: More Than One Way (elapsed time, 3.MD.1) ----------
// Round 6 (C6-11): the quick way behind the 7 "how many minutes" questions is about
// 19–21% each (slots 1 and 4 start 1:xx–6:xx, slot 10 starts 7:xx–12:xx).
// New 2026-12-07 (mockup-elapsed 4e): the answer is graded, any way is OK. No
// picture, no hint, no Key Idea (Tests). 10 questions: 4 "how many minutes"
// with not-nice minutes, 2 with nice minutes, 2 Mia's way (one Yes, one No,
// each with a "how many minutes" follow-up; both parts must be right), 1 trip
// of more than an hour, 1 end time (a little less than an hour). The quick way
// behind each draw is spread over all five ways (decision 7 note). Self-
// contained: imports waysLogic / common, never the unit file.

const NAMES = ["Lena", "Ben", "Omar", "Rosa", "Sam", "Kai", "Ava", "Noor"];

/** How many minutes from s to e? (`best` = the way the cue picks for the numbers drawn). */
export const anyWayQuestion = (best: WayId, nice = false, hours?: [number, number]): TestQuestion[] => {
  const { s, e } = drawFor(best, nice, hours);
  const who = pick(NAMES);
  return [
    {
      visual: null,
      difficulty: nice ? "medium" : "hard",
      step: num(e - s, { prompt: `${who} plays from ${tText(s)} to ${tText(e)}. How many minutes is that?`, hint: "", explain: `${e - s} minutes.` }),
    },
  ];
};

/**
 * Is Mia right? (`yes` decides), then "How many minutes is the trip?" (does not give away part 1).
 * Round 6 (C6-03, E6-10): the same words as Practice (`miaWords`): her second move is always
 * "then to {end}", and "added" / "took away" are each right about half the time.
 */
export const miaQuestion = (yes: boolean): TestQuestion[] => {
  const { w, add } = miaDraw(yes);
  const { s, e } = w;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: yn(yes, `A trip is from ${tText(s)} to ${tText(e)}. ${miaWords(w, add)} Is Mia right?`, yes ? "Yes." : w.back ? "No. Coming back takes away." : "No. Forward jumps add."),
      followUp: num(w.total, { prompt: `How many minutes is the trip from ${tText(s)} to ${tText(e)}?`, hint: "", explain: `${w.total} minutes.` }),
    },
  ];
};

/** A trip of more than an hour, end minutes bigger (any minutes, not only 5s). */
export const longerQuestion = (): TestQuestion[] => anyWayQuestion("hourFirst", false);

/** When does it end? A trip a little less than an hour (48–58 minutes). */
export const endPastQuestion = (): TestQuestion[] => {
  for (;;) {
    const h = 1 + Math.floor(Math.random() * 12);
    const sm = 1 + Math.floor(Math.random() * 58);
    const len = 60 - (2 + Math.floor(Math.random() * 11));
    const s = h * 60 + sm;
    const e = s + len;
    if (!wayFits("past", s, e)) continue;
    const who = pick(NAMES);
    return [
      {
        visual: null,
        difficulty: "hard",
        step: timeStep(...hm(e), { prompt: `${who} starts to read at ${tText(s)}. ${who} reads for ${len} minutes. When is ${who} done? Hour first, then minutes.`, explain: `${who} is done at ${tText(e)}.`, plain: true }),
      },
    ];
  }
};

export const moreThanOneWayTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => anyWayQuestion("tensOnes", false, [1, 6]),
      () => anyWayQuestion("past", false),
      (s) => miaQuestion(s.yes(0)),
      () => anyWayQuestion("nicePast", false, [1, 6]),
      // C6-07 / C6-11: no nice "Tens, then ones"; this nice slot is one of the three other ways.
      () => anyWayQuestion(pick<WayId>(["hour", "past", "hourFirst"]), true),
      () => longerQuestion(),
      () => anyWayQuestion("hour", false),
      () => endPastQuestion(),
      (s) => miaQuestion(s.yes(1)),
      // C6-11: a second same-hour question (was a 2nd "Jump 1 hour first"), starts 7:xx–12:xx.
      () => anyWayQuestion(pick<WayId>(["tensOnes", "nicePast"]), false, [7, 12]),
    ],
    2
  ),
  passScore: 9,
};
