import { useRef, useState, type ReactNode } from "react";
import { palette } from "../lib/palette";
import type { Pt } from "./GeoNodes";

/*
 * Tap-the-dots drawing grid. Moved to shared 2026-12-06 (MG7 Quadrilaterals &
 * Partitioning decision 6, MG7_COORDINATION.md) from MG5 Shapes & Equal
 * Shares' diagrams/DotGridDraw.tsx: MG5 Shapes imports it from here and looks
 * the same (same grid, colors, class name and words). Added for MG7, all
 * optional (leaving them out keeps MG5's behavior): `grid` (another grid
 * size), `shapeFill`, `className`, `quiet` (a Test: no red marks and no
 * reasons on the grid), `overlay` (SVG drawn over the finished shape, e.g.
 * ✓ / ✗ at each corner after "Check my shape"), `onIds` (every change).
 *
 * MG5's notes: Unit 1 "Draw it" for the student (decision 6: tap dots, the
 * sides join). Tap a dot to put an angle there (tap the last dot again to
 * take it back). When the `target` number of dots is down, the sides join by
 * themselves, in tap order. A shape with 3 dots in a line, sides that cross,
 * or a corner that touches another side (a "pinched" shape) is named, and the
 * student taps Start over (round 1, SHC1-07 / SHC1-16: the middle dot of 3 in
 * a line gets a violet ring, since Undo only takes back the last dot). Round 2
 * (SHE2-02 / SHE2-03): the message names that dot by its number, and a dot
 * that lands on a side gets the same ring.
 */

const ORANGE = palette.b;
const VIOLET = palette.c;
const INK = palette.ink;
/** MG5's shape fill (its lab sets --seas-shape for light and dark). */
const PAPER = "var(--seas-shape, #eef2f7)";

export interface DotGrid {
  cols: number;
  rows: number;
  gap: number;
  x0: number;
  y0: number;
}
export const GRID: DotGrid = { cols: 7, rows: 5, gap: 40, x0: 24, y0: 22 };
/** Where dot `i` is on a grid (dots numbered across, row by row). */
export const gridAt =
  (g: DotGrid = GRID) =>
  (i: number): Pt => [g.x0 + (i % g.cols) * g.gap, g.y0 + Math.floor(i / g.cols) * g.gap];
/** The grid column and row of dot `i`. */
export const gridCell = (i: number, g: DotGrid = GRID): Pt => [i % g.cols, Math.floor(i / g.cols)];

const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
function segsCross(p1: Pt, p2: Pt, p3: Pt, p4: Pt): boolean {
  const d1 = cross(p3, p4, p1);
  const d2 = cross(p3, p4, p2);
  const d3 = cross(p1, p2, p3);
  const d4 = cross(p1, p2, p4);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}

/** Is point p on the segment a–b (cross = 0 and inside its box)? */
function onSeg(p: Pt, a: Pt, b: Pt): boolean {
  return cross(a, b, p) === 0 && p[0] >= Math.min(a[0], b[0]) && p[0] <= Math.max(a[0], b[0]) && p[1] >= Math.min(a[1], b[1]) && p[1] <= Math.max(a[1], b[1]);
}

export type DrawWhy = "line" | "cross" | "touch";

/**
 * Why a set of dots (in tap order) is not a simple shape with that many
 * angles, or null when it is. `at`: for "line", the middle dot of the three;
 * for "touch", the dot that sits on another side.
 */
export function drawCheck(pts: Pt[]): { why: DrawWhy; at?: number } | null {
  const n = pts.length;
  for (let i = 0; i < n; i++) if (cross(pts[i], pts[(i + 1) % n], pts[(i + 2) % n]) === 0) return { why: "line", at: (i + 1) % n };
  for (let i = 0; i < n; i++)
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      if (segsCross(pts[i], pts[(i + 1) % n], pts[j], pts[(j + 1) % n])) return { why: "cross" };
    }
  // A corner that lands on a side it doesn't belong to (two parts meet at one dot), or sides that overlap.
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++) {
      const a = i;
      const b = (i + 1) % n;
      if (k === a || k === b) continue;
      if (onSeg(pts[k], pts[a], pts[b])) return { why: "touch", at: k };
    }
  return null;
}

export type DrawBad = { why: DrawWhy; at?: number };

/** What the student hears: the ringed dot is named by the number on it (its tap order). */
export function drawWhyText(b: DrawBad): string {
  const dot = b.at !== undefined ? `Dot ${b.at + 1}` : "A dot";
  if (b.why === "line") return `${dot} is not an angle. It is in a line. Tap Start over.`;
  if (b.why === "touch") return `${dot} is on a side. Sides meet only at the angles. Tap Start over.`;
  return "The sides cross. Tap Start over and try other dots.";
}

export const dotsText = (ids: number[]) => ids.join(",");

