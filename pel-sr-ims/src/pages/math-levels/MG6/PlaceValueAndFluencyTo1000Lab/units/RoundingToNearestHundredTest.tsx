import { randInt } from "../../../shared/lib/math";
import { choice, numberBlank, sentence, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { drawHundred, drawJayHundred, roundPlan, roundTo, distinct } from "../logic";
import { awayFollow, roundFollow } from "./RoundingToNearestTenTest";

// ---------- end-of-unit test: Rounding to the Nearest Hundred ----------
// Rebuilt 2026-12-05. 10 questions over every Practice bucket (clear, midpoint,
// boundary, mixedDiscrimination, shortcut). Words only: no number line
// (decision 7), no colored words. Imports logic.ts only.

const roundQ = (n: number, unit: 10 | 100, difficulty: TestQuestion["difficulty"]): TestQuestion[] => {
  const p = roundPlan(n, unit);
  const w = unit === 10 ? "ten" : "hundred";
  return [
    {
      visual: null,
      difficulty,
      step: {
        kind: "number",
        prompt: `Round ${n} to the nearest ${w}.`,
        hint: `Find the two ${w}s. Find the middle.`,
        explain: `${n} is between ${p.lo} and ${p.hi}. ${n} rounds to ${p.R}.`,
        answer: p.R,
      },
    },
  ];
};

/** clear, easy. */
export const clearHundredQuestion = () => roundQ(drawHundred("clear"), 100, "easy");
/** clear, easy: past the middle (round up). */
export const upHundredQuestion = () => roundQ(randInt(1, 8) * 100 + randInt(51, 99), 100, "easy");
/** clear, medium: just before the middle (x40-x49): round once. */
export const justBeforeHundredQuestion = () => roundQ(randInt(1, 8) * 100 + 40 + randInt(1, 9), 100, "medium");
/** midpoint, medium: ends in 50 (round up). */
export const midHundredQuestion = () => roundQ(drawHundred("midpoint"), 100, "medium");
/** boundary, hard: 951-999 rounds to 1000. */
export const boundaryHundredQuestion = () => roundQ(drawHundred("boundary"), 100, "hard");

/** clear: "n is between ☐ and ☐." */
export const betweenHundredQuestion = (): TestQuestion[] => {
  const n = drawHundred("clear");
  const p = roundPlan(n, 100);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: sentence({ prompt: `Which two hundreds is ${n} between?`, hint: "Count by hundreds.", explain: `${n} is between ${p.lo} and ${p.hi}.` }, `${n} is between `, numberBlank(p.lo), " and ", numberBlank(p.hi), "."),
    },
  ];
};

/** mixedDiscrimination: the same number, to the nearest ten (one question) and to the nearest hundred (another). */
export const twoWayTenQuestion = () => roundQ(drawHundred("mixed"), 10, "medium");
export const twoWayHundredQuestion = (): TestQuestion[] => {
  const n = drawHundred("mixed");
  const t = roundTo(n, 10);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: {
        kind: "number",
        prompt: `To the nearest ten, ${n} rounds to ${t}. Now round ${n} to the nearest hundred.`,
        hint: `Look at ${n}, not ${t}.`,
        explain: `To the nearest hundred, ${n} rounds to ${roundTo(n, 100)}.`,
        answer: roundTo(n, 100),
      },
    },
  ];
};

/** clear: past the middle? (Yes or No, half each; "No" numbers are just before the middle). */
export const pastMiddleHundredQuestion = (): TestQuestion[] => {
  const past = Math.random() < 0.5;
  const h = randInt(1, 8) * 100;
  const n = past ? h + randInt(51, 69) : h + randInt(41, 49);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice(
        { prompt: `The middle of ${h} and ${h + 100} is ${h + 50}. Is ${n} past the middle?`, hint: `Compare ${n} and ${h + 50}.`, explain: past ? `Yes. ${n} is more than ${h + 50}.` : `No. ${n} is less than ${h + 50}.` },
        past ? "Yes" : "No",
        [past ? "No" : "Yes"]
      ),
      // Q4 (Mr. Lee's own example): "Is 347 past the middle?" → "Round 347 to the nearest hundred." (typed).
      followUp: roundFollow(n, 100),
    },
  ];
};

/** shortcut: Jay changed the tens and ones to 0. Is he right? (Yes or No, half each). */
export const jayHundredQuestion = (): TestQuestion[] => {
  const d = drawJayHundred();
  const p = roundPlan(d.n, 100);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        {
          prompt: `Jay rounds ${d.n} to the nearest hundred. Jay wrote ${d.jay}. He changed the tens and ones digits to 0. Is he right?`,
          hint: `Round ${d.n} yourself first.`,
          explain: `${d.n} rounds to ${p.R}.`,
        },
        d.right ? "Yes" : "No",
        [d.right ? "No" : "Yes"]
      ),
      // Q4 follow-up (typed). It makes sense whatever was picked and does not say who is right.
      followUp: awayFollow(d.n, 100),
    },
  ];
};

export const roundingNearestHundredTest: NonNullable<Unit["test"]> = {
  questions: distinct([
    clearHundredQuestion,
    betweenHundredQuestion,
    pastMiddleHundredQuestion,
    justBeforeHundredQuestion,
    midHundredQuestion,
    boundaryHundredQuestion,
    twoWayTenQuestion,
    twoWayHundredQuestion,
    jayHundredQuestion,
    upHundredQuestion,
  ]),
  passScore: 9,
};
