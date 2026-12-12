import { Fragment, useState, type ReactNode } from "react";
import { ReadAloud } from "../../shared/tts/ReadAloud";
import { QuestionHead, PictureBox, type CheckMode } from "../../shared/components/KCheck";
import { LinesBoard, isBlank, lineCells, type LineBit, type WrittenLine } from "../../shared/components/StepLines";
import type { ExploreTarget } from "../../shared/components/CfuPointers";
import { clearLookHere, lookHere } from "../../shared/lib/lookHere";
import { customStep, type BoardCell, type BoardCellFn, type BoardView, type CellsStep, type CustomStep, type ChoiceStep, type TestQuestion } from "../../shared/engine/types";
import { nodeText } from "../../shared/engine/noRepeat";
import { pick, shuffle } from "../../shared/lib/math";

/*
 * MG8 Multiplicative Comparison & Word Problems: builders the unit files share
 * (rebuilt 2026-12-12). Reused from MG7 Multiplying Bigger Numbers (imported,
 * not copied): the Show me lead-in (checkPic / planVisual / hold), num / yesNo,
 * Compare ways (ComparePick, Way) and the Test sitting helpers (distinctQ,
 * tagQ, claimRight).
 *
 * Equations are WRITTEN (Mr. Lee 12A note): the student types each number and
 * taps each sign (+ − × ÷) in a sign box (BoardCell.signs). A turned
 * multiplication is wrong (note u3: the groups come first); an addition in
 * either order is right (`accept`).
 */

export { checkPic, planVisual, hold, num, yesNo, YN, ComparePick, distinctQ, claimRight, type Way } from "../../MG7/MultiplyByOneDigitLab/mbKit";
import { tagQ as mbTagQ } from "../../MG7/MultiplyByOneDigitLab/mbKit";

/**
 * Tag a Test question with its fact and answers (MG7's tagQ). Round 1, C1-08:
 * the fact is keyed by the sorted pair, so "4 coins, 5 times as many" and
 * "5 marbles, 4 times as many" are the same fact in one sitting. A division
 * story passes n and d (its fact is "d×n").
 */
export function tagQ(qs: TestQuestion[], o: { n?: number; m?: number; answers?: number[] }): TestQuestion[] {
  if (o.n === undefined || o.m === undefined) return mbTagQ(qs, o);
  return mbTagQ(qs, { n: Math.min(o.n, o.m), m: Math.max(o.n, o.m), answers: o.answers ?? [o.n * o.m] });
}

/** Story names (never a checker's). */
export const NAMES = ["Kim", "Leo", "Mia", "Jo", "Kai", "Ella", "Max", "Sam", "Lu", "Zoe", "Ben", "Rosa"];
/** One checker per unit ("… says … Is … right?"): one name, one role. */
export const CHECKER = { u1: "Ana", u2: "Mo", u3: "Pat", u4: "Ty" } as const;

// ===========================================================================
// Written equations
// ===========================================================================

export const SIGNS = ["+", "−", "×", "÷"];
export const signIx = (s: string) => SIGNS.indexOf(s);
const SIGN_WORD: Record<string, string> = { "+": "plus", "−": "minus", "×": "times", "÷": "divided by" };

/**
 * One token of an equation: a number (a typed box, or printed when `given`),
 * a sign (a sign box, or printed / hidden), "=", a letter, or "R" (said
 * "remainder").
 */
export type Tok = number | string | { given: number };
export type SignMode = "tap" | "print" | "hide";

/** A sign not shown yet (the Step lines' signs wait for the Equation line, so it isn't given away). */
const SignWait = () => <span className="mc-sign-wait" aria-hidden />;

