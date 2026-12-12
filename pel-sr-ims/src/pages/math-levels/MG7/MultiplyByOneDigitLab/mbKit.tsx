import { useRef, useState, type ReactNode } from "react";
import { checkPic as sharedCheckPic, planVisual as sharedPlanVisual, showMs, type Frame, type PicPlan } from "../../shared/anim/StepCheck";
import { ReadAloud } from "../../shared/tts/ReadAloud";
import { LinesBoard, isBlank, lineCells, type LineBit, type WrittenLine } from "../../shared/components/StepLines";
import type { BoardCell, BoardCellFn, BoardView, CellsStep, ChoiceStep, NumberStep, Step, TestQuestion } from "../../shared/engine/types";
import { nodeText } from "../../shared/engine/noRepeat";
import { PLACES, carryNote, carryWait, digitsOf, placeW, placeWord, toneOf, work, type PlaceWork } from "./mbLogic";
import { partsOf } from "./diagrams/mbScenes";

/*
 * MG7 Multiplying Bigger Numbers: the written steps, the boards (stack, in
 * your head, box) and small builders the unit files share (2026-12-11).
 */

/** Start every Show me at the frame before its action (MG7 round 3 lead add, as in mfKit). */
export const leadIn = (p: PicPlan): PicPlan => (p.from > p.ask ? { ...p, from: Math.max(p.ask, p.from - 1) } : p);
export const checkPic = (frames: Frame[], p: PicPlan, o?: Parameters<typeof sharedCheckPic>[2]) => sharedCheckPic(frames, leadIn(p), o);
export const planVisual = (frames: Frame[], plan: PicPlan[], o?: Parameters<typeof sharedPlanVisual>[2]) => sharedPlanVisual(frames, plan.map(leadIn), o);
/** Hold each step's "Got it" until its Show me has played. */
export const hold = (steps: Step[], frames: Frame[], plan: PicPlan[]) =>
  steps.forEach((st, i) => {
    const p = plan[i] && leadIn(plan[i]);
    if (p && st.kind !== "custom") st.showMeHoldMs = showMs(p.frames ?? frames, p.from, p.to);
  });

/**
 * A box in a line. `tone`: a place (0 ones … 3 thousands), "c" (violet: a carry
 * or the answer), or none. `digits`: the width. Round 1, C1-13: a width never
 * depends on the answer (every box of a kind is the same width), so it can't
 * tell the student how big the answer is.
 */
export function box(id: string, answer: number, tone?: number | "c", digits = 2): { blank: BoardCell } {
  const t = tone === undefined ? undefined : tone === "c" ? "c" : toneOf(tone);
  return { blank: { id, answer, tone: t, digits } };
}
/** The width of a Combine value or answer box (up to 4 digits). */
const WIDE = 4;

/** The text of a line with its numbers filled in ("7 ones × 3 = 21 ones"). */
export const lineText = (l: WrittenLine) => l.bits.map((b) => (isBlank(b) ? String(b.blank.answer) : nodeText(b as ReactNode))).join("");

// ============================================================================
// Written steps (Mr. Lee 2026-12-11): all lines on screen from the start,
// every number typed, ones first. Grammar wins: the word after a box agrees
// with the box's answer ("☐ one" when it is 1).
// ============================================================================

export type LineKind = "ba" | "mult" | "add" | "joined" | "rewrite" | "combine";
export interface LineMeta {
  kind: LineKind;
  /** The place (mult / add / joined / rewrite). */
  k: number;
  hint: string;
  diagnose?: (v: (number | null)[]) => string | null;
}

const w = placeWord;

/**
 * The written lines of n × m. `joined` (fading, 11A): each "Multiply" after the
 * ones and its "Add the carry" are one line ("☐ tens × ☐ + ☐ tens = ☐ tens").
 */
