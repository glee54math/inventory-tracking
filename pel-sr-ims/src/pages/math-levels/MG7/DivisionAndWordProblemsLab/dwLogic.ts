import { pick, randInt, shuffle } from "../../shared/lib/math";

/*
 * MG7 Division & Word Problems (rebuilt 2026-12-06 from the approved mockup,
 * _planning/reviews/MG7_DivisionAndWordProblemsLab/mockup/, with Mr. Lee's answers
 * in answers.json). Plain math only: the unit files, the Test files and the Module
 * Test all import this file (a Test never imports its unit file).
 *
 * Sizes (decision 13A): pictures stay skip-countable (groups of 2–6 or 10, totals
 * up to 40, rows of 5); facts without a picture go to 10 × 10. No remainders (4A):
 * every total is built as groups × in each.
 */

/** "4, 8, 12" */
export const skipList = (n: number, k: number, start = 0) => Array.from({ length: k }, (_, i) => start + n * (i + 1)).join(", ");

/** "1 bag" / "3 bags" */
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "fours" for 4 (the voice says "4s" as "four s"). */
const COUNT: Record<number, string> = { 1: "ones", 2: "twos", 3: "threes", 4: "fours", 5: "fives", 6: "sixes", 7: "sevens", 8: "eights", 9: "nines", 10: "tens" };
export const nsWord = (n: number) => COUNT[n] ?? `${n}s`;

// ---------------------------------------------------------------------------
// Story words
// ---------------------------------------------------------------------------

/** Things shared into containers. `prep`: "in each bag" / "on each plate". */
export interface Thing {
  one: string;
  many: string;
  box: string;
  boxes: string;
  prep: "in" | "on";
}

export const DOTS: Thing = { one: "dot", many: "dots", box: "group", boxes: "groups", prep: "in" };

export const THINGS: Thing[] = [
  { one: "sticker", many: "stickers", box: "bag", boxes: "bags", prep: "in" },
  { one: "cookie", many: "cookies", box: "plate", boxes: "plates", prep: "on" },
  { one: "apple", many: "apples", box: "basket", boxes: "baskets", prep: "in" },
  { one: "marble", many: "marbles", box: "cup", boxes: "cups", prep: "in" },
  { one: "pencil", many: "pencils", box: "box", boxes: "boxes", prep: "in" },
  { one: "shell", many: "shells", box: "jar", boxes: "jars", prep: "in" },
  { one: "crayon", many: "crayons", box: "tub", boxes: "tubs", prep: "in" },
];

/** Things set out in rows. */
export const ROW_THINGS = ["chairs", "plants", "desks", "stamps", "tiles", "trees"];

/**
 * Names for stories (never the student's). With the pronoun each name takes.
 * Round 6 (E6-66): Ella is the lab's one checker ("Ella says 14 ÷ 2 = 7. Is she
 * right?"), so she is never a story person.
 */
export const NAMES: { name: string; he: "He" | "She" }[] = [
  { name: "Ana", he: "She" },
  { name: "Ben", he: "He" },
  { name: "Kim", he: "She" },
  { name: "Leo", he: "He" },
  { name: "Mia", he: "She" },
  { name: "Sam", he: "He" },
  { name: "Kai", he: "He" },
  { name: "Max", he: "He" },
  { name: "Zoe", he: "She" },
];

/** The one name for every "says … Is she right?" claim in the lab (round 6, E6-66). */
export const CHECKER: { name: string; he: "He" | "She" } = { name: "Ella", he: "She" };

// ---------------------------------------------------------------------------
// Unit 1: share equally / make groups (3.OA.2). Pictures: totals up to 40.
// ---------------------------------------------------------------------------

/** Sizes a picture can skip count (13A): 2–6 or 10. */
const SKIP_SIZES = [2, 3, 4, 5, 6];

/**
 * A division with a picture: [total, groups, in each]. Groups and in each are
 * both 2–6 (each is skip counted: rounds by the groups, bags by the size), not
 * equal to each other, total at most 40.
 */
export function drawShare(o: { not?: number[]; maxTotal?: number } = {}): [number, number, number] {
  for (;;) {
    const G = pick(SKIP_SIZES);
    const S = pick([...SKIP_SIZES, 10]);
    const N = G * S;
    if (G === S || N > (o.maxTotal ?? 40) || N < 8) continue;
    if (o.not?.includes(N)) continue;
    return [N, G, S];
  }
}

