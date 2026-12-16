import { useEffect, useRef, useState, type ReactNode } from "react";
import { LinesBoard, isBlank, lineCells, type WrittenLine, type BoardCheckStep } from "../../shared/components/StepLines";
import type { BoardCell, BoardCellFn, BoardView, CellsStep, ChoiceStep, CustomStep, NumberStep, RatioStep, VisualHelp } from "../../shared/engine/types";
import { customStep, pointing } from "../../shared/engine/types";
import { HundredChart } from "../../shared/anim/HundredChart";
import { ShowMe } from "../../shared/anim/StepCheck";
import { sieveCountFrames } from "./diagrams/fmScenes";
import { nodeText } from "../../shared/engine/noRepeat";
import { ReadAloud } from "../../shared/tts/ReadAloud";
import { QuestionHead } from "../../shared/components/KCheck";
import { clearLookHere, lookHere } from "../../shared/lib/lookHere";
import { useWatchMissLock } from "../../shared/anim/watchFirst";
import { sayText } from "../../shared/tts/speechEngine";
import { useTtsEnabled } from "../../shared/tts/ttsContext";
import type { ExploreTarget } from "../../shared/components/CfuPointers";
import { PICK_SAY, PICK_SIGNS, PRIME_PICK_SAY, factorCount, factorList, factorPairs, listLines, pairCount, placeHint, plural, randInt, type ListLine } from "./lib/fmLogic";

/*
 * MG8 Factors, Multiples & Patterns: the factor-pair list (Mr. Lee 2026-12-13,
 * decisions 6A, 7A, 8A, 9A) as the shared written-method template (StepLines),
 * and two tap widgets (the primes to 20, the sieve).
 *
 * The list checks 1, 2, 3, … in order, one line per number. Each line is two
 * steps: tap ✓ (a factor), ✗ (not a factor) or 🛑 (stop: the other number is
 * one you already tried; Mr. Lee's round 4 decision D1, 2026-12-15), then type
 * the line. A line's boxes show only after its tap, and the next line shows only
 * when this one is done, so the board never tells where the list stops.
 * Round 4 (item 4): a tap is checked on tap, a typed line on Enter (`tapCheck`);
 * only the Count and All factors lines keep a Check button.
 */

// ============================================================================
// Boxes and the line text
// ============================================================================

const B = (id: string, answer: number, digits = 2, o: Partial<BoardCell> = {}): { blank: BoardCell } => ({ blank: { id, answer, digits, ...o } });

/** The text of a line with its boxes filled in. */
export const lineText = (l: WrittenLine) => l.bits.map((b) => (isBlank(b) ? (b.blank.signs ? b.blank.signs[b.blank.answer] : String(b.blank.answer)) : nodeText(b as ReactNode))).join("");

export type ListStepKind = "pick" | "boxes" | "count" | "all";
export interface ListStep {
  kind: ListStepKind;
  /** The list line (pick / boxes). */
  line: number;
  l?: ListLine;
  step: CellsStep;
  /** The BoardCheck form (hint, Show me, diagnose). */
  check: BoardCheckStep;
}

export interface ListBuild {
  lines: ListLine[];
  steps: ListStep[];
  /** The board; `offset`: steps of the problem before the list's first step. */
  board: (offset?: number) => (cell: BoardCellFn, view: BoardView) => ReactNode;
  /** The lines as written once everything is filled (wrap-ups, Show me). */
  doneText: string[];
}

/** The stop line's note once it is done (D1): "8 was already tried. Stop." */
export const stopNote = (l: ListLine) => (l.sq ? `The other factor is ${l.d} itself. Stop.` : `${l.q} was already tried. Stop.`);

/** A wrong groups count on a line (round 4, item 26): too many groups, or one more still fits. */
const groupsWhy = (n: number, d: number, v: number | null): string | null => {
  if (v === null) return null;
  if (d * v > n) return `${d} × ${v} = ${d * v}. That is more than ${n}.`;
  if (d * (v + 1) <= n) return `${d} × ${v} = ${d * v}. One more group of ${d} still fits.`;
  return null;
};

/** Why a typed list of factors is not right yet (round 4, item 8: each common mistake its own line). Null: no named reason. */
export function allFactorsWhy(n: number, typed: number[]): string | null {
  const fs = factorList(n);
  const bad = typed.find((v) => v === 0 || n % v !== 0);
  if (bad !== undefined) return `${bad} is not a factor of ${n}. ${n} ÷ ${bad} has something left over.`;
  const twice = typed.find((v, i) => typed.indexOf(v) !== i);
  if (twice !== undefined) return twice * twice === n ? `${twice} × ${twice} uses ${twice} twice. Write ${twice} only once.` : `${twice} is written twice. Write each factor only once.`;
  if (!typed.includes(1)) return `Start with 1. 1 × ${n} = ${n}, so 1 is a factor.`;
  if (!typed.includes(n)) return `End with ${n}. 1 × ${n} = ${n}, so ${n} is a factor.`;
  if (fs.some((f) => !typed.includes(f))) return "Some factors are missing. Write both numbers of each check ✓ line.";
  if (typed.some((v, i) => i > 0 && typed[i - 1] > v)) return "Write them from smallest to biggest.";
  return null;
}

/**
 * Build the list for n. `mode` "prime" (Unit 3) tries 2, 3, 4, … and stops at the first factor or
 * the stop (round 4, item 13: no skipped even numbers). `count`: a last "n has ☐ factor pairs."
 * line; `all`: then every factor smallest to biggest (6A). `p`: an id prefix (two lists in one problem).
 */
