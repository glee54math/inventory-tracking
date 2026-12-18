import type { Pt } from "../../../shared/anim/GeoNodes";
import { angleClassSq, polygonAngleDegs, sideClassSq, triangleFromLengths, type AngleType, type SideClass } from "../lib/geometry";
import type { TriSpec } from "../lib/unit3Gen";
import { Arc, C, INK, LScene, Mark, ORANGE, Pts, SHAPE, Words, centroid, mid, unitv, type Built } from "./kit";
import { cornerNames, fitGrid } from "./scenes1";
import { cornerSpots, tapCircles, type Spot } from "./tool";

// ============================================================================
// Unit 3 pictures: triangles to scale with their side lengths (decision 8A).
// Help: orange ticks on the sides that are the same length, the violet
// corner checker in each corner, a violet arc on an obtuse angle.
// ============================================================================

export const TW = 330;
/** Round 2 (C2-16): taller, so the corner letters sit further out, clear of the checker's ✓ / ✗. */
export const TH = 270;
/** How far each corner letter sits from its corner (the checker's ✓ / ✗ is 26 px out). */
const LETTER_GAP = 54;
const NAMES = ["A", "B", "C"];

/** A fixed triangle from its side lengths AB, BC, CA (for the Watch and Check). */
export function fixedTri(lens: [number, number, number], turnDeg = 0, unit = "cm"): TriSpec {
  const raw = triangleFromLengths(lens[1], lens[2], lens[0]);
  const th = (turnDeg * Math.PI) / 180;
  const pts = raw.map(([x, y]) => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)] as Pt) as [Pt, Pt, Pt];
  const sq = lens.map((l) => Math.round(l * l)) as [number, number, number]; // 7.07 cm: 50 (a right isosceles triangle)
  const ac = angleClassSq(sq[0], sq[1], sq[2]);
  const longest = sq.indexOf(Math.max(...sq));
  return { sides: lens, sq, labels: lens.map((l) => `${l} ${unit}`), sideClass: sideClassSq(sq[0], sq[1], sq[2]), angleClass: ac, rightAt: ac === "right" ? (longest + 2) % 3 : null, pts, cols: 10, rows: 8, nearMiss: false };
}

/** Which sides share a length with another side. */
export const equalSides = (t: TriSpec): number[] => [0, 1, 2].filter((i) => t.sq.some((q, j) => j !== i && q === t.sq[i]));
export const SIDE_NAME: Record<SideClass, string> = { equilateral: "equilateral", isosceles: "isosceles", scalene: "scalene" };
export const ANGLE_NAME: Record<AngleType, string> = { acute: "acute", right: "right", obtuse: "obtuse" };
/** The vertex of the biggest angle. */
export const bigVertex = (t: TriSpec) => {
  const d = polygonAngleDegs(t.pts);
  return d.indexOf(Math.max(...d));
};

/** The triangle's pieces on a scene (shape, labels, ticks, checker, corner mark, arc). */
function putTri(sc: LScene, t: TriSpec, o: { labels: boolean; cx: number; cy: number; maxW: number; maxH: number }) {
  const pts = fitGrid(t.pts, o.cx, o.cy, o.maxW, o.maxH);
  const c = centroid(pts);
  const eq = equalSides(t);
  const right = t.rightAt;
  const big = bigVertex(t);
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  sc.ticks("tk", { pts, at: eq, lit: 0, color: ORANGE });
  sc.checker("chk", { pts, lit: 0, fits: [0, 1, 2].map((i) => i === right), size: 26 });
  sc.corners("cm", { pts, at: right === null ? [] : [right], lit: 0 });
  sc.add("arc", Arc, { V: pts[big], p1: pts[(big + 2) % 3], p2: pts[(big + 1) % 3], r: 26, on: false });
  sc.add("pts", Pts, { pts: cornerNames(pts, NAMES), r: 0, gap: LETTER_GAP });
  [0, 1, 2].forEach((i) => {
    const m = mid(pts[i], pts[(i + 1) % 3]);
    const u = unitv(c, m);
    const lab = t.labels[i];
    sc.add(`lab${i}`, Words, { x: m[0] + u[0] * 32, y: m[1] + u[1] * 30 + 6, text: lab ?? "", size: 17, on: o.labels && lab !== null });
  });
  return { pts, eq, right, big, spots: cornerSpots(pts, 40) };
}

