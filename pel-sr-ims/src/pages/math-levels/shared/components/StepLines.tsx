import { Fragment, isValidElement, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ReadAloud } from "../tts/ReadAloud";
import { CellBox } from "../engine/StepProblem";
import type { BoardCell, BoardCellFn, BoardView } from "../engine/types";
import { numbersMatch, parseAnswer } from "../lib/math";
import { clearLookHere, lookHere } from "../lib/lookHere";
import { useWatchMissLock } from "../anim/watchFirst";
import { BoardSlot, useBoardSlot } from "./boardSlot";
import { sayText } from "../tts/speechEngine";
import { useTtsEnabled } from "../tts/ttsContext";
import { PictureBox, QuestionHead, type CheckMode } from "./KCheck";
import type { ExploreTarget } from "./CfuPointers";

/*
 * Written steps (Mr. Lee 2026-12-11, MG7 Multiplying Bigger Numbers; new rule
 * for grades 3–5 procedures): the whole method is on screen from the start as
 * labeled lines ("Step 1. Multiply the ones. ☐ ones × ☐ = ☐ ones"), every
 * number is typed, the lines are filled top to bottom, and Check checks the
 * line the student is on. The picture sits above the lines so every line stays
 * on ONE line. K–2 keeps "one short question at a time".
 *
 *   - LinesBoard: draws the lines with a box function (the shared engine's
 *     Problem.board / CellsStep supplies it in Practice and Tests).
 *   - BoardCheck: a Check for Understanding question built on any board (the
 *     lines, a stacked ×, an answer row): each step owns some boxes; earlier
 *     steps show their numbers, later ones are empty. A wrong Check turns each
 *     wrong box red; the 1st miss gives the step's hint, rings the picture and
 *     offers "Look here" (the Watch step that teaches it); the 2nd miss offers
 *     "Show me" (the picture plays that step and the line is said), then the
 *     student types it. A miss before the Watch was played greys the Check
 *     and plays the Look here part (skip-then-miss, watchFirst.tsx).
 *
 * New shared file (2026-12-11). Reuse it for any grades 3–5 written procedure.
 */

/** A box inside a line. */
export interface LineBlank {
  blank: BoardCell;
}
export type LineBit = ReactNode | LineBlank;

export const isBlank = (b: LineBit): b is LineBlank => !!b && typeof b === "object" && !isValidElement(b) && !Array.isArray(b) && "blank" in (b as object);

/** One labeled line of a written method. */
export interface WrittenLine {
  /** The step's name ("Step 1. Multiply the ones."). */
  label: ReactNode;
  bits: LineBit[];
  /** A short note after the line ("The tens are the carry."). */
  note?: ReactNode;
  /**
   * Optional (round 2, MG7 Multiplying Bigger Numbers C2-04 / E2-25; additive): the note once the
   * line is done (checked right), in place of `note`. Lets `note` be neutral (no number, the same
   * words on every problem) while the line is asked, and on a Test. Lines without it are unchanged.
   */
  doneNote?: ReactNode;
}

/** The boxes of a line, in order. */
export const lineCells = (l: WrittenLine): BoardCell[] => l.bits.filter(isBlank).map((b) => b.blank);


/**
 * The lines, one row each: the name, then the line on ONE row. `now` outlines
 * the line being filled (earlier lines are done, later ones faded); leave it
 * out for a Test (every line plain).
 */
export function LinesBoard({ title, lines, cell, now }: { title?: ReactNode; lines: WrittenLine[]; cell: BoardCellFn; now?: number }) {
  return (
    <div className="wl-board">
      {title && <p className="wl-title">{title}</p>}
      {lines.flatMap((l, i) => {
        const cls = now === undefined ? "" : i < now ? " done" : i === now ? " now board-now" : " later";
        const row = (
          <div key={`r${i}`} className={`wl-row${cls}`}>
            <span className="wl-label">{l.label}</span>
            <span className="wl-line">
              {l.bits.map((b, j) => (isBlank(b) ? <Fragment key={j}>{cell(b.blank.id)}</Fragment> : <span key={j}>{b}</span>))}
              {(() => {
                // A done line may switch to its own note (doneNote); a line being asked, a later line and a Test line keep `note`.
                const nt = now !== undefined && i < now && l.doneNote !== undefined ? l.doneNote : l.note;
                // Round 3, E3-41 (MG7 Multiplying Bigger Numbers): a block element, so the voice ends the line's
                // sentence before the note (reading.ts breaks on a DIV). It is a flex item in .wl-line, so it looks the same.
                return nt ? <div className="wl-note">{nt}</div> : null;
              })()}
            </span>
          </div>
        );
        // The Check, hint and feedback sit right under the line being filled (one keyed slot, so it moves, not remounts).
        return i === now ? [row, <BoardSlot key="slot" />] : [row];
      })}
    </div>
  );
}