export function buildList(n: number, mode: "pairs" | "prime", o: { count?: boolean; all?: boolean; p?: string; look?: (s: ListStepKind, l?: ListLine) => ExploreTarget | undefined } = {}): ListBuild {
  const { lines } = listLines(n, mode);
  const p = o.p ?? "";
  const steps: ListStep[] = [];
  const forms: { label: string; pick: BoardCell; bits: WrittenLine["bits"]; doneNote?: string }[] = [];
  lines.forEach((l, i) => {
    const pick: BoardCell = { id: `${p}k${i}`, answer: l.pick, signs: PICK_SIGNS, signSay: mode === "prime" ? PRIME_PICK_SAY : PICK_SAY };
    const { d, q, r } = l;
    let bits: WrittenLine["bits"] = [];
    let doneNote: string | undefined;
    switch (l.form) {
      case "pair":
        bits = [`${d} × `, B(`${p}a${i}`, q), ` = ${n}`];
        if (l.sq) doneNote = stopNote(l);
        break;
      case "between":
        bits = [`${d} × ${q} = `, B(`${p}a${i}`, d * q), `, ${d} × ${q + 1} = `, B(`${p}b${i}`, d * (q + 1)), `. ${n} is between.`];
        break;
      case "R":
        bits = [`${n} ÷ ${d} = `, B(`${p}a${i}`, q), " R ", B(`${p}b${i}`, r, 1)];
        break;
      case "stop":
        // D1: the stop line finds the other number, then says it was already tried (after the boxes).
        bits = r ? [`${n} ÷ ${d} = `, B(`${p}a${i}`, q), " R ", B(`${p}b${i}`, r, 1)] : [`${n} ÷ ${d} = `, B(`${p}a${i}`, q)];
        doneNote = stopNote(l);
        break;
    }
    forms.push({ label: `Try ${d}.`, pick, bits, doneNote });
    const look = o.look;
    // D1: one hint for every pick, so the hint never tells which sign.
    const pickHint = `Find ${n} ÷ ${d}. Is anything left over? Is the other number one you already tried?`;
    // Round 1, C1-14 + E1-03: Show me names the pick and its reason, never the next box's number, and
    // says the sign's word (the voice skips ✓ ✗ 🛑).
    const pickShow =
      l.form === "pair"
        ? l.sq
          ? `${d} × ${d} = ${n}. ${d} is a factor, and the other number is ${d} itself. Tap check ✓. It is the last line.`
          : `${d} is a factor of ${n}. Nothing is left over. Tap check ✓.`
        : l.form === "stop"
          ? `${n} ÷ ${d} is less than ${d}. The other number was already tried. Tap stop 🛑.`
          : q === d
            ? `${d} is not a factor of ${n}. ${n} ÷ ${d} is ${d} and some left over. ${d} was not tried before. Tap cross ✗.`
            : `${d} is not a factor of ${n}. Something is left over. Tap cross ✗.`;
    // Round 4, item 26: each wrong sign gets its own line.
    const pickDiag = (vals: (number | null)[]): string | null => {
      const v = vals[0];
      if (v === null || v === l.pick) return null;
      if (l.form === "stop") {
        if (v === 0) return r === 0 ? `${d} is a factor. But the other number is less than ${d}. You already have this pair. Tap stop 🛑.` : `Find ${n} ÷ ${d}. Is anything left over? Is the other number one you already tried?`;
        return `Find ${n} ÷ ${d}. The other number is less than ${d}. Was it already tried?`;
      }
      if (l.form === "pair") {
        if (l.sq) return v === 2 ? `${d} is a factor of ${n}. Tap check ✓ first. It is the last line.` : `Multiply ${d} × ${d}. Do you get ${n}?`;
        return v === 1 ? `Skip count by ${d}. Do you land right on ${n}?` : `Find ${n} ÷ ${d}. The other number is more than ${d}. It was not tried yet.`;
      }
      if (v === 0) return `Skip count by ${d}. Do you land right on ${n}, or hop over it?`;
      return q === d
        ? `${n} ÷ ${d} is ${d} and some left over. ${d} is the number you are trying now. It was not tried before. Keep going.`
        : `Find ${n} ÷ ${d}. The other number is more than ${d}. It was not tried yet.`;
    };
    const pickPrompt = "Tap check ✓, cross ✗ or stop 🛑.";
    const pickStep: CellsStep = { kind: "cells", prompt: pickPrompt, hint: pickHint, explain: pickShow.replace(/ Tap .*$/, ""), showMe: pickShow, cells: [pick], answerLabel: PICK_SIGNS[l.pick], diagnose: (vals) => pickDiag(vals), tapCheck: true };
    steps.push({ kind: "pick", line: i, l, step: pickStep, check: { cells: [pick], hint: pickHint, show: pickShow, look: look?.("pick", l), diagnose: pickDiag, name: `Try ${d}. Is it a factor, not a factor, or time to stop?`, tapCheck: true } });
    const cells = bits.filter(isBlank).map((b) => b.blank);
    if (!cells.length) return;
    // Round 1, C1-09 (Mr. Lee Q1): past the times table, share by place (MG8 Dividing Bigger Numbers).
    const past = q > 10 && d > 1;
    const hint =
      l.form === "pair"
        ? l.sq
          ? `${d} × what = ${n}?`
          : past
            ? `How many groups of ${d} make ${n}? ${placeHint(n, d)}`
            : `How many groups of ${d} make ${n}?`
        : l.form === "between"
          ? `Skip count by ${d}. Which two numbers is ${n} between?`
          : l.form === "R"
            ? `${n} is past the times table. ${placeHint(n, d)} What is left over?`
            : r
              ? `How many groups of ${d} fit in ${n}? What is left over?`
              : `How many groups of ${d} make ${n}?`;
    const filled = lineText({ label: "", bits });
    const diag = (vals: (number | null)[]): string | null => {
      if (l.form === "between") {
        if (vals[0] === d * (q + 1) && vals[1] === d * q) return "Write the smaller one first.";
        if (vals[0] !== null && vals[0] !== d * q) return `${d} × ${q} is not ${vals[0]}. Skip count by ${d} again.`;
        if (vals[1] !== null && vals[1] !== d * (q + 1)) return `${d} × ${q + 1} is not ${vals[1]}. Add ${d} more to ${d * q}.`;
        return null;
      }
      if ((l.form === "R" || (l.form === "stop" && r)) && vals[1] !== null && vals[1] >= d) return `The remainder must be less than ${d}.`;
      const g = groupsWhy(n, d, vals[0]);
      if (g) return g;
      if ((l.form === "R" || l.form === "stop") && r && vals[0] === q && vals[1] !== r) return `${d} × ${q} = ${d * q}. How many more to get to ${n}?`;
      return null;
    };
    const st: CellsStep = { kind: "cells", prompt: "Fill in this line. Then tap return.", hint, explain: filled, cells, answerLabel: filled, diagnose: (vals) => diag(vals), tapCheck: true };
    steps.push({ kind: "boxes", line: i, l, step: st, check: { cells, hint, show: `Watch: ${filled}`, look: look?.("boxes", l), diagnose: diag, name: "Fill in this line. Then tap return.", tapCheck: true } });
  });
  const extra: { label: string; bits: WrittenLine["bits"] }[] = [];
  if (mode === "pairs" && o.count) {
    const c = pairCount(n);
    const bits: WrittenLine["bits"] = [`${n} has `, B(`${p}cnt`, c, 1), c === 1 ? " factor pair." : " factor pairs."];
    extra.push({ label: "Count.", bits });
    const cells = bits.filter(isBlank).map((b) => b.blank);
    const hint = "Count the check ✓ lines. Each one is a factor pair.";
    const said = `${n} has ${plural(c, "factor pair", "factor pairs")}.`;
    const pairsSaid = factorPairs(n).map(([a, b2]) => `${a} and ${b2}`).join(", ");
    const diag = (vals: (number | null)[]): string | null => {
      const v = vals[0];
      if (v === factorCount(n) && v !== c) return "That is the number of factors. Count the pairs: the check ✓ lines.";
      if (v === lines.length) return "That is every line. Count only the check ✓ lines.";
      if (v !== null && v !== c) return `Count the check ✓ lines again: ${pairsSaid}.`;
      return null;
    };
    steps.push({ kind: "count", line: lines.length, step: { kind: "cells", prompt: "Fill in this line.", hint, explain: said, cells, answerLabel: String(c), diagnose: diag }, check: { cells, hint, show: `Watch: ${pairsSaid}. ${said}`, look: o.look?.("count"), diagnose: diag, name: "How many factor pairs?" } });
  }
  if (mode === "pairs" && o.all) {
    const fs = factorList(n);
    const bits: WrittenLine["bits"] = [];
    fs.forEach((f, k) => {
      if (k) bits.push(", ");
      bits.push(B(`${p}f${k}`, f));
    });
    extra.push({ label: "All factors.", bits });
    const cells = bits.filter(isBlank).map((b) => b.blank);
    const hint = "Write both numbers of each check ✓ line. Go from smallest to biggest.";
    const diag = (vals: (number | null)[]): string | null => allFactorsWhy(n, vals.filter((v): v is number => v !== null));
    steps.push({ kind: "all", line: lines.length + extra.length - 1, step: { kind: "cells", prompt: "Fill in this line.", hint, explain: fs.join(", "), cells, answerLabel: fs.join(", "), diagnose: (vals) => diag(vals) }, check: { cells, hint, show: `Watch: ${fs.join(", ")}.`, look: o.look?.("all"), diagnose: diag, name: "Write all the factors, smallest to biggest." } });
  }

  // Which step starts each line (pick steps), so the board shows a line only once it is reached.
  const pickAt = lines.map((_, i) => steps.findIndex((s) => s.kind === "pick" && s.line === i));
  const extraAt = extra.map((_, k) => steps.findIndex((s) => (s.kind === "count" || s.kind === "all") && s.line === lines.length + k));
  const board =
    (offset = 0) =>
    (cell: BoardCellFn, view: BoardView) => {
      const cur = view.finished ? Infinity : view.step - offset;
      const shown: WrittenLine[] = [];
      let now = -1;
      forms.forEach((f, i) => {
        if (cur < pickAt[i]) return;
        const open = cur > pickAt[i];
        shown.push({ label: f.label, bits: [{ blank: f.pick }, " ", ...(open ? f.bits : [])], doneNote: open ? f.doneNote : undefined, note: undefined });
        const next = i + 1 < forms.length ? pickAt[i + 1] : extraAt[0] ?? Infinity;
        if (cur >= pickAt[i] && cur < next) now = shown.length - 1;
      });
      extra.forEach((x, k) => {
        if (cur < extraAt[k]) return;
        shown.push({ label: x.label, bits: x.bits });
        if (cur === extraAt[k]) now = shown.length - 1;
      });
      return <LinesBoard lines={shown} cell={cell} now={view.finished || cur === Infinity ? shown.length : Math.max(0, now)} />;
    };
  const doneText = [...forms.map((f) => `${f.label} ${lineText({ label: "", bits: [{ blank: f.pick }, " ", ...f.bits] })}${f.doneNote ? ` ${f.doneNote}` : ""}`.trim()), ...extra.map((x) => `${x.label} ${lineText({ label: "", bits: x.bits })}`)];
  return { lines, steps, board, doneText };
}

