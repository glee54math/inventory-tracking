import { palette } from "../../../shared/lib/palette";
import { useCountAlong } from "../../../shared/anim/shapeCountAlong";
import type { ShapeKind } from "./ShapeTile";

// ============================================================================
// Unit 2's made shapes: basic pieces drawn together as one bigger shape.
// Each is its own small, explicit SVG (the "specific over generic" convention
// of ShapePartition).
//
// Round 1 (anim review, 2026-12-02, decided while Mr. Lee was away): only
// shapes the lab teaches by name (squares, rectangles, triangles). The
// half-circle and quarter-circle shapes and the door are gone (E1-01, E1-03).
// The house's body is a real square (C1-19). Shapes come in three families:
//   - same pieces, 2 of them ("same-repeated"),
//   - same pieces, 3 or 4 of them ("same-many": a typed "how many?"),
//   - two different pieces ("different-combo").
// Round 2 (anim review C2-39, decided while Mr. Lee was away, pending his
// OK): 1.G.2's curved pieces come back, taught first in the "Half circles"
// Watch tab: a circle from 2 half circles (same-repeated) and a circle from 4
// equal round-cornered parts (same-many; shown by picture and number, never
// named "quarter circle"). They stay out of TWO_PIECE (the sandbox and "Can
// they make it?") and out of every "outside sides" question. A rectangle from
// 2 rectangles end to end makes the sandbox's 2-rectangle build count (C2-42b).
// Each also knows its OUTSIDE outline, so help can light and number the
// outside sides ("How many outside sides?", C1-16). Labels name no answer
// (C1-04).
// ============================================================================

export type CompositeKind =
  | "rect-from-squares"
  | "square-from-triangles"
  | "rect-from-triangles"
  | "square-from-rectangles"
  | "rect-from-3-squares"
  | "square-from-4-squares"
  | "rect-from-4-triangles"
  | "house-square-triangle"
  | "tallhouse-rectangle-triangle"
  | "rect-from-square-rectangle"
  | "rect-from-rectangles"
  | "circle-from-2-halves"
  | "circle-from-4-quarters";

export type PieceKind = "square" | "triangle" | "rectangle" | "halfCircle" | "quarterCircle";

/** Made shapes with curved parts: never in TWO_PIECE, never asked for outside sides. */
export const CURVED: CompositeKind[] = ["circle-from-2-halves", "circle-from-4-quarters"];

export const COMPOSITE_FAMILY: Record<CompositeKind, "same-repeated" | "same-many" | "different-combo"> = {
  "rect-from-squares": "same-repeated",
  "square-from-triangles": "same-repeated",
  "rect-from-triangles": "same-repeated",
  "square-from-rectangles": "same-repeated",
  "rect-from-3-squares": "same-many",
  "square-from-4-squares": "same-many",
  "rect-from-4-triangles": "same-many",
  "house-square-triangle": "different-combo",
  "tallhouse-rectangle-triangle": "different-combo",
  "rect-from-square-rectangle": "different-combo",
  "rect-from-rectangles": "same-repeated",
  "circle-from-2-halves": "same-repeated",
  "circle-from-4-quarters": "same-many",
};

/** The made shape's own name ("Which two shapes make this ___?"). */
export const COMPOSITE_TARGET_NAME: Record<CompositeKind, string> = {
  "rect-from-squares": "rectangle",
  "square-from-triangles": "square",
  "rect-from-triangles": "rectangle",
  "square-from-rectangles": "square",
  "rect-from-3-squares": "rectangle",
  "square-from-4-squares": "square",
  "rect-from-4-triangles": "rectangle",
  "house-square-triangle": "house",
  "tallhouse-rectangle-triangle": "tall house",
  "rect-from-square-rectangle": "rectangle",
  "rect-from-rectangles": "rectangle",
  "circle-from-2-halves": "circle",
  "circle-from-4-quarters": "circle",
};

/** The pieces, as said and as a choice label ("2 squares", "A square and a triangle"). */
export const COMPOSITE_PIECES_LABEL: Record<CompositeKind, string> = {
  "rect-from-squares": "2 squares",
  "square-from-triangles": "2 triangles",
  "rect-from-triangles": "2 triangles",
  "square-from-rectangles": "2 rectangles",
  "rect-from-3-squares": "3 squares",
  "square-from-4-squares": "4 squares",
  "rect-from-4-triangles": "4 triangles",
  "house-square-triangle": "A square and a triangle",
  "tallhouse-rectangle-triangle": "A rectangle and a triangle",
  "rect-from-square-rectangle": "A square and a rectangle",
  "rect-from-rectangles": "2 rectangles",
  "circle-from-2-halves": "2 half circles",
  "circle-from-4-quarters": "4 parts",
};

