import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { LinesBoard, isBlank, lineCells, type WrittenLine } from "../../shared/components/StepLines";
import { BoardSlot } from "../../shared/components/boardSlot";
import { ManualDivisionLadder, computeLongDivision, ladderBoxes, ladderRowOf } from "../../shared/diagrams";
import type { BoardCell, BoardCellFn, BoardView, CellsStep, NumberStep, RatioStep, Step } from "../../shared/engine/types";
import { nodeText } from "../../shared/engine/noRepeat";
import { pv } from "../../shared/components/placeWords";
import { ReadAloud } from "../../shared/tts/ReadAloud";
import { StuckBox, useCfuPointers, type ExploreTarget } from "../../shared/components/CfuPointers";
import { PLACES, bestParts, biggestPick, digitsOf, fillOf, fmtN, longDiv, placeW, placeWord, shareWork, toneOf, type Thing, qr } from "./ddLogic";
import { PC, PSOFT, Vi } from "./diagrams/ddScenes";

/*
 * MG8 Dividing Bigger Numbers: the written steps, the boards (lines, the
 * bracket, the box) and small builders the unit files share (2026-12-11,
 * approved mockup v2 and Mr. Lee's answers).
 */

// ============================================================================
// Boxes
// ============================================================================

/**
 * Note u2 (Mr. Lee 2026-12-11): a left-over box checked empty costs no try; it says this. Round 4
 * review, E4-01: every left-over blank says this one (the old "a remainder of 0" message is gone;
 * never write R 0).
 */
export const LEFT_SAY = "Fill in every blank. Nothing left over? Type 0.";

/**
 * A box in a line. `tone`: a place (0 ones … 3 thousands), "c" (violet: a left over), or none.
 * `digits`: the width. A width never depends on the answer (every box of a kind is the same width).
 * `say`: the box may be checked empty (note u2): it says this instead of costing a try.
 */
export function box(id: string, answer: number, tone?: number | "c", digits = 2, say?: string): { blank: BoardCell } {
  const t = tone === undefined ? undefined : tone === "c" ? "c" : toneOf(tone);
  return { blank: { id, answer, tone: t, digits, blankSay: say } };
}

/** The text of a line with its numbers filled in. */
export const lineText = (l: WrittenLine) => l.bits.map((b) => (isBlank(b) ? String(b.blank.answer) : nodeText(b as ReactNode))).join("");
/** A Check's Show me line for a written line. */
export const lineShow = (l: WrittenLine) => `Watch: ${lineText(l)}.`;

/** How an answer with a left over is written (4B: a mix of both forms). */
export type AnsForm = "R" | "words";
export const anyForm = (): AnsForm => (Math.random() < 0.5 ? "R" : "words");
/** "47 ÷ 6 = 7 R 5" or "47 ÷ 6 = 7 with 5 left over"; "45 ÷ 5 = 9" with nothing left over (never R 0, Mr. Lee 2026-12-12). */
export const ansText = (n: number, d: number, f: AnsForm = "R") => {
  const q = Math.floor(n / d);
  const r = n % d;
  return f === "R" || r === 0 ? `${fmtN(n)} ÷ ${d} = ${qr(q, r)}` : `${fmtN(n)} ÷ ${d} = ${q} with ${r} left over`;
};

// ============================================================================
// The written lines
// ============================================================================

export type DLineKind = "fact" | "left" | "answer" | "check" | "ba" | "share" | "break" | "combine";
export interface DLineMeta {
  kind: DLineKind;
  /** The place (share / break). */
  k: number;
  /** Which share / break (biggest place first). */
  i: number;
  hint: string;
  diagnose?: (v: (number | null)[]) => string | null;
}

/**
 * Unit 1 (16A): n ÷ d where the answer is one × fact. Step 1 the biggest fact that fits, Step 2 what
 * is left, Step 3 the answer (R or words), Step 4 check with × (13A: "6 × 7 + 5 = 47"). `fade` (10A):
 * after 3 clean problems in a row, the Check-with-× line drops.
 */
export function factLines(n: number, d: number, o: { form: AnsForm; fade?: boolean }): { lines: WrittenLine[]; meta: DLineMeta[] } {
  const q = Math.floor(n / d);
  const u = q * d;
  const r = n - u;
  const lines: WrittenLine[] = [];
  const meta: DLineMeta[] = [];
  lines.push({ label: "Step 1. Biggest fact that fits.", bits: [`${d} × `, box("f1", q, undefined, 1), " = ", box("f2", u)], note: `(Don't go past ${n}.)` });
  meta.push({
    kind: "fact",
    k: 0,
    i: 0,
    hint: `Count by ${d}s. Stop before you pass ${n}.`,
    diagnose: ([a, b]) => {
      if (a === null || b === null) return null;
      if (d * a !== b) return `${d} × ${a} is not ${b}.`;
      if (b > n) return `${d} × ${a} = ${b}. That goes past ${n}.`;
      // Round 1, C1-03: name the move, never the next fact (one short is the most common miss).
      if (d * (a + 1) <= n) return `There is room for another group of ${d}. Try a bigger fact.`;
      return null;
    },
  });
  lines.push({ label: "Step 2. What is left.", bits: [`${n} − `, box("l1", u), " = ", box("l2", r, "c", 1, LEFT_SAY)], note: `(It must be less than ${d}.)` });
  meta.push({
    kind: "left",
    k: 0,
    i: 0,
    hint: `Subtract the answer from Step 1: ${n} − ☐.`,
    diagnose: ([a, b]) => (a !== null && a !== u ? `Use the answer of the fact in Step 1.` : b !== null && b >= d ? `${b} is not less than ${d}. Another round fits.` : null),
  });
  // Round 4 (Mr. Lee 2026-12-12): never write R 0. With nothing left over the answer is just "45 ÷ 5 = ☐"
  // and the check is "5 × ☐ = ☐" (Step 2 may still show "45 − 45 = 0").
  lines.push(
    r === 0
      ? { label: "Step 3. Answer.", bits: [`${n} ÷ ${d} = `, box("a1", q, undefined, 1)] }
      : o.form === "R"
        ? { label: "Step 3. Answer.", bits: [`${n} ÷ ${d} = `, box("a1", q, undefined, 1), " R ", box("a2", r, "c", 1)] }
        : { label: "Step 3. Answer.", bits: [`${n} ÷ ${d} = `, box("a1", q, undefined, 1), " with ", box("a2", r, "c", 1), " left over"] }
  );
  meta.push({
    kind: "answer",
    k: 0,
    i: 0,
    hint: r === 0 ? "The fact tells how many in each group." : o.form === "R" ? "The fact tells how many in each group. What is left is the remainder. It goes after R." : "The fact tells how many in each group. What is left is the remainder.",
    diagnose: ([a, b]) => (r > 0 && a !== null && b !== null && a === r && b === q ? "Switch them. The number in each group comes first." : a !== null && a === u ? `${u} is ${d} × ${q}. How many in each group?` : null),
  });
  if (!o.fade) {
    lines.push({ label: "Step 4. Check by multiplying.", bits: r === 0 ? [`${d} × `, box("c1", q, undefined, 1), " = ", box("c3", n)] : [`${d} × `, box("c1", q, undefined, 1), " + ", box("c2", r, "c", 1), " = ", box("c3", n)] });
    meta.push({
      kind: "check",
      k: 0,
      i: 0,
      hint: r === 0 ? `Multiply. You should get back to ${n}.` : `Multiply, then add the remainder. You should get back to ${n}.`,
      diagnose:
        r === 0
          ? ([a, c]) => (a !== null && c !== null && c !== d * a ? `${d} × ${a} is not ${c}.` : null)
          : ([a, b, c]) => (a !== null && b !== null && c !== null && c !== d * a + b ? `${d} × ${a} + ${b} is not ${c}. Multiply first, then add.` : null),
    });
  }
  return { lines, meta };
}