/**
 * The Test's whole-list prompt (round 2, C2-01 + E2-01): it says the lines past the stop stay empty.
 * Round 3, E3-07: "the next lines" (the lines below the stop, not every line).
 */
export const AFTER_STOP = "After stop 🛑, leave the next lines empty.";
export const wholeListPrompt = (n: number) => `Find every factor pair of ${n}. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. ${AFTER_STOP}`;
/** D1 in one line (hints, Key Ideas). */
export const STOP_RULE = "For each number, find the other number. Stop when the other number is one you already tried.";

/** A sign as written and said in a review or Show me line (round 3, E3-01 + E3-02): the word, then the sign. */
const SIGN_WORD = ["Check ✓", "Cross ✗", "Stop 🛑"];

/**
 * A Test's whole list (8A): line names, every blank, no hints. Every line has the same shape
 * ("☐ 7 × ☐ = 72"), so a line never tells its answer: tap ✓, ✗ or 🛑, and on a ✓ line type the
 * other factor (the box may stay empty on the other lines). Then the count and every factor.
 * Round 1, C1-07: the board runs 1 or 2 lines past the stop (random), so the last line never tells
 * where to stop. Round 2, C2-01: those lines are right when left empty OR marked 🛑 (an empty pick
 * counts as 🛑, `blankAs`), and a tapped sign there can be cleared (tap it again). C2-06: 1 to 4 spare
 * "All factors" boxes (random), so the number of boxes does not tell the count.
 * Round 4 (D1): a square's list ends on its middle pair (✓ 7 × 7 = 49); every line after it is past the stop.
 * `practice` (C2-01): the same board and grading as a Practice step, with a hint, Show me and a
 * named line after a wrong Check.
 */