/** The bits of a line. Box ids: `${id}${i}` (i = the token's place). `tone`: the answer box's color (the last typed box). */
export function eqBits(toks: Tok[], id: string, o: { signs?: SignMode; tone?: BoardCell["tone"]; digits?: number } = {}): LineBit[] {
  const signs = o.signs ?? "tap";
  const lastNum = toks.reduce<number>((acc, t, i) => (typeof t === "number" ? i : acc), -1);
  const bits: LineBit[] = [];
  toks.forEach((t, i) => {
    if (i) bits.push(" ");
    if (typeof t === "number") bits.push({ blank: { id: `${id}${i}`, answer: t, digits: o.digits ?? 3, tone: i === lastNum ? o.tone : undefined } });
    else if (typeof t === "object") bits.push(String(t.given));
    else if (SIGNS.includes(t)) {
      if (signs === "tap") bits.push({ blank: { id: `${id}${i}`, answer: signIx(t), signs: SIGNS } });
      else if (signs === "print") bits.push(t);
      else bits.push(<SignWait />);
    } else if (t === "R")
      bits.push(
        <span className="mc-r" data-tts-say="remainder">
          R
        </span>
      );
    else bits.push(t);
  });
  return bits;
}

/** "5 × 14 + 9 = m". */
export const eqText = (toks: Tok[]) => toks.map((t) => (typeof t === "object" ? String(t.given) : String(t))).join(" ");
/** The words the voice says ("5 times 14 plus 9 equals m"). */
export const eqSay = (toks: Tok[]) =>
  toks
    .map((t) => (typeof t === "object" ? String(t.given) : typeof t === "string" ? (t === "=" ? "equals" : t === "R" ? "remainder" : (SIGN_WORD[t] ?? t)) : String(t)))
    .join(" ");

/** The cells of a line (in order). */
export const eqCells = (toks: Tok[], id: string, o: { signs?: SignMode; tone?: BoardCell["tone"] } = {}) => lineCells({ label: "", bits: eqBits(toks, id, o) });

/** The cell index of each token that has a box. */
function cellIndex(toks: Tok[], signs: SignMode): Map<number, number> {
  const m = new Map<number, number>();
  let k = 0;
  toks.forEach((t, i) => {
    if (typeof t === "number" || (typeof t === "string" && SIGNS.includes(t) && signs === "tap")) m.set(i, k++);
  });
  return m;
}

/**
 * Accept an addition turned around (note u3): only a line "a + b = …" whose
 * a and b are both boxes. A 3-number equation keeps the story's order (the ×
 * part is written first; order of operations is not taught here).
 */
export function addAccept(toks: Tok[], signs: SignMode = "tap"): ((vals: (number | null)[]) => boolean) | undefined {
  const plus = toks.indexOf("+");
  const eq = toks.indexOf("=");
  if (plus !== 1 || eq !== 3 || typeof toks[0] !== "number" || typeof toks[2] !== "number") return undefined;
  const ix = cellIndex(toks, signs);
  const a = ix.get(0)!;
  const b = ix.get(2)!;
  const ans = [...ix.entries()].sort((x, y) => x[1] - y[1]).map(([i]) => (typeof toks[i] === "number" ? (toks[i] as number) : signIx(toks[i] as string)));
  return (vals) => vals.every((v, k) => (k === a ? v === ans[b] : k === b ? v === ans[a] : v === ans[k]));
}

/** The typed value of token i (null: not a box, or empty). */
export const valAt = (toks: Tok[], vals: (number | null)[], i: number, signs: SignMode = "tap") => {
  const k = cellIndex(toks, signs).get(i);
  return k === undefined ? null : (vals[k] ?? null);
};

/**
 * Named reasons for a written equation: a wrong sign ("Times as many:
 * multiply."), a turned × ("Same total. Write the number of groups first.").
 * `signWhy(expected, got)` names a wrong sign; `turned` the words for a turned ×.
 */
