import type { ReactNode } from "react";
import { palette, diagramFont } from "../lib/palette";
import { QA, QB, QC } from "../engine/controls";
import { spokenFraction } from "../components/MathText";
import { GeoScene, sectorPath } from "./GeoNodes";
import type { Frame } from "./BlockFramePlayer";

/*
 * Fraction colors, words and picture kit. Moved to shared 2026-12-06 (MG7
 * shared pieces, MG7_COORDINATION.md) from MG6 Fractions Foundations'
 * diagrams/ff.tsx, unchanged: MG6 Fractions imports it from here; MG7
 * Quadrilaterals & Partitioning (Unit 3) and MG7 Time (line plots in
 * fourths) use it too. CSS names (`ff-fr`, `--ff-part`) are kept so MG6
 * looks the same. Import from this file, not shared/anim/index.ts.
 *
 * MG6 Fractions Foundations: colors, words and the picture kit (built
 * 2026-12-05 from the approved mockup, _planning/reviews/MG6_FractionsFoundationsLab/
 * mockup/index.html, and decisions-2026-12-05.md).
 *
 * Colors (decision 3; words match the picture in Explore, Check and Practice,
 * never in Tests):
 *   - BLUE: the parts we count, and the top number.
 *   - ORANGE: the cuts, the equal parts / spaces, and the bottom number.
 *   - VIOLET: the whole, "1", and the "look at this" rings.
 * Every picture is a GeoScene (shared/anim/GeoNodes): one stage, SVG pieces
 * that move between steps, so the Watch, the Check show-its and Practice
 * Show me all play the same steps. Every fraction is stacked (never "1/2").
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const INK = palette.ink;
export const PAPER = "var(--card, #ffffff)";
/** The fill of a counted (blue) part: a little lighter than the blue text, so white numbers read on it. */
export const PART = "var(--ff-part, #5b82e8)";
export const PART_SOFT = "var(--ff-part-soft, rgba(91, 130, 232, 0.45))";
export const BLUE_T = "var(--qa-text, #1f548a)";
export const ORANGE_T = "var(--qb-text, #9a3408)";
export const VIOLET_T = "var(--qc-text, #6334b8)";
export const RED = "#dc2626";

/** Colored words (Explore / Check / Practice only). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const B = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const R = ({ children }: { children: ReactNode }) => <span style={{ color: RED, fontWeight: 700 }}>{children}</span>;

/** The names this lab uses (3.NF: halves, thirds, fourths, sixths, eighths; 1 = wholes). */
export const NAME: Record<number, [string, string]> = {
  1: ["whole", "wholes"],
  2: ["half", "halves"],
  3: ["third", "thirds"],
  4: ["fourth", "fourths"],
  6: ["sixth", "sixths"],
  8: ["eighth", "eighths"],
};
export const DENOMS = [2, 3, 4, 6, 8] as const;
/** "1 fourth", "3 fourths", "1 half"; a bottom number of 1 is said "3 over 1". */
export const fw = (n: number, d: number) => (d === 1 ? `${n} over 1` : `${n} ${NAME[d]?.[n === 1 ? 0 : 1] ?? `over ${d}`}`);
/** "fourths" (a bottom number with no name in this lab says "parts"; round 1 C1-02 guard). */
export const many = (d: number) => NAME[d]?.[1] ?? `${d}-part pieces`;
export const one = (d: number) => NAME[d]?.[0] ?? `${d}-part piece`;
export const nums = (n: number, from = 1) => Array.from({ length: n - from + 1 }, (_, i) => i + from).join(", ");
/**
 * A question mark that ends a JSX question right after a colored word, a
 * stacked fraction or a {value} (round 2 fixer, found in the help-ladder walk).
 * The shared reader reads a text node that is only "?" as "what number"
 * (shared/tts/mathSpeech.ts: a "?" with nothing before it in its text node),
 * so "How many parts are <A>blue</A>?" was said "…blue what number". An
 * invisible word joiner (U+2060) in front keeps it a plain question mark.
 * Lab-only workaround; the shared fix is noted for the lead.
 */
export const QM = "⁠?";

/** "1 part" / "3 parts". */
export const nParts = (n: number) => `${n} ${n === 1 ? "part" : "parts"}`;
export const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/** What the voice says for a fraction with a box in it ("blank eighths"). */
const sayFr = (n: number | string, d: number | string) =>
  typeof n === "number" && typeof d === "number"
    ? `${n}/${d}`
    : `${typeof n === "number" ? n : "blank"} ${typeof d === "number" ? (d === 1 ? "over 1" : NAME[d]?.[1] ?? `over ${d}`) : "over blank"}`;