/** What an empty pick on a real list line counts as: no sign (never right). */
const NO_SIGN = 9;
/**
 * What an empty pick past the stop counts as (round 3, C3-06): "empty", told apart from a tapped 🛑, so
 * the "other pair again" way (✓ on the stop line, then 🛑 on the next line) can ask for a TAPPED 🛑 there.
 * Empty or 🛑 past the stop is still right (`accept`).
 */
const EMPTY_PAST = 8;

export function listTestStep(n: number, prompt: string, o: { practice?: boolean } = {}): CellsStep {
  const { lines } = listLines(n, "pairs");
  const wl: WrittenLine[] = lines.map((l, i) => ({
    label: `Try ${l.d}.`,
    // Round 2, C2-01: a real line's pick may be left empty too (it then counts as no sign, so it is
    // wrong), so a student who stopped too early is not made to tap the later lines (that would tell
    // them the stop is later). Any sign can be cleared by tapping it again.
    bits: [{ blank: { id: `k${i}`, answer: l.pick, signs: PICK_SIGNS, signSay: PICK_SAY, blankOk: true, blankAs: NO_SIGN } }, ` ${l.d} × `, B(`a${i}`, l.form === "pair" ? l.q : 0, 2, { blankOk: true }), ` = ${n}`],
  }));
  const last = lines.length - 1;
  const stopLine = lines[last];
  const square = !!stopLine.sq;
  const lastD = stopLine.d;
  const extra = randInt(1, 2);
  for (let k = 0; k < extra; k++) {
    const d = lastD + 1 + k;
    const i = lines.length + k;
    wl.push({
      label: `Try ${d}.`,
      // Round 3, C3-06: empty counts as EMPTY_PAST (still right, through `accept`), so it is told apart from a tapped 🛑.
      bits: [{ blank: { id: `k${i}`, answer: 2, signs: PICK_SIGNS, signSay: PICK_SAY, blankOk: true, blankAs: EMPTY_PAST } }, ` ${d} × `, B(`a${i}`, 0, 2, { blankOk: true }), ` = ${n}`],
    });
  }
  const c = pairCount(n);
  wl.push({ label: "Count.", bits: [`${n} has `, B("cnt", c, 1), c === 1 ? " factor pair." : " factor pairs."] });
  const fs = factorList(n);
  const spare = randInt(1, 4);
  const fBits: WrittenLine["bits"] = fs.flatMap((f, k) => (k ? [", ", B(`f${k}`, f)] : [B(`f${k}`, f)]));
  for (let k = 1; k <= spare; k++) fBits.push(", ", B(`fx${k}`, 0, 2, { blankOk: true }));
  wl.push({ label: "All factors.", note: "Leave any extra blanks empty.", bits: fBits });
  // Round 3, E3-02: one short sentence per line, the sign said as a word (the voice skips ✓ ✗ 🛑 and "·").
  const pairsWord = `${n} has ${plural(c, "factor pair", "factor pairs")}.`;
  const text = [...lines.map((l) => `Try ${l.d}. ${SIGN_WORD[l.pick]}.${l.form === "pair" ? ` ${l.d} × ${l.q} = ${n}.` : ""}${l.form === "stop" || l.sq ? ` ${stopNote(l)}` : ""}`), pairsWord, `All factors: ${fs.join(", ")}.`].join(" ");
  const cells = wl.flatMap(lineCells);
  const ix = new Map(cells.map((x, k) => [x.id, k]));
  const get = (vals: (number | null)[], id: string) => vals[ix.get(id)!];
  const pastOk = (pk: number | null, bx: number | null) => (pk === 2 || pk === EMPTY_PAST) && bx === 0;
  /**
   * Which line the student stopped on (-1: neither way). A square: its middle pair, ✓ with the number
   * itself. Otherwise 🛑 on the stop line, or (round 3, C3-06; lead, option B) on a stop line with
   * nothing left over ("Try 9." for 72), ✓ with the other factor (9 × 8 = 72, the pair again) when the
   * NEXT line is a tapped 🛑.
   */
  const stoppedOn = (vals: (number | null)[]): number => {
    if (square) return get(vals, `k${last}`) === 0 && get(vals, `a${last}`) === lastD ? last : -1;
    if (get(vals, `k${last}`) === 2 && get(vals, `a${last}`) === 0) return last;
    if (stopLine.partnerOf !== undefined && get(vals, `k${last}`) === 0 && get(vals, `a${last}`) === stopLine.partnerOf && get(vals, `k${last + 1}`) === 2 && get(vals, `a${last + 1}`) === 0) return last + 1;
    return -1;
  };
  /** The factors typed on the All factors line, in order (empty boxes left out). */
  const typedFactors = (vals: (number | null)[]) => [...fs.map((_, k) => get(vals, `f${k}`)), ...Array.from({ length: spare }, (_, k) => get(vals, `fx${k + 1}`))].filter((v): v is number => v !== null && v !== 0);
  /** Right: the default answers, but empty past the stop (EMPTY_PAST) also counts, and the "pair again" way (C3-06). */
  const accept = (vals: (number | null)[]): boolean => {
    for (let i = 0; i < last; i++) {
      const l = lines[i];
      if (get(vals, `k${i}`) !== l.pick) return false;
      if (get(vals, `a${i}`) !== (l.form === "pair" ? l.q : 0)) return false;
    }
    const s = stoppedOn(vals);
    if (s < 0) return false;
    for (let i = s + 1; i < lines.length + extra; i++) if (!pastOk(get(vals, `k${i}`), get(vals, `a${i}`))) return false;
    if (get(vals, "cnt") !== c) return false;
    if (fs.some((f, k) => get(vals, `f${k}`) !== f)) return false;
    for (let k = 1; k <= spare; k++) if (get(vals, `fx${k}`) !== 0) return false;
    return true;
  };
  /** Practice only: name the first line that is off (vals: a sign box's index; an empty box as it counts). E3-03: "the Try 9 line". */
  const diagnose = (vals: (number | null)[]): string | null => {
    const s = stoppedOn(vals);
    for (let i = 0; i < lines.length + extra; i++) {
      const l = lines[i];
      const d = l ? l.d : lastD + 1 + (i - lines.length);
      const pk = get(vals, `k${i}`);
      const bx = get(vals, `a${i}`);
      if (s === last + 1 && i === last) continue; // the "pair again" way: ✓ on the stop line is right.
      if (s === last + 1 && i === last + 1) continue; // … and the tapped 🛑 after it.
      if (!l) {
        if (s === -1 && i === last + 1 && pk !== 2 && stopLine.partnerOf !== undefined && get(vals, `k${last}`) === 0 && get(vals, `a${last}`) === stopLine.partnerOf)
          return `${lastD} × ${stopLine.partnerOf} is ${stopLine.partnerOf} × ${lastD}, a pair you already have. Tap stop 🛑 on the Try ${d} line.`;
        if (!pastOk(pk, bx)) return square && i === lines.length && pk !== 2 && pk !== EMPTY_PAST ? `${lastD} × ${lastD} = ${n}. The other factor is ${lastD} itself, so the list stopped there. ${AFTER_STOP}` : AFTER_STOP;
        continue;
      }
      if (pk === NO_SIGN) return `Tap a sign on the Try ${d} line. Find ${n} ÷ ${d}. Is the other number one you already tried?`;
      if (i === last && !square && pk === 0 && l.partnerOf !== undefined && bx !== l.partnerOf) return `Look again at the Try ${d} line. ${d} × what = ${n}?`;
      if (i === last && !square && pk === 0 && l.partnerOf !== undefined) continue; // checked on the next line
      if (pk !== l.pick) {
        if (l.form === "stop") return `Look again at the Try ${d} line. ${n} ÷ ${d} is less than ${d}. Was the other number already tried?`;
        if (pk === 2) return l.sq ? `Look again at the Try ${d} line. Multiply ${d} × ${d}. Is ${d} a factor of ${n}? A factor gets check ✓, even on the last line.` : `Look again at the Try ${d} line. Find ${n} ÷ ${d}. The other number was not tried yet. Keep going.`;
        return `Look again at the Try ${d} line. Is ${d} a factor of ${n}? Skip count by ${d}.`;
      }
      if (l.form === "pair" && bx !== l.q) return `Look again at the Try ${d} line. ${d} × what = ${n}?`;
      if (l.form !== "pair" && bx !== null && bx !== 0) return `On the Try ${d} line, leave the blank empty. Type the other factor only on a check ✓ line.`;
    }
    if (get(vals, "cnt") !== c) return s === last + 1 && get(vals, "cnt") === c + 1 ? `${lastD} × ${stopLine.partnerOf} is a pair you already have. Count it once.` : get(vals, "cnt") === factorCount(n) ? "That is the number of factors. Count the pairs: the check ✓ lines." : "Count the check ✓ lines.";
    const typed = typedFactors(vals);
    const why = allFactorsWhy(n, typed);
    if (why) return why;
    if (typed.length === fs.length && typed.every((v, k) => v === fs[k])) return "Write the factors in the first blanks, with no empty blank between them.";
    return "Leave any extra blanks empty.";
  };
  /** Round 3, C3-03 + E3-01: the Test review prints the signs (and says their words), never their index numbers. */
  const inputText = (inputs: string[]): string => {
    const raw = (id: string) => (inputs[ix.get(id)!] ?? "").trim();
    const out: string[] = [];
    for (let i = 0; i < lines.length + extra; i++) {
      const d = i < lines.length ? lines[i].d : lastD + 1 + (i - lines.length);
      const pk = raw(`k${i}`);
      const bx = raw(`a${i}`);
      const sign = pk === "" ? "Empty." : `${SIGN_WORD[Number(pk)] ?? "?"}.`;
      out.push(`Try ${d}. ${sign}${bx ? ` ${d} × ${bx} = ${n}.` : pk === "0" ? ` ${d} × ☐ = ${n}.` : ""}`);
    }
    out.push(`${n} has ${raw("cnt") || "☐"} factor ${raw("cnt") === "1" ? "pair" : "pairs"}.`);
    const typed = [...fs.map((_, k) => raw(`f${k}`) || "☐"), ...Array.from({ length: spare }, (_, k) => raw(`fx${k + 1}`)).filter(Boolean)];
    out.push(`All factors: ${typed.join(", ")}.`);
    return out.join(" ");
  };
  return {
    kind: "cells",
    prompt,
    hint: o.practice ? `Go in order: 1, 2, 3 and so on. ${STOP_RULE} ${AFTER_STOP}` : "",
    showMe: o.practice ? `Watch: ${text}` : undefined,
    explain: `${n}: ${lines.filter((l) => l.form === "pair").map((l) => `${l.d} × ${l.q}`).join(", ")}. All factors: ${fs.join(", ")}.`,
    cells,
    board: (cell) => <LinesBoard lines={wl} cell={cell} />,
    answerLabel: text,
    inputText,
    accept,
    diagnose: o.practice ? diagnose : undefined,
  };
}

