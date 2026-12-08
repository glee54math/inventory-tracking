import type { ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { QA, QB, QC, Frac } from "../../../shared/engine/controls";
import type { Pt } from "../../../shared/anim/GeoNodes";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { pick, shuffle } from "../../../shared/lib/math";

/*
 * MG7 Quadrilaterals & Partitioning: colors, words, shapes and grid parts
 * (rebuilt 2026-12-06 from mockup/index.html + decisions-2026-12-06.md).
 *
 * Colors (decision 12; words match the picture in Explore, Check and
 * Practice, never in Tests):
 *   - Units 1-2: shapes one soft grey-blue; sides and tick marks ORANGE
 *     (tone b); corners, the corner checker, the side strip and square-corner
 *     marks VIOLET (tone c). "rectangle" goes with violet (square corners),
 *     "rhombus" with orange (same-length sides).
 *   - Unit 3: the counted part BLUE (tone a), cuts and the bottom number
 *     ORANGE (tone b), the whole VIOLET (tone c).
 * Words (decision 1): "square corner"; "right angle" is said once, in the
 * Watch "Check the corners". Never "parallel" (decision 7).
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const INK = palette.ink;
export const SHAPE = "var(--qp-shape, #dfe7f5)";
export const PART = "var(--qp-part, #8fb0ee)";
export const PAPER = palette.paper;
export const GRIDLINE = "#94a3b8";

/** Colored words (Explore / Check / Practice only). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const B = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;

/** Text on the stage. */
export const Say = ({ children, size = 18, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.2 }}>{children}</span>
);

/** A stacked 1 over d on the stage. */
export const OneOver = ({ d, size = 22 }: { d: number; size?: number }) => (
  <span style={{ fontSize: size, fontWeight: 800 }}>
    <Frac n={1} d={d} />
  </span>
);

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

export const nums = (n: number, from = 1) => Array.from({ length: n }, (_, i) => i + from).join(", ");
/** Skip counts: 3, 6, 9. */
export const skips = (by: number, n: number) => Array.from({ length: n }, (_, i) => (i + 1) * by).join(", ");

export const PEOPLE = ["Ana", "Ben", "Kim", "Leo", "Maya", "Sam", "Luis", "Zoe"];

// ---------------------------------------------------------------------------
// Shape facts: square corners and same-length sides (checked, never by look)
// ---------------------------------------------------------------------------

const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const len = (a: Pt) => Math.hypot(a[0], a[1]);

/** Twice the signed area: its sign is the way the shape winds. */
const winding = (p: Pt[]) => p.reduce((s, a, i) => s + a[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * a[1], 0);

/**
 * The square corners (the corner checker fits). A corner that points in
 * (the shape turns the other way there) is never a square corner, even
 * when its two sides meet square on the outside (C1-01, round 1).
 */
export function squareCorners(p: Pt[]): boolean[] {
  const w = Math.sign(winding(p));
  return p.map((v, i) => {
    const prev = p[(i - 1 + p.length) % p.length];
    const next = p[(i + 1) % p.length];
    const a = sub(prev, v);
    const b = sub(next, v);
    const square = Math.abs(a[0] * b[0] + a[1] * b[1]) / (len(a) * len(b) || 1) < 0.02;
    // The turn at v: cross of (v − prev) and (next − v). Same sign as the winding = points out.
    const cross = (v[0] - prev[0]) * (next[1] - v[1]) - (v[1] - prev[1]) * (next[0] - v[0]);
    return square && Math.sign(cross) === w;
  });
}

export const sideLens = (p: Pt[]) => p.map((a, i) => len(sub(p[(i + 1) % p.length], a)));

/** Each side the same length as side 1 (the side strip fits). */
export function sameAsFirst(p: Pt[]): boolean[] {
  const L = sideLens(p);
  return L.map((l) => Math.abs(l - L[0]) / (L[0] || 1) < 0.02);
}

export type Kind = "square" | "rectangle" | "rhombus" | "none" | "notQuad";

/**
 * Naming choices (round 1, C1-08 + E1-06, lead's call): the "only" words, so
 * no choice that is a true name is ever marked wrong (a square IS a
 * rectangle and a rhombus). Used by Practice and the Tests.
 */
export const NAMES = { square: "a square", rectangle: "a rectangle only", rhombus: "a rhombus only", none: "none of the 3 kinds" } as const;

/** What a shape is: one of the 3 kinds, a quadrilateral that is none of them, or not a quadrilateral. */
export function kindOf(p: Pt[]): Kind {
  if (p.length !== 4) return "notQuad";
  const rect = squareCorners(p).every(Boolean);
  const rh = sameAsFirst(p).every(Boolean);
  return rect && rh ? "square" : rect ? "rectangle" : rh ? "rhombus" : "none";
}
export const countTrue = (b: boolean[]) => b.filter(Boolean).length;

// ---------------------------------------------------------------------------
// Making shapes (unit size, then `fitPts` into a box)
// ---------------------------------------------------------------------------

export function center(p: Pt[]): Pt {
  return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
}
export function turn(p: Pt[], deg: number, c: Pt = center(p)): Pt[] {
  const r = (deg * Math.PI) / 180;
  const co = Math.cos(r);
  const si = Math.sin(r);
  return p.map((q) => [c[0] + (q[0] - c[0]) * co - (q[1] - c[1]) * si, c[1] + (q[0] - c[0]) * si + (q[1] - c[1]) * co] as Pt);
}
/** Scale and move points so the shape fits a size × size box centered on (cx, cy). Keeps square corners square. */
export function fitPts(raw: Pt[], cx: number, cy: number, size: number): Pt[] {
  const xs = raw.map((p) => p[0]);
  const ys = raw.map((p) => p[1]);
  const k = size / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1e-6);
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const my = (Math.max(...ys) + Math.min(...ys)) / 2;
  return raw.map((p) => [cx + (p[0] - mx) * k, cy + (p[1] - my) * k] as Pt);
}