export function DotGridDraw({
  target,
  start = [],
  locked = false,
  showTarget = true,
  onBuilt,
  onBad,
  onEdit,
  grid = GRID,
  shapeFill = PAPER,
  className = "seas-dotgrid",
  quiet = false,
  overlay,
  onIds,
}: {
  target: number;
  start?: number[];
  locked?: boolean;
  /** Show "2 of 5" under the grid. Off when the count is the student's job (round 2, SHC2-08). */
  showTarget?: boolean;
  /** The dots are down and make a shape (dot ids in tap order). */
  onBuilt?: (ids: number[]) => void;
  /** The dots are down but make no shape. */
  onBad?: (bad: DrawBad) => void;
  /** The student changed the dots (after a miss). */
  onEdit?: () => void;
  /** Optional (MG7): another grid size. Default: MG5's 7 × 5 grid. */
  grid?: DotGrid;
  /** Optional (MG7): the finished shape's fill. */
  shapeFill?: string;
  /** Optional (MG7): the svg's class (MG5: "seas-dotgrid"; the lab's CSS sizes it). */
  className?: string;
  /** Optional (MG7, a Test): no red closing side and no ring on a bad shape (the Test gives no feedback). */
  quiet?: boolean;
  /** Optional (MG7): SVG drawn over the grid once the dots are down (gets the dots' points in tap order). */
  overlay?: (pts: Pt[]) => ReactNode;
  /** Optional (MG7): every change of the dots (ids in tap order). */
  onIds?: (ids: number[]) => void;
}) {
  const at = gridAt(grid);
  const W = grid.x0 * 2 + (grid.cols - 1) * grid.gap;
  const H = grid.y0 * 2 + (grid.rows - 1) * grid.gap;
  const [ids, setIds] = useState<number[]>(start);
  // The dots so far, read by taps that come before the next render (fast taps).
  const live = useRef<number[]>(start);
  const pts = ids.map(at);
  const full = ids.length === target;
  const badAt = full ? drawCheck(pts) : null;
  const bad = badAt?.why ?? null;
  const set = (next: number[]) => {
    live.current = next;
    setIds(next);
    onEdit?.();
    onIds?.(next);
    if (next.length === target) {
      const b = drawCheck(next.map(at));
      if (b) onBad?.(b);
      else onBuilt?.(next);
    }
  };
  const tap = (i: number) => {
    if (locked) return;
    const cur = live.current;
    if (cur[cur.length - 1] === i) return set(cur.slice(0, -1));
    if (cur.includes(i) || cur.length === target) return;
    set([...cur, i]);
  };
  const dots = Array.from({ length: grid.cols * grid.rows }, (_, i) => i);
  const showBad = full && bad && !quiet;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <svg className={className} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`A dot grid. ${ids.length} of ${target} dots tapped.`} style={{ maxWidth: W + 40 }}>
        <rect x={2} y={2} width={W - 4} height={H - 4} rx={12} style={{ fill: "var(--card, #fff)", stroke: "var(--line, #c9d0e2)", strokeWidth: 2, strokeDasharray: "6 5" }} />
        {full && !bad && <polygon points={pts.map((p) => p.join(",")).join(" ")} style={{ fill: shapeFill, stroke: "none" }} />}
        {pts.map((p, k) =>
          k < pts.length - 1 || (full && (!bad || quiet)) ? (
            <line key={`l${k}`} x1={p[0]} y1={p[1]} x2={pts[(k + 1) % pts.length][0]} y2={pts[(k + 1) % pts.length][1]} style={{ stroke: quiet ? INK : ORANGE, strokeWidth: 5, strokeLinecap: "round" }} />
          ) : null
        )}
        {showBad && <line x1={pts[pts.length - 1][0]} y1={pts[pts.length - 1][1]} x2={pts[0][0]} y2={pts[0][1]} style={{ stroke: "#dc2626", strokeWidth: 4, strokeDasharray: "6 5" }} />}
        {showBad && (badAt?.why === "line" || badAt?.why === "touch") && badAt.at !== undefined && (
          <circle cx={pts[badAt.at][0]} cy={pts[badAt.at][1]} r={16} style={{ fill: "none", stroke: VIOLET, strokeWidth: 4 }} />
        )}
        {full && !bad && overlay?.(pts)}
        {dots.map((i) => {
          const [x, y] = at(i);
          const k = ids.indexOf(i);
          return (
            <g key={i} onClick={() => tap(i)} style={{ cursor: locked ? "default" : "pointer" }}>
              <circle cx={x} cy={y} r={Math.min(17, grid.gap * 0.45)} style={{ fill: "transparent" }} />
              <circle cx={x} cy={y} r={k >= 0 ? 9 : 4.5} style={{ fill: k >= 0 ? VIOLET : "#94a3b8" }} />
              {k >= 0 && (
                <text x={x} y={y + 5} textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: "#fff", pointerEvents: "none" }}>
                  {k + 1}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <span aria-hidden style={{ fontSize: 15, fontWeight: 800, color: INK }}>
        {showTarget ? `${ids.length} of ${target}` : `${ids.length} ${ids.length === 1 ? "dot" : "dots"}`}
      </span>
      {!locked && (
        <div className="control-row" style={{ gap: 8 }}>
          <button type="button" className="btn ghost" disabled={ids.length === 0} onClick={() => set(ids.slice(0, -1))}>
            Undo
          </button>
          <button type="button" className="btn ghost" disabled={ids.length === 0} onClick={() => set([])}>
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
