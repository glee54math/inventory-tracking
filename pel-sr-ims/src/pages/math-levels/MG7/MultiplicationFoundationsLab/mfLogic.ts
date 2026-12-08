import { pick, randInt, shuffle } from "../../shared/lib/math";

/*
 * MG7 Multiplication Foundations, Units 1–5 (rebuilt 2026-12-06 from the approved
 * mockup, _planning/reviews/MG7_MultiplicationFoundationsLab/mockup/, with Mr. Lee's
 * answers in answers.json). Plain math only: the unit files, the Test files and the
 * Module Test all import this file (a Test never imports its unit file).
 *
 * Sizes (decision 4A, the same as MG6 Area): before the Facts unit, groups of 2, 3,
 * 4, 5 or 10 (up to 10 groups); groups of 6–9 only up to 3 groups. Bigger facts
 * only by breaking apart (Unit 3) until the Facts unit (Unit 4).
 */

/** Skip counting stays easy (decision 4A): groups of 2–5 or 10, any number of them; groups of 6–9 up to 3. */
export const skipOk = (groups: number, each: number) => each <= 5 || each === 10 || groups <= 3;

/** "fours" for 4 (the voice says "4s" as "four s"). */
const COUNT: Record<number, string> = { 1: "ones", 2: "twos", 3: "threes", 4: "fours", 5: "fives", 6: "sixes", 7: "sevens", 8: "eights", 9: "nines", 10: "tens" };
export const nsWord = (n: number) => COUNT[n] ?? `${n}s`;

/** "4, 8, 12" */
export const skipList = (n: number, k: number, start = 0) => Array.from({ length: k }, (_, i) => start + n * (i + 1)).join(", ");

/** "1 bag" / "3 bags" */
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/**
 * Equal groups for Units 1–2 (decision 4A): [groups, in each]. `bags`: small enough to
 * draw as bags (at most 8 bags, at most 40 dots). Never 1 group or 1 in each.
 */
export function drawEqual(o: { bags?: boolean; maxTotal?: number; notEach?: number[]; notGroups?: number[] } = {}): [number, number] {
  const maxTotal = o.maxTotal ?? (o.bags ? 40 : 50);
  for (;;) {
    const N = pick([2, 3, 4, 5, 10, 2, 3, 4, 5, 6, 7, 8, 9]);
    const G = N >= 6 && N <= 9 ? randInt(2, 3) : randInt(2, o.bags ? 8 : 10);
    if (!skipOk(G, N) || G * N > maxTotal || G === N) continue;
    if (o.notEach?.includes(N) || o.notGroups?.includes(G)) continue;
    return [G, N];
  }
}

/** An array for Units 1–2: [rows, in each row]. At most 10 rows, 8 in a row (it fits the screen), 50 dots. */
export function drawArray(o: { maxTotal?: number } = {}): [number, number] {
  for (;;) {
    const C = pick([2, 3, 4, 5, 6, 7, 8, 2, 3, 4, 5]);
    const R = C >= 6 ? randInt(2, 3) : randInt(2, 8);
    if (!skipOk(R, C) || R * C > (o.maxTotal ?? 50) || R === C) continue;
    return [R, C];
  }
}

// ---------------------------------------------------------------------------
// Unit 3: Turn It and Break It Apart
// ---------------------------------------------------------------------------

/**
 * Turn it: R rows of C where skip counting by C is hard (C 6–9) and by R is easy
 * (R 2, 3, 4, 5 or 10, even weights: 20 pairs; round 1, C1-15).
 */
export function drawTurn(): [number, number] {
  return [pick([2, 3, 4, 5, 10]), randInt(6, 9)];
}

/** Break it apart: R rows of C (C 6–9), so every cut with both parts 5 or less is easy to skip count. */
export function drawBreak(): [number, number] {
  return [randInt(2, 6), randInt(6, 9)];
}

/** The ways to break C into two parts, each 5 or less (the parts the student can skip count). Biggest part first. */
export function easyCuts(C: number): [number, number][] {
  const out: [number, number][] = [];
  for (let a = 5; a >= 1; a--) {
    const b = C - a;
    if (b >= 1 && b <= a) out.push([a, b]);
  }
  return out;
}

/** Three numbers a × b × c with an easy pair. Returns [a, b, c] (the pair that makes 10, or a small pair, is always there). */
export function drawThree(): [number, number, number] {
  const pairs: [number, number][] = [
    [2, 5],
    [5, 2],
  ];
  const [p, q] = pick(pairs);
  const a = pick([2, 3, 4, 6, 7]);
  return shuffle([a, p, q]) as [number, number, number];
}

/** The pair of a three-number product that makes 10 (2 and 5), as indexes. */
export function tenPair(n: [number, number, number]): [number, number] {
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (n[i] * n[j] === 10) return [i, j];
  return [0, 1];
}

