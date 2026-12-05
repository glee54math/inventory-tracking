import { pick, randInt, shuffle } from "../../shared/lib/math";
import type { CoinKind } from "./diagrams/mmd";
import type { TestQuestion } from "../../shared/engine/types";

/**
 * Round 2 (no repeats in a sitting): a Test question maker that never gives the
 * same question (same words and answer) twice in a row. A Test lists the same
 * maker twice in a row, so the 2nd one is never a copy of the 1st.
 */
export function noRepeat<A extends unknown[]>(make: (...a: A) => TestQuestion[]): (...a: A) => TestQuestion[] {
  let prev = "";
  const key = (qs: TestQuestion[]) => qs.map((q) => `${typeof q.step.prompt === "string" ? q.step.prompt : ""}|${typeof q.step.explain === "string" ? q.step.explain : ""}`).join(" ;; ");
  return (...a: A) => {
    let qs = make(...a);
    for (let k = 0; k < 30 && key(qs) === prev; k++) qs = make(...a);
    prev = key(qs);
    return qs;
  };
}

/*
 * Data and number pools shared by the units and their Tests (both import this
 * file; a unit and its own Test never import each other).
 */

export const SMALL_THINGS = ["pencil", "crayon", "marker", "spoon", "straw", "key", "brush", "ribbon"] as const;

/** Reasonable sizes for "About how long is …?" (the right one, a too-small one, a too-big one, in one unit). */
export interface SizeItem {
  name: string;
  glyph: string;
  ok: number;
  small: number;
  big: number;
  unit: "inches" | "feet" | "centimeters" | "meters";
  /** Round 2 MME2-06: "About how tall is a door?" (default "long"). */
  verb?: "tall";
}
export const CUSTOMARY: SizeItem[] = [
  { name: "a crayon", glyph: "🖍️", ok: 4, small: 1, big: 40, unit: "inches" },
  { name: "a new pencil", glyph: "✏️", ok: 7, small: 1, big: 70, unit: "inches" },
  { name: "a shoe", glyph: "👟", ok: 10, small: 1, big: 90, unit: "inches" },
  { name: "a door", glyph: "🚪", ok: 7, small: 1, big: 70, unit: "feet", verb: "tall" },
  { name: "a school bus", glyph: "🚌", ok: 40, small: 2, big: 400, unit: "feet" },
];
export const METRIC: SizeItem[] = [
  { name: "a paper clip", glyph: "📎", ok: 3, small: 1, big: 30, unit: "centimeters" },
  { name: "a crayon", glyph: "🖍️", ok: 9, small: 1, big: 90, unit: "centimeters" },
  { name: "a book", glyph: "📕", ok: 25, small: 2, big: 250, unit: "centimeters" },
  { name: "a door", glyph: "🚪", ok: 2, small: 1, big: 20, unit: "meters", verb: "tall" },
  { name: "a school bus", glyph: "🚌", ok: 12, small: 1, big: 120, unit: "meters" },
];

/** Things for "Which unit?": small things take inches / centimeters, big things feet / meters. */
export const UNIT_THINGS: { name: string; glyph: string; big: boolean }[] = [
  { name: "a pencil", glyph: "✏️", big: false },
  { name: "a key", glyph: "🔑", big: false },
  { name: "a spoon", glyph: "🥄", big: false },
  { name: "a crayon", glyph: "🖍️", big: false },
  { name: "a hallway", glyph: "🏫", big: true },
  { name: "a school bus", glyph: "🚌", big: true },
  { name: "a playground", glyph: "🛝", big: true },
  { name: "a tree", glyph: "🌳", big: true },
];

const ONE: Record<string, string> = { inches: "inch", feet: "foot", centimeters: "centimeter", meters: "meter" };

/** "1 inch", "2 inches", "1 foot", "3 feet" (round 1 MME1-02: never "1 inches"). */
export const unitWord = (n: number, unit: string) => `${n} ${n === 1 ? (ONE[unit] ?? unit) : unit}`;

/** "a pencil", "an orange strip" (round 3 MMC3-04: never "a orange strip"). */
export const aOrAn = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