/**
 * A stacked fraction in running text: blue top, orange bottom (`plain`: ink,
 * for Tests). The voice says "3 fourths" (data-tts-say "3/4").
 */
export function Fr({ n, d, plain }: { n: number | string; d: number | string; plain?: boolean }) {
  return (
    <span className="frac-text ff-fr" role="math" aria-label={spokenFraction(n, d)} data-tts-say={sayFr(n, d)}>
      <span className="frac" aria-hidden>
        <span className={plain ? "frac-n" : "frac-n qa-text"}>{n}</span>
        <span className={plain ? "frac-d" : "frac-d qb-text"}>{d}</span>
      </span>
    </span>
  );
}

/** Text on the stage. */
export const Say = ({ children, size = 18, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.15 }}>{children}</span>
);

/** A stacked fraction on the stage (blue top, orange bottom; `plain`: ink). */
export function StageFr({ n, d, size = 26, plain }: { n: number | string; d: number | string; size?: number; plain?: boolean }) {
  return (
    <span
      style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", fontSize: size, fontWeight: 800, lineHeight: 1.05, fontFamily: diagramFont }}
      aria-hidden
    >
      <span style={{ color: plain ? INK : BLUE_T, padding: "0 5px", borderBottom: `3px solid ${INK}` }}>{n}</span>
      <span style={{ color: plain ? INK : ORANGE_T, padding: "0 5px" }}>{d}</span>
    </span>
  );
}

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

/** About 1 item a second inside one step (with the voice). */
export const STEP = 900;

export const rectD = (x: number, y: number, w: number, h: number) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`;
export const dotPath = (x: number, y: number, r = 8) => `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
export const circleD = (cx: number, cy: number, r: number) => sectorPath(cx, cy, r, 0, 360);

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

export interface BarOpts {
  /** Parts drawn blue at the start. */
  blue?: number[];
  /** Cuts drawn at the start (default true). False: they draw themselves when `cut` is called. */
  cut?: boolean;
  op?: number;
  /** Part widths (fractions of the bar; sum 1) for parts that are NOT equal. */
  sizes?: number[];
  /** Ink part numbers below instead of orange (a count of parts that are not equal). */
  plainNums?: boolean;
}

export interface BarRef {
  pre: string;
  x: number;
  y: number;
  w: number;
  h: number;
  d: number;
  /** Left edge of part i (i may be d: the right end). */
  left: (i: number) => number;
  /** Center of part i. */
  cx: (i: number) => number;
}

/**
 * A bar cut into d parts. Pieces: `${pre}p{i}` parts (fill), `${pre}c{i}` the
 * cut lines (orange, draw themselves), `${pre}O` the outline, `${pre}n{i}` part
 * numbers below (orange, hidden), `${pre}b{i}` numbers inside (white, hidden).
 */
export function bar(sc: GeoScene, pre: string, x: number, y: number, w: number, h: number, d: number, o: BarOpts = {}): BarRef {
  const sz = o.sizes ?? Array.from({ length: d }, () => 1 / d);
  const lefts = [x];
  sz.forEach((s, i) => lefts.push(lefts[i] + s * w));
  const op = o.op ?? 1;
  for (let i = 0; i < d; i++) sc.shape(`${pre}p${i}`, { d: rectD(lefts[i], y, lefts[i + 1] - lefts[i], h), fill: o.blue?.includes(i) ? PART : PAPER, stroke: "none", sw: 0, op });
  for (let i = 1; i < d; i++) sc.line(`${pre}c${i}`, { a: [lefts[i], y], b: [lefts[i], y + h], color: ORANGE, sw: 4, drawn: o.cut !== false, op });
  sc.shape(`${pre}O`, { d: rectD(x, y, w, h), fill: "none", stroke: INK, sw: 3, op });
  const cx = (i: number) => (lefts[i] + lefts[i + 1]) / 2;
  for (let i = 0; i < d; i++) {
    sc.label(`${pre}n${i}`, cx(i), y + h + 4, <Say size={16} color={o.plainNums ? INK : ORANGE_T}>{i + 1}</Say>, { hide: true });
    sc.label(`${pre}b${i}`, cx(i), y + h / 2 - 11, <Say size={18} color="#fff">{i + 1}</Say>, { hide: true });
  }
  return { pre, x, y, w, h, d, left: (i) => lefts[Math.max(0, Math.min(d, i))], cx };
}

/** Draw a bar's cuts (all, or the ones listed), one after another from `delay`. */
export function cutBar(sc: GeoScene, b: BarRef, which?: number[], delay = 0, gap = 350) {
  const list = which ?? Array.from({ length: b.d - 1 }, (_, i) => i + 1);
  list.forEach((i, k) => sc.g(`${b.pre}c${i}`, { drawn: true, delay: delay + k * gap }));
}

