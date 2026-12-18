import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { claimRight, distinctQ, num, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { benStopPrompt, divStep, linesStep, notFactorsText, sortLines, sortText, triedText } from "../fmKit";
import { drawPrimeStop, primeStopVersions, stopReasons } from "../listBoard";
import { CHECKER, COMPOSITES, LOOKS_PRIME, MENTAL, PRIMES, SCRATCH, coin, padQ, drawBenPrime, pick, primeKind, primeStopAt, randInt, shuffled, smallFactor } from "../lib/fmLogic";

// ---------- end-of-unit test: Prime or Composite ----------
// 10 questions over every Practice kind that has a no-picture form: prime or
// composite (Yes / No, then a factor or the pair count), Ben's claims, 1 and
// 2, the sort. (The sieve is done on the chart in Practice; the Test asks
// what it teaches: which numbers are prime.) Plain: no colors, no hints.
// Round 1: one prime definition (Mr. Lee Q3); the stop question has one answer (E1-02); follow-up
// answers spread out (C1-18, E1-01); "not prime and not composite" (E1-15).

const yn = (prompt: string, yes: boolean): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain: yes ? "Yes." : "No." });
const numQ = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });

/* Practice and Test share the 1 and 2 claims (kept here so the unit file can import them without a cycle). */
/** 1 and 2 (claims, right about half the time; the follow-up checks the reason). */
// Round 2, E2-13: each claim has its own hint (Practice); C2-05: each has an index, so a Test sitting
// never asks the same claim twice.
const DEF_HINT = "A prime has just one factor pair: 1 and itself. They are different numbers. Now look at 1 = 1 × 1.";
// Round 3, C3-07 (C2-09 / C2-12 follow-on): `upTo` is the last line of the Watch's "1 and 2" text a wrong
// tap replays in Practice: the claim's reason, never the follow-up's answer ("2 is the only even prime"
// stays out of the replay before "Which prime is even? ☐").
const ONE_TWO: { claim: string; right: boolean; hint: string; upTo: number; follow: () => Step }[] = [
  { claim: "1 is prime", right: false, hint: DEF_HINT, upTo: 1, follow: () => num("How many factors does 1 have?", 1, { hint: "1 = 1 × 1. Count the different factors.", explain: "Just 1. 1 = 1 × 1. The numbers are the same, so 1 is not prime." }) },
  {
    claim: "1 is composite",
    right: false,
    upTo: 1,
    hint: "A composite has more than one factor pair. How many factor pairs does 1 have?",
    // C1-18: what composite means, on a drawn number (the answer changes).
    follow: () => {
      const [n, f] = pick([[12, 3], [15, 3], [20, 4], [21, 3], [28, 4], [35, 5], [18, 3], [27, 3], [30, 5], [42, 6]] as [number, number][]);
      return num(`A composite has more than one factor pair. ${n} = 1 × ${n} = ${f} × ☐`, n / f, { hint: `How many groups of ${f} make ${n}?`, explain: `${n} = ${f} × ${n / f}. 1 has just 1 × 1.` });
    },
  },
  { claim: "every prime is odd", right: false, hint: "Is 2 prime? Is 2 odd?", upTo: 2, follow: () => num("Which prime is even? ☐", 2, { hint: "2 = 1 × 2. Is 2 prime? Is it even?", explain: "2 is prime, and 2 is even." }) },
  {
    claim: "every even number bigger than 2 is composite", // round 4: no "past" (D1 wording)
    right: true,
    upTo: 3,
    hint: "An even number = 2 × another number. Is 2 a factor?",
    // E1-01: one answer, real work on a drawn even number.
    follow: () => {
      const n = 2 * randInt(6, 49);
      return num(`${n} is even. ${n} = 2 × ☐`, n / 2, { hint: `Find half of ${n}.`, explain: `${n} = 2 × ${n / 2}. 2 is a factor, so ${n} is composite.` });
    },
  },
  { claim: "2 is prime", right: true, hint: "2 = 1 × 2. Are the numbers different?", upTo: 2, follow: () => num("Which is the next prime after 2? ☐", 3, { hint: "Try 3. 3 = 1 × 3. Is there another pair?", explain: "3 is prime. 3 = 1 × 3." }) },
  // Round 2 brute force: a different answer from "1 is prime" (the answer 1 was 38% of the Module slot).
  // Round 3, E3-08: the follow-up does not state the claim's answer (a Test gives no feedback).
  { claim: "1 is not prime and not composite", right: true, hint: DEF_HINT, upTo: 1, follow: () => num("Which is the smallest composite? ☐", 4, { hint: "Try 2, 3, 4 and so on. Which one has more than one factor pair?", explain: "4. 4 = 1 × 4 = 2 × 2." }) },
];
let oneTwoTurn = randInt(0, ONE_TWO.length - 1);
export const nextOneTwo = () => ONE_TWO[(oneTwoTurn += 1 + 2 * randInt(0, 2)) % ONE_TWO.length];