export function eqDiagnose(toks: Tok[], o: { signs?: SignMode; signWhy?: (expected: string, got: string) => string | null; turned?: string; extra?: (vals: (number | null)[]) => string | null }) {
  const signs = o.signs ?? "tap";
  return (vals: (number | null)[]): string | null => {
    const x = o.extra?.(vals);
    if (x) return x;
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (typeof t === "string" && SIGNS.includes(t) && signs === "tap") {
        const v = valAt(toks, vals, i, signs);
        if (v !== null && v !== signIx(t)) {
          const why = o.signWhy?.(t, SIGNS[v]);
          if (why) return why;
        }
      }
    }
    // A turned ×: a × b written b × a (both boxes).
    for (let i = 1; i < toks.length - 1; i++) {
      if (toks[i] !== "×" || typeof toks[i - 1] !== "number" || typeof toks[i + 1] !== "number") continue;
      const a = valAt(toks, vals, i - 1, signs);
      const b = valAt(toks, vals, i + 1, signs);
      if (a !== null && b !== null && a !== b && a === toks[i + 1] && b === toks[i - 1]) return o.turned ?? "Same total. Write the number of blocks first.";
    }
    // The story's numbers in the wrong boxes.
    const want = toks.filter((t): t is number => typeof t === "number");
    const got = vals.filter((v, k) => v !== null && [...cellIndex(toks, signs).entries()].some(([i, kk]) => kk === k && typeof toks[i] === "number"));
    if (got.length === want.length && got.slice().sort().join(",") === want.slice().sort().join(",") && got.join(",") !== want.join(",")) return "Use the story's order. Read it again.";
    return null;
  };
}

/** A line on its own (one step's board). */
export const lineBoard = (bits: LineBit[], label?: ReactNode) => (cell: BoardCellFn) => (
  <p className="wl-line mc-one-line">
    {label && <span className="wl-label">{label} </span>}
    {bits.map((b, j) => (isBlank(b) ? <Fragment key={j}>{cell(b.blank.id)}</Fragment> : <span key={j}>{b}</span>))}
  </p>
);

/**
 * A written equation as a Practice step (its own one-line board). `prompt`:
 * "Write the equation." Grading: every box, or `accept` (an addition turned
 * around); `answerLabel` the equation.
 */
export function eqStep(
  toks: Tok[],
  id: string,
  o: { prompt: ReactNode; hint: ReactNode; showMe?: ReactNode; explain?: ReactNode; signs?: SignMode; signWhy?: (e: string, g: string) => string | null; turned?: string; extra?: (vals: (number | null)[]) => string | null; label?: ReactNode; tone?: BoardCell["tone"]; digits?: number }
): CellsStep {
  const signs = o.signs ?? "tap";
  const bits = eqBits(toks, id, { signs, tone: o.tone, digits: o.digits });
  return {
    kind: "cells",
    prompt: o.prompt,
    hint: o.hint,
    showMe: o.showMe ?? `${eqText(toks)}.`,
    explain: o.explain ?? "",
    cells: lineCells({ label: "", bits }),
    board: lineBoard(bits, o.label),
    answerLabel: eqText(toks),
    diagnose: eqDiagnose(toks, { signs, signWhy: o.signWhy, turned: o.turned, extra: o.extra }),
    accept: addAccept(toks, signs),
  };
}

/** A Test question's written equation (no hints, no colors). */
export function eqTestStep(toks: Tok[], id: string, prompt: ReactNode, explain: ReactNode, signs: SignMode = "tap"): CellsStep {
  const bits = eqBits(toks, id, { signs });
  return { kind: "cells", prompt, hint: "", explain, cells: lineCells({ label: "", bits }), board: lineBoard(bits), answerLabel: eqText(toks), accept: addAccept(toks, signs), inputText: (inp) => typedText(toks, inp, signs) };
}

/** What the student typed, as an equation ("6 + 9 = n"). */
export function typedText(toks: Tok[], inputs: string[], signs: SignMode = "tap") {
  const ix = cellIndex(toks, signs);
  return toks
    .map((t, i) => {
      const k = ix.get(i);
      if (k === undefined) return typeof t === "object" ? String(t.given) : String(t);
      const raw = (inputs[k] ?? "").trim();
      if (typeof t === "string") return raw === "" ? "?" : (SIGNS[Number(raw)] ?? "?");
      return raw || "?";
    })
    .join(" ");
}

/** The board of written lines for a Problem (the line being filled outlined). `offset`: steps before the first line. */
export const linesBoard =
  (lines: (view: BoardView) => WrittenLine[], offset = 0, title?: ReactNode) =>
  (cell: BoardCellFn, view: BoardView) => {
    const ls = lines(view);
    return <LinesBoard title={title} lines={ls} cell={cell} now={view.finished ? ls.length : view.step - offset} />;
  };

