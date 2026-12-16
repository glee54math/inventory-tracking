import type { ReactNode } from "react";
import type { SentenceBlank, SentenceStep } from "../engine/types";

/*
 * The groups sentence typed in place, on ONE horizontal line (Mr. Lee 2026-12-09/10,
 * MG7 Division: "56 = 5 groups of 7 + ☐ groups of 7 = ☐ groups of 7"; never stacked).
 * Moved here 2026-12-13 from MG7 DivisionAndWordProblemsLab/dwKit.tsx (unchanged)
 * for its 2nd user, MG8 Factors, Multiples & Patterns ("91 = 10 groups of 7 + ☐
 * groups of 7 = ☐ groups of 7"). MG7 Division re-exports it from dwKit.
 */

/**
 * A sentence frame with number blanks typed in place (Mr. Lee 2026-12-09, Division Facts:
 * "56 = 5 groups of 7 + ☐ groups of 7 = ☐ groups of 7"). `segs`: text, printed numbers,
 * and `{ blank: answer }`; 2 or more blanks. `diagnose` gets the typed numbers in order
 * (null when a box is not a number).
 */
export type FrameSeg = string | number | { blank: number };
export function fillIn(prompt: ReactNode, segs: FrameSeg[], o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; diagnose?: (typed: (number | null)[]) => string | null; accept?: (typed: (number | null)[]) => boolean }): SentenceStep {
  const texts: string[] = [""];
  const blanks: SentenceBlank[] = [];
  for (const g of segs) {
    if (typeof g === "object") {
      blanks.push({ kind: "number", answer: g.blank });
      texts.push("");
    } else texts[texts.length - 1] += String(g);
  }
  if (blanks.length < 2) throw new Error("fillIn needs 2 or more blanks");
  return {
    kind: "sentence",
    prompt,
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    parts: [texts[0], texts[1], texts[2]],
    blanks: [blanks[0], blanks[1]],
    more: blanks.slice(2).map((b, i) => ({ blank: b, after: texts[3 + i] })),
    // Round 4 (C4-06): narrow boxes. Mr. Lee 2026-12-10 (rule page Q3 note): ONE horizontal
    // line, never stacked; the problem gets the full-width column (StepProblem `has-eq-step`).
    layout: "terms",
    // Round 6 (E6-64): the answer chip / "Correct answer:" line says "1 group of 4".
    answerLabel: frameText(segs, true),
    diagnose: o.diagnose ? (vals) => o.diagnose!(vals.map((v) => (/^\s*\d+\s*$/.test(v ?? "") ? Number(v) : null))) : undefined,
    // Optional (MG8 Factors, Multiples & Patterns, 2026-12-13; additive): another true filling
    // (a factor pair in the other order). Frames without it grade as before.
    accept: o.accept ? (vals) => o.accept!(vals.map((v) => (/^\s*\d+\s*$/.test(v ?? "") ? Number(v) : null))) : undefined,
  };
}

/**
 * The printed words of a frame, blanks as ☐ (Test prompts, explains), or written
 * filled in (`fill`: answer chip, Test review). The frame's words already agree
 * with each number, blank or not ("☐ group of 4" / "1 group of 4"; Mr. Lee
 * 2026-12-10, rule page Q1, undoing round 5 C5-01).
 */
export const frameText = (segs: FrameSeg[], fill = false) => segs.map((g) => (typeof g === "object" ? (fill ? String(g.blank) : "☐") : String(g))).join("");