/** The sort as text (round 3, C3-03 + E3-01): "17: P, prime. 21: C, composite." An empty box: "empty". */
export const sortText = (nums: number[], picks: (number | string | null | undefined)[]) =>
  nums.map((v, i) => {
    const p = picks[i] === undefined || picks[i] === null || picks[i] === "" ? -1 : Number(picks[i]);
    return `${v}: ${p >= 0 && p < KIND_SAY.length - 1 ? KIND_SAY[p] : "empty"}.`;
  }).join(" ");

/**
 * One blank on one line where more than one number is right (round 1, C1-05 "Type a multiple of 7
 * that is even", C1-06 "n is also a multiple of ☐"): `ok` says which numbers count; `answer` is the
 * one Show me gives.
 */
export function anyOfStep(prompt: ReactNode, label: string, answer: number, ok: (v: number) => boolean, o: { hint: ReactNode; explain: ReactNode; why: (v: number) => string | null }): CellsStep {
  return linesStep(prompt, [{ label, bits: [B("any", answer, 3)] }], {
    hint: o.hint,
    explain: o.explain,
    accept: (vals) => vals[0] !== null && ok(vals[0]),
    diagnose: (vals) => (vals[0] === null ? null : o.why(vals[0])),
  });
}

/** A plain cells step over a few written lines (Practice and Tests: sort, sums). */
export function linesStep(prompt: ReactNode, wl: WrittenLine[], o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; diagnose?: CellsStep["diagnose"]; accept?: CellsStep["accept"] }): CellsStep {
  return {
    accept: o.accept,
    kind: "cells",
    prompt,
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    cells: wl.flatMap(lineCells),
    board: (cell) => <LinesBoard lines={wl} cell={cell} />,
    answerLabel: wl.map(lineText).join(" · "),
    diagnose: o.diagnose,
  };
}

