import type { ReactNode } from "react";
import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { fillIn } from "../../../shared/components/groupsSentence";
import { claimRight, distinctQ, tagQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { mayaPrompt, mayaStopPrompt } from "../fmKit";
import { STOP_VERSIONS, listTestStep, stopReasons, wholeListPrompt } from "../listBoard";
import { CHECKER, COUNT_KINDS, LIST_POOLS, MENTAL, SCRATCH, isFactorPad, padQ, drawFrom, factorCount, factorList, factorPairs, mayaN, pairCount, pick, randInt, shuffled } from "../lib/fmLogic";

// ---------- end-of-unit test: Factor Pairs ----------
// 10 questions. 8A: two questions are the whole list (line names, every
// blank, no hints); the rest ask the count, the other factor, Maya's list
// and the words. Plain: no colors, no pictures, no hints, no Key Idea.
// Round 1: "the other factor" (Mr. Lee Q2); the whole list runs past the stop (C1-07);
// Maya's list on its own lines (E1-23); wordsQ's follow-up is real work (C1-06).
// Round 2: the whole list's prompt says the lines past the stop stay empty, and those lines take
// empty or 🛑 (C2-01, E2-01); "Which is true?" varies its right word (C2-02); 3-pair numbers in Maya
// and the count (C2-08); every typed answer is in the tag, so no other question prints it (C2-11).
// Stop redesign (Mr. Lee 2026-12-16/17): the whole list is the new board (listBoard.tsx: ✓ / ✗ only,
// "I found them all", growing All factors boxes; no help on a Test), and "Does Maya need to try 5?"
// (Yes / No, then the reason; both right) checks the stop. It takes the 2nd count question's place.
// Round 5: reason 3 is never true (E5-01); the board shows "Leave extra boxes blank." from the start (E5-04).

type Diff = TestQuestion["difficulty"];
const yn = (prompt: ReactNode, yes: boolean): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain: yes ? "Yes." : "No." });
const numQ = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });

/** The whole list (8A). `kind`: the number's pool. */
export const wholeListQ = (kind: keyof typeof LIST_POOLS, diff: Diff) => (): TestQuestion[] => {
  const n = pick(LIST_POOLS[kind]);
  const step = listTestStep(n, wholeListPrompt(n));
  return padQ(tagQ([{ visual: null, difficulty: diff, step }], { n, m: 0, answers: factorList(n) }), SCRATCH("wholeList"));
};

/** "Does Maya need to try 5?" (stop-mockup Q5): Yes / No, then the reason. */
export const stopQ = (): TestQuestion[] => {
  // Round 6 (merged point 4): Yes or No first (taking turns with the sitting's other claims), then a version.
  const yes = claimRight();
  const v = pick(STOP_VERSIONS.filter((x) => x.yes === yes));
  const who = CHECKER.u2;
  const reasons = stopReasons(v, who);
  const order = shuffled([0, 1, 2, 3]);
  const right = v.yes ? 1 : 0;
  // Round 5, E5-10: the story says what Maya tried ("She tried 1, 2 and 3. Her pairs so far:").
  const prompt = mayaStopPrompt(who, v, true);
  return padQ(tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: yn(prompt, v.yes),
        followUp: { kind: "choice", prompt: "Why?", choices: order.map((k) => reasons[k]), correct: order.indexOf(right), hint: "", explain: reasons[right] },
      },
    ],
    { n: v.n, m: v.next, answers: [v.n, v.next] }
  ), SCRATCH("stop"));
};

export const countQ = (): TestQuestion[] => {
  const n = drawFrom(COUNT_KINDS);
  return padQ(tagQ(
    [{ visual: null, difficulty: "medium", step: numQ(`How many factor pairs does ${n} have?`, pairCount(n), `${pairCount(n)}.`), followUp: numQ(`How many factors does ${n} have?`, factorCount(n), `${factorCount(n)}.`) }],
    { n, m: 1, answers: [n, factorCount(n)] }
  ), SCRATCH("count"));
};

export const partnerQ = (): TestQuestion[] => {
  const n = pick(LIST_POOLS.many);
  const [a, b] = pick(factorPairs(n).slice(1));
  return padQ(tagQ([{ visual: null, difficulty: "easy", step: numQ(`${a} is a factor of ${n}. What is the other factor? ${a} × ☐ = ${n}`, b, `${a} × ${b} = ${n}.`) }], { n: a, m: b, answers: [b, n] }), SCRATCH("partner"));
};