// ---------------------------------------------------------------------------
// Unit 4: facts and their strategies (decision 10B: the strategy every time,
// in Checks, Practice and Tests; bare-fact memory lives in the Fact Warm-up).
// ---------------------------------------------------------------------------

/**
 * A fact a × b is drawn as a rows of b. Its strategy depends on the rows a
 * (Mr. Lee's answers 2026-12-06):
 *   - 0 / 1: "a groups of 0 is 0", "a groups of 1 is a".
 *   - 2: double b (b + b). 4: double the 2s. 8: double the 4s.
 *   - 5: each column has 5: skip count the b columns by 5s.
 *   - 10: each column is a ten: b tens (decision 11: "10 groups of 6 is 6 tens: 60").
 *   - 3: 2 rows + 1 more row. 6: 5 rows + 1 more row. 7: 5 rows + 2 more rows.
 *   - 9: 10 rows take away 1 row (Mr. Lee's U4 note: 9 × 6 is (10 − 1) × 6; never "add a zero").
 *   - neighbor (a × (a + 1)): the square a × a, then one more in each row.
 */
export type Strategy = "zero" | "one" | "double" | "fives" | "tens" | "plus" | "nine" | "neighbor";

export interface FactPlan {
  a: number;
  b: number;
  total: number;
  kind: Strategy;
  /** The known fact the strategy starts from: rows × b (or a × a for a neighbor). */
  base?: { rows: number; cols: number; value: number };
  /** The part added (plus, double, neighbor) or taken away (nine). */
  extra?: { rows: number; cols: number; value: number };
}

export function factPlan(a: number, b: number, neighbor = false): FactPlan {
  const total = a * b;
  if (neighbor && b === a + 1) return { a, b, total, kind: "neighbor", base: { rows: a, cols: a, value: a * a }, extra: { rows: a, cols: 1, value: a } };
  if (a === 0 || b === 0) return { a, b, total, kind: "zero" };
  if (a === 1 || b === 1) return { a, b, total, kind: "one" };
  if (a === 2) return { a, b, total, kind: "double", base: { rows: 1, cols: b, value: b }, extra: { rows: 1, cols: b, value: b } };
  if (a === 4) return { a, b, total, kind: "double", base: { rows: 2, cols: b, value: 2 * b }, extra: { rows: 2, cols: b, value: 2 * b } };
  if (a === 8) return { a, b, total, kind: "double", base: { rows: 4, cols: b, value: 4 * b }, extra: { rows: 4, cols: b, value: 4 * b } };
  if (a === 5) return { a, b, total, kind: "fives" };
  if (a === 10) return { a, b, total, kind: "tens" };
  if (a === 3) return { a, b, total, kind: "plus", base: { rows: 2, cols: b, value: 2 * b }, extra: { rows: 1, cols: b, value: b } };
  if (a === 6) return { a, b, total, kind: "plus", base: { rows: 5, cols: b, value: 5 * b }, extra: { rows: 1, cols: b, value: b } };
  if (a === 7) return { a, b, total, kind: "plus", base: { rows: 5, cols: b, value: 5 * b }, extra: { rows: 2, cols: b, value: 2 * b } };
  // a === 9
  return { a, b, total, kind: "nine", base: { rows: 10, cols: b, value: 10 * b }, extra: { rows: 1, cols: b, value: b } };
}

/** "5 rows" / "1 row" */
export const rowsW = (n: number) => plural(n, "row");
/** "both rows" for 2, else "all R rows" (round 2, E2-38: never "all 2 rows"). */
export const allRows = (n: number) => (n === 2 ? "both rows" : `all ${n} rows`);

/** Facts unit Practice groups (buckets). */
export type FactBucket = "easy" | "doubles" | "plusRows" | "nines" | "squares" | "nearMiss";

/** A fact for a bucket: [rows a, in each row b]. b is 3–9 (the facts that need a strategy). */
export function drawFact(bucket: Exclude<FactBucket, "nearMiss">): { a: number; b: number; neighbor: boolean } {
  const b = randInt(3, 9);
  if (bucket === "easy") {
    const r = Math.random();
    if (r < 0.1) return { a: 0, b, neighbor: false };
    if (r < 0.2) return { a: 1, b, neighbor: false };
    return { a: pick([5, 10]), b, neighbor: false };
  }
  if (bucket === "doubles") return { a: pick([2, 4, 4, 8, 8]), b, neighbor: false };
  if (bucket === "plusRows") return { a: pick([3, 6, 7]), b, neighbor: false };
  if (bucket === "nines") return { a: 9, b, neighbor: false };
  // squares: a neighbor (n rows of n + 1) or a square n × n by its own rows' strategy.
  if (Math.random() < 0.6) {
    const n = randInt(3, 8);
    return { a: n, b: n + 1, neighbor: true };
  }
  const n = pick([3, 4, 6, 7, 8, 9]);
  return { a: n, b: n, neighbor: false };
}