// ============================================================================
// Prime, composite or neither (11A sort): sign boxes P / C / N
// ============================================================================

export const KIND_SIGNS = ["P", "C", "N"];
export const KIND_SAY = ["P, prime", "C, composite", "N, neither", "P, C or N"];
export const kindIx = (k: "prime" | "composite" | "neither") => (k === "prime" ? 0 : k === "composite" ? 1 : 2);

/** The sort lines: one number per line, a P / C / N box after it. */
export const sortLines = (nums: number[], kinds: ("prime" | "composite" | "neither")[], p = "s"): WrittenLine[] =>
  nums.map((v, i) => ({ label: String(v), bits: [{ blank: { id: `${p}${i}`, answer: kindIx(kinds[i]), signs: KIND_SIGNS, signSay: KIND_SAY } }] }));

// ============================================================================
// Tap widgets: the primes up to 20 (Check, re-check) and the sieve (Practice)
// ============================================================================

const SLASH: React.CSSProperties = { position: "absolute", left: 6, right: 6, top: "50%", height: 3, background: "var(--bad)", transform: "rotate(-35deg)", borderRadius: 2 };

/** A grid of number buttons, 5 to a row. `mode` "circle": picked ones are lit; "cross": picked ones get a red slash. */
export function TapGrid({ nums, picked, onToggle, mode, ring, locked, gone }: { nums: number[]; picked: number[]; onToggle: (v: number) => void; mode: "circle" | "cross"; ring?: number[]; locked?: boolean; gone?: number[] }) {
  return (
    <div className="fmp-tap-grid" role="group" aria-label={`Numbers ${nums[0]} to ${nums[nums.length - 1]}`}>
      {nums.map((v) => {
        const on = picked.includes(v);
        const out = gone?.includes(v);
        return (
          <button
            key={v}
            type="button"
            className={`tap-option${on && mode === "circle" ? " on" : ""}`}
            aria-pressed={on}
            aria-label={`${v}${out ? ", crossed out" : on ? (mode === "cross" ? ", crossed out" : ", picked") : ""}`}
            disabled={locked || out}
            onClick={() => onToggle(v)}
            style={{ position: "relative", outline: ring?.includes(v) ? "3px dashed var(--qc)" : undefined, outlineOffset: 2 }}
          >
            <span style={{ opacity: out ? 0.4 : 1 }}>{v}</span>
            {(out || (on && mode === "cross")) && <span aria-hidden style={SLASH} />}
          </button>
        );
      })}
    </div>
  );
}

const toggle = (xs: number[], v: number) => (xs.includes(v) ? xs.filter((x) => x !== v) : [...xs, v]);
const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((v) => b.includes(v));

/**
 * A Check question: tap every number of a set (the primes up to 20). Help ladder as every Check: the
 * 1st miss says what is off and gives Look here; the 2nd gives Show me (the right ones outlined, then
 * the student taps them). A miss before the Watch was played greys the Check and plays Look here.
 * `then`: a follow-up shown once this part is right (it calls onComplete).
 */
