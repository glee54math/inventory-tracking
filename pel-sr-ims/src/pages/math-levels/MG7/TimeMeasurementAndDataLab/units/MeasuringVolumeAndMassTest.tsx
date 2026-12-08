import { pick } from "../../../shared/lib/math";
import { pictureChoice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { bucketFrames, dialFrames, G500, KG20, KG50 } from "../diagrams/measureScenes";
import { HEAVY_20, HEAVY_50, LIGHT_THINGS, num, reading, readingIn, still, yn } from "./common";
import { distinctTest } from "./testKit";

// ---------- Unit 3 Test: How Heavy? How Much Does It Hold? (3.MD.2) ----------
// Rebuilt 2026-12-06; round 1 (C1-08, C1-13, C1-19). 10 questions: read
// buckets (one by 2s, one by 5s), kilogram scales (one 0–20, one 0–50), a gram
// scale, a bucket in words, which unit (one "how heavy", where water can be
// weighed, one "how much it holds"), "more than?" (Yes in one slot, No in the
// other, each with the reading as a follow-up).
// Round 2 (C2-33): the by-2s bucket reads 3–9 and the by-5s bucket 11–19, so the
// two never ask the same words with the same answer; both unit slots draw from
// one pool of 9 items (no repeat in a sitting), so neither slot has one answer.

export const bucketQuestion = (by5 = false): TestQuestion[] => {
  const [max, step] = by5 ? [20, 5] : pick([
    [10, 2],
    [20, 2],
  ] as [number, number][]);
  const v = by5 ? readingIn(11, 19, step, 1) : readingIn(3, 9, step, 1);
  const f = bucketFrames(max, step, v);
  return [{ visual: still(f.frames, f.at.ask, "A bucket with water"), difficulty: "easy", step: num(v, { prompt: "How many liters of water are in the bucket?", hint: "", explain: `${v} liters.` }) }];
};

export const kgQuestion = (big = false): TestQuestion[] => {
  const d = big ? KG50 : KG20;
  const [item, name, lo, hi] = pick(big ? HEAVY_50 : HEAVY_20);
  const v = readingIn(lo, hi, d.step, 1);
  const f = dialFrames(d, v, { item });
  // The thing is named, so the 2 kilogram slots never ask the same words (round 1 brute force).
  return [{ visual: still(f.frames, f.at.ask, `A scale in kilograms with ${name} on it`), difficulty: "medium", step: num(v, { prompt: `How many kilograms is ${name.replace(/^an? /, "the ")}?`, hint: "", explain: `${v} kilograms.` }) }];
};

export const gramQuestion = (): TestQuestion[] => {
  const [item, , lo, hi] = pick(LIGHT_THINGS);
  const v = readingIn(lo, hi, 100, 10);
  const f = dialFrames(G500, v, { item });
  return [{ visual: still(f.frames, f.at.ask, "A scale in grams"), difficulty: "hard", step: num(v, { prompt: "The small marks go by 10s. How many grams?", hint: "", explain: `${v} grams.` }) }];
};

/** Words only: the water is r marks above a label. */
export const bucketWordsQuestion = (): TestQuestion[] => {
  const step = pick([2, 5]);
  const last = step * (1 + Math.floor(Math.random() * 3));
  const r = 1 + Math.floor(Math.random() * (step - 1));
  return [{ visual: null, difficulty: "medium", step: num(last + r, { prompt: `The labels on the bucket go by ${step}s. The water is ${r} small ${r === 1 ? "mark" : "marks"} above the ${last} label. Each small mark is 1 liter. How many liters?`, hint: "", explain: `${last} and ${r} more: ${last + r} liters.` }) }];
};

/** Which unit? One pool for both slots (C2-33): "how heavy" items (water in a container is weighed in kilograms, C1-08) and "how much it holds" items. */
const UNIT_ASK: [string, "grams" | "kilograms" | "liters", string][] = [
  ["Which unit tells how heavy a dog is?", "kilograms", "A dog is heavy: kilograms."],
  ["Which unit tells how heavy a pumpkin is?", "kilograms", "A pumpkin is heavy: kilograms."],
  ["Which unit tells how heavy an apple is?", "grams", "An apple is light: grams."],
  ["Which unit tells how heavy a banana is?", "grams", "A banana is light: grams."],
  ["Which unit tells how heavy a full bucket of water is?", "kilograms", "How heavy: kilograms. Liters tell how much it holds."],
  ["A bottle holds 1 liter of water. We put it on a scale. Which unit tells how heavy it is?", "kilograms", "A scale shows how heavy: about 1 kilogram."],
  ["Which unit tells how much water a fish tank holds?", "liters", "How much it holds: liters."],
  ["Which unit tells how much water a bathtub holds?", "liters", "How much it holds: liters."],
  ["Which unit tells how much milk a jug holds?", "liters", "How much it holds: liters."],
];

export const unitQuestion = (): TestQuestion[] => {
  const [prompt, unit, explain] = pick(UNIT_ASK);
  const opts = ["grams", "kilograms", "liters"];
  return [{ visual: null, difficulty: "easy", step: pictureChoice({ prompt, hint: "", explain }, opts.map((o) => [o, o] as [string, string]), opts.indexOf(unit)) }];
};

/** "Is it more than N?" (`yes` decides), then the reading. */
export const moreThanQuestion = (yes: boolean): TestQuestion[] => {
  const kg = Math.random() < 0.5;
  const max = kg ? 20 : 10;
  const step = kg ? 5 : 2;
  let v = reading(max, step, 1);
  while (v < step) v = reading(max, step, 1);
  const last = Math.floor(v / step) * step;
  const N = yes ? last : last + step;
  const f = kg ? dialFrames(KG20, v, { item: pick(HEAVY_20)[0] }) : bucketFrames(max, step, v);
  const unit = kg ? "kilograms" : "liters";
  return [
    {
      visual: still(f.frames, f.at.ask, kg ? "A scale in kilograms" : "A bucket with water"),
      difficulty: "medium",
      step: yn(yes, `Is it more than ${N} ${unit}?`, yes ? "Yes." : "No."),
      followUp: num(v, { prompt: `How many ${unit}?`, hint: "", explain: `${v} ${unit}.` }),
    },
  ];
};

export const measuringVolumeAndMassTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => bucketQuestion(false),
      () => kgQuestion(false),
      () => unitQuestion(),
      () => bucketWordsQuestion(),
      (s) => moreThanQuestion(s.yes(0)),
      () => gramQuestion(),
      () => kgQuestion(true),
      () => unitQuestion(),
      (s) => moreThanQuestion(s.yes(1)),
      () => bucketQuestion(true),
    ],
    2
  ),
  passScore: 9,
};