/** A line's text with its numbers filled in. */
export const lineText = (l: WrittenLine) => l.bits.map((b) => (isBlank(b) ? (b.blank.signs ? b.blank.signs[b.blank.answer] : String(b.blank.answer)) : nodeText(b as ReactNode))).join("");

// ===========================================================================
// Select the true statements (Mr. Lee note u2)
// ===========================================================================

export interface Statement {
  text: string;
  ok: boolean;
}

function StatementList({ items, on, mark, onToggle, locked }: { items: Statement[]; on: boolean[]; mark?: boolean; onToggle: (i: number) => void; locked?: boolean }) {
  return (
    <div className="mc-statements" role="group" aria-label="Statements">
      {items.map((s, i) => {
        const cls = mark ? (on[i] === s.ok ? " right" : " wrong") : "";
        return (
          <button key={i} type="button" className={`mc-statement${on[i] ? " on" : ""}${cls}`} aria-pressed={on[i]} disabled={locked} onClick={() => onToggle(i)}>
            <span className="mc-box" aria-hidden>
              {on[i] ? "✓" : ""}
            </span>
            <span>{s.text}</span>
          </button>
        );
      })}
    </div>
  );
}

const pickedRight = (items: Statement[], on: boolean[]) => items.every((s, i) => s.ok === !!on[i]);

/** Practice: tap every true statement, then Check (graded by the step). */
function StatementsInput({ items, onDone, onWrong, onEdit, test, prev }: { items: Statement[]; onDone: (inputs?: string[]) => void; onWrong?: (r?: string) => void; onEdit?: () => void; test?: boolean; prev?: string[] }) {
  const [on, setOn] = useState<boolean[]>(() => {
    const p = prev?.[0];
    return items.map((_, i) => !!p && p !== "done" && p.split(",").includes(String(i)));
  });
  const [mark, setMark] = useState(false);
  const any = on.some(Boolean);
  const value = () => [on.flatMap((v, i) => (v ? [String(i)] : [])).join(",")];
  return (
    <div className="mc-statements-wrap">
      <StatementList
        items={items}
        on={on}
        mark={mark}
        onToggle={(i) => {
          setOn((o) => o.map((v, j) => (j === i ? !v : v)));
          setMark(false);
          onEdit?.();
        }}
      />
      <div className="control-row">
        <button
          type="button"
          className="btn primary"
          disabled={!any}
          onClick={() => {
            if (test) return onDone(value());
            if (pickedRight(items, on)) return onDone(value());
            setMark(true);
            const missed = items.some((s, i) => s.ok && !on[i]);
            onWrong?.(missed ? "Not yet. You missed a true statement. Read each one again." : "Not yet. A statement you picked is not true.");
          }}
        >
          {test ? "Done" : "Check"}
        </button>
      </div>
    </div>
  );
}

/** A Practice / Test step: select the true statements. */
export function statementsStep(items: Statement[], o: { prompt: ReactNode; hint: ReactNode; showMe: ReactNode; test?: boolean }): CustomStep {
  const right = items.flatMap((s, i) => (s.ok ? [String(i)] : [])).join(",");
  const st = customStep(
    { prompt: o.prompt, hint: o.hint, explain: "", showMe: o.showMe },
    (onDone, onWrong, onEdit, prev) => <StatementsInput items={items} test={o.test} prev={prev} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
    items
      .filter((s) => s.ok)
      .map((s) => s.text)
      .join(" "),
  );
  if (o.test) {
    st.grade = (inp) => (inp[0] ?? "") === right;
    st.inputText = (inp) => {
      const picked = (inp[0] ?? "").split(",").filter(Boolean).map(Number);
      return picked.length ? picked.map((i) => items[i]?.text ?? "").join(" ") : "(nothing picked)";
    };
  }
  return st;
}

/**
 * The Check's multi-select (Unit 2, Q3 part 3). 1st miss: the hint and Look
 * here; 2nd miss: Show me (the true ones ticked, then pick them).
 */
