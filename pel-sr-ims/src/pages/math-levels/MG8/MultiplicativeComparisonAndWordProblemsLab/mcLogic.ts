import { pick, randInt } from "../../shared/lib/math";
import { isClose, isFar } from "../../MG7/MultiplyByOneDigitLab/mbLogic";

/*
 * MG8 Multiplicative Comparison & Word Problems: number draws and story words
 * (rebuilt 2026-12-12). Sizes, Mr. Lee 5C: one amount up to 25, times 2–9,
 * products to 225; ÷ to 225 ÷ 9. Remainders (6C): Practice and Tests to
 * 278 ÷ 9. Watch numbers are never drawn (WATCH_*), and Check numbers are
 * kept out of Practice draws where they are pairs.
 */

export { isClose, isFar };

const rnd = randInt;

// ===========================================================================
// Times as many (Units 1–2)
// ===========================================================================

/** The (one, times) pairs the Watches and Checks use; Practice never draws them. */
const SHOWN = new Set(["3x4", "7x5", "5x7", "6x3", "8x5", "9x5", "5x3", "7x6", "6x7", "8x4", "8x3", "3x8", "7x4", "3x5", "6x4", "8x5"]);
const pairKey = (one: number, k: number) => `${one}x${k}`;

/** One amount and how many times: one 3–25, k 2–9, k × one ≤ max. `big`: one 11–25. `maxOne` (round 2, C2-10): a smaller pool for a second Test slot. */
export function drawTimes(o: { big?: boolean; max?: number; minOne?: number; maxOne?: number } = {}): { one: number; k: number } {
  const max = o.max ?? 225;
  for (let t = 0; t < 400; t++) {
    const one = o.big ? rnd(11, 25) : rnd(o.minOne ?? 3, o.maxOne ?? 12);
    const k = rnd(2, 9);
    if (k * one > max || one === k || SHOWN.has(pairKey(one, k))) continue;
    // A one amount of 10 or 20 makes the times too easy to see; keep a few.
    if (one % 10 === 0 && Math.random() < 0.7) continue;
    return { one, k };
  }
  return { one: 6, k: 7 };
}

/** A wrong "times as many" claim from a real slip: added (k + one), or one group off ((k ± 1) × one). */
export function wrongTimesClaim(one: number, k: number): { claim: number; why: "added" | "off" } {
  const opts: { claim: number; why: "added" | "off" }[] = [
    { claim: one + k, why: "added" },
    { claim: (k + 1) * one, why: "off" },
    { claim: (k - 1) * one, why: "off" },
  ].filter((x) => x.claim !== k * one && x.claim > 0) as { claim: number; why: "added" | "off" }[];
  // Adding is the trap this unit teaches. Round 3, C3-01: it comes up 15% of
  // the time and "one group off" 85%, so the shortcut "a multiple of the one
  // amount → Yes" is right under 60% of the time (was 74%; the reviewer's
  // 35 / 65 still measured 67%).
  return Math.random() < 0.15 ? opts[0] : pick(opts.slice(1));
}

export const COUNT_THINGS = ["stickers", "shells", "cards", "marbles", "stamps", "beads", "rocks", "books", "coins", "pins"] as const;

/** Lengths (how many times as long): a short and a long thing. Rope / hose is the Watch's; string / ribbon the Check's. */
export const LENGTHS = [
  { short: "stick", long: "pole", unit: "feet" },
  { short: "crayon", long: "board", unit: "inches" },
  { short: "rug", long: "hall", unit: "feet" },
  { short: "pencil", long: "shelf", unit: "inches" },
  { short: "boat", long: "ship", unit: "feet" },
  { short: "path", long: "road", unit: "yards" },
] as const;

/** Costs (find the smaller amount). Bike / helmet is the Watch's; pen / book the Check's. */
export const COSTS = [
  { small: "cap", smalls: "caps", big: "coat" },
  { small: "ball", smalls: "balls", big: "game" },
  { small: "lamp", smalls: "lamps", big: "desk" },
  { small: "kite", smalls: "kites", big: "tent" },
  { small: "shirt", smalls: "shirts", big: "jacket" },
  { small: "plant", smalls: "plants", big: "chair" },
] as const;

/** Weights (find the smaller amount). Dog / cat is the Check's. Round 1, E1-07: stored plurals ("puppies"); no "trunk" (3 meanings). */
export const WEIGHTS = [
  { small: "puppy", smalls: "puppies", big: "goat" },
  { small: "box", smalls: "boxes", big: "suitcase" },
  { small: "bag of rice", smalls: "bags of rice", big: "sack of flour" },
] as const;

// ===========================================================================
// Multistep (Unit 3)
// ===========================================================================

