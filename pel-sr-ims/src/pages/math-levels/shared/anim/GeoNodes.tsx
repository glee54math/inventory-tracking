import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { reducedMotion } from "./timing";
import { VIOLET } from "./placeColors";
import { palette } from "../lib/palette";
import { Scene, type SnapOpts } from "./StepFrameKit";
import type { Piece } from "./BlockFramePlayer";

/*
 * Shape pieces for the step-by-step player (new file 2026-12-04, MG5 Shapes &
 * Equal Shares build from the approved mockup
 * _planning/reviews/MG5_ShapesAndEqualSharesLab/mockup/). Additive: nothing in
 * StepFramePlayer / StepFrameKit / BlockFramePlayer changes.
 *
 * Each piece is a whole-stage SVG overlay (stage width × height), so every
 * piece shares one set of coordinates. Put it on a StepFrameKit Scene as a
 * `txt` piece centered on the stage (`geoPiece`). FrameStage keeps a piece
 * mounted by id, so when a frame changes a prop the SVG inside changes too and
 * its CSS transitions play: a side lights up, a cut line draws itself
 * (stroke-dashoffset), a share slides or turns (CSS transform), a color fills.
 *
 *   - GeoShape: a polygon or path (a shape, a share, a face), with a transform.
 *   - GeoLine: a line that draws itself (a cut, a side being drawn).
 *   - GeoSides / GeoAngles / GeoDots: count marks along a shape, lit one at a
 *     time inside one step (`from`: the first one that arrives in this frame;
 *     each later one waits `step` ms more), with numbers.
 *   - GeoPace: a context that speeds the in-step waits up (a quick show-it).
 *
 * Reduced motion: no transitions, no waits (the kit's rule).
 */

export type Pt = [number, number];

/** In-step waits are multiplied by this (1 = normal; a quick Check show-it passes less). */
export const GeoPace = createContext(1);

const ease = (ms = 700) =>
  reducedMotion() ? "none" : `opacity .5s ease, transform ${ms}ms ease, fill .5s ease, stroke .5s ease, stroke-width .4s ease, stroke-dashoffset .7s ease`;

function useDelay(ms: number): string | undefined {
  const pace = useContext(GeoPace);
  if (!ms || reducedMotion()) return undefined;
  return `${Math.round(ms * pace)}ms`;
}

/** The overlay SVG (stage-sized, no pointer events). */
export function GeoSvg({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible", pointerEvents: "none" }} aria-hidden>
      {children}
    </svg>
  );
}

/** A group transform (turn / grow / slide) that moves smoothly between frames. */
function tfStyle(tf: string | undefined, origin: Pt | undefined, ms?: number, delay?: string): CSSProperties {
  return {
    transform: tf ?? "none",
    transformOrigin: origin ? `${origin[0]}px ${origin[1]}px` : undefined,
    transformBox: "view-box",
    transition: ease(ms),
    transitionDelay: delay,
  };
}

export const ptsAttr = (p: Pt[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

/** Signed area (shoelace); its sign tells the winding. */
export function polyArea(p: Pt[]): number {
  let s = 0;
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length];
    s += a[0] * b[1] - b[0] * a[1];
  });
  return s / 2;
}

