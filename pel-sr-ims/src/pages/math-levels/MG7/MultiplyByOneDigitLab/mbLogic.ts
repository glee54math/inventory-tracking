import { pick, randInt } from "../../shared/lib/math";

/*
 * MG7 Multiplying Bigger Numbers (built 2026-12-11 from the approved plan
 * _planning/Grade-3/MultiplyByOneDigitLab/plan.md): numbers and draws only, no
 * pictures. 35 × 4 is the main way of writing it (the first number is the
 * number in each group). Work goes ones first. "Carry" is Mr. Lee's word here.
 */

/** Place names, ones first. */
export const PLACES = [
  ["one", "ones"],
  ["ten", "tens"],
  ["hundred", "hundreds"],
  ["thousand", "thousands"],
] as const;

/** "1 ten", "12 tens" (grammar wins, also next to a blank: the word agrees with the answer). */
export const placeWord = (k: number, n: number) => (n === 1 ? PLACES[k][0] : PLACES[k][1]);
export const placeW = (k: number, n: number) => `${n} ${placeWord(k, n)}`;

/**
 * The note after a Rewrite line and the place-mat caption say the same thing
 * (round 1, E1-01 / E1-21): "The ten is the carry." (1), "The tens are the
 * carry." (2 or more), "No carry." (0). `k`: the place the carry goes to.
 */
/**
 * Round 2, M1 (C2-04 / E2-25): the note on a Rewrite line while it is asked, and on Tests. The same
 * words on every problem (no number, so it never gives the carry box away); `carryNote` replaces it
 * once the line is checked right. `k`: the place the carry goes to.
 */
export const carryWait = (k: number) => `Any ${PLACES[k][1]} you make are the carry.`;
export const carryNote = (k: number, carry: number) => (carry === 0 ? "No carry." : carry === 1 ? `The ${PLACES[k][0]} is the carry.` : `The ${PLACES[k][1]} are the carry.`);

/** Place tones: ones orange (b), tens blue (a), hundreds green (h), thousands pink (k). */
export const TONES = ["b", "a", "h", "k"] as const;
export type PlaceTone = (typeof TONES)[number];
export const toneOf = (k: number): PlaceTone => TONES[Math.min(k, 3)];

/** Digits, ones first: 345 → [5, 4, 3]. */
export const digitsOf = (n: number) =>
  String(n)
    .split("")
    .reverse()
    .map(Number);

/** One place of n × m, ones first. */
export interface PlaceWork {
  k: number;
  /** The digit. */
  d: number;
  /** d × m. */
  prod: number;
  /** The carry into this place (0 for the ones). */
  carryIn: number;
  /** prod + carryIn. */
  total: number;
  /** What is written under this place (the last place writes its whole total). */
  write: number;
  /** The carry into the next place (0 for the last place). */
  carryOut: number;
}

export function work(n: number, m: number): PlaceWork[] {
  const ds = digitsOf(n);
  let carry = 0;
  return ds.map((d, k) => {
    const prod = d * m;
    const total = prod + carry;
    const last = k === ds.length - 1;
    const pw: PlaceWork = { k, d, prod, carryIn: carry, total, write: last ? total : total % 10, carryOut: last ? 0 : Math.floor(total / 10) };
    carry = pw.carryOut;
    return pw;
  });
}

/** The carries of n × m (into the tens, hundreds, …). */
export const carriesOf = (n: number, m: number) => work(n, m).map((w) => w.carryIn);
export const hasCarry = (n: number, m: number) => work(n, m).some((w) => w.carryOut > 0);
export const carryCount = (n: number, m: number) => work(n, m).filter((w) => w.carryOut > 0).length;

// ---------------------------------------------------------------------------
// Draws. Watch and Check numbers are never drawn in Practice (Mr. Lee: Watch
// numbers are never Check numbers; Practice keeps them both fresh).
// ---------------------------------------------------------------------------

/** Watch numbers and Check numbers, as "n×m". */
export const RESERVED = new Set([
  // Watch
  "35×4",
  "345×6",
  "305×4",
  "2316×4",
  "36×7",
  // Check
  "23×3",
  "47×3",
  "38×5",
  "26×4",
  "213×3",
  "362×5",
  "407×6",
  "245×4",
  "46×3",
  "287×4",
  "406×5",
  "1527×4",
  "23×4",
  "58×6",
  "238×7",
  "63×5",
  "48×6",
  // Unit 5 Check Q2 (round 1, A2: its own numbers, not Q1's 48 × 6)
  "52×7",
  // Compare ways
  "126×4",
  "47×6",
]);
const free = (n: number, m: number) => !RESERVED.has(`${n}×${m}`);