export const rectQuad = (w: number, h: number): Pt[] => [
  [0, 0],
  [w, 0],
  [w, h],
  [0, h],
];
/** A rhombus with side 1 and a corner of `deg`. */
export const rhombusQuad = (deg: number): Pt[] => {
  const r = (deg * Math.PI) / 180;
  return [
    [0, 0],
    [1, 0],
    [1 + Math.cos(r), Math.sin(r)],
    [Math.cos(r), Math.sin(r)],
  ];
};
/** Slanted, two long and two short sides (no square corners, sides not all the same). */
export const slantQuad = (w: number, h: number, shift: number): Pt[] => [
  [shift, 0],
  [shift + w, 0],
  [w, h],
  [0, h],
];
/** Straight across top and bottom, slanted ends: it looks like a rectangle but is not one. */
export const trapQuad = (top: number, bottom: number, h: number, shift: number): Pt[] => [
  [shift, 0],
  [shift + top, 0],
  [bottom, h],
  [0, h],
];
/** A shape with one angle that points in (an arrowhead). */
export const dartQuad = (deep: number): Pt[] => [
  [0, 0],
  [1, 0.5],
  [0, 1],
  [deep, 0.5],
];
/**
 * A lopsided shape with 4 sides (no two sides the same, no square corner).
 * Round 1 (C1-15): every corner is at least 12° from square, so it never
 * counts (or looks) as a square corner.
 */
export const lopsidedQuad = (): Pt[] =>
  pick([
    [
      [0.475, 0],
      [1, 0.175],
      [0.95, 1],
      [0, 0.46],
    ],
    [
      [0.15, 0],
      [1, 0.025],
      [0.5, 1],
      [0, 0.55],
    ],
    [
      [0.475, 0],
      [1, 0.45],
      [0.775, 1],
      [0, 0.97],
    ],
  ] as Pt[][]);
/** A kite (two pairs of same-length sides next to each other). */
export const kiteQuad = (): Pt[] => [
  [0.5, 0],
  [1, 0.4],
  [0.5, 1.2],
  [0, 0.4],
];

/** Round 2 (C2-08): exactly 1 square corner (the first one); every other corner at least 15° from square. */
export const oneCornerQuad = (): Pt[] =>
  pick([
    [
      [0, 0],
      [1, 0],
      [1.3, 0.87],
      [0, 0.5],
    ],
    [
      [0, 0],
      [0.8, 0],
      [1.15, 0.8],
      [0, 0.45],
    ],
  ] as Pt[][]);