/**
 * One triangle. at.ask; at.read (round 2, C2-01: "read the 3 lengths", no
 * count, no ticks); at.ticks (the same-length sides ticked); at.sides (its
 * name by sides); at.check (the corner checker in each corner); at.fit (round
 * 2, C2-01: the cards stay, the caption says only whether it fits a corner);
 * at.angles (its name by angles); at.big (the biggest angle's arc and vertex,
 * round 1, C1-02). `spots`: its corners, for the checker tool.
 */
export function triFrames(t: TriSpec, o: { labels?: boolean } = {}): Built<"ask" | "read" | "ticks" | "sides" | "check" | "fit" | "angles" | "big"> & { spots: Spot[] } {
  const sc = new LScene(TW, TH);
  const p = putTri(sc, t, { labels: o.labels ?? true, cx: TW / 2, cy: TH / 2 + 4, maxW: TW - 140, maxH: TH - 130 });
  const ask = sc.snap("Look at the triangle.");
  const read = sc.snap(t.sideClass === "equilateral" ? "Read the 3 lengths. They are all the same." : "Read the 3 lengths. They are not all the same.");
  sc.g("tk", { lit: p.eq.length });
  const k = p.eq.length;
  const ticks = sc.snap(k === 0 ? "No two sides are the same length." : `${k} sides are the same length. They get the same mark.`, { work: `${k} the same` });
  const sides = sc.snap(
    t.sideClass === "equilateral" ? (
      <>
        All 3 the same: <C>equilateral</C>. At least 2 the same: it is <C>isosceles</C> too.
      </>
    ) : t.sideClass === "isosceles" ? (
      <>
        2 sides the same: <C>isosceles</C>.
      </>
    ) : (
      <>
        No sides the same: <C>scalene</C>.
      </>
    )
  );
  // Round 3 (C3-11): the same-length ticks go away for the angle steps.
  sc.g("tk", { lit: 0 });
  sc.g("chk", { lit: 3, from: 0, lead: 300 });
  const check = sc.snap(
    <>
      Lay the <C>corner checker</C> in each corner.
    </>,
    { beats: 3.5 }
  );
  const fit = sc.snap(
    <>
      {p.right !== null ? "The corner checker fits one corner." : "The corner checker does not fit any corner."}
    </>
  );
  sc.g("chk", { cards: false });
  if (p.right !== null) sc.g("cm", { lit: 1 });
  sc.mod("arc", { on: true });
  sc.mod("pts", { pts: cornerNames(p.pts, NAMES, p.big) });
  // The biggest angle comes before the name by angles, so a Show me for
  // "Which vertex?" never shows the next step's answer (round 2).
  const big = sc.snap(
    t.angleClass === "right" ? (
      <>
        The right angle at {NAMES[p.big]} is the biggest angle.
      </>
    ) : (
      <>The biggest angle is at {NAMES[p.big]}.</>
    )
  );
  const angles = sc.snap(
    t.angleClass === "right" ? (
      <>
        It fits at {NAMES[p.right as number]}. 1 right angle: a <C>right triangle</C>.
      </>
    ) : t.angleClass === "obtuse" ? (
      <>
        The angle at {NAMES[p.big]} is bigger than a right angle: an <C>obtuse triangle</C>.
      </>
    ) : (
      <>
        Every angle is smaller than a right angle: an <C>acute triangle</C>.
      </>
    )
  );
  return { frames: sc.frames, at: { ask, read, ticks, sides, check, fit, angles, big }, spots: p.spots };
}

/**
 * Round 3 (C3-03): the biggest angle on its own (no corner checker, so no ✓
 * gives a later step away): at.ask; at.big (its arc and ringed vertex).
 */
export function bigFrames(t: TriSpec, o: { labels?: boolean } = {}): Built<"ask" | "big"> & { spots: Spot[] } {
  const sc = new LScene(TW, TH);
  const p = putTri(sc, t, { labels: o.labels ?? true, cx: TW / 2, cy: TH / 2 + 4, maxW: TW - 140, maxH: TH - 130 });
  const ask = sc.snap("Look at the triangle.");
  sc.mod("arc", { on: true });
  sc.mod("pts", { pts: cornerNames(p.pts, NAMES, p.big) });
  const big = sc.snap(<>The biggest angle is at {NAMES[p.big]}. It is across from the longest side.</>);
  return { frames: sc.frames, at: { ask, big }, spots: p.spots };
}

