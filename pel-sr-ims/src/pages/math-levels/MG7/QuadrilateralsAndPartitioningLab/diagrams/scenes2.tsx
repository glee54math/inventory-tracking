import { GeoScene, type Pt } from "../../../shared/anim/GeoNodes";
import { GRID } from "../../../shared/anim/DotGridDraw";
import { B, C, INK, SHAPE, VIOLET, Say, center, fitPts, makeLook, nums, rectQuad, sameAsFirst, sideLens, squareCorners, type Built } from "./qp";
import { putMarks, quadFrames, type QuadStep } from "./scenes1";
import type { ReactNode } from "react";

/*
 * Unit 2 (3.G.1, drawing a quadrilateral that is none of the 3 kinds)
 * step-by-step pictures, from the mockup. Shapes sit on the same dot grid the
 * student draws on (shared/anim/DotGridDraw.tsx GRID: 7 × 5 dots, 40 apart),
 * so a picture's corners are dots. Sides orange, corners violet.
 */

export const G2 = { ...GRID };
export const W2 = G2.x0 * 2 + (G2.cols - 1) * G2.gap;
export const H2 = G2.y0 * 2 + (G2.rows - 1) * G2.gap;
/** A dot by column and row. */
export const dot = (c: number, r: number): Pt => [G2.x0 + c * G2.gap, G2.y0 + r * G2.gap];
export const dots = (cr: [number, number][]) => cr.map(([c, r]) => dot(c, r));
/** Dot ids (as DotGridDraw numbers them) to points. */
export const idPts = (ids: number[]): Pt[] => ids.map((i) => dot(i % G2.cols, Math.floor(i / G2.cols)));

const gridSpec = { x0: G2.x0, y0: G2.y0, cols: G2.cols, rows: G2.rows, gap: G2.gap };

/**
 * A shape on the dot grid, as a Check / Practice picture (see quadFrames).
 * Round 2 (C2-10): a margin of PAD all round, so the checker's ✓ / ✗ and the
 * strip at a corner on the grid's edge stay on the stage (the hint now lays
 * the checker on every corner).
 */
const PAD = 18;
export const gridQuadFrames = (pts: Pt[], o: { marks?: boolean; order: QuadStep[]; name?: ReactNode }) =>
  quadFrames(
    pts.map(([x, y]) => [x + PAD, y + PAD] as Pt),
    { ...o, W: W2 + 2 * PAD, H: H2 + 34 + 2 * PAD, grid: { ...gridSpec, x0: gridSpec.x0 + PAD, y0: gridSpec.y0 + PAD } }
  );

