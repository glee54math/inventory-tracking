import { useLayoutEffect, useState } from "react";

/*
 * Board slot (2026-12-11, MG7 Multiplying Bigger Numbers round 1, C1-03).
 * Its own file so StepProblem and StepLines can both use it without importing
 * each other.
 */

/**
 * Where the Check button, hint and feedback go: right under the part of a board
 * being filled (round 1, C1-03, MG7 Multiplying Bigger Numbers 2026-12-11: on an
 * iPad the Check and the hint sat ~900 px below the line, under the keyboard).
 * LinesBoard puts one under the line marked `now`; another board can put one
 * under its active part. BoardCheck and StepProblem (Problem.board) move their
 * Check, hint and feedback into it; with no slot they stay under the board.
 */
export const BoardSlot = () => <div className="board-slot" data-board-slot="" />;

/** Finds the board slot inside `root` after each render (null when the board has none). */
export function useBoardSlot(root: { readonly current: Element | null }, on = true): Element | null {
  const [slot, setSlot] = useState<Element | null>(null);
  // Runs after every render on purpose (the board may move or drop its slot); it only sets state when the slot changed.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const el = on ? (root.current?.querySelector(".board-wrap [data-board-slot]") ?? null) : null;
    if (el !== slot) setSlot(el);
  });
  return slot;
}
