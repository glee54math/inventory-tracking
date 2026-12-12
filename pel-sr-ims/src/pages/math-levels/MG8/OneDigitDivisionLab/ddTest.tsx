import type { Step, TestQuestion } from "../../shared/engine/types";
import { LinesBoard, lineCells, type WrittenLine } from "../../shared/components/StepLines";
import { tagQ } from "../../MG7/MultiplyByOneDigitLab/mbKit";
import { LadderBracket, answerPair, boxLines, enoughAsk, factLines, ladderStages, lineText, plainCells, plainLines, shareLines, storyPair, type AnsForm } from "./ddKit";
import { fillOf, fmtN, plural, type Thing, qr } from "./ddLogic";

/*
 * MG8 Dividing Bigger Numbers: Test questions the Unit Tests and the Module
 * Test share (2026-12-11). Plain: no place colors, no pictures, no hints, no
 * Key Idea. Lines questions show the full lines with their names (10A).
 * (tagQ / distinctQ are imported from MG7 Multiplying Bigger Numbers: one
 * real user each so far, so they stay there.)
 */

type Diff = TestQuestion["difficulty"];
const q_ = (n: number, d: number) => Math.floor(n / d);

/** A cells question over some written lines. */
function linesStep(prompt: string, lines: WrittenLine[], explain: string): Step {
  const plain = plainLines(lines);
  return {
    kind: "cells",
    prompt,
    hint: "",
    explain,
    cells: plain.flatMap(lineCells),
    board: (cell) => <LinesBoard lines={plain} cell={cell} />,
    answerLabel: plain.filter((l) => lineCells(l).length).map(lineText).join(" · "),
  };
}

/** Unit 1: the 4 lines (16A numbers). */
export function factLinesQ(n: number, d: number, form: AnsForm, diff: Diff): TestQuestion[] {
  const { lines } = factLines(n, d, { form });
  return tagQ([{ visual: null, difficulty: diff, step: linesStep(`${n} ÷ ${d}. Fill in the written steps.`, lines, `${n} ÷ ${d} = ${qr(q_(n, d), n % d)}.`) }], { n, m: d, answers: [q_(n, d)] });
}

/** Units 2–3: the share lines. `enough` (Unit 3, note u3): the Yes/No first, the lines as its follow-up. */
export function shareLinesQ(n: number, d: number, form: AnsForm, diff: Diff, enough = false): TestQuestion[] {
  const { lines } = shareLines(n, d, { form });
  const step = linesStep(`${fmtN(n)} ÷ ${d}. Fill in the written steps.`, lines, `${fmtN(n)} ÷ ${d} = ${qr(q_(n, d), n % d)}.`);
  if (!enough) return tagQ([{ visual: null, difficulty: diff, step }], { n, m: d, answers: [q_(n, d)] });
  const yes = Math.floor(n / 100) >= d;
  return tagQ(
    [
      {
        visual: null,
        difficulty: diff,
        step: { kind: "choice", prompt: enoughAsk(n, d), choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain: yes ? "Yes." : "No." },
        followUp: step,
      },
    ],
    { n, m: d, answers: [q_(n, d)] }
  );
}

/** Just the answer, in two boxes ("☐ R ☐" or "☐ with ☐ left over"); one box ("☐") with nothing left over (round 4). */
export function answerQ(n: number, d: number, form: AnsForm, diff: Diff): TestQuestion[] {
  const q = q_(n, d);
  const r = n % d;
  const step = answerPair(`${fmtN(n)} ÷ ${d} = `, q, r, form, { hint: "", explain: `${fmtN(n)} ÷ ${d} = ${qr(q, r)}.` });
  return tagQ([{ visual: null, difficulty: diff, step: { ...step, prompt: r === 0 ? `${fmtN(n)} ÷ ${d} = ☐` : `${fmtN(n)} ÷ ${d} = ☐ ${form === "R" ? "R ☐" : "with ☐ left over"}` } }], { n, m: d, answers: [q] });
}

/**
 * Unit 5: the bracket, answer boxes only (round 4, Mr. Lee S-1 2026-12-12; reverses round 1's C1-21):
 * no work boxes, only the digits on top (classic: only over the digits that get an answer, Q5) and the
 * R box when something is left over (never R 0). The shared ladder's board form, plain, no names.
 */
