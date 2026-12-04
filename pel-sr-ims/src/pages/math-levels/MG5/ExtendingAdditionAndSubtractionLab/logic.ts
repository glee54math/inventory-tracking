// Pure math helpers for MG5 Extending Addition & Subtraction (rebuilt 2026-12-03).
// The pictures (diagrams/Moves.tsx), the Practice steps and the Tests all read
// the same numbers from here, so the picture and the grading can't drift apart.
// No JSX and no colors: Tests import this file too.
//
// Method (Mr. Lee 2026-12-03, decision 3): put each place together with the
// blocks; "10 ones make a new ten", "10 tens make a new hundred", "Break a ten
// into 10 ones", "Break a hundred into 10 tens". Written work is place sums:
// "Tens: 30 + 20 = 50. Ones: 8 + 5 = 13. 50 + 13 = 63." The words carry,
// borrow, regroup and column are not used anywhere students see or hear.

import { pick, randInt, shuffle } from "../../shared/lib/math";

export interface Digits3 {
  h: number;
  t: number;
  o: number;
}

/** Hundreds, tens, ones (1000 is 10 hundreds). */
export const digitsOf = (n: number): Digits3 => ({ h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 });

/** "1 hundred" / "3 hundreds" (plain text; Tests use these). */
export const hundredsW = (n: number) => `${n} ${n === 1 ? "hundred" : "hundreds"}`;
export const tensW = (n: number) => `${n} ${n === 1 ? "ten" : "tens"}`;
export const onesW = (n: number) => `${n} ${n === 1 ? "one" : "ones"}`;

/**
 * Round 2 (E2-03): "Now there is 1 hundred." / "Now there are 4 hundreds." /
 * "Now there are no tens." (the verb agrees; no "there are 0 tens").
 */
export const nowThere = (n: number, one: string, many: string) => (n === 0 ? `Now there are no ${many}.` : n === 1 ? `Now there is 1 ${one}.` : `Now there are ${n} ${many}.`);

/**
 * Round 1 (C1-12): the hint for two one-digit ones. Over 10: make a ten in
 * MG2's words, not "count on 6". Count on only when the sum is 10 or less.
 * Round 2 (E2-08): "Make 10 first." (MG2's later phrase); no "its ten" with no
 * ten frame on screen.
 */
export function onesFactHint(x: number, y: number): string {
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  if (big + small > 10) return `Keep ${big} whole. Make 10 first. Then add the rest.`;
  return `Start at ${big}. Count on ${small}.`;
}

/** Round 1 (C1-12): a near-miss reason for 7 + 6 typed as 12 or 14 ("7 + 3 is 10. Then 3 more."). */
export function onesFactWhy(x: number, y: number): string {
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  const fill = 10 - big;
  if (big + small > 10) return `${big} + ${fill} is 10. Then ${small - fill} more.`;
  return `Start at ${big}. Count on ${small} again.`;
}

/**
 * Round 2 (E2-01 + C2-05): "What went wrong?" choices for a wrong 2-digit sum, each one
 * checkable against the numbers: the ones written as they are (38 + 25 = 513: "She wrote
 * 13 for the ones."), the new ten left out (53: "Her answer is 10 too small."), and one
 * that is false for both ("She did not add the tens."). Practice and the Unit 5 Test.
 */
export const wentWrongChoices = (pron: string, oSum: number) => {
  const He = pron === "she" ? "She" : "He";
  const His = pron === "she" ? "Her" : "His";
  return { glued: `${He} wrote ${oSum} for the ones.`, noTen: `${His} answer is 10 too small.`, tens: `${He} did not add the tens.` };
};

// ---------------------------------------------------------------------------
// Adding: put each place together
// ---------------------------------------------------------------------------

