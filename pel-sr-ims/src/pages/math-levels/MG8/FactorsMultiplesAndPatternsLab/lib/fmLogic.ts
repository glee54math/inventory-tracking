/*
 * MG8 Factors, Multiples & Patterns: the math behind every picture and every
 * graded answer (rebuilt 2026-12-13 from Mr. Lee's mockup answers). Pure
 * functions only, so a brute-force script can run them. The first build's
 * helpers (numberTheory.ts) are re-exported unchanged.
 */
import { factorPairs, isPrime, primeKind, type PrimeKind } from "./numberTheory";
import type { ScratchKindFlag } from "../../../shared/components/scratch/scratchTypes";

export * from "./numberTheory";

export const randInt = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = <T>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
export const coin = (p = 0.5) => Math.random() < p;
export const shuffled = <T>(xs: readonly T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** "8 R 2", or just "8" when nothing is left over (Mr. Lee 2026-12-12: never R 0). */
export const qr = (q: number, r: number) => (r ? `${q} R ${r}` : String(q));
/** "1 factor pair" / "3 factor pairs". */
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
export const isEven = (n: number) => n % 2 === 0;
export const oddEven = (n: number) => (isEven(n) ? "even" : "odd");

/** One name per role in this lab (one name, one role): Sam's claims (Units 1 and 4), Maya's lists (Unit 2), Ben's primes (Unit 3). */
export const CHECKER = { u1: "Sam", u2: "Maya", u3: "Ben", u4: "Sam" } as const;

// ============================================================================
// The factor-pair list (Mr. Lee 2026-12-13, decisions 6, 7 and 9; the stop is his
// round 4 decision D1, 2026-12-15): try 1, 2, 3, … IN ORDER, one line per number.
// For each number find the other number (the other factor, or the groups count
// when something is left over). ✓ = a new pair (8 × 9 = 72); ✗ = not a factor
// (the two multiples around it, or n ÷ d = q R r past the times table);
// Stop = the other number is one you already tried (72: 72 ÷ 9 = 8, and 8 was
// tried; 59: 59 ÷ 8 = 7 R 3, and 7 was tried). A square stops on its middle pair
// (49: 7 × 7, the other number is 7 itself), so that line is a ✓ AND the last line.
// The other number equal to the number tried WITH something left over (40 ÷ 6 =
// 6 R 4) is not a stop: 6 was not tried before (Mr. Lee's own 29 example, 2026-12-15:
// "We tried 2, 3, 4, 5. 29 ÷ 6 = 4 R 5."). Never "times itself" or "past n".
// The prime list (Unit 3) is the same list, from Try 1 (1 × n; Mr. Lee 2026-12-17, round 5 C5-03):
// it ends on the first factor besides 1 (composite) or on the stop (prime). No skipping evens.
// ============================================================================

/**
 * The line's kind: 0 a factor (✓), 1 not a factor (✗), 2 the stop line (the other number was already
 * tried). Stop redesign (Mr. Lee 2026-12-17): the student only taps ✓ or ✗ (listBoard.tsx); the stop
 * line is drawn ✓ or ✗ by its remainder, and 2 only marks where the list is done.
 */
export type LinePick = 0 | 1 | 2;

export type LineForm = "pair" | "between" | "R" | "stop";
export interface ListLine {
  /** The number tried. */
  d: number;
  pick: LinePick;
  form: LineForm;
  /** n ÷ d: the other number. */
  q: number;
  r: number;
  /** ✓: n ÷ d. */
  partner?: number;
  /** Stop with nothing left over: d is already the other factor of q (72 ÷ 9 = 8: the pair 8 × 9 again). */
  partnerOf?: number;
  /** A square's middle pair (7 × 7 = 49): a ✓ line that is also the last line (D1). */
  sq?: boolean;
}

/** A ✗ line inside the times table shows the two multiples around n; past it, n ÷ d = q R r. */
const missForm = (n: number, d: number): LineForm => (Math.floor(n / d) + 1 <= 10 ? "between" : "R");

/** One line of the list for n at d (D1). `last`: the list ends on this line. */
export function listLine(n: number, d: number): ListLine & { last: boolean } {
  const q = Math.floor(n / d);
  const r = n % d;
  if (r === 0 && q === d) return { d, pick: 0, form: "pair", q, r, partner: q, sq: true, last: true };
  if (q < d) return { d, pick: 2, form: "stop", q, r, partnerOf: r === 0 ? q : undefined, last: true };
  if (r === 0) return { d, pick: 0, form: "pair", q, r, partner: q, last: false };
  return { d, pick: 1, form: missForm(n, d), q, r, last: false };
}

/**
 * The lines of n's list, in order (D1). Pairs: 1, 2, 3, … up to the stop line (or a square's middle
 * pair). Prime (round 5, C5-03): 1, 2, 3, … the same start as the board (Try 1 is 1 × n), up to the
 * first factor besides 1 (a composite) or the stop (a prime). `lines[d - 1]` is always Try d.
 */
export function listLines(n: number, mode: "pairs" | "prime"): { lines: ListLine[]; kind: PrimeKind } {
  const lines: ListLine[] = [];
  for (let d = 1; ; d++) {
    const { last, ...l } = listLine(n, d);
    lines.push(l);
    if (last || (mode === "prime" && d > 1 && l.form === "pair")) break;
  }
  return { lines, kind: primeKind(n) };
}

/** How many factor pairs / factors n has. */
export const pairCount = (n: number) => factorPairs(n).length;
export const factorCount = (n: number) => factorPairs(n).reduce((s, [a, b]) => s + (a === b ? 1 : 2), 0);
/** The number where the list stops (D1): the stop line, or a square's middle pair. */
export const stopAt = (n: number) => {
  const { lines } = listLines(n, "pairs");
  return lines[lines.length - 1].d;
};
/** A prime's stop (D1): the first number whose other number was already tried (the same list as Unit 2, from Try 1). */
export const primeStopAt = (n: number) => stopAt(n);

/** "1, 2, 3, 4, 6, 12": every factor, smallest to biggest. */
export const factorList = (n: number) => {
  const out: number[] = [];
  for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d);
  return out;
};

