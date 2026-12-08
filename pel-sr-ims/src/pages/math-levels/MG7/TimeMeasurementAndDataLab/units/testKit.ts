import { shuffle } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import { nodeText, questionKey } from "../../../shared/engine/noRepeat";

/*
 * Test sittings for this lab (the same shape as MG6 Fractions Foundations'
 * lab-local testKit.ts; one lab never imports another's files).
 *   - No repeated question in a sitting (the shared engine's `questionKey`).
 *   - Yes / No slots are drawn once per sitting, half of them Yes, so a Test
 *     can not be passed by always tapping one button.
 *   - Round 6 (C6-08, C6-15, C6-17): a trip is one question whatever the name
 *     in it ("Sam goes … from 4:35 to 5:55" = "Mia goes … from 4:35 to 5:55"):
 *     the first two clock times printed in a question are its trip key. And a
 *     clock-time answer is never printed in another question of the sitting
 *     (a question is drawn again if its answer is printed earlier, or if it
 *     prints an earlier question's answer).
 *   - Round 7 (C7-02, lead's call: target 0%): the same for "how many minutes"
 *     answers. A typed number answer to a question that asks in minutes is
 *     never an "N minutes" length printed in another question of the sitting
 *     (either order). Only "N minutes" lengths are tracked, so the other units'
 *     counts (liters, kilograms, dots) never make a sitting redraw.
 *   - Round 8 (C8-05): a follow-up's clock-time answer ("What time is it?"
 *     after "Is it past 2 o'clock?") is tracked the same way.
 */

const TIME_RE = /\b\d{1,2}:\d{2}\b/g;

/** The clock times a question prints (its prompt and its follow-up's prompt). */
function timesIn(q: TestQuestion): string[] {
  const words = `${nodeText(q.step.prompt)} ${q.followUp ? nodeText(q.followUp.prompt) : ""}`;
  return words.match(TIME_RE) ?? [];
}

/** The trip key ("trip|4:35|5:55"), or null when a question prints fewer than two times. */
function tripKey(q: TestQuestion): string | null {
  const t = timesIn(q);
  return t.length >= 2 ? `trip|${t[0]}|${t[1]}` : null;
}

const MIN_RE = /\b(\d+) minutes?\b/g;

/** The "N minutes" lengths a question prints (its prompt and its follow-up's prompt). */
function minutesIn(q: TestQuestion): string[] {
  const words = `${nodeText(q.step.prompt)} ${q.followUp ? nodeText(q.followUp.prompt) : ""}`;
  return Array.from(words.matchAll(MIN_RE), (m) => m[1]);
}

/** The typed number answers of the parts that ask in minutes ("How many minutes …?"), as strings. */
function minutesAnswers(q: TestQuestion): string[] {
  return [q.step, q.followUp].flatMap((st) => {
    const x = st as unknown as { kind?: string; answer?: unknown; prompt?: unknown } | undefined;
    return x && x.kind === "number" && typeof x.answer === "number" && /\bminutes\b/i.test(nodeText(x.prompt as Parameters<typeof nodeText>[0])) ? [String(x.answer)] : [];
  });
}

/** The clock-time answers ("7:56") of a question's parts: its step and its follow-up (round 8, C8-05). */
function timeAnswers(q: TestQuestion): string[] {
  return [q.step, q.followUp].flatMap((x) => {
    const st = x as unknown as { kind?: string; frame?: string[]; answerLabel?: string } | undefined;
    return st && st.kind === "ratio" && st.frame?.[1] === ":" && st.answerLabel ? [st.answerLabel] : [];
  });
}

export interface Sitting {
  /** Yes / No slot i (half of the slots are Yes, drawn again each sitting). */
  yes: (i: number) => boolean;
}

/** A Test's question makers, with no repeats in a sitting. `yesSlots`: how many Yes / No slots. */
export function distinctTest(gens: ((s: Sitting) => TestQuestion[])[], yesSlots = 0): (() => TestQuestion[])[] {
  let used = new Set<string>();
  let printed = new Set<string>();
  let answers = new Set<string>();
  let printedMin = new Set<string>();
  let minAnswers = new Set<string>();
  let order: boolean[] = [];
  const s: Sitting = { yes: (i) => order[i] };
  return gens.map((g, i) => () => {
    if (i === 0) {
      used = new Set();
      printed = new Set();
      answers = new Set();
      printedMin = new Set();
      minAnswers = new Set();
      order = shuffle(Array.from({ length: yesSlots }, (_, k) => k < yesSlots / 2));
    }
    const clash = (q: TestQuestion) => {
      const trip = tripKey(q);
      const ans = timeAnswers(q);
      const mins = minutesIn(q);
      const minAns = minutesAnswers(q);
      return (
        used.has(questionKey(q)) ||
        (trip !== null && used.has(trip)) ||
        ans.some((a) => printed.has(a)) ||
        timesIn(q).some((t) => answers.has(t)) ||
        // C7-02: a minutes answer printed elsewhere (earlier or in its own question), or an earlier minutes answer printed here.
        minAns.some((a) => printedMin.has(a) || mins.includes(a)) ||
        mins.some((m) => minAnswers.has(m))
      );
    };
    let qs = g(s);
    for (let k = 0; k < 200 && qs.some(clash); k++) qs = g(s);
    qs.forEach((q) => {
      used.add(questionKey(q));
      const trip = tripKey(q);
      if (trip) used.add(trip);
      timeAnswers(q).forEach((a) => answers.add(a));
      timesIn(q).forEach((t) => printed.add(t));
      minutesAnswers(q).forEach((a) => minAnswers.add(a));
      minutesIn(q).forEach((m) => printedMin.add(m));
    });
    return qs;
  });
}