/**
 * Units 2–3 (1A, 15A): Break apart; then each place is a Unit 1 problem ("7 tens ÷ 3 = 2 tens with
 * 1 ten left over"), and what is left over breaks into the next place; then Combine. 2 digits: 5
 * lines, 3 digits: 7. `fadeBa` (10A): the Break apart line is written in (no boxes). `form`: the
 * Combine line in words or with R (4B: "73 ÷ 3 = 24 R 1"). With nothing left over it is just
 * "72 ÷ 3 = 24" (never R 0, Mr. Lee 2026-12-12; round 4 review, C4-07).
 * Grammar wins: the word after a box agrees with the box's answer ("☐ ten" when it is 1).
 */
export function shareLines(n: number, d: number, o: { fadeBa?: boolean; form?: AnsForm } = {}): { lines: WrittenLine[]; meta: DLineMeta[]; quo: number; rem: number } {
  const { places, quo, rem } = shareWork(n, d);
  const ds = digitsOf(n);
  const N = ds.length;
  const lines: WrittenLine[] = [];
  const meta: DLineMeta[] = [];
  const terms = Array.from({ length: N }, (_, j) => N - 1 - j);
  if (o.fadeBa) {
    lines.push({ label: "Break apart.", bits: [pv(`${n} = ${terms.map((k) => placeW(k, ds[k])).join(" + ")}`)], note: "(Written in for you.)" });
  } else {
    const bits: WrittenLine["bits"] = [`${n} = `];
    terms.forEach((k, j) => {
      bits.push(box(`b${k}`, ds[k], k, 1), pv(` ${placeWord(k, ds[k])}`));
      if (j < N - 1) bits.push(" + ");
    });
    lines.push({ label: "Break apart.", bits });
    meta.push({ kind: "ba", k: 0, i: 0, hint: "Read each digit by its place.", diagnose: () => "Each box gets one digit. Start with the first digit." });
  }
  let s = 1;
  places.forEach((p, i) => {
    const P = PLACES[p.k][1];
    lines.push({
      label: `Step ${s++}. Share the ${P}.`,
      bits: [box(`s${p.k}c`, p.cur, p.k), pv(` ${placeWord(p.k, p.cur)} ÷ ${d} = `), box(`s${p.k}q`, p.q, p.k, 1), pv(` ${placeWord(p.k, p.q)} with `), box(`s${p.k}l`, p.left, "c", 1, LEFT_SAY), pv(` ${placeWord(p.k, p.left)} left over`, { tens: "c", ones: "c", hundreds: "c", thousands: "c" })],
      note: "(Use a fact you know.)",
    });
    meta.push({
      kind: "share",
      k: p.k,
      i,
      hint: p.cur < d ? `${placeW(p.k, p.cur)} for ${d} groups. Can every group get one?` : `Think ${p.cur} ÷ ${d}. Use the biggest times fact for ${d} that fits ${p.cur}.`,
      diagnose: ([c, q, l]) => {
        if (c !== null && c !== p.cur) return i === 0 ? `How many ${P} are there? Look at the ${P} digit.` : `How many ${P} are there now? Look at the line above.`;
        if (l !== null && l >= d) return `${l} is not less than ${d}. Every group can get more.`;
        if (q !== null && l !== null && d * q + l !== p.cur) return `Check: ${d} × ${q} + ${l} should make ${p.cur}.`;
        return null;
      },
    });
    if (p.next !== undefined) {
      const k2 = p.k - 1;
      lines.push({
        label: `Step ${s++}. Break the ${P} left over.`,
        bits: [box(`k${p.k}l`, p.left, "c", 1), pv(` ${placeWord(p.k, p.left)} + `, { tens: "c", hundreds: "c", thousands: "c" }), box(`k${p.k}d`, p.nextDigit!, k2, 1), pv(` ${placeWord(k2, p.nextDigit!)} = `), box(`k${p.k}n`, p.next, k2), pv(` ${placeWord(k2, p.next)}`)],
        note: `(1 ${PLACES[p.k][0]} = 10 ${PLACES[k2][1]}.)`,
      });
      meta.push({
        kind: "break",
        k: p.k,
        i,
        hint: `1 ${PLACES[p.k][0]} = 10 ${PLACES[k2][1]}. Then add the ${PLACES[k2][1]} you already have.`,
        diagnose: ([l, dd, nx]) => (l !== null && dd !== null && nx !== null && nx === l + dd && l > 0 ? `${placeW(p.k, l)} is ${l * 10} ${PLACES[k2][1]}, not ${l}.` : null),
      });
    }
  });
  const qs = places.map((p) => p.q);
  const sumDigits = qs.reduce((a, b) => a + b, 0);
  const noZero = Number(String(quo).replace(/0/g, "")) || quo;
  const combDiag = ([...v]: (number | null)[]) => {
    // Round 4: at R 0 the line has no left-over box, so the total is the last box.
    const total = v[v.length - (rem === 0 ? 1 : 2)];
    if (total !== null && total === sumDigits && sumDigits !== quo) return "Do not add the digits. Write each one in its place.";
    if (total !== null && total === noZero && noZero !== quo) return "Keep the 0. It holds its place.";
    return null;
  };
  if (o.form === "R") {
    // Round 4 (Mr. Lee 2026-12-12): never R 0 ("72 ÷ 3 = ☐").
    lines.push({ label: `Step ${s++}. Combine.`, bits: rem === 0 ? [`${n} ÷ ${d} = `, box("cq", quo, undefined, 3)] : [`${n} ÷ ${d} = `, box("cq", quo, undefined, 3), " R ", box("cr", rem, "c", 1)] });
    meta.push({ kind: "combine", k: 0, i: 0, hint: rem === 0 ? "Write what each group got, place by place." : "Write what each group got, place by place. What is left at the end is the remainder.", diagnose: combDiag });
  } else {
    const bits: WrittenLine["bits"] = [];
    places.forEach((p, j) => {
      bits.push(box(`c${p.k}`, p.q, p.k, 1), pv(` ${placeWord(p.k, p.q)}`));
      if (j < places.length - 1) bits.push(" + ");
    });
    // Round 4: with nothing left over the line ends at "in each group" (never "0 left over").
    bits.push(" = ", box("cq", quo, undefined, 3), " in each group", ...(rem === 0 ? ["."] : [", ", box("cr", rem, "c", 1), " left over"]));
    lines.push({ label: `Step ${s++}. Combine.`, bits });
    meta.push({ kind: "combine", k: 0, i: 0, hint: rem === 0 ? "Copy what each group got in each place. Then add them." : "Copy what each group got in each place. What is left at the end goes in the last blank.", diagnose: combDiag });
  }
  return { lines, meta, quo, rem };
}