export function pointInPoly(pt: Pt, p: Pt[]): boolean {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

/** A pie slice from (cx, cy), degrees clockwise from the right (−90 = straight up). */
export function sectorPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const rad = Math.PI / 180;
  const p0: Pt = [cx + r * Math.cos(a0 * rad), cy + r * Math.sin(a0 * rad)];
  const p1: Pt = [cx + r * Math.cos(a1 * rad), cy + r * Math.sin(a1 * rad)];
  if (a1 - a0 >= 359.9) return `M ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
  return `M ${cx} ${cy} L ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z`;
}

/**
 * The inside angle at each corner, in degrees (more than 180 = it points in).
 * Used to draw the angle marks and to check that a drawn shape has real angles.
 */
export function insideAngles(p: Pt[]): number[] {
  const s = Math.sign(polyArea(p)) || 1;
  return p.map((v, i) => {
    const a = p[(i - 1 + p.length) % p.length];
    const b = p[(i + 1) % p.length];
    const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]);
    const a2 = Math.atan2(b[1] - v[1], b[0] - v[0]);
    let d = a2 - a1;
    while (d <= -Math.PI) d += 2 * Math.PI;
    while (d > Math.PI) d -= 2 * Math.PI;
    const cross = (v[0] - a[0]) * (b[1] - v[1]) - (v[1] - a[1]) * (b[0] - v[0]);
    let deg = (Math.abs(d) * 180) / Math.PI;
    if (Math.sign(cross) !== s) deg = 360 - deg;
    return deg;
  });
}

/** A shape (polygon `pts` or path `d`). */
export function GeoShape({
  w,
  h,
  pts,
  d,
  fill = palette.paper,
  stroke = palette.ink,
  sw = 3,
  dash,
  tf,
  origin,
  op = 1,
  ms,
  delay = 0,
}: {
  w: number;
  h: number;
  pts?: Pt[];
  d?: string;
  fill?: string;
  stroke?: string;
  sw?: number;
  dash?: string;
  tf?: string;
  origin?: Pt;
  op?: number;
  /** How long a transform takes (ms). */
  ms?: number;
  /** Wait before it changes (ms, at GeoPace). */
  delay?: number;
}) {
  const dl = useDelay(delay);
  const style: CSSProperties = { ...tfStyle(tf, origin, ms, dl), fill, stroke, strokeWidth: sw, opacity: op, strokeLinejoin: "round" };
  return (
    <GeoSvg w={w} h={h}>
      {pts ? <polygon points={ptsAttr(pts)} strokeDasharray={dash} style={style} /> : <path d={d} strokeDasharray={dash} style={style} />}
    </GeoSvg>
  );
}

/** A line from a to b. `drawn` false: not drawn yet (it draws itself when it turns true). */
export function GeoLine({
  w,
  h,
  a,
  b,
  color = palette.ink,
  sw = 4,
  drawn = true,
  delay = 0,
  tf,
  origin,
  op = 1,
}: {
  w: number;
  h: number;
  a: Pt;
  b: Pt;
  color?: string;
  sw?: number;
  drawn?: boolean;
  delay?: number;
  tf?: string;
  origin?: Pt;
  op?: number;
}) {
  const dl = useDelay(drawn ? delay : 0);
  return (
    <GeoSvg w={w} h={h}>
      <line
        x1={a[0]}
        y1={a[1]}
        x2={b[0]}
        y2={b[1]}
        pathLength={1}
        style={{
          ...tfStyle(tf, origin, undefined, dl),
          stroke: color,
          strokeWidth: sw,
          strokeLinecap: "round",
          strokeDasharray: "1 1",
          strokeDashoffset: drawn ? 0 : 1,
          opacity: op,
        }}
      />
    </GeoSvg>
  );
}

interface CountProps {
  w: number;
  h: number;
  pts: Pt[];
  /** How many are lit (the first `lit`). */
  lit: number;
  /** The first one that arrives in this frame (earlier ones are already on). Default: all at once. */
  from?: number;
  /** ms between two arrivals (about 1 a second with the voice). */
  step?: number;
  /** ms before the first arrival (the words before the count, "Count the sides:"). */
  lead?: number;
  color?: string;
  /** Show the count numbers. */
  nums?: boolean;
  tf?: string;
  origin?: Pt;
  /** Every mark shown pale (a shape that is already counted, a "this is one" example). */
  faint?: boolean;
}

const arriveMs = (i: number, from: number | undefined, step: number, lead = 0) => (from === undefined || i < from ? 0 : lead + (i - from) * step);

/** The sides of a shape, lit one at a time (orange by default), each numbered just outside. */
export function GeoSides({ w, h, pts, lit, from, step = 700, lead, color = palette.b, nums = true, tf, origin, faint }: CountProps) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length];
          const on = faint || i < lit;
          const delay = on && !rm ? `${Math.round(arriveMs(i, from, step, lead) * pace)}ms` : undefined;
          const mx = (p[0] + q[0]) / 2;
          const my = (p[1] + q[1]) / 2;
          const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
          let nx = (q[1] - p[1]) / L;
          let ny = -(q[0] - p[0]) / L;
          if (pointInPoly([mx + nx * 6, my + ny * 6], pts)) {
            nx = -nx;
            ny = -ny;
          }
          const tr = rm ? "none" : "opacity .45s ease";
          return (
            <g key={i}>
              <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} style={{ stroke: color, strokeWidth: 7, strokeLinecap: "round", opacity: on ? (faint && i >= lit ? 0.45 : 1) : 0, transition: tr, transitionDelay: delay }} />
              {nums && !faint && (
                <text x={mx + nx * 15} y={my + ny * 15 + 6} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: color, opacity: on ? 1 : 0, transition: tr, transitionDelay: delay }}>
                  {i + 1}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

/** The angle marks of a shape (violet wedges), lit one at a time, numbered inside. `ring`: circle one corner. */
export function GeoAngles({ w, h, pts, lit, from, step = 700, lead, color = VIOLET, nums = true, tf, origin, faint, r = 15, ring }: CountProps & { r?: number; ring?: number }) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  const s = Math.sign(polyArea(pts)) || 1;
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {pts.map((V, i) => {
          const a = pts[(i - 1 + pts.length) % pts.length];
          const b = pts[(i + 1) % pts.length];
          const a1 = Math.atan2(a[1] - V[1], a[0] - V[0]);
          const a2 = Math.atan2(b[1] - V[1], b[0] - V[0]);
          let d = a2 - a1;
          while (d <= -Math.PI) d += 2 * Math.PI;
          while (d > Math.PI) d -= 2 * Math.PI;
          const cross = (V[0] - a[0]) * (b[1] - V[1]) - (V[1] - a[1]) * (b[0] - V[0]);
          if (Math.sign(cross) !== s) d = d - Math.sign(d) * 2 * Math.PI; // points in: the big arc is inside
          let path = `M ${V[0]} ${V[1]}`;
          for (let t = 0; t <= 14; t++) {
            const ang = a1 + (d * t) / 14;
            path += ` L ${(V[0] + r * Math.cos(ang)).toFixed(1)} ${(V[1] + r * Math.sin(ang)).toFixed(1)}`;
          }
          const mid = a1 + d / 2;
          const on = faint || i < lit;
          const delay = on && !rm ? `${Math.round(arriveMs(i, from, step, lead) * pace)}ms` : undefined;
          const tr = rm ? "none" : "opacity .45s ease";
          return (
            <g key={i}>
              <path d={`${path} Z`} style={{ fill: color, stroke: color, strokeWidth: 1, opacity: on ? (faint && i >= lit ? 0.3 : 0.55) : 0, transition: tr, transitionDelay: delay }} />
              {nums && !faint && (
                <text x={V[0] + (r + 12) * Math.cos(mid)} y={V[1] + (r + 12) * Math.sin(mid) + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: color, opacity: on ? 1 : 0, transition: tr, transitionDelay: delay }}>
                  {i + 1}
                </text>
              )}
              {ring === i && <circle cx={V[0]} cy={V[1]} r={r + 12} style={{ fill: "none", stroke: color, strokeWidth: 3, strokeDasharray: "5 4" }} />}
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

/** Dots on corners (a shape being drawn: dots first), lit one at a time, numbered beside. */
export function GeoDots({ w, h, pts, lit, from, step = 700, lead, color = VIOLET, nums = true, tf, origin }: CountProps) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  const c: Pt = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {pts.map((p, i) => {
          const on = i < lit;
          const delay = on && !rm ? `${Math.round(arriveMs(i, from, step, lead) * pace)}ms` : undefined;
          const tr = rm ? "none" : "opacity .45s ease";
          const dx = p[0] - c[0];
          const dy = p[1] - c[1];
          const L = Math.hypot(dx, dy) || 1;
          return (
            <g key={i}>
              <circle cx={p[0]} cy={p[1]} r={8} style={{ fill: color, opacity: on ? 1 : 0, transition: tr, transitionDelay: delay }} />
              {nums && (
                <text x={p[0] + (dx / L) * 20} y={p[1] + (dy / L) * 20 + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: color, opacity: on ? 1 : 0, transition: tr, transitionDelay: delay }}>
                  {i + 1}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

/** A grid of small gray dots (a dot grid to draw on). */
export function GeoDotGrid({ w, h, x0, y0, cols, rows, gap }: { w: number; h: number; x0: number; y0: number; cols: number; rows: number; gap: number }) {
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push(<circle key={`${r}_${c}`} cx={x0 + c * gap} cy={y0 + r * gap} r={3} style={{ fill: "#94a3b8" }} />);
  return <GeoSvg w={w} h={h}>{out}</GeoSvg>;
}

// ---------------------------------------------------------------------------
// Added 2026-12-06 (MG7 Quadrilaterals & Partitioning, decision 2;
// MG7_COORDINATION.md). Additive: nothing above changes. How a student checks
// a square corner and same-length sides:
//   - GeoCornerMarks: the small violet square drawn in a square corner.
//   - GeoTicks: orange tick marks across sides that are the same length.
//   - GeoChecker: a square "corner checker" card laid in each corner, one at a
//     time, with ✓ (it fits) or ✗ (it does not) by `fits`.
//   - GeoStrip: a strip as long as the first side, laid along each side, one
//     at a time, with ✓ / ✗ by `fits`.
// They take the same `lit` / `from` / `step` / `lead` as GeoSides.
// ---------------------------------------------------------------------------

const GOOD = "#16a34a";
const BAD = "#dc2626";

/** Unit vector from a to b. */
function unit(a: Pt, b: Pt): Pt {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
}
/** The point a little way out from a shape's middle, past corner V (for a ✓ / ✗). */
function outside(pts: Pt[], V: Pt, d: number): Pt {
  const c: Pt = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  const u = unit(c, V);
  return [V[0] + u[0] * d, V[1] + u[1] * d];
}

interface MarkProps extends Omit<CountProps, "nums" | "faint"> {
  /** Which corners / sides get a mark (default: all). `lit` counts along this list. */
  at?: number[];
}

/** Square-corner marks (a small square in the corner) at the corners in `at`. */
export function GeoCornerMarks({ w, h, pts, lit, from, step = 700, lead, color = VIOLET, tf, origin, at, size = 14 }: MarkProps & { size?: number }) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  const list = at ?? pts.map((_, i) => i);
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {list.map((i, k) => {
          const V = pts[i];
          const u = unit(V, pts[(i - 1 + pts.length) % pts.length]);
          const v = unit(V, pts[(i + 1) % pts.length]);
          const on = k < lit;
          const delay = on && !rm ? `${Math.round(arriveMs(k, from, step, lead) * pace)}ms` : undefined;
          const p1: Pt = [V[0] + u[0] * size, V[1] + u[1] * size];
          const p2: Pt = [V[0] + (u[0] + v[0]) * size, V[1] + (u[1] + v[1]) * size];
          const p3: Pt = [V[0] + v[0] * size, V[1] + v[1] * size];
          return (
            <polyline
              key={i}
              points={ptsAttr([p1, p2, p3])}
              style={{ fill: "none", stroke: color, strokeWidth: 3.5, strokeLinejoin: "round", opacity: on ? 1 : 0, transition: rm ? "none" : "opacity .45s ease", transitionDelay: delay }}
            />
          );
        })}
      </g>
    </GeoSvg>
  );
}

/** Tick marks across the sides in `at` (side i runs from corner i to corner i + 1). `ticks`: marks per side (1 or 2); `len`: half a mark's length. */
export function GeoTicks({ w, h, pts, lit, from, step = 700, lead, color = palette.b, tf, origin, at, ticks = 1, len = 9 }: MarkProps & { ticks?: number; len?: number }) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  const list = at ?? pts.map((_, i) => i);
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {list.map((i, k) => {
          const p = pts[i];
          const q = pts[(i + 1) % pts.length];
          const u = unit(p, q);
          const n: Pt = [-u[1], u[0]];
          const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
          const on = k < lit;
          const delay = on && !rm ? `${Math.round(arriveMs(k, from, step, lead) * pace)}ms` : undefined;
          return (
            <g key={i} style={{ opacity: on ? 1 : 0, transition: rm ? "none" : "opacity .45s ease", transitionDelay: delay }}>
              {Array.from({ length: ticks }, (_, t) => {
                const off = (t - (ticks - 1) / 2) * 7;
                const c: Pt = [m[0] + u[0] * off, m[1] + u[1] * off];
                return <line key={t} x1={c[0] - n[0] * len} y1={c[1] - n[1] * len} x2={c[0] + n[0] * len} y2={c[1] + n[1] * len} style={{ stroke: color, strokeWidth: len < 9 ? 3 : 4, strokeLinecap: "round" }} />;
              })}
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

/** A ✓ or ✗ at (x, y). */
function Verdict({ x, y, ok, style }: { x: number; y: number; ok: boolean; style?: CSSProperties }) {
  return (
    <text x={x} y={y + 8} textAnchor="middle" style={{ fontSize: 24, fontWeight: 900, fill: ok ? GOOD : BAD, ...style }}>
      {ok ? "✓" : "✗"}
    </text>
  );
}

/**
 * The corner checker: a square card laid in each corner along the side that
 * leaves it, one at a time, then ✓ / ✗ by `fits[i]` (the lab says whether the
 * corner is a square corner; the card shows the gap or the overlap). `cards`
 * false: only the ✓ / ✗ stay (the check is over).
 */
export function GeoChecker({
  w,
  h,
  pts,
  lit,
  from,
  step = 900,
  lead,
  color = VIOLET,
  tf,
  origin,
  fits,
  size = 30,
  cards = true,
}: Omit<CountProps, "nums" | "faint"> & { fits: boolean[]; size?: number; cards?: boolean }) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {pts.map((V, i) => {
          const a = pts[(i - 1 + pts.length) % pts.length];
          const u = unit(V, pts[(i + 1) % pts.length]);
          // The card's other edge: square to the side, toward the shape.
          let n: Pt = [-u[1], u[0]];
          if (n[0] * (a[0] - V[0]) + n[1] * (a[1] - V[1]) < 0) n = [-n[0], -n[1]];
          const card: Pt[] = [V, [V[0] + u[0] * size, V[1] + u[1] * size], [V[0] + (u[0] + n[0]) * size, V[1] + (u[1] + n[1]) * size], [V[0] + n[0] * size, V[1] + n[1] * size]];
          const on = i < lit;
          const ms = arriveMs(i, from, step, lead);
          const delay = on && !rm ? `${Math.round(ms * pace)}ms` : undefined;
          const later = on && !rm ? `${Math.round((ms + 450) * pace)}ms` : undefined;
          const tr = rm ? "none" : "opacity .4s ease";
          const o = outside(pts, V, 26);
          return (
            <g key={i}>
              {cards && (
                <polygon points={ptsAttr(card)} style={{ fill: color, fillOpacity: 0.28, stroke: color, strokeWidth: 2.5, strokeLinejoin: "round", opacity: on ? 1 : 0, transition: tr, transitionDelay: delay }} />
              )}
              <Verdict x={o[0]} y={o[1]} ok={!!fits[i]} style={{ opacity: on ? 1 : 0, transition: tr, transitionDelay: later }} />
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

/**
 * The side strip: a strip `len` long laid just outside each side from its
 * first corner, one at a time, then ✓ / ✗ by `fits[i]` (the side is as long as
 * the strip). Set `len` to the first side's length to check "all sides the same".
 */
export function GeoStrip({
  w,
  h,
  pts,
  lit,
  from,
  step = 900,
  lead,
  color = VIOLET,
  tf,
  origin,
  fits,
  len,
  cards = true,
}: Omit<CountProps, "nums" | "faint"> & { fits: boolean[]; len: number; cards?: boolean }) {
  const pace = useContext(GeoPace);
  const rm = reducedMotion();
  return (
    <GeoSvg w={w} h={h}>
      <g style={tfStyle(tf, origin)}>
        {pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length];
          const u = unit(p, q);
          let n: Pt = [-u[1], u[0]];
          const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
          if (pointInPoly([m[0] + n[0] * 6, m[1] + n[1] * 6], pts)) n = [-n[0], -n[1]];
          const a: Pt = [p[0] + n[0] * 12, p[1] + n[1] * 12];
          const b: Pt = [a[0] + u[0] * len, a[1] + u[1] * len];
          const on = i < lit;
          const ms = arriveMs(i, from, step, lead);
          const delay = on && !rm ? `${Math.round(ms * pace)}ms` : undefined;
          const later = on && !rm ? `${Math.round((ms + 450) * pace)}ms` : undefined;
          const tr = rm ? "none" : "opacity .4s ease";
          const v: Pt = [m[0] + n[0] * 34, m[1] + n[1] * 34];
          return (
            <g key={i}>
              {cards && (
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: color, strokeWidth: 8, strokeLinecap: "butt", opacity: on ? 0.75 : 0, transition: tr, transitionDelay: delay }} />
              )}
              <Verdict x={v[0]} y={v[1]} ok={!!fits[i]} style={{ opacity: on ? 1 : 0, transition: tr, transitionDelay: later }} />
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

// ---------------------------------------------------------------------------
// GeoScene: a StepFrameKit Scene that holds shape pieces by their props.
// ---------------------------------------------------------------------------

type GeoSpec =
  | { kind: "shape"; p: Omit<Parameters<typeof GeoShape>[0], "w" | "h"> }
  | { kind: "line"; p: Omit<Parameters<typeof GeoLine>[0], "w" | "h"> }
  | { kind: "sides"; p: Omit<Parameters<typeof GeoSides>[0], "w" | "h"> }
  | { kind: "angles"; p: Omit<Parameters<typeof GeoAngles>[0], "w" | "h"> }
  | { kind: "dots"; p: Omit<Parameters<typeof GeoDots>[0], "w" | "h"> }
  | { kind: "grid"; p: Omit<Parameters<typeof GeoDotGrid>[0], "w" | "h"> }
  | { kind: "corners"; p: Omit<Parameters<typeof GeoCornerMarks>[0], "w" | "h"> }
  | { kind: "ticks"; p: Omit<Parameters<typeof GeoTicks>[0], "w" | "h"> }
  | { kind: "checker"; p: Omit<Parameters<typeof GeoChecker>[0], "w" | "h"> }
  | { kind: "strip"; p: Omit<Parameters<typeof GeoStrip>[0], "w" | "h"> };

/**
 * A Scene for shape pictures. `shape` / `line` / `sides` / `angles` / `dots` /
 * `grid` put an overlay piece; `g(id, patch)` changes its props for the next
 * snap. Every change gives the piece a new version in `c` (txt pieces don't
 * draw `c`), so the step player sees the step as one that moves (a Look here
 * then shows the step before and moves forward with the voice). An arrival wait
 * (`from`, `delay`) lasts one step only, like a Scene ring.
 */
export class GeoScene extends Scene {
  readonly W: number;
  readonly H: number;
  private specs = new Map<string, GeoSpec>();
  private ver = 0;
  constructor(width: number, height: number) {
    super(width, height);
    this.W = width;
    this.H = height;
  }
  private draw(id: string, spec: GeoSpec, bump = true): this {
    this.specs.set(id, spec);
    const { W: w, H: h } = this;
    const node =
      spec.kind === "shape" ? (
        <GeoShape w={w} h={h} {...spec.p} />
      ) : spec.kind === "line" ? (
        <GeoLine w={w} h={h} {...spec.p} />
      ) : spec.kind === "sides" ? (
        <GeoSides w={w} h={h} {...spec.p} />
      ) : spec.kind === "angles" ? (
        <GeoAngles w={w} h={h} {...spec.p} />
      ) : spec.kind === "dots" ? (
        <GeoDots w={w} h={h} {...spec.p} />
      ) : spec.kind === "corners" ? (
        <GeoCornerMarks w={w} h={h} {...spec.p} />
      ) : spec.kind === "ticks" ? (
        <GeoTicks w={w} h={h} {...spec.p} />
      ) : spec.kind === "checker" ? (
        <GeoChecker w={w} h={h} {...spec.p} />
      ) : spec.kind === "strip" ? (
        <GeoStrip w={w} h={h} {...spec.p} />
      ) : (
        <GeoDotGrid w={w} h={h} {...spec.p} />
      );
    const old = this.get(id);
    const c = bump || !old ? `v${++this.ver}` : old.c;
    return this.put({ id, k: "txt", x: w / 2, y: 0, w, node, c, hide: false });
  }
  shape(id: string, p: Extract<GeoSpec, { kind: "shape" }>["p"]) {
    return this.draw(id, { kind: "shape", p });
  }
  line(id: string, p: Extract<GeoSpec, { kind: "line" }>["p"]) {
    return this.draw(id, { kind: "line", p });
  }
  sides(id: string, p: Extract<GeoSpec, { kind: "sides" }>["p"]) {
    return this.draw(id, { kind: "sides", p });
  }
  angles(id: string, p: Extract<GeoSpec, { kind: "angles" }>["p"]) {
    return this.draw(id, { kind: "angles", p });
  }
  dots(id: string, p: Extract<GeoSpec, { kind: "dots" }>["p"]) {
    return this.draw(id, { kind: "dots", p });
  }
  grid(id: string, p: Extract<GeoSpec, { kind: "grid" }>["p"]) {
    return this.draw(id, { kind: "grid", p });
  }
  /** Square-corner marks (added 2026-12-06, MG7 Quadrilaterals). */
  corners(id: string, p: Extract<GeoSpec, { kind: "corners" }>["p"]) {
    return this.draw(id, { kind: "corners", p });
  }
  /** Same-length tick marks (added 2026-12-06, MG7 Quadrilaterals). */
  ticks(id: string, p: Extract<GeoSpec, { kind: "ticks" }>["p"]) {
    return this.draw(id, { kind: "ticks", p });
  }
  /** The corner checker (added 2026-12-06, MG7 Quadrilaterals). */
  checker(id: string, p: Extract<GeoSpec, { kind: "checker" }>["p"]) {
    return this.draw(id, { kind: "checker", p });
  }
  /** The side strip (added 2026-12-06, MG7 Quadrilaterals). */
  strip(id: string, p: Extract<GeoSpec, { kind: "strip" }>["p"]) {
    return this.draw(id, { kind: "strip", p });
  }
  /** Change a shape piece's props (for the next snap). */
  g(id: string, patch: Record<string, unknown>): this {
    const s = this.specs.get(id);
    if (!s) return this;
    return this.draw(id, { ...s, p: { ...s.p, ...patch } } as GeoSpec);
  }
  drop(id: string): this {
    this.specs.delete(id);
    return super.drop(id);
  }
  /** Read a shape piece's props. */
  props(id: string): Record<string, unknown> | undefined {
    return this.specs.get(id)?.p as Record<string, unknown> | undefined;
  }
  /** A text label centered on (x, y). */
  label(id: string, x: number, y: number, node: ReactNode, o: Partial<Piece> = {}): this {
    return this.txt(id, x, y, node, o);
  }
  snap(cap: ReactNode, o: SnapOpts = {}): number {
    const k = super.snap(cap, o);
    // Arrival waits last one step: redraw without them (same version, so nothing "moves").
    for (const [id, s] of this.specs) {
      const p = s.p as Record<string, unknown>;
      if (p.from !== undefined || p.delay || p.lead) {
        const { from: _f, delay: _d, lead: _l, ...rest } = p;
        void _f;
        void _d;
        void _l;
        this.draw(id, { ...s, p: rest } as GeoSpec, false);
      }
    }
    return k;
  }
}