/** An array: [total, rows, in each row]. Rows 2–8, in each row 2–6 or 10, total at most 40. */
export function drawRows(o: { not?: number[] } = {}): [number, number, number] {
  for (;;) {
    const C = pick([2, 3, 4, 5, 6, 10, 3, 4, 5]);
    const R = randInt(2, 8);
    const N = R * C;
    if (R === C || N > 40 || N < 8) continue;
    if (o.not?.includes(N)) continue;
    return [N, R, C];
  }
}

// ---------------------------------------------------------------------------
// Units 2–4: facts. A fact N ÷ C = R is drawn as R rows of C ("? × C = N").
// ---------------------------------------------------------------------------

/** A division fact for Unit 2 (thinking of the × fact with a rows picture): C 2–9, R 2–9, N at most 50. */
export function drawFactSmall(o: { not?: number[] } = {}): [number, number, number] {
  for (;;) {
    const C = randInt(2, 9);
    const R = randInt(2, 9);
    const N = R * C;
    if (R === C || N > 50 || N < 10) continue;
    if (o.not?.includes(N)) continue;
    return [N, C, R];
  }
}

/**
 * How a division fact is thought through (Mr. Lee: strategy first, think of the
 * × fact). N ÷ C = R:
 *   - zero: 0 ÷ C = 0 (nothing to share). Never ÷ 0 (6A).
 *   - one: N ÷ 1 = N (all of it in 1 group).
 *   - two: N ÷ 2: double what makes N?
 *   - skip: R up to 5, or C is 5 or 10: skip count by Cs to N.
 *   - fromFive: R 6–8: start with 5 × C (a fact you know), count on by Cs.
 *   - fromTen: R 9: start with 10 × C, take away 1 group of C. (Mr. Lee
 *     2026-12-10, rule page Q3 Skip: 9 groups only; the round 4 C4-05 "8 groups:
 *     take away 2" is undone.)
 *   - tenRows: R 10: N is C tens, so 10 rows of C.
 */
export type DivKind = "zero" | "one" | "two" | "skip" | "fromFive" | "fromTen" | "tenRows";

export interface DivPlan {
  N: number;
  C: number;
  R: number;
  kind: DivKind;
}

export function divPlan(N: number, C: number): DivPlan {
  const R = N / C;
  if (N === 0) return { N, C, R: 0, kind: "zero" };
  if (C === 1) return { N, C, R, kind: "one" };
  if (C === 2) return { N, C, R, kind: "two" };
  if (C === 5 || C === 10 || R <= 5) return { N, C, R, kind: "skip" };
  if (R === 10) return { N, C, R, kind: "tenRows" };
  if (R === 9) return { N, C, R, kind: "fromTen" };
  return { N, C, R, kind: "fromFive" };
}

/** A "groups of" sentence: text, printed numbers, and blanks (`{ blank: answer }`). Same shape as dwKit's FrameSeg. */
export type GroupSeg = string | number | { blank: number };

/** One strategy step of a fact (Check, Practice and Test use the same words). `key`: the picture step it shows. */
export interface DivPart {
  prompt: string;
  answer: number;
  hint: string;
  show: string;
  key: "known" | "on" | "total";
  tone: "a" | "b" | "c";
  /** A "groups of" sentence to fill in (its blanks are the answers; `answer` is the quotient R, always one blank). */
  frame?: GroupSeg[];
}

/**
 * Mr. Lee 2026-12-09: start from a fact you know and say it in groups, so the
 * student composes and decomposes (later: 23 × 7 = 20 × 7 + 3 × 7).
 *   5 groups and more: N = 5 groups of C + (R − 5) groups of C = R groups of C
 *   think in tens:     N = 10 groups of C − 1 group of C = 9 groups of C (9 groups only, Q3)
 * Round 4 (C4-04, decided in review B): the number the strategy finds (the
 * count on R − 5, or the take-away k) and R are always blanks, plus one more
 * blank at a random place among 5 / 10, C, C (`fixed`: these slots instead,
 * for the hard Test question).
 * Mr. Lee 2026-12-10 (rule page Q1 Skip, undoes round 5 C5-01): grammar wins
 * next to a blank too. The word after a number, printed or blank, agrees with
 * it: "☐ group of 7" when the answer is 1, "☐ groups of 7" otherwise.
 * Round 5 (E5-58, decided in review A): on a Test (`test`), the start number
 * (5 or 10) is never a blank, so the sentence has one true filling; the third
 * blank is one of the C slots.
 */
