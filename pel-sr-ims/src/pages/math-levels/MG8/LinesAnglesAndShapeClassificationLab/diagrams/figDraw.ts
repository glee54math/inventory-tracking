import { createElement, Fragment, type ReactNode } from "react";
import { pick } from "../../../shared/lib/math";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { cellId, type DotGrid2 } from "./draw";
import type { DrawSpec } from "./drawSteps";
import type { FigKind } from "./scenes1";
import { sayLetters } from "./kit";

// Unit 1 "Draw it" (decision 4A): tap P and Q, then add the arrows. Shared by
// the unit's Practice and its Test (so the Test never imports the unit file).

export const DRAW_GRID: DotGrid2 = { cols: 7, rows: 4, gap: 50, x0: 36, y0: 34 };

/** P and Q on the grid, at least 1 dot in from the sides (room for arrows). */
export function drawPoints(): { p: number; q: number } {
  const g = DRAW_GRID;
  for (;;) {
    const p: Pt = [pick([1, 2, 3]), pick([0, 1, 2, 3])];
    const d = pick([
      [2, 0],
      [3, 0],
      [2, 1],
      [3, 1],
      [2, -1],
      [3, -1],
      [1, 2],
      [2, 2],
      [2, -2],
    ] as Pt[]);
    const q: Pt = [p[0] + d[0], p[1] + d[1]];
    if (q[0] < 1 || q[0] > g.cols - 2 || q[1] < 0 || q[1] > g.rows - 1) continue;
    if (d[0] === 0 && (p[1] === 0 || q[1] === 0 || p[1] === 3 || q[1] === 3)) continue;
    return { p: cellId(g, p), q: cellId(g, q) };
  }
}

/** The judge for "draw segment / ray / line PQ": the right dots, the right arrows. */
export function figureJudge(kind: FigKind, p: number, q: number, n: [string, string]) {
  return (d: { ids: number[]; arrows: [boolean, boolean] }): string | null => {
    const ids = d.ids;
    if (!(ids.includes(p) && ids.includes(q))) return `Use the dots ${n[0]} and ${n[1]}.`;
    const atP = ids[0] === p ? d.arrows[0] : d.arrows[1];
    const atQ = ids[0] === q ? d.arrows[0] : d.arrows[1];
    const count = (atP ? 1 : 0) + (atQ ? 1 : 0);
    if (kind === "segment") return count === 0 ? null : "A line segment stops at both ends. Take off the arrows.";
    if (kind === "line") return count === 2 ? null : "A line keeps going both ways. It needs an arrow at each end.";
    if (count === 0) return `A ray keeps going one way. Add an arrow past ${n[1]}.`;
    if (count === 2) return "A ray has 1 endpoint. Take off one arrow.";
    return atQ ? null : `This ray starts at ${n[0]}. The arrow goes past ${n[1]}.`;
  };
}

/** The figure's name with its letters spoken apart ("E F", round 1, E1-02). */
export const said = (n: [string, string]): ReactNode => createElement("span", { "data-tts-say": sayLetters(`${n[0]}${n[1]}`) }, `${n[0]}${n[1]}`);

export const drawPrompt = (kind: FigKind, n: [string, string]): ReactNode =>
  kind === "segment"
    ? createElement(Fragment, null, "Draw line segment ", said(n), ".")
    : kind === "ray"
      ? createElement(Fragment, null, "Draw ray ", said(n), `. It starts at ${n[0]} and goes on through ${n[1]}.`)
      : createElement(Fragment, null, "Draw line ", said(n), ".");

export function figureDrawSpec(kind: FigKind, p: number, q: number, n: [string, string]): DrawSpec {
  return { grid: DRAW_GRID, mode: "figure", names: { [p]: n[0], [q]: n[1] }, label: `A dot grid with points ${n[0]} and ${n[1]}`, judge: figureJudge(kind, p, q, n) };
}