export function StatementsCheck({ n, prompt, items, picture, hint, show, look, onComplete }: { n: number; prompt: ReactNode; items: Statement[]; picture?: (mode: CheckMode) => ReactNode; hint: ReactNode; show: ReactNode; look?: ExploreTarget; onComplete?: () => void }) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  const [wrong, setWrong] = useState(0);
  const [mark, setMark] = useState(false);
  const [showing, setShowing] = useState(false);
  const [done, setDone] = useState(false);
  const mode: CheckMode = done ? "done" : showing ? "show" : wrong ? "wrong" : "ask";
  return (
    <div className="align-stack-wrap">
      <QuestionHead n={n}>{prompt}</QuestionHead>
      {picture && (
        <PictureBox ring={!done && wrong > 0 && !showing} ringKey={wrong}>
          {picture(mode)}
        </PictureBox>
      )}
      <StatementList
        items={items}
        on={on}
        mark={mark}
        locked={done}
        onToggle={(i) => {
          setOn((o) => o.map((v, j) => (j === i ? !v : v)));
          setMark(false);
        }}
      />
      {!done && (
        <div className="control-row" data-readaloud-part>
          <button
            type="button"
            className="btn primary"
            disabled={!on.some(Boolean)}
            onClick={() => {
              if (pickedRight(items, on)) {
                setDone(true);
                if (look) clearLookHere(look.target);
                onComplete?.();
                return;
              }
              setMark(true);
              setWrong((w) => w + 1);
            }}
          >
            Check
          </button>
          {wrong >= 1 && look && (
            <button type="button" className="btn ghost" onClick={() => lookHere(look.target)}>
              👀 Look here
            </button>
          )}
          {wrong >= 2 && !showing && (
            <button type="button" className="btn primary show-me-btn" onClick={() => setShowing(true)}>
              🙋 Show me
            </button>
          )}
        </div>
      )}
      {!done && wrong > 0 && (
        <ReadAloud as="p" className={`feedback ${showing ? "" : "bad"}`} role="alert" autoPlayKey={`${wrong}|${showing}`}>
          {showing ? (
            <>
              {show} <span className="muted">Now pick them.</span>
            </>
          ) : (
            hint
          )}
        </ReadAloud>
      )}
      {done && (
        <ReadAloud as="p" className="feedback good" role="alert">
          Right! You picked both true statements.
        </ReadAloud>
      )}
    </div>
  );
}

/**
 * The 5 statements of "short is s, long is k × s" (2 true, 3 traps; note u2),
 * shuffled. Round 1, L2 (C1-10): still 5 with 2 true, but which true kinds
 * show (times as long or "fit along"; longer or shorter) and which traps
 * show change from draw to draw.
 */
export function lengthStatements(shortName: string, longName: string, s: number, k: number, unit: string): Statement[] {
  const d = s * k - s;
  const timesTrue = pick([`The ${longName} is ${k} times as long as the ${shortName}.`, `${k} ${shortName}s fit along the ${longName}.`]);
  const moreTrue = pick([`The ${longName} is ${d} ${unit} longer than the ${shortName}.`, `The ${shortName} is ${d} ${unit} shorter than the ${longName}.`]);
  const traps = shuffle([
    `The ${longName} is ${d} times as long as the ${shortName}.`,
    `The ${shortName} is ${k} times as long as the ${longName}.`,
    `The ${longName} is ${k} ${unit} longer than the ${shortName}.`,
    `The ${shortName} is ${k} ${unit} shorter than the ${longName}.`,
    `${d} ${shortName}s fit along the ${longName}.`,
  ]).slice(0, 3);
  return shuffle([{ text: timesTrue, ok: true }, { text: moreTrue, ok: true }, ...traps.map((text) => ({ text, ok: false }))]);
}

// ===========================================================================
// Small builders
// ===========================================================================

/** A choice step from options (the right one first in `opts`), shuffled. */
export function pickStep(prompt: ReactNode, right: string, wrong: string[], o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): ChoiceStep {
  const all = shuffle([right, ...wrong]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: o.hint, explain: o.explain, showMe: o.showMe };
}

