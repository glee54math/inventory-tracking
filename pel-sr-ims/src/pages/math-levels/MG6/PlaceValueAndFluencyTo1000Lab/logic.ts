import { pick, randInt } from "../../shared/lib/math";

/*
 * MG6 Place Value & Fluency to 1000: the math behind every picture, Check,
 * Practice problem and Test (rebuilt 2026-12-05 from the approved mockup,
 * _planning/reviews/MG6_PlaceValueAndFluencyTo1000Lab/). One function feeds both
 * the picture and the graded answers (builder rule: an algorithm's state comes
 * from ONE function). Plain math only: Test files import this too.
 */

// ---------------------------------------------------------------------------
// Place words and digits
// ---------------------------------------------------------------------------

export const hundredsW = (n: number) => (n === 1 ? "1 hundred" : `${n} hundreds`);
export const tensW = (n: number) => (n === 1 ? "1 ten" : `${n} tens`);
export const onesW = (n: number) => (n === 1 ? "1 one" : `${n} ones`);

/*
 * Counts that agree with their verb (round 1, E1-04; the same fix as MG5
 * Extending round 2, E2-03, copied here: labs never import across labs).
 * Never "There are 1 ten" or "There are 0 tens".
 */
/** "There are no tens." / "There is 1 ten." / "There are 3 tens." */
export const thereAre = (n: number, one: string, many: string) => (n === 0 ? `There are no ${many}.` : n === 1 ? `There is 1 ${one}.` : `There are ${n} ${many}.`);
/** "There are no tens." / "There is only 1 ten." / "There are only 3 tens." */
export const thereOnly = (n: number, one: string, many: string) => (n === 0 ? `There are no ${many}.` : n === 1 ? `There is only 1 ${one}.` : `There are only ${n} ${many}.`);
/** "13 ones is 1 ten and 3 ones." / "10 ones is 1 ten." (never "and 0 ones"). */
export const oneMore = (n: number, w: (k: number) => string, small: string, big: string) => (n === 10 ? `10 ${small} is 1 ${big}.` : `${n} ${small} is 1 ${big} and ${w(n - 10)}.`);
/** "3 ones left." / "No ones left." */
export const leftW = (n: number, w: (k: number) => string, many: string) => (n === 0 ? `No ${many} left.` : `${w(n)} left.`);
/** "4 hundreds, 6 tens and 7 ones" with the 0 places left out ("6 tens and 7 ones"; 0 → "0"). */
export function placesW(h: number, t: number, o: number): string {
  const parts = [h ? hundredsW(h) : "", t ? tensW(t) : "", o ? onesW(o) : ""].filter(Boolean);
  if (parts.length === 0) return "0";
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

export interface Places {
  h: number;
  t: number;
  o: number;
}
export const digitsOf = (n: number): Places => ({ h: Math.floor(n / 100) % 10, t: Math.floor(n / 10) % 10, o: n % 10 });

// ---------------------------------------------------------------------------
// Rounding (Units 1-2). In the middle, we round up (decision: no "either way").
// ---------------------------------------------------------------------------

export const roundTo = (n: number, unit: number): number => Math.floor(n / unit + 0.5) * unit;

export type Side = "before" | "middle" | "past";

export interface RoundPlan {
  n: number;
  unit: 10 | 100;
  lo: number;
  hi: number;
  mid: number;
  R: number;
  side: Side;
  /** Distances to the two ends. */
  dLo: number;
  dHi: number;
  /** "Just before the middle": within one small step of it (67 → no; 64 → yes; 345 → yes). */
  justBefore: boolean;
  /** The hundreds digit changes (196 → 200). */
  hundredsChange: boolean;
}

export function roundPlan(n: number, unit: 10 | 100): RoundPlan {
  const lo = Math.floor(n / unit) * unit;
  const hi = lo + unit;
  const mid = lo + unit / 2;
  const R = roundTo(n, unit);
  const side: Side = n < mid ? "before" : n === mid ? "middle" : "past";
  return {
    n,
    unit,
    lo,
    hi,
    mid,
    R,
    side,
    dLo: n - lo,
    dHi: hi - n,
    justBefore: side === "before" && mid - n <= unit / 10,
    hundredsChange: Math.floor(n / 100) !== Math.floor(R / 100),
  };
}

export const SIDE_LABEL: Record<Side, string> = { before: "Before the middle", middle: "In the middle", past: "Past the middle" };

/** A number that ends in 1-4 or 6-9 (not a ten, not in the middle). */
const notTenNotMid = (n: number) => n % 10 !== 0 && n % 10 !== 5;
/** Rounding to the nearest ten crosses into the next hundred (96 → 100, 397 → 400). */
export const crossesHundred = (n: number) => roundTo(n, 10) % 100 === 0 && Math.floor(roundTo(n, 10) / 100) !== Math.floor(n / 100);

/**
 * Unit 1 draws. `boundary`: a number in the last ten of a hundred (x91-x94 or
 * x96-x99, half each), so "Did the hundreds digit change?" is Yes half the
 * time (396 → 400) and No half the time (392 → 390). About 1 in 9 boundary
 * draws is 2-digit (96 → 100; round 1, C1-02); `threeOnly` leaves those out
 * (the hundreds-digit question needs a hundreds digit).
 * `midpoint`: about 1 in 5 of the 3-digit draws ends in 95 (195 → 200), as on
 * the Test (round 1, C1-02).
 */
export function drawTen(bucket: "clear" | "midpoint" | "boundary" | "threeDigit" | "shortcut", o: { threeOnly?: boolean } = {}): number {
  for (;;) {
    let n: number;
    if (bucket === "clear") n = randInt(11, 89);
    else if (bucket === "midpoint") {
      if (Math.random() < 0.4) return randInt(1, 8) * 10 + 5;
      // 3-digit: x95 (crosses a hundred) 1 time in 5; otherwise one that stays in its hundred.
      if (Math.random() < 0.2) return randInt(1, 8) * 100 + 95;
      n = randInt(10, 98) * 10 + 5;
      if (crossesHundred(n)) continue;
      return n;
    } else if (bucket === "boundary") n = randInt(o.threeOnly ? 1 : 0, 8) * 100 + 90 + (Math.random() < 0.5 ? randInt(6, 9) : randInt(1, 4));
    else n = randInt(101, 989);
    if (bucket === "boundary") return n;
    if (!notTenNotMid(n) || crossesHundred(n)) continue;
    return n;
  }
}

/** Unit 1 "Jay changed the ones to 0": Jay is right half the time (ones 1-4), decided first. */
export function drawJayTen(): { n: number; jay: number; right: boolean } {
  const right = Math.random() < 0.5;
  for (;;) {
    const n = randInt(10, 98) * 10 + (right ? randInt(1, 4) : randInt(6, 9));
    if (crossesHundred(n)) continue;
    return { n, jay: Math.floor(n / 10) * 10, right };
  }
}

/**
 * Unit 2 draws. `clear`: before or past the middle, half each; a third of the
 * "before" numbers are just before it (x41-x49). `boundary`: the last hundred
 * (901-999): past the middle rounds to 1000, before it to 900 (half each).
 * `mixed` ("Ten or hundred?"): about 40% are x46-x49, the "round once" trap
 * (346 → 350 to the ten, but 300 to the hundred; round 1, C1-06).
 */
export function drawHundred(bucket: "clear" | "midpoint" | "boundary" | "mixed" | "shortcut"): number {
  for (;;) {
    let n: number;
    if (bucket === "midpoint") return randInt(1, 8) * 100 + 50;
    if (bucket === "boundary") n = Math.random() < 0.5 ? randInt(951, 999) : randInt(901, 949);
    else if (bucket === "clear") {
      const h = randInt(1, 8) * 100;
      n = Math.random() < 0.5 ? h + randInt(51, 99) : Math.random() < 0.33 ? h + randInt(41, 49) : h + randInt(1, 40);
    } else n = Math.random() < 0.4 ? randInt(1, 8) * 100 + randInt(46, 49) : randInt(110, 949);
    if (n % 100 === 0 || n % 100 === 50) continue;
    if (bucket === "mixed" && (n % 10 === 0 || n % 10 === 5)) continue;
    if (bucket !== "boundary" && n >= 950) continue;
    // Two-way: the two roundings must differ (562: 560 and 600), else it asks one thing twice.
    if (bucket === "mixed" && roundTo(n, 10) === roundTo(n, 100)) continue;
    return n;
  }
}

/** Unit 2 "Jay changed the tens and ones to 0": right half the time (tens 0-4). */
export function drawJayHundred(): { n: number; jay: number; right: boolean } {
  const right = Math.random() < 0.5;
  for (;;) {
    const n = randInt(1, 8) * 100 + (right ? randInt(1, 4) : randInt(6, 9)) * 10 + randInt(0, 9);
    if (n % 100 === 50) continue;
    return { n, jay: Math.floor(n / 100) * 100, right };
  }
}

// ---------------------------------------------------------------------------
// Adding and taking away within 1000 (Unit 3): make a new ten / hundred,
// break a hundred / a ten (MG2 / MG5 words; never carry, borrow, regroup).
// ---------------------------------------------------------------------------

export interface AddPlan {
  a: number;
  b: number;
  A: Places;
  B: Places;
  onesSum: number;
  newTen: boolean;
  /** Tens with the new ten. */
  tensSum: number;
  newHundred: boolean;
  hundSum: number;
  total: number;
}

export function addPlan(a: number, b: number): AddPlan {
  const A = digitsOf(a);
  const B = digitsOf(b);
  const onesSum = A.o + B.o;
  const newTen = onesSum >= 10;
  const tensSum = A.t + B.t + (newTen ? 1 : 0);
  const newHundred = tensSum >= 10;
  const hundSum = A.h + B.h + (newHundred ? 1 : 0);
  return { a, b, A, B, onesSum, newTen, tensSum, newHundred, hundSum, total: a + b };
}

export interface TakePlan {
  a: number;
  b: number;
  A: Places;
  B: Places;
  /** Not enough ones: break a ten. */
  breakTen: boolean;
  /** Not enough ones and no tens: break a hundred first. */
  zeroTens: boolean;
  onesNow: number;
  onesLeft: number;
  /** Tens after the ones step (a ten broken, a hundred broken into tens first). */
  tensAfterOnes: number;
  /** Not enough tens for the tens step: break a hundred. */
  breakHundred: boolean;
  tensNow: number;
  tensLeft: number;
  hundNow: number;
  hundLeft: number;
  diff: number;
  /** What to break first: nothing, a ten, or (no tens) a hundred. */
  first: "none" | "ten" | "hundred";
}

export function takePlan(a: number, b: number): TakePlan {
  const A = digitsOf(a);
  const B = digitsOf(b);
  const breakTen = A.o < B.o;
  const zeroTens = breakTen && A.t === 0;
  const onesNow = A.o + (breakTen ? 10 : 0);
  const tensAfterOnes = A.t + (zeroTens ? 10 : 0) - (breakTen ? 1 : 0);
  const breakHundred = tensAfterOnes < B.t;
  const tensNow = tensAfterOnes + (breakHundred ? 10 : 0);
  const hundNow = A.h - (zeroTens ? 1 : 0) - (breakHundred ? 1 : 0);
  return {
    a,
    b,
    A,
    B,
    breakTen,
    zeroTens,
    onesNow,
    onesLeft: onesNow - B.o,
    tensAfterOnes,
    breakHundred,
    tensNow,
    tensLeft: tensNow - B.t,
    hundNow,
    hundLeft: hundNow - B.h,
    diff: a - b,
    first: zeroTens ? "hundred" : breakTen ? "ten" : "none",
  };
}

/** "Smaller from bigger" in every place (702 − 156 → 654): the mistake Ana makes. */
export function flipOf(a: number, b: number): number {
  const A = digitsOf(a);
  const B = digitsOf(b);
  return Math.abs(A.h - B.h) * 100 + Math.abs(A.t - B.t) * 10 + Math.abs(A.o - B.o);
}

export type AddKind = "none" | "ten" | "hundred" | "both";

/** a + b with the new pieces asked for; the total stays at most 999. `b` is 2-digit about 1 time in 5. */
export function drawAdd(kind: AddKind): [number, number] {
  for (;;) {
    const a = randInt(101, 899);
    const b = Math.random() < 0.2 ? randInt(12, 98) : randInt(101, 899);
    if (a + b > 999) continue;
    const p = addPlan(a, b);
    const k: AddKind = p.newTen && p.newHundred ? "both" : p.newTen ? "ten" : p.newHundred ? "hundred" : "none";
    if (k !== kind) continue;
    if (p.A.o === 0 && p.B.o === 0) continue;
    return [a, b];
  }
}

export type TakeKind = "none" | "ten" | "hundred" | "both" | "zeroTens";

/** a − b of one kind: no break, break a ten, break a hundred (tens short), both, or break through a zero. */
export function drawTake(kind: TakeKind): [number, number] {
  for (;;) {
    let a = randInt(201, 999);
    if (kind === "zeroTens") a = randInt(2, 9) * 100 + (Math.random() < 0.35 ? 0 : randInt(1, 8));
    const b = Math.random() < 0.15 && kind !== "zeroTens" ? randInt(12, 98) : randInt(101, a - 1);
    // a − b = b would print the answer in the problem (206 − 103).
    if (b >= a || b < 10 || a - b === b) continue;
    const p = takePlan(a, b);
    const k: TakeKind = p.zeroTens ? "zeroTens" : p.breakTen && p.breakHundred ? "both" : p.breakTen ? "ten" : p.breakHundred ? "hundred" : "none";
    if (k !== kind) continue;
    // Every take-away has ones to take (the first step asks about them).
    if (p.B.o === 0) continue;
    return [a, b];
  }
}

/** Ana's check-by-adding problem: a − b needs at least one break, so her "smaller from bigger" answer is wrong. Right half the time. */
export function drawAna(): { a: number; b: number; said: number; right: boolean } {
  const right = Math.random() < 0.5;
  for (;;) {
    const [a, b] = drawTake(pick(["ten", "hundred", "both", "zeroTens"] as const));
    const flip = flipOf(a, b);
    if (flip === a - b) continue;
    // "Check Ana's answer by adding" adds Ana's number back (round 1, C1-09): keep it within 999.
    if (!right && flip + b > 999) continue;
    return { a, b, said: right ? a - b : flip, right };
  }
}

// ---------------------------------------------------------------------------
// Multiplying by tens (Unit 4)
// ---------------------------------------------------------------------------

/** Both numbers 6 or more: the hardest facts. */
export const isHardFact = (a: number, m: number) => a >= 6 && m >= 6;

export type MultKind = "byTen" | "easyFact" | "hardFact" | "zeroFact";

/** [groups, tens in each group]. easyFact never ends in 0 (those are zeroFact: 5 × 60 = 300). */
export function drawMult(kind: MultKind): [number, number] {
  for (;;) {
    const a = randInt(2, 9);
    if (kind === "byTen") return [a, 1];
    const m = kind === "hardFact" ? randInt(6, 9) : randInt(2, 9);
    if (kind === "hardFact") return [randInt(6, 9), m];
    const f = a * m;
    if (kind === "zeroFact") {
      if (f % 10 === 0) return [a, m];
      continue;
    }
    if (f % 10 === 0 || isHardFact(a, m)) continue;
    return [a, m];
  }
}

/** g × ☐ = total, with total = g × m tens (☐ = m × 10). At most 45 tens, so the sharing picture fits. */
export function drawReverse(): { g: number; m: number; total: number } {
  for (;;) {
    const g = randInt(2, 6);
    const m = randInt(2, 9);
    if (g * m > 45) continue;
    return { g, m, total: g * m * 10 };
  }
}

// ---------------------------------------------------------------------------
// Tests: no prompt twice in one sitting
// ---------------------------------------------------------------------------

/**
 * Wrap a Test's question list so no prompt shows twice in one sitting. The
 * engine calls the list in order once per sitting, so the first question
 * starts a fresh set; a question whose prompt was already used draws again
 * (up to 30 times). Two separate draws can land on the same number (Round 834
 * to the nearest ten from two buckets): about 1 sitting in 150 before this.
 */
export function distinct<Q extends { step: { prompt: unknown } }>(gens: (() => Q[])[]): (() => Q[])[] {
  let used = new Set<string>();
  return gens.map((g, i) => () => {
    if (i === 0) used = new Set();
    let qs = g();
    for (let k = 0; k < 30 && qs.some((q) => used.has(String(q.step.prompt))); k++) qs = g();
    qs.forEach((q) => used.add(String(q.step.prompt)));
    return qs;
  });
}