function drawWhere(lo: number, hi: number, ok: (n: number, m: number) => boolean, mLo = 2, mHi = 9): [number, number] {
  for (let i = 0; i < 4000; i++) {
    const n = randInt(lo, hi);
    const m = randInt(mLo, mHi);
    if (ok(n, m) && free(n, m)) return [n, m];
  }
  throw new Error("mbLogic: no draw");
}

/**
 * Round 1, C1-12: a draw spread over a feature (the carry, or the multiplier),
 * so no typed answer is the same in most draws. Every (n, m) that fits is
 * listed once; a group is picked evenly, then a problem in it.
 */
const pools = new Map<string, Map<string, [number, number][]>>();
function drawSpread(key: string, lo: number, hi: number, ok: (n: number, m: number) => boolean, group: (n: number, m: number) => number | string): [number, number] {
  let g = pools.get(key);
  if (!g) {
    g = new Map();
    for (let n = lo; n <= hi; n++)
      for (let m = 2; m <= 9; m++) {
        if (!ok(n, m) || !free(n, m)) continue;
        const k = String(group(n, m));
        if (!g.has(k)) g.set(k, []);
        g.get(k)!.push([n, m]);
      }
    pools.set(key, g);
  }
  const groups = [...g.values()];
  if (!groups.length) throw new Error(`mbLogic: no draw (${key})`);
  return pick(pick(groups));
}
/** The carry out of place k (0 = the ones). */
const carryAt = (n: number, m: number, k: number) => work(n, m)[k]?.carryOut ?? 0;
/** Carry groups 1, 2, 3 and 4 or more (a big carry has few problems; it would repeat if each had its own group). */
const carryGroup = (n: number, m: number, k: number) => Math.min(4, carryAt(n, m, k));

export type TwoKind = "noCarry" | "carry" | "over100" | "box" | "mistake";
/** Unit 1: 2-digit × 1-digit, never a 0 in the ones (that is Multiplying by Tens). */
export function drawTwo(kind: TwoKind): [number, number] {
  const ok = (n: number, m: number) => {
    const [o, t] = digitsOf(n);
    if (o === 0) return false;
    const p = n * m;
    if (kind === "noCarry") return o * m < 10 && t * m < 10;
    if (kind === "carry") return o * m >= 10 && p < 100;
    if (kind === "over100") return o * m >= 10 && p >= 100;
    // Round 3, C3-04: no 22, 33, … (the tens step would repeat the ones fact).
    if (kind === "mistake") return o * m >= 10 && o !== t;
    return m >= 3 && t >= 2;
  };
  if (kind === "box") return drawWhere(12, 99, ok);
  // No-carry: the multipliers 2, 3, 4 evenly. With a carry: each carry evenly (C1-12).
  return drawSpread(`two:${kind}`, 12, 99, ok, kind === "noCarry" ? (_n, m) => m : (n, m) => carryGroup(n, m, 0));
}

export type ThreeKind = "noCarry3" | "twoCarries" | "over1000" | "zeroTens" | "box" | "compare";
/** Unit 2: 3-digit × 1-digit, never a 0 in the ones. */
export function drawThree(kind: ThreeKind): [number, number] {
  // Round 1, C1-09: the box way draws a 0 in the tens about 30% of the time (the Test does).
  const zeroBox = kind === "box" && Math.random() < 0.3;
  const ok = (n: number, m: number) => {
    const [o, t, h] = digitsOf(n);
    if (o === 0) return false;
    const p = n * m;
    if (kind === "noCarry3") return o * m < 10 && t * m < 10 && h * m < 10;
    if (kind === "twoCarries") return t !== 0 && carryCount(n, m) === 2 && p < 1000;
    if (kind === "over1000") return t !== 0 && p >= 1000 && carryCount(n, m) >= 1;
    if (kind === "zeroTens") return t === 0 && o * m >= 10;
    // Compare ways (round 1, A1): a 3-digit number with a carry, the answer under 1000 (126 × 4).
    if (kind === "compare") return t !== 0 && m >= 3 && hasCarry(n, m) && p < 1000;
    return zeroBox ? t === 0 && m >= 3 : t !== 0 && m >= 3;
  };
  if (kind === "noCarry3") return drawSpread("three:noCarry3", 102, 999, ok, (_n, m) => m);
  if (kind === "twoCarries") return drawSpread("three:twoCarries", 102, 999, ok, (n, m) => carryGroup(n, m, 1));
  if (kind === "zeroTens") return drawSpread("three:zeroTens", 102, 999, ok, (n, m) => carryGroup(n, m, 0));
  return drawWhere(102, 999, ok);
}