/** Watch: three triangles in turn, named by sides (and "equilateral is isosceles too"). */
export function bySidesWatch(): Built<"eq" | "iso" | "sca" | "both"> {
  const sc = new LScene(TW, TH);
  const list = [fixedTri([6, 6, 6], 0), fixedTri([7, 5, 7], 0), fixedTri([5, 8, 7], 10)];
  const at: number[] = [];
  list.forEach((t, i) => {
    const p = putTri(sc, t, { labels: true, cx: TW / 2, cy: TH / 2 + 4, maxW: TW - 140, maxH: TH - 130 });
    sc.snap(i === 0 ? "Look at the side lengths." : "Another triangle.");
    sc.g("tk", { lit: p.eq.length });
    at.push(
      sc.snap(
        t.sideClass === "equilateral" ? (
          <>
            All 3 sides are 6 cm. An <C>equilateral</C> triangle.
          </>
        ) : t.sideClass === "isosceles" ? (
          <>
            2 sides are 7 cm. An <C>isosceles</C> triangle.
          </>
        ) : (
          <>
            No sides the same. A <C>scalene</C> triangle.
          </>
        )
      )
    );
  });
  putTri(sc, list[0], { labels: true, cx: TW / 2, cy: TH / 2 + 4, maxW: TW - 140, maxH: TH - 130 });
  sc.g("tk", { lit: 3 });
  const both = sc.snap(
    <>
      Isosceles means at least 2 sides the same. So an equilateral triangle is <C>isosceles</C> too.
    </>
  );
  return { frames: sc.frames, at: { eq: at[0], iso: at[1], sca: at[2], both } };
}

/** Watch: three triangles in turn, named by angles with the corner checker. */
export function byAnglesWatch(): Built<"right" | "obtuse" | "acute" | "check"> {
  const sc = new LScene(TW, TH);
  const list = [fixedTri([6, 8, 10], 0), fixedTri([4, 4, 7], 0), fixedTri([6, 7, 6], 0)];
  const at: number[] = [];
  const checks: number[] = [];
  list.forEach((t, i) => {
    const p = putTri(sc, t, { labels: false, cx: TW / 2, cy: TH / 2 + 4, maxW: TW - 140, maxH: TH - 130 });
    sc.snap(i === 0 ? "Now look at the angles." : "Another triangle.");
    sc.g("chk", { lit: 3, from: 0, lead: 300 });
    checks.push(
      sc.snap(
        <>
          Lay the <C>corner checker</C> in each corner.
        </>,
        { beats: 3.5 }
      )
    );
    sc.g("chk", { cards: false });
    if (p.right !== null) sc.g("cm", { lit: 1 });
    if (t.angleClass === "obtuse") sc.mod("arc", { on: true });
    at.push(
      sc.snap(
        t.angleClass === "right" ? (
          <>
            1 right angle: a <C>right triangle</C>.
          </>
        ) : t.angleClass === "obtuse" ? (
          <>
            1 angle bigger than a right angle: an <C>obtuse triangle</C>.
          </>
        ) : (
          <>
            All 3 angles smaller than a right angle: an <C>acute triangle</C>.
          </>
        )
      )
    );
  });
  // at.check: the method step (round 3, C3-01: a Check's Look here opens it, not a result step).
  return { frames: sc.frames, at: { right: at[0], obtuse: at[1], acute: at[2], check: checks[0] } };
}

/** The 4 full names a triangle draw can take in "both" (names by angles + by sides). */
export const fullTriName = (t: TriSpec) => `${ANGLE_NAME[t.angleClass]} ${SIDE_NAME[t.sideClass]} triangle`;

// ---------------------------------------------------------------------------
// Round 2 (C2-05 b): 4 triangles in a 2 by 2 block. "How many of these
// triangles are right triangles?" (or obtuse, or acute). The checker is a
// tool on all 12 corners.
// ---------------------------------------------------------------------------

export const RW4 = 360;
export const RH4 = 330;

/** One row triangle's corners in its cell (cell i of the 2 by 2 block). */
const rowPts = (t: TriSpec, i: number): Pt[] => {
  const cw = RW4 / 2;
  const ch = RH4 / 2;
  const cx = cw * (i % 2) + cw / 2;
  const cy = ch * Math.floor(i / 2) + ch / 2 + 8;
  return fitGrid(t.pts, cx + 9, cy + 6, cw - 46, ch - 52);
};
/** Round 3 (C3-04): a row triangle's tap spots (cell 1), to keep its circles 44 px apart. */
export const rowCellSpots = (t: TriSpec): Spot[] => cornerSpots(rowPts(t, 0), 26);

/**
 * Round 3 (C3-12): where a cell's number goes: the place in its cell farthest
 * from every tap circle (top left first, then the other corners and the middle
 * of each edge). The ✓ of the count step sits beside the number.
 */