/** A reasonable-size choice set, shuffled. */
export function sizeChoices(it: SizeItem) {
  const right = `about ${unitWord(it.ok, it.unit)}`;
  return { right, wrong: [`about ${unitWord(it.small, it.unit)}`, `about ${unitWord(it.big, it.unit)}`] };
}

/**
 * Round 1 MMC1-06: a guess is not a count of 1-inch pieces. The paper clips
 * (or cubes) are "about 1" unit long but drawn a little long or short, so the
 * guess (how many clips) is 1 off from the ruler: `clips` pieces cover `len`.
 */
export function guessDraw(len: number): { len: number; clips: number } {
  const clips = len <= 3 ? len + 1 : Math.random() < 0.6 ? len - 1 : len + 1;
  return { len, clips };
}

/** A ruler length draw: inches on a 10-inch ruler, centimeters on a 15-centimeter ruler. */
export function rulerDraw(unit: "inches" | "centimeters", notZero: boolean) {
  const max = unit === "inches" ? 10 : 15;
  const len = unit === "inches" ? randInt(3, 7) : randInt(4, 10);
  const s = notZero ? randInt(1, max - len) : 0;
  return { len, s, e: s + len };
}

/** Tools for "What do you use?" (round 1 MMC1-18; the Watch's bed step shows the measuring tape and the meter stick). */
export const TOOL_THINGS: { name: string; glyph: string; big: boolean }[] = [
  { name: "a pencil", glyph: "✏️", big: false },
  { name: "a book", glyph: "📕", big: false },
  { name: "a shoe", glyph: "👟", big: false },
  { name: "a hallway", glyph: "🏫", big: true },
  { name: "a rug", glyph: "🟫", big: true },
  { name: "a bed", glyph: "🛏️", big: true },
];

// ---- Unit 2 ----

/** Same thing in inches and about how many centimeters (decision 5: lengths that land near a whole number). */
export const INCH_CM: [number, number][] = [
  [2, 5],
  [4, 10],
  [6, 15],
];

// ---- Unit 3 ----

/** Two-digit a + b with a sum ≤ 99 and b with tens and ones. */
export function joinDraw() {
  const b = randInt(12, 39);
  const a = randInt(12, 99 - b);
  return { a, b };
}
/** a − b with a ≤ 99, b with tens and ones, the answer ≥ 10. */
export function cutDraw() {
  let b = randInt(12, 39);
  let a = randInt(b + 10, 99);
  // Round 3 MMC3-08: never twice as long (then copying the given number would be right).
  while (a === 2 * b) {
    b = randInt(12, 39);
    a = randInt(b + 10, 99);
  }
  return { a, b };
}

// ---- Unit 4 ----

export const hours12 = () => randInt(1, 12);
export const minute5 = (lo = 5, hi = 55) => 5 * randInt(lo / 5, hi / 5);
export const nextHour = (h: number) => (h % 12) + 1;

export const AM_THINGS: { what: string; icon: string; h: [number, number] }[] = [
  { what: "eats breakfast", icon: "🥣", h: [6, 8] },
  { what: "gets on the school bus", icon: "🚌", h: [7, 8] },
  { what: "wakes up", icon: "⏰", h: [6, 7] },
  { what: "has math class", icon: "🔢", h: [9, 11] },
];
export const PM_THINGS: { what: string; icon: string; h: [number, number] }[] = [
  { what: "eats dinner", icon: "🍝", h: [5, 7] },
  { what: "goes to bed", icon: "🛏️", h: [7, 9] },
  { what: "plays after school", icon: "⚽", h: [3, 5] },
  { what: "reads a bedtime story", icon: "📖", h: [7, 8] },
];

// ---- Unit 5 ----

export const coinTotal = (list: CoinKind[]) => list.reduce((s, k) => s + ({ q: 25, d: 10, n: 5, p: 1 } as const)[k], 0);

/** A mixed handful of 4–8 coins worth under 100¢, at least 2 kinds, shuffled. */
export function coinHandful(min = 4, max = 8): CoinKind[] {
  for (;;) {
    const n = randInt(min, max);
    const list: CoinKind[] = [];
    const q = randInt(0, 2);
    for (let i = 0; i < q && list.length < n; i++) list.push("q");
    while (list.length < n) list.push(pick(["d", "d", "n", "p", "p"] as CoinKind[]));
    const kinds = new Set(list).size;
    if (kinds >= 2 && coinTotal(list) < 100) return shuffle(list);
  }
}

