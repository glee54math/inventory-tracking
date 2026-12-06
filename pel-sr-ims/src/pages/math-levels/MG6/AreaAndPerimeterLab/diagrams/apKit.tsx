import type { ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { QA, QB, QC } from "../../../shared/engine/controls";
import { QH } from "../../../shared/components/colorWords";
import { GeoScene, type Pt } from "../../../shared/anim/GeoNodes";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { GeoPlay } from "../../../shared/anim/GeoCheck";
import type { VisualHelp } from "../../../shared/engine/types";

/*
 * MG6 Area & Perimeter: colors, words and the square-grid scene helpers
 * (built 2026-12-05 from the approved mockup + decisions-2026-12-05.md).
 *
 * Colors (decision 5; words match the picture in Explore, Check and Practice,
 * never in Tests):
 *   - squares and rows BLUE (tone a), the top side / squares in a row ORANGE
 *     (tone b), the area total VIOLET (tone c);
 *   - Units 3-4: the two parts GREEN and PINK (a 3rd part TEAL), the cut line ink;
 *   - Unit 5: perimeter sides and totals ORANGE; area stays blue / violet.
 * Decision 6: no gap after the 5th square in a row (area means no gaps); a
 * thicker line after every 5th square instead.
 *
 * Every picture is a GeoScene frame list, so the Watch, the Check show-its and
 * Practice Show me all play the same steps (shared/anim/GeoCheck.tsx).
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const BLUE_SOFT = palette.aSoft;
export const ORANGE_SOFT = palette.bSoft;
export const VIOLET_SOFT = palette.cSoft;
export const GREEN = "var(--qh, #16a34a)";
export const GREEN_SOFT = "var(--qh-soft, #c6ebd5)";
export const PINK = "var(--aap-pink, #db2777)";
export const PINK_SOFT = "var(--aap-pink-soft, #fbd0e3)";
export const TEAL = "var(--aap-teal, #0d9488)";
export const TEAL_SOFT = "var(--aap-teal-soft, #c3ece7)";
export const INK = palette.ink;
export const PAPER = "var(--aap-shape, #f8fafc)";
export const GRIDLINE = "var(--aap-gridline, #94a3b8)";
export const FIVE = "var(--aap-five, #1e3a8a)";
export const RED = "#dc2626";
export const RUG = "var(--aap-rug, #fde68a)";

/** Colored words (Explore / Check / Practice only; Tests stay plain). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const O = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
export const Pk = ({ children }: { children: ReactNode }) => <span className="aap-pink-text">{children}</span>;
export const Tl = ({ children }: { children: ReactNode }) => <span className="aap-teal-text">{children}</span>;
export const Rd = ({ children }: { children: ReactNode }) => <span className="aap-red-text">{children}</span>;

/** Text on the stage. */
export const Say = ({ children, size = 18, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.2 }}>{children}</span>
);