/** k × e ± c (× first). `minus`: c < k × e. Avoids the Watch (6 × 22 − 31) and Check numbers. */
export function drawMultFirst(minus: boolean): { k: number; e: number; c: number } {
  for (let t = 0; t < 400; t++) {
    const k = rnd(3, 9);
    const e = rnd(11, 25);
    const T = k * e;
    if (T > 225 || e % 10 === 0) continue;
    const c = minus ? rnd(8, Math.min(60, T - 10)) : rnd(6, 40);
    if ((k === 6 && e === 22) || (k === 5 && e === 14) || (k === 7 && e === 21) || (k === 4 && e === 18)) continue;
    if (c === e || c === k) continue;
    // Round 1 fixes: c is not a multiple of e, so the answer of k × e − c is never a skip-count label on the picture.
    if (minus && c % e === 0) continue;
    return { k, e, c };
  }
  return { k: 4, e: 23, c: 15 };
}

/** T ÷ k ± c (÷ first): T to 225, each part 6–25. */
export function drawShareFirst(minus: boolean): { T: number; k: number; c: number } {
  for (let t = 0; t < 400; t++) {
    const k = rnd(3, 9);
    const one = rnd(6, 25);
    const T = k * one;
    if (T > 225) continue;
    const c = minus ? rnd(2, one - 2) : rnd(3, 30);
    if (c === k || c === one) continue;
    return { T, k, c };
  }
  return { T: 96, k: 6, c: 7 };
}

/** k boxes of a + b (add first, or Compare ways). k × (a + b) ≤ 225. */
export function drawBoxes(): { k: number; a: number; b: number } {
  for (let t = 0; t < 400; t++) {
    const k = rnd(3, 8);
    const a = rnd(5, 18);
    const b = rnd(3, 14);
    if (k * (a + b) > 225 || a === b) continue;
    // The Watch (4 boxes of 12 + 9) and the mockup's (4 boxes of 13 + 7).
    if (k === 4 && ((a === 12 && b === 9) || (a === 13 && b === 7))) continue;
    return { k, a, b };
  }
  return { k: 3, a: 14, b: 9 };
}

/** T − c, then ÷ k (take away, then share). The rest is k × 5 … k × 25. */
export function drawTakeShare(): { T: number; c: number; k: number } {
  for (let t = 0; t < 400; t++) {
    const k = rnd(3, 9);
    const one = rnd(5, 22);
    const R = k * one;
    const c = rnd(4, 30);
    const T = R + c;
    if (T > 240 || (T === 96 && c === 16)) continue;
    return { T, c, k };
  }
  return { T: 75, c: 11, k: 8 };
}

/** k1 × e1 + k2 × e2 (three steps). */
export function drawThree(): { k1: number; e1: number; k2: number; e2: number } {
  for (let t = 0; t < 400; t++) {
    const k1 = rnd(2, 6);
    const e1 = rnd(8, 25);
    const k2 = rnd(2, 6);
    const e2 = rnd(8, 25);
    if (k1 * e1 > 150 || k2 * e2 > 150 || e1 === e2 || k1 === k2) continue;
    if (k1 === 3 && e1 === 12 && k2 === 2 && e2 === 15) continue;
    return { k1, e1, k2, e2 };
  }
  return { k1: 4, e1: 15, k2: 3, e2: 11 };
}

/** Round to the nearest ten (numbers ending in 5 are never drawn for rounding). */
export const ten = (n: number) => Math.round(n / 10) * 10;

/**
 * An "Is it about right?" story: k × e ± c with e and c not ending in 5 or 0
 * (c ≥ 11, so it rounds to a ten). `right`: the claim is the exact answer and
 * is close to the estimate; else the claim is a real slip that is far from it
 * (Mr. Lee 10A): added instead of took away or the other way ("sign"), forgot
 * to multiply ("noMult", + stories), stopped after step 1 ("step1"), or a
 * place slip of 100 ("place"). Round 1, C1-11: e is 12–48, so its rounded ten
 * is 10, 20, 30, 40 or 50 about evenly (k × e ≤ 225).
 * Round 2, C2-08: the slip kind is picked FIRST (a quarter each), then the
 * numbers are drawn until that slip is far from the estimate, so no kind is
 * most of the wrong claims. The story's sign and the side follow the kind:
 * "sign" and "step1" are − stories (above the estimate) 2 times in 3, "noMult"
 * is a + story (below), "place" is either sign and either side. So wrong
 * claims are above the estimate about 46% of the time and + stories about 54%.
 */