/** Parse "1, 2, 3 4" into numbers (commas or spaces). */
export const parseList = (raw: string): number[] | null => {
  const parts = raw.split(/[\s,]+/).filter(Boolean);
  if (!parts.length || parts.some((p) => !/^\d+$/.test(p))) return null;
  return parts.map(Number);
};

/** Why a typed factor list is wrong (null when right): smallest to biggest, every factor, nothing extra. */
export function factorListWhy(n: number, typed: number[] | null): string | null {
  const want = factorList(n);
  if (!typed) return "Type numbers with commas between them, like 1, 2, 3.";
  const extra = typed.find((v) => v === 0 || n % v !== 0);
  if (extra !== undefined) return `${extra} is not a factor of ${n}.`;
  if (new Set(typed).size !== typed.length) return "Write each factor once.";
  const missing = want.filter((v) => !typed.includes(v));
  if (missing.length) return `Some factors are missing. Use each pair: both numbers are factors.`;
  if (typed.some((v, i) => i > 0 && typed[i - 1] > v)) return "Write them from smallest to biggest.";
  return null;
}

// ============================================================================
// Number pools
// ============================================================================

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** Watch and Check numbers: never a Practice start (Unit 2 and 3 lists). */
// Round 4: 6 (Unit 2 Check: the pairs of 6), 29 (Unit 3 Check, Mr. Lee's own example) and 37 (Unit 3 Watch: a prime list to its stop) added.
export const SHOWN_NUMBERS = new Set([12, 18, 20, 24, 27, 28, 30, 36, 40, 72, 7, 8, 1, 2, 6, 23, 29, 37, 39, 51]);

/** Unit 2 list pools (decision 8 kinds): few pairs, many pairs, a square, near 100. 100 is left out (its stop is past the 10 lines). */
export const LIST_POOLS = {
  few: range(10, 50).filter((n) => pairCount(n) === 2 && Math.sqrt(n) % 1 !== 0 && !SHOWN_NUMBERS.has(n)),
  many: range(30, 99).filter((n) => pairCount(n) >= 4 && Math.sqrt(n) % 1 !== 0 && !SHOWN_NUMBERS.has(n)),
  square: [16, 25, 49, 64, 81],
  near100: range(90, 99),
  /** Round 2, C2-08: 3 pairs (6 factors), so Maya's and "How many?" answers spread out. */
  six: range(30, 99).filter((n) => pairCount(n) === 3 && Math.sqrt(n) % 1 !== 0 && !SHOWN_NUMBERS.has(n)),
} as const;
export type ListKind = keyof typeof LIST_POOLS;
/** Round 2, C2-08: a number from one of these pools, the pool first (so one pool's answer is not most draws). */
export const drawFrom = (kinds: ListKind[], keep: (n: number) => boolean = () => true) => pick(LIST_POOLS[pick(kinds)].filter(keep));
/** Maya's lists and "How many factors?" after a right claim: 6, 8, 10 or 12 factors, and squares. */
export const MAYA_KINDS: ListKind[] = ["many", "six", "square"];
export const mayaN = () => drawFrom(MAYA_KINDS, (v) => v > 30);
/** "How many factor pairs?": 2, 3, 4 … pairs spread out (round 2, C2-08: 2 was 45%). */
export const COUNT_KINDS: ListKind[] = ["few", "six", "many", "many", "square"];

