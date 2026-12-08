import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { many } from "../../../shared/anim/FractionKit";
import { landOnEnd, lineWholesFrames, overOneFrames, wholeOrNotDraw, wholesFrames } from "../diagrams/scenes3";
import { typedFrac, yesNo } from "./WhatAFractionIsTest";
import { distinctTest, keyed } from "./testKit";

// ---------- Unit 3 Test: Fractions Equal to Whole Numbers (3.NF.3c) ----------
// Rebuilt 2026-12-05: no True / False, no dropdowns; "Is it a whole number?"
// right half the time; whole numbers written over 1 and over 2, 3 or 4.
// Round 1 (2026-12-05): no repeats in a sitting (C1-07); a number-line
// question in place of the 2nd "same as what whole number" (C1-09); "not a
// whole number" can be less than 1 (C1-20); plain fractions (C1-27).
// Round 2 (2026-12-05): picture labels never state the answer (English note);
// the number line runs 1 or 2 wholes past the answer (C2-01); "A whole
// number?" uses the Practice draw, so the bar count predicts nothing (C2-04).

/** k bars all blue: kd / d = ? */
export const equalsWholeQuestion = (): TestQuestion[] => {
  const k = pick([1, 2, 3]);
  const d = pick(k === 3 ? [2, 3, 4] : [3, 4, 6]);
  const f = wholesFrames(d, k, k * d);
  return keyed(
    [
      {
        visual: still(f.frames, f.at.ask, `Bars in ${many(d)}, all blue`),
        difficulty: k === 1 ? "easy" : "medium",
        step: { kind: "number", prompt: `What whole number is the same as ${k * d}/${d}⁠?`, hint: "", explain: `${k * d}/${d} = ${k}.`, answer: k },
      },
    ],
    `whole:${k * d}/${d}`
  );
};

/** No picture: kd / d = ? */
export const equalsWholeWordsQuestion = (): TestQuestion[] => {
  const k = pick([2, 3, 4]);
  const d = pick([2, 3, 4]);
  return keyed([{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `${k * d}/${d} = ?`, hint: "", explain: `${k * d}/${d} = ${k}.`, answer: k } }], `whole:${k * d}/${d}`);
};

/** 1 bar all blue: write d / d. */
export const writeOneQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const f = wholesFrames(d, 1, d);
  return [{ visual: still(f.frames, f.at.ask, "A bar in equal parts, all blue"), difficulty: "easy", step: typedFrac(d, d, "What fraction is blue?") }];
};

/** No picture: how many parts make 2 wholes. */
export const twoWholesQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6]);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `How many ${many(d)} make 2 wholes?`, hint: "", explain: `${2 * d} ${many(d)}.`, answer: 2 * d } }];
};

/** w = ? over 1. */
export const overOneQuestion = (): TestQuestion[] => {
  const w = pick([2, 3, 5, 6]);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `${w} = ?/1. What is the top number?`, hint: "", explain: `${w} = ${w}/1.`, answer: w, overDen: 1 } }];
};

/** w = ? over k (with a picture of w wholes cut into k). */
export const overKQuestion = (): TestQuestion[] => {
  const w = pick([2, 3]);
  const k = pick([2, 3, 4]);
  const f = overOneFrames(w, k, { plain: true });
  return [
    {
      visual: still(f.frames, f.at.cut, "Whole bars, each cut into equal parts"),
      difficulty: "hard",
      step: { kind: "number", prompt: `${w} = ?/${k}. What is the top number?`, hint: "", explain: `${w} = ${w * k}/${k}.`, answer: w * k, overDen: k },
    },
  ];
};

/** "Is it a whole number?" `yes` decides the answer. */
export const wholeOrNotQuestion = (yes: boolean): TestQuestion[] => {
  const { d, k, count, n } = wholeOrNotDraw(yes);
  const f = wholesFrames(d, count, n);
  return [
    {
      visual: still(f.frames, f.at.ask, `Bars in ${many(d)}, some parts blue`),
      difficulty: "medium",
      step: yesNo(yes, `${n}/${d} is blue. Is ${n}/${d} a whole number?`, yes ? "Yes. It fills whole bars." : "No. One bar is only part blue."),
      // Mr. Lee 2026-12-05 (rule page Q4): a follow-up that asks the fact deciding it, the same for Yes and No.
      followUp: { kind: "number", prompt: "How many bars are all blue?", hint: "", explain: `${k} ${k === 1 ? "bar is" : "bars are"} all blue.`, answer: k },
    },
  ];
};

/** How many more parts fill the last bar. */
export const moreToFillQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6]);
  const r = 1 + Math.floor(Math.random() * (d - 1));
  const f = wholesFrames(d, 2, d + r);
  return [{ visual: still(f.frames, f.at.ask, `Two bars in ${many(d)}, some parts blue`), difficulty: "hard", step: { kind: "number", prompt: `How many more ${many(d)} fill the last bar?`, hint: "", explain: `${d - r} more.`, answer: d - r } }];
};

/** On a number line: hop kd / d from 0; which whole number? (3.NF.3c "the same point"; round 1 C1-09) */
export const landOnQuestion = (): TestQuestion[] => {
  const k = pick([1, 2, 3]);
  const d = pick(k === 3 ? [2, 3] : [2, 3, 4]);
  const wn = landOnEnd(d, k);
  const f = lineWholesFrames(d, k, wn);
  return keyed(
    [
      {
        visual: still(f.frames, f.at.ask, `A number line from 0 to ${wn} in ${many(d)}`),
        difficulty: "medium",
        step: { kind: "number", prompt: `Hop ${k * d}/${d} from 0 on the line. Which whole number do you land on?`, hint: "", explain: `${k * d}/${d} = ${k}.`, answer: k },
      },
    ],
    `whole:${k * d}/${d}`
  );
};

export const fractionsEqualToWholeNumbersTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => writeOneQuestion(),
      () => equalsWholeQuestion(),
      () => equalsWholeWordsQuestion(),
      () => twoWholesQuestion(),
      () => overOneQuestion(),
      () => overKQuestion(),
      (s) => wholeOrNotQuestion(s.yes(0)),
      (s) => wholeOrNotQuestion(s.yes(1)),
      () => moreToFillQuestion(),
      () => landOnQuestion(),
    ],
    2
  ),
  passScore: 9,
};