/** Same-piece shapes: which piece, and how many. */
export const COMPOSITE_PIECE: Partial<Record<CompositeKind, { kind: PieceKind; n: number }>> = {
  "rect-from-squares": { kind: "square", n: 2 },
  "square-from-triangles": { kind: "triangle", n: 2 },
  "rect-from-triangles": { kind: "triangle", n: 2 },
  "square-from-rectangles": { kind: "rectangle", n: 2 },
  "rect-from-3-squares": { kind: "square", n: 3 },
  "square-from-4-squares": { kind: "square", n: 4 },
  "rect-from-4-triangles": { kind: "triangle", n: 4 },
  "rect-from-rectangles": { kind: "rectangle", n: 2 },
  "circle-from-2-halves": { kind: "halfCircle", n: 2 },
  "circle-from-4-quarters": { kind: "quarterCircle", n: 4 },
};

/** The two pieces of each made shape (for "Can these 2 shapes make it?"). */
export const COMPOSITE_PAIR: Partial<Record<CompositeKind, [PieceKind, PieceKind]>> = {
  "rect-from-squares": ["square", "square"],
  "square-from-triangles": ["triangle", "triangle"],
  "rect-from-triangles": ["triangle", "triangle"],
  "square-from-rectangles": ["rectangle", "rectangle"],
  "house-square-triangle": ["square", "triangle"],
  "tallhouse-rectangle-triangle": ["rectangle", "triangle"],
  "rect-from-square-rectangle": ["square", "rectangle"],
  "rect-from-rectangles": ["rectangle", "rectangle"],
};

export const ALL_COMPOSITES: CompositeKind[] = Object.keys(COMPOSITE_FAMILY) as CompositeKind[];
export const TWO_PIECE: CompositeKind[] = ALL_COMPOSITES.filter((k) => COMPOSITE_FAMILY[k] !== "same-many" && !CURVED.includes(k));
/** "parts" for the round-cornered piece: shown by picture and number, never named (C2-39). */
export const PIECE_PLURAL: Record<PieceKind, string> = { square: "squares", triangle: "triangles", rectangle: "rectangles", halfCircle: "half circles", quarterCircle: "parts" };

type P = [number, number];
interface Built {
  pieces: { pts: P[]; fill: string }[];
  /** The made shape's outside, corner to corner (each pair is one outside side). */
  outline: P[];
}