export function TapSetCheck({
  n,
  prompt,
  nums,
  answer,
  hint,
  show,
  praise,
  look,
  then,
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  nums: number[];
  answer: number[];
  hint: string;
  show: string;
  praise: string;
  look?: ExploreTarget;
  then?: (done: () => void) => ReactNode;
  onComplete?: () => void;
}) {
  const [picked, setPicked] = useState<number[]>([]);
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [showOpen, setShowOpen] = useState(false);
  const [right, setRight] = useState(false);
  const missLock = useWatchMissLock();
  const tts = useTtsEnabled();
  const lit = useRef<string | null>(null);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;
  useEffect(() => () => {
    if (lit.current) clearLookHere(lit.current);
  }, []);
  useEffect(() => {
    if (right && !then) doneRef.current?.();
  }, [right, then]);
  const goThere = (t: ExploreTarget) => {
    lit.current = t.target;
    lookHere(t.target);
  };
  const check = () => {
    if (sameSet(picked, answer)) {
      if (lit.current) clearLookHere(lit.current);
      setRight(true);
      setMsg(null);
      return;
    }
    const missed = answer.filter((v) => !picked.includes(v)).length;
    const extra = picked.filter((v) => !answer.includes(v));
    setWrong((w) => w + 1);
    setMsg(extra.length ? `${extra[0]} is not prime. ${hint}` : `${missed} more to find. ${hint}`);
    if (look && missLock()) goThere(look);
  };
  return (
    <div className="align-stack-wrap" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <TapGrid
        nums={nums}
        picked={picked}
        mode="circle"
        ring={showOpen && !right ? answer : undefined}
        locked={right}
        onToggle={(v) => {
          setPicked((p) => toggle(p, v));
          setMsg(null);
        }}
      />
      {!right && (
        <div className="board-tools" data-readaloud-part>
          <button className="btn primary" type="button" disabled={!picked.length} onClick={check}>
            Check
          </button>
          {wrong >= 1 && look && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                if (tts) sayText(`tapset-look-${n}`, look.say ?? "Look here.");
                goThere(look);
              }}
            >
              👀 Look here
            </button>
          )}
          {wrong >= 2 && !showOpen && (
            <button type="button" className="btn primary show-me-btn" onClick={() => setShowOpen(true)}>
              🙋 Show me
            </button>
          )}
        </div>
      )}
      {!right && showOpen && (
        <ReadAloud as="p" className="feedback" role="alert" autoPlayKey={`tapset-show-${n}`}>
          {show} <span className="muted">Now tap them.</span>
        </ReadAloud>
      )}
      {!right && msg && !showOpen && (
        <ReadAloud as="p" className="feedback bad" role="alert" autoPlayKey={`tapset-${n}-${wrong}`}>
          {msg}
        </ReadAloud>
      )}
      {right && (
        <ReadAloud as="p" className="feedback good" role="status" autoPlayKey={`tapset-ok-${n}`}>
          {praise}
        </ReadAloud>
      )}
      {right && then?.(() => doneRef.current?.())}
    </div>
  );
}

/** "9 and 15", "4, 6 and 8". */
const listAnd = (xs: number[]) => (xs.length < 2 ? String(xs[0]) : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** A sieve step (10C): tap to cross out every multiple of p in the range (not p itself). Earlier primes' crosses stay. */
export function sieveStep(lo: number, hi: number, p: number, before: number[]): CustomStep {
  const nums = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  // p = 1 (round 1, out-of-lane note: a window that starts at 1): cross out 1 itself.
  const want = p === 1 ? nums.filter((v) => v === 1) : nums.filter((v) => v !== p && v % p === 0 && !before.includes(v));
  const st = customStep(
    {
      // Round 1, C1-22 + E1-17: say "already crossed out" only when something is.
      // Round 2, E2-03 + E2-14: when p is on the chart, "Keep 2. Cross out the other multiples of 2." (the
      // Watch's words); "1 is already crossed out." when only 1 is.
      prompt:
        p === 1
          ? "Is 1 prime? If not, cross it out."
          : `${nums.includes(p) ? `Keep ${p}. Cross out the other multiples of ${p}.` : `Cross out the multiples of ${p}.`}${before.length === 1 && before[0] === 1 ? " 1 is already crossed out." : before.length ? " Some numbers are already crossed out." : ""}`,
      // E2-07: the definition first, then 1 = 1 × 1 (so "They" is not read as the two 1s).
      hint: p === 1 ? "A prime has just one factor pair: 1 and itself. They are different numbers. Now look at 1 = 1 × 1." : `Skip count by ${p}. ${want.length ? `The first one here is ${want[0]}.` : `Is every multiple of ${p} here crossed out already?`}`,
      // Round 3, E3-04 (hint above: its honest answer is the right action) + E3-05 (`want` is only what this step crosses out).
      explain: p === 1 ? "1 is not prime." : want.length ? `You crossed out ${listAnd(want)}.` : `No new multiples of ${p} here.`,
      showMe: p === 1 ? "Cross out 1. 1 is not prime." : want.length ? `Cross out ${want.join(", ")}.` : `Nothing new to cross out. Tap Check.`,
    },
    (onDone, onWrong, onEdit, prev) => <SieveTap nums={nums} before={before} want={want} p={p} start={prev?.[0] ? prev[0].split(",").map(Number) : []} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
    want.join(", ") || "none"
  );
  st.grade = (inputs) => sameSet((inputs[0] ?? "").split(",").filter(Boolean).map(Number), want);
  st.inputText = (inputs) => inputs[0] || "none";
  return st;
}

function SieveTap({ nums, before, want, p, start, onDone, onWrong, onEdit }: { nums: number[]; before: number[]; want: number[]; p: number; start: number[]; onDone: (inputs?: string[]) => void; onWrong: (reason?: string) => void; onEdit: () => void }) {
  const [picked, setPicked] = useState<number[]>(start);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <TapGrid
        nums={nums}
        picked={picked}
        gone={before}
        mode="cross"
        onToggle={(v) => {
          setPicked((x) => toggle(x, v));
          onEdit();
        }}
      />
      <div className="board-tools">
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            if (sameSet(picked, want)) return onDone([picked.join(",")]);
            const extra = picked.find((v) => !want.includes(v));
            if (extra === p && p > 1) return onWrong(`${p} is prime. Keep it. Cross out only the other multiples.`);
            if (extra !== undefined) return onWrong(p === 1 ? `Keep ${extra}. Cross out only 1 here.` : `${extra} is not a multiple of ${p}.`);
            onWrong(p === 1 ? "1 is not prime. Cross it out." : `Some multiples of ${p} are not crossed out yet.`);
          }}
        >
          Check
        </button>
      </div>
    </div>
  );
}