export type StackKind = "aTwoDigit" | "aThreeDigit" | "aZeroMiddle" | "aFourDigit" | "bTwoDigit" | "bThreeDigit" | "bFourDigit";
export const STAGE_A = ["aTwoDigit", "aThreeDigit", "aZeroMiddle", "aFourDigit"] as const;
export const STAGE_B = ["bTwoDigit", "bThreeDigit", "bFourDigit"] as const;
/** Unit 3 (stack it): every draw carries at least once. */
export function drawStack(kind: StackKind): [number, number] {
  if (kind === "aTwoDigit" || kind === "bTwoDigit") return drawWhere(12, 99, (n, m) => n % 10 !== 0 && (n % 10) * m >= 10);
  // Round 1, C1-19: Stage B's 3-digit kind has a 0 in the middle about 25% of the time (the Test does).
  if (kind === "aZeroMiddle" || (kind === "bThreeDigit" && Math.random() < 0.25)) return drawWhere(101, 909, (n, m) => digitsOf(n)[1] === 0 && n % 10 !== 0 && (n % 10) * m >= 10);
  if (kind === "aThreeDigit" || kind === "bThreeDigit") {
    // Mostly two carries (plan: 287 × 4).
    const two = Math.random() < 0.75;
    return drawWhere(102, 999, (n, m) => digitsOf(n)[1] !== 0 && n % 10 !== 0 && (two ? carryCount(n, m) === 2 : carryCount(n, m) === 1));
  }
  // Four digits, the answer still 4 digits (under 10000).
  return drawWhere(1001, 2499, (n, m) => n * m < 10000 && n % 10 !== 0 && carryCount(n, m) >= 2 && !String(n).includes("0"));
}

export type HeadKind = "twoDigit" | "threeDigit" | "zeroMiddle" | "over1000" | "mistake";
/** Unit 4 (in your head). */
export function drawHead(kind: HeadKind): [number, number] {
  if (kind === "twoDigit") return drawWhere(12, 99, (n, m) => n % 10 !== 0 && (n % 10) * m >= 10);
  if (kind === "mistake") return drawWhere(12, 99, (n, m) => n % 10 !== 0 && (n % 10) * m >= 10 && Math.floor(n / 10) * m >= 10);
  if (kind === "zeroMiddle") return drawWhere(101, 909, (n, m) => digitsOf(n)[1] === 0 && n % 10 !== 0 && (n % 10) * m >= 10);
  if (kind === "threeDigit") return drawWhere(102, 999, (n, m) => digitsOf(n)[1] !== 0 && n % 10 !== 0 && n * m < 1000 && hasCarry(n, m));
  return drawWhere(102, 999, (n, m) => digitsOf(n)[1] !== 0 && n % 10 !== 0 && n * m >= 1000 && hasCarry(n, m));
}

/** Unit 5 story numbers: 2-digit (sometimes 3-digit) × 1-digit, with a carry. */
export function drawStory(): [number, number] {
  return Math.random() < 0.7 ? drawWhere(13, 98, (n, m) => n % 10 !== 0 && hasCarry(n, m)) : drawWhere(102, 499, (n, m) => n % 10 !== 0 && digitsOf(n)[1] !== 0 && hasCarry(n, m), 2, 6);
}

/**
 * Round to the nearest ten (2 digits) or hundred (3 digits). Never a number
 * ending in 5 for tens, or in 50 for hundreds (no middle numbers: MG6 words).
 */
export const roundUnit = (n: number) => (n < 100 ? 10 : 100);
export const roundable = (n: number) => (n < 100 ? n % 10 !== 5 : n % 100 !== 50) && n % roundUnit(n) !== 0;
export const roundIt = (n: number) => Math.round(n / roundUnit(n)) * roundUnit(n);

/** A wrong answer a student might give: forgot the carry, or wrote the parts side by side. */
export function wrongAnswers(n: number, m: number): number[] {
  const ws = work(n, m);
  const forgot = ws.reduce((s, w) => s + (w.k === ws.length - 1 ? w.prod : w.prod % 10) * 10 ** w.k, 0);
  const side = Number(
    ws
      .slice()
      .reverse()
      .map((w) => String(w.prod))
      .join("")
  );
  return [forgot, side].filter((v, i, a) => v !== n * m && a.indexOf(v) === i);
}

/**
 * "About right" is ONE rule (round 1, C1-08): a claim is close when it is
 * within a quarter of the estimate, and far when it is more than half the
 * estimate away. Right claims are always close; wrong claims are always far
 * (nothing in between is ever asked).
 */
export const isClose = (claim: number, est: number) => Math.abs(claim - est) <= est * 0.25;
export const isFar = (claim: number, est: number) => Math.abs(claim - est) > est * 0.5;
/** Is a claim about right? (close to the estimate) */
export const aboutRight = (claim: number, est: number) => isClose(claim, est);