export function bracketQ(n: number, d: number, diff: Diff): TestQuestion[] {
  const q = q_(n, d);
  const r = n % d;
  const { stages } = ladderStages(n, d);
  const cells = plainCells(stages.filter((st) => st.kind === "q" || st.kind === "R").flatMap((st) => st.cells));
  const nq = cells.filter((c) => c.id !== "R").length;
  return tagQ(
    [
      {
        visual: null,
        difficulty: diff,
        step: {
          kind: "cells",
          // Round 4 review, E4-02: no "Use the bracket." (there are no work boxes to use).
          prompt: r ? `${fmtN(n)} ÷ ${d}. Write the answer on top of the bracket and the remainder after R.` : `${fmtN(n)} ÷ ${d}. Write the answer on top of the bracket.`,
          hint: "",
          explain: `${fmtN(n)} ÷ ${d} = ${qr(q, r)}.`,
          cells,
          board: (cell) => <LadderBracket n={n} d={d} cell={cell} names="off" plain answerOnly />,
          answerLabel: qr(q, r),
          // The digits on top as one number, then R.
          inputText: (inputs) => {
            const top = inputs.slice(0, nq).map((v) => (v ?? "").trim() || "_").join("");
            return r ? `${top} R ${(inputs[nq] ?? "").trim() || "_"}` : top;
          },
        },
      },
    ],
    { n, m: d, answers: [q] }
  );
}

/** Unit 4: the box with the biggest picks, as lines (no picture; the same lines as about half the Practice box draws). */
export function boxQ(n: number, d: number, form: AnsForm, diff: Diff): TestQuestion[] {
  const q = q_(n, d);
  const r = n % d;
  const { lines } = boxLines(n, d, form, { plain: true });
  return tagQ([{ visual: null, difficulty: diff, step: linesStep(`${n} ÷ ${d} with the box. Use the biggest tens number that fits.`, lines, `${n} ÷ ${d} = ${qr(q, r)}.`) }], { n, m: d, answers: [q] });
}

/**
 * A Unit 1 story (7A): "how many in each" or "how many groups", and how many left over. No printed
 * computation. Round 1, E1-08 / L6: the answer is two labeled boxes in words ("☐ bags filled. ☐
 * stickers left over."), never R.
 */
export function storyQ(n: number, d: number, who: string, th: Thing, kind: "each" | "groups", diff: Diff): TestQuestion[] {
  const q = q_(n, d);
  const r = n % d;
  // Round 4 (Mr. Lee 2026-12-12): with nothing left over the story doesn't ask about a left over (no 0 box).
  const ask =
    kind === "each"
      ? `${who} has ${n} ${th.many}. ${who} shares them equally ${th.prep === "on" ? "onto" : "into"} ${d} ${th.boxes}. How many ${th.many} go ${th.prep} each ${th.box}?${r ? " How many are left over?" : ""}`
      : `${who} has ${n} ${th.many}. ${who} puts ${d} ${th.prep} each ${th.box}. How many ${th.boxes} can ${who} ${fillOf(th)[0]}?${r ? ` How many ${th.many} are left over?` : ""}`;
  const got = `${plural(q, kind === "each" ? th.one : th.box, kind === "each" ? th.many : th.boxes)}${kind === "each" ? ` ${th.prep} each ${th.box}` : ` ${fillOf(th)[1]}`}`;
  const step = storyPair(th, kind, q, r, { hint: "", explain: r ? `${got}, ${plural(r, th.one, th.many)} left over.` : `${got}. Nothing is left over.` });
  return tagQ([{ visual: null, difficulty: diff, step: { ...step, prompt: ask } }], { n, m: d, answers: [q] });
}

/**
 * "Mia says … Is Mia right?" then a follow-up (both parts right). A follow-up never asks the claim's
 * own number. Round 1, C1-22: the follow-up's answer is tagged too, so no other question prints it.
 */
export function claimQ(who: string, n: number, d: number, claim: string, right: boolean, follow: Step, diff: Diff): TestQuestion[] {
  return tagQ(
    [
      {
        visual: null,
        difficulty: diff,
        step: { kind: "choice", prompt: `${who} says ${claim}. Is ${who} right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? "Yes." : "No." },
        followUp: follow,
      },
    ],
    { n, m: d, answers: [q_(n, d), ...(follow.kind === "number" ? [follow.answer] : [])] }
  );
}

/** A typed follow-up / question. */
export const numQ = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