/** Show the part numbers below (1, 2, 3 …), one a beat. */
export function countBelow(sc: GeoScene, b: BarRef, n = b.d, delay = 400, step = STEP) {
  for (let i = 0; i < n; i++) sc.set(`${b.pre}n${i}`, { hide: false, delay: delay + i * step });
}
export function hideBelow(sc: GeoScene, b: BarRef) {
  for (let i = 0; i < b.d; i++) sc.set(`${b.pre}n${i}`, { hide: true });
}

/**
 * Turn parts blue one a beat, each with its white count number. `parts`: which
 * parts; `start`: the first count number (count on across bars).
 */
export function fillParts(sc: GeoScene, b: BarRef, parts: number[], o: { start?: number; delay?: number; step?: number; numbers?: boolean } = {}) {
  const start = o.start ?? 1;
  const step = o.step ?? STEP;
  const delay = o.delay ?? 400;
  parts.forEach((i, k) => {
    sc.g(`${b.pre}p${i}`, { fill: PART, delay: delay + k * step });
    if (o.numbers !== false)
      sc.set(`${b.pre}b${i}`, { node: <Say size={18} color="#fff">{start + k}</Say>, hide: false, delay: delay + k * step });
  });
}
/** White numbers on parts already blue (a count of the blue parts). */
export function countInside(sc: GeoScene, b: BarRef, parts: number[], o: { start?: number; delay?: number; step?: number; color?: string } = {}) {
  const start = o.start ?? 1;
  parts.forEach((i, k) =>
    sc.set(`${b.pre}b${i}`, { node: <Say size={18} color={o.color ?? "#fff"}>{start + k}</Say>, hide: false, delay: (o.delay ?? 400) + k * (o.step ?? STEP) })
  );
}
export function hideInside(sc: GeoScene, b: BarRef) {
  for (let i = 0; i < b.d; i++) sc.set(`${b.pre}b${i}`, { hide: true });
}

export interface PieRef {
  pre: string;
  ox: number;
  oy: number;
  r: number;
  d: number;
}

/** A circle cut into d equal parts (same piece ids as `bar`; numbers below = just outside the circle). */
export function pie(sc: GeoScene, pre: string, cx: number, cy: number, r: number, d: number, o: { blue?: number[]; cut?: boolean } = {}): PieRef & BarRef {
  const ang = (i: number) => -90 + (360 / d) * i;
  const rad = Math.PI / 180;
  const at = (a: number, rr: number): [number, number] => [cx + rr * Math.cos(a * rad), cy + rr * Math.sin(a * rad)];
  for (let i = 0; i < d; i++) sc.shape(`${pre}p${i}`, { d: sectorPath(cx, cy, r, ang(i), ang(i + 1)), fill: o.blue?.includes(i) ? PART : PAPER, stroke: "none", sw: 0 });
  for (let i = 0; i < d; i++) sc.line(`${pre}c${i}`, { a: [cx, cy], b: at(ang(i), r), color: ORANGE, sw: 4, drawn: o.cut !== false });
  sc.shape(`${pre}O`, { d: circleD(cx, cy, r), fill: "none", stroke: INK, sw: 3 });
  for (let i = 0; i < d; i++) {
    const mid = (ang(i) + ang(i + 1)) / 2;
    const [ox, oy] = at(mid, r + 16);
    const [ix, iy] = at(mid, r * 0.6);
    sc.label(`${pre}n${i}`, ox, oy - 10, <Say size={16} color={ORANGE_T}>{i + 1}</Say>, { hide: true });
    sc.label(`${pre}b${i}`, ix, iy - 11, <Say size={18} color="#fff">{i + 1}</Say>, { hide: true });
  }
  return { pre, ox: cx, oy: cy, r, d, x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, left: () => cx, cx: () => cx };
}