export interface PlaceSums {
  nums: number[];
  /** What each number's hundreds / tens / ones are worth (300, 40, 8). */
  hv: number[];
  tv: number[];
  ov: number[];
  /** The place sums as values: 300 + 100 = 400, 40 + 30 = 70, 8 + 5 = 13. */
  hSum: number;
  tSum: number;
  oSum: number;
  total: number;
  /** New tens the ones make (13 ones → 1), and new hundreds the tens make after that. */
  newTens: number;
  newHundreds: number;
}

export function placeSums(nums: number[]): PlaceSums {
  const hv = nums.map((n) => digitsOf(n).h * 100);
  const tv = nums.map((n) => digitsOf(n).t * 10);
  const ov = nums.map((n) => digitsOf(n).o);
  const hSum = hv.reduce((a, b) => a + b, 0);
  const tSum = tv.reduce((a, b) => a + b, 0);
  const oSum = ov.reduce((a, b) => a + b, 0);
  const newTens = Math.floor(oSum / 10);
  const newHundreds = Math.floor((tSum / 10 + newTens) / 10);
  return { nums, hv, tv, ov, hSum, tSum, oSum, total: hSum + tSum + oSum, newTens, newHundreds };
}

/** "40 + 30" (the parts that are not 0). */
export const plusList = (vals: number[]) => vals.join(" + ");

// ---------------------------------------------------------------------------
// Subtracting: take away each place, breaking a ten / a hundred when needed
// ---------------------------------------------------------------------------

export interface TakePlan {
  a: number;
  b: number;
  A: Digits3;
  B: Digits3;
  /** Not enough ones: break a ten (or, with no tens, a hundred first). */
  breakTen: boolean;
  /** The tens place of `a` is 0 and a ten must be broken: break a hundred first. */
  zeroTens: boolean;
  /** Ones after breaking (12 for 62 − 27). */
  onesNow: number;
  /** Tens after the ones step (4 for 352 − 127). */
  tensAfterOnes: number;
  /** Not enough tens after the ones step: break a hundred into 10 tens. */
  breakHundred: boolean;
  /** Tens after that break (12 for 524 − 163). */
  tensNow: number;
  /** Hundreds left to take from after any breaks. */
  hundredsNow: number;
  onesLeft: number;
  tensLeft: number;
  hundredsLeft: number;
  diff: number;
}

export function takePlan(a: number, b: number): TakePlan {
  const A = digitsOf(a);
  const B = digitsOf(b);
  let h = A.h;
  let t = A.t;
  let o = A.o;
  const breakTen = o < B.o;
  let zeroTens = false;
  if (breakTen) {
    if (t === 0) {
      zeroTens = true;
      h -= 1;
      t += 10;
    }
    t -= 1;
    o += 10;
  }
  const onesNow = o;
  const tensAfterOnes = t;
  const breakHundred = t < B.t;
  if (breakHundred) {
    h -= 1;
    t += 10;
  }
  return {
    a,
    b,
    A,
    B,
    breakTen,
    zeroTens,
    onesNow,
    tensAfterOnes,
    breakHundred,
    tensNow: t,
    hundredsNow: h,
    onesLeft: o - B.o,
    tensLeft: t - B.t,
    hundredsLeft: h - B.h,
    diff: a - b,
  };
}

// ---------------------------------------------------------------------------
// "Close to" a hundred (CA 2.NBT.7.1; never the word "round", decision 4)
// ---------------------------------------------------------------------------

/** The hundred a number is close to. Only used on numbers whose tens are not 4 or 5 (no "half way" cases). */
export const closeTo = (n: number) => Math.round(n / 100) * 100;

/** A 3-digit number that is clearly close to one hundred: tens 0–3 or 6–9, and not a hundred itself. */
export function clearNumber(lo = 101, hi = 899): number {
  let n: number;
  do {
    n = randInt(lo, hi);
  } while (n % 100 === 0 || [4, 5].includes(digitsOf(n).t));
  return n;
}

// ---------------------------------------------------------------------------
// Number draws (Practice buckets and Tests share them)
// ---------------------------------------------------------------------------