export function groupsFrame(N: number, C: number, kind: "fromFive" | "fromTen", o: { fixed?: number[]; test?: boolean } = {}): GroupSeg[] {
  const R = N / C;
  // The numbers in the sentence after "N =", in order; the last is R.
  const vals = kind === "fromFive" ? [5, C, R - 5, C, R] : [10, C, 10 - R, C, R];
  const open = new Set<number>([2, vals.length - 1, ...(o.fixed ?? shuffle(o.test ? [1, 3] : [0, 1, 3]).slice(0, 1))]);
  const v = (i: number): GroupSeg => (open.has(i) ? { blank: vals[i] } : vals[i]);
  // "group" / "groups" after slot i agrees with its number (Q1).
  const g = (i: number) => (vals[i] === 1 ? " group of " : " groups of ");
  const sign = kind === "fromFive" ? " + " : " − ";
  return [`${N} = `, v(0), g(0), v(1), sign, v(2), g(2), v(3), ` = `, v(4), `${g(4)}${C}`];
}

/**
 * The strategy steps for N ÷ C (the last one always asks for the quotient R).
 * Round 1 (C1-16, E1-06, E1-19, C1-17): no prompt or hint states its own
 * answer; plain strategy words. Mr. Lee 2026-12-09: a "fact you know" step
 * never prints N ÷ C next to its own × question (the student typed the
 * quotient into "49 ÷ 7. … 5 × 7 = ☐"); the quotient is found in a groups
 * sentence (groupsFrame), not by "how many more" then "5 + 3".
 */
export function divParts(p: DivPlan, o: { fixed?: number[]; test?: boolean } = {}): DivPart[] {
  const { N, C, R } = p;
  const last = (prompt: string, hint: string, show: string, tone: "a" | "b" = "a"): DivPart => ({ prompt, answer: R, hint, show, key: "total", tone });
  if (p.kind === "zero") return [last(`0 ÷ ${C}. Share 0 into ${C} groups. How many go in each group?`, "Are there any dots to share?", `Nothing to share. 0 ÷ ${C} = 0.`, "b")];
  if (p.kind === "one") return [last(`${N} ÷ 1. Share ${N} into 1 group. How many are in the group?`, "Put every dot in the 1 group. Count them.", `All ${N} go in the 1 group. ${N} ÷ 1 = ${N}.`, "b")];
  if (p.kind === "two") return [last(`${N} ÷ 2. What number plus the same number makes ${N}? ☐ + ☐ = ${N}`, `Try a number and double it. ${R - 1} + ${R - 1} is ${2 * R - 2}.`, `${R} + ${R} = ${N}. So ${N} ÷ 2 = ${R}.`, "b")];
  if (p.kind === "skip") {
    if (C === 10) return [last(`${N} ÷ 10. How many tens make ${N}?`, "Count by 10s to get there.", `${N} is ${R} tens. ${N} ÷ 10 = ${R}.`)];
    return [last(`${N} ÷ ${C}. Skip count by ${C}s to ${N}. How many ${C}s?`, `Say ${skipList(C, Math.min(2, R))} … Stop at ${N}.`, `${skipList(C, R)}. That is ${R} ${nsWord(C)}.`)];
  }
  // Round 4 (C4-06 + E4-41): "groups" in the words around the groups sentence.
  if (p.kind === "tenRows") return [last(`${N} ÷ ${C}. Think: ☐ × ${C} = ${N}. How many groups of ${C}?`, `${N} is ${C} tens. How many groups of ${C} make ${C} tens?`, `10 × ${C} = ${N}. So ${N} ÷ ${C} = 10.`)];
  if (p.kind === "fromTen") {
    const frame = groupsFrame(N, C, "fromTen", { fixed: o.fixed, test: o.test });
    const k = 10 - R;
    return [
      { prompt: `Start with a fact you know. 10 × ${C} = ☐`, answer: 10 * C, hint: `10 groups of ${C} is ${C} tens.`, show: `10 × ${C} = ${10 * C}.`, key: "known", tone: "c" },
      {
        // C4-04: the take-away (always 1 group, Q3) is not printed; it is a blank.
        prompt: `Now use it. Take away groups of ${C} from ${10 * C} to get ${N}. Fill in the blanks.`,
        answer: R,
        hint: `${10 * C} is 10 groups of ${C}. Count back by ${C}s from ${10 * C} to ${N}: each jump takes away 1 group.`,
        show: `${N} = 10 groups of ${C} − ${plural(k, "group")} of ${C} = ${R} groups of ${C}. So ${N} ÷ ${C} = ${R}.`,
        key: "total",
        tone: "a",
        frame,
      },
    ];
  }
  // fromFive: R 6–8
  const frame = groupsFrame(N, C, "fromFive", { fixed: o.fixed, test: o.test });
  return [
    { prompt: `Start with a fact you know. 5 × ${C} = ☐`, answer: 5 * C, hint: `5 groups of ${C}. Skip count by ${C}s, 5 times.`, show: `5 × ${C} = ${5 * C}.`, key: "known", tone: "c" },
    {
      prompt: `Now use it. Count on by ${C}s from ${5 * C} to ${N}. Fill in the blanks.`,
      answer: R,
      hint: `${5 * C} is 5 groups of ${C}. Count on by ${C}s to ${N}: each jump is 1 more group of ${C}.`,
      // E4-45 b: "Count on by 8s: 48. That is 1 more group."
      show: `Count on by ${C}s: ${skipList(C, R - 5, 5 * C)}. That is ${plural(R - 5, "more group", "more groups")}. ${N} = 5 groups of ${C} + ${R - 5} ${R - 5 === 1 ? "group" : "groups"} of ${C} = ${R} groups of ${C}. So ${N} ÷ ${C} = ${R}.`,
      key: "total",
      tone: "a",
      frame,
    },
  ];
}