/** Points along a circle arc (degrees; SVG y is down), plus the center when `center`. */
function arc(cx: number, cy: number, r: number, from: number, to: number, center: boolean): P[] {
  const n = 18;
  const pts: P[] = Array.from({ length: n + 1 }, (_, k) => {
    const t = ((from + ((to - from) * k) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
  });
  return center ? [[cx, cy], ...pts] : pts;
}

function build(kind: CompositeKind, w: number, h: number): Built {
  const A = palette.aSoft;
  const B = palette.bSoft;
  const fills = (k: number) => (k % 2 ? B : A);
  const rect = (x: number, y: number, rw: number, rh: number): P[] => [
    [x, y],
    [x + rw, y],
    [x + rw, y + rh],
    [x, y + rh],
  ];
  switch (kind) {
    case "rect-from-squares":
    case "rect-from-3-squares":
    case "square-from-4-squares": {
      const cols = kind === "square-from-4-squares" ? 2 : kind === "rect-from-3-squares" ? 3 : 2;
      const rows = kind === "square-from-4-squares" ? 2 : 1;
      const s = Math.min((w - 16) / cols, (h - 16) / rows);
      const x0 = (w - s * cols) / 2;
      const y0 = (h - s * rows) / 2;
      const pieces = Array.from({ length: cols * rows }, (_, i) => ({ pts: rect(x0 + (i % cols) * s, y0 + Math.floor(i / cols) * s, s, s), fill: fills(i) }));
      return { pieces, outline: rect(x0, y0, s * cols, s * rows) };
    }
    case "square-from-triangles": {
      const s = Math.min(w, h) - 16;
      const x = (w - s) / 2;
      const y = (h - s) / 2;
      return {
        pieces: [
          { pts: [[x, y], [x + s, y], [x + s, y + s]], fill: A },
          { pts: [[x, y], [x + s, y + s], [x, y + s]], fill: B },
        ],
        outline: rect(x, y, s, s),
      };
    }
    case "rect-from-triangles": {
      const rw = Math.min(w - 16, (h - 16) * 2);
      const rh = rw / 2;
      const x = (w - rw) / 2;
      const y = (h - rh) / 2;
      return {
        pieces: [
          { pts: [[x, y], [x + rw, y], [x + rw, y + rh]], fill: A },
          { pts: [[x, y], [x + rw, y + rh], [x, y + rh]], fill: B },
        ],
        outline: rect(x, y, rw, rh),
      };
    }
    case "rect-from-4-triangles": {
      // 2 squares side by side, each cut corner to corner (the CFU's picture).
      const s = Math.min((w - 16) / 2, h - 16);
      const x = (w - 2 * s) / 2;
      const y = (h - s) / 2;
      const tris: P[][] = [
        [[x, y], [x + s, y], [x + s, y + s]],
        [[x, y], [x + s, y + s], [x, y + s]],
        [[x + s, y], [x + 2 * s, y], [x + 2 * s, y + s]],
        [[x + s, y], [x + 2 * s, y + s], [x + s, y + s]],
      ];
      return { pieces: tris.map((t, k) => ({ pts: t, fill: fills(k) })), outline: rect(x, y, 2 * s, s) };
    }
    case "square-from-rectangles": {
      const s = Math.min(w, h) - 16;
      const x = (w - s) / 2;
      const y = (h - s) / 2;
      return { pieces: [{ pts: rect(x, y, s, s / 2), fill: A }, { pts: rect(x, y + s / 2, s, s / 2), fill: B }], outline: rect(x, y, s, s) };
    }
    case "house-square-triangle":
    case "tallhouse-rectangle-triangle": {
      // A real square body for the house (C1-19); a taller rectangle for the tall house.
      const tall = kind === "tallhouse-rectangle-triangle";
      const roof = tall ? h * 0.24 : h * 0.3;
      const bodyH = h - 16 - roof;
      const bodyW = tall ? bodyH * 0.6 : bodyH;
      const x = (w - bodyW) / 2;
      const y = 8 + roof;
      const peak: P = [x + bodyW / 2, 8];
      return {
        pieces: [
          { pts: rect(x, y, bodyW, bodyH), fill: A },
          { pts: [[x, y], [x + bodyW, y], peak], fill: B },
        ],
        outline: [[x, y], peak, [x + bodyW, y], [x + bodyW, y + bodyH], [x, y + bodyH]],
      };
    }
    case "rect-from-rectangles": {
      // 2 rectangles (each twice as long as tall) end to end.
      const rw = Math.min(w - 16, (h - 16) * 4);
      const rh = rw / 4;
      const x = (w - rw) / 2;
      const y = (h - rh) / 2;
      return { pieces: [{ pts: rect(x, y, rw / 2, rh), fill: A }, { pts: rect(x + rw / 2, y, rw / 2, rh), fill: B }], outline: rect(x, y, rw, rh) };
    }
    case "circle-from-2-halves": {
      const r = Math.min(w, h) / 2 - 8;
      const cx = w / 2;
      const cy = h / 2;
      return { pieces: [{ pts: arc(cx, cy, r, 90, 270, false), fill: A }, { pts: arc(cx, cy, r, -90, 90, false), fill: B }], outline: arc(cx, cy, r, 0, 360, false) };
    }
    case "circle-from-4-quarters": {
      const r = Math.min(w, h) / 2 - 8;
      const cx = w / 2;
      const cy = h / 2;
      return {
        pieces: [-90, 0, 90, 180].map((a, k) => ({ pts: arc(cx, cy, r, a, a + 90, true), fill: fills(k) })),
        outline: arc(cx, cy, r, 0, 360, false),
      };
    }
    case "rect-from-square-rectangle": {
      // A square, then a rectangle as tall as the square and twice as long.
      const s = Math.min((w - 16) / 3, h - 16);
      const x = (w - 3 * s) / 2;
      const y = (h - s) / 2;
      return { pieces: [{ pts: rect(x, y, s, s), fill: A }, { pts: rect(x + s, y, 2 * s, s), fill: B }], outline: rect(x, y, 3 * s, s) };
    }
  }
}

/** How many outside sides the made shape has. */
export const outsideSides = (kind: CompositeKind) => build(kind, 150, 120).outline.length;

/** Convex hull (monotone chain), for ringing a group of pieces as one. */
function hull(points: P[]): P[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cross = (o: P, a: P, b: P) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: P[] = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper: P[] = [];
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

const ptsAttr = (p: P[]) => p.map((q) => q.join(",")).join(" ");
const centerOf = (p: P[]): P => [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];

export function CompositeShape({
  kind,
  width = 150,
  height = 120,
  label = "a shape made of parts",
  numbered = false,
  thick = false,
  outside = false,
  noInside = false,
  countAlong = false,
  dashInside = false,
  ringPieces,
  numberOnly,
  ghost,
}: {
  kind: CompositeKind;
  width?: number;
  height?: number;
  label?: string;
  /** Help (Show me): number each piece. */
  numbered?: boolean;
  /** Help (a miss): thick piece outlines, no numbers (C1-02). */
  thick?: boolean;
  /** Help (Show me): light the outside sides orange and number them. */
  outside?: boolean;
  /** Draw only the outline (no inside lines): "Can these 2 shapes make it?". */
  noInside?: boolean;
  /** Help (round 1 review C1-17): the numbers (`numbered`, `outside`, `numberOnly`) appear one per second, as they are said. */
  countAlong?: boolean;
  /** Help (round 1 review C1-18), with `noInside`: the inside lines dashed and the parts lightly numbered. */
  dashInside?: boolean;
  /** Help (round 1 review C1-09): ring these pieces as one group (e.g. the top half of the circle). */
  ringPieces?: number[];
  /** Help (C1-09): number only these pieces, 1, 2, … in this order. */
  numberOnly?: number[];
  /** Help (round 1 review C1-07): another made shape's outline, dashed violet, laid over this one. */
  ghost?: CompositeKind;
}) {
  const { pieces, outline } = build(kind, width, height);
  const [ox, oy] = centerOf(outline);
  const numberList = numberOnly ?? (numbered ? pieces.map((_, i) => i) : []);
  const countN = outside ? outline.length : numberList.length;
  const counted = useCountAlong(countAlong && countN > 0, countN);
  const upTo = countAlong ? counted : countN;
  // The group ring: one outline around the ringed pieces together (their convex hull: the top half of the circle).
  const ringPts = ringPieces ? hull(ringPieces.flatMap((i) => pieces[i]?.pts ?? [])) : undefined;
  return (
    // A 14px margin so outside-side numbers (drawn 13px beyond each side) are never cut off (round 1 fix: the house's bottom "4").
    <svg viewBox={`-14 -14 ${width + 28} ${height + 28}`} width={width + 28} style={{ maxWidth: "100%" }} role="img" aria-label={label}>
      {noInside ? (
        <>
          <polygon points={ptsAttr(outline)} style={{ fill: palette.aSoft, stroke: palette.ink, strokeWidth: 2.5 }} />
          {dashInside &&
            pieces.map((p, i) => <polygon key={`d${i}`} points={ptsAttr(p.pts)} style={{ fill: "none", stroke: palette.ink, strokeWidth: 2, strokeDasharray: "6 5", opacity: 0.8 }} />)}
          {dashInside &&
            pieces.map((p, i) => {
              const [x, y] = centerOf(p.pts);
              return (
                <text key={`dn${i}`} x={x} y={y + 6} textAnchor="middle" fontSize={16} fontWeight={700} style={{ fill: palette.ink, opacity: 0.55 }}>
                  {i + 1}
                </text>
              );
            })}
        </>
      ) : (
        pieces.map((p, i) => <polygon key={i} points={ptsAttr(p.pts)} style={{ fill: p.fill, stroke: palette.ink, strokeWidth: numbered || thick ? 4 : 2.5 }} />)
      )}
      {ringPts && ringPts.length > 0 && <polygon points={ptsAttr(ringPts)} style={{ fill: "none", stroke: palette.c, strokeWidth: 5, strokeLinejoin: "round" }} />}
      {!noInside &&
        !outside &&
        numberList.map((pi, k) => {
          if (k >= upTo || !pieces[pi]) return null;
          const [x, y] = centerOf(pieces[pi].pts);
          return (
            <text key={`n${pi}`} x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={800} style={{ fill: palette.ink }}>
              {k + 1}
            </text>
          );
        })}
      {outside &&
        outline.map((a, k) => {
          if (k >= upTo) return null;
          const b = outline[(k + 1) % outline.length];
          const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const dx = mx - ox;
          const dy = my - oy;
          const len = Math.hypot(dx, dy) || 1;
          return (
            <g key={`o${k}`}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: palette.b, strokeWidth: 6, strokeLinecap: "round" }} />
              <text x={mx + (dx / len) * 13} y={my + (dy / len) * 13 + 5} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: palette.b }}>
                {k + 1}
              </text>
            </g>
          );
        })}
      {ghost && <polygon points={ptsAttr(build(ghost, width, height).outline)} style={{ fill: "none", stroke: palette.c, strokeWidth: 4, strokeDasharray: "8 5" }} />}
    </svg>
  );
}

