import type { ReactNode } from "react";
import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, type ChoiceStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { many, one } from "../../../shared/anim/FractionKit";
import { samDraw, sameBottomFrames, sameTopFrames, sameWholeFrames, signOf, type Sign } from "../diagrams/scenes5";
import { yesNo } from "./WhatAFractionIsTest";
import { distinctTest, keyed, pairKey } from "./testKit";

// ---------- Unit 5 Test: Comparing Fractions (3.NF.3d) ----------
// Rebuilt 2026-12-05: signs always in the order > = < (no dropdowns); "Sam
// says" Yes / No right half the time; "=" folds into the sign pick.
// Round 1 (2026-12-05): "Which sign goes in the blank?" (E1-04; "blank" since
// round 2 E2-40, the word the voice says for ☐); Sam names the
// fractions and some wholes are the same size (E1-01 / C1-05); no repeats in a
// sitting, the same pair in the other order counts (C1-07); plain fractions on
// the pictures (C1-27).

const SIGNS: Sign[] = [">", "=", "<"];

export const signPick = (a: [number, number], b: [number, number], prompt?: string): ChoiceStep => {
  const s = signOf(a[0] * b[1], b[0] * a[1]);
  return pictureChoice(
    { prompt: prompt ?? `${a[0]}/${a[1]} ☐ ${b[0]}/${b[1]}. Which sign goes in the blank?`, hint: "", explain: `${a[0]}/${a[1]} ${s} ${b[0]}/${b[1]}.` },
    SIGNS.map((g) => [g, <span key={g} className="ff-sign">{g}</span>] as [string, ReactNode]),
    SIGNS.indexOf(s)
  );
};

const twoTops = (d: number): [number, number] => {
  if (Math.random() < 0.34) {
    const v = 1 + Math.floor(Math.random() * (d - 1));
    return [v, v];
  }
  const [a, b] = shuffle(Array.from({ length: d }, (_, i) => i + 1)).slice(0, 2);
  return [a, b];
};

/** Same bottom number (with a picture, or words only). */
export const sameDenomQuestion = (picture: boolean): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const [a, b] = twoTops(d);
  const f = sameBottomFrames(a, b, d, { plain: true });
  return keyed([{ visual: picture ? still(f.frames, f.at.ask, `Two bars in ${many(d)}`) : null, difficulty: picture ? "easy" : "medium", step: signPick([a, d], [b, d]) }], pairKey("cmp", [a, d], [b, d]));
};

const COVER_PAIRS: [number, number][] = [
  [2, 4],
  [2, 6],
  [2, 8],
  [3, 6],
  [4, 8],
];

/** Same top number (with a picture, or words only). */
export const sameNumQuestion = (picture: boolean): TestQuestion[] => {
  const [d1, d2] = pick(COVER_PAIRS);
  const n = 1 + Math.floor(Math.random() * (d1 - 1 || 1));
  const flip = Math.random() < 0.5;
  const f = sameTopFrames(n, d1, d2, { plain: true, flip });
  return keyed(
    [
      {
        visual: picture ? still(f.frames, f.at.ask, "Two bars, the same whole") : null,
        difficulty: picture ? "medium" : "hard",
        step: flip ? signPick([n, d2], [n, d1]) : signPick([n, d1], [n, d2]),
      },
    ],
    pairKey("cmp", [n, d1], [n, d2])
  );
};

/** Cover counts 2, 3, 4 about a third each (round 1: "2" was 60%). */
const COVER_COUNT: [number, number][] = [
  [2, 4],
  [3, 6],
  [4, 8],
  [2, 6],
  [2, 6],
  [2, 6],
  [2, 8],
  [2, 8],
  [2, 8],
];

/** How many smaller parts cover 1 bigger part. */
export const coverQuestion = (): TestQuestion[] => {
  const [d1, d2] = pick(COVER_COUNT);
  const f = sameTopFrames(1, d1, d2, { plain: true });
  return [{ visual: still(f.frames, f.at.ask, "Two bars, the same whole"), difficulty: "medium", step: { kind: "number", prompt: `How many ${many(d2)} cover 1 ${one(d1)}?`, hint: "", explain: `${d2 / d1}.`, answer: d2 / d1 } }];
};

/** "Sam says…": `yes` decides whether Sam is right (the same draw as Practice, `samDraw`). */
export const samQuestion = (yes: boolean): TestQuestion[] => {
  const sd = samDraw(yes);
  const f = sameWholeFrames(sd.dTop, sd.dBot, sd.botW, { sam: sd.claim, plain: true });
  const sizes = sd.kind === "same" ? "The bars are the same size." : "The bars are not the same size.";
  return [
    {
      visual: still(f.frames, f.at.ask, sd.kind === "same" ? "Two bars, the same size" : "A big bar and a small bar"),
      difficulty: "hard",
      step: yesNo(yes, `${sizes} Sam says 1/${sd.named} is ${sd.bigger ? "bigger" : "smaller"} than 1/${sd.other}. Is Sam right?`, yes ? "Yes." : "No. On the same whole it is the other way."),
      // Mr. Lee 2026-12-05 (rule page Q4): a follow-up that asks the fact deciding it, the same for Yes and No.
      followUp: { kind: "number", prompt: `On the same whole, how many ${many(sd.b)} cover 1 ${one(sd.a)}?`, hint: "", explain: `${sd.b / sd.a} ${many(sd.b)} cover 1 ${one(sd.a)}.`, answer: sd.b / sd.a },
    },
  ];
};

/**
 * Same bottom number, typed (round 2 C2-16: Practice's "How many more sixths…?"
 * was never tested). The difference is drawn evenly from 1 to d − 1.
 */
export const howManyMoreQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const diff = 1 + Math.floor(Math.random() * (d - 1));
  const b = 1 + Math.floor(Math.random() * (d - diff));
  const a = b + diff;
  return keyed(
    [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `How many more ${many(d)} are in ${a}/${d} than in ${b}/${d}⁠?`, hint: "", explain: `${a} − ${b} = ${diff}.`, answer: diff } }],
    pairKey("cmp", [a, d], [b, d])
  );
};

export const comparingFractionsTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => sameDenomQuestion(true),
      () => sameDenomQuestion(false),
      () => sameDenomQuestion(true),
      () => coverQuestion(),
      () => sameNumQuestion(true),
      () => sameNumQuestion(false),
      () => sameNumQuestion(true),
      (s) => samQuestion(s.yes(0)),
      (s) => samQuestion(s.yes(1)),
      () => howManyMoreQuestion(),
    ],
    2
  ),
  passScore: 9,
};