/** Unit 3 Practice groups (buckets). */
export type FactBucket = "easy" | "skip" | "fromFive" | "fromTen" | "squares" | "closeFacts";

/** A fact for a bucket: [total N, divisor C]. Quotients to 10 (13A). */
export function drawDivFact(bucket: Exclude<FactBucket, "closeFacts">): [number, number] {
  const hard = [3, 4, 6, 7, 8, 9];
  if (bucket === "easy") {
    const r = Math.random();
    if (r < 0.12) return [0, randInt(2, 9)];
    if (r < 0.25) return [randInt(2, 9), 1];
    const C = pick([2, 5, 10]);
    return [C * randInt(2, 10), C];
  }
  if (bucket === "skip") {
    const C = pick(hard);
    let R = randInt(2, 5);
    while (R === C) R = randInt(2, 5);
    return [C * R, C];
  }
  if (bucket === "fromFive") {
    const C = pick(hard);
    let R = randInt(6, 8);
    while (R === C) R = randInt(6, 8);
    return [C * R, C];
  }
  if (bucket === "fromTen") {
    // Mr. Lee 2026-12-10 (Q3 Skip): 9 groups (take away 1) two times in three, else 10 groups.
    const C = pick([3, 4, 6, 7, 8]);
    return [C * pick([9, 9, 10]), C];
  }
  const n = pick([3, 4, 6, 7, 8, 9]);
  return [n * n, n];
}

/**
 * A close fact (the Check trap "one more row is one more"): N ÷ C = R, then a claim
 * about M = N + C. Right about half the time ((N + C) ÷ C = R + 1); otherwise the
 * claim keeps R (the mix-up).
 */
export function drawClose(): { N: number; C: number; R: number; M: number; claim: number; right: boolean } {
  let C: number, R: number;
  // Round 2 (C2-36): never R = C (the answer in its own prompt) or R + 2 = C (the follow-up's answer is the divisor).
  do {
    C = pick([3, 4, 6, 7, 8, 9]);
    R = randInt(4, 8);
  } while (R === C || R + 2 === C);
  const N = C * R;
  const right = Math.random() < 0.5;
  return { N, C, R, M: N + C, claim: right ? R + 1 : R, right };
}

// ---------------------------------------------------------------------------
// Unit 5: two-step stories (3.OA.8). One equation for the whole story (8B).
// ---------------------------------------------------------------------------

export type TwoOp = "−" | "+" | "÷";

