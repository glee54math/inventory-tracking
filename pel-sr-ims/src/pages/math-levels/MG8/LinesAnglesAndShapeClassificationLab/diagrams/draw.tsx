import { useRef, useState, type ReactNode } from "react";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { INK, VIOLET, unitv } from "./kit";

/*
 * Tap-2-dots drawing (decision 4A: students draw segments, rays and lines in
 * Unit 1, a parallel or perpendicular line in Unit 2 and a line of symmetry
 * in Unit 5). Lab-local: the shared DotGridDraw (MG5 / MG7) closes its dots
 * into a shape and calls 2 dots "in a line", so it can't draw one straight
 * mark; this file adds that without changing the shared one.
 *
 *   - mode "line": the 2 dots make a line drawn across the whole grid, with an
 *     arrow at each end (Units 2 and 5).
 *   - mode "figure": the 2 dots make a segment; the student then turns on an
 *     arrow past either end (a ray: 1 arrow; a line: 2) (Unit 1).
 * Tap the last dot again to take it back. The answer is the 2 dot ids in tap
 * order and the arrows (figure mode).
 */

export interface DotGrid2 {
  cols: number;
  rows: number;
  gap: number;
  x0: number;
  y0: number;
}

export const dotAt =
  (g: DotGrid2) =>
  (i: number): Pt => [g.x0 + (i % g.cols) * g.gap, g.y0 + Math.floor(i / g.cols) * g.gap];
/** The grid column and row of dot i. */
export const dotCell = (g: DotGrid2, i: number): Pt => [i % g.cols, Math.floor(i / g.cols)];
export const cellId = (g: DotGrid2, c: Pt) => c[1] * g.cols + c[0];
export const gridSize = (g: DotGrid2) => ({ W: g.x0 * 2 + (g.cols - 1) * g.gap, H: g.y0 * 2 + (g.rows - 1) * g.gap });

/** The line through a and b, cut at the box [x0, y0, x1, y1] (pixels). */
export function clipLine(a: Pt, b: Pt, box: [number, number, number, number]): [Pt, Pt] {
  const [x0, y0, x1, y1] = box;
  const u = unitv(a, b);
  const ts: number[] = [];
  if (Math.abs(u[0]) > 1e-9) ts.push((x0 - a[0]) / u[0], (x1 - a[0]) / u[0]);
  if (Math.abs(u[1]) > 1e-9) ts.push((y0 - a[1]) / u[1], (y1 - a[1]) / u[1]);
  const inside = (t: number) => {
    const x = a[0] + u[0] * t;
    const y = a[1] + u[1] * t;
    return x >= x0 - 1e-6 && x <= x1 + 1e-6 && y >= y0 - 1e-6 && y <= y1 + 1e-6;
  };
  const ok = ts.filter(inside).sort((p, q) => p - q);
  const t0 = ok[0] ?? -1;
  const t1 = ok[ok.length - 1] ?? 1;
  return [
    [a[0] + u[0] * t0, a[1] + u[1] * t0],
    [a[0] + u[0] * t1, a[1] + u[1] * t1],
  ];
}

function head(tip: Pt, from: Pt, color: string, L = 14, W = 7.5): ReactNode {
  const u = unitv(from, tip);
  const bx = tip[0] - u[0] * L;
  const by = tip[1] - u[1] * L;
  return <polygon points={`${tip[0]},${tip[1]} ${bx - u[1] * W},${by + u[0] * W} ${bx + u[1] * W},${by - u[0] * W}`} style={{ fill: color }} />;
}

/** A line across a box with an arrow at each end (a given line, or the student's). */
export function BoxLine({ a, b, box, color, sw = 4.5, dash }: { a: Pt; b: Pt; box: [number, number, number, number]; color: string; sw?: number; dash?: boolean }) {
  const [p, q] = clipLine(a, b, box);
  const u = unitv(p, q);
  const p2: Pt = [p[0] + u[0] * 8, p[1] + u[1] * 8];
  const q2: Pt = [q[0] - u[0] * 8, q[1] - u[1] * 8];
  return (
    <g>
      <line x1={p2[0]} y1={p2[1]} x2={q2[0]} y2={q2[1]} style={{ stroke: color, strokeWidth: sw, strokeLinecap: "round", strokeDasharray: dash ? "10 7" : undefined }} />
      {head(q, p, color)}
      {head(p, q, color)}
    </g>
  );
}

export interface Drawn2 {
  ids: number[];
  arrows: [boolean, boolean];
}
export const drawnText = (d: Drawn2) => `${d.ids.join(",")}|${d.arrows.map((x) => (x ? 1 : 0)).join("")}`;
export const parseDrawn = (s: string | undefined): Drawn2 => {
  const [a, b] = (s ?? "").split("|");
  return { ids: (a ?? "").split(",").filter(Boolean).map(Number), arrows: [b?.[0] === "1", b?.[1] === "1"] };
};

