import { pick } from "../../shared/lib/math";
import type { LineSpec } from "./mcKit";

/*
 * MG8 Multiplicative Comparison & Word Problems, Unit 3: the multistep
 * stories and their written lines (Practice and Tests share them; 2026-12-12).
 * Stories never print the computation (grade 3+ rule); the hint after a miss
 * may. Lines (Mr. Lee 7B / 9A): × or ÷ first gets an Equation line, then Step
 * lines (their signs wait for the Equation line), then the Answer. + or −
 * first gets one line per step, no ( ), the letter on the last step.
 */

export interface MultiStory {
  text: string;
  lines: LineSpec[];
  wrap: string;
  label: string;
  letter: string;
  noun: string;
  kindA: string;
  kindB: string;
}

/** Sign reasons as sentences (round 1, E1-18): the story's own clause, then what to do ("Some eggs break. Take away."). */
const sw = (clause: string, c: number) => (e: string, g: string) =>
  e === "×" ? "Equal groups: multiply." : e === "÷" ? "Shared equally: divide." : e === "+" ? (g === "×" ? `Add the ${c} more. Do not multiply.` : `${clause} Add.`) : e === "−" ? `${clause} Take away.` : null;

/** × or ÷ first, then + or − (one Equation line, Step 1, Step 2, Answer). */
export function multFirstStory(o: { kind: "groups" | "share"; k: number; e?: number; c: number; T?: number; minus: boolean; who: string }): MultiStory {
  const { k, c, minus, who } = o;
  const op = minus ? "−" : "+";
  if (o.kind === "share") {
    const T = o.T!;
    const one = T / k;
    const ans = minus ? one - c : one + c;
    // Round 1, E1-17: no passives.
    const text = minus
      ? `${who} puts ${T} cookies on ${k} plates. Each plate gets the same number. Then ${who} eats ${c} cookies from one plate. How many cookies are on that plate now? Call it n.`
      : `${who} shares ${T} beads equally into ${k} bags. Then ${who} puts ${c} more beads in one bag. How many beads are in that bag now? Call it n.`;
    const clause = minus ? `${who} eats some.` : `${who} puts more in.`;
    const lines: LineSpec[] = [
      { label: "Equation.", toks: [T, "÷", k, op, c, "=", "n"], signs: "tap", hint: `Share ${T} equally first: ${T} ÷ ${k}. Then ${minus ? "take away" : "add"} ${c}.`, show: `${T} ÷ ${k} ${op} ${c} = n.`, signWhy: sw(clause, c), extra: (v) => (v[0] === c ? `Use the story's order. Share ${T} first.` : null) },
      { label: "Step 1.", toks: [T, "÷", k, "=", one], signs: "wait", hint: `What times ${k} is ${T}?`, show: `${T} ÷ ${k} = ${one}.` },
      { label: "Step 2.", toks: [one, op, c, "=", ans], signs: "wait", hint: `${minus ? "Take away" : "Add"} ${c}.`, show: `${one} ${op} ${c} = ${ans}.` },
      { label: "Answer.", toks: ["n", "=", ans], signs: "tap", hint: "n is the answer to Step 2.", show: `n = ${ans}.`, tone: "c" },
    ];
    return { text, lines, wrap: `${T} ÷ ${k} = ${one}. ${one} ${op} ${c} = ${ans}. n = ${ans}.`, label: `${T} shared into ${k}`, letter: "n", noun: minus ? "cookies" : "beads", kindA: "", kindB: "" };
  }
  const e = o.e!;
  const T = k * e;
  const ans = minus ? T - c : T + c;
  const t = minus
    ? pick([
        { text: `${who} has ${k} packs of ${e} stickers. ${who} gives away ${c} stickers. How many stickers are left? Call it s.`, letter: "s", noun: "stickers", holder: "packs", clause: `${who} gives some away.` },
        { text: `A farm fills ${k} boxes with ${e} eggs in each box. Then ${c} eggs break. How many eggs are left? Call it n.`, letter: "n", noun: "eggs", holder: "boxes", clause: "Some eggs break." },
      ])
    : pick([
        { text: `${who} has ${k} bags of ${e} marbles. ${who} finds ${c} more marbles. How many marbles does ${who} have now? Call it n.`, letter: "n", noun: "marbles", holder: "bags", clause: `${who} finds more.` },
        { text: `A shelf has ${k} rows of ${e} books. Then ${who} puts ${c} more books on the shelf. How many books are on the shelf now? Call it n.`, letter: "n", noun: "books", holder: "rows", clause: `${who} puts more on the shelf.` },
      ]);
  const L = t.letter;
  const lines: LineSpec[] = [
    {
      label: "Equation.",
      toks: [k, "×", e, op, c, "=", L],
      signs: "tap",
      hint: `${k} ${t.holder} of ${e}: ${k} × ${e}. Then ${minus ? "take away" : "add"} ${c}.`,
      show: `${k} × ${e} ${op} ${c} = ${L}.`,
      signWhy: sw(t.clause, c),
      turned: `Same total. Write the number of ${t.holder} first.`,
      extra: (v) => (v[0] === c ? `Use the story's order. Write the × part first: ${k} × ${e}.` : null),
    },
    { label: "Step 1.", toks: [k, "×", e, "=", T], signs: "wait", hint: `Multiply first: ${k} × ${e}.`, show: `${k} × ${e} = ${T}.`, turned: `Same total. Write the number of ${t.holder} first.` },
    { label: "Step 2.", toks: [T, op, c, "=", ans], signs: "wait", hint: `${minus ? "Take away" : "Add"} ${c}.`, show: `${T} ${op} ${c} = ${ans}.` },
    { label: "Answer.", toks: [L, "=", ans], signs: "tap", hint: `${L} is the answer to Step 2.`, show: `${L} = ${ans}.`, tone: "c" },
  ];
  return { text: t.text, lines, wrap: `${k} × ${e} = ${T}. ${T} ${op} ${c} = ${ans}. ${L} = ${ans}.`, label: `${k} ${t.holder} of ${e}`, letter: L, noun: t.noun, kindA: "", kindB: "" };
}