/** "1 bag" / "3 bags". */
export const nOf = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Light up a Watch step (Look here) for a moment. */
export const look = (t: ExploreTarget) => t;

/** Two different story names. */
export function pickTwo(): [string, string] {
  const a = NAMES[Math.floor(Math.random() * NAMES.length)];
  let b = a;
  while (b === a) b = NAMES[Math.floor(Math.random() * NAMES.length)];
  return [a, b];
}

// ===========================================================================
// Written steps (Unit 3; Mr. Lee 9A): all lines on screen, checked line by line
// ===========================================================================

/** One line of written steps. `signs: "wait"`: hidden until the Equation line is done, then printed (7B / 9A). */
export interface LineSpec {
  label: string;
  toks: Tok[];
  signs: SignMode | "wait";
  hint: ReactNode;
  show: ReactNode;
  signWhy?: (e: string, g: string) => string | null;
  turned?: string;
  extra?: (vals: (number | null)[]) => string | null;
  tone?: BoardCell["tone"];
}

const modeOf = (s: LineSpec, revealed: boolean): SignMode => (s.signs === "wait" ? (revealed ? "print" : "hide") : s.signs);
const lineId = (id: string, i: number) => `${id}${i}_`;

/** The lines (signs that wait show once `revealed`). */
export const specLines = (specs: LineSpec[], id: string, revealed: boolean): WrittenLine[] =>
  specs.map((s, i) => ({ label: s.label, bits: eqBits(s.toks, lineId(id, i), { signs: modeOf(s, revealed), tone: s.tone }) }));

/** One cells step per line (Practice). */
export const specSteps = (specs: LineSpec[], id: string): CellsStep[] =>
  specs.map((s, i) => {
    const m = modeOf(s, true);
    return {
      kind: "cells",
      prompt: "Fill in this line.",
      hint: s.hint,
      showMe: s.show,
      explain: "",
      cells: eqCells(s.toks, lineId(id, i), { signs: m, tone: s.tone }),
      answerLabel: eqText(s.toks),
      diagnose: eqDiagnose(s.toks, { signs: m, signWhy: s.signWhy, turned: s.turned, extra: s.extra }),
      accept: addAccept(s.toks, m),
    };
  });

/** The lines as BoardCheck steps (Check). */
export const specChecks = (specs: LineSpec[], id: string, look?: ExploreTarget, praise?: ReactNode[]) =>
  specSteps(specs, id).map((st, i) => ({
    cells: st.cells,
    name: `${specs[i].label} Fill in this line.`,
    hint: st.hint,
    show: `Watch: ${eqText(specs[i].toks)}.`,
    look,
    diagnose: st.diagnose,
    accept: st.accept,
    praise: praise?.[i],
  }));

/** A Test question: only some lines (e.g. Equation and Answer), all boxes, no hints. */
export function specTestStep(specs: LineSpec[], id: string, prompt: ReactNode, explain: ReactNode): CellsStep {
  // No colors on a Test.
  const lines = specLines(specs.map((s) => ({ ...s, tone: undefined })), id, true);
  const cells = lines.flatMap(lineCells);
  const per = specs.map((s, i) => ({ s, i, n: eqCells(s.toks, lineId(id, i), { signs: modeOf(s, true) }).length }));
  return {
    kind: "cells",
    prompt,
    hint: "",
    explain,
    cells,
    board: (cell) => <LinesBoard lines={lines} cell={cell} />,
    answerLabel: specs.map((s) => eqText(s.toks)).join(" · "),
    // Each line on its own: an addition turned around is right.
    accept: (vals) => {
      let at = 0;
      return per.every(({ s, n }) => {
        const part = vals.slice(at, at + n);
        at += n;
        const want = eqCells(s.toks, "x", { signs: modeOf(s, true) }).map((c) => c.answer);
        return part.every((v, k) => v === want[k]) || !!addAccept(s.toks, modeOf(s, true))?.(part);
      });
    },
  };
}