/**
 * A near fact (the CFU trap "near facts get mixed up"): a × b with a, b 6–9, and a
 * claimed answer that is right about half the time, otherwise a near fact's answer
 * (one more or one less row: a × (b ± 1) or (a ± 1) × b).
 */
export function drawNearMiss(): { a: number; b: number; claim: number; right: boolean; near: [number, number] } {
  const a = pick([6, 7, 8, 9]);
  const b = randInt(6, 9);
  if (Math.random() < 0.5) return { a, b, claim: a * b, right: true, near: [a, b + 1] };
  // A near fact: one more or one less row, or one more or one less in each row (round 1, C1-18: the follow-up names it).
  const near = shuffle<[number, number]>([
    [a, b + 1],
    [a, b - 1],
    [a + 1, b],
    [a - 1, b],
  ]).filter(([x, y]) => x * y !== a * b)[0];
  return { a, b, claim: near[0] * near[1], right: false, near };
}

// ---------------------------------------------------------------------------
// Unit 5: patterns
// ---------------------------------------------------------------------------

export const isEven = (n: number) => n % 2 === 0;
export const evenWord = (n: number) => (isEven(n) ? "even" : "odd");

// ---------------------------------------------------------------------------
// Tests: Yes / No balance and no repeats
// ---------------------------------------------------------------------------

/**
 * Yes / No Test slots (each answer right 40–60%): which of a Test's `count` Yes / No
 * questions are "yes" is drawn again for each sitting, half each. Slot 0 must be
 * asked first.
 */
export function yesNoSlots(count: number): (i: number) => boolean {
  let order: boolean[] = [];
  return (i: number) => {
    if (i === 0 || order.length !== count) order = shuffle(Array.from({ length: count }, (_, k) => k < Math.floor(count / 2) || (count % 2 === 1 && k === count - 1 && Math.random() < 0.5)));
    return order[i];
  };
}

/** One strategy step of a fact (Practice, Check and Test use the same words). `key`: the picture step it shows. */
export interface FactPart {
  prompt: string;
  answer: number;
  hint: string;
  show: string;
  key: "known" | "extra" | "total";
  tone: "a" | "b" | "c";
}

/**
 * The square a × a's own strategy, as a hint and as a worked line (round 1,
 * C1-19: a neighbor's start fact is never just restated; "8 × 8: double the
 * 4s. 4 × 8 = 32. 32 + 32.").
 */
export function squareWay(a: number): { hint: string; show: string } {
  const p = factPlan(a, a);
  const t = a * a;
  if (p.kind === "fives") return { hint: `Skip count by 5s, ${a} times.`, show: `${skipList(5, a)}. 5 × 5 = 25.` };
  if (p.kind === "tens") return { hint: `10 rows of 10 is 10 tens.`, show: `10 × 10 = 100.` };
  const base = p.base;
  const extra = p.extra;
  if (!base || !extra) return { hint: `${a} rows of ${a}. Skip count by ${a}s.`, show: `${skipList(a, a)}.` };
  if (p.kind === "double")
    return base.rows === 1
      ? { hint: `Double ${a}: ${a} + ${a}.`, show: `${a} + ${a} = ${t}.` }
      : { hint: `Double the ${base.rows}s: ${base.rows} × ${a} = ${base.value}. ${base.value} + ${base.value}.`, show: `${base.rows} × ${a} = ${base.value}. ${base.value} + ${base.value} = ${t}.` };
  return extra.rows === 1
    ? { hint: `${base.rows} × ${a} = ${base.value}. Add 1 more row of ${a}.`, show: `${base.value} + ${a} = ${t}.` }
    : { hint: `${base.rows} × ${a} = ${base.value}. Add ${extra.rows} more rows: ${extra.rows} × ${a} = ${extra.value}.`, show: `${base.value} + ${extra.value} = ${t}.` };
}

/**
 * Two good starts for a × b (round 1, C1-21; lead's call with Mr. Lee away: the
 * checker's option B, an ungraded pick before the strategy steps). `short` is
 * the strategy the steps walk; `other` is another start that also works. Null
 * when the fact has only one sensible start.
 */
export function startChoices(p: FactPlan): { short: string; other: string } | null {
  const { a, b } = p;
  const s = (x: number, then: string) => `${x} × ${b}, then ${then}`;
  if (a === 3) return { short: s(2, "1 more row"), other: s(5, "take away 2 rows") };
  if (a === 4) return { short: s(2, "double it"), other: s(5, "take away 1 row") };
  if (a === 6) return { short: s(5, "1 more row"), other: s(3, "double it") };
  if (a === 7) return { short: s(5, "2 more rows"), other: s(10, "take away 3 rows") };
  if (a === 8) return { short: s(4, "double it"), other: s(10, "take away 2 rows") };
  if (a === 9) return { short: s(10, "take away 1 row"), other: s(5, "4 more rows") };
  return null;
}

