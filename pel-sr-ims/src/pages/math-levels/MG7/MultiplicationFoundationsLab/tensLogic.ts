import { randInt } from "../../shared/lib/math";

/*
 * MG7 Multiplication Foundations, Unit 6 "Multiplying by Tens" (3.NBT.3): the
 * math behind its pictures, Check, Practice and Test. The unit moved here from
 * MG6 Place Value & Fluency on 2026-12-05 (Mr. Lee, rule page
 * AllLabs_RuleProposals_2026-12-05 Q3: "Move it to the end of MG7", because ×
 * and the times facts are taught in this lab). Copied from that lab's
 * logic.ts (labs never import across labs). Plain math only: the Test files
 * import this too.
 */

export const hundredsW = (n: number) => (n === 1 ? "1 hundred" : `${n} hundreds`);
export const tensW = (n: number) => (n === 1 ? "1 ten" : `${n} tens`);
export const onesW = (n: number) => (n === 1 ? "1 one" : `${n} ones`);

/** "4 hundreds, 6 tens and 7 ones" with the 0 places left out ("6 tens and 7 ones"; 0 → "0"). */
export function placesW(h: number, t: number, o: number): string {
  const parts = [h ? hundredsW(h) : "", t ? tensW(t) : "", o ? onesW(o) : ""].filter(Boolean);
  if (parts.length === 0) return "0";
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

/** Both numbers 6 or more: the hardest facts. */
export const isHardFact = (a: number, m: number) => a >= 6 && m >= 6;

export type MultKind = "byTen" | "easyFact" | "hardFact" | "zeroFact";

/** [groups, tens in each group]. easyFact never ends in 0 (those are zeroFact: 5 × 60 = 300). */
export function drawMult(kind: MultKind): [number, number] {
  for (;;) {
    const a = randInt(2, 9);
    if (kind === "byTen") return [a, 1];
    const m = kind === "hardFact" ? randInt(6, 9) : randInt(2, 9);
    if (kind === "hardFact") return [randInt(6, 9), m];
    const f = a * m;
    if (kind === "zeroFact") {
      if (f % 10 === 0) return [a, m];
      continue;
    }
    if (f % 10 === 0 || isHardFact(a, m)) continue;
    return [a, m];
  }
}

/** g × ☐ = total, with total = g × m tens (☐ = m × 10). At most 45 tens, so the sharing picture fits. */
export function drawReverse(): { g: number; m: number; total: number } {
  for (;;) {
    const g = randInt(2, 6);
    const m = randInt(2, 9);
    if (g * m > 45) continue;
    return { g, m, total: g * m * 10 };
  }
}

/**
 * Wrap a Test's question list so no prompt shows twice in one sitting (kept
 * from MG6; the shared engine also redraws repeats now, shared/engine/noRepeat.ts).
 * The engine calls the list in order once per sitting, so the first question
 * starts a fresh set; a question whose prompt was already used draws again
 * (up to 30 times).
 */
export function distinct<Q extends { step: { prompt: unknown } }>(gens: (() => Q[])[]): (() => Q[])[] {
  let used = new Set<string>();
  return gens.map((g, i) => () => {
    if (i === 0) used = new Set();
    let qs = g();
    for (let k = 0; k < 30 && qs.some((q) => used.has(String(q.step.prompt))); k++) qs = g();
    qs.forEach((q) => used.add(String(q.step.prompt)));
    return qs;
  });
}