/**
 * The sieve's picture column (round 4, items 10–12): the window's chart with every cross-out so far,
 * there in every state of the problem, so the question column never moves and the count step still
 * has the chart. A cross-out step's miss rings the first multiple still to cross (the hint's number);
 * its Show me crosses them. The count step's miss rings the numbers that are not crossed out
 * ("Count these."); its Show me counts them one by one.
 */
export function sieveVisual(lo: number, hi: number, primes: number[]) {
  const nums = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const wants: number[][] = [];
  let gone: number[] = [];
  for (const p of primes) {
    const want = p === 1 ? nums.filter((v) => v === 1) : nums.filter((v) => v !== p && v % p === 0 && !gone.includes(v));
    wants.push(want);
    gone = [...gone, ...want];
  }
  const left = nums.filter((v) => !gone.includes(v));
  const count = sieveCountFrames(lo, hi, gone);
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, primes.length);
    const point = pointing(help, i) && !help?.showMe;
    const crossedUpTo = (k: number) => wants.slice(0, k).flat();
    const kept = (k: number) => primes.slice(0, k + 1).filter((p) => p > 1 && nums.includes(p));
    let body: ReactNode;
    let say = "The chart so far.";
    if (i >= primes.length) {
      // The count step (or finished): every cross-out.
      if (help?.showMe && help.step === primes.length) body = <ShowMe frames={count.frames} from={count.at.counts[0] ?? count.at.end} to={count.at.end} />;
      else {
        body = <HundredChart min={lo} max={hi} maxWidth={340} crossed={gone} circled={done > primes.length ? left : []} rings={point ? left : []} label={`A number chart from ${lo} to ${hi}`} />;
        if (point) say = "Count these: the numbers that are not crossed out.";
      }
    } else {
      const showing = !!help?.showMe && help.step === i;
      const crossed = crossedUpTo(showing ? i + 1 : i);
      const p = primes[i];
      const next = wants[i][0];
      body = <HundredChart min={lo} max={hi} maxWidth={340} crossed={crossed} circled={kept(i)} rings={point && next !== undefined ? [next] : []} label={`A number chart from ${lo} to ${hi}`} />;
      if (point && next !== undefined) say = p === 1 ? "Look at 1." : `Skip count by ${p}. Start here.`;
    }
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 340, maxWidth: "100%" }}>
        <p className="small" style={{ margin: 0, fontWeight: 700 }}>
          {say}
        </p>
        {body}
      </div>
    );
  };
}

// ============================================================================
// Small builders
// ============================================================================

/** "34 ÷ 4 = ☐ R ☐" in two boxes; one box with nothing left over (never R 0, Mr. Lee 2026-12-12). */
export function rPair(n: number, d: number, o: { hint: ReactNode; explain?: ReactNode; showMe?: ReactNode; prompt?: string }): RatioStep | NumberStep {
  const q = Math.floor(n / d);
  const r = n % d;
  const explain = o.explain ?? (r ? `${n} ÷ ${d} = ${q} R ${r}.` : `${n} ÷ ${d} = ${q}.`);
  if (r === 0) return { kind: "number", prompt: o.prompt ?? `${n} ÷ ${d} = ☐`, answer: q, hint: o.hint, explain, showMe: o.showMe, tone: "c" };
  return {
    kind: "ratio",
    prompt: o.prompt ?? `${n} ÷ ${d} = ☐ R ☐`,
    answer: [q, r],
    frame: [`${n} ÷ ${d} = `, " R ", ""],
    tones: "none",
    hint: o.hint,
    explain,
    showMe: o.showMe,
    answerLabel: `${q} R ${r}`,
    diagnose: (a, b) => (b >= d ? `The remainder must be less than ${d}.` : a === r && b === q ? "Switch them. The remainder goes after R." : "Not yet. How many full groups? What is left over?"),
  };
}

/**
 * Maya's list (round 1, E1-23): her pairs on their own lines, so no sentence runs past 18 words
 * ("Maya listed the factor pairs of 60. / 1 and 60, / 2 and 30, … / Did Maya find them all?").
 */
export function mayaPrompt(who: string, n: number, shown: [number, number][], ask = true): ReactNode {
  return (
    <>
      {who} listed the factor pairs of {n}.
      <span style={{ display: "block", margin: "6px 0 6px 12px" }}>
        {shown.map(([a, b], i) => (
          <span key={a} style={{ display: "block" }}>
            {a} and {b}
            {i < shown.length - 1 ? "," : "."}
          </span>
        ))}
      </span>
      {ask && <>Did {who} find them all?</>}
    </>
  );
}

/** A pick step with words (odd / even, prime / composite / neither, factor / multiple). */
export function pickStep(prompt: ReactNode, choices: string[], correct: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; why?: Record<number, string> }): ChoiceStep {
  return { kind: "choice", prompt, choices, correct, hint: o.hint, explain: o.explain, showMe: o.showMe, why: o.why };
}

/** Round 4, item 26: a wrong choice's own message (shared opt-in `ChoiceStep.why`), on any choice step. */
export const withWhy = (st: ChoiceStep, why: Record<number, string>): ChoiceStep => ({ ...st, why });