/** One step of a BoardCheck: the boxes it fills, and its help. */
export interface BoardCheckStep {
  cells: BoardCell[];
  /** Read before the board's current line, and shown over the Check button ("Step 1. Multiply the ones."). */
  name?: ReactNode;
  /** After the 1st miss. Points at the picture; never the answer. */
  hint: ReactNode;
  /** "Show me": the step worked out in words. */
  show: ReactNode;
  /** The Watch step that teaches it ("Look here" from the 1st miss). */
  look?: ExploreTarget;
  /** A named reason for a predictable wrong answer (each box's value; null = not a number). */
  diagnose?: (vals: (number | null)[]) => ReactNode | null;
  /** Said when the step is right (default "Right!"). */
  praise?: ReactNode;
}

/**
 * A Check question on a board (see the top of this file). `board(cell, view)`
 * draws the board (view.step = the step being filled). `picture(step, mode)`
 * is drawn above it: "ask", "wrong" (after a miss: point), "show" (Show me:
 * that step happening), "done" (after the last step).
 */
export function BoardCheck({
  n,
  prompt,
  board,
  steps,
  picture,
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  board: (cell: BoardCellFn, view: BoardView) => ReactNode;
  steps: BoardCheckStep[];
  picture?: (step: number, mode: CheckMode) => ReactNode;
  onComplete?: () => void;
}) {
  const [at, setAt] = useState(0);
  const [inputs, setInputs] = useState<string[]>([]);
  const [wrong, setWrong] = useState(0);
  const [checked, setChecked] = useState(false);
  const [showOpen, setShowOpen] = useState(false);
  const [why, setWhy] = useState<ReactNode | null>(null);
  const [lastSent, setLastSent] = useState<string | null>(null);
  const finished = at >= steps.length;
  const step = finished ? null : steps[at];
  const missLock = useWatchMissLock();
  const tts = useTtsEnabled();
  const lit = useRef<string | null>(null);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;
  const rowRef = useRef<Element | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const owner = useMemo(() => {
    const m = new Map<string, [number, number]>();
    steps.forEach((s, i) => s.cells.forEach((c, k) => m.set(c.id, [i, k])));
    return m;
  }, [steps]);

  const clearLit = () => {
    if (lit.current) clearLookHere(lit.current);
    lit.current = null;
  };
  useEffect(() => clearLit, []);
  const goThere = (t: ExploreTarget) => {
    lit.current = t.target;
    lookHere(t.target);
  };

  const okAt = (k: number) => {
    const raw = (inputs[k] ?? "").trim();
    // BoardCell.blankOk (a leading box): left empty, it counts as 0.
    const v = raw === "" && step?.cells[k].blankOk ? 0 : parseAnswer(raw);
    return v !== null && !!step && numbersMatch(v, step.cells[k].answer);
  };
  const filled = !!step && step.cells.every((c, k) => c.blankOk || (inputs[k] ?? "").trim() !== "");

  const check = () => {
    if (!step || !filled) return;
    const sent = inputs.join("|");
    if (checked && sent === lastSent) return;
    setLastSent(sent);
    const ok = step.cells.every((_, k) => okAt(k));
    if (ok) {
      clearLit();
      const next = at + 1;
      setAt(next);
      setInputs([]);
      setWrong(0);
      setChecked(false);
      setShowOpen(false);
      setWhy(null);
      setLastSent(null);
      if (next >= steps.length) doneRef.current?.();
      return;
    }
    setWrong((w) => w + 1);
    setChecked(true);
    setWhy(step.diagnose?.(step.cells.map((c, k) => ((inputs[k] ?? "").trim() === "" && c.blankOk ? 0 : parseAnswer((inputs[k] ?? "").trim())))) ?? null);
    // Skipped the Watch and missed: grey the Check and play this step's Look here (2026-12-08).
    if (step.look && missLock()) goThere(step.look);
  };

  const cell = (id: string): ReactNode => {
    const own = owner.get(id);
    if (!own) return null;
    const [si, k] = own;
    const c = steps[si].cells[k];
    if (si < at || finished) return <CellBox key={id} c={c} mode="filled" />;
    if (si > at) return <CellBox key={id} c={c} mode="empty" />;
    const val = inputs[k] ?? "";
    return (
      <CellBox
        key={id}
        c={c}
        mode="live"
        value={val}
        // Round 3, C3-06: an empty leading box (blankOk) is never marked (a mark would tell the answer's size).
        mark={checked && val.trim() !== "" ? okAt(k) : undefined}
        onChange={(v) => {
          const next = steps[si].cells.map((_, j) => inputs[j] ?? "");
          next[k] = v;
          setInputs(next);
          // Changing a box clears the last Check's colors (multi-box rule).
          setChecked(false);
        }}
        onEnter={check}
      />
    );
  };

  // The line being filled, for the voice (read after the step's name).
  useEffect(() => {
    rowRef.current = boxRef.current?.parentElement?.querySelector(".board-now") ?? null;
  });
  const lineRef = useMemo(() => ({ get current() { return rowRef.current; } }) as { readonly current: Element | null }, []);

  const mode: CheckMode = finished ? "done" : showOpen ? "show" : wrong > 0 ? "wrong" : "ask";
  const view: BoardView = { step: at, wrong, showMe: showOpen, finished };
  const fb = !step ? null : showOpen ? step.show : wrong === 1 ? (why ?? step.hint) : wrong >= 2 ? (why ?? "Not yet.") : null;

  // Round 1, C1-03: the Check, hint and feedback go under the line being filled (the board's slot).
  const wrapRef = useRef<HTMLDivElement>(null);
  const slot = useBoardSlot(wrapRef, !finished);
  // After a miss, keep the feedback on screen (an iPad keyboard covers the lower half).
  const toolsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (wrong > 0) toolsRef.current?.scrollIntoView?.({ block: "center", behavior: "smooth" });
  }, [wrong, showOpen]);

  const tools = step && (
    <div className="board-check-tools" ref={toolsRef}>
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }} alsoRead={[lineRef]} autoPlay autoPlayKey={`${n}-${at}`}>
        {step.name ?? "Fill in this line."}
      </ReadAloud>
      <div className="board-tools" data-readaloud-part>
        <button className="btn primary" type="button" disabled={!filled} onClick={check}>
          Check
        </button>
        {wrong >= 1 && step.look && (
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              if (tts) sayText(`board-look-${n}-${at}`, step.look!.say ?? "Look here.");
              goThere(step.look!);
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
      {fb && (
        <ReadAloud as="p" className={`feedback ${showOpen ? "" : "bad"}`} role="alert" autoPlayKey={`${at}|${wrong}|${showOpen}|${checked}`}>
          {showOpen ? (
            <>
              {fb} <span className="muted">Now type it.</span>
            </>
          ) : (
            fb
          )}
        </ReadAloud>
      )}
      {at > 0 && wrong === 0 && !checked && (
        <p className="feedback good" style={{ margin: 0 }} role="status">
          {steps[at - 1].praise ?? "Right!"}
        </p>
      )}
    </div>
  );

  return (
    <div className="align-stack-wrap board-check" ref={wrapRef}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      {picture && (
        <PictureBox boxRef={boxRef} ring={!finished && wrong > 0 && !showOpen} ringKey={at * 100 + wrong}>
          {picture(Math.min(at, steps.length - 1), mode)}
        </PictureBox>
      )}
      <div className="board-wrap" data-readaloud-part>
        {board(cell, view)}
      </div>
      {tools && (slot ? createPortal(tools, slot) : tools)}
      {finished && (
        <ReadAloud as="p" className="feedback good" role="alert">
          {steps[steps.length - 1].praise ?? "Right! Every line is done."}
        </ReadAloud>
      )}
    </div>
  );
}
