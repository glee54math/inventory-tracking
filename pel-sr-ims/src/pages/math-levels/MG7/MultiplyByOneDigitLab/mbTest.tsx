import type { BoardCell, TestQuestion } from "../../shared/engine/types";
import { LinesBoard, lineCells, type WrittenLine } from "../../shared/components/StepLines";
import { BoxBoard, HeadBoard, StackBoard, answerCells, box, boxCells, lineText, linesTestQuestion, tagQ } from "./mbKit";
import { placeWord, work } from "./mbLogic";

/*
 * MG7 Multiplying Bigger Numbers: Test questions the unit Tests and the
 * Module Test share (2026-12-11). Plain: no place colors, no Key Idea, no
 * hints, no carry boxes (Tests may ask for every practiced step).
 */

type Diff = TestQuestion["difficulty"];
const plain = (cs: BoardCell[]) => cs.map((c) => ({ ...c, tone: undefined }));

/** The full written steps, all blanks (Units 1–2, 12A). */
export const linesQ = (n: number, m: number, d: Diff): TestQuestion[] => tagQ([linesTestQuestion(n, m, d)], { n, m });

/** The box: each part, then the sum. */
export function boxQ(n: number, m: number, d: Diff): TestQuestion[] {
  const { partCells, sumCells } = boxCells(n, m);
  const cells = plain([...partCells.filter((c): c is BoardCell => !!c), ...sumCells]);
  return tagQ([
    {
      visual: null,
      difficulty: d,
      step: {
        kind: "cells",
        prompt: `${n} × ${m} with the box. Fill in each part, then add the parts.`,
        hint: "",
        explain: `${n} × ${m} = ${n * m}.`,
        cells,
        board: (cell) => <BoxBoard n={n} m={m} cell={cell} plain />,
        answerLabel: `${sumCells
          .slice(0, -1)
          .map((c) => c.answer)
          .join(" + ")} = ${n * m}`,
      },
    },
  ], { n, m });
}

/** Stacked, answer row only (Unit 3 Tests). Round 2, C2-08: one more box than n's digits; the leading one may stay empty. */
export function stackQ(n: number, m: number, d: Diff): TestQuestion[] {
  return tagQ([
    {
      visual: null,
      difficulty: d,
      step: {
        kind: "cells",
        prompt: `${n} × ${m}, stacked. Write the answer.`,
        hint: "",
        explain: `${n} × ${m} = ${n * m}.`,
        cells: plain(answerCells(n, m)),
        board: (cell) => <StackBoard n={n} m={m} cell={cell} carry="none" plain />,
        answerLabel: String(n * m),
        inputText: (inputs) => inputs.slice().reverse().join("").replace(/^0+(?=\d)/, "") || "(blank)",
      },
    },
  ], { n, m });
}

/** In your head: one answer box for the whole number (Unit 4 Tests, 6A; round 2, C2-08). */
export function headQ(n: number, m: number, d: Diff): TestQuestion[] {
  return tagQ([
    {
      visual: null,
      difficulty: d,
      step: {
        kind: "cells",
        prompt: `In your head: ${n} × ${m}. Write the answer.`,
        hint: "",
        explain: `${n} × ${m} = ${n * m}.`,
        cells: [{ id: "ans", answer: n * m, digits: 5 }],
        board: (cell) => <HeadBoard n={n} m={m} cell={cell} cloud={null} plain one />,
        answerLabel: String(n * m),
      },
    },
  ], { n, m });
}

/** Just the answer. */
export function answerQ(n: number, m: number, d: Diff): TestQuestion[] {
  return tagQ([{ visual: null, difficulty: d, step: { kind: "number", prompt: `${n} × ${m} = ☐`, hint: "", explain: `${n} × ${m} = ${n * m}.`, answer: n * m } }], { n, m });
}

/** "Rewrite the ones" (or tens): ☐ tens + ☐ ones. */
export function rewriteQ(total: number, k: number, d: Diff): TestQuestion[] {
  const c = Math.floor(total / 10);
  const wr = total % 10;
  const line: WrittenLine = {
    label: `Rewrite the ${k === 0 ? "ones" : "tens"}.`,
    bits: [`${total} ${placeWord(k, total)} = `, box("rc", c), ` ${placeWord(k + 1, c)} + `, box("rw", wr), ` ${placeWord(k, wr)}`],
  };
  // Round 2, C2-09: tagged, so no other question in the sitting prints its answers or its total.
  return tagQ(
    [
      {
        visual: null,
        difficulty: d,
        step: { kind: "cells", prompt: `Rewrite ${total} ${placeWord(k, total)}.`, hint: "", explain: lineText(line), cells: lineCells(line), board: (cell) => <LinesBoard lines={[line]} cell={cell} />, answerLabel: lineText(line) },
      },
    ],
    { answers: [c, wr] }
  );
}

/**
 * "Ali says 26 × 4 = 84. Is Ali right?" then a follow-up (both parts must be
 * right). Round 1, C1-02: the follow-up never asks the claim's own number. A
 * wrong claim asks n × m; a right claim asks a step the claim does not print:
 * the tens carried from the ones ("carry", Units 1–3) or what you keep in your
 * head after the ones ("keep", Unit 4).
 */
export function claimQ(who: string, n: number, m: number, claim: number, d: Diff, rightAsk: "carry" | "keep" = "carry"): TestQuestion[] {
  const right = claim === n * m;
  const w0 = work(n, m)[0];
  const followUp = right
    ? rightAsk === "carry"
      ? { kind: "number" as const, prompt: `${n} × ${m}. Multiply the ones: ${w0.d} × ${m}. How many tens do you carry?`, hint: "", explain: `${w0.d} × ${m} = ${w0.prod}. Carry ${w0.carryOut}.`, answer: w0.carryOut }
      : { kind: "number" as const, prompt: `${n} × ${m} in your head. Start at the ones: ${w0.d} × ${m}. What do you keep in your head?`, hint: "", explain: `${w0.d} × ${m} = ${w0.prod}. Write ${w0.write}, keep ${w0.carryOut}.`, answer: w0.carryOut }
    : { kind: "number" as const, prompt: `What is ${n} × ${m}?`, hint: "", explain: `${n} × ${m} = ${n * m}.`, answer: n * m };
  return tagQ(
    [
      {
        visual: null,
        difficulty: d,
        step: { kind: "choice", prompt: `${who} says ${n} × ${m} = ${claim}. Is ${who} right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? "Yes." : "No." },
        followUp,
      },
    ],
    { n, m, answers: [followUp.answer] }
  );
}

/** The carry into the tens of n × m (for a "what do you carry" question). */
export const firstCarry = (n: number, m: number) => work(n, m)[0].carryOut;
