import { pick, randInt } from "../../shared/lib/math";

/*
 * MG8 Dividing Bigger Numbers (rebuilt 2026-12-11 from the approved plan
 * _planning/Grade-4/OneDigitDivisionLab/plan.md and Mr. Lee's mockup-v2
 * answers): numbers and draws only, no pictures.
 *
 * Division runs MG7 Multiplying Bigger Numbers backwards: share the biggest
 * place first; what won't share breaks into the next place. The divisor is
 * the number of groups (the first number of a × fact is the groups: 47 ÷ 6
 * checks as 6 × 7 + 5 = 47).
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
export const placesOf = (k: number) => PLACES[k][1];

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

/** A number with a comma for 4 digits ("2,345"), as the student reads it. */
export const fmtN = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)},${String(n % 1000).padStart(3, "0")}` : String(n));

// ---------------------------------------------------------------------------
// The work of n ÷ d, place by place (the written lines of Units 2–3).
// ---------------------------------------------------------------------------

/** One place of n ÷ d, biggest place first. */
export interface SharePlace {
  /** The place (0 ones … 3 thousands). */
  k: number;
  /** How many of this place there are to share (the digit, plus what broke from the place before). */
  cur: number;
  /** In each group. */
  q: number;
  /** d × q. */
  used: number;
  /** Left over in this place. */
  left: number;
  /** The digit of n in the next place down (undefined for the ones). */
  nextDigit?: number;
  /** left × 10 + nextDigit: what the next place shares (undefined for the ones). */
  next?: number;
}

export function shareWork(n: number, d: number): { places: SharePlace[]; quo: number; rem: number } {
  const ds = digitsOf(n);
  const places: SharePlace[] = [];
  let cur = ds[ds.length - 1];
  for (let k = ds.length - 1; k >= 0; k--) {
    const q = Math.floor(cur / d);
    const used = q * d;
    const left = cur - used;
    const p: SharePlace = { k, cur, q, used, left };
    if (k > 0) {
      p.nextDigit = ds[k - 1];
      p.next = left * 10 + ds[k - 1];
      cur = p.next;
    }
    places.push(p);
  }
  return { places, quo: Math.floor(n / d), rem: n % d };
}

/** One row group of the bracket (long division): the digit on top, what is used, what is left (and brought down). */
export interface Cycle {
  /** Index (from the left, 0-based) of the dividend digit this cycle ends on (the top digit goes above it). */
  at: number;
  /** The place of that digit. */
  k: number;
  cur: number;
  q: number;
  prod: number;
  rem: number;
  /** rem × 10 + the next digit (non-last cycles), or rem (last cycle). */
  next: number;
  last: boolean;
}

/** n ÷ d on the bracket: starts with as many digits as it needs to share (156 ÷ 4 starts with 15 tens). */
export function longDiv(n: number, d: number): { ds: number[]; cycles: Cycle[]; quo: number; rem: number } {
  const ds = String(n).split("").map(Number);
  const N = ds.length;
  const cycles: Cycle[] = [];
  let cur = 0;
  let idx = 0;
  while (idx < N) {
    cur = cur * 10 + ds[idx];
    idx++;
    if (cur >= d || idx === N) break;
  }
  for (;;) {
    const q = Math.floor(cur / d);
    const prod = q * d;
    const rem = cur - prod;
    const at = idx - 1;
    const last = idx >= N;
    cycles.push({ at, k: N - 1 - at, cur, q, prod, rem, next: last ? rem : rem * 10 + ds[idx], last });
    if (last) break;
    cur = rem * 10 + ds[idx];
    idx++;
  }
  return { ds, cycles, quo: Math.floor(n / d), rem: n % d };
}

// ---------------------------------------------------------------------------
// The box (Unit 4): the biggest ten (or hundred) that fits.
// ---------------------------------------------------------------------------

/** The biggest "one digit then zeros" number p with d × p ≤ left (156, 4 → 30; 36, 4 → 9). 0 when d > left. */
export function biggestPick(left: number, d: number): number {
  for (let p = 2; p >= 0; p--) {
    const unit = 10 ** p;
    const a = Math.floor(left / (d * unit));
    if (a >= 1) return Math.min(a, 9) * unit;
  }
  return 0;
}

/** The biggest-pick parts of n ÷ d on the box (156 ÷ 4 → [30, 9]). */
export function bestParts(n: number, d: number): number[] {
  const parts: number[] = [];
  let left = n;
  while (left >= d) {
    const p = biggestPick(left, d);
    parts.push(p);
    left -= p * d;
  }
  return parts;
}

// ---------------------------------------------------------------------------
// Draws. Watch and Check numbers are never drawn in Practice or Tests.
// ---------------------------------------------------------------------------

/** Watch numbers and Check numbers, as "n÷d". */
export const RESERVED = new Set([
  // Watch
  "14÷4",
  "47÷6",
  "7÷3",
  "72÷3",
  "156÷4",
  "412÷4",
  "2345÷5",
  "2346÷5",
  // Unit 1 Check (round 1, L1: Q1 is 23 apples into 5 bags)
  "23÷5",
  "29÷4",
  "30÷4",
  "45÷5",
  // Unit 2 Check
  "85÷2",
  "91÷7",
  "97÷4",
  "75÷5",
  // Unit 3 Check
  "693÷3",
  "287÷3",
  "618÷3",
  "832÷4",
  // Unit 4 Check (round 1, L3: Q1 is 168 ÷ 7)
  "168÷7",
  "174÷6",
  "136÷4",
  "159÷7",
  // Unit 5 Check
  "84÷3",
  "745÷5",
  "624÷6",
  "2347÷4",
  // Compare ways (Explore preview)
  "132÷4",
]);
const free = (n: number, d: number) => !RESERVED.has(`${n}÷${d}`);

/** No one problem is drawn more than about this often (round 1, C1-10). */
const CAP = 0.02;

/** The most any one value of a spread feature should come up (the 40% rule for typed boxes). */
const MOST = 0.4;

/**
 * A draw spread evenly over a feature (round 1 lesson from MG7: no typed answer is the same in most
 * draws). Every (n, d) that fits is listed once. Round 1, C1-10: each value of `feature` (the group)
 * gets the same share; a group with few problems can't take more than CAP (about 2%) per problem, and
 * its unused share goes evenly to the other groups. If that leaves one group over MOST (40%), the cap
 * is raised a little at a time (never past 5%) until it doesn't. Inside a group, each value of `inner`
 * (optional) gets the same share, again with each problem capped.
 */
type Feature = (n: number, d: number) => number | string;
const pools = new Map<string, { items: [number, number][]; cum: number[] }>();
/** Share `total` over items with these base weights, no item over `cap`; what a capped item gives up goes to the rest in proportion. */
function fill(base: number[], total: number, cap: number): number[] {
  const t0 = base.reduce((s, x) => s + x, 0);
  let w = base.map((x) => (x * total) / t0);
  for (let it = 0; it < 60; it++) {
    const over = w.reduce((s, x) => s + Math.max(0, x - cap), 0);
    if (over < 1e-12) break;
    const rest = w.reduce((s, x) => s + (x < cap ? x : 0), 0);
    if (rest <= 0) break;
    w = w.map((x) => (x >= cap ? cap : x + (over * x) / rest));
  }
  return w;
}
function drawSpread(key: string, nLo: number, nHi: number, ok: (n: number, d: number) => boolean, feature: Feature, inner?: Feature): [number, number] {
  let g = pools.get(key);
  if (!g) {
    const m = new Map<string, [number, number][]>();
    for (let n = nLo; n <= nHi; n++)
      for (let d = 2; d <= 9; d++) {
        if (!ok(n, d) || !free(n, d)) continue;
        const k = String(feature(n, d));
        if (!m.has(k)) m.set(k, []);
        m.get(k)!.push([n, d]);
      }
    const groups = [...m.values()];
    const all = groups.flat();
    if (!all.length) throw new Error(`ddLogic: no draw (${key})`);
    // Inside a group: each inner value the same share.
    const innerBase = groups.map((gr) => {
      if (!inner) return gr.map(() => 1);
      const c = new Map<string, number>();
      gr.forEach(([n, d]) => c.set(String(inner(n, d)), (c.get(String(inner(n, d))) ?? 0) + 1));
      return gr.map(([n, d]) => 1 / c.get(String(inner(n, d)))!);
    });
    let cap = Math.max(CAP, 1 / all.length);
    let shares: number[] = [];
    for (;;) {
      // Each group the same level L, but at most cap × its size; L found by halving.
      const room = groups.map((gr) => cap * gr.length);
      let lo = 0;
      let hi = 1;
      for (let it = 0; it < 60; it++) {
        const L = (lo + hi) / 2;
        if (room.reduce((s, r) => s + Math.min(L, r), 0) < 1) lo = L;
        else hi = L;
      }
      shares = room.map((r) => Math.min(hi, r));
      if (hi <= MOST + 1e-9 || cap >= 0.05) break;
      cap = Math.min(0.05, cap + 0.0025);
    }
    const w = groups.flatMap((_, i) => fill(innerBase[i], shares[i], cap));
    const cum: number[] = [];
    w.reduce((s, x) => (cum.push(s + x), s + x), 0);
    g = { items: all, cum };
    pools.set(key, g);
  }
  const r = Math.random() * g.cum[g.cum.length - 1];
  const i = g.cum.findIndex((c) => r < c);
  return g.items[i < 0 ? g.items.length - 1 : i];
}
/** The answer's first digit: Units 2, 3 and 5 spread by it (round 1, C1-10: "1 ten" was the answer 4 times in 5). */
const firstDigit = (n: number, d: number) => String(Math.floor(n / d))[0];
/** What is left over after the first place shares (the "with ☐ left over" box of Step 1). */
const firstLeft = (n: number, d: number) => {
  const top = Number(String(n)[0]);
  return top >= d ? top % d : (top * 10 + Number(String(n)[1])) % d;
};

/** Left over or not, decided first (balanced by construction). */
const wantLeft = (p: number) => Math.random() < p;
const hasLeft = (n: number, d: number) => n % d !== 0;

// ---- Unit 1: Left Over (under 100; the answer is one × fact 2–9; decision 16A) ----
export type U1Kind = "lines" | "story" | "tooMany" | "findStart";
/** Unit 1: n = d × q + r under 100, d 2–9, q 2–9. About 3 in 4 have a left over (6A). */
export function drawU1(left = wantLeft(0.75)): [number, number] {
  return drawSpread(`u1-${left}`, 10, 99, (n, d) => {
    const q = Math.floor(n / d);
    return q >= 2 && q <= 9 && hasLeft(n, d) === left;
  }, (_n, d) => d);
}

// ---- Unit 2: Share Tens and Ones (2-digit ÷ 1-digit, 2-digit answer) ----
export type U2Kind = "noBreak" | "breakTen" | "leftOver" | "claim";
const tensOf = (n: number) => Math.floor(n / 10) % 10;
export function drawU2(kind: U2Kind): [number, number] {
  const base = (n: number, d: number) => tensOf(n) >= d;
  if (kind === "noBreak") return drawSpread("u2-noBreak", 20, 99, (n, d) => base(n, d) && tensOf(n) % d === 0 && !hasLeft(n, d), firstDigit, firstLeft);
  if (kind === "breakTen") {
    const left = wantLeft(0.5);
    return drawSpread(`u2-breakTen-${left}`, 20, 99, (n, d) => base(n, d) && tensOf(n) % d !== 0 && hasLeft(n, d) === left, firstDigit, firstLeft);
  }
  if (kind === "leftOver") {
    const brk = wantLeft(0.5);
    return drawSpread(`u2-leftOver-${brk}`, 20, 99, (n, d) => base(n, d) && (tensOf(n) % d !== 0) === brk && hasLeft(n, d), firstDigit, firstLeft);
  }
  // claim: the tens left over can be forgotten (there are tens left over).
  const left = wantLeft(0.5);
  return drawSpread(`u2-claim-${left}`, 20, 99, (n, d) => base(n, d) && tensOf(n) % d !== 0 && hasLeft(n, d) === left, firstDigit, firstLeft);
}
/** The answer when the tens left over are forgotten (75 ÷ 5 → 11): tens share, then only the ones digit shares. */
export function forgotTensLeft(n: number, d: number): { quo: number; rem: number } {
  const t = tensOf(n);
  const o = n % 10;
  return { quo: Math.floor(t / d) * 10 + Math.floor(o / d), rem: o % d };
}

// ---- Unit 3: Share Bigger Numbers (3-digit ÷ 1-digit) ----
export type U3Kind = "threeDigit" | "smallFirst" | "zeroIn" | "claim";
const hund = (n: number) => Math.floor(n / 100);
/** The answer's digits as a string ("206"). */
const quoStr = (n: number, d: number) => String(Math.floor(n / d));
/** `enough` (zeroIn only; round 1, C1-14): the "enough hundreds?" answer the Test slot drew. */
export function drawU3(kind: U3Kind, enough?: boolean): [number, number] {
  const left = wantLeft(0.5);
  if (kind === "threeDigit") return drawSpread(`u3-three-${left}`, 100, 999, (n, d) => hund(n) >= d && !quoStr(n, d).includes("0") && hasLeft(n, d) === left, firstDigit, firstLeft);
  if (kind === "smallFirst") return drawSpread(`u3-small-${left}`, 100, 999, (n, d) => hund(n) < d && !quoStr(n, d).includes("0") && hasLeft(n, d) === left, firstDigit, firstLeft);
  if (kind === "zeroIn") {
    // Half: a 0 in the answer's tens (the hundreds share); half: a 0 in its ones (the hundreds don't share).
    const atTens = enough ?? wantLeft(0.5);
    return drawSpread(
      `u3-zero-${atTens}-${left}`,
      100,
      999,
      (n, d) => {
        const s = quoStr(n, d);
        const shape = atTens ? hund(n) >= d && s.length === 3 && s[1] === "0" && s[2] !== "0" : hund(n) < d && s.length === 2 && s[1] === "0";
        return shape && hasLeft(n, d) === left;
      },
      firstDigit
    );
  }
  // claim: a 0 in the answer's tens or no 0 at all (round 2, L7; the claims use zeroClaim).
  return drawClaimPool(Math.random() < 0.5 ? "zero" : "none");
}

/**
 * Ben's (Unit 3) and Zoe's (Unit 5) claim pool (round 2, L7 / L8). 3 digits, the hundreds share (a
 * 3-digit answer), and tens are left over to break (so "how many ones are there to share?" is 10 or
 * more and never a printed digit). `zero`: the answer has a 0 in the tens (832 ÷ 4 = 208); `none`: no 0
 * at all (856 ÷ 4 = 214). Half have a left over.
 */
function drawClaimPool(shape: "zero" | "none"): [number, number] {
  const left = wantLeft(0.5);
  return drawSpread(
    `claim-${shape}-${left}`,
    100,
    999,
    (n, d) => {
      const s = quoStr(n, d);
      if (hund(n) < d || s.length !== 3 || hasLeft(n, d) !== left) return false;
      if (shareWork(n, d).places[1].left < 1) return false;
      return shape === "zero" ? s[1] === "0" && s[2] !== "0" : !s.includes("0");
    },
    firstDigit
  );
}
/** 208 → 28 (the 0 left out). */
export const dropZero = (q: number) => Number(String(q).replace("0", ""));
/** 214 → 204 (a 0 written in the tens; round 2, L7). */
export const addZero = (q: number) => Number(String(q).slice(0, -2) + "0" + String(q).slice(-1));
/** 208 → 207 or 209 (a wrong ones digit; never a 0 in the ones). */
export const wrongOnes = (q: number) => (q % 10 >= 2 && Math.random() < 0.5 ? q - 1 : q % 10 === 9 ? q - 1 : q + 1);
export type ClaimWrong = "drop" | "add" | "ones";
export interface ZeroClaim {
  n: number;
  d: number;
  q: number;
  r: number;
  right: boolean;
  /** The answer has a 0 in the tens. */
  zero: boolean;
  /** How a wrong claim is wrong. */
  how?: ClaimWrong;
  /** The answer the checker says. */
  said: number;
  /** The tens place of the work (its `left` tens break into `next` ones). */
  tens: SharePlace;
}
/**
 * A claim about a 0 in the answer (round 2, L7 / L8: Ben in Unit 3, Zoe in Unit 5). Half the answers
 * have a 0 in the tens, half have no 0. A wrong claim on a 0 answer leaves the 0 out (3 in 4) or has a
 * wrong ones digit (1 in 4); on a no-0 answer it writes a 0 in the tens (3 in 4) or has a wrong ones
 * digit (1 in 4). So "it has a 0" and "it has a 0 in the tens" are each right half the time, and
 * "the checker left out the 0" stays the main wrong kind of a 0 answer. (Round 1's "0 moved to the
 * ones" is gone: a 0 in the ones was always wrong, a new tell.)
 */
export function zeroClaim(right: boolean): ZeroClaim {
  const zero = Math.random() < 0.5;
  const [n, d] = drawClaimPool(zero ? "zero" : "none");
  const q = Math.floor(n / d);
  const how: ClaimWrong | undefined = right ? undefined : Math.random() < 0.25 ? "ones" : zero ? "drop" : "add";
  const said = how === undefined ? q : how === "drop" ? dropZero(q) : how === "add" ? addZero(q) : wrongOnes(q);
  return { n, d, q, r: n % d, right, zero, how, said, tens: shareWork(n, d).places[1] };
}

// ---- Unit 4: Groups You Know (the box; 2-digit answers 12–99) ----
export type U4Kind = "box" | "boxLeft" | "fits" | "compare";
export function drawU4(kind: U4Kind): [number, number] {
  const left = kind === "boxLeft" ? true : kind === "box" ? false : wantLeft(0.5);
  // Round 2, C2-05: "Does it fit?" keeps the biggest tens number at 80 or less, so Lee's pick (up to 20
  // more) is still a tens number ("100 groups" never comes up).
  const top = kind === "fits" ? 89 : 99;
  return drawSpread(`u4-${kind === "fits" ? "fits-" : ""}${left}`, 40, 999, (n, d) => {
    const q = Math.floor(n / d);
    // At least 2 parts (a ten and some ones), so a pick is a real choice.
    return q >= 12 && q <= top && q % 10 !== 0 && hasLeft(n, d) === left;
  }, (_n, d) => d);
}

/**
 * Lee's pick on "Does it fit?" (round 2, C2-05). `fits` is decided first. A pick that fits is the
 * biggest tens number t about 2 times in 3, else a smaller tens number; a pick that is too many is
 * t + 10 or t + 20 (never past 90).
 */
export function leePick(n: number, d: number, fits: boolean): number {
  const t = bestParts(n, d)[0];
  if (fits) return t >= 20 && Math.random() < 1 / 3 ? 10 * randInt(1, t / 10 - 1) : t;
  return t <= 70 && Math.random() < 0.5 ? t + 20 : t + 10;
}

// ---- Unit 5: The Short Way (the bracket; Stage A then Stage B) ----
export type U5Kind = "aThree" | "aSmallFirst" | "aZero" | "aLeft" | "bThree" | "bFour" | "bLeft";
export const STAGE_A = ["aThree", "aSmallFirst", "aZero", "aLeft"] as const;
export const STAGE_B = ["bThree", "bFour", "bLeft"] as const;
export function drawU5(kind: U5Kind): [number, number] {
  switch (kind) {
    case "aThree":
    case "bThree":
      return drawSpread(`u5-three`, 100, 999, (n, d) => hund(n) >= d && !quoStr(n, d).includes("0") && !hasLeft(n, d), firstDigit);
    case "aSmallFirst": {
      const left = wantLeft(0.5);
      return drawSpread(`u5-small-${left}`, 100, 999, (n, d) => hund(n) < d && !quoStr(n, d).includes("0") && hasLeft(n, d) === left, firstDigit);
    }
    case "aZero": {
      const left = wantLeft(0.5);
      return drawSpread(`u5-zero-${left}`, 100, 999, (n, d) => quoStr(n, d).length >= 2 && quoStr(n, d).slice(1).includes("0") && hasLeft(n, d) === left, firstDigit);
    }
    case "aLeft":
    case "bLeft":
      return drawSpread(`u5-left`, 100, 999, (n, d) => hasLeft(n, d) && quoStr(n, d).length >= 2, firstDigit);
    case "bFour": {
      const left = wantLeft(0.5);
      // 4 digits, only here (3A). Spread by divisor and by whether the thousands share.
      return drawSpread(`u5-four-${left}`, 1000, 9999, (n, d) => hasLeft(n, d) === left, (n, d) => `${firstDigit(n, d)}-${Math.floor(n / 1000) >= d}`);
    }
  }
}

// ---- Stories (Unit 1 and the Tests): how many in each / how many groups, and how many left over (7A) ----
export interface Thing {
  one: string;
  many: string;
  /** The container, singular and plural, and its preposition ("in a bag"). */
  box: string;
  boxes: string;
  prep: "in" | "on";
  /** Round 2, E2-11: what you do to a container, and its past ("fill" / "filled"; piles: "make" / "made"). */
  fill?: [string, string];
}
/** "fill" / "filled" (or the thing's own verb). */
export const fillOf = (th: Thing) => th.fill ?? ["fill", "filled"];
export const THINGS: Thing[] = [
  { one: "sticker", many: "stickers", box: "bag", boxes: "bags", prep: "in" },
  // Round 1, E1-25: "box" is the area model in Unit 4, so apples go in baskets.
  { one: "apple", many: "apples", box: "basket", boxes: "baskets", prep: "in" },
  { one: "marble", many: "marbles", box: "jar", boxes: "jars", prep: "in" },
  { one: "cookie", many: "cookies", box: "plate", boxes: "plates", prep: "on" },
  { one: "pencil", many: "pencils", box: "cup", boxes: "cups", prep: "in" },
  { one: "card", many: "cards", box: "pile", boxes: "piles", prep: "in", fill: ["make", "made"] },
];
/** Story people (never a checker's name). */
export const NAMES = ["Ana", "Kim", "Leo", "Jo", "Kai", "Ella", "Max", "Rosa"];
/** One checker per unit (one name, one role): Mia in Unit 1, Sam in Unit 2, Ben in Unit 3, Lee in Unit 4, Zoe in Unit 5. */
export const CHECKER = { u1: "Mia", u2: "Sam", u3: "Ben", u4: "Lee", u5: "Zoe" } as const;

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** "7 R 2", or just "7" when nothing is left over (Mr. Lee 2026-12-12: never write R 0). */
export const qr = (q: number | string, r: number) => (r ? `${q} R ${r}` : String(q));

// ---------------------------------------------------------------------------
// Fading (Mr. Lee 2026-12-11, 10A): after 3 clean problems in a row of a
// written kind (per kind), Practice gives less help: Unit 1 drops the
// Check-with-× line; Units 2–3 fill in the Break apart line. A problem that is
// not clean brings the full lines back. Kept per student and unit.
// ---------------------------------------------------------------------------

export const FADE_AFTER = 3;
export const FADE_BUCKETS = new Set(["lines", "noBreak", "breakTen", "leftOver", "threeDigit", "smallFirst", "zeroIn"]);

let owner = "guest";
export const setStreakOwner = (id: string) => {
  owner = id;
};
const streakKey = (unit: string, bucket: string) => `MG8DD:streak:${owner}:${unit}:${bucket}`;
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

export { randInt, pick };
