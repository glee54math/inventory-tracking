import type { ReactNode } from "react";
import { shuffle } from "../../../shared/lib/math";
import type { ChoiceStep, TestQuestion } from "../../../shared/engine/types";
import { questionKey } from "../../../shared/engine/noRepeat";

/*
 * Test helpers (copied from MG7 Quadrilaterals units/testKit.ts, not
 * imported across labs). No repeated questions in one sitting: a question
 * whose key is already used is drawn again; `keyed` sets a key by hand. Yes /
 * No slots are drawn once per sitting, half Yes, so Yes is 40-60% of them.
 */

export { keyed, questionKey } from "../../../shared/engine/noRepeat";

export interface Sitting {
  /** Yes / No slot i (half of the slots are Yes, drawn again each sitting). */
  yes: (i: number) => boolean;
  /** Answers used in this sitting by slots that must not share one (round 2, C2-08; reset each sitting). */
  taken: Set<string>;
}

/** A Test's question makers, with no repeats in a sitting. `yesSlots`: how many Yes / No slots. */
export function distinctTest(gens: ((s: Sitting) => TestQuestion[])[], yesSlots = 0): (() => TestQuestion[])[] {
  let used = new Set<string>();
  let order: boolean[] = [];
  const s: Sitting = { yes: (i) => order[i], taken: new Set() };
  return gens.map((g, i) => () => {
    if (i === 0) {
      used = new Set();
      s.taken = new Set();
      // Round 2 (C2-08): with an odd number of slots the extra one is Yes or No by chance, so each
      // slot is Yes half the time over sittings (a sitting stays 40-60% Yes).
      const yesCount = Math.floor(yesSlots / 2) + (yesSlots % 2 === 1 && Math.random() < 0.5 ? 1 : 0);
      order = shuffle(Array.from({ length: yesSlots }, (_, k) => k < yesCount));
    }
    let qs = g(s);
    for (let k = 0; k < 200 && qs.some((q) => used.has(questionKey(q))); k++) qs = g(s);
    qs.forEach((q) => used.add(questionKey(q)));
    return qs;
  });
}

/**
 * Yes first, No second, as plain buttons (round 2, E2-25): a button with a
 * `display` gets its own spoken text and the reader runs the two together
 * ("Yes No"); a plain button is read with a stop after it ("Yes. No.").
 */
const yesNo = (base: Omit<ChoiceStep, "kind" | "choices" | "correct" | "display">, yes: boolean): ChoiceStep => ({ ...base, kind: "choice", choices: ["Yes", "No"], correct: yes ? 0 : 1 });

/** A Yes / No step (Yes first, always). */
export const yesNoStep = (yes: boolean, prompt: string, explain = "", hint = ""): ChoiceStep => yesNo({ prompt, hint, explain }, yes);

/**
 * A Practice Yes / No step (Yes first) with a reason for the wrong button
 * (round 1, C1-11: a wrong tap says why and its show-it plays; same question).
 */
export const ynStep = (yes: boolean, base: Omit<ChoiceStep, "kind" | "choices" | "correct" | "display" | "why">, wrong: string): ChoiceStep => ({
  ...yesNo(base, yes),
  why: { [yes ? 1 : 0]: wrong },
});

/** Wrong-choice reasons by the choice's text (choices are shuffled). */
export const whyBy = (step: ChoiceStep, reason: (label: string) => string | undefined): ChoiceStep => {
  const why: Record<number, string> = {};
  step.choices.forEach((c, i) => {
    const r = i === step.correct ? undefined : reason(c);
    if (r) why[i] = r;
  });
  return { ...step, why };
};

/** "a" or "an" for the next word. */
export const aAn = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

/**
 * A choice step whose buttons show nodes (e.g. side names the voice says
 * letter by letter, round 1, E1-02); the choice text stays plain.
 */
export const namedChoice = (base: Omit<ChoiceStep, "kind" | "choices" | "correct" | "display" | "why">, correct: string, distractors: string[], show: (s: string) => ReactNode): ChoiceStep => {
  const all = shuffle([correct, ...distractors.filter((d) => d !== correct)]);
  return { ...base, kind: "choice", choices: all, display: all.map(show), correct: all.indexOf(correct) };
};
