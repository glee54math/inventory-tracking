import { isValidElement, type ReactNode } from "react";
import { shuffle } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";

/*
 * No repeated Test questions in one sitting (round 1 fix C1-07, 2026-12-05;
 * builder "No repeated questions" + "the same pair in the other order is a
 * repeat"). The idea is copied from the Place Value lab's `distinct()`
 * (MG6/PlaceValueAndFluencyTo1000Lab/logic.ts), not imported across labs.
 *
 *   - Each sitting keeps a "used" set. A question whose key is already used is
 *     drawn again (the sitting starts when question 0 is drawn).
 *   - The key is the prompt's words and numbers plus the answer. A sign pick
 *     or any pair question can set its own key with `keyed` (sorted, so
 *     "1/3 ? 1/6" and "1/6 ? 1/3" clash).
 *   - Yes / No slots are drawn once per sitting (half Yes), so a redraw keeps
 *     the slot's answer.
 */

/** The words and numbers a node shows (a stacked fraction reads "n/d"). */
export function nodeText(n: ReactNode): string {
  if (n === null || n === undefined || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(nodeText).join("");
  if (isValidElement(n)) {
    const p = n.props as { n?: unknown; d?: unknown; children?: ReactNode };
    if (p.n !== undefined && p.d !== undefined) return `${String(p.n)}/${String(p.d)}`;
    return nodeText(p.children);
  }
  return "";
}

const KEYS = new WeakMap<TestQuestion, string>();

/** Give questions their own repeat key (e.g. a sorted pair). */
export function keyed(qs: TestQuestion[], key: string): TestQuestion[] {
  qs.forEach((q) => KEYS.set(q, key));
  return qs;
}

/** A question's repeat key. */
export function questionKey(q: TestQuestion): string {
  const own = KEYS.get(q);
  if (own) return own;
  const st = q.step as unknown as { kind: string; prompt?: ReactNode; answer?: unknown; resultText?: string };
  const ans = st.answer !== undefined ? JSON.stringify(st.answer) : (st.resultText ?? "");
  return `${st.kind}|${nodeText(st.prompt)}|${ans}`;
}

/** An unordered pair of fractions, for sign picks and "same?" pairs. */
export const pairKey = (tag: string, a: [number, number], b: [number, number]) => {
  const [x, y] = [`${a[0]}/${a[1]}`, `${b[0]}/${b[1]}`].sort();
  return `${tag}:${x}|${y}`;
};

export interface Sitting {
  /** Yes / No slot i (half of the slots are Yes, drawn again each sitting). */
  yes: (i: number) => boolean;
}

/** A Test's question makers, with no repeats in a sitting. `yesSlots`: how many Yes / No slots. */
export function distinctTest(gens: ((s: Sitting) => TestQuestion[])[], yesSlots = 0): (() => TestQuestion[])[] {
  let used = new Set<string>();
  let order: boolean[] = [];
  const s: Sitting = { yes: (i) => order[i] };
  return gens.map((g, i) => () => {
    if (i === 0) {
      used = new Set();
      order = shuffle(Array.from({ length: yesSlots }, (_, k) => k < yesSlots / 2));
    }
    let qs = g(s);
    for (let k = 0; k < 200 && qs.some((q) => used.has(questionKey(q))); k++) qs = g(s);
    qs.forEach((q) => used.add(questionKey(q)));
    return qs;
  });
}