/** "Change a square": a 3-by-3 square; one dot moves; only 1 square corner; sides not the same. */
export function changeSquareFrames(): Built<"kinds" | "ask" | "spaces" | "both" | "move" | "corners" | "notRect" | "sides" | "none"> {
  const sc = new GeoScene(W2, H2 + 34);
  sc.grid("grid", gridSpec);
  // Round 1 (round-0 open item): one row down, so the side strip's mark on
  // the top side stays inside the picture on the last step.
  const sq = dots([
    [1, 1],
    [4, 1],
    [4, 4],
    [1, 4],
  ]);
  const moved = dots([
    [1, 1],
    [4, 1],
    [5, 3],
    [1, 4],
  ]);
  // Round 1 (E1-14): first, the 3 kinds this unit means, with their marks.
  const kinds: [string, Pt[], string][] = [
    ["kq", fitPts(makeLook("square", 0), 48, 90, 56), "square"],
    ["kr", fitPts(rectQuad(1, 0.5), 144, 90, 80), "rectangle"],
    ["kh", fitPts(rhombusRaw, 240, 90, 76), "rhombus"],
  ];
  for (const [id, pts, name] of kinds) {
    sc.shape(id, { pts, fill: SHAPE });
    putMarks(sc, id, pts, true);
    sc.label(`${id}n`, center(pts)[0], 146, <Say size={15}>{name}</Say>);
  }
  const kindsAt = sc.snap(
    <>
      The 3 kinds: a square, a <C>rectangle</C>, a <B>rhombus</B>.
    </>
  );
  for (const [id, pts] of kinds) {
    sc.g(id, { op: 0 }).set(`${id}n`, { hide: true });
    sc.g(`${id}cm`, { lit: 0 }).g(`${id}tk`, { lit: 0 });
    void pts;
  }
  sc.shape("s", { pts: sq, fill: SHAPE });
  sc.ticks("tk", { pts: sq, lit: 0 });
  sc.corners("cm", { pts: sq, lit: 0 });
  const mids = sq.map((a, i) => {
    const b = sq[(i + 1) % 4];
    const c = center(sq);
    const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return [m[0] + Math.sign(m[0] - c[0]) * 16, m[1] + Math.sign(m[1] - c[1]) * 16 + 6] as Pt;
  });
  mids.forEach((m, i) => sc.label(`n${i}`, m[0], m[1] - 12, <Say size={16}>3</Say>, { hide: true }));
  const ask = sc.snap("Here is a square on dots.");
  mids.forEach((_, i) => sc.set(`n${i}`, { hide: false, delay: 400 + i * 700 }));
  sc.g("tk", { lit: 4, from: 0, lead: 400, step: 700 });
  const spaces = sc.snap(
    <>
      Count the spaces on each <B>side</B>: 3, 3, 3, 3.
    </>,
    { work: <>4 <B>sides</B> the same length</> }
  );
  sc.g("cm", { lit: 4 });
  const both = sc.snap(
    <>
      It has 4 <C>square corners</C> too. It is a rectangle and a rhombus.
    </>
  );
  mids.forEach((_, i) => sc.set(`n${i}`, { hide: true }));
  sc.g("tk", { lit: 0 }).g("cm", { lit: 0 }).g("s", { op: 0 });
  sc.line("arrow", { a: sq[2], b: moved[2], color: VIOLET, sw: 4, drawn: true });
  sc.shape("m", { pts: moved, fill: SHAPE });
  const move = sc.snap(
    <>
      Move one <C>corner</C> dot.
    </>
  );
  sc.drop("arrow");
  const fits = squareCorners(moved);
  sc.checker("chk", { pts: moved, lit: 4, from: 0, lead: 300, fits });
  const corners = sc.snap(
    <>
      Check each corner with the <C>corner checker</C>.
    </>,
    { work: <>1 <C>square corner</C></> }
  );
  sc.g("chk", { cards: false });
  sc.corners("mcm", { pts: moved, at: [0], lit: 1 });
  const notRect = sc.snap(
    <>
      Only 1 corner is square. It is not a <C>rectangle</C>.
    </>
  );
  sc.strip("str", { pts: moved, lit: 2, from: 0, lead: 300, fits: sameAsFirst(moved), len: sideLens(moved)[0] });
  const sides = sc.snap(
    <>
      Lay the <C>side strip</C> on the next side. It does not fit. It is not a <B>rhombus</B>.
    </>
  );
  const none = sc.snap(
    <>
      It has 4 <B>sides</B>. It is a quadrilateral, but none of the 3 kinds.
    </>
  );
  return { frames: sc.frames, at: { kinds: kindsAt, ask, spaces, both, move, corners, notRect, sides, none } };
}

/** "Still 4 sides": Maya's 5-sided shape is not a quadrilateral; take one dot away and it is. */
export function fiveSidesFrames(): Built<"ask" | "count" | "not" | "take" | "four"> {
  const sc = new GeoScene(W2, H2 + 34);
  sc.grid("grid", gridSpec);
  const five = dots([
    [1, 0],
    [4, 0],
    [5, 2],
    [3, 3],
    [1, 2],
  ]);
  const four = dots([
    [1, 0],
    [4, 0],
    [5, 2],
    [3, 3],
  ]);
  sc.shape("s", { pts: five, fill: SHAPE });
  sc.sides("sides", { pts: five, lit: 0 });
  const ask = sc.snap("Maya wants a shape that is none of the 3 kinds. She draws this.");
  sc.g("sides", { lit: 5, from: 0, lead: 900 });
  const count = sc.snap(
    <>
      Count the <B>sides</B>: {nums(5)}.
    </>,
    { work: <>5 <B>sides</B></> }
  );
  const not = sc.snap(
    <>
      5 <B>sides</B>. It is not a quadrilateral.
    </>
  );
  sc.g("s", { op: 0 }).g("sides", { lit: 0 });
  sc.shape("f", { pts: four, fill: SHAPE });
  sc.sides("fs", { pts: four, lit: 0 });
  sc.shape("gone", { d: `M ${five[4][0] - 9} ${five[4][1]} a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0 Z`, fill: "none", stroke: "#dc2626", sw: 3 });
  const take = sc.snap(
    <>
      Take one <C>corner</C> dot away.
    </>
  );
  sc.drop("gone");
  sc.g("fs", { lit: 4, from: 0, lead: 900 });
  const four4 = sc.snap(
    <>
      Count again: {nums(4)}. 4 <B>sides</B>. Now it is a quadrilateral, and none of the 3 kinds.
    </>,
    { work: <>4 <B>sides</B></> }
  );
  return { frames: sc.frames, at: { ask, count, not, take, four: four4 } };
}