function numberAt(i: number, circles: { c: Pt; r: number }[]): { x: number; y: number; anchor: "start" | "end"; tick: number } {
  const cw = RW4 / 2;
  const ch = RH4 / 2;
  const x0 = cw * (i % 2);
  const y0 = ch * Math.floor(i / 2);
  const spots = [
    { x: x0 + 10, y: y0 + 24, anchor: "start" as const, tick: x0 + 40 },
    { x: x0 + cw - 10, y: y0 + 24, anchor: "end" as const, tick: x0 + cw - 40 },
    { x: x0 + 10, y: y0 + ch - 8, anchor: "start" as const, tick: x0 + 40 },
    { x: x0 + cw - 10, y: y0 + ch - 8, anchor: "end" as const, tick: x0 + cw - 40 },
    { x: x0 + 10, y: y0 + ch / 2 + 8, anchor: "start" as const, tick: x0 + 40 },
    { x: x0 + cw - 10, y: y0 + ch / 2 + 8, anchor: "end" as const, tick: x0 + cw - 40 },
    { x: x0 + cw / 2 - 20, y: y0 + 24, anchor: "start" as const, tick: x0 + cw / 2 + 10 },
    { x: x0 + cw / 2 - 20, y: y0 + ch - 8, anchor: "start" as const, tick: x0 + cw / 2 + 10 },
  ];
  // The number fills a box about 14 by 22 (the tap circles show only on the ask picture; the ✓ only in Show me).
  const clear = (q: (typeof spots)[number]) => {
    const bx0 = q.anchor === "start" ? q.x : q.x - 14;
    const bx1 = bx0 + 14;
    const by0 = q.y - 20;
    const by1 = q.y + 4;
    return Math.min(...circles.map((c) => Math.hypot(Math.max(bx0 - c.c[0], 0, c.c[0] - bx1), Math.max(by0 - c.c[1], 0, c.c[1] - by1)) - c.r));
  };
  return spots.reduce((best, q) => (clear(q) > clear(best) ? q : best), spots[0]);
}

/** at.ask; at.check (the corner checker in every corner, ✓ / ✗); at.count (a ✓ by each triangle of the asked kind, the count). */
export function rowFrames(tris: TriSpec[], kind: AngleType): Built<"ask" | "check" | "count"> & { spots: Spot[] } {
  const sc = new LScene(RW4, RH4);
  const spots: Spot[] = [];
  const cellSpots: Spot[][] = [];
  tris.forEach((t, i) => {
    const pts = rowPts(t, i);
    sc.shape(`s${i}`, { pts, fill: SHAPE, stroke: INK });
    sc.checker(`chk${i}`, { pts, lit: 0, fits: [0, 1, 2].map((v) => v === t.rightAt), size: 20 });
    cellSpots.push(cornerSpots(pts, 26));
    spots.push(...cellSpots[i]);
  });
  const circles = tapCircles(spots);
  const at = tris.map((_, i) => numberAt(i, circles));
  tris.forEach((_, i) => sc.add(`n${i}`, Words, { x: at[i].x, y: at[i].y, text: `${i + 1}`, size: 20, anchor: at[i].anchor }));
  const ask = sc.snap("Look at the 4 triangles.");
  tris.forEach((_, i) => sc.g(`chk${i}`, { lit: 3, from: 0, lead: 300 + i * 2700 }));
  const check = sc.snap(
    <>
      Lay the <C>corner checker</C> in each corner.
    </>,
    { beats: 11 }
  );
  const hits = tris.map((t, i) => (t.angleClass === kind ? i : -1)).filter((i) => i >= 0);
  hits.forEach((i) => sc.add(`ok${i}`, Mark, { x: at[i].tick, y: at[i].y - 12, ok: true }));
  const name = `${ANGLE_NAME[kind]} ${hits.length === 1 ? "triangle" : "triangles"}`;
  const which = hits.map((i) => `${i + 1}`);
  const list = which.length <= 1 ? which.join("") : `${which.slice(0, -1).join(", ")} and ${which[which.length - 1]}`;
  const count = sc.snap(
    hits.length === 0 ? (
      <>
        No triangle is {kind === "acute" ? "an" : "a"} <C>{ANGLE_NAME[kind]} triangle</C>. That is 0.
      </>
    ) : (
      <>
        {/* Round 3 (E3-40): "Triangle 4 is an acute triangle." */}
        {hits.length === 1 ? `Triangle ${list} is ${kind === "acute" || kind === "obtuse" ? "an" : "a"}` : `Triangles ${list} are`} <C>{name}</C>. That is {hits.length}.
      </>
    ),
    { work: `${hits.length}` }
  );
  return { frames: sc.frames, at: { ask, check, count }, spots };
}