/** Unit 3: primes and composites 3–99 (not the Watch / Check numbers). */
export const PRIMES = range(3, 99).filter((n) => isPrime(n) && !SHOWN_NUMBERS.has(n));
export const COMPOSITES = range(4, 99).filter((n) => primeKind(n) === "composite" && !SHOWN_NUMBERS.has(n));
/** Odd composites that do not end in 5 ("look prime"). */
export const LOOKS_PRIME = COMPOSITES.filter((n) => n % 2 === 1 && n % 5 !== 0);
/** Odd primes past 40 that "look composite" (big, odd). */
export const BIG_PRIMES = PRIMES.filter((n) => n > 40);

/** The smallest factor of a composite (past 1). */
export const smallFactor = (n: number) => {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return d;
  return n;
};

/**
 * Ben's right claims: a prime past 20 (not a Watch or Check number). Round 4 (D1): the list runs
 * 1, 2, 3, … so the stops are 6 to 10; each prime is as likely as any other (14 primes, about 7% each).
 */
export function drawBenPrime(): number {
  return pick(PRIMES.filter((v) => v > 20));
}

const tensWord = (t: number) => (t === 1 ? "ten" : "tens");
/**
 * A hint past the times table (round 1, C1-09; Mr. Lee Q1): share by place, the MG8 Dividing Bigger
 * Numbers way, built from the numbers ("9 tens ÷ 3 = 3 tens. Then the ones: 6 ÷ 3."). It points
 * at the work and never says the final answer.
 */
export function placeHint(n: number, d: number): string {
  const T = Math.floor(n / 10);
  const o = n % 10;
  const qt = Math.floor(T / d);
  const rt = T % d;
  // Round 2, E2-05: the place word agrees with its number ("1 one"), and 0 ones are not "shared".
  const onesWord = (v: number) => (v === 1 ? "one" : "ones");
  if (!rt) return `Share by place. ${T} tens ÷ ${d} = ${qt} ${tensWord(qt)}. ${o ? `Then the ones: ${o} ÷ ${d}.` : "There are no ones to share."}`;
  const make = o ? `${rt} ${tensWord(rt)} and ${o} ${onesWord(o)} make ${rt * 10 + o} ones.` : `${rt} ${tensWord(rt)} make ${rt * 10} ones.`;
  return `Share by place. ${T} tens ÷ ${d} = ${qt} ${tensWord(qt)} with ${rt} ${tensWord(rt)} left over. ${make} Then ${rt * 10 + o} ones ÷ ${d}.`;
}

/** Is n past the times table for d (n > 10 × d)? */
export const pastTable = (n: number, d: number) => n > 10 * d;

// ============================================================================
// Unit 1 draws
// ============================================================================

/** n and k with n a multiple of k or not (about half), k 2–10, n inside the times table. */
export function drawMultiple(yes: boolean, o: { near?: boolean } = {}): { n: number; k: number } {
  for (;;) {
    const k = randInt(o.near ? 3 : 2, o.near ? 9 : 10);
    const q = randInt(3, 9);
    const off = yes ? 0 : o.near ? pick([-2, -1, 1, 2]) : randInt(1, k - 1);
    const n = k * q + off;
    if (n < 10 || n > 10 * k || n > 99) continue;
    // Watch numbers (34 and 4, 28, 32, 36) and Check numbers (45 and 6, 90 and 9) are not drawn.
    if ((n === 34 && k === 4) || (n === 45 && k === 6) || (n === 90 && k === 9)) continue;
    return { n, k };
  }
}

/**
 * Past the times table (3A). Round 2, C2-03: k from 4 to 9, n past 10 × k up to 99, at most 6 more
 * groups (so "how many more groups" stays inside the times table). A problem is drawn from the whole
 * list of Yes (or No) problems, so each one is about as likely: 21 Yes problems, "1 more group" in
 * about 29% of them (it was 67% with only 5 problems). The Watch (84 and 7) and Check (91 and 7)
 * numbers are left out.
 */
const PAST: { n: number; k: number }[] = [];
for (let k = 4; k <= 9; k++)
  for (let n = 10 * k + 1; n <= Math.min(99, 17 * k - 1); n++) if (!(k === 7 && (n === 84 || n === 91))) PAST.push({ n, k });
export const PAST_YES = PAST.filter((p) => p.n % p.k === 0);
export const PAST_NO = PAST.filter((p) => p.n % p.k !== 0);
export function drawPast(yes: boolean): { n: number; k: number; q: number; r: number } {
  const { n, k } = pick(yes ? PAST_YES : PAST_NO);
  return { n, k, q: Math.floor(n / k), r: n % k };
}