/** Tab "Turned is still a rectangle": Leo turns a rectangle; the corner checker still fits 4 corners. */
export function turnedFrames(): Built<"ask" | "turn" | "fit" | "still"> {
  const sc = new GeoScene(W2, H2 + 34);
  sc.grid("grid", gridSpec);
  const up = dots([
    [1, 1],
    [5, 1],
    [5, 3],
    [1, 3],
  ]);
  const turned = dots([
    [2, 0],
    [4, 2],
    [3, 3],
    [1, 1],
  ]);
  sc.shape("u", { pts: up, fill: SHAPE });
  sc.corners("ucm", { pts: up, lit: 4 });
  const ask = sc.snap(
    <>
      Leo draws a <C>rectangle</C>. It has 4 <C>square corners</C>.
    </>
  );
  sc.g("u", { op: 0 }).g("ucm", { lit: 0 });
  sc.shape("t", { pts: turned, fill: SHAPE });
  sc.checker("chk", { pts: turned, lit: 0, fits: [true, true, true, true] });
  const turn = sc.snap("Leo turns it. Now it looks different.");
  sc.g("chk", { lit: 4, from: 0, lead: 900 });
  const fit = sc.snap(
    <>
      Lay the <C>corner checker</C> on each corner: {nums(4)}. It fits.
    </>,
    { work: <>4 <C>square corners</C></> }
  );
  sc.g("chk", { cards: false });
  sc.corners("tcm", { pts: turned, lit: 4 });
  const still = sc.snap(
    <>
      Turning does not change the corners. It is still a <C>rectangle</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, turn, fit, still } };
}

const rhombusRaw: Pt[] = [
  [0, 0],
  [1, 0],
  [1.5, 0.866],
  [0.5, 0.866],
];

/** Plain shape on the grid (Tests: no marks, nothing moves). */
export function plainGridFrames(pts: Pt[]): Built<"ask"> {
  const sc = new GeoScene(W2, H2);
  sc.grid("grid", gridSpec);
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  const ask = sc.snap("");
  return { frames: sc.frames, at: { ask } };
}

// ---------------------------------------------------------------------------
// Shapes on the dot grid (column, row), for Check, Practice and Tests. Each
// list is checked by kindOf in the unit (a shape that is not what its list
// says is never drawn).
// ---------------------------------------------------------------------------

type CR = [number, number][];
const shift = (s: CR, dc: number, dr: number): CR => s.map(([c, r]) => [c + dc, r + dr]);