export type AboutSlip = "sign" | "noMult" | "step1" | "place";
export function drawAbout(right: boolean): { k: number; e: number; c: number; op: "+" | "−"; exact: number; est: number; claim: number; slip?: AboutSlip } {
  const slip: AboutSlip = pick(["sign", "noMult", "step1", "place"] as const);
  const op: "+" | "−" = right ? (Math.random() < 0.5 ? "+" : "−") : slip === "noMult" ? "+" : slip === "place" ? (Math.random() < 0.5 ? "+" : "−") : Math.random() < 2 / 3 ? "−" : "+";
  const above = Math.random() < 0.5;
  for (let t = 0; t < 6000; t++) {
    const tenE = pick([10, 20, 30, 40, 50]);
    const e = tenE === 10 ? rnd(12, 14) : tenE === 50 ? rnd(46, 48) : tenE + pick([-4, -3, -2, -1, 1, 2, 3, 4]);
    const kMax = Math.min(9, Math.floor(225 / e));
    if (kMax < 3) continue;
    const k = rnd(3, kMax);
    const c = rnd(11, 49);
    if (c % 10 === 5 || c % 10 === 0) continue;
    if ((k === 4 && e === 18) || (k === 7 && e === 21) || (k === 6 && e === 22)) continue;
    const exact = op === "+" ? k * e + c : k * e - c;
    const est = op === "+" ? k * ten(e) + ten(c) : k * ten(e) - ten(c);
    if (exact <= 20 || est <= 20) continue;
    if (!isClose(exact, est)) continue;
    // The estimate is never the exact answer or a story number (it would copy the claim or the story).
    if (est === exact || est === k || est === e || est === c) continue;
    // Round 2, C2-11: the number line's tick labels (every 50, 100 or 200) are never a later answer (k × e or the exact answer).
    if (exact % 50 === 0 || (k * e) % 50 === 0) continue;
    // The check after a right claim asks k × e: never a story number (3 × 13 = 39 with 39 added).
    if (k * e === c) continue;
    if (right) return { k, e, c, op, exact, est, claim: exact };
    const claim = slip === "sign" ? (op === "+" ? k * e - c : k * e + c) : slip === "noMult" ? k + e + c : slip === "step1" ? k * e : above ? exact + 100 : exact - 100;
    if (claim < 20 || claim === exact || !isFar(claim, est)) continue;
    return { k, e, c, op, exact, est, claim, slip };
  }
  return { k: 7, e: 21, c: 32, op: "−", exact: 115, est: 110, claim: right ? 115 : 179, slip: right ? undefined : "sign" };
}

// ===========================================================================
// Remainders (Unit 4)
// ===========================================================================

export interface Holder {
  one: string;
  many: string;
  box: string;
  boxes: string;
  /** "in each van", "on each team". */
  inEach: string;
  /** "fit", "go". */
  verb: string;
  /** What every one needs (round 1, L1: "so every egg has a spot"). */
  spot: string;
}
/** Things and their holders. Kids / vans is the Watch's; books, teams, boats and cookies the Check's. */
export const HOLDERS: Holder[] = [
  { one: "egg", many: "eggs", box: "carton", boxes: "cartons", inEach: "in each carton", verb: "fit", spot: "a spot" },
  { one: "photo", many: "photos", box: "page", boxes: "pages", inEach: "on each page", verb: "fit", spot: "a spot" },
  { one: "player", many: "players", box: "team", boxes: "teams", inEach: "on each team", verb: "go", spot: "a team" },
  { one: "shirt", many: "shirts", box: "bag", boxes: "bags", inEach: "in each bag", verb: "fit", spot: "a spot" },
  { one: "plant", many: "plants", box: "row", boxes: "rows", inEach: "in each row", verb: "go", spot: "a spot" },
  { one: "card", many: "cards", box: "pack", boxes: "packs", inEach: "in each pack", verb: "go", spot: "a spot" },
  { one: "child", many: "children", box: "table", boxes: "tables", inEach: "at each table", verb: "sit", spot: "a seat" },
  { one: "muffin", many: "muffins", box: "tray", boxes: "trays", inEach: "on each tray", verb: "fit", spot: "a spot" },
  { one: "pencil", many: "pencils", box: "cup", boxes: "cups", inEach: "in each cup", verb: "fit", spot: "a spot" },
];

/** n ÷ d with q full groups and r left over. `none`: r = 0. `big`: n over 100. Never a Watch or Check pair. */
export function drawRem(o: { none?: boolean; big?: boolean; maxN?: number; apart?: boolean } = {}): { n: number; d: number; q: number; r: number } {
  const maxN = o.maxN ?? 278;
  for (let t = 0; t < 600; t++) {
    const d = rnd(2, 9);
    const q = o.big ? rnd(11, 30) : rnd(3, 12);
    const r = o.none ? 0 : rnd(1, d - 1);
    const n = d * q + r;
    if (n > maxN || n < 10) continue;
    if (o.big && n < 100) continue;
    if ((n === 27 || n === 24) && d === 6) continue;
    // The Check's pairs (round 2, C2-15: Q4 is now 44 cookies in bags of 5; 26 ÷ 4 and 23 ÷ 5 were earlier Q4s).
    if ((n === 50 && d === 8) || (n === 38 && d === 5) || (n === 29 && d === 4) || (n === 44 && d === 5) || (n === 26 && d === 4) || (n === 23 && d === 5)) continue;
    // q, q + 1 and r must be different numbers (the "which question" kinds need it).
    if (!o.none && (r === q || r === q + 1)) continue;
    // Round 1, E1-10: "Which question has the answer N?" never uses an N that is a number in the story.
    if (o.apart && (q === d || q + 1 === d)) continue;
    // Round 1 fixes: "groups needed" (q + 1) is never a skip-count label on the vans (d, 2d, … qd).
    if (r > 0 && (q + 1) % d === 0) continue;
    return { n, d, q, r };
  }
  return { n: 47, d: 6, q: 7, r: 5 };
}

/** "1 kid" / "3 kids". */
export const nOf = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