/** One loose piece (for "Can these 2 shapes make it?"). */
export function LoosePiece({ kind, size = 60 }: { kind: PieceKind | "circle" | "wideTriangle"; size?: number }) {
  const m = 6;
  const s = size - 2 * m;
  const shape =
    kind === "square" ? (
      <rect x={m} y={m} width={s} height={s} />
    ) : kind === "rectangle" ? (
      <rect x={m} y={m + s / 4} width={s} height={s / 2} />
    ) : kind === "triangle" ? (
      <polygon points={`${m},${m} ${m + s},${m + s} ${m},${m + s}`} />
    ) : kind === "wideTriangle" ? (
      // Legs 2:1: two of these make the 2:1 rectangle (anim review round 2, C2-42a).
      <polygon points={`${m},${m + s / 4} ${m + s},${m + (3 * s) / 4} ${m},${m + (3 * s) / 4}`} />
    ) : kind === "halfCircle" ? (
      <path d={`M ${m} ${size / 2 + s / 4} A ${s / 2} ${s / 2} 0 0 1 ${m + s} ${size / 2 + s / 4} Z`} />
    ) : kind === "quarterCircle" ? (
      <path d={`M ${m} ${m + s} L ${m} ${m} A ${s} ${s} 0 0 1 ${m + s} ${m + s} Z`} />
    ) : (
      <circle cx={size / 2} cy={size / 2} r={s / 2} />
    );
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} role="img" aria-label="a shape" style={{ fill: palette.bSoft, stroke: palette.ink, strokeWidth: 2.5 }}>
      {shape}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// The build table (moved here in round 3 so the Unit 2 Test can use it without