export const KINDS: [string, string][] = [
  ["pencils", "pens"],
  ["red beads", "blue beads"],
  ["apples", "pears"],
  ["big cars", "small cars"],
  ["crayons", "markers"],
];

/** + or − first (7B): one line per step, the letter on the last step. */
export function addFirstStory(o: { kind: "boxes"; k: number; a: number; b: number; who: string } | { kind: "takeShare"; T: number; c: number; k: number; who: string }): MultiStory {
  if (o.kind === "boxes") {
    const { k, a, b, who } = o;
    const [kA, kB] = pick(KINDS);
    const t = a + b;
    const text = `${who} has ${k} boxes. Each box has ${a} ${kA} and ${b} ${kB}. How many things are in the boxes? Call it n.`;
    const lines: LineSpec[] = [
      { label: "Step 1.", toks: [a, "+", b, "=", t], signs: "tap", hint: `One box first: ${a} ${kA} and ${b} ${kB}.`, show: `${a} + ${b} = ${t}.`, signWhy: (e) => (e === "+" ? "One box: add the two kinds." : null) },
      { label: "Step 2.", toks: [k, "×", t, "=", "n"], signs: "tap", hint: `${k} boxes of ${t}. Write the number of boxes first.`, show: `${k} × ${t} = n.`, signWhy: (e) => (e === "×" ? `${k} equal boxes: multiply.` : null), turned: "Same total. Write the number of boxes first." },
      { label: "Answer.", toks: ["n", "=", k * t], signs: "tap", hint: `${k} × ${t} = ?`, show: `n = ${k * t}.`, tone: "c" },
    ];
    return { text, lines, wrap: `${a} + ${b} = ${t}. ${k} × ${t} = ${k * t}. n = ${k * t}.`, label: `${k} boxes`, letter: "n", noun: "things", kindA: kA, kindB: kB };
  }
  const { T, c, k, who } = o;
  const R = T - c;
  const one = R / k;
  // Round 1, L3 (E1-02): "into 8 bags", never "with 8 friends" (which can mean 9 people).
  const text = `${who} has ${T} stickers. ${who} keeps ${c}. ${who} shares the rest equally into ${k} bags. How many stickers are in each bag? Call it s.`;
  const lines: LineSpec[] = [
    { label: "Step 1.", toks: [T, "−", c, "=", R], signs: "tap", hint: `${who} keeps ${c} first. Take them away from ${T}.`, show: `${T} − ${c} = ${R}.`, signWhy: (e) => (e === "−" ? `${who} keeps ${c} out. Take away.` : null) },
    { label: "Step 2.", toks: [R, "÷", k, "=", "s"], signs: "tap", hint: `Share the rest equally into ${k} bags.`, show: `${R} ÷ ${k} = s.`, signWhy: (e) => (e === "÷" ? "Shared equally: divide." : null) },
    { label: "Answer.", toks: ["s", "=", one], signs: "tap", hint: `What times ${k} is ${R}?`, show: `s = ${one}.`, tone: "c" },
  ];
  return { text, lines, wrap: `${T} − ${c} = ${R}. ${R} ÷ ${k} = ${one}. s = ${one}.`, label: `${T}, keep ${c}, share the rest`, letter: "s", noun: "stickers", kindA: "", kindB: "" };
}