/** The lines with boxes as cells steps (Practice), one step per line with boxes. */
export function lineSteps(lines: WrittenLine[], meta: DLineMeta[]): CellsStep[] {
  const withCells = lines.filter((l) => lineCells(l).length > 0);
  return withCells.map((l, i) => ({
    kind: "cells",
    prompt: "Fill in this line.",
    hint: meta[i].hint,
    explain: "",
    cells: lineCells(l),
    answerLabel: lineText(l),
    diagnose: meta[i].diagnose,
  }));
}

/** A board of written lines (the line being filled outlined). `skip`: lines with no boxes above the first step. */
export const linesBoard =
  (lines: WrittenLine[], title?: ReactNode, offset = 0) =>
  (cell: BoardCellFn, view: BoardView) => {
    const skip = lines.findIndex((l) => lineCells(l).length > 0);
    return <LinesBoard title={title} lines={lines} cell={cell} now={view.finished ? lines.length : view.step - offset + Math.max(0, skip)} />;
  };

/** The lines with no colors and no blank messages (Tests). */
export const plainCells = (cs: BoardCell[]) => cs.map((c) => ({ ...c, tone: undefined, blankSay: undefined }));
export const plainLines = (lines: WrittenLine[]): WrittenLine[] =>
  lines.map((l) => ({ ...l, note: undefined, bits: l.bits.map((b) => (isBlank(b) ? { blank: { ...b.blank, tone: undefined, blankSay: undefined } } : typeof b === "string" ? b : nodeText(b as ReactNode))) }));

// ============================================================================
// Small builders
// ============================================================================

/** A typed step. */
export function num(prompt: ReactNode, answer: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; tone?: "a" | "b" | "c"; diagnose?: (v: number) => string | null }): NumberStep {
  return { kind: "number", prompt, answer, hint: o.hint, explain: o.explain, showMe: o.showMe, tone: o.tone ?? "c", diagnose: o.diagnose };
}

/**
 * The answer and its left over in two boxes: "47 ÷ 6 = ☐ R ☐" or "☐ with ☐ left over". `lead`: the
 * words before the boxes. Every wrong pair gets a named line (never the ratio messages).
 */
export function answerPair(lead: string, q: number, r: number, form: AnsForm, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; after?: string }): RatioStep | NumberStep {
  // Round 4 (Mr. Lee 2026-12-12): nothing left over, so one blank and no R ("972 ÷ 3 = ☐").
  if (r === 0) return { kind: "number", prompt: `${lead}☐${o.after ?? ""}`, answer: q, hint: o.hint, explain: o.explain, showMe: o.showMe, tone: "c" };
  return {
    kind: "ratio",
    // Round 1, E1-08: no "Fill in:" (it made double colons).
    prompt: `${lead}☐ ${form === "R" ? "R" : "with"} ☐${form === "R" ? "" : " left over"}${o.after ?? ""}`,
    answer: [q, r],
    frame: [lead, form === "R" ? " R " : " with ", form === "R" ? (o.after ?? "") : ` left over${o.after ?? ""}`],
    tones: "none",
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    answerLabel: form === "R" ? `${qr(q, r)}` : `${q} with ${r} left over`,
    diagnose: (a, b) => (a === r && b === q && q !== r ? "Switch them. The number in each group comes first." : b >= 10 || (b > 0 && b >= q * 10) ? "The remainder is the small number at the end." : "Not yet. Look at the picture or the hint."),
  };
}

/**
 * A story's answer (round 1, E1-08 / L6): two labeled boxes in words, never R, because a story's
 * remainder is a count of things: "☐ bags filled. ☐ stickers left over." / "☐ stickers in each bag.
 * ☐ stickers left over." Grammar wins: the word after a box agrees with its answer.
 */
export function storyPair(th: Thing, kind: "each" | "groups", q: number, r: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): RatioStep | NumberStep {
  // Round 2, E2-11: piles are made, not filled.
  const w1 = kind === "each" ? ` ${q === 1 ? th.one : th.many} ${th.prep} each ${th.box}. ` : ` ${q === 1 ? th.box : th.boxes} ${fillOf(th)[1]}. `;
  // Round 4 (Mr. Lee 2026-12-12): nothing left over, so no left-over blank (the story doesn't ask it).
  if (r === 0) return { kind: "number", prompt: `☐${w1}`.trimEnd(), answer: q, hint: o.hint, explain: o.explain, showMe: o.showMe, tone: "c" };
  const w2 = ` ${r === 1 ? th.one : th.many} left over.`;
  return {
    kind: "ratio",
    prompt: `☐${w1}☐${w2}`,
    answer: [q, r],
    frame: ["", w1, w2],
    tones: "none",
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    answerLabel: `${q}${w1}${r}${w2}`.trim(),
    diagnose: (a, b) => (a === r && b === q && q !== r ? "Switch them. The first blank is the answer. The remainder goes last." : b >= 10 || (b > 0 && b >= q * 10) ? "The remainder is the small number at the end." : "Not yet. Look at the picture or the hint."),
  };
}

/** A Yes / No step, Yes first. */
export function yesNo(prompt: ReactNode, yes: boolean, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): Step {
  return { kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: o.hint, explain: o.explain, showMe: o.showMe };
}

export const YN = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/** "Are there enough hundreds to put 1 in each of the 4 groups?" (note u3). */
export const enoughAsk = (n: number, d: number) => {
  const k = digitsOf(n).length - 1;
  return pv(`${fmtN(n)} ÷ ${d}. Are there enough ${PLACES[k][1]} to put 1 in each of the ${d} groups?`);
};
export const enoughYes = (n: number, d: number) => Math.floor(n / 10 ** (digitsOf(n).length - 1)) >= d;
/** Note u3: the Yes/No's own line ("No. 1 hundred is not enough for 4 groups. Break it into tens."). */
export function enoughWhy(n: number, d: number): string {
  const k = digitsOf(n).length - 1;
  const t = Math.floor(n / 10 ** k);
  return enoughYes(n, d)
    ? `${placeW(k, t)} for ${d} groups: each group gets at least 1. Share the ${PLACES[k][1]}.`
    : `${placeW(k, t)} is not enough for ${d} groups. Break the ${placeWord(k, t)} into ${PLACES[k - 1][1]}.`;
}

