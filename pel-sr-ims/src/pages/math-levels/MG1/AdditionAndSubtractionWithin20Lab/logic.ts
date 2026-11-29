import { shuffle } from "../../shared/lib/math";

// Pure decomposition helpers shared between a unit's diagram-render logic and
// its step-checking/answer logic, so the picture and the grading can never
// silently drift apart (see MATH_TSX_STYLE_GUIDE.txt / this lab's own Explore
// sections, which compute the SAME intermediate state they draw).

/**
 * Make-ten breakdown for `a + b`, where `a` is the near-ten addend (8 or 9
 * for Unit 2's small-gap bucket, 6 or 7 for its larger-gap bucket). Breaks
 * `b` into exactly enough to fill `a` up to 10 (`addToA`), plus whatever's
 * left over (`remainder`) — e.g. 9 + 4: gap is 1, so addToA = 1, remainder =
 * 3, and the final answer is ten + remainder = 13. Works the same way
 * regardless of how big the gap is, which is what makes it reusable across
 * both of Unit 2's addition buckets.
 */
export function makeTenBreakdown(a: number, b: number): { gap: number; addToA: number; remainder: number; ten: number; total: number } {
  const gap = Math.max(0, 10 - a);
  const addToA = Math.min(gap, b);
  const remainder = b - addToA;
  return { gap, addToA, remainder, ten: a + addToA, total: a + b };
}

/**
 * "Think addition back through ten" breakdown for `start - sub` (start is
 * 11-19, so it always has a ten to bridge through): first subtract just
 * enough to land exactly on the ten below `start` (`toTen`), then subtract
 * whatever's left (`remainder`) — e.g. 13 - 5: toTen = 3 (13 - 3 = 10),
 * remainder = 2, final answer = 10 - 2 = 8.
 */
export function subtractThroughTenBreakdown(start: number, sub: number): { toTen: number; remainder: number; ten: number; total: number } {
  const distanceToTen = start % 10 === 0 ? 10 : start % 10;
  const toTen = Math.min(distanceToTen, sub);
  const remainder = sub - toTen;
  const ten = start - toTen;
  return { toTen, remainder, ten, total: start - sub };
}

/** A number sentence with one box, and the number the box stands for. */
export interface BoxSentence {
  text: string;
  box: number;
}

/** Every "x + y = ☐" / "☐ − x = y" / "x + ☐ = y" sentence that can be made from two numbers. */
export function sentencesFrom(p: number, q: number): BoxSentence[] {
  const out: BoxSentence[] = [];
  for (const [x, y] of [
    [p, q],
    [q, p],
  ]) {
    out.push({ text: `${x} + ${y} = ☐`, box: x + y });
    out.push({ text: `${x} − ${y} = ☐`, box: x - y });
    out.push({ text: `☐ + ${x} = ${y}`, box: y - x });
    out.push({ text: `☐ − ${x} = ${y}`, box: y + x });
    out.push({ text: `${x} + ☐ = ${y}`, box: y - x });
    out.push({ text: `${x} − ☐ = ${y}`, box: x - y });
  }
  return out.filter((s, i) => out.findIndex((t) => t.text === s.text) === i);
}

/** The same sentence with + and − swapped (the "keyword" mistake: adding a take-away story). */
const flipSign = (text: string) => text.replace(/[+−]/, (op) => (op === "+" ? "−" : "+"));

/**
 * "Which one matches the story?": the story's own sentence (`correct`, made
 * from the two numbers the story gives, `p` and `q`) plus two wrong ones
 * made from the same numbers. A wrong one never stands for the answer (so it
 * is false for this story, not just "another way") and never needs a number
 * below 0. The same sentence with the other sign is always one of them when
 * it qualifies — the keyword trap.
 */
export function storySentenceChoices(p: number, q: number, correct: string, answer: number): string[] {
  const wrong = sentencesFrom(p, q).filter((s) => s.box !== answer && s.box >= 0 && s.text !== correct);
  const flipped = wrong.find((s) => s.text === flipSign(correct));
  const rest = shuffle(wrong.filter((s) => s !== flipped));
  return [...(flipped ? [flipped] : []), ...rest].slice(0, 2).map((s) => s.text);
}

/** "9, 10, 11" — the numbers you say counting from `from` to `to` (on or back). */
export function countWords(from: number, to: number): string {
  const dir = to > from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) }, (_, k) => from + (k + 1) * dir).join(", ");
}

/** "1 extra" / "4 extras" (u456 E2-01: a count of one is singular). */
export const extrasWord = (n: number) => (n === 1 ? "extra" : "extras");

/**
 * How help takes away `b` from `a` (MG1 u456 C1-02, C2-01 "Pick the shorter
 * count"): one rule for every subtraction hint / Show me in Units 4–6, and
 * the picture that acts it out (diagrams/JoinAnimations `TakeAwayHelp`).
 * No way counts more numbers than another taught way would.
 *   - "zero": take away 0.
 *   - "back": take away 1–3 → count back.
 *   - "all":  take them all away (4 or more, 0 left): nothing to count.
 *   - "tens": 10 or more are left → keep the ten, take b from the ones.
 *   - "up":   b is at least what is left (b ≥ a − b) → start at b, count on
 *             to a (the count is a − b, never more than b). Also 9 − 4 and
 *             10 − 4 (within 10, no ten to get to).
 *   - "down": a is past 10 and b crosses the ten → take away the ones to get
 *             to 10, then take away the rest (13 − 4 = 13 − 3 − 1; 1.OA.6).
 */
export type TakeWay = "zero" | "all" | "back" | "up" | "tens" | "down";
export function takeAwayWay(a: number, b: number): TakeWay {
  if (b <= 0) return "zero";
  if (b <= 3) return "back";
  if (a === b) return "all";
  const r = a - b;
  if (r >= 10) return "tens";
  if (b >= r) return "up";
  if (a > 10) return "down";
  return "up";
}

/** The hint and Show me line for a − b, by takeAwayWay. */
export function takeAwayHelp(a: number, b: number): { way: TakeWay; hint: string; showMe: string } {
  const r = a - b;
  const way = takeAwayWay(a, b);
  if (way === "zero") return { way, hint: "Take away 0. What is left?", showMe: `Take away 0. All ${a} are left.` };
  if (way === "all") return { way, hint: `Take away all ${a}. What is left?`, showMe: `Take away all ${a}. 0 are left.` };
  if (way === "back") return { way, hint: `Start at ${a}. Count back ${b}.`, showMe: `Start at ${a}. Count back ${b}: ${countWords(a, r)}.` };
  if (way === "up") return { way, hint: `Start at ${b}. Count on to ${a}.`, showMe: `Start at ${b}. Count on to ${a}: ${countWords(b, a)}. That is ${r}.` };
  if (way === "down") {
    const ones = a - 10;
    const rest = b - ones;
    return { way, hint: `Take away ${ones} to get to 10. Then take away ${rest} more.`, showMe: `${a} − ${ones} = 10. 10 − ${rest} = ${r}.` };
  }
  // Keep the ten (E2-07: say what the ones are taken from; at 20 there are two tens).
  const onesLeft = r === 10 ? "That is 10." : `Count on from 10: ${countWords(10, r)}. That is ${r}.`;
  if (a === 20) return { way, hint: `20 is 10 and 10. Keep one ten. Take ${b} from the other.`, showMe: `Keep one ten. Take ${b} from the other. ${onesLeft}` };
  return { way, hint: `${a} is 10 and ${a - 10}. Keep the ten. Take ${b} from the ${a - 10}.`, showMe: `Keep the ten. Take ${b} from the ${a - 10}. ${onesLeft}` };
}
