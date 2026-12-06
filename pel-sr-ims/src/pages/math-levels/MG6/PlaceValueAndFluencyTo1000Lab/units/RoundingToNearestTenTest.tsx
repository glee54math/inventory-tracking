import { randInt } from "../../../shared/lib/math";
import { choice, numberBlank, sentence, type NumberStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { SIDE_LABEL, drawJayTen, drawTen, roundPlan, distinct } from "../logic";

// ---------- end-of-unit test: Rounding to the Nearest Ten ----------
// Rebuilt 2026-12-05. 10 questions over every Practice bucket (clear, midpoint,
// boundary, threeDigit, shortcut). Words only: no number line (decision 7), no
// colored words. Imports logic.ts only (never the unit file).

const roundQ = (n: number, difficulty: TestQuestion["difficulty"]): TestQuestion[] => {
  const p = roundPlan(n, 10);
  return [
    {
      visual: null,
      difficulty,
      step: {
        kind: "number",
        prompt: `Round ${n} to the nearest ten.`,
        hint: "Find the two tens. Find the middle.",
        explain: `${n} is between ${p.lo} and ${p.hi}. ${n} rounds to ${p.R}.`,
        answer: p.R,
      },
    },
  ];
};

/** A typed follow-up to a Yes / No question (Q4): "Round 396 to the nearest ten." */
export const roundFollow = (n: number, unit: 10 | 100): NumberStep => {
  const p = roundPlan(n, unit);
  const w = unit === 10 ? "ten" : "hundred";
  return { kind: "number", prompt: `Round ${n} to the nearest ${w}.`, hint: `Find the two ${w}s. Find the middle.`, explain: `${n} rounds to ${p.R}.`, answer: p.R };
};

/**
 * The typed follow-up to "Is Jay right?" (Q4): "How far is 468 from the nearest ten?" Its answer is
 * never printed in the question (Jay's number is the rounded number half the time, so "Round 468"
 * would be).
 */
export const awayFollow = (n: number, unit: 10 | 100): NumberStep => {
  const p = roundPlan(n, unit);
  const w = unit === 10 ? "ten" : "hundred";
  const d = Math.abs(n - p.R);
  return { kind: "number", prompt: `How far is ${n} from the nearest ${w}?`, hint: `Round ${n} first. Then count.`, explain: `${n} rounds to ${p.R}. ${n} is ${d} away from ${p.R}.`, answer: d };
};

/** clear, easy: a 2-digit number. */
export const clearTenQuestion = () => roundQ(drawTen("clear"), "easy");
/** midpoint, medium: a 2-digit number that ends in 5 (round up; the 3-digit one is midThreeTenQuestion). */
export const midTenQuestion = () => roundQ(randInt(1, 8) * 10 + 5, "medium");
/** threeDigit, medium. */
export const threeDigitTenQuestion = () => roundQ(drawTen("threeDigit"), "medium");
/** boundary, hard: the last ten of a hundred. */
export const boundaryTenQuestion = () => roundQ(drawTen("boundary"), "hard");
/** midpoint, hard: a 3-digit number that ends in 5. */
export const midThreeTenQuestion = () => roundQ(randInt(10, 98) * 10 + 5, "hard");
/** clear, medium: just before the middle (x4), the "round up because it is close" trap. */
export const justBeforeTenQuestion = () => roundQ(randInt(11, 98) * 10 + 4, "medium");

/** clear: "n is between ☐ and ☐." */
export const betweenTenQuestion = (): TestQuestion[] => {
  const n = drawTen(Math.random() < 0.5 ? "clear" : "threeDigit");
  const p = roundPlan(n, 10);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: sentence({ prompt: `Which two tens is ${n} between?`, hint: "Count by tens.", explain: `${n} is between ${p.lo} and ${p.hi}.` }, `${n} is between `, numberBlank(p.lo), " and ", numberBlank(p.hi), "."),
    },
  ];
};

/** clear / midpoint: before, in or past the middle (a third each). */
export const sideTenQuestion = (): TestQuestion[] => {
  const side = (["before", "middle", "past"] as const)[randInt(0, 2)];
  const base = randInt(2, 98) * 10;
  const n = side === "middle" ? base + 5 : side === "before" ? base + randInt(1, 4) : base + randInt(6, 9);
  const p = roundPlan(n, 10);
  const opts = [SIDE_LABEL.before, SIDE_LABEL.middle, SIDE_LABEL.past];
  return [
    {
      visual: null,
      difficulty: "medium",
      step: {
        kind: "choice",
        prompt: `${n} is between ${p.lo} and ${p.hi}. The middle is ${p.mid}. Where is ${n}?`,
        hint: `Compare ${n} and ${p.mid}.`,
        explain: `${SIDE_LABEL[p.side]}.`,
        choices: opts,
        correct: opts.indexOf(SIDE_LABEL[p.side]),
      },
    },
  ];
};

/** boundary: did the hundreds digit change? (Yes or No, half each). */
export const hundredsDigitTenQuestion = (): TestQuestion[] => {
  const n = drawTen("boundary", { threeOnly: true });
  const p = roundPlan(n, 10);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        { prompt: `Round ${n} to the nearest ten. Did the hundreds digit change?`, hint: "Round first. Then look at the hundreds digit.", explain: `${n} rounds to ${p.R}.` },
        p.hundredsChange ? "Yes" : "No",
        [p.hundredsChange ? "No" : "Yes"]
      ),
      // Q4 (Mr. Lee 2026-12-05): a typed follow-up. It does not say what n rounds to.
      followUp: roundFollow(n, 10),
    },
  ];
};

/** shortcut: Jay changed the ones digit to 0. Is he right? (Yes or No, half each). */
export const jayTenQuestion = (): TestQuestion[] => {
  const d = drawJayTen();
  const p = roundPlan(d.n, 10);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        {
          prompt: `Jay rounds ${d.n} to the nearest ten. Jay wrote ${d.jay}. He changed the ones digit to 0. Is he right?`,
          hint: `Round ${d.n} yourself first.`,
          explain: `${d.n} rounds to ${p.R}.`,
        },
        d.right ? "Yes" : "No",
        [d.right ? "No" : "Yes"]
      ),
      // Q4 follow-up (typed). It makes sense whatever was picked and does not say who is right.
      followUp: awayFollow(d.n, 10),
    },
  ];
};

export const roundingNearestTenTest: NonNullable<Unit["test"]> = {
  questions: distinct([
    clearTenQuestion,
    betweenTenQuestion,
    sideTenQuestion,
    midTenQuestion,
    threeDigitTenQuestion,
    justBeforeTenQuestion,
    boundaryTenQuestion,
    hundredsDigitTenQuestion,
    jayTenQuestion,
    midThreeTenQuestion,
  ]),
  passScore: 9,
};