// ============================================================================
// The bracket (Unit 5, 3A / 11A)
// ============================================================================
// Round 4 (Mr. Lee 2026-12-12): Unit 5 moved onto the shared ladder (ladderStages / LadderBracket
// below). These first-build bracket stages and BracketBoard are kept, unused.

export type BStageKind = "q" | "p" | "r" | "R";
export interface BStage {
  kind: BStageKind;
  /** The cycle (row pair). */
  c: number;
  cells: BoardCell[];
  /** The step name beside the row (Stage A). */
  name: ReactNode;
  /** What to do and where to write it (round 1, E1-27: the Stage A prompt; number-free where a number would be the answer). */
  prompt: ReactNode;
  hint: string;
  show: string;
  diagnose?: (v: (number | null)[]) => string | null;
}

/**
 * n ÷ d on the bracket, a row at a time: for each cycle, the digit on top (q), what is used (p), what
 * is left and the next digit brought down (r); then the remainder after R (4B: R on the bracket).
 * One box per number (its width is the row's, never the answer's). `allTop` (round 2, C2-07 / L9;
 * Stage B and Tests): a top box over every digit, so the layout never tells where to start. A box over
 * a digit that doesn't share (the 1 of 156 ÷ 4) may stay empty or hold 0 (`blankOk`; never marked);
 * those boxes come first in the first row's step, so the cursor starts at the left.
 */
export function bracketStages(n: number, d: number, o: { allTop?: boolean } = {}) {
  const L = longDiv(n, d);
  const { ds, cycles } = L;
  const stages: BStage[] = [];
  const lead: BoardCell[] = o.allTop ? Array.from({ length: cycles[0].at }, (_, j) => ({ id: `qz${j}`, answer: 0, tone: toneOf(ds.length - 1 - j), digits: 1, blankOk: true })) : [];
  cycles.forEach((c, i) => {
    const P = PLACES[c.k][1];
    const w = String(c.cur).length;
    const pre = i === 0 ? lead : [];
    /** The row's own box is the last one (the lead boxes come first). */
    const own = (f: (v: number | null) => string | null) => (vs: (number | null)[]) => {
      const bad = pre.findIndex((_, j) => vs[j] !== null && vs[j] !== 0);
      // Round 3, E3-02: the line agrees with the prompt (0 or empty are both right).
      if (bad >= 0) return `${ds[bad]} is less than ${d}. Each group gets 0 there. Write 0, or leave it empty.`;
      return f(vs[vs.length - 1]);
    };
    stages.push({
      kind: "q",
      c: i,
      cells: [...pre, { id: `q${i}`, answer: c.q, tone: toneOf(c.k), digits: 1 }],
      name: pv(`Share ${placeW(c.k, c.cur)} into ${d} groups.`),
      prompt: pv(`Share ${placeW(c.k, c.cur)} into ${d} groups. How many in each group? Write it on top.`),
      // Round 4 review, C4-03 / E4-03: a place too small to share asks the 0 idea (the Look here's words).
      hint: c.cur < d ? `${placeW(c.k, c.cur)} for ${d} groups. Can every group get 1 ${placeWord(c.k, 1)}?` : `${d} groups. Which times fact for ${d} comes closest to ${c.cur} without going over?`,
      // Round 4 review, C4-01: never say the product (the next box asks it).
      show: c.q === 0 ? `${c.cur} is less than ${d}. Write 0 on top.` : `${d} × ${c.q} fits in ${c.cur}. ${d} × ${c.q + 1} is too many. Write ${c.q} on top.`,
      // Round 1, C1-03: name the move, never the next fact.
      diagnose: own((v) => (v === null ? null : v * d > c.cur ? `${d} × ${v} = ${v * d}. That is more than ${c.cur}.` : (v + 1) * d <= c.cur ? `There is room for another group of ${d}. Try a bigger fact.` : null)),
    });
    stages.push({
      kind: "p",
      c: i,
      cells: [{ id: `p${i}`, answer: c.prod, digits: w }],
      name: `Used: ${d} × ${c.q}.`,
      prompt: `Multiply: ${d} × ${c.q}. Write it under ${c.cur}.`,
      hint: `Multiply the number you wrote on top by ${d}.`,
      show: `${d} × ${c.q} = ${c.prod}.`,
      // Round 2, E2-10.
      diagnose: ([v]) => (v !== null && v === c.cur ? `That is the number you had. Multiply ${d} × ${c.q}.` : null),
    });
    stages.push({
      kind: "r",
      c: i,
      cells: [{ id: `r${i}`, answer: c.next, tone: c.last ? "c" : toneOf(c.k - 1), digits: c.last ? w : 2 }],
      name: c.last ? `Left: ${c.cur} − ${c.prod}.` : `Left, then bring down the ${ds[c.at + 1]}.`,
      prompt: c.last ? `Subtract ${c.cur} − ${c.prod}.` : `Subtract ${c.cur} − ${c.prod}. Then bring down the ${ds[c.at + 1]}.`,
      hint: c.last ? "Subtract." : `Subtract. Then bring the ${ds[c.at + 1]} down next to it.`,
      show: c.last ? `${c.cur} − ${c.prod} = ${c.rem}.` : `${c.cur} − ${c.prod} = ${c.rem}. Bring down the ${ds[c.at + 1]}: ${c.next}.`,
      diagnose: ([v]) => (v === null ? null : !c.last && v === c.rem && c.rem !== c.next ? `Bring down the ${ds[c.at + 1]} too.` : !c.last && v === ds[c.at + 1] && c.rem > 0 ? `Write what is left first: ${c.cur} − ${c.prod}. Then bring down.` : c.last && v === c.cur && c.prod !== 0 ? `Subtract what you used: ${c.cur} − ${c.prod}.` : c.last && v >= d ? `${v} is not less than ${d}. Subtract again.` : null),
    });
    void P;
  });
  stages.push({
    kind: "R",
    c: cycles.length - 1,
    cells: [{ id: "R", answer: L.rem, tone: "c", digits: 1, blankSay: LEFT_SAY }],
    name: "Write the remainder after R.",
    prompt: "What is left at the bottom? Write it after R.",
    hint: "The remainder is the last number at the bottom.",
    show: `The last number at the bottom is ${L.rem}. Write R ${L.rem}.`,
  });
  return { ...L, stages };
}

/**
 * The bracket board. `names`: "on" (Stage A: each row's name beside it), "off" (Stage B and Tests),
 * "miss" (Stage B: off until a miss, then on for the rest of the problem; 11A). `plain`: no colors.
 * `cell`: the box of a stage cell (live, filled, empty). The Check goes under the bracket.
 */