/** Two 2-digit numbers; `newTen` says whether the ones make 10 or more. Sum ≤ 99. */
export function drawTwo(newTen: boolean): [number, number] {
  for (;;) {
    const at = randInt(1, 7);
    const bt = randInt(1, 8 - at);
    let ao: number;
    let bo: number;
    if (newTen) {
      ao = randInt(2, 9);
      bo = randInt(Math.max(1, 10 - ao), 9);
      if (at + bt + 1 > 9) continue;
    } else {
      ao = randInt(1, 8);
      bo = randInt(1, 9 - ao);
    }
    const a = at * 10 + ao;
    const b = bt * 10 + bo;
    if (a === b) continue;
    return [a, b];
  }
}

/**
 * 3 or 4 two-digit numbers with sum ≤ 99. `onesBand`: "teen" = the ones make 10–19
 * (1 new ten), "many" = 20 or more (2 or more new tens), "under" = less than 10.
 */
export function drawMany(count: 3 | 4, onesBand: "under" | "teen" | "many"): number[] {
  for (;;) {
    const ones = Array.from({ length: count }, () => randInt(1, 9));
    const oSum = ones.reduce((s, x) => s + x, 0);
    if (onesBand === "under" && oSum >= 10) continue;
    if (onesBand === "teen" && (oSum < 10 || oSum > 19)) continue;
    if (onesBand === "many" && oSum < 20) continue;
    // Round 1: "22 ones make ☐ new tens and 2 ones" would print its own answer.
    if (onesBand === "many" && oSum % 10 === Math.floor(oSum / 10)) continue;
    const room = 9 - Math.floor(oSum / 10); // tens left for the numbers
    if (room < count) continue;
    const tens = Array.from({ length: count }, () => 1);
    // Round 1 (C1-13): use more of the room, so not every number is a teen.
    let extra = randInt(Math.floor((room - count) / 2), room - count);
    while (extra > 0) {
      const i = randInt(0, count - 1);
      if (tens[i] < 8) {
        tens[i] += 1;
        extra -= 1;
      }
    }
    const nums = tens.map((t, i) => t * 10 + ones[i]);
    if (new Set(nums).size < count) continue;
    // Round 1 (C1-13): the ones sum is never one of the numbers on screen.
    if (nums.includes(oSum)) continue;
    return nums;
  }
}

/**
 * 4 two-digit numbers where exactly one pair of ones makes 10 and the other two
 * ones do not make 10 with anything (the "Find a ten first" idea). Returns the
 * numbers and the index pair that makes 10. Sum ≤ 99.
 */
export function drawFindTen(): { nums: number[]; pair: [number, number] } {
  for (;;) {
    const x = randInt(1, 9);
    const y = 10 - x;
    if (x === y) continue;
    const p = randInt(1, 8);
    const q = randInt(1, 8);
    const ones = [x, y, p, q];
    // Only one pair makes 10.
    let pairs = 0;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (ones[i] + ones[j] === 10) pairs += 1;
    if (pairs !== 1) continue;
    const oSum = x + y + p + q;
    const room = 9 - Math.floor(oSum / 10);
    if (room < 4) continue;
    const tens = [1, 1, 1, 1];
    let extra = randInt(0, room - 4);
    while (extra > 0) {
      tens[randInt(0, 3)] += 1;
      extra -= 1;
    }
    // Mix the order so the pair is not always first and third.
    const order = shuffle([0, 1, 2, 3]);
    const nums = order.map((k) => tens[k] * 10 + ones[k]);
    if (new Set(nums).size < 4) continue;
    // Round 1 (C1-13): the ones sum is never one of the numbers on screen.
    if (nums.includes(oSum)) continue;
    const pi = order.indexOf(0);
    const pj = order.indexOf(1);
    return { nums, pair: pi < pj ? [pi, pj] : [pj, pi] };
  }
}

/**
 * Two 3-digit numbers, sum ≤ 999. `kind`: "none" no new ten or hundred, "one" a new
 * ten or a new hundred (not both), "both" a new ten and a new hundred.
 */