/**
 * Who has more money (round 1 MMC1-01): pairs both ways. In the first set the
 * person with MORE coins has more money; in the second, FEWER coins win. The
 * count-the-worth idea is true both ways.
 */
export const PURSES_MORE_WINS: [CoinKind[], CoinKind[]][] = [
  [["d", "d", "d"], ["q"]],
  [["n", "n", "n", "n"], ["d"]],
  [["n", "n", "n", "n", "n", "n"], ["q"]],
  [["d", "d", "d", "d"], ["q"]],
  [["n", "n", "n"], ["d"]],
  [["p", "p", "p", "p", "p", "p"], ["n"]],
];
export const PURSES_FEWER_WINS: [CoinKind[], CoinKind[]][] = [
  [["p", "p", "p", "p", "p", "p"], ["d"]],
  [["n", "n", "n"], ["q"]],
  [["p", "p", "p", "p"], ["n"]],
  [["d", "d"], ["q"]],
  [["n", "n", "n", "n"], ["d", "d", "d"]],
  [["p", "p", "p", "p", "p", "p", "p"], ["d"]],
];
/**
 * One pair, [more coins, fewer coins], fewer-wins about half the time. `dir`
 * picks the set (a Unit Test asks one of each, so its two are never the same).
 */
export const pursesDraw = (dir?: "more" | "fewer"): [CoinKind[], CoinKind[]] => pick((dir ?? (Math.random() < 0.5 ? "more" : "fewer")) === "more" ? PURSES_MORE_WINS : PURSES_FEWER_WINS);

export const cents2 = (c: number) => String(c).padStart(2, "0");

/**
 * Dollars and cents for "$1.25 = 125¢" (round 1 MMC1-10): about 1 in 3 draws
 * has a 0 (0 dimes, as $1.05, or 0 pennies, as $2.50).
 */
export function dollarsCentsDraw(): { d: number; dimes: number; pennies: number } {
  const d = randInt(1, 3);
  const r = Math.random();
  if (r < 0.17) return { d, dimes: 0, pennies: randInt(1, 9) };
  if (r < 0.34) return { d, dimes: randInt(1, 9), pennies: 0 };
  return { d, dimes: randInt(1, 9), pennies: randInt(1, 9) };
}
export const dollarsText = (d: number, c: number) => `$${d}.${cents2(c)}`;

// ---- Unit 6 ----

export const CAT_SETS: { name: string; icon: string }[][] = [
  [
    { name: "Apples", icon: "🍎" },
    { name: "Pears", icon: "🍐" },
    { name: "Grapes", icon: "🍇" },
    { name: "Berries", icon: "🫐" },
  ],
  [
    { name: "Cats", icon: "🐱" },
    { name: "Dogs", icon: "🐶" },
    { name: "Fish", icon: "🐟" },
    { name: "Birds", icon: "🐦" },
  ],
  [
    { name: "Red", icon: "🟥" },
    { name: "Blue", icon: "🟦" },
    { name: "Green", icon: "🟩" },
    { name: "Yellow", icon: "🟨" },
  ],
  [
    { name: "Frogs", icon: "🐸" },
    { name: "Ducks", icon: "🦆" },
    { name: "Bees", icon: "🐝" },
    { name: "Ants", icon: "🐜" },
  ],
];

/** "pencils", "leaves" (round 1 MME1-02: never "leafs"). */
export const plural = (thing: string) => (thing === "leaf" ? "leaves" : `${thing}s`);

/** Four categories with different counts 1–9. */
export function catDraw(k = 4) {
  const set = shuffle(pick(CAT_SETS)).slice(0, k);
  const ns = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k);
  return set.map((c, i) => ({ ...c, n: ns[i] }));
}

/** Line plot data: n values from lo..hi (one value is the most). */
export function plotDraw() {
  const lo = randInt(3, 6);
  const hi = lo + 4;
  const n = randInt(6, 9);
  const data = Array.from({ length: n }, () => randInt(lo + 1, hi - 1));
  return { lo, hi, data };
}