export function BracketBoard({ n, d, cell, view, names, plain }: { n: number; d: number; cell: BoardCellFn; view?: BoardView; names: "on" | "off" | "miss"; plain?: boolean }) {
  // Round 2, L9: Stage B and Tests ("off" / "miss") have a top box over every digit; Stage A keeps its layout.
  const { ds, cycles, stages } = bracketStages(n, d, { allTop: names !== "on" });
  const latch = useRef(false);
  if (names === "miss" && view && !view.finished && (view.wrong > 0 || view.showMe)) latch.current = true;
  const showNames = names === "on" || (names === "miss" && latch.current);
  const N = ds.length;
  const now = view ? (view.finished ? stages.length : view.step) : -1;
  const color = (k: number) => (plain ? undefined : PC[Math.min(k, 3)]);
  const rows = 2 + cycles.length * 2;
  const items: ReactNode[] = [];
  const at = (row: number, col: number, span: number, node: ReactNode, key: string, cls = "") =>
    items.push(
      <div key={key} className={`brk-c${cls}`} style={{ gridRow: row + 1, gridColumn: `${col + 1} / span ${span}` }}>
        {node}
      </div>
    );
  // The divisor and the dividend (row 1).
  at(1, 0, 1, <b>{d}</b>, "dv", " brk-d");
  ds.forEach((v, i) => at(1, i + 1, 1, <span style={{ color: color(N - 1 - i) }}>{v}</span>, `n${i}`, ` brk-top${i === 0 ? " brk-left" : ""}`));
  // The stage boxes.
  stages.forEach((st, j) => {
    const c = cycles[st.c];
    const id = st.cells[st.cells.length - 1].id;
    st.cells.slice(0, -1).forEach((z, j) => at(0, j + 1, 1, cell(z.id), z.id, " brk-q"));
    if (st.kind === "q") at(0, c.at + 1, 1, cell(id), id, " brk-q");
    else if (st.kind === "p") {
      const w = String(c.cur).length;
      at(2 + st.c * 2, c.at - w + 2, w, <span className="brk-pc"><span className="brk-minus">−</span>{cell(id)}</span>, id, " brk-p");
    } else if (st.kind === "r") {
      const w = String(c.cur).length;
      const span = c.last ? w : w + 1;
      const first = c.last ? c.at - w + 2 : c.at - w + 2;
      at(3 + st.c * 2, first, span, cell(id), id, " brk-r");
    } else at(0, N + 1, 1, <span className="brk-R">R {cell(id)}</span>, id, " brk-Rc");
    void j;
  });
  // The names (beside each row; the one being filled outlined, so the voice reads it).
  if (showNames) {
    const rowOf = (st: BStage) => (st.kind === "q" || st.kind === "R" ? 0 : st.kind === "p" ? 2 + st.c * 2 : 3 + st.c * 2);
    const shown = new Map<number, ReactNode>();
    stages.forEach((st, j) => {
      if (j > now && now >= 0) return;
      const done = j < now;
      shown.set(rowOf(st), (
        <div key={`nm${j}`} className={`brk-name${done ? " done" : " now board-now"}`}>
          {st.name}
          {done ? " ✓" : ""}
        </div>
      ));
    });
    for (const [row, node] of shown) items.push(<div key={`name${row}`} style={{ gridRow: row + 1, gridColumn: N + 2 + (row === 0 ? 1 : 0) }}>{node}</div>);
  }
  return (
    <div className="brk-wrap">
      {/* Round 2, C2-09: columns 54 px, so a box (about 51 px) never hangs past its column or the bracket line. */}
      <div className="brk" style={{ gridTemplateColumns: `repeat(${N + 1}, 54px) auto auto`, gridTemplateRows: `repeat(${rows}, 46px)` }} role="group" aria-label={`${fmtN(n)} divided by ${d} on the bracket`}>
        {items}
      </div>
      {view && !view.finished && <BoardSlot />}
    </div>
  );
}

// ============================================================================
// The bracket on the shared ladder (Unit 5; round 4, Mr. Lee 2026-12-12)
// ============================================================================

/**
 * n ÷ d on the shared ManualDivisionLadder's board form (Q4 / Q5 / S-1): the classic layout (a top box
 * only over a digit that gets an answer: 196 ÷ 5 has no box over the 1), one box per number written,
 * and the R box only when the remainder is not 0. One stage per box, in the order it is written: the
 * digit on top (q), what is used (p, the product), what is left with the next digit brought down (r);
 * then the remainder after R. Each stage is one Practice step (a cells step), so the engine marks the
 * box right or wrong on Check and a wrong box is a miss. The boxes and their answers come from the
 * shared `ladderBoxes` (the cycles the ladder draws); the words come from `longDiv` (the same cycles).
 * (The lab's own `bracketStages` / `BracketBoard` above are kept, unused.)
 */