/**
 * Round 5 (C5-02, Mr. Lee: "This question is based on the old strategy"): no more "Which number do you
 * stop at? ☐". A prime's follow-up is the typed last line of its check ("Find the other number for 8.
 * 53 ÷ 8 = ☐ R ☐", as in Practice), and the stop itself is asked the Unit 2 way by `primeStopQ`.
 */
// Round 6 (C6-02 + E6-08): the lead says what was tried, so the student knows why this number
// (Ben's claim: "Ben tried 1 to 7. Find the other number for 8."). Round 7 (C7-05 + E7-01): the plain
// "Is 53 prime?" states the math fact instead ("2 to 7 are not factors of 53."): on a Test the student
// tried nothing, and the one who spotted the prime should not read that they skipped a step.
const lastLine = (n: number, who?: string) => {
  const s = primeStopAt(n);
  const lead = who ? `${who} tried ${triedText(s - 1)}.` : notFactorsText(s, n);
  return { s, q: Math.floor(n / s), step: { ...divStep(n, s, `${lead} Find the other number for ${s}.`, ""), hint: "" } as Step };
};

export const pcQ = (): TestQuestion[] => {
  const prime = claimRight();
  const n = pick(prime ? PRIMES.filter((v) => v > 10) : COMPOSITES.filter((v) => v > 10));
  const f = smallFactor(n);
  const ll = lastLine(n);
  const follow = prime ? ll.step : numQ(`${n} = ${f} × ☐`, n / f, `${n} = ${f} × ${n / f}.`);
  return padQ(tagQ([{ visual: null, difficulty: "medium", step: yn(`Is ${n} prime?`, prime), followUp: follow }], { n, m: f, answers: [n, prime ? ll.q : n / f] }), SCRATCH("pc"));
};

/** The Unit 3 stop versions (round 6, E6-01; round 7, C7-01): No = a prime at its stop line; Yes = an odd composite at an odd try up to its first factor, other number still bigger (35@3, 77@5, 91@7). */
const STOPS3 = primeStopVersions(PRIMES.filter((v) => v > 10), COMPOSITES.filter((v) => v > 30));

/**
 * "Ben is checking if 53 is prime. He tried 1 to 7. So far, the only pair is 1 × 53. Does Ben need to
 * try 8?" Yes / No, then "Why?" (both right), the same shape and reasons as Unit 2's `stopQ` (round 5,
 * C5-02). Yes and No take turns with the sitting's other claims (`claimRight`). Round 6: the typed
 * "Check it" stays in Practice and the Check (a Test question holds two parts).
 */
export const primeStopQ = (): TestQuestion[] => {
  // Yes or No first (taking turns with the sitting's other claims), then a version.
  // Round 7 (C7-01): the try alone or its parity gives the answer at most about 62% (drawPrimeStop).
  const v = drawPrimeStop(STOPS3, claimRight());
  const who = CHECKER.u3;
  const reasons = stopReasons(v, who);
  const order = shuffled([0, 1, 2, 3]);
  const right = v.yes ? 1 : 0;
  return padQ(tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: yn(benStopPrompt(who, v, true), v.yes),
        followUp: { kind: "choice", prompt: "Why?", choices: order.map((k) => reasons[k]), correct: order.indexOf(right), hint: "", explain: reasons[right] },
      },
    ],
    { n: v.n, m: v.next, answers: [v.n] }
  ), SCRATCH("primeStop"));
};