/** Three steps: two products, then their sum (the letter on Step 3). */
export function threeStory(o: { k1: number; e1: number; k2: number; e2: number; who: string }): MultiStory {
  const { k1, e1, k2, e2, who } = o;
  const [kA, kB] = pick([
    ["pencils", "erasers"],
    ["red cups", "blue cups"],
    ["apples", "oranges"],
  ]);
  const P1 = k1 * e1;
  const P2 = k2 * e2;
  const text = `${who} buys ${k1} packs of ${e1} ${kA} and ${k2} packs of ${e2} ${kB}. How many things does ${who} buy? Call it n.`;
  const lines: LineSpec[] = [
    { label: "Step 1.", toks: [k1, "×", e1, "=", P1], signs: "tap", hint: `The ${kA}: ${k1} packs of ${e1}.`, show: `${k1} × ${e1} = ${P1}.`, signWhy: (e) => (e === "×" ? "Equal packs: multiply." : null), turned: "Same total. Write the number of packs first." },
    { label: "Step 2.", toks: [k2, "×", e2, "=", P2], signs: "tap", hint: `The ${kB}: ${k2} packs of ${e2}.`, show: `${k2} × ${e2} = ${P2}.`, signWhy: (e) => (e === "×" ? "Equal packs: multiply." : null), turned: "Same total. Write the number of packs first." },
    { label: "Step 3.", toks: [P1, "+", P2, "=", "n"], signs: "tap", hint: `Add the ${kA} and the ${kB}.`, show: `${P1} + ${P2} = n.`, signWhy: (e) => (e === "+" ? "Put the two kinds together: add." : null) },
    { label: "Answer.", toks: ["n", "=", P1 + P2], signs: "tap", hint: `${P1} + ${P2} = ?`, show: `n = ${P1 + P2}.`, tone: "c" },
  ];
  return { text, lines, wrap: `${P1} + ${P2} = ${P1 + P2}. n = ${P1 + P2}.`, label: `${k1} packs and ${k2} packs`, letter: "n", noun: "things", kindA: kA, kindB: kB };
}

/** The Compare ways story (no letter: both ways find the number). */
export function boxStory(o: { k: number; a: number; b: number; who: string }) {
  const [kindA, kindB] = pick(KINDS);
  return { text: `${o.who} has ${o.k} boxes. Each box has ${o.a} ${kindA} and ${o.b} ${kindB}. How many things are in the boxes?`, kindA, kindB };
}

/**
 * "Is it about right?" stories (k × e ± c). `partAsk` (round 2, C2-03): the
 * "Now check" question for the × part, in story words (never "k × e = ☐").
 */
/** Round 3, E3-54: `amt` writes the claim as it is asked ("$107" on the money story, as in the Check). */
export function aboutStory(d: { k: number; e: number; c: number; op: "+" | "−" }, who: string) {
  const { k, e, c } = d;
  if (d.op === "+") {
    return pick([
      // Round 1, L4 (E1-04): no "fee"; one fact per sentence.
      { text: `${k} kids go on a trip. The trip costs $${e} for each kid. They also pay $${c} for the bus.`, noun: "dollars", ask: "What is the total cost?", partAsk: `How many dollars do the ${k} kids pay, without the bus?`, claimWords: (x: number) => `the total is $${x}.`, amt: (x: number) => `$${x}` },
      { text: `${who} has ${k} boxes of ${e} crayons. ${who} finds ${c} more crayons.`, noun: "crayons", ask: `How many crayons does ${who} have?`, partAsk: `How many crayons are in the ${k} boxes?`, claimWords: (x: number) => `${who} has ${x} crayons.`, amt: (x: number) => String(x) },
    ]);
  }
  return pick([
    { text: `${who} has ${k} boxes of ${e} crayons. ${who} gives away ${c} crayons.`, noun: "crayons", ask: "How many crayons are left?", partAsk: `How many crayons are in the ${k} boxes?`, claimWords: (x: number) => `${who} has ${x} crayons left.`, amt: (x: number) => String(x) },
    { text: `A store has ${k} bags of ${e} apples. It sells ${c} apples.`, noun: "apples", ask: "How many apples are left?", partAsk: `How many apples are in the ${k} bags?`, claimWords: (x: number) => `${x} apples are left.`, amt: (x: number) => String(x) },
  ]);
}