export function ladderStages(n: number, d: number) {
  const L = longDiv(n, d);
  const { ds, cycles } = L;
  const byId = new Map(ladderBoxes(n, d).map((b) => [b.id, b]));
  const cellOf = (id: string, tone?: BoardCell["tone"]): BoardCell => {
    const b = byId.get(id)!;
    return { id, answer: b.answer, tone, digits: b.kind === "quotient" || b.kind === "remainder" ? 1 : b.span };
  };
  const stages: BStage[] = [];
  cycles.forEach((c, i) => {
    stages.push({
      kind: "q",
      c: i,
      cells: [cellOf(`q${i}`, toneOf(c.k))],
      name: pv(`Share ${placeW(c.k, c.cur)} into ${d} groups.`),
      prompt: pv(`Share ${placeW(c.k, c.cur)} into ${d} groups. How many in each group? Write it on top.`),
      // Round 4 review, C4-03 / E4-03: a place too small to share asks the 0 idea (the Look here's words).
      hint: c.cur < d ? `${placeW(c.k, c.cur)} for ${d} groups. Can every group get 1 ${placeWord(c.k, 1)}?` : `${d} groups. Which times fact for ${d} comes closest to ${c.cur} without going over?`,
      // Round 4 review, C4-01: never say the product (the next box asks it).
      show: c.q === 0 ? `${c.cur} is less than ${d}. Write 0 on top.` : `${d} × ${c.q} fits in ${c.cur}. ${d} × ${c.q + 1} is too many. Write ${c.q} on top.`,
      // Round 1, C1-03: name the move, never the next fact.
      diagnose: ([v]) => (v === null ? null : v * d > c.cur ? `${d} × ${v} = ${v * d}. That is more than ${c.cur}.` : (v + 1) * d <= c.cur ? `There is room for another group of ${d}. Try a bigger fact.` : null),
    });
    stages.push({
      kind: "p",
      c: i,
      cells: [cellOf(`p${i}`)],
      name: `Used: ${d} × ${c.q}.`,
      prompt: `Multiply: ${d} × ${c.q}. Write it under ${c.cur}.`,
      hint: `Multiply the number you wrote on top by ${d}.`,
      show: `${d} × ${c.q} = ${c.prod}.`,
      diagnose: ([v]) => (v !== null && v === c.cur && c.cur !== c.prod ? `That is the number you had. Multiply ${d} × ${c.q}.` : null),
    });
    stages.push({
      kind: "r",
      c: i,
      cells: [cellOf(`r${i}`, c.last ? "c" : toneOf(c.k - 1))],
      name: c.last ? `Left: ${c.cur} − ${c.prod}.` : `Left, then bring down the ${ds[c.at + 1]}.`,
      prompt: c.last ? `Subtract ${c.cur} − ${c.prod}.` : `Subtract ${c.cur} − ${c.prod}. Then bring down the ${ds[c.at + 1]}.`,
      hint: c.last ? "Subtract." : `Subtract. Then bring the ${ds[c.at + 1]} down next to it.`,
      show: c.last ? (c.rem === 0 ? `${c.cur} − ${c.prod} = 0. Nothing is left over.` : `${c.cur} − ${c.prod} = ${c.rem}.`) : `${c.cur} − ${c.prod} = ${c.rem}. Bring down the ${ds[c.at + 1]}: ${c.next}.`,
      diagnose: ([v]) =>
        v === null ? null : !c.last && v === c.rem && c.rem !== c.next ? `Bring down the ${ds[c.at + 1]} too.` : !c.last && v === ds[c.at + 1] && c.rem > 0 ? `Write what is left first: ${c.cur} − ${c.prod}. Then bring down.` : c.last && v === c.cur && c.prod !== 0 ? `Subtract what you used: ${c.cur} − ${c.prod}.` : c.last && v >= d ? `${v} is not less than ${d}. Subtract again.` : null,
    });
  });
  // Mr. Lee 2026-12-12: the R box only when something is left over (never "R 0").
  if (L.rem !== 0)
    stages.push({
      kind: "R",
      c: cycles.length - 1,
      cells: [cellOf("R", "c")],
      name: "Write the remainder after R.",
      prompt: "What is left at the bottom? Write it after R.",
      hint: "The remainder is the last number at the bottom.",
      show: `The last number at the bottom is ${L.rem}. Write R ${L.rem}.`,
    });
  return { ...L, stages };
}

const ladderKind = { q: "quotient", p: "product", r: "result", R: "remainder" } as const;

/**
 * The bracket for a Unit 5 problem, Check or Test: the shared ladder's board form with this lab's step
 * names beside the rows. `names`: "on" (Stage A), "off" (Tests), "miss" (Stage B: off until a miss,
 * then on for the rest of the problem; 11A). `answerOnly` (Tests, S-1): only the top row (the digits on
 * top, and R when it is not 0). `plain`: no place colors.
 *
 * Round 4 review, C4-05 / C4-06: the Check card (the engine's board slot: Check, hint, feedback) sits
 * BESIDE the box being filled, level with its row, so with the iPad keyboard up (landscape, about
 * 1180 × 500) the box and its Check are on screen together, and after a miss the engine's scroll to the
 * card also brings the box into view. When the screen is too narrow for both side by side, the card
 * wraps under the bracket (as before).
 */
export function LadderBracket({ n, d, cell, view, names, plain, answerOnly }: { n: number; d: number; cell: BoardCellFn; view?: BoardView; names: "on" | "off" | "miss"; plain?: boolean; answerOnly?: boolean }) {
  const { stages } = ladderStages(n, d);
  const latch = useRef(false);
  if (names === "miss" && view && !view.finished && (view.wrong > 0 || view.showMe)) latch.current = true;
  const showNames = names === "on" || (names === "miss" && latch.current);
  const now = view ? (view.finished ? stages.length : view.step) : -1;
  const N = String(n).length;
  const live = !!view && !view.finished;
  const splitRef = useRef<HTMLDivElement>(null);
  const [sideTop, setSideTop] = useState(0);
  const [, bump] = useState(0);
  // Level the card with the box being filled (0 when the card has wrapped under the bracket).
  // Runs after every render on purpose (the box moves each step); it only sets state when the place changed.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const root = splitRef.current;
    const side = root?.querySelector<HTMLElement>(":scope > .dd-ladder-side");
    const board = root?.querySelector<HTMLElement>(".ladder-board");
    if (!root || !side || !board) return;
    const b = board.getBoundingClientRect();
    const wrapped = side.getBoundingClientRect().top >= b.bottom - 1;
    const box = board.querySelector<HTMLElement>("input.board-input");
    const t = !wrapped && box ? Math.max(0, Math.round(box.getBoundingClientRect().top - b.top - 6)) : 0;
    if (t !== sideTop) setSideTop(t);
  });
  // A turn of the iPad (or a new width) can wrap or unwrap the card: measure again.
  useLayoutEffect(() => {
    const root = splitRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => bump((x) => x + 1));
    ro.observe(root);
    return () => ro.disconnect();
  }, []);
  const aside = showNames
    ? (row: number) => {
        let j = -1;
        stages.forEach((st, k) => {
          if ((now < 0 || k <= now) && ladderRowOf({ kind: ladderKind[st.kind], cycle: st.c }) === row) j = k;
        });
        if (j < 0) return null;
        const done = j < now;
        return (
          <div className={`brk-name${done ? " done" : " now board-now"}`}>
            {stages[j].name}
            {done ? " ✓" : ""}
          </div>
        );
      }
    : undefined;
  const ladder = <ManualDivisionLadder dividend={n} divisor={d} cycles={computeLongDivision(n, d).cycles} board={{ cell, answerOnly, aside, digitColor: plain ? undefined : (i) => PC[Math.min(N - 1 - i, 3)] }} />;
  if (!live) return ladder;
  return (
    <div className="dd-ladder-split" ref={splitRef}>
      <div className="dd-ladder-main">{ladder}</div>
      <div className="dd-ladder-side" style={{ paddingTop: sideTop }}>
        <BoardSlot />
      </div>
    </div>
  );
}

// ============================================================================
// The box (Unit 4, 8A + note)
// ============================================================================

/** What the student picked (kept for the next steps' boxes and pictures). */
export interface BoxStore {
  parts: number[];
  /** A pick that was not the biggest ten (or number) that fit (8A note: not clean). */
  notBest: boolean;
}
export const newBoxStore = (): BoxStore => ({ parts: [], notBest: false });
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
/** The student's picks, finished with the biggest picks (after a Show me). */
export const fullParts = (n: number, d: number, s: BoxStore) => [...s.parts, ...bestParts(n - d * sum(s.parts), d)];