export const benQ = (): TestQuestion[] => {
  const right = claimRight();
  const n = right ? drawBenPrime() : pick(LOOKS_PRIME.filter((v) => v > 20));
  const f = smallFactor(n);
  const who = CHECKER.u3;
  const ll = lastLine(n, who);
  const follow = right ? ll.step : numQ(`${n} = ${f} × ☐`, n / f, `${n} = ${f} × ${n / f}.`);
  return padQ(tagQ([{ visual: null, difficulty: "hard", step: yn(`${who} says ${n} is prime. Is ${who} right?`, right), followUp: follow }], { n, m: f, answers: [n, right ? ll.q : n / f] }), SCRATCH("ben"));
};

export const oneTwoQ = (): TestQuestion[] => {
  // Round 1 brute force: on a Test the claim's truth takes turns with the sitting's other claims.
  const want = claimRight();
  const c = pick(ONE_TWO.filter((x) => x.right === want));
  const who = CHECKER.u3;
  const f = c.follow();
  // Round 2, C2-05: keyed by the claim (its own fact), so distinctQ never asks it twice in a sitting.
  const ans = f.kind === "number" && typeof f.answer === "number" ? [f.answer] : [];
  return padQ(tagQ([{ visual: null, difficulty: "easy", step: yn(`${who} says ${c.claim}. Is ${who} right?`, c.right), followUp: { ...f, hint: "" } }], { n: 1000 + ONE_TWO.indexOf(c), m: 0, answers: ans }), MENTAL("oneTwo"));
};

/**
 * The sort (11A). Round 3, C3-04: the two Sorts of a Unit Test draw from numbers the other did not use
 * (sort "b" leaves out sort "a"'s last draw), only sort "a" may hold 1, and every sorted number is 10 or
 * more (past 10: "Stage 10" is printed in Unit 4) and listed in `answers`, so no other question of the sitting asks or prints it (distinctQ only
 * checks numbers of 10 or more). C3-03 + E3-01: the review prints "17: P, prime." per line.
 */
let lastSortA: number[] = [];
const sortOf = (which: "a" | "b") => (): TestQuestion[] => {
  const keep = (v: number) => v > 10 && v < 60 && (which === "a" || !lastSortA.includes(v));
  const big = PRIMES.filter((v) => v > 60 && (which === "a" || !lastSortA.includes(v)));
  const nums = shuffled([...shuffled(PRIMES.filter(keep)).slice(0, 2), ...shuffled(COMPOSITES.filter((v) => keep(v) && v % 2 === 1)).slice(0, 2), ...shuffled(COMPOSITES.filter(keep)).slice(0, 1), which === "a" && coin() ? 1 : pick(big)]);
  const unique = [...new Set(nums)];
  if (which === "a") lastSortA = unique;
  const kinds = unique.map(primeKind);
  const idx = kinds.map((k) => (k === "prime" ? 0 : k === "composite" ? 1 : 2));
  const base = linesStep("Sort the numbers. Tap P for prime, C for composite, N for neither.", sortLines(unique, kinds), { hint: "", explain: unique.map((v, i) => `${v} ${kinds[i]}`).join(", ") });
  const step = { ...base, answerLabel: sortText(unique, idx), inputText: (inp: string[]) => sortText(unique, inp) };
  // Round 2 brute force: keyed by its numbers (the two Sort questions have the same words, so the
  // words fallback always redrew the 2nd one to the limit).
  return padQ(tagQ([{ visual: null, difficulty: "medium", step }], { n: 3000, m: Number([...unique].sort((a, b) => a - b).join("")), answers: unique.filter((v) => v >= 10) }), SCRATCH("sort"));
};
export const sortQ = sortOf("a");
const sortQ2 = sortOf("b");

export const primeCompositeTest: NonNullable<Unit["test"]> = {
  // Round 5 (C5-02): one prime-or-composite slot is now the stop question ("Does Ben need to try 8?").
  questions: distinctQ([oneTwoQ, pcQ, sortQ, benQ, primeStopQ, oneTwoQ, benQ, pcQ, sortQ2, pcQ]),
  passScore: 9,
};