export type Look = "square" | "rectangle" | "rhombus" | "lopsided" | "dart" | "trapezoid" | "slant" | "kite" | "rightTrap" | "oneCorner";

/** A shape of a look, turned by `deg` (random when left out), not yet fitted. */
export function makeLook(look: Look, deg?: number): Pt[] {
  const t = deg ?? pick([0, 0, 15, 30, 45, -20, -35]);
  let p: Pt[];
  if (look === "square") p = rectQuad(1, 1);
  else if (look === "rectangle") p = rectQuad(1, pick([0.45, 0.55, 0.6]));
  else if (look === "rhombus") p = rhombusQuad(pick([55, 60, 65, 120]));
  else if (look === "dart") p = dartQuad(pick([0.35, 0.45]));
  else if (look === "trapezoid") p = trapQuad(pick([0.6, 0.7]), 1, pick([0.45, 0.55]), pick([0.1, 0.2, 0.3]));
  else if (look === "slant") p = slantQuad(1, pick([0.5, 0.6]), pick([0.3, 0.4]));
  else if (look === "kite") p = kiteQuad();
  // Round 1 (C1-10): one end straight up, so exactly 2 square corners.
  else if (look === "rightTrap") p = trapQuad(pick([0.55, 0.65]), 1, pick([0.5, 0.6]), 0);
  else if (look === "oneCorner") p = oneCornerQuad();
  else p = lopsidedQuad();
  return turn(p, t, [0, 0]);
}

/** A shape fitted in a box, so its points are on the stage. */
export const placed = (look: Look, cx: number, cy: number, size: number, deg?: number) => fitPts(makeLook(look, deg), cx, cy, size);

/** A 6-sided shape (not a quadrilateral). */
export const hexaPts = (cx: number, cy: number, size: number): Pt[] =>
  fitPts(
    [
      [0.25, 0],
      [0.8, 0.05],
      [1, 0.5],
      [0.75, 1],
      [0.2, 0.9],
      [0, 0.45],
    ],
    cx,
    cy,
    size
  );

/** A 5-sided shape (not a quadrilateral). */
export const pentaPts = (cx: number, cy: number, size: number): Pt[] =>
  fitPts(
    [
      [0.2, 0],
      [0.9, 0.1],
      [1, 0.65],
      [0.45, 1],
      [0, 0.6],
    ],
    cx,
    cy,
    size
  );

// ---------------------------------------------------------------------------
// The rings (Unit 1 Watch "A square is both" and the Now you try sort)
// ---------------------------------------------------------------------------

export const RINGS = {
  W: 460,
  H: 300,
  big: { cx: 230, cy: 165, rx: 220, ry: 128 },
  rect: { cx: 178, cy: 172, r: 88 },
  rh: { cx: 282, cy: 172, r: 88 },
};
export type Region = "out" | "quad" | "rect" | "rh" | "both";
export const REGION_OF: Record<Kind, Region> = { notQuad: "out", none: "quad", rectangle: "rect", rhombus: "rh", square: "both" };

export function regionAt(x: number, y: number): Region {
  const { big, rect, rh } = RINGS;
  const inR = Math.hypot(x - rect.cx, y - rect.cy) <= rect.r;
  const inH = Math.hypot(x - rh.cx, y - rh.cy) <= rh.r;
  if (inR && inH) return "both";
  if (inR) return "rect";
  if (inH) return "rh";
  return ((x - big.cx) / big.rx) ** 2 + ((y - big.cy) / big.ry) ** 2 <= 1 ? "quad" : "out";
}
/** Where shapes sit in each region (in order). */
export const REGION_SLOTS: Record<Region, Pt[]> = {
  quad: [
    [58, 150],
    [402, 150],
    [62, 205],
    [398, 205],
  ],
  rect: [
    [140, 140],
    [140, 205],
  ],
  rh: [
    [320, 140],
    [320, 205],
  ],
  both: [
    [230, 145],
    [230, 205],
  ],
  out: [
    [30, 30],
    [430, 30],
  ],
};
export const ellipseD = (cx: number, cy: number, rx: number, ry: number) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;

// ---------------------------------------------------------------------------
// Grids of squares in parts (Unit 3)
// ---------------------------------------------------------------------------

/** A part map: map[r][c] is the part of that square (−1: not in the whole). */
export type PartMap = number[][];