export function drawAdd3(kind: "none" | "one" | "both"): [number, number] {
  for (;;) {
    const a = randInt(101, 799);
    const b = randInt(101, 899);
    if (a + b > 999 || a % 100 === 0 || b % 100 === 0) continue;
    const s = placeSums([a, b]);
    const nt = s.newTens > 0;
    const nh = s.newHundreds > 0;
    if (kind === "none" && (nt || nh)) continue;
    if (kind === "one" && nt === nh) continue;
    if (kind === "both" && !(nt && nh)) continue;
    // Keep the ones of each number non-zero (every place does something).
    if (digitsOf(a).o === 0 || digitsOf(b).o === 0 || digitsOf(a).t === 0 || digitsOf(b).t === 0) continue;
    return [a, b];
  }
}

/** 2-digit a − b (b 2-digit, a > b); `breakTen` decides whether the ones are short. */
export function drawSub2(breakTen: boolean): [number, number] {
  for (;;) {
    const a = randInt(31, 98);
    const b = randInt(12, a - 10);
    const A = digitsOf(a);
    const B = digitsOf(b);
    // Round 1 (C1-05): never "take away 0 ones"; (C1-13) the answer is never b itself (a = 2b).
    if (B.t === 0 || B.o === 0 || A.o === B.o || A.o === 2 * B.o || A.o + 10 === 2 * B.o || a === 2 * b) continue;
    if (breakTen !== A.o < B.o) continue;
    if (A.t === B.t && breakTen) continue;
    return [a, b];
  }
}

/**
 * 3-digit a − b. `kind`: "noBreak", "breakTen" (ones short, tens fine),
 * "breakHundred" (ones fine, tens short), "both" (ones short, then tens short;
 * round 1, C1-03), "zeroTens" (a has 0 tens and the ones are short: 403 − 158).
 */
/** Round 1 (C1-03): "zeroTensOnesOk" = 0 tens but enough ones (405 − 132): the hundred is broken for the tens. */
export type Sub3Kind = "noBreak" | "breakTen" | "breakHundred" | "both" | "zeroTens" | "zeroTensOnesOk";
export function drawSub3(kind: Sub3Kind): [number, number] {
  for (;;) {
    let a: number;
    if (kind === "zeroTens" || kind === "zeroTensOnesOk") a = randInt(2, 9) * 100 + randInt(1, 9);
    else a = randInt(201, 989);
    const b = randInt(101, a - 50);
    const A = digitsOf(a);
    const B = digitsOf(b);
    if (a % 100 === 0 || B.h === 0 || B.t === 0 || B.o === 0) continue;
    // Round 1 (C1-13): the answer is never b itself (a = 2b); the zero-tens place frame never shows the answer twice (202).
    if (a === 2 * b || ((kind === "zeroTens" || kind === "zeroTensOnesOk") && A.o === A.h)) continue;
    // Round 1 (C1-13): the ones left are never 0 or the ones taken away (2 − 1 = 1, 12 − 6 = 6 next to "take away 6").
    if (A.o === B.o || A.o === 2 * B.o || A.o + 10 === 2 * B.o) continue;
    const p = takePlan(a, b);
    if (p.hundredsLeft < 0 || p.diff < 10) continue;
    if (kind === "noBreak" && (p.breakTen || p.breakHundred)) continue;
    if (kind === "breakTen" && (!p.breakTen || p.zeroTens || p.breakHundred || A.t === 0)) continue;
    if (kind === "breakHundred" && (p.breakTen || !p.breakHundred)) continue;
    if (kind === "both" && (!p.breakTen || p.zeroTens || !p.breakHundred || A.t === 0)) continue;
    if (kind === "zeroTens" && (!p.zeroTens || p.breakHundred)) continue;
    if (kind === "zeroTensOnesOk" && (A.t !== 0 || p.breakTen || !p.breakHundred)) continue;
    // Round 3: Practice now asks "Take away the tens: 10 − 5" here; the tens left are never the tens taken away.
    if (kind === "zeroTensOnesOk" && p.tensLeft === B.t) continue;
    return [a, b];
  }
}