/**
 * The strategy steps for a × b (decision 10B: every time, in Checks, Practice
 * and Tests). Round 1 (C1-03, C1-20): a step never just copies a number from
 * the prompt, so the 5s and 10s are one step, and "1 more row", "take away 1
 * row" and "1 more in each row" go straight into the sum.
 */
export function factParts(p: FactPlan): FactPart[] {
  const { a, b, total } = p;
  const last = (prompt: string, hint: string, show: string): FactPart => ({ prompt, answer: total, hint, show, key: "total", tone: "c" });
  if (p.kind === "zero") return [last(`0 rows of ${b}. 0 × ${b} = ☐`, "There are no rows. How many dots can there be?", `0 × ${b} = 0.`)];
  if (p.kind === "one") return [last(a === 1 ? `1 row of ${b}. 1 × ${b} = ☐` : `${a} rows of 1. ${a} × 1 = ☐`, a === 1 ? "1 row. How many dots are in it?" : `Each row has 1. Count the rows.`, `${a} × ${b} = ${total}.`)];
  if (p.kind === "fives") return [last(`5 rows of ${b}. Each column has 5. Skip count the columns by 5s. 5 × ${b} = ☐`, `Skip count by 5s, ${b} times.`, `${skipList(5, b)}.`)];
  if (p.kind === "tens") return [last(`10 rows of ${b}. Each column is a ten. ${b} tens. 10 × ${b} = ☐`, "Count the columns by 10s.", `${b} tens = ${total}.`)];
  if (p.kind === "nine")
    return [
      { prompt: `Add 1 more row. 10 rows of ${b}. 10 × ${b} = ☐`, answer: 10 * b, hint: `10 rows of ${b} is ${b} tens.`, show: `10 × ${b} = ${10 * b}.`, key: "known", tone: "c" },
      last(`9 rows is 10 rows take away 1 row of ${b}. 9 × ${b} = ${10 * b} − ${b} = ☐`, `Start at ${10 * b}. Take away ${b}.`, `${10 * b} − ${b} = ${total}.`),
    ];
  if (p.kind === "neighbor") {
    const way = squareWay(a);
    return [
      { prompt: `Start from the square. ${a} × ${a} = ☐`, answer: a * a, hint: way.hint, show: way.show, key: "known", tone: "c" },
      last(`${a} × ${b} has 1 more in each row: ${a} more. ${a} × ${b} = ${a * a} + ${a} = ☐`, `Add ${a} to ${a * a}.`, `${a * a} + ${a} = ${total}.`),
    ];
  }
  const base = p.base!;
  const extra = p.extra!;
  if (p.kind === "double" && base.rows === 1) return [last(`2 rows of ${b}. Double ${b}: ${b} + ${b} = ☐`, `Two rows of ${b}. Add ${b} + ${b}.`, `${b} + ${b} = ${total}.`)];
  if (p.kind === "double")
    return [
      { prompt: `${base.rows} rows of ${b}. ${base.rows} × ${b} = ☐`, answer: base.value, hint: base.rows === 2 ? `Double ${b}.` : `Double the 2s: 2 × ${b} = ${2 * b}, then double.`, show: `${base.rows} × ${b} = ${base.value}.`, key: "known", tone: "c" },
      last(`Double it. ${a} × ${b} = ${base.value} + ${base.value} = ☐`, `${a} rows is ${base.rows} rows twice. Add ${base.value} + ${base.value}.`, `${base.value} + ${base.value} = ${total}.`),
    ];
  // plus: 3 = 2 + 1, 6 = 5 + 1, 7 = 5 + 2
  const start: FactPart = { prompt: `Start with ${base.rows} rows. ${base.rows} × ${b} = ☐`, answer: base.value, hint: base.rows === 5 ? `Skip count by 5s, ${b} times.` : `Double ${b}.`, show: `${base.rows} × ${b} = ${base.value}.`, key: "known", tone: "c" };
  if (extra.rows === 1) return [start, last(`1 more row of ${b}. ${a} × ${b} = ${base.value} + ${b} = ☐`, `Add 1 row of ${b}.`, `${base.value} + ${b} = ${total}.`)];
  return [
    start,
    { prompt: `2 more rows of ${b}. 2 × ${b} = ☐`, answer: extra.value, hint: `Double ${b}.`, show: `2 × ${b} = ${extra.value}.`, key: "extra", tone: "c" },
    last(`${a} × ${b} = ${base.value} + ${extra.value} = ☐`, `Add the two parts.`, `${base.value} + ${extra.value} = ${total}.`),
  ];
}
