import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { many, one } from "../../../shared/anim/FractionKit";
import { cutAgainFrames, twoBarsFrames, twoLinesFrames } from "../diagrams/scenes4";
import { yesNo } from "./WhatAFractionIsTest";
import { distinctTest } from "./testKit";

// ---------- Unit 4 Test: Equivalent Fractions (3.NF.3a/b) ----------
// Rebuilt 2026-12-05: equivalents by cutting each part again (no "times 2"
// rule); "Same or not?" and "Same point?" Yes / No right half the time.
// Round 1 (2026-12-05): no repeats in a sitting (C1-07); the second point's
// label is hidden on "how many hops" (C1-01); near misses across two cuts
// (C1-13); plain fractions on the pictures (C1-27); no "top / bottom" for
// places on the screen (E1-02).
// Round 2 (2026-12-05): Yes pairs across two cuts too (C2-05); picture labels
// never state the answer (English note).

const CUT_PAIRS: [number, number][] = [
  [2, 2],
  [2, 3],
  [2, 4],
  [3, 2],
  [4, 2],
];
/**
 * Typed questions draw (n, d, k) from this list so no answer is above about
 * 30% (round 1 brute force: "2" was 41–47%). Answers n × k: 2, 3, 4, 6.
 */
const GEN: [number, number, number][] = [
  [1, 2, 2],
  [1, 2, 3],
  [1, 2, 3],
  [1, 2, 4],
  [1, 3, 2],
  [2, 3, 2],
  [1, 4, 2],
  [2, 4, 2],
  [3, 4, 2],
  [3, 4, 2],
];
/** Parts after cutting again: 4, 6 or 8, a third each. */
const BY_D: Record<number, [number, number][]> = {
  4: [[2, 2]],
  6: [
    [2, 3],
    [3, 2],
  ],
  8: [
    [2, 4],
    [4, 2],
  ],
};
const topFor = (d: number) => 1 + Math.floor(Math.random() * (d - 1));
const cutWord = (k: number) => (k === 2 ? "in half" : `into ${k} equal parts`);
function otherTop(n: number, k: number, D: number, same: boolean): number {
  if (same) return n * k;
  return pick([n * k - 1, n * k + 1].filter((m) => m >= 1 && m < D));
}
/** Near misses across two cuts (a copy of the unit's list; Tests never import the unit file). */
const CROSS: [[number, number], [number, number]][] = [
  [
    [1, 3],
    [2, 4],
  ],
  [
    [2, 3],
    [3, 4],
  ],
  [
    [1, 2],
    [2, 3],
  ],
  [
    [3, 4],
    [5, 6],
  ],
];

/** Equivalent pairs across two cuts (round 2 C2-05; a copy of the unit's list). */
const CROSS_YES: [[number, number], [number, number]][] = [
  [
    [1, 2],
    [3, 6],
  ],
  [
    [2, 4],
    [3, 6],
  ],
  [
    [2, 4],
    [3, 6],
  ],
];

/** n / d = ? / dk (with a picture, or words only). */
export const generateQuestion = (picture: boolean): TestQuestion[] => {
  const [n, d, k] = pick(GEN);
  const D = d * k;
  const f = cutAgainFrames(n, d, k, { plain: true });
  return [
    {
      visual: picture ? still(f.frames, f.at.ask, "A bar in equal parts, some blue") : null,
      difficulty: picture ? "medium" : "hard",
      step: { kind: "number", prompt: `${n}/${d} = ?/${D}. What is the top number?`, hint: "", explain: `${n}/${d} = ${n * k}/${D}.`, answer: n * k, overDen: D },
    },
  ];
};

/** How many equal parts after cutting each part again (no picture). */
export const partsNowQuestion = (): TestQuestion[] => {
  const [d, k] = pick(BY_D[pick([4, 6, 8])]);
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `Ben cuts a bar into ${many(d)}. Then he cuts each ${one(d)} ${cutWord(k)}. How many equal parts now?`, hint: "", explain: `${d * k} parts.`, answer: d * k } }];
};

/** Two bars: equivalent? `yes` decides the answer. */
export const sameOrNotQuestion = (yes: boolean): TestQuestion[] => {
  let n: number, d: number, m: number, D: number;
  const cross = Math.random() < 0.34;
  if (cross) [[n, d], [m, D]] = pick(yes ? CROSS_YES : CROSS);
  else {
    const [dd, k] = pick(CUT_PAIRS);
    d = dd;
    D = d * k;
    n = topFor(d);
    m = otherTop(n, k, D, yes);
  }
  const f = twoBarsFrames([n, d], [m, D], 1, { plain: true });
  // Mr. Lee 2026-12-05 (rule page Q4): the follow-up asks the fact deciding it, as Practice does: cut the
  // first fraction again (into the second bar's parts; across two cuts, in half) and count.
  const k = cross ? 2 : D / d;
  const D1 = d * k;
  return [
    {
      visual: still(f.frames, f.at.ask, "Two bars, the same whole"),
      difficulty: "medium",
      step: yesNo(yes, `Are ${n}/${d} and ${m}/${D} equivalent?`, yes ? "Yes. Same amount." : "No. Not the same amount."),
      followUp: { kind: "number", prompt: `Cut each ${one(d)} ${cutWord(k)}. How many ${many(D1)} make ${n}/${d}⁠?`, hint: "", explain: `${n}/${d} = ${n * k}/${D1}.`, answer: n * k },
    },
  ];
};

/** Two number lines: the same point? `yes` decides the answer. */
export const samePointQuestion = (yes: boolean): TestQuestion[] => {
  const [d, k] = pick(CUT_PAIRS);
  const D = d * k;
  const n = topFor(d);
  const m = otherTop(n, k, D, yes);
  const f = twoLinesFrames([n, d], [m, D], { dots: true, plain: true });
  return [
    {
      visual: still(f.frames, f.at.ask, "Two number lines, the same length, with points"),
      difficulty: "hard",
      step: yesNo(yes, `Is ${m}/${D} the same point as ${n}/${d}⁠?`, yes ? "Yes. Same point." : "No. Not the same point."),
      // Mr. Lee 2026-12-05 (rule page Q4): a follow-up that asks the fact deciding it, the same for Yes and No.
      followUp: { kind: "number", prompt: `How many ${many(D)} make ${n}/${d}⁠?`, hint: "", explain: `${n * k}/${D} = ${n}/${d}.`, answer: n * k },
    },
  ];
};

/** Hop on the line with more parts: how many parts to the point. */
export const hopsToPointQuestion = (): TestQuestion[] => {
  const [n, d, k] = pick(GEN);
  const D = d * k;
  const f = twoLinesFrames([n, d], [n * k, D], { dots: true, hideB: true, plain: true });
  return [
    {
      visual: still(f.frames, f.at.ask, "Two number lines with points"),
      difficulty: "medium",
      step: { kind: "number", prompt: `How many ${many(D)} from 0 to the point on the line in ${many(D)}?`, hint: "", explain: `${n * k} ${many(D)}.`, answer: n * k },
    },
  ];
};

export const equivalentFractionsTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => partsNowQuestion(),
      () => generateQuestion(true),
      () => generateQuestion(true),
      () => generateQuestion(false),
      (s) => sameOrNotQuestion(s.yes(0)),
      (s) => sameOrNotQuestion(s.yes(1)),
      () => hopsToPointQuestion(),
      (s) => samePointQuestion(s.yes(2)),
      (s) => samePointQuestion(s.yes(3)),
      () => generateQuestion(false),
    ],
    4
  ),
  passScore: 9,
};
