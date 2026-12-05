import { useRef, useState } from "react";
import { ORANGE, VIOLET, INK, PAPER } from "./ses";
import type { Pt } from "../../../shared/anim/GeoNodes";

/*
 * Unit 1 "Draw it" for the student (decision 6: tap dots, the sides join).
 * Tap a dot to put an angle there (tap the last dot again to take it back).
 * When the `target` number of dots is down, the sides join by themselves, in
 * tap order. A shape with 3 dots in a line, sides that cross, or a corner
 * that touches another side (a "pinched" shape) is named, and the student
 * taps Start over (round 1, SHC1-07 / SHC1-16: the middle dot of 3 in a line
 * gets a violet ring, since Undo only takes back the last dot). Round 2
 * (SHE2-02 / SHE2-03): the message names that dot by its number, and a dot
 * that lands on a side gets the same ring.
 */

export const GRID = { cols: 7, rows: 5, gap: 40, x0: 24, y0: 22 };
const W = GRID.x0 * 2 + (GRID.cols - 1) * GRID.gap;
const H = GRID.y0 * 2 + (GRID.rows - 1) * GRID.gap;
const at = (i: number): Pt => [GRID.x0 + (i % GRID.cols) * GRID.gap, GRID.y0 + Math.floor(i / GRID.cols) * GRID.gap];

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
}) {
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
  const dots = Array.from({ length: GRID.cols * GRID.rows }, (_, i) => i);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <svg className="seas-dotgrid" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`A dot grid. ${ids.length} of ${target} dots tapped.`} style={{ maxWidth: W + 40 }}>
        <rect x={2} y={2} width={W - 4} height={H - 4} rx={12} style={{ fill: "var(--card, #fff)", stroke: "var(--line, #c9d0e2)", strokeWidth: 2, strokeDasharray: "6 5" }} />
        {full && !bad && <polygon points={pts.map((p) => p.join(",")).join(" ")} style={{ fill: PAPER, stroke: "none" }} />}
        {pts.map((p, k) =>
          k < pts.length - 1 || (full && !bad) ? (
            <line key={`l${k}`} x1={p[0]} y1={p[1]} x2={pts[(k + 1) % pts.length][0]} y2={pts[(k + 1) % pts.length][1]} style={{ stroke: ORANGE, strokeWidth: 5, strokeLinecap: "round" }} />
          ) : null
        )}
        {full && bad && <line x1={pts[pts.length - 1][0]} y1={pts[pts.length - 1][1]} x2={pts[0][0]} y2={pts[0][1]} style={{ stroke: "#dc2626", strokeWidth: 4, strokeDasharray: "6 5" }} />}
        {(badAt?.why === "line" || badAt?.why === "touch") && badAt.at !== undefined && (
          <circle cx={pts[badAt.at][0]} cy={pts[badAt.at][1]} r={16} style={{ fill: "none", stroke: VIOLET, strokeWidth: 4 }} />
        )}
        {dots.map((i) => {
          const [x, y] = at(i);
          const k = ids.indexOf(i);
          return (
            <g key={i} onClick={() => tap(i)} style={{ cursor: locked ? "default" : "pointer" }}>
              <circle cx={x} cy={y} r={17} style={{ fill: "transparent" }} />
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
