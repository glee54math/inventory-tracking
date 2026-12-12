import type { ReactNode } from "react";
import type { CellsStep } from "../../shared/engine/types";
import { lineCells } from "../../shared/components/StepLines";
import { eqBits, eqText, lineBoard, type Tok } from "./mcKit";
import { nOf, type Holder } from "./mcLogic";

/*
 * MG8 Multiplicative Comparison & Word Problems, Unit 4: remainder words and
 * boards (Practice and Tests share them; 2026-12-12). Mr. Lee 6C: "7 R 2" is
 * said "7 remainder 2"; R only in bare equations; story answers in words with
 * nouns; never "R 0" (no R box when nothing is left over).
 */

/** "47 ÷ 6 = 7 R 5", the R said "remainder". */
export function rText(n: number, d: number, q: number, r: number): ReactNode {
  return (
    <>
      {n} ÷ {d} = {q}
      {r > 0 && (
        <>
          {" "}
          <span data-tts-say="remainder">R</span> {r}
        </>
      )}
    </>
  );
}

/** The story's first sentences ("There are 47 eggs. 6 eggs fit in each carton."). */
export const remStory = (n: number, d: number, h: Holder) => `There are ${nOf(n, h.one, h.many)}. ${d} ${h.many} ${h.verb} ${h.inEach}.`;

/**
 * The questions a remainder story can ask, with their answers. Round 1, L1
 * (E1-01): "so every egg has a spot", never "for every egg" (after a number
 * that reads as a rate). `every`: bold and underlined in Practice (note u4).
 */
export function remQuestions(q: number, r: number, d: number, h: Holder, every: ReactNode = "every") {
  return {
    full: { text: `How many ${h.boxes} are full?`, node: <>How many {h.boxes} are full?</>, answer: q },
    needed: {
      text: `How many ${h.boxes} do we need so every ${h.one} has ${h.spot}?`,
      node: (
        <>
          How many {h.boxes} do we need so {every} {h.one} has {h.spot}?
        </>
      ),
      answer: r > 0 ? q + 1 : q,
    },
    left: { text: `How many ${h.many} are left over?`, node: <>How many {h.many} are left over?</>, answer: r },
    fill: { text: `How many more ${h.many} would fill one more ${h.box}?`, node: <>How many more {h.many} would fill one more {h.box}?</>, answer: d - r },
  };
}

/** A story answer in words (round 1, E1-31: Test review lines keep their nouns). */
export function answerWords(kind: "full" | "needed" | "left" | "fill", a: number, h: Holder): string {
  if (kind === "full") return `${nOf(a, h.box, h.boxes)} ${a === 1 ? "is" : "are"} full.`;
  if (kind === "needed") return `We need ${nOf(a, h.box, h.boxes)}.`;
  if (kind === "left") return `${nOf(a, h.one, h.many)} ${a === 1 ? "is" : "are"} left over.`;
  return `${a} more ${a === 1 ? h.one : h.many} would fill one more ${h.box}.`;
}

/** The divide line: "n ÷ d = ☐ R ☐" (one box when nothing is left over). */
export function divideToks(n: number, d: number, q: number, r: number): Tok[] {
  return r > 0 ? [{ given: n }, "÷", { given: d }, "=", q, "R", r] : [{ given: n }, "÷", { given: d }, "=", q];
}

/** A Test's bare division (answer boxes only). */
export function divideTestStep(n: number, d: number, q: number, r: number): CellsStep {
  const toks = divideToks(n, d, q, r);
  const bits = eqBits(toks, "t", { signs: "print", digits: 2 });
  return {
    kind: "cells",
    // Round 1, C1-16: one prompt whether or not something is left over.
    prompt: "Divide. Write the answer.",
    hint: "",
    explain: rText(n, d, q, r),
    cells: lineCells({ label: "", bits }),
    board: lineBoard(bits),
    answerLabel: eqText(toks),
  };
}