/**
 * "Does it make sense?" (CA 2.NBT.7.1). Round 1 (C1-01 + E1-15): the verdict is
 * decided first (a third each), then the numbers are drawn until the claimed
 * answer fits it AND stays 100–999 (never over 999, never negative, never 2
 * digits), and is never a hundred (a hundred is a typed answer: "close to 300").
 * Round 2 (C2-02): the claim follows the lab's own "close to" rule. A "Yes"
 * claim's nearer hundred IS the estimate, and no claim sits half way (tens 4
 * or 5), so a student who checks "Which hundred is it close to?" always agrees.
 */
export function drawJudge(): { a: number; b: number; verdict: "yes" | "big" | "small"; said: number } {
  const verdict = pick(["yes", "big", "small"] as const);
  for (;;) {
    const a = clearNumber(101, 699);
    const b = clearNumber(101, 899);
    const sum = a + b;
    if (sum > 999 || closeTo(a) + closeTo(b) > 1000 || sum === closeTo(a) + closeTo(b)) continue;
    const said = verdict === "yes" ? sum : verdict === "big" ? sum + pick([200, 300]) : sum - pick([200, 300]);
    if (said < 100 || said > 999 || said % 100 === 0) continue;
    if ([4, 5].includes(digitsOf(said).t)) continue;
    if (verdict === "yes" && closeTo(said) !== closeTo(a) + closeTo(b)) continue;
    return { a, b, verdict, said };
  }
}

/** ±10 / ±100 draws (Unit 2). */
export type ShiftKind = "plus10" | "plus10Cross" | "minus10" | "minus10Cross" | "plus100" | "minus100" | "edge";
export function drawShift(kind: ShiftKind, wideEdge = false): { n: number; d: 10 | -10 | 100 | -100 } {
  const h = randInt(1, 8);
  switch (kind) {
    case "plus10": {
      // Tens 0–8, the tens go up by one.
      return { n: h * 100 + randInt(0, 8) * 10 + randInt(0, 9), d: 10 };
    }
    case "plus10Cross":
      // x9y + 10: 10 tens make a new hundred.
      return { n: h * 100 + 90 + randInt(0, 9), d: 10 };
    case "minus10":
      return { n: randInt(1, 9) * 100 + randInt(1, 9) * 10 + randInt(0, 9), d: -10 };
    case "minus10Cross":
      // x0y − 10: no tens, break a hundred.
      return { n: randInt(2, 9) * 100 + randInt(0, 9), d: -10 };
    case "plus100":
      return { n: randInt(1, 8) * 100 + randInt(0, 9) * 10 + randInt(0, 9), d: 100 };
    case "minus100":
      return { n: randInt(2, 9) * 100 + randInt(0, 9) * 10 + randInt(0, 9), d: -100 };
    case "edge": {
      // 900 + 100 = 1000, 1000 − 100 = 900, or 1xy − 100 (no hundreds left).
      // (990 + 10 is left out: its "How many hundreds now?" answer, 10, is printed in "+ 10".)
      // Round 2 (C2-09): Practice (`wideEdge`) adds 1000 − 10 (no tens: break a hundred), and
      // each fixed problem is 1 draw in 6, so the bucket is less often the same problem.
      const which = wideEdge ? pick(["900", "1000", "1000-10", "1xy", "1xy", "1xy"] as const) : pick(["900", "1000", "1xy", "1xy"] as const);
      if (which === "900") return { n: 900, d: 100 };
      if (which === "1000") return { n: 1000, d: -100 };
      if (which === "1000-10") return { n: 1000, d: -10 };
      return { n: 100 + randInt(1, 9) * 10 + randInt(1, 9), d: -100 };
    }
  }
}

/** The hundreds after a ±10 / ±100 move (10 for 1000). */
export const hundredsAfter = (n: number, d: number) => Math.floor((n + d) / 100);
