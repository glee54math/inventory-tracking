import type { ReactNode } from "react";
import { palette } from "../../../shared/lib/palette";
import { useCountAlong } from "../../../shared/anim/shapeCountAlong";

// ============================================================================
// Basic 2D shape tiles — the first consumer of a "draw a basic 2D piece"
// diagram anywhere in shared/diagrams/ (checked before writing this; nothing
// there shows a literal shape-tile or a composite built from them), so this
// stays lab-local per this build's guardrails rather than being promoted.
// A single `outline()` lookup is read by BOTH the render path (ShapeTile)
// AND by DEFINING_ATTRIBUTE's wording below, so "what shape X looks like"
// and "what makes shape X that shape" never drift apart from each other.
// ============================================================================

export type ShapeKind = "triangle" | "square" | "rectangle" | "trapezoid" | "circle" | "halfCircle" | "quarterCircle";

export const SHAPE_NAMES: Record<ShapeKind, string> = {
  triangle: "triangle",
  square: "square",
  rectangle: "rectangle",
  trapezoid: "trapezoid",
  circle: "circle",
  halfCircle: "half-circle",
  quarterCircle: "quarter-circle",
};

// DEFINING_ATTRIBUTE removed (anim review round 2, E2-47): unused in MG4 and its wording
// (square corners, parallel, dash asides) is not grade-1 English.

/**
 * A small, deliberately plain-named palette ("red", "blue", "green", ...)
 * for teaching that COLOR is a non-defining attribute — kept distinct from
 * shared/lib/palette's qa/qb/qc quantity-coding colors, which carry a
 * different meaning (which quantity is which) everywhere else in this app
 * and would be the wrong colors to reach for here.
 */
export const SHAPE_COLORS = ["#d64545", "#3157D5", "#4c8c2b", "#8a4fd8", "#e39a1e"] as const;
/** The lab's red (a real red, so "red" in a sentence matches the picture; anim review C1-14 / E1-32). */
export const RED = SHAPE_COLORS[0];
export const SHAPE_COLOR_NAMES = ["red", "blue", "green", "purple", "orange"] as const;

/** Raw outline for one shape kind, centered on the origin at the given half-size `s`,
 *  before any translate/rotate is applied. */
function outline(kind: ShapeKind, s: number): { points?: string; path?: string } {
  switch (kind) {
    case "triangle":
      return { points: `0,${-s} ${-s * 0.87},${s * 0.55} ${s * 0.87},${s * 0.55}` };
    case "square":
      return { points: `${-s},${-s} ${s},${-s} ${s},${s} ${-s},${s}` };
    case "rectangle":
      return { points: `${-s * 1.4},${-s * 0.7} ${s * 1.4},${-s * 0.7} ${s * 1.4},${s * 0.7} ${-s * 1.4},${s * 0.7}` };
    case "trapezoid":
      return { points: `${-s * 0.55},${-s * 0.6} ${s * 0.55},${-s * 0.6} ${s * 0.95},${s * 0.6} ${-s * 0.95},${s * 0.6}` };
    case "circle":
      return { path: `M ${-s} 0 A ${s} ${s} 0 1 0 ${s} 0 A ${s} ${s} 0 1 0 ${-s} 0 Z` };
    case "halfCircle":
      // Flat edge along the x-axis, curve bulging toward -y (up, before rotation).
      return { path: `M ${-s} 0 A ${s} ${s} 0 0 1 ${s} 0 Z` };
    case "quarterCircle":
      // Square corner at the origin, straight edges along +x and -y.
      return { path: `M 0 0 L ${s} 0 A ${s} ${s} 0 0 1 0 ${-s} Z` };
  }
}

/**
 * How far a shape can reach from its center, as a multiple of its half-size,
 * at ANY turn (anim review C1-05, 2026-12-02: shapes were cut off by their
 * boxes). Square √2, rectangle √(1.4² + 0.7²), trapezoid √(0.95² + 0.6²),
 * triangle √(0.87² + 0.55²).
 */
export const TILE_EXTENT: Record<ShapeKind, number> = {
  triangle: 1.03,
  square: Math.SQRT2,
  rectangle: 1.566,
  trapezoid: 1.124,
  circle: 1,
  halfCircle: 1,
  quarterCircle: 1,
};

/**
 * The biggest half-size that keeps a shape inside a box of half-width `half`
 * at any turn (stroke and a 3 px margin included). `frac` (0–1) picks a
 * smaller size: 1 is the biggest, 0.6 is 60% of it. Every Unit 1 picture
 * sizes its shapes with this, so nothing is ever clipped.
 */
