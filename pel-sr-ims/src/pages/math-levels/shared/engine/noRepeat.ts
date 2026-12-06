import { isValidElement, type ReactNode } from "react";
import type { TestQuestion } from "./types";

/*
 * No repeated Test questions in one sitting (Mr. Lee 2026-12-05, rule page
 * AllLabs_RuleProposals_2026-12-05 Q5: "Yes, shared engine"; all labs).
 * Started as MG6 Fractions Foundations' `units/testKit.ts` (round 1, C1-07).
 *
 *   - UnitTestView draws a sitting's questions in order and keeps a "used" set.
 *     A question whose key is already used is drawn again (up to REDRAWS times;
 *     after that it is kept, so a Test with very few possible questions still
 *     fills up).
 *   - The key is the step kind, the prompt's words and numbers, the answer, and
 *     (only when the words carry no number) the picture's plain props, so two
 *     pictures with the same words but different numbers are different
 *     questions, while "What is 9 × 9?" with two layouts is a repeat.
 *   - A lab can set its own key with `keyed` (e.g. a sorted pair, so "1/3 ? 1/6"
 *     and "1/6 ? 1/3" count as the same question).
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

/** A picture's plain props (numbers, strings, booleans, and arrays/objects of them), a few levels deep. */
function propsSig(v: unknown, depth = 0): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "number" || typeof v === "string" || typeof v === "boolean") return String(v);
  if (depth > 3) return "";
  if (Array.isArray(v)) return `[${v.map((x) => propsSig(x, depth + 1)).join(",")}]`;
  if (isValidElement(v)) return propsSig(v.props, depth + 1);
  if (typeof v === "object") {
    return `{${Object.entries(v as Record<string, unknown>)
      .filter(([k, x]) => k !== "children" && typeof x !== "function")
      .map(([k, x]) => `${k}:${propsSig(x, depth + 1)}`)
      .join(",")}}`;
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
  // The picture counts only when the words carry no number (then the picture IS the question).
  // A prompt with its numbers in it ("What is 9 × 9?") is the same question whatever the
  // picture's layout (MG7 Module Test, 2026-12-05).
  const words = nodeText(st.prompt);
  const pic = /\d/.test(words) ? "" : propsSig(q.visual);
  return `${st.kind}|${words}|${ans}|${pic}`;
}

const REDRAWS = 40;

/** A sitting's questions from a Test's makers, with no repeated question (see above). */
export function drawDistinct(makers: (() => TestQuestion[])[]): TestQuestion[] {
  const used = new Set<string>();
  const out: TestQuestion[] = [];
  for (const make of makers) {
    let qs = make();
    for (let k = 0; k < REDRAWS && qs.some((q) => used.has(questionKey(q))); k++) qs = make();
    qs.forEach((q) => used.add(questionKey(q)));
    out.push(...qs);
  }
  return out;
}