export function writtenLines(n: number, m: number, o: { joined?: boolean } = {}): { lines: WrittenLine[]; meta: LineMeta[] } {
  const ws = work(n, m);
  const L = ws.length;
  const lines: WrittenLine[] = [];
  const meta: LineMeta[] = [];
  let s = 1;
  // Break apart.
  const ba: LineBit[] = [`${n} = `];
  ws
    .slice()
    .reverse()
    .forEach((x, j) => {
      if (j) ba.push(" + ");
      ba.push(box(`ba${x.k}`, x.d, x.k), ` ${w(x.k, x.d)}`);
    });
  lines.push({ label: "Break apart.", bits: ba });
  meta.push({
    kind: "ba",
    k: 0,
    hint: `Read the digits of ${n}. Each digit tells how many ${ws
      .map((x) => PLACES[x.k][1])
      .reverse()
      .join(", ")
      .replace(/, ([a-z]+)$/, " or $1")}.`,
    diagnose: (v) => (v.join(",") === ws.map((x) => x.d).join(",") && L > 1 ? `Start with the left digit: the ${PLACES[L - 1][1]}.` : null),
  });
  ws.forEach((x: PlaceWork) => {
    const pl = PLACES[x.k][1];
    if (x.k === 0 || !o.joined) {
      lines.push({
        label: `Step ${s++}. Multiply the ${pl}.`,
        bits: [box(`d${x.k}`, x.d, x.k), ` ${w(x.k, x.d)} × `, box(`m${x.k}`, m), " = ", box(`p${x.k}`, x.prod, x.k), ` ${w(x.k, x.prod)}`],
      });
      meta.push({
        kind: "mult",
        k: x.k,
        hint: `Find the ${pl} digit of ${n}. Multiply it by ${m}.`,
        diagnose: (v) => (v[2] !== null && v[2] === x.d + m ? "Multiply. Do not add." : v[0] !== null && v[0] !== x.d && digitsOf(n).includes(v[0]) ? `Use the ${pl} digit of ${n}.` : null),
      });
    }
    if (x.k > 0) {
      if (o.joined) {
        lines.push({
          label: `Step ${s++}. Multiply the ${pl}. Add the carry.`,
          bits: [box(`d${x.k}`, x.d, x.k), ` ${w(x.k, x.d)} × `, box(`m${x.k}`, m), " + ", box(`ac${x.k}`, x.carryIn, "c"), ` ${w(x.k, x.carryIn)} = `, box(`t${x.k}`, x.total, x.k), ` ${w(x.k, x.total)}`],
        });
        meta.push({
          kind: "joined",
          k: x.k,
          hint: `Multiply the ${pl} digit by ${m}. Then add the carry.`,
          diagnose: (v) => (v[3] !== null && v[3] === x.prod && x.carryIn ? "Add the carry too." : v[3] !== null && v[3] === x.d + m + x.carryIn ? "Multiply first. Do not add." : null),
        });
      } else {
        lines.push({
          label: `Step ${s++}. Add the carry.`,
          bits: [box(`pp${x.k}`, x.prod, x.k), ` ${w(x.k, x.prod)} + `, box(`ac${x.k}`, x.carryIn, "c"), ` ${w(x.k, x.carryIn)} = `, box(`t${x.k}`, x.total, x.k), ` ${w(x.k, x.total)}`],
        });
        meta.push({
          kind: "add",
          k: x.k,
          hint: `Add the ${pl} you just made and the carry.`,
          diagnose: (v) => (v[2] !== null && v[2] === x.prod && x.carryIn ? "Add the carry too." : null),
        });
      }
    }
    if (x.k < L - 1) {
      const nx = PLACES[x.k + 1];
      lines.push({
        label: `Step ${s++}. Rewrite the ${pl}.`,
        bits: [box(`rt${x.k}`, x.total, x.k), ` ${w(x.k, x.total)} = `, box(`c${x.k + 1}`, x.carryOut, "c"), ` ${w(x.k + 1, x.carryOut)} + `, box(`r${x.k}`, x.write, x.k), ` ${w(x.k, x.write)}`],
        // Round 2, M1 (C2-04 / E2-25): a neutral note while the line is asked and on Tests (no
        // number, the same words on every problem); the line's own note once it is checked right.
        note: carryWait(x.k + 1),
        doneNote: carryNote(x.k + 1, x.carryOut),
      });
      meta.push({
        kind: "rewrite",
        k: x.k,
        hint: `10 ${pl} make 1 ${nx[0]}. How many ${nx[1]} can you make from ${placeW(x.k, x.total)}? What is left?`,
        diagnose: (v) => (v[1] !== null && v[2] !== null && v[1] === x.write && v[2] === x.carryOut && x.write !== x.carryOut ? `The ${nx[1]} come first, then the ${pl} that are left.` : null),
      });
    }
  });
  // Combine: the last place's whole total, then each lower place's write.
  const terms = ws.slice().reverse();
  const cb: LineBit[] = [];
  terms.forEach((x, j) => {
    if (j) cb.push(" + ");
    cb.push(box(`cw${x.k}`, x.write, x.k), ` ${w(x.k, x.write)}`);
  });
  cb.push(" = ");
  terms.forEach((x, j) => {
    if (j) cb.push(" + ");
    cb.push(box(`cv${x.k}`, x.write * 10 ** x.k, x.k, WIDE));
  });
  cb.push(" = ", box("ans", n * m, "c", WIDE));
  lines.push({ label: `Step ${s}. Combine.`, bits: cb });
  const side = Number(terms.map((x) => String(x.write)).join(""));
  meta.push({
    kind: "combine",
    k: 0,
    hint: `Copy what you made in each place. Then write each one as a number: 1 ten is 10, 1 hundred is 100. Add them.`,
    diagnose: (v) => {
      const a = v[v.length - 1];
      if (a !== null && a !== n * m && a === side) return "Add the numbers. Do not write them side by side.";
      return null;
    },
  });
  return { lines, meta };
}