export const mayaQ = (): TestQuestion[] => {
  const n = mayaN();
  const pairs = factorPairs(n);
  const right = claimRight();
  const missing = right ? null : pick(pairs.slice(1));
  const shown = pairs.filter((p) => p !== missing);
  const who = CHECKER.u2;
  const follow: Step = right
    ? numQ(`How many factors does ${n} have?`, factorCount(n), `${factorCount(n)}.`)
    : { ...fillIn("Find the missing pair.", [{ blank: missing![0] }, " × ", { blank: missing![1] }, ` = ${n}`], { hint: "", explain: `${missing![0]} × ${missing![1]} = ${n}.`, accept: (t) => t[0] === missing![1] && t[1] === missing![0] }), prompt: `Find the missing pair: ☐ × ☐ = ${n}` };
  return padQ(tagQ([{ visual: null, difficulty: "hard", step: yn(mayaPrompt(who, n, shown), right), followUp: follow }], { n, m: 2, answers: right ? [n, factorCount(n)] : [n, ...missing!] }), SCRATCH("maya"));
};

/** "Which is true?" (round 2, C2-02): the right word is "factor" or "multiple" about equally often (as in Practice). */
const whichTrue = (n: number, b: number) => {
  const [right, wrong] = pick([
    [`${b} is a factor of ${n}`, `${b} is a multiple of ${n}`],
    [`${n} is a multiple of ${b}`, `${n} is a factor of ${b}`],
    [`${b} is a factor of ${n}`, `${n} is a factor of ${b}`],
    [`${n} is a multiple of ${b}`, `${b} is a multiple of ${n}`],
  ]);
  const choices = shuffled([right, wrong]);
  return { choices, correct: choices.indexOf(right), right };
};

export const wordsQ = (): TestQuestion[] => {
  let a = 0;
  let b = 0;
  let n = 0;
  let others: number[] = [];
  do {
    a = randInt(3, 9);
    b = randInt(3, 9);
    n = a * b;
    others = factorList(n).filter((c) => c !== 1 && c !== n && c !== a && c !== b);
  } while (!others.length);
  const c = pick(others);
  const wt = whichTrue(n, b);
  return padQ(tagQ(
    [
      {
        visual: null,
        difficulty: "medium",
        step: { kind: "choice", prompt: `${a} × ${b} = ${n}. Which is true?`, choices: wt.choices, correct: wt.correct, hint: "", explain: `${wt.right}.` },
        followUp: numQ(`${n} is also a multiple of ${c}. ${c} × ☐ = ${n}`, n / c, `${c} × ${n / c} = ${n}.`),
      },
    ],
    { n: a, m: b, answers: [n, n / c] }
  ), MENTAL("words"));
};

/** "Is d a factor of n?" (about half), then the other factor or the left over. */
export const isFactorQ = (): TestQuestion[] => {
  const yes = claimRight();
  const n = pick(LIST_POOLS.many);
  const fs = factorPairs(n).flatMap(([a, b]) => [a, b]).filter((v) => v > 2 && v < 10);
  const nots = [3, 4, 5, 6, 7, 8, 9].filter((v) => n % v !== 0);
  const d = yes || !nots.length ? pick(fs.length ? fs : [2]) : pick(nots);
  const isF = n % d === 0;
  const follow: Step = isF ? numQ(`${d} × ☐ = ${n}`, n / d, `${d} × ${n / d} = ${n}.`) : numQ(`${n} ÷ ${d} = ${Math.floor(n / d)} R ☐`, n % d, `${n} ÷ ${d} = ${Math.floor(n / d)} R ${n % d}.`);
  return padQ(tagQ([{ visual: null, difficulty: "medium", step: yn(`Is ${d} a factor of ${n}?`, isF), followUp: follow }], { n: d, m: Math.floor(n / d), answers: [n, isF ? n / d : n % d] }), isFactorPad(n, d));
};

export const factorPairsTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([partnerQ, wordsQ, wholeListQ("few", "medium"), isFactorQ, countQ, mayaQ, wholeListQ("many", "hard"), wordsQ, mayaQ, stopQ]),
  passScore: 9,
};