/**
 * Wrong claims for "Is it about right?", only the ones that are far from the
 * estimate: `same` slips in the biggest place (same number of digits: 282 →
 * 582 or 364 → 164, up or down), `more` the side-by-side mistake (more digits,
 * always too big), `fewer` "multiplied only the ones" (52 × 7 → 50 + 14 = 64,
 * fewer digits, always too small). Round 2, C2-07: the forgot-the-carry answer
 * (too small) counts as a same-digit slip when it is far.
 */
export function farClaims(n: number, m: number, est: number): { same: number[]; more: number[]; fewer: number[] } {
  const p = n * m;
  const D = String(p).length;
  const big = 10 ** (D - 1);
  const same: number[] = [];
  for (let j = -8; j <= 8; j++) {
    const c = p + j * big;
    // Round 3, C3-01 / E3-38: a claim is a positive whole number with D digits (a minus sign is not a digit).
    if (j !== 0 && c >= big && String(c).length === D && isFar(c, est)) same.push(c);
  }
  const wa = wrongAnswers(n, m);
  wa.forEach((w) => {
    if (String(w).length === D && isFar(w, est) && !same.includes(w)) same.push(w);
  });
  const more = wa.filter((w) => String(w).length > D && isFar(w, est));
  const ones = work(n, m)[0].prod;
  const fewer = [n - (n % 10) + ones].filter((w) => w !== p && String(w).length < D && isFar(w, est));
  return { same, more, fewer };
}

/** The numbers "Is it about right?" uses: 2-digit × 1-digit with a carry (round 2: rounded to the nearest ten, as the Watch shows). */
export const drawAboutPair = (): [number, number] => drawWhere(13, 98, (n, m) => n % 10 !== 0 && hasCarry(n, m) && roundable(n));

/**
 * "About right?" draws: n × m with a claim. `right`: the claim is the true
 * answer. Wrong claims have the answer's number of digits about 60% of the
 * time. Round 2, C2-07: a claim is above the estimate half the time, for right
 * and wrong claims alike, so "bigger than the estimate" never decides it.
 */
export function drawAbout(right: boolean): { n: number; m: number; claim: number; est: number } {
  const sameDigits = Math.random() < 0.6;
  const above = Math.random() < 0.5;
  for (let i = 0; i < 4000; i++) {
    const [n, m] = drawAboutPair();
    const est = roundIt(n) * m;
    const p = n * m;
    // Only numbers whose answer is close to the estimate (the check works).
    if (!isClose(p, est)) continue;
    if (right) {
      if (p > est === above) return { n, m, claim: p, est };
      continue;
    }
    const { same, more, fewer } = farClaims(n, m, est);
    const side = same.filter((c) => c > est === above);
    const other = above ? more : fewer;
    const pool = sameDigits && side.length ? side : other.length ? other : side;
    if (pool.length) return { n, m, claim: pick(pool), est };
  }
  return right ? { n: 34, m: 7, claim: 238, est: 210 } : { n: 47, m: 8, claim: 3256, est: 400 };
}

// ---------------------------------------------------------------------------
// Fading (Mr. Lee 2026-12-11, 5A, 6A, 11A): after 3 clean problems in a row
// of a written kind (per kind, round 1), Practice gives less help (joined lines in Units 1–2, no
// side facts in Unit 3, the head cloud only in Unit 4). A problem with help or
// a wrong try (not clean) brings the full help back. Kept per student and unit.
// ---------------------------------------------------------------------------

export const FADE_AFTER = 3;
/** The buckets whose help fades (the written ones). */
export const FADE_BUCKETS = new Set(["noCarry", "carry", "over100", "noCarry3", "twoCarries", "over1000", "zeroTens", ...STAGE_A, "twoDigit", "threeDigit", "zeroMiddle"]);

let owner = "guest";
export const setStreakOwner = (id: string) => {
  owner = id;
};
/** Round 1, C1-14: the streak is kept per problem kind (bucket), so 3 clean easy problems don't fade a harder kind. */
const streakKey = (unit: string, bucket: string) => `MG7MB:streak:${owner}:${unit}:${bucket}`;
export function streakOf(unit: string, bucket: string): number {
  try {
    return Number(localStorage.getItem(streakKey(unit, bucket)) ?? 0) || 0;
  } catch {
    return 0;
  }
}
/** After a Practice problem (the shell calls it). */
export function recordStreak(unit: string, bucket: string | undefined, clean: boolean) {
  if (!bucket || !FADE_BUCKETS.has(bucket)) return;
  try {
    localStorage.setItem(streakKey(unit, bucket), String(clean ? streakOf(unit, bucket) + 1 : 0));
  } catch {
    /* private mode: no fading */
  }
}
export const faded = (unit: string, bucket: string) => streakOf(unit, bucket) >= FADE_AFTER;