/**
 * The lines as cells steps (Practice and Check), one step per line. Round 2, E2-28: the Show me card
 * says each thing once. Round 3, E3-42: the line first, then its done note ("The answer is 21 ones =
 * 2 tens + 1 one. The ten is the carry."). Round 3, E3-40: the step's prompt is "Fill in this line."; the
 * line's row shows its name (once on screen), and the voice reads the row (name once, then the line).
 */
export function lineSteps(n: number, m: number, lines: WrittenLine[], meta: LineMeta[]): CellsStep[] {
  return lines.map((l, i) => {
    const note = l.doneNote === undefined ? "" : nodeText(l.doneNote).trim().replace(/\.$/, "");
    return {
      kind: "cells",
      prompt: "Fill in this line.",
      hint: meta[i].hint,
      explain: "",
      cells: lineCells(l),
      answerLabel: note ? `${lineText(l)}. ${note}` : lineText(l),
      diagnose: meta[i].diagnose,
    };
  });
}
/** A BoardCheck's Show me line for a written line (round 2, E2-27: it ends with a period before "Now type it."). */
export const lineShow = (l: WrittenLine) => `Watch: ${lineText(l)}.`;

/** A board of written lines (the line being filled outlined). */
export const linesBoard =
  (lines: WrittenLine[], title?: ReactNode, offset = 0) =>
  (cell: BoardCellFn, view: BoardView) => <LinesBoard title={title} lines={lines} cell={cell} now={view.finished ? lines.length : view.step - offset} />;

/** A Test question with the full written steps, all blanks, no hints (12A). */
export function linesTestQuestion(n: number, m: number, difficulty: TestQuestion["difficulty"]): TestQuestion {
  const { lines } = writtenLines(n, m);
  // No place colors on a Test.
  const cells = lines.flatMap(lineCells).map((c) => ({ ...c, tone: undefined }));
  return {
    visual: null,
    difficulty,
    step: {
      kind: "cells",
      prompt: `${n} × ${m}. Fill in the written steps.`,
      hint: "",
      explain: `${n} × ${m} = ${n * m}.`,
      cells,
      board: (cell) => <LinesBoard lines={lines} cell={cell} />,
      answerLabel: lines.map(lineText).join(" · "),
    },
  };
}