/** A number line from 0 to `wholes`, cut into d spaces per whole. Returns X(k): the place k parts from 0. */
export interface LineRef {
  pre: string;
  X: (k: number) => number;
  y: number;
  d: number;
  wholes: number;
}
export function nline(sc: GeoScene, pre: string, x0: number, x1: number, y: number, d: number, wholes: number, o: { marks?: boolean; op?: number; labels?: boolean } = {}): LineRef {
  const step = (x1 - x0) / wholes / d;
  const X = (k: number) => x0 + k * step;
  const op = o.op ?? 1;
  sc.line(`${pre}L`, { a: [x0 - 10, y], b: [x1 + 10, y], color: INK, sw: 3, op });
  for (let k = 0; k <= d * wholes; k++) {
    if (k % d === 0) {
      sc.line(`${pre}w${k}`, { a: [X(k), y - 14], b: [X(k), y + 14], color: INK, sw: 3, op });
      sc.label(`${pre}wl${k}`, X(k), y + 16, <Say size={19}>{k / d}</Say>, { hide: op === 0 || o.labels === false });
    } else sc.line(`${pre}t${k}`, { a: [X(k), y - 10], b: [X(k), y + 10], color: ORANGE, sw: 3.5, drawn: o.marks !== false, op });
  }
  return { pre, X, y, d, wholes };
}
/** Show a hidden line (op 0 → 1), with its whole-number labels. */
export function showLine(sc: GeoScene, L: LineRef, delay = 0) {
  sc.g(`${L.pre}L`, { op: 1, delay });
  for (let k = 0; k <= L.d * L.wholes; k++) {
    if (k % L.d === 0) {
      sc.g(`${L.pre}w${k}`, { op: 1, delay });
      sc.set(`${L.pre}wl${k}`, { hide: false, delay });
    } else sc.g(`${L.pre}t${k}`, { op: 1, delay });
  }
}

/** Hop arcs from k = from … to-1 (blue, numbered), hidden until `hops` shows them. */
export function arcs(sc: GeoScene, id: string, L: LineRef, from: number, to: number) {
  for (let k = from; k < to; k++) {
    const a = L.X(k);
    const b = L.X(k + 1);
    sc.shape(`${id}${k}`, { d: `M ${a} ${L.y - 4} Q ${(a + b) / 2} ${L.y - 36} ${b} ${L.y - 4}`, fill: "none", stroke: BLUE, sw: 3, op: 0 });
    sc.label(`${id}k${k}`, (a + b) / 2, L.y - 48, <Say size={14} color={BLUE_T}>{k + 1}</Say>, { hide: true });
  }
}
/** Show hops from → to (one a beat) and move the dot `dot` along with them. */
export function hops(sc: GeoScene, id: string, L: LineRef, from: number, to: number, o: { dot?: string; delay?: number; step?: number; start?: number } = {}) {
  const delay = o.delay ?? 400;
  const step = o.step ?? STEP;
  const start = o.start ?? from + 1;
  for (let k = from; k < to; k++) {
    sc.g(`${id}${k}`, { op: 1, delay: delay + (k - from) * step });
    sc.set(`${id}k${k}`, { node: <Say size={14} color={BLUE_T}>{start + k - from}</Say>, hide: false, delay: delay + (k - from) * step });
  }
  if (o.dot) sc.g(o.dot, { op: 1, tf: `translate(${L.X(to) - L.X(0)}px, 0px)`, ms: Math.max(700, (to - from) * step), delay });
}
/** The dot that hops along a line (starts at 0, hidden). */
export function hopDot(sc: GeoScene, id: string, L: LineRef, at = 0, show = false) {
  sc.shape(id, { d: dotPath(L.X(0), L.y), fill: BLUE, stroke: "#fff", sw: 2, op: show ? 1 : 0, tf: `translate(${L.X(at) - L.X(0)}px, 0px)` });
}

/** A stacked fraction label on the stage, centered on x (top at y). */
export function frLabel(sc: GeoScene, id: string, x: number, y: number, n: number | string, d: number | string, o: { size?: number; plain?: boolean; hide?: boolean } = {}) {
  sc.label(id, x, y, <StageFr n={n} d={d} size={o.size ?? 24} plain={o.plain} />, { hide: o.hide ?? true });
}
export const setFr = (sc: GeoScene, id: string, n: number | string, d: number | string, o: { size?: number; plain?: boolean; delay?: number } = {}) =>
  sc.set(id, { node: <StageFr n={n} d={d} size={o.size ?? 24} plain={o.plain} />, hide: false, delay: o.delay });

/** A violet "look at this" outline around a box. */
export const ringRect = (sc: GeoScene, id: string, x: number, y: number, w: number, h: number, color = VIOLET) =>
  sc.shape(id, { d: rectD(x - 4, y - 4, w + 8, h + 8), fill: "none", stroke: color, sw: 4, op: 0 });
export const ringCircle = (sc: GeoScene, id: string, x: number, y: number, r = 18, color = VIOLET) => sc.shape(id, { d: circleD(x, y, r), fill: "none", stroke: color, sw: 3.5, op: 0 });

/** A plain text label (hidden until shown). */
export const word = (sc: GeoScene, id: string, x: number, y: number, text: ReactNode, o: { size?: number; color?: string; hide?: boolean } = {}) =>
  sc.label(id, x, y, <Say size={o.size ?? 16} color={o.color ?? INK}>{text}</Say>, { hide: o.hide ?? true });
export const show = (sc: GeoScene, id: string, delay?: number) => sc.set(id, { hide: false, delay });
export const hide = (sc: GeoScene, id: string) => sc.set(id, { hide: true });