/**
 * The box: d tall, n inside; each pick a part (tens blue, ones orange); what is left dashed.
 * `hideLeft` (round 1, C1-16): the student is about to type what is left, so it says "? left".
 */
export function BoxPic({ n, d, parts, plain, sumText, hideLeft }: { n: number; d: number; parts: number[]; plain?: boolean; sumText?: ReactNode; hideLeft?: boolean }) {
  const used = d * sum(parts);
  const left = n - used;
  const q = Math.max(1, Math.floor(n / d));
  const W = 400;
  const minW = 44;
  const free = W - minW * (parts.length + 1);
  const wOf = (p: number) => minW + Math.max(0, (free * p) / q);
  const leftW = Math.max(left >= d ? minW + (free * Math.floor(left / d)) / q : minW, 0);
  return (
    <div className="dd-box" role="img" aria-label={`A box ${d} tall with ${n} inside. Parts on top: ${parts.join(", ") || "none yet"}.${hideLeft ? "" : ` ${left} left.`}`}>
      <span className="dd-box-side">{d}</span>
      <div className="dd-box-row">
        {parts.map((p, i) => {
          const k = p >= 10 ? 1 : 0;
          return (
            <div key={i} className="dd-box-part" style={{ width: wOf(p), background: plain ? "transparent" : PSOFT[k], borderColor: plain ? undefined : PC[k] }}>
              <span className="dd-box-top" style={{ color: plain ? undefined : PC[k] }}>
                {p}
              </span>
              <span>{d * p}</span>
            </div>
          );
        })}
        {left > 0 && (
          <div className="dd-box-part dd-box-left" style={{ width: leftW }}>
            <span className="dd-box-top">?</span>
            <span>{hideLeft ? "? left" : `${left} left`}</span>
          </div>
        )}
      </div>
      {sumText && <p className="dd-box-sum">{sumText}</p>}
    </div>
  );
}

/** "That works. Next time, try the biggest tens number that fits." (8A note; round 1, L5: "a ten" is one stick). */
const notBestLine = (big: number) => (big >= 10 ? "That works. Next time, try the biggest tens number that fits." : "That works. Next time, try the biggest number that fits.");

/**
 * Pick groups of d you know: "4 × ☐ = ☐", again and again, until less than d is left. Any number of
 * groups that fits is right and the box grows a part (8A). Only the biggest tens number (or number)
 * each time keeps the solve clean: the first smaller pick says so (`onNotBest`). After each right pick
 * the student types what is left (round 1, C1-16: "156 − 120 = ☐"); the app no longer subtracts.
 * A wrong product, a pick that is too big or a wrong subtraction is a miss (`onMiss`). `selfHelp`
 * (a Check): its own hint, Look here through the shared pointers (round 1, C1-20: so skip, then miss
 * locks the Check and plays the Watch step), Show me after 2 misses on a box.
 */
export function BoxPicks({
  n,
  d,
  store,
  onDone,
  onMiss,
  onNotBest,
  onEdit,
  selfHelp,
}: {
  n: number;
  d: number;
  store: BoxStore;
  onDone: (parts: number[]) => void;
  onMiss?: (reason: string) => void;
  onNotBest?: (reason: string) => void;
  onEdit?: () => void;
  selfHelp?: { look?: ExploreTarget };
}) {
  const [parts, setParts] = useState<number[]>(() => {
    store.parts = [];
    store.notBest = false;
    return [];
  });
  /** A right pick whose "What is left?" is not typed yet. */
  const [pending, setPending] = useState<{ was: number; used: number } | null>(null);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean; note?: boolean } | null>(null);
  const [miss, setMiss] = useState(0);
  const [shown, setShown] = useState(false);
  const left = n - d * sum(parts);
  const done = left < d && pending === null;
  const ptr = useCfuPointers(selfHelp?.look ? [{ key: "pick", to: selfHelp.look }] : [], { done, early: true });
  const big = biggestPick(left, d);
  const wrong = (text: string) => {
    setMiss((m) => m + 1);
    setMsg({ text, ok: false });
    ptr.record(() => false);
    onMiss?.(text);
  };
  const checkPick = () => {
    if (a.trim() === "" || b.trim() === "") {
      setMsg({ text: "Fill in both blanks.", ok: false });
      return;
    }
    const x = Number(a);
    const y = Number(b);
    if (!Number.isFinite(x) || !Number.isFinite(y) || x <= 0) return wrong(`Pick at least 1 group.`);
    if (d * x !== y) return wrong(`${d} × ${x} is not ${y}. Use a fact you know.`);
    if (y > left) return wrong(`${y} is more than ${left}. Pick fewer groups.`);
    ptr.record(() => true);
    const next = [...parts, x];
    store.parts = next;
    let line = "Right! Now find what is left.";
    let note = false;
    // A pick at least as big as the biggest tens number that fits (e.g. all 34 groups at once) is fine.
    if (x < big && !shown) {
      // In Practice the engine says the line (onNotBest); a Check says it here.
      line = selfHelp ? `${notBestLine(big)} Now find what is left.` : "Now find what is left.";
      note = true;
      if (!store.notBest) {
        store.notBest = true;
        onNotBest?.(notBestLine(big));
      }
    }
    setParts(next);
    setPending({ was: left, used: y });
    setA("");
    setB("");
    setMiss(0);
    setShown(false);
    setMsg({ text: line, ok: true, note });
  };
  const checkLeft = () => {
    if (!pending) return;
    if (c.trim() === "") {
      setMsg({ text: "Fill in the blank.", ok: false });
      return;
    }
    const v = Number(c);
    const ans = pending.was - pending.used;
    if (v !== ans) return wrong(v === pending.was + pending.used ? "Take away. Do not add." : `Subtract: ${pending.was} − ${pending.used}.`);
    ptr.record(() => true);
    setPending(null);
    setC("");
    setMiss(0);
    setShown(false);
    setMsg({ text: ans < d ? `Right! ${ans} is less than ${d}. Stop picking.` : `Right! ${ans} left.`, ok: true });
    if (ans < d) onDone(parts);
  };
  const edit = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(e.target.value.replace(/[^0-9]/g, ""));
    if (msg && !msg.ok) setMsg(null);
    onEdit?.();
  };
  const input = (value: string, set: (v: string) => void, width: string, max: number, onEnter: () => void) => (
    <input className="answer board-input" inputMode="numeric" autoComplete="off" aria-label="blank" value={value} maxLength={max} style={{ width }} onChange={edit(set)} onKeyDown={(e) => e.key === "Enter" && onEnter()} />
  );
  const showBtn = (onShow: () => void) =>
    selfHelp && miss >= 2 ? (
      <button type="button" className="btn primary show-me-btn" onClick={onShow}>
        🙋 Show me
      </button>
    ) : null;
  return (
    <div className="dd-picks" data-readaloud-part>
      <BoxPic n={n} d={d} parts={parts} hideLeft={pending !== null} />
      {parts.length > 0 && (
        <ul className="dd-picks-done">
          {parts.map((p, i) => (
            <li key={i}>
              ✓ {d} × {p} = {d * p}
            </li>
          ))}
        </ul>
      )}
      {pending ? (
        <>
          <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
            What is left?
          </ReadAloud>
          <div className="dd-picks-row">
            <span>
              {pending.was} − {pending.used} =
            </span>
            {input(c, setC, "3.6em", 4, checkLeft)}
            <button type="button" className="btn primary" onClick={checkLeft}>
              Check
            </button>
            {showBtn(() => {
              setC(String(pending.was - pending.used));
              setShown(true);
              setMsg({ text: `Watch: ${pending.was} − ${pending.used} = ${pending.was - pending.used}. Now tap Check.`, ok: true });
            })}
          </div>
        </>
      ) : (
        !done && (
          <>
            <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
              {/* Round 2, E2-05: nothing is taken yet at the first pick; "Use a fact you know" is said once (the step prompt). */}
              {parts.length === 0 ? `${n} inside the box. Pick some groups of ${d}.` : `${left} left. Pick more groups of ${d}.`}
            </ReadAloud>
            <div className="dd-picks-row">
              <span>{d} ×</span>
              {input(a, setA, "3.2em", 3, checkPick)}
              <span>=</span>
              {input(b, setB, "3.6em", 4, checkPick)}
              <button type="button" className="btn primary" onClick={checkPick}>
                Check
              </button>
              {showBtn(() => {
                setA(String(big));
                setB(String(big * d));
                setShown(true);
                setMsg({ text: `Watch: ${d} × ${big} = ${big * d} fits. ${d} × ${big >= 10 ? big + 10 : big + 1} = ${d * (big >= 10 ? big + 10 : big + 1)} is too many. Now tap Check.`, ok: true });
              })}
            </div>
          </>
        )
      )}
      {msg && (selfHelp || msg.ok) && (
        <ReadAloud as="p" className={`feedback ${msg.note ? "" : msg.ok ? "good" : "bad"}`} role="alert" autoPlayKey={`${parts.length}-${pending ? "l" : "p"}-${miss}-${msg.text}`}>
          {msg.text}
          {selfHelp && !msg.ok && miss === 1 && !pending ? ` ${big >= 10 ? `Try tens: ${d} × 10 = ${d * 10}.` : `Use a times fact for ${d}.`}` : ""}
        </ReadAloud>
      )}
      {selfHelp && <StuckBox {...ptr} early />}
    </div>
  );
}