// ============================================================================
// The stack (Unit 3)
// ============================================================================

/**
 * n × m stacked. Ids: `c{k}` the carry over place k (violet), `a{k}` the answer
 * digit of place k, `s{k}` a side fact. `carry`: "cells" (Stage A), "none"
 * (Stage B, Tests), "show" (Stage B after a miss: the carries come back as help).
 */
export function StackBoard({ n, m, cell, carry, side, nowPlace, plain }: { n: number; m: number; cell: BoardCellFn; carry: "cells" | "none" | "show"; side?: ReactNode; nowPlace?: number; plain?: boolean }) {
  const ws = work(n, m);
  // Round 2, C2-08: one more column than n's digits (the answer row's boxes never show its size).
  const cols = String(n).length + 1;
  const place = (i: number) => cols - 1 - i;
  const nd = digitsOf(n);
  return (
    <div className="mb-stack-wrap">
      <table className="mb-stack" aria-label={`${n} times ${m}, stacked`}>
        <tbody>
          {carry !== "none" && (
            <tr className="mb-carry">
              <td />
              {Array.from({ length: cols }, (_, i) => {
                const k = place(i);
                const has = k >= 1 && k < nd.length;
                return (
                  <td key={i} className={nowPlace === k ? "mb-now" : undefined}>
                    {has && (carry === "cells" ? cell(`c${k}`) : <span className="mb-carry-shown">{ws[k].carryIn || ""}</span>)}
                  </td>
                );
              })}
            </tr>
          )}
          <tr>
            <td />
            {Array.from({ length: cols }, (_, i) => {
              const k = place(i);
              return (
                <td key={i} className={`mb-dig${plain ? "" : ` q${toneOf(k)}-text`}${nowPlace === k ? " mb-now" : ""}`}>
                  {k < nd.length ? nd[k] : ""}
                </td>
              );
            })}
          </tr>
          <tr className="mb-times">
            <td>×</td>
            {Array.from({ length: cols }, (_, i) => (
              <td key={i} className="mb-dig">
                {place(i) === 0 ? m : ""}
              </td>
            ))}
          </tr>
          <tr className="mb-answer">
            <td />
            {Array.from({ length: cols }, (_, i) => {
              const k = place(i);
              return <td key={i}>{cell(`a${k}`)}</td>;
            })}
          </tr>
        </tbody>
      </table>
      {side && <div className="mb-side">{side}</div>}
    </div>
  );
}

/**
 * Answer cells of n × m, one per digit (place colors). Round 2, C2-08: always one more box than
 * n's digits (the most a 1-digit multiplier can make), so the number of boxes never tells how big
 * the answer is. The leading box may stay empty (blankOk: empty counts as 0).
 */
export const answerCells = (n: number, m: number): BoardCell[] => {
  const L = String(n).length + 1;
  const ds = digitsOf(n * m);
  // Round 3, C3-05: typed ones first (the cursor starts in the ones box and moves left; 1 digit per box).
  return Array.from({ length: L }, (_, k) => ({ id: `a${k}`, answer: ds[k] ?? 0, tone: toneOf(k), digits: 1, rightToLeft: true, ...(k === L - 1 ? { blankOk: true } : {}) }));
};

// ============================================================================
// In your head (Unit 4)
// ============================================================================

/**
 * "345 × 6 = ☐☐☐☐" with the head cloud (`cloud`: the id of the box in it, or null). Round 2, C2-08:
 * one more answer box than n's digits; `one`: a single answer box ("ans") for the whole number (Tests, 6A).
 */