/**
 * Sam's odd / even claim (round 1, C1-05; Practice and Test). Right half the time ("every multiple of
 * 4 is even"). A wrong claim is "every multiple of 7 is even" 4 times in 5 and "every multiple of 6
 * is odd" 1 time in 5, so the claim's word does not decide the answer ("even → Yes" is right about
 * 60% of the time; it was 83%).
 */
export function drawClaim(right: boolean): { k: number; word: "odd" | "even" } {
  if (right) return { k: pick([2, 4, 6, 8]), word: "even" };
  if (coin(0.8)) return { k: pick([3, 5, 7, 9]), word: "even" };
  return { k: pick([3, 5, 7, 9, 4, 6, 8]), word: "odd" };
}

// ============================================================================
// Unit 4 patterns
// ============================================================================

export interface AddRule {
  start: number;
  /** Add (positive) or subtract (negative). */
  step: number;
}
export const termsOf = (r: AddRule, count: number) => Array.from({ length: count }, (_, i) => r.start + i * r.step);
export const termAt = (r: AddRule, i: number) => r.start + (i - 1) * r.step;
export const ruleWords = (r: AddRule) => `Start at ${r.start}. ${r.step > 0 ? "Add" : "Subtract"} ${Math.abs(r.step)}.`;

/** Two-step rules: double it, then add or subtract a small number. */
export interface DoubleRule {
  start: number;
  add: number;
}
export const doubleTerms = (r: DoubleRule, count: number) => {
  const out = [r.start];
  while (out.length < count) out.push(out[out.length - 1] * 2 + r.add);
  return out;
};
export const doubleWords = (r: DoubleRule) => `Start at ${r.start}. Double it, then ${r.add > 0 ? "add" : "subtract"} ${Math.abs(r.add)}.`;

/** Shape pattern: Stage 1 has a tiles; each stage adds b. Stage s = a + (s − 1) × b (decision 15B). */
export const stageOf = (a: number, b: number, s: number) => a + (s - 1) * b;

/** Is the i-th term of an add rule odd? (Adding an odd number flips odd and even each time.) */
export const termOdd = (r: AddRule, i: number) => Math.abs(termAt(r, i)) % 2 === 1;

/**
 * Sam's claim about a rule (Unit 4 "Is Sam right?", Practice and Test). Round 1, C1-10: `j` is the
 * term the follow-up asks, at a drawn place: a right claim any term from the 4th to the 8th; a wrong
 * claim a term that does not fit, from the 3rd to the 8th. So the follow-up never copies the printed
 * start, and the place does not tell Yes from No.
 */
export type FeatureKind = "odd" | "even" | "mult";
/** Round 2 brute force: `kinds` lets a Test give its two claim slots different claims ("every term is odd" twice was a repeat). */
export function drawFeature(right: boolean, kinds: FeatureKind[] = ["odd", "even", "mult"]): { r: AddRule; claim: string; t: number[]; j: number } {
  for (;;) {
    const r: AddRule = { start: randInt(2, 15), step: randInt(2, 9) };
    const kind = pick(kinds);
    const claim = kind === "mult" ? `every term is a multiple of ${r.step}` : `every term is ${kind}`;
    const holds = kind === "mult" ? (v: number) => v % r.step === 0 : kind === "odd" ? (v: number) => v % 2 === 1 : (v: number) => v % 2 === 0;
    const t = termsOf(r, 8);
    if (t.every(holds) !== right) continue;
    if (!right && holds(t[0]) && holds(t[1])) continue;
    const places = right ? [3, 4, 5, 6, 7] : [2, 3, 4, 5, 6, 7].filter((k) => !holds(t[k]));
    if (!places.length) continue;
    return { r, claim, t, j: pick(places) };
  }
}

/*
 * Scratch paper (Mr. Lee 2026-12-15; pilot: Units 2–3). Units 2–3 turn it on (`scratch: true`); a
 * quick fact is marked mental math (no pad). A Unit 2–3 Test question carries `{ scratch: true }`,
 * so the Module Test (which only shows the pad on flagged questions) shows it there too.
 */
export const SCRATCH = (kind: string): ScratchKindFlag => ({ scratch: true, kind });
export const MENTAL = (kind: string): ScratchKindFlag => ({ mentalMath: true, kind });
/** "Is d a factor of n?": a times-table fact (n ÷ d is 10 or less) is mental math; a bigger one is work. */
export const isFactorPad = (n: number, d: number): ScratchKindFlag => (Math.floor(n / d) <= 10 ? MENTAL("isFactor") : SCRATCH("isFactor"));
/** Flags every question a Test generator returns (kept in place: the no-repeat info is keyed on the object). */
export const padQ = <Q extends { scratch?: ScratchKindFlag }>(qs: Q[], flag: ScratchKindFlag): Q[] => {
  qs.forEach((q) => {
    q.scratch = flag;
  });
  return qs;
};