// importing the Practice unit; round 2 review C2-01, round 3 C3-01). EVERY pair
// that really fills the outline counts, a square counting as a rectangle.
// ---------------------------------------------------------------------------

/** Two tray shapes, in either order. */
export type BuildPair = [ShapeKind, ShapeKind];
type Pair = BuildPair;
const samePair = (a: [string, string], b: [string, string]): boolean => (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]);
const TT: Pair = ["triangle", "triangle"];
const RR: Pair = ["rectangle", "rectangle"];
const SS: Pair = ["square", "square"];
const SR: Pair = ["square", "rectangle"];
const BUILD_FITS: Partial<Record<CompositeKind, Pair[]>> = {
  "rect-from-squares": [SS, TT, RR, SR],
  "rect-from-triangles": [SS, TT, RR, SR],
  "rect-from-square-rectangle": [SR, TT, RR],
  "rect-from-rectangles": [RR, TT, SR],
  "square-from-triangles": [TT, RR],
  "square-from-rectangles": [TT, RR],
  "house-square-triangle": [["square", "triangle"], ["rectangle", "triangle"]],
  "tallhouse-rectangle-triangle": [["rectangle", "triangle"]],
};
/** Made shapes with the same outline, so the picture can show the student's own parts. */
const SAME_OUTLINE: CompositeKind[][] = [
  ["rect-from-squares", "rect-from-triangles"],
  ["square-from-triangles", "square-from-rectangles"],
];
/**
 * The picture to draw after a build: the target's outline with the student's
 * parts when that drawing exists, else the target itself. Undefined when the
 * 2 shapes do not fit.
 */
export const buildMatch = (target: CompositeKind, a: ShapeKind, b: ShapeKind): CompositeKind | undefined => {
  const fits = BUILD_FITS[target] ?? (COMPOSITE_PAIR[target] ? [COMPOSITE_PAIR[target] as Pair] : []);
  if (!fits.some((p) => samePair([a, b], p))) return undefined;
  const group = SAME_OUTLINE.find((g) => g.includes(target)) ?? [target];
  return group.find((k) => COMPOSITE_PAIR[k] && samePair([a, b], COMPOSITE_PAIR[k]!)) ?? target;
};