export function HeadBoard({ n, m, cell, cloud, side, label = "In my head", plain, one }: { n: number; m: number; cell: BoardCellFn; cloud: string | null; side?: ReactNode; label?: string; plain?: boolean; one?: boolean }) {
  const A = String(n).length + 1;
  return (
    <div className="mb-head-wrap">
      <div className="mb-head-row">
        <span className="mb-head-q">
          {String(n)
            .split("")
            .map((ch, j, all) => (
              <span key={j} className={plain ? undefined : `q${toneOf(all.length - 1 - j)}-text`}>
                {ch}
              </span>
            ))}{" "}
          × {m} =
        </span>
        <span className="mb-head-ans">{one ? cell("ans") : Array.from({ length: A }, (_, i) => cell(`a${A - 1 - i}`))}</span>
      </div>
      {cloud !== null && (
        <div className="mb-cloud">
          <span className="mb-cloud-label">{label}</span> {cell(cloud)}
        </div>
      )}
      {side && <div className="mb-side">{side}</div>}
    </div>
  );
}

// ============================================================================
// The box (Units 1–3)
// ============================================================================

/** n × m as a box: each part's product typed inside (`p{i}`), then the sum line (`s{i}` + … = `tot`). */
export function BoxBoard({ n, m, cell, sum = true, plain }: { n: number; m: number; cell: BoardCellFn; sum?: boolean; plain?: boolean }) {
  const parts = partsOf(n);
  const nz = parts.filter((p) => p.d !== 0);
  return (
    <div className="mb-box-wrap">
      <div className="mb-box">
        <span className="mb-box-side">{m}</span>
        {parts.map((p, i) => (
          <div key={i} className={`mb-box-part${plain ? "" : ` q${toneOf(p.k)}-soft`}${p.d === 0 ? " empty" : ""}`} style={{ flexGrow: p.k + 1 }}>
            <span className={`mb-box-top${plain ? "" : ` q${toneOf(p.k)}-text`}`}>{p.v}</span>
            {p.d !== 0 && cell(`p${i}`)}
          </div>
        ))}
      </div>
      {sum && (
        <p className="wl-line mb-box-sum">
          {nz.map((_, j) => (
            <span key={j}>
              {j > 0 && " + "}
              {cell(`s${j}`)}
            </span>
          ))}
          <span> = </span>
          {cell("tot")}
        </p>
      )}
    </div>
  );
}

/** The box's cells: one per part (by its index in partsOf), then the sum's. */
export function boxCells(n: number, m: number) {
  const parts = partsOf(n);
  const partCells = parts.map((p, i) => (p.d === 0 ? null : { id: `p${i}`, answer: p.v * m, tone: toneOf(p.k), digits: 4 } as BoardCell));
  const nz = parts.filter((p) => p.d !== 0);
  const sumCells: BoardCell[] = [...nz.map((p, j) => ({ id: `s${j}`, answer: p.v * m, tone: toneOf(p.k), digits: 4 }) as BoardCell), { id: "tot", answer: n * m, tone: "c", digits: 4 }];
  return { parts, partCells, sumCells };
}

// ============================================================================
// Small builders
// ============================================================================

/** A typed step. */
export function num(prompt: ReactNode, answer: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; tone?: "a" | "b" | "c"; diagnose?: (v: number) => string | null }): NumberStep {
  return { kind: "number", prompt, answer, hint: o.hint, explain: o.explain, showMe: o.showMe, tone: o.tone ?? "c", diagnose: o.diagnose };
}

/** A Yes / No step, Yes first. */
export function yesNo(prompt: ReactNode, yes: boolean, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): ChoiceStep {
  return { kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: o.hint, explain: o.explain, showMe: o.showMe };
}

export const YN = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/**
 * A name for a story (never the student's). Round 1, E1-10: the checkers in
 * "… says … Is ___ right?" have their own names (CHECKER), never in this list.
 */
export const NAMES = ["Ana", "Kim", "Leo", "Mia", "Jo", "Kai", "Ella", "Max"];