export function TwoDotDraw({
  grid,
  mode,
  given,
  names = {},
  color = INK,
  dash = false,
  quiet = false,
  locked = false,
  start,
  overlay,
  onChange,
  className = "lasc-dotgrid",
  label,
}: {
  grid: DotGrid2;
  mode: "line" | "figure";
  /** What is already on the grid (a given line, a shape), drawn under the dots. */
  given?: (at: (i: number) => Pt) => ReactNode;
  /** Names on some dots (P, Q). */
  names?: Record<number, string>;
  /** The student's mark. */
  color?: string;
  dash?: boolean;
  /** A Test: no messages. */
  quiet?: boolean;
  locked?: boolean;
  start?: Drawn2;
  /** Drawn over the student's mark (help after a miss). */
  overlay?: (d: Drawn2, at: (i: number) => Pt) => ReactNode;
  /** Every change. */
  onChange?: (d: Drawn2) => void;
  className?: string;
  label: string;
}) {
  const at = dotAt(grid);
  const { W, H } = gridSize(grid);
  const box: [number, number, number, number] = [6, 6, W - 6, H - 6];
  const [d, setD] = useState<Drawn2>(start ?? { ids: [], arrows: [false, false] });
  const live = useRef<Drawn2>(d);
  const set = (next: Drawn2) => {
    live.current = next;
    setD(next);
    onChange?.(next);
  };
  const tap = (i: number) => {
    if (locked) return;
    const cur = live.current;
    if (cur.ids[cur.ids.length - 1] === i) return set({ ids: cur.ids.slice(0, -1), arrows: [false, false] });
    if (cur.ids.includes(i) || cur.ids.length === 2) return;
    set({ ids: [...cur.ids, i], arrows: [false, false] });
  };
  const pts = d.ids.map(at);
  const full = d.ids.length === 2;
  const nameOf = (k: number) => names[d.ids[k]] ?? (k === 0 ? "dot 1" : "dot 2");
  let mark: ReactNode = null;
  if (full && mode === "line") mark = <BoxLine a={pts[0]} b={pts[1]} box={box} color={color} dash={dash} />;
  if (full && mode === "figure") {
    const [a, b] = pts;
    const u = unitv(a, b);
    const ea: Pt = [a[0] - u[0] * 46, a[1] - u[1] * 46];
    const eb: Pt = [b[0] + u[0] * 46, b[1] + u[1] * 46];
    const s = d.arrows[0] ? ea : a;
    const e = d.arrows[1] ? eb : b;
    mark = (
      <g>
        <line x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} style={{ stroke: color, strokeWidth: 5, strokeLinecap: "round" }} />
        {d.arrows[0] && head([ea[0] - u[0] * 6, ea[1] - u[1] * 6], a, color, 16, 9)}
        {d.arrows[1] && head([eb[0] + u[0] * 6, eb[1] + u[1] * 6], b, color, 16, 9)}
      </g>
    );
  }
  const dots = Array.from({ length: grid.cols * grid.rows }, (_, i) => i);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <svg className={className} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ maxWidth: W + 40 }}>
        <rect x={2} y={2} width={W - 4} height={H - 4} rx={12} style={{ fill: "var(--card, #fff)", stroke: "var(--line, #c9d0e2)", strokeWidth: 2, strokeDasharray: "6 5" }} />
        {given?.(at)}
        {mark}
        {full && overlay?.(d, at)}
        {dots.map((i) => {
          const [x, y] = at(i);
          const k = d.ids.indexOf(i);
          const nm = names[i];
          return (
            <g key={i} onClick={() => tap(i)} style={{ cursor: locked ? "default" : "pointer" }}>
              <circle cx={x} cy={y} r={grid.gap * 0.5} style={{ fill: "transparent" }} />
              <circle cx={x} cy={y} r={k >= 0 ? 9 : nm ? 7 : 4.5} style={{ fill: k >= 0 ? VIOLET : nm ? INK : "#94a3b8" }} />
              {nm && (
                <text x={x + 13} y={y - 11} style={{ fontSize: 19, fontWeight: 800, fill: INK, pointerEvents: "none" }}>
                  {nm}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {!locked && (
        <div className="control-row" style={{ gap: 8, flexWrap: "wrap" }}>
          {full && mode === "figure" && (
            <>
              <button type="button" className={`btn ghost${d.arrows[0] ? " pressed" : ""}`} aria-pressed={d.arrows[0]} onClick={() => set({ ...d, arrows: [!d.arrows[0], d.arrows[1]] })}>
                {d.arrows[0] ? "Take off" : "Add"} arrow past {nameOf(0)}
              </button>
              <button type="button" className={`btn ghost${d.arrows[1] ? " pressed" : ""}`} aria-pressed={d.arrows[1]} onClick={() => set({ ...d, arrows: [d.arrows[0], !d.arrows[1]] })}>
                {d.arrows[1] ? "Take off" : "Add"} arrow past {nameOf(1)}
              </button>
            </>
          )}
          <button type="button" className="btn ghost" disabled={d.ids.length === 0} onClick={() => set({ ids: d.ids.slice(0, -1), arrows: [false, false] })}>
            Undo
          </button>
          <button type="button" className="btn ghost" disabled={d.ids.length === 0} onClick={() => set({ ids: [], arrows: [false, false] })}>
            Start over
          </button>
        </div>
      )}
      {!quiet && !full && (
        <span aria-hidden style={{ fontSize: 15, fontWeight: 800, color: INK }}>
          {d.ids.length} of 2 dots
        </span>
      )}
    </div>
  );
}
