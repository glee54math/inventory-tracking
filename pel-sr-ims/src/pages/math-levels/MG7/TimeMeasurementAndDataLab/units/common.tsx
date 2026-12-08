import type { ReactNode } from "react";
import { pick } from "../../../shared/lib/math";
import { pictureChoice, type ChoiceStep, type NumberStep, type RatioStep } from "../../../shared/engine/types";
import { Still } from "../../../shared/anim/StepCheck";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { BUCKET, JUG, hr12, timeText } from "../diagrams/kit";

/*
 * Small step makers shared by this lab's units and Tests (one lab, so no
 * cross-lab imports). Times are typed in two boxes, hour : minutes (decision
 * 14); Yes / No steps always have a follow-up (Mr. Lee 2026-12-05).
 */

export const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/** A Yes / No step (Practice or Test). */
export const yn = (yes: boolean, prompt: ReactNode, explain: ReactNode, hint: ReactNode = ""): ChoiceStep => pictureChoice({ prompt, hint, explain }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

/** A clock time typed in two boxes (hour : minutes). */
export function timeStep(h: number, m: number, base: { prompt: ReactNode; hint?: ReactNode; showMe?: ReactNode; showMeHoldMs?: number; explain?: ReactNode; plain?: boolean }): RatioStep {
  return {
    kind: "ratio",
    prompt: base.prompt,
    hint: base.hint ?? "",
    showMe: base.showMe,
    showMeHoldMs: base.showMeHoldMs,
    explain: base.explain ?? `It is ${timeText(h, m)}.`,
    answer: [h, m],
    frame: ["", ":", ""],
    answerLabel: timeText(h, m),
    twoDigitB: true,
    tones: base.plain ? "none" : ["a", "b"],
    labels: ["hour", "minutes"],
    diagnose: (a, b) => {
      if (a === m && b === h && a !== b) return "The hour goes first. Then the minutes.";
      if (b === m && a === hr12(h + 1)) return `The hour hand is not at ${hr12(h + 1)} yet. The hour is still ${h}.`;
      if (b === m && a !== h) return "The minutes are right. Look at the short hour hand again.";
      if (a === h && b === Math.floor(m / 5) && m >= 5) return "That is the number the minute hand is past. Count by 5s to find the minutes.";
      if (a === h && b !== m) return "The hour is right. Count by 5s, then on by 1s, to find the minutes.";
      return null;
    },
  };
}

/** A whole-number step. */
export const num = (answer: number, base: Omit<NumberStep, "kind" | "answer">): NumberStep => ({ kind: "number", answer, ...base });

/** A still picture for a Test or a preview. */
export const still = (frames: Frame[], k: number, label: string) => <Still frames={frames} k={k} label={label} />;

/** A random whole number from a to b (both included). */
export const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

/** A start h:m and an end in the next hour, both jumps at least 5 minutes (minutes on 5s or to the minute).
 *  Start hours 1–12, so some cross 12:00 (12:50 + 20 minutes is 1:10, C1-11); show times with `tText` / `hm`. */
export function crossPair(minLen = 15, maxLen = 55): [number, number] {
  for (;;) {
    const h = rnd(1, 12);
    const m = rnd(25, 55);
    const len = rnd(minLen, maxLen);
    const toHour = 60 - m;
    // Two equal jumps would make step 2 repeat step 1 (round 3, C3-47).
    if (toHour >= 5 && len - toHour >= 5 && len - toHour !== toHour) return [(h * 60 + m), (h * 60 + m) + len];
  }
}

/** A start and an end in the same hour (one jump, C1-11): 10 to 45 minutes long. */
export function samePair(): [number, number] {
  for (;;) {
    const h = rnd(1, 12);
    const m = rnd(1, 40);
    const len = rnd(10, 45);
    // Round 7 (C7-03): never end minutes = 2 × start minutes (len = m), or the slip "the start minutes" is the answer.
    if (m + len <= 58 && len !== m) return [h * 60 + m, h * 60 + m + len];
  }
}

/** A time t (minutes since 12:00, may pass 12 hours) as [hour 1–12, minute] for a typed answer. */
export const hm = (t: number): [number, number] => [hr12(Math.floor(t / 60)), ((t % 60) + 60) % 60];

/** The "100 minutes in an hour" slip: subtract the times as numbers (7:15 − 6:40 → 75). */
export const asNumbers = (s: number, e: number) => Math.floor(e / 60) * 100 + (e % 60) - (Math.floor(s / 60) * 100 + (s % 60));

/**
 * A trip of more than an hour that goes through one hour mark: s → the next
 * hour → e, with the end minutes bigger than the start minutes (6:15 → 7:50).
 * Half the draws on 5s, half any minute. The two jumps are never equal (step 2
 * would repeat step 1). Replaces Ben's claim (Mr. Lee 2026-12-07: no "Is Ben
 * right?" Yes / No; a Yes put the total in the question).
 */
export function longPair(niceIn?: boolean): [number, number] {
  for (;;) {
    // `niceIn` (round 6, C6-15): two Test slots draw one with nice minutes, one without, so they never match.
    const nice = niceIn ?? Math.random() < 0.5;
    const h = rnd(1, 12);
    const sm = nice ? 5 * rnd(1, 8) : rnd(3, 44);
    const em = nice ? 5 * rnd(sm / 5 + 1, 11) : rnd(sm + 4, 58);
    if (em > 58 || em <= sm || 60 - sm === em) continue;
    return [h * 60 + sm, (h + 1) * 60 + em];
  }
}

/** A reading past the first label, not on a label (or on one with `onLabel`), for a scale by `step` with marks by `minor`. */
export function reading(max: number, step: number, minor: number, onLabel = false): number {
  for (;;) {
    const v = minor * rnd(step / minor + 1, max / minor - 1);
    if (onLabel ? v % step === 0 : v % step !== 0) return v;
  }
}

/** A reading from lo to hi (a thing's real size), past the first label and not on a label (C1-19). */
export function readingIn(lo: number, hi: number, step: number, minor: number): number {
  for (;;) {
    const v = minor * rnd(Math.ceil(lo / minor), Math.floor(hi / minor));
    if (v > step && v % step !== 0) return v;
  }
}

/** Things on a scale, each with a real-size range (C1-19): [picture, name, low, high]. */
export type Thing = [string, string, number, number];
/** On the 0–500 gram scale. Two heavier things and a higher book floor spread the "last label" answers (round 2, C2-32). */
export const LIGHT_THINGS: Thing[] = [
  ["🍎", "an apple", 150, 250],
  ["🍌", "a banana", 110, 200],
  ["🍊", "an orange", 150, 250],
  ["🧸", "a toy bear", 150, 400],
  ["📕", "a book", 250, 490],
  ["👟", "a shoe", 250, 450],
  ["🥫", "a can of beans", 300, 480],
];
/** On the 0–20 kilogram scale. */
export const HEAVY_20: Thing[] = [
  ["🎃", "a pumpkin", 6, 19],
  ["🍉", "a watermelon", 6, 14],
  ["🎒", "a backpack", 6, 14],
];
/** On the 0–50 kilogram scale. */
export const HEAVY_50: Thing[] = [
  ["🐶", "a dog", 11, 45],
  ["🐐", "a goat", 21, 49],
  ["🧒", "a child", 21, 45],
];

/** Equal-groups facts students know (Mr. Lee's Multiplication answer 4 A): 2, 3, 4, 5, 10 up to 10 groups; 6–9 up to 3 groups. */
export function groupFact(): [number, number] {
  if (Math.random() < 0.75) return [rnd(2, 10), pick([2, 3, 4, 5, 10])];
  return [rnd(2, 3), rnd(6, 9)];
}

/** Sharing (pour 1 in each jug, count by the number of jugs): the jugs are a count students know,
 *  2, 3, 4, 5 or 10, and each jug gets 2–10 (C1-05; Mr. Lee's skip-count rule). */
/** Compare pairs (C1-04) with sensible amounts for each thing (C1-19): [name, icon], bigger first. */
export interface ComparePair {
  big: [string, string];
  small: [string, string];
  mass: boolean;
  b: [number, number];
  s: [number, number];
}
export const COMPARE_PAIRS: ComparePair[] = [
  { big: ["the dog", "🐶"], small: ["the cat", "🐱"], mass: true, b: [20, 45], s: [3, 8] },
  // Real sizes (round 2, E2-40): a box of books 20–35 kg, a big pumpkin 15–30 kg, a bucket 5–10 liters.
  { big: ["the box of books", "📦"], small: ["the bag of rice", "🍚"], mass: true, b: [20, 35], s: [5, 12] },
  { big: ["the pumpkin", "🎃"], small: ["the watermelon", "🍉"], mass: true, b: [15, 30], s: [4, 10] },
  { big: ["the fish tank", "🐠"], small: ["the bucket", BUCKET], mass: false, b: [40, 95], s: [5, 10] },
  { big: ["the water tank", "🚰"], small: ["the big jug", JUG], mass: false, b: [60, 95], s: [4, 10] },
];
/** Two amounts for a pair: at least 8 apart, and the difference is not a whole ten. */
export function compareAmounts(p: ComparePair): [number, number] {
  for (;;) {
    const big = rnd(p.b[0], p.b[1]);
    const small = rnd(p.s[0], p.s[1]);
    if (small <= big - 8 && (big - small) % 10 !== 0) return [big, small];
  }
}

export function shareFact(jugs: number[] = [2, 3, 4, 5, 10]): [number, number] {
  return [pick(jugs), rnd(2, 10)];
}

/** A length in fourths, not on a whole inch: 1 to 4 and 3 fourths. */
export const anyLength = () => {
  let q = rnd(5, 19);
  while (q % 4 === 0) q = rnd(5, 19);
  return q;
};