/** One checker per unit (one name, one role): Ali in Unit 1, Sam in Unit 4, Ben in Unit 5. */
export const CHECKER = { u1: "Ali", u4: "Sam", u5: "Ben" } as const;

// ============================================================================
// Test sittings (round 1, C1-01 and C1-11)
// ============================================================================

/** What a Test question is about: its fact (n × m) and its answers (for the no-repeat rule). */
const QINFO = new WeakMap<TestQuestion, { fact?: string; answers: number[] }>();
/** Tag a generator's questions with their fact and answers. */
export function tagQ(qs: TestQuestion[], o: { n?: number; m?: number; answers?: number[] }): TestQuestion[] {
  const fact = o.n !== undefined && o.m !== undefined ? `${o.n}×${o.m}` : undefined;
  qs.forEach((q) => QINFO.set(q, { fact, answers: o.answers ?? (o.n !== undefined && o.m !== undefined ? [o.n * o.m] : []) }));
  return qs;
}
const printedNums = (q: TestQuestion) => (`${nodeText(q.step.prompt)} ${q.followUp ? nodeText(q.followUp.prompt) : ""}`.match(/\d{1,3}(?:,\d{3})+|\d+/g) ?? []).map((t) => Number(t.replace(/,/g, "")));
// (MG8 round 4: "2,419" is one number, so a 4-digit answer printed with a comma counts as printed.)

/**
 * Yes / No claims on a Test (round 1, C1-01): right half the time. The answer
 * of each claim slot is drawn once per sitting (a redraw for the no-repeat
 * rule keeps it), and a sitting's claim slots take turns: Yes, No, Yes … from
 * a random start. Outside a Test it is a coin.
 */
let slotNow = -1;
let firstRight = true;
const slotRight = new Map<number, boolean>();
export function claimRight(): boolean {
  if (slotNow < 0) return Math.random() < 0.5;
  if (!slotRight.has(slotNow)) {
    if (slotRight.size === 0) firstRight = Math.random() < 0.5;
    slotRight.set(slotNow, slotRight.size % 2 === 0 ? firstRight : !firstRight);
  }
  return slotRight.get(slotNow)!;
}

/**
 * No question twice in one Test sitting (round 1, C1-11: by numbers, not by
 * words). A question is drawn again when its fact (n × m) was asked before,
 * when its answer is printed in an earlier question, or when it prints an
 * earlier question's answer. Untagged questions fall back to their words.
 */
export function distinctQ(gens: (() => TestQuestion[])[]): (() => TestQuestion[])[] {
  let usedWords = new Set<string>();
  let usedFacts = new Set<string>();
  let usedAnswers = new Set<number>();
  let usedPrinted = new Set<number>();
  const words = (q: TestQuestion) => `${nodeText(q.step.prompt)}|${q.followUp ? nodeText(q.followUp.prompt) : ""}`;
  const clash = (qs: TestQuestion[]) =>
    qs.some((q) => {
      const info = QINFO.get(q);
      if (!info) return usedWords.has(words(q));
      if (info.fact && usedFacts.has(info.fact)) return true;
      // Only numbers of 10 or more count (a small number is in many questions).
      if (info.answers.some((a) => a >= 10 && usedPrinted.has(a))) return true;
      return printedNums(q).some((v) => v >= 10 && usedAnswers.has(v));
    });
  return gens.map((g, i) => () => {
    if (i === 0) {
      usedWords = new Set();
      usedFacts = new Set();
      usedAnswers = new Set();
      usedPrinted = new Set();
      slotRight.clear();
    }
    slotNow = i;
    try {
      let qs = g();
      for (let k = 0; k < 80 && clash(qs); k++) qs = g();
      qs.forEach((q) => {
        usedWords.add(words(q));
        const info = QINFO.get(q);
        if (info?.fact) usedFacts.add(info.fact);
        info?.answers.forEach((a) => usedAnswers.add(a));
        printedNums(q).forEach((v) => usedPrinted.add(v));
      });
      return qs;
    } finally {
      slotNow = -1;
    }
  });
}