export const rectPts = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];
export const rectsPath = (rs: [number, number, number, number][]) => (rs.length ? rs.map(([x, y, w, h]) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`).join(" ") : "M 0 0");

/** "4, 8, 12" (adding rows of `per`, `k` rows). */
export const runList = (per: number, k: number, start = 0) => Array.from({ length: k }, (_, i) => start + per * (i + 1)).join(", ");
/**
 * Skip counting stays easy (Mr. Lee 2026-12-05, rule page Q2: area is found by
 * skip counting the rows first; × is named after). Rows of 2–5 or 10 can be
 * counted any number of times; rows of 6–9 only up to 3 rows (7, 14, 21).
 */
export const skipOk = (rows: number, per: number) => per <= 5 || per === 10 || rows <= 3;
/**
 * The filled-in big rectangle of a "corner is missing" shape (4–6 rows):
 * rows of up to 6 (skipOk alone leaves too few shapes, so one answer came up
 * over 40% of the time).
 */
export const cornerOk = (rows: number, per: number) => skipOk(rows, per) || per <= 6;
/** "3 rows of 5" (or "1 row of 5"). */
export const rowsOf = (n: number, per: number) => `${n} ${n === 1 ? "row" : "rows"} of ${per}`;
/** "4 + 4 + 4" */
export const plusRow = (per: number, k: number) => Array.from({ length: k }, () => per).join(" + ");
export const sq = (n: number) => (n === 1 ? "square unit" : "square units");

/** The frames of a scene and the step index of each named step. */
export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

/** One row of squares: the first column and how many squares. */
export interface RowSpec {
  c0: number;
  n: number;
}

export interface RowsOpts {
  fill?: string;
  stroke?: string;
  /** Shown from the start (default: hidden, ready to slide in). */
  shown?: boolean;
  /** Draw the thicker line after every 5th square (decision 6). Default true. */
  five?: boolean;
}

/**
 * A square-grid scene: rows of unit squares that slide in, running totals,
 * side labels and outlines. Every row is one piece (`{id}r{k}`), so a row
 * comes in at once ("5 more"); its thick 5-line is its own piece.
 */
export class AreaScene extends GeoScene {
  readonly s: number;
  constructor(width: number, height: number, s: number) {
    super(width, height);
    this.s = s;
  }
  /** Rows of squares, row k at y0 + k*s, its squares from column c0. */
  rows(id: string, x0: number, y0: number, rows: RowSpec[], o: RowsOpts = {}): this {
    const s = this.s;
    const fill = o.fill ?? BLUE_SOFT;
    const stroke = o.stroke ?? BLUE;
    rows.forEach((r, k) => {
      const cells = Array.from({ length: r.n }, (_, c) => [x0 + (r.c0 + c) * s, y0 + k * s, s, s] as [number, number, number, number]);
      this.shape(`${id}r${k}`, { d: rectsPath(cells), fill, stroke, sw: 1.5, op: o.shown ? 1 : 0, tf: o.shown ? "translate(0px, 0px)" : "translate(0px, -14px)" });
      // Decision 6: a thicker line after every 5th square (absolute column 5, 10).
      if (o.five !== false)
        for (const at of [5, 10])
          if (r.c0 < at && r.c0 + r.n > at)
            this.line(`${id}f${k}_${at}`, { a: [x0 + at * s, y0 + k * s], b: [x0 + at * s, y0 + (k + 1) * s], color: FIVE, sw: 3.5, op: o.shown ? 1 : 0 });
    });
    return this;
  }
  /** Show row k (slides in), with an optional wait. */
  showRow(id: string, k: number, delay = 0): this {
    this.g(`${id}r${k}`, { op: 1, tf: "translate(0px, 0px)", delay });
    for (const at of [5, 10]) if (this.has(`${id}f${k}_${at}`)) this.g(`${id}f${k}_${at}`, { op: 1, delay });
    return this;
  }
  hideRow(id: string, k: number): this {
    this.g(`${id}r${k}`, { op: 0, tf: "translate(0px, -14px)" });
    for (const at of [5, 10]) if (this.has(`${id}f${k}_${at}`)) this.g(`${id}f${k}_${at}`, { op: 0 });
    return this;
  }
  /** Recolor a row (a lit row, a part's color). */
  tintRow(id: string, k: number, fill: string, stroke?: string): this {
    return this.g(`${id}r${k}`, stroke ? { fill, stroke } : { fill });
  }
  /** A plain outline (ink). */
  box(id: string, x: number, y: number, w: number, h: number, o: { stroke?: string; sw?: number; fill?: string; dash?: string; op?: number } = {}): this {
    return this.shape(id, { pts: rectPts(x, y, w, h), fill: o.fill ?? "none", stroke: o.stroke ?? INK, sw: o.sw ?? 3, dash: o.dash, op: o.op ?? 1 });
  }
  /** A text label, centered on x, top at y; hidden until shown when `hidden`. */
  text(id: string, x: number, y: number, t: ReactNode, color: string = INK, size = 18, hidden = false): this {
    return this.label(id, x, y, <Say size={size} color={color}>{t}</Say>, { hide: hidden });
  }
  /** Show a hidden label (with an optional wait). */
  reveal(id: string, delay = 0): this {
    return this.set(id, { hide: false, delay: delay || undefined });
  }
  conceal(id: string): this {
    return this.set(id, { hide: true });
  }
  /** Running totals beside each row (violet), hidden: `{id}run{k}`. */
  runs(id: string, x: number, y0: number, totals: number[], color: string = VIOLET): this {
    totals.forEach((t, k) => this.text(`${id}run${k}`, x, y0 + k * this.s + this.s / 2 - 12, String(t), color, 20, true));
    return this;
  }
  /** Is a piece on the stage. */
  hasPiece(id: string) {
    return this.has(id);
  }
}

/** A grid of R rows × C squares as RowSpec list. */
export const rectRows = (R: number, Cn: number, c0 = 0): RowSpec[] => Array.from({ length: R }, () => ({ c0, n: Cn }));

/** Cell size so R × C fits about 300 × 210 px. */
export const cellFor = (R: number, Cn: number, maxW = 280, maxH = 200) => Math.max(18, Math.min(40, Math.floor(maxW / Cn), Math.floor(maxH / R)));

/**
 * Round 1 (C1-03, C1-15; the two-button rule, Mr. Lee 2026-12-05): a wrong tap
 * on a two-button Practice step keeps the same question and plays that step's
 * show-it at once (the picture teaches the answer); then the student taps
 * again. Wraps a Practice `visual`: on step `i` after a miss, play `from`…`to`.
 */
export function playOnMiss(base: (done: number, help?: VisualHelp) => ReactNode, i: number, frames: Frame[], from: number, to: number) {
  return (done: number, help?: VisualHelp): ReactNode =>
    help && help.step === i && done === i && !help.showMe && help.wrong > 0 ? <GeoPlay key={`miss${i}_${help.wrong}`} frames={frames} from={from} to={to} /> : base(done, help);
}

/** A rectangle's two sides for "long … wide" words: long (across) is never shorter than wide (E1-03). */
export const longWide = (a: number, b: number): [number, number] => [Math.max(a, b), Math.min(a, b)];