/**
 * The box as written lines (the Unit 4 Test's form, and about half of the Practice box draws; round 1,
 * C1-16): the biggest tens number, what is left, the rest, add the parts, the answer.
 */
export function boxLines(n: number, d: number, form: AnsForm, o: { plain?: boolean } = {}): { lines: WrittenLine[]; meta: DLineMeta[] } {
  const [t, r1] = bestParts(n, d);
  const q = Math.floor(n / d);
  const r = n % d;
  const L = n - d * t;
  const b = (id: string, answer: number, tone?: number | "c", digits = 2, say?: string) => (o.plain ? { blank: { id, answer, digits } } : box(id, answer, tone, digits, say));
  const lines: WrittenLine[] = [
    { label: "Pick the biggest tens number.", bits: [`${d} × `, b("t", t, 1), " = ", b("tp", d * t, undefined, 3)], note: o.plain ? undefined : `(Don't go past ${n}.)` },
    { label: "What is left.", bits: [`${n} − `, b("tl", d * t, undefined, 3), " = ", b("l", L, undefined, 3)] },
    { label: "Pick the rest.", bits: [`${d} × `, b("o", r1, 0, 1), " = ", b("op", d * r1)], note: o.plain ? undefined : `(Leave less than ${d}.)` },
    { label: "Add the parts.", bits: [b("s1", t, 1), " + ", b("s2", r1, 0, 1), " = ", b("s", q)] },
    // Round 4 (Mr. Lee 2026-12-12): never R 0.
    r === 0
      ? { label: "Answer.", bits: [`${n} ÷ ${d} = `, b("a", q)] }
      : form === "R"
        ? { label: "Answer.", bits: [`${n} ÷ ${d} = `, b("a", q), " R ", b("ar", r, "c", 1)] }
        : { label: "Answer.", bits: [`${n} ÷ ${d} = `, b("a", q), " with ", b("ar", r, "c", 1), " left over"] },
  ];
  const meta: DLineMeta[] = [
    {
      kind: "fact",
      k: 1,
      i: 0,
      hint: `Try tens: ${d} × 10 = ${d * 10}, ${d} × 20 = ${d * 20}. Which is the biggest that fits in ${n}?`,
      diagnose: ([x, y]) => {
        if (x === null || y === null) return null;
        if (d * x !== y) return `${d} × ${x} is not ${y}.`;
        if (y > n) return `${d} × ${x} = ${y}. That is more than ${n}.`;
        if (x % 10 !== 0) return "Pick a tens number, like 10, 20 or 30.";
        if (d * (x + 10) <= n) return `There is room for more groups of ${d}. Try a bigger tens number.`;
        return null;
      },
    },
    { kind: "left", k: 0, i: 0, hint: `Take what the pick used away from ${n}.`, diagnose: ([x, y]) => (x !== null && x !== d * t ? "Use the answer of the line above." : y !== null && y === n + d * t ? "Take away. Do not add." : null) },
    {
      kind: "fact",
      k: 0,
      i: 1,
      hint: `Use the biggest times fact for ${d} that fits what is left.`,
      diagnose: ([x, y]) => (x === null || y === null ? null : d * x !== y ? `${d} × ${x} is not ${y}.` : y > L ? `${y} is more than ${L}.` : L - y >= d ? `There is room for another group of ${d}. Try a bigger fact.` : null),
    },
    { kind: "combine", k: 0, i: 0, hint: "Add the numbers you picked: the tens number and the rest.", diagnose: ([x, y, z]) => (z !== null && x !== null && y !== null && z === n ? `${n} is inside the box. Add the numbers you picked.` : null) },
    { kind: "answer", k: 0, i: 0, hint: r === 0 ? "The sum is the answer." : "The sum is the answer. What is left at the end is the remainder." },
  ];
  return { lines, meta };
}

/** The parts on top, added ("30 + 9 = ☐"). */
export const PartsText = ({ n, d, store }: { n: number; d: number; store: BoxStore }) => <>{fullParts(n, d, store).join(" + ")}</>;

/** The best picks in words ("4 × 30 = 120, then 4 × 9 = 36"). */
export const bestPicksText = (n: number, d: number) =>
  bestParts(n, d)
    .map((p) => `${d} × ${p} = ${d * p}`)
    .join(", then ");

export { Vi };