// ============================================================================
// Compare ways (Mr. Lee 2026-12-11, 9A + note): solve with BOTH ways (both
// required), then pick the way you liked and a reason that is true for it.
// The pick is not graded; a reason that is not true for that way is answered
// "That is not true for …" and the student picks again. Round 1 (A1): also a
// required Practice type in Units 2 and 3 (new numbers each time); the
// Explore button stays as a preview.
// ============================================================================

export interface Way {
  name: string;
  /** The way in a sentence ("the box way"; round 1, E1-07). */
  phrase: string;
  /** The way's Check, solved to the end (BoardCheck or CheckSequence). Explore only. */
  solve?: (onDone: () => void) => ReactNode;
  reasons: { text: string; ok: boolean }[];
}

/** Pick the way you liked, then a reason that is true for it (never graded). `onDone`: a true reason was picked. */
export function ComparePick({ ways, onDone }: { ways: Way[]; onDone?: () => void }) {
  const [way, setWay] = useState<number | null>(null);
  const [reason, setReason] = useState<number | null>(null);
  const r = way === null || reason === null ? null : ways[way].reasons[reason];
  const sent = useRef(false);
  return (
    <div className="mb-compare-pick" data-readaloud-part>
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Both ways give the same answer. Which way did you like?
      </ReadAloud>
      <div className="choices">
        {ways.map((wy, i) => (
          <button
            key={i}
            type="button"
            className={`choice${way === i ? " on" : ""}`}
            aria-pressed={way === i}
            onClick={() => {
              setWay(i);
              setReason(null);
            }}
          >
            {wy.name}
          </button>
        ))}
      </div>
      {way !== null && (
        <>
          <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
            {`Why? Pick a reason that is true for ${ways[way].phrase}.`}
          </ReadAloud>
          <div className="choices">
            {ways[way].reasons.map((rs, j) => (
              <button
                key={j}
                type="button"
                className={`choice${reason === j ? " on" : ""}`}
                aria-pressed={reason === j}
                onClick={() => {
                  setReason(j);
                  if (rs.ok && !sent.current) {
                    sent.current = true;
                    onDone?.();
                  }
                }}
              >
                {rs.text}
              </button>
            ))}
          </div>
          {r && (
            <ReadAloud as="p" className={`feedback ${r.ok ? "good" : "bad"}`} role="alert">
              {r.ok ? "Yes, that is true. Good reason!" : `That is not true for ${ways[way].phrase}. Pick another reason.`}
            </ReadAloud>
          )}
        </>
      )}
    </div>
  );
}

export function CompareWays({ title, ways }: { title: ReactNode; ways: [Way, Way] }) {
  const [done, setDone] = useState(0);
  return (
    <div className="mb-compare" data-readaloud-part>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        {title}
      </ReadAloud>
      <div className="mb-compare-way">
        <ReadAloud as="p" className="mb-compare-name">
          {`Way 1: ${ways[0].name}`}
          {done === 1 ? " ✓" : ""}
        </ReadAloud>
        {/* Round 2, M4 (C2-03 / C2-06): way 1's numbers are hidden while way 2 is worked (kept mounted, so its work stays); both show again for the pick. */}
        <div style={done === 1 ? { display: "none" } : undefined}>{ways[0].solve?.(() => setDone((d) => Math.max(d, 1)))}</div>
      </div>
      {done >= 1 && (
        <div className="mb-compare-way">
          <ReadAloud as="p" className="mb-compare-name">
            {`Way 2: ${ways[1].name}`}
          </ReadAloud>
          {ways[1].solve?.(() => setDone((d) => Math.max(d, 2)))}
        </div>
      )}
      {done >= 2 && <ComparePick ways={ways} />}
    </div>
  );
}