/** A "groups first" story: G packs of S, then take away / add c. Totals at most 80; the result is never below 1. */
export function drawMultFirst(op: "−" | "+"): { G: number; S: number; T: number; c: number; L: number } {
  for (;;) {
    const G = randInt(3, 8);
    const S = randInt(3, 10);
    const T = G * S;
    if (T > 80 || G === S) continue;
    const c = op === "−" ? randInt(Math.max(5, Math.floor(T / 4)), T - 6) : randInt(5, 30);
    const L = op === "−" ? T - c : T + c;
    if (c % 10 === 0 || L < 1) continue;
    // Mr. Lee 2026-12-09: the blue, orange and red/green numbers are all different (color coding),
    // and the answer is none of them.
    if (c === G || c === S || [G, S, c].includes(L)) continue;
    // Round 4 (C4-15 + E4-50): the added number is never G × S (step 1's answer).
    if (c === T) continue;
    return { G, S, T, c, L };
  }
}

/** A "share first" story: N shared into G groups (S each), then one group takes away / gets c, or is shared again by F. */
export function drawDivFirst(op: TwoOp): { N: number; G: number; S: number; c: number; L: number } {
  // Round 4 (C4-12): each friend's share L (2–5) is drawn once, first, and only the friends F and
  // the baskets G are redrawn, so each answer comes up about 1 time in 4; S = L × F (at most 12), N at most 60.
  const L0 = randInt(2, 5);
  for (;;) {
    const G = randInt(2, 6);
    if (op === "÷") {
      const L = L0;
      const F = randInt(2, 5);
      const S = L * F;
      const N = G * S;
      // Round 1 brute force: the answer is not another number in its own equation (N ÷ G ÷ F).
      // Mr. Lee 2026-12-09: the friends are not the baskets' number either (color coding).
      if (S > 12 || N > 60 || G === S || L === F || L === G || F === G) continue;
      return { N, G, S, c: F, L };
    }
    const S = randInt(4, 10);
    const N = G * S;
    if (N > 60 || G === S) continue;
    // Round 4 (C4-12): "takes c out" leaves at least 2 in two of three draws.
    const c = op === "−" ? randInt(2, Math.random() < 2 / 3 ? S - 2 : S - 1) : randInt(2, 9);
    const L = op === "−" ? S - c : S + c;
    // Mr. Lee 2026-12-09: every number in the story is different (color coding). Round 4
    // (C4-15): an added number is never S (step 1's answer). Round 6 (C6-04): the answer is
    // never the printed total N either (12 shared into 3, then 8 more: 4 + 8 = 12).
    if (L === c || L === G || L === N || c === G || c === S) continue;
    return { N, G, S, c, L };
  }
}

/**
 * The letter for a story's unknown (round 1, E1-03; lead's call): never a
 * letter that is a word or sounds like one (a, c, i, o, u, b, t, y …). Only
 * n, k, p, w, s, h (each read as its letter name by speakableText).
 */
const LETTER: Record<string, string> = { stickers: "s", shells: "s", pencils: "p", cookies: "k", crayons: "k", apples: "n", marbles: "n" };
export const letterFor = (th: Thing) => LETTER[th.many] ?? "n";

/** What happens next in a story (round 1, C1-22: no one verb means "another step"). */
export const TAKE_VERBS = ["gives away", "loses"] as const;
export const ADD_VERBS = ["gets", "buys", "finds"] as const;

// ---------------------------------------------------------------------------
// Tests: Yes / No balance
// ---------------------------------------------------------------------------

/**
 * Round 5 (C5-05): the Test sitting being drawn. dwKit's `distinctQ` calls
 * `newSitting()` once per sitting, so a question redrawn for the no-repeat
 * rule keeps its Yes / No answer (a redraw used to draw it again, and Yes
 * draws clash more, so a Module slot fell to 38% Yes).
 */
let sittingNo = 0;
export const newSitting = () => {
  sittingNo++;
};

/**
 * Yes / No Test slots (each answer right 40–60%): which of a Test's `count` Yes / No
 * questions are "yes" is drawn once for each sitting, half each. Outside a
 * `distinctQ` sitting, slot 0 must be asked first.
 */
export function yesNoSlots(count: number): (i: number) => boolean {
  let order: boolean[] = [];
  let drawnFor = -1;
  return (i: number) => {
    const fresh = sittingNo > 0 ? drawnFor !== sittingNo : i === 0;
    if (fresh || order.length !== count) {
      order = shuffle(Array.from({ length: count }, (_, k) => k < Math.floor(count / 2) || (count % 2 === 1 && k === count - 1 && Math.random() < 0.5)));
      drawnFor = sittingNo;
    }
    return order[i];
  };
}