export function fitSize(kind: ShapeKind, half: number, frac = 1): number {
  const max = (half - 4.5) / TILE_EXTENT[kind];
  return Math.max(6, Math.floor(max * Math.min(1, Math.max(0.3, frac))));
}

export interface ShapeTileProps {
  kind: ShapeKind;
  cx?: number;
  cy?: number;
  /** Half-size in px — the ONE "how big" number; varying it is exactly the
   *  non-defining "size" attribute Unit 1 teaches shouldn't change the category. */
  size?: number;
  /** Degrees — the "orientation" non-defining attribute. A rotated square
   *  deliberately looks like a diamond; it is still a square. */
  rotation?: number;
  /** Fill color — the "color" non-defining attribute. Defaults to palette.a
   *  so a caller that doesn't care about color still gets a sensible fill. */
  color?: string;
  opacity?: number;
  label?: string;
  /**
   * Help (round 1 review C1-03): count the straight sides along, one per
   * second: each side lights orange and gets its number. A circle's round
   * edge is traced orange instead (no number).
   */
  countSides?: boolean;
  /** Help, Show me only: a big "0" in a circle (it has no straight sides). */
  zeroMark?: boolean;
}

/** One basic shape, drawn as a <g> so it can be composed with siblings inside
 *  a shared <svg> (see ShapeCanvas and the composite helpers in ComposingShapes.tsx). */
export function ShapeTile({ kind, cx = 0, cy = 0, size = 40, rotation = 0, color, opacity = 1, label, countSides = false, zeroMark = false }: ShapeTileProps) {
  const fill = color ?? palette.a;
  const o = outline(kind, size);
  // Corners in the drawing's own coordinates (turned and moved), so the side numbers stay upright.
  const rad = (rotation * Math.PI) / 180;
  const corners: [number, number][] = (o.points ?? "")
    .split(" ")
    .filter(Boolean)
    .map((q) => {
      const [x, y] = q.split(",").map(Number);
      return [cx + x * Math.cos(rad) - y * Math.sin(rad), cy + x * Math.sin(rad) + y * Math.cos(rad)];
    });
  const n = corners.length;
  const lit = useCountAlong(countSides && n > 0, n);
  const traced = useCountAlong(countSides && n === 0, 1);
  return (
    <>
      <g transform={`translate(${cx}, ${cy}) rotate(${rotation})`} opacity={opacity}>
        {o.points ? (
          <polygon points={o.points} style={{ fill, stroke: palette.ink, strokeWidth: 2.5 }} aria-label={label} />
        ) : (
          <path d={o.path} style={{ fill, stroke: palette.ink, strokeWidth: 2.5 }} aria-label={label} />
        )}
        {countSides && n === 0 && traced > 0 && <path d={o.path} style={{ fill: "none", stroke: palette.b, strokeWidth: 5, strokeDasharray: "7 5" }} />}
      </g>
      {countSides &&
        corners.map((a, k) => {
          if (k >= lit) return null;
          const b = corners[(k + 1) % n];
          const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          // The number sits just inside the side, so a tight box never cuts it off.
          const dx = cx - mx;
          const dy = cy - my;
          const len = Math.hypot(dx, dy) || 1;
          // A small shape has no room inside: its numbers sit just outside the side instead, so they do not pile up.
          const pull = len < 20 ? -12 : Math.min(13, len * 0.6);
          return (
            <g key={k}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: palette.b, strokeWidth: 6, strokeLinecap: "round" }} />
              <text x={mx + (dx / len) * pull} y={my + (dy / len) * pull + 5} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: palette.b }}>
                {k + 1}
              </text>
            </g>
          );
        })}
      {zeroMark && n === 0 && (
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize={30} fontWeight={800} style={{ fill: palette.b }}>
          0
        </text>
      )}
    </>
  );
}

/** Standalone sized SVG canvas wrapping one or more ShapeTiles/paths — every
 *  Unit 1/2 diagram in this lab uses this instead of hand-rolling its own
 *  <svg>, the same role ShapeCanvas's bounding box plays for FactorRectangle. */
export function ShapeCanvas({ width = 120, height = 120, children, label }: { width?: number; height?: number; children: ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} style={{ maxWidth: "100%" }} role="img" aria-label={label}>
      {children}
    </svg>
  );
}
