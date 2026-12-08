import { shuffle } from "../../../shared/lib/math";
import { pictureChoice, type ChoiceStep, type TestQuestion } from "../../../shared/engine/types";
import { questionKey } from "../../../shared/engine/noRepeat";

/*
 * Test helpers (copied from MG6 Fractions Foundations' units/testKit.ts, not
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

/** A Yes / No step (Yes first, always). */
export const yesNoStep = (yes: boolean, prompt: string, explain = "", hint = ""): ChoiceStep =>
  pictureChoice(
    { prompt, hint, explain },
    [
      ["Yes", "Yes"],
      ["No", "No"],
    ],
    yes ? 0 : 1
  );