/** Turned rectangles and turned squares (still one of the kinds). */
export const TURNED: CR[] = [
  [
    [4, 0],
    [5, 2],
    [1, 4],
    [0, 2],
  ],
  [
    [3, 0],
    [4, 1],
    [2, 3],
    [1, 2],
  ],
  [
    [2, 0],
    [4, 2],
    [3, 3],
    [1, 1],
  ],
  [
    [2, 0],
    [4, 1],
    [3, 3],
    [1, 2],
  ],
  [
    [3, 0],
    [5, 2],
    [3, 4],
    [1, 2],
  ],
];
/** Rhombuses that are not squares. */
export const RHOMBI: CR[] = [
  [
    [1, 0],
    [3, 1],
    [4, 3],
    [2, 2],
  ],
  [
    [0, 2],
    [2, 1],
    [4, 2],
    [2, 3],
  ],
  [
    [2, 0],
    [4, 1],
    [5, 3],
    [3, 2],
  ],
];
/** Upright rectangles (not squares). */
export const UPRIGHT: CR[] = [
  [
    [1, 1],
    [5, 1],
    [5, 3],
    [1, 3],
  ],
  [
    [0, 0],
    [3, 0],
    [3, 4],
    [0, 4],
  ],
  [
    [2, 1],
    [6, 1],
    [6, 2],
    [2, 2],
  ],
  [
    [1, 0],
    [6, 0],
    [6, 3],
    [1, 3],
  ],
];
/** Look like a rectangle (straight across top and bottom) but are not one. */
export const LOOKALIKE: CR[] = [
  [
    [1, 1],
    [4, 1],
    [5, 3],
    [0, 3],
  ],
  [
    [2, 0],
    [5, 0],
    [6, 3],
    [1, 3],
  ],
  [
    [1, 1],
    [4, 1],
    [5, 3],
    [2, 3],
  ],
  [
    [0, 0],
    [4, 0],
    [5, 3],
    [1, 3],
  ],
  [
    [2, 1],
    [5, 1],
    [5, 4],
    [1, 4],
  ],
];
/** Quadrilaterals that are none of the 3 kinds (lopsided, pointing in, slanted). */
export const NONE: CR[] = [
  [
    [1, 0],
    [5, 1],
    [4, 4],
    [0, 3],
  ],
  [
    [0, 0],
    [5, 2],
    [0, 4],
    [2, 2],
  ],
  [
    [1, 1],
    [4, 0],
    [6, 3],
    [2, 4],
  ],
  [
    [2, 0],
    [6, 2],
    [3, 4],
    [0, 1],
  ],
  // Round 1 (C1-10b): ones with 1 or 2 square corners, so the count spreads.
  [
    [0, 0],
    [4, 0],
    [5, 3],
    [0, 2],
  ],
  [
    [0, 0],
    [3, 0],
    [5, 3],
    [0, 3],
  ],
  [
    [0, 0],
    [4, 0],
    [4, 2],
    [1, 4],
  ],
  // Round 2 (C2-08): two more with 1 square corner.
  [
    [0, 0],
    [3, 0],
    [4, 3],
    [0, 2],
  ],
  [
    [1, 0],
    [5, 0],
    [5, 2],
    [0, 4],
  ],
  ...LOOKALIKE,
];
/** The NONE shapes that do not look like a rectangle (lopsided, pointing in, slanted, 1 or 2 square corners). */
export const NONE_ODD: CR[] = NONE.slice(0, 9);
/** Upright squares (round 2, C2-08: the Test's upright naming slot can be a square). */
export const UPRIGHT_SQ: CR[] = [
  [
    [1, 1],
    [4, 1],
    [4, 4],
    [1, 4],
  ],
  [
    [2, 0],
    [4, 0],
    [4, 2],
    [2, 2],
  ],
];
/** Turned shapes that look like a turned rectangle or square but are none of the 3 kinds (1 square corner). */
export const TURNED_LOOKALIKE: CR[] = [
  [
    [4, 0],
    [5, 2],
    [2, 4],
    [0, 2],
  ],
  [
    [3, 0],
    [5, 2],
    [3, 4],
    [0, 2],
  ],
];
/** 5- and 3-sided shapes (not quadrilaterals). */
export const NOT_QUAD: CR[] = [
  [
    [1, 0],
    [4, 0],
    [6, 2],
    [3, 4],
    [0, 3],
  ],
  [
    [2, 0],
    [5, 1],
    [5, 4],
    [1, 4],
    [0, 2],
  ],
  [
    [1, 0],
    [5, 1],
    [3, 4],
  ],
  [
    [0, 1],
    [3, 0],
    [6, 1],
    [5, 4],
    [1, 4],
  ],
];
/** Pick a shape from a list, sometimes moved along the grid when there is room. */
export function latticePts(list: CR[], pickOne: <T>(a: T[]) => T): Pt[] {
  const s = pickOne(list);
  const maxC = Math.max(...s.map((p) => p[0]));
  const maxR = Math.max(...s.map((p) => p[1]));
  const minC = Math.min(...s.map((p) => p[0]));
  const minR = Math.min(...s.map((p) => p[1]));
  const dc = Math.floor(Math.random() * (G2.cols - maxC + minC)) - minC;
  const dr = Math.floor(Math.random() * (G2.rows - maxR + minR)) - minR;
  return dots(shift(s, dc, dr));
}