export interface GridGeom {
  x0: number;
  y0: number;
  s: number;
}

export const partSizes = (m: PartMap): number[] => {
  const n = Math.max(...m.flat()) + 1;
  const out = Array.from({ length: n }, () => 0);
  m.flat().forEach((k) => k >= 0 && out[k]++);
  return out;
};
export const wholeSize = (m: PartMap) => m.flat().filter((k) => k >= 0).length;

/** The squares of part k, row by row. */
export const cellsOf = (m: PartMap, k: number): Pt[] => {
  const out: Pt[] = [];
  m.forEach((row, r) => row.forEach((v, c) => v === k && out.push([r, c])));
  return out;
};

/** A path of rectangles. */
export const rectsPath = (rs: [number, number, number, number][]) => rs.map(([x, y, w, h]) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`).join(" ");

export const cellRect = (g: GridGeom, r: number, c: number): [number, number, number, number] => [g.x0 + c * g.s, g.y0 + r * g.s, g.s, g.s];
export const cellCenter = (g: GridGeom, r: number, c: number): Pt => [g.x0 + (c + 0.5) * g.s, g.y0 + (r + 0.5) * g.s];

/** The squares of the whole, as one path (thin lines). */
export const gridPath = (m: PartMap, g: GridGeom) => rectsPath(m.flatMap((row, r) => row.map((v, c) => (v >= 0 ? cellRect(g, r, c) : null)).filter((x): x is [number, number, number, number] => !!x)));

/** The cells of part k, as one path (its fill). */
export const partPath = (m: PartMap, g: GridGeom, k: number) => rectsPath(cellsOf(m, k).map(([r, c]) => cellRect(g, r, c)));

const at = (m: PartMap, r: number, c: number) => (r < 0 || c < 0 || r >= m.length || c >= m[0].length ? -1 : m[r][c]);

/** Edges between two parts (the cuts) and around the whole (the outline), as paths. */
export function edgePaths(m: PartMap, g: GridGeom): { cuts: string; outline: string } {
  const cuts: string[] = [];
  const outline: string[] = [];
  m.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v < 0) return;
      const x = g.x0 + c * g.s;
      const y = g.y0 + r * g.s;
      const sides: [number, number, string][] = [
        [r - 1, c, `M ${x} ${y} h ${g.s}`],
        [r + 1, c, `M ${x} ${y + g.s} h ${g.s}`],
        [r, c - 1, `M ${x} ${y} v ${g.s}`],
        [r, c + 1, `M ${x + g.s} ${y} v ${g.s}`],
      ];
      sides.forEach(([rr, cc, d], i) => {
        const w = at(m, rr, cc);
        if (w < 0) outline.push(d);
        else if (w !== v && (i === 1 || i === 3)) cuts.push(d); // each inside edge once
      });
    })
  );
  return { cuts: cuts.join(" "), outline: outline.join(" ") };
}

/** A part's middle square (for its count label): the cell nearest the part's center. */
export function partMid(m: PartMap, g: GridGeom, k: number): Pt {
  const cs = cellsOf(m, k);
  const mr = cs.reduce((s, q) => s + q[0], 0) / cs.length;
  const mc = cs.reduce((s, q) => s + q[1], 0) / cs.length;
  const best = cs.reduce((b, q) => (Math.hypot(q[0] - mr, q[1] - mc) < Math.hypot(b[0] - mr, b[1] - mc) ? q : b), cs[0]);
  return cellCenter(g, best[0], best[1]);
}

/** Equal strips: `n` parts across a rows × cols rectangle (each part whole columns or whole rows). */
export function stripsMap(rows: number, cols: number, n: number, across = true): PartMap {
  return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (across ? Math.floor((c * n) / cols) : Math.floor((r * n) / rows))));
}

/**
 * n equal parts of a rows × cols rectangle: strips when n fits the columns or
 * the rows, else the squares taken in a snake (left to right, then back) and
 * cut every total / n squares, so each part is joined up.
 */
export function equalMap(rows: number, cols: number, n: number): PartMap {
  if (cols % n === 0) return stripsMap(rows, cols, n, true);
  if (rows % n === 0) return stripsMap(rows, cols, n, false);
  const size = (rows * cols) / n;
  const m = Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0));
  let i = 0;
  for (let c = 0; c < cols; c++)
    for (let k = 0; k < rows; k++) {
      const r = c % 2 ? rows - 1 - k : k;
      m[r][c] = Math.floor(i / size);
      i++;
    }
  return m;
}

/** Uneven strips: column widths (in squares) for each part. */
export function widthsMap(rows: number, widths: number[]): PartMap {
  const row: number[] = widths.flatMap((w, k) => Array.from({ length: w }, () => k));
  return Array.from({ length: rows }, () => [...row]);
}

/** Two equal parts of a rows × cols rectangle that are not the same shape: a stair cut. */
export function stairMap(rows: number, cols: number): PartMap | null {
  // Walk a stair from the top right, choosing each row's cut so part 0 has half.
  // Part 0 takes the first cutAt[r] squares of row r; cutAt never grows (a stair down).
  const half = (rows * cols) / 2;
  if (!Number.isInteger(half)) return null;
  const all: number[][] = [];
  const walk = (r: number, prev: number, left: number, acc: number[]) => {
    if (r === rows) {
      if (left === 0 && new Set(acc).size >= 2) all.push(acc); // a straight cut is not a stair
      return;
    }
    for (let k = Math.min(prev, cols - 1, left); k >= 1; k--) walk(r + 1, k, left - k, [...acc, k]);
  };
  walk(0, cols - 1, half, []);
  if (!all.length) return null;
  const cutAt = pick(all);
  return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (c < cutAt[r] ? 0 : 1)));
}

/** How many joined pieces part k has (1 when it is all in one piece). */
export function piecesOf(m: PartMap, k: number): number {
  const R = m.length;
  const C = m[0].length;
  const seen = new Set<string>();
  let n = 0;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (m[r][c] !== k || seen.has(`${r},${c}`)) continue;
      n++;
      const st: [number, number][] = [[r, c]];
      seen.add(`${r},${c}`);
      while (st.length) {
        const [a, b] = st.pop()!;
        for (const [x, y] of [
          [a + 1, b],
          [a - 1, b],
          [a, b + 1],
          [a, b - 1],
        ]) {
          if (x < 0 || y < 0 || x >= R || y >= C || m[x][y] !== k || seen.has(`${x},${y}`)) continue;
          seen.add(`${x},${y}`);
          st.push([x, y]);
        }
      }
    }
  return n;
}

/**
 * Two parts that look about the same but are one square off (round 1,
 * C1-06 / C1-07): a stair cut, then one square of one part moved to the
 * other, only where both parts stay in one piece. Sizes then differ by 2.
 */
export function offByOneStair(rows: number, cols: number): PartMap | null {
  for (let tries = 0; tries < 20; tries++) {
    const base = stairMap(rows, cols);
    if (!base) return null;
    const from = Math.random() < 0.5 ? 0 : 1;
    const to = 1 - from;
    const options: [number, number][] = [];
    base.forEach((row, r) =>
      row.forEach((v, c) => {
        if (v !== from) return;
        const next = [
          [r + 1, c],
          [r - 1, c],
          [r, c + 1],
          [r, c - 1],
        ].some(([x, y]) => x >= 0 && y >= 0 && x < rows && y < cols && base[x][y] === to);
        if (!next) return;
        const m = base.map((q) => [...q]);
        m[r][c] = to;
        if (piecesOf(m, 0) === 1 && piecesOf(m, 1) === 1) options.push([r, c]);
      })
    );
    if (!options.length) continue;
    const [r, c] = pick(options);
    const m = base.map((q) => [...q]);
    m[r][c] = to;
    return m;
  }
  return null;
}

/** Shuffle which part is listed first (so "part 0" is not always the left one). */
export const relabel = (m: PartMap): PartMap => {
  const n = Math.max(...m.flat()) + 1;
  const order = shuffle(Array.from({ length: n }, (_, i) => i));
  return m.map((row) => row.map((v) => (v < 0 ? v : order[v])));
};

/** Unit 3 fraction words: "1 half", "1 third", "1 fourth". */
export const PART_NAME: Record<number, string> = { 2: "half", 3: "third", 4: "fourth", 6: "sixth", 8: "eighth" };
export const PARTS_NAME: Record<number, string> = { 2: "halves", 3: "thirds", 4: "fourths", 6: "sixths", 8: "eighths" };
