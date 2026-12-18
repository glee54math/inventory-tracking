import type { ReactNode } from "react";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { pick, randInt } from "../../../shared/lib/math";
import { lineRelation, parallelPairCount, sidesParallelTo, sidesPerpendicularTo, sideVec, type LineRelation } from "../lib/geometry";
import { makeTwoLines, type SideFigure, type ThreeLines } from "../lib/unit2Gen";
import { ACard, B, BLUE, C, Fig, G, GREEN, Gap, INK, LScene, ORANGE, PMarks, Pts, RMark, SHAPE, Seg, SqGrid, VIOLET, gridPx, mid, type Built } from "./kit";
import { cornerNames } from "./scenes1";
import { clipLine } from "./draw";
import { cornerSpots, type Spot } from "./tool";

// ============================================================================
// Unit 2 pictures: two lines on a square grid (line 1 blue, line 2 green,
// decision 10A); the gap strip and the corner checker are violet; parallel
// marks on sides are orange arrows.
// ============================================================================

export const COLS = 14;
export const ROWS = 9;
const S = 21;
const X0 = 18;
const Y0 = 18;
export const LW = X0 * 2 + COLS * S;
export const LH = Y0 * 2 + ROWS * S;
const px = gridPx(X0, Y0, S);
const ARW: [boolean, boolean] = [true, true];

/** Two lines across the grid: line 1 from (1, a1) to (13, b1), line 2 from (1, a2) to (13, b2). */
export interface Across {
  a1: number;
  b1: number;
  a2: number;
  b2: number;
}
/** The gaps (in squares, straight up and down) at the left end (dot 1) and the right end (dot 2). */
export const gapsOf = (l: Across) => ({ left: Math.abs(l.a2 - l.a1), right: Math.abs(l.b2 - l.b1) });
export const isParallel = (l: Across) => l.a2 - l.a1 === l.b2 - l.b1;

/** Lines that do not cross on the page: parallel (same gap) or meeting off the page (gaps 1 to 3 apart). */
export function makeAcross(parallel: boolean): Across {
  for (;;) {
    const a1 = randInt(0, 6);
    const b1 = randInt(0, 6);
    if (Math.abs(b1 - a1) > 5) continue;
    const gl = randInt(1, 5);
    const gr = parallel ? gl : randInt(1, 6);
    if (!parallel && (Math.abs(gr - gl) < 1 || Math.abs(gr - gl) > 3)) continue;
    if (parallel && gl < 2) continue;
    const l: Across = { a1, b1, a2: a1 + gl, b2: b1 + gr };
    if (l.a2 > ROWS || l.b2 > ROWS) continue;
    return l;
  }
}

/** "1 square apart", "3 squares apart" (round 1, E1-11). */
export const sqApart = (g: number) => `${g} ${g === 1 ? "square" : "squares"} apart`;

const XL = 1;
const XR = 13;
const lineEnds = (l: Across) => ({ p1: px([XL, l.a1]), q1: px([XR, l.b1]), p2: px([XL, l.a2]), q2: px([XR, l.b2]) });

/**
 * Two lines that do not cross on the page. at.ask; at.dots (dot 1 and dot 2
 * on line 1); at.gap1 / at.gap2 (the gap strip at each dot); at.verdict
 * (same gap: parallel; the gap changes: they will meet).
 */
export function acrossFrames(l: Across, o: { mid?: boolean } = {}): Built<"ask" | "dots" | "gap1" | "gap2" | "verdict" | "only2"> {
  const sc = new LScene(LW, LH);
  const e = lineEnds(l);
  const g = gapsOf(l);
  sc.add("grid", SqGrid, { x0: X0, y0: Y0, cols: COLS, rows: ROWS, s: S });
  sc.add("l1", Fig, { a: e.p1, b: e.q1, arrows: ARW, ext: 14, color: BLUE });
  sc.add("l2", Fig, { a: e.p2, b: e.q2, arrows: ARW, ext: 14, color: GREEN });
  sc.add("g1", Gap, { a: e.p1, b: e.p2, label: `${g.left}`, on: false, side: -1 });
  sc.add("g2", Gap, { a: e.q1, b: e.q2, label: `${g.right}`, on: false, side: 1 });
  if (o.mid) sc.add("gm", Gap, { a: mid(e.p1, e.q1), b: mid(e.p2, e.q2), label: `${g.left}`, on: false });
  sc.add("pts", Pts, { pts: [] });
  const ask = sc.snap("Look at the two lines.");
  sc.mod("pts", {
    pts: [
      { p: e.p1, name: "1", dir: [-1, -1] as Pt },
      { p: e.q1, name: "2", dir: [1, -1] as Pt },
    ],
  });
  const dots = sc.snap("Dot 1 and dot 2 are on the blue line.");
  sc.mod("g1", { on: true });
  const gap1 = sc.snap(<>Count the squares straight down from dot 1 to the green line: {g.left}.</>, { work: <>{sqApart(g.left)}</> });
  sc.mod("g2", { on: true });
  if (o.mid) sc.mod("gm", { on: true });
  const gap2 = sc.snap(<>Count the squares straight down from dot 2: {g.right}.</>, { work: <>{sqApart(g.right)}</> });
  const par = isParallel(l);
  const verdict = sc.snap(
    par ? (
      <>
        Always {g.left} apart. They never meet. They are <C>parallel</C>.
      </>
    ) : (
      <>
        The gap changes, {g.left} then {g.right}. They will meet. They are not <C>parallel</C>.
      </>
    )
  );
  // Round 3 (E3-43): the strip at dot 2 only (a Test shows one gap and asks the other before "parallel?").
  sc.mod("g1", { on: false });
  if (o.mid) sc.mod("gm", { on: false });
  const only2 = sc.snap(<>Dot 2: {sqApart(g.right)}.</>);
  return { frames: sc.frames, at: { ask, dots, gap1, gap2, verdict, only2 } };
}

// ---------------------------------------------------------------------------
// Two lines that cross: the corner checker at the crossing
// ---------------------------------------------------------------------------

export interface Cross {
  l1: [Pt, Pt];
  l2: [Pt, Pt];
  meet: Pt;
  rel: LineRelation;
}
export function makeCross(perp: boolean): Cross {
  const t = makeTwoLines(perp ? "perpendicular" : "oblique");
  return { l1: t.l1, l2: t.l2, meet: t.meet as Pt, rel: t.relation };
}

/** at.ask; at.check (the corner checker in one corner); at.marks (all 4 corners); at.name. */
export function crossFrames(c: Cross): Built<"ask" | "check" | "marks" | "name"> & { spots: Spot[] } {
  const sc = new LScene(LW, LH);
  const V = px(c.meet);
  const a = c.l1.map(px) as [Pt, Pt];
  const b = c.l2.map(px) as [Pt, Pt];
  const perp = c.rel === "perpendicular";
  sc.add("grid", SqGrid, { x0: X0, y0: Y0, cols: COLS, rows: ROWS, s: S });
  sc.add("card", ACard, { V, alongPt: a[1], towardPt: b[1], size: 44, fits: perp, on: false });
  sc.add("l1", Fig, { a: a[0], b: a[1], arrows: ARW, ext: 14, color: BLUE });
  sc.add("l2", Fig, { a: b[0], b: b[1], arrows: ARW, ext: 14, color: GREEN });
  [0, 1].forEach((i) => [0, 1].forEach((j) => sc.add(`rm${i}${j}`, RMark, { V, p1: a[i], p2: b[j], on: false, size: 14 })));
  const ask = sc.snap("Look where the lines cross.");
  sc.mod("card", { on: true });
  const check = sc.snap(perp ? <>The <C>corner checker</C> fits. A right angle.</> : <>The <C>corner checker</C> does not fit. There is a gap.</>);
  if (perp) [0, 1].forEach((i) => [0, 1].forEach((j) => sc.mod(`rm${i}${j}`, { on: true })));
  sc.mod("card", { on: false });
  const marks = sc.snap(perp ? "All 4 angles are right angles." : "No angle is a right angle. 0 right angles.", { work: perp ? "4 right angles" : "0 right angles" });
  const name = sc.snap(
    perp ? (
      <>
        Lines that cross at right angles are <C>perpendicular</C>.
      </>
    ) : (
      <>
        They cross, but not at right angles. Not parallel and not <C>perpendicular</C>. We call that neither.
      </>
    )
  );
  return { frames: sc.frames, at: { ask, check, marks, name }, spots: [{ V, along: a[1], toward: b[1], size: 40 }] };
}

// ---------------------------------------------------------------------------
// Watch: Parallel · Perpendicular (pair), Not touching yet · Sides of a shape (tabs)
// ---------------------------------------------------------------------------

export const WATCH_PAR: Across = { a1: 2, b1: 5, a2: 5, b2: 8 };
export const WATCH_LATER: Across = { a1: 1, b1: 4, a2: 6, b2: 6 };

/**
 * Perpendicular; then a tipped line (not parallel, not perpendicular:
 * "neither", round 1, E1-09); then how to DRAW a perpendicular line through P
 * (round 1, C1-07): the blue line goes 2 right and 1 down, so from P go 1
 * right and 2 up (swap the numbers, turn the way).
 */
export function perpWatchFrames(): Built<"ask" | "check" | "marks" | "name" | "tilt" | "steps" | "swap" | "drawn" | "fit"> {
  const sc = new LScene(LW, LH);
  const V = px([7, 4]);
  const a: [Pt, Pt] = [px([1, 1]), px([13, 7])];
  const b: [Pt, Pt] = [px([9, 0]), px([5, 8])];
  const bt: [Pt, Pt] = [px([10, 0]), px([4, 8])];
  const P = px([8, 2]);
  sc.add("grid", SqGrid, { x0: X0, y0: Y0, cols: COLS, rows: ROWS, s: S });
  sc.add("card", ACard, { V, alongPt: a[1], towardPt: b[0], size: 44, fits: true, on: false });
  sc.add("l1", Fig, { a: a[0], b: a[1], arrows: ARW, ext: 14, color: BLUE });
  sc.add("l2", Fig, { a: b[0], b: b[1], arrows: ARW, ext: 14, color: GREEN });
  sc.add("st1", Fig, { a: px([3, 2]), b: px([5, 2]), color: VIOLET, sw: 5, drawn: false });
  sc.add("st2", Fig, { a: px([5, 2]), b: px([5, 3]), color: VIOLET, sw: 5, drawn: false });
  sc.add("sw1", Fig, { a: P, b: px([9, 2]), color: VIOLET, sw: 5, drawn: false });
  sc.add("sw2", Fig, { a: px([9, 2]), b: px([9, 0]), color: VIOLET, sw: 5, drawn: false });
  sc.add("pP", Pts, { pts: [{ p: P, name: "P", dir: [-1, -0.4] as Pt, off: true }] });
  [0, 1].forEach((i) => [0, 1].forEach((j) => sc.add(`rm${i}${j}`, RMark, { V, p1: a[i], p2: b[j], on: false, size: 14 })));
  const ask = sc.snap("These two lines cross.");
  sc.mod("card", { on: true });
  const check = sc.snap(
    <>
      Lay the <C>corner checker</C> where they cross. It fits!
    </>
  );
  [0, 1].forEach((i) => [0, 1].forEach((j) => sc.mod(`rm${i}${j}`, { on: true })));
  sc.mod("card", { on: false });
  const marks = sc.snap("All 4 angles are right angles.", { work: "4 right angles" });
  const name = sc.snap(
    <>
      Lines that cross at right angles are <C>perpendicular</C>.
    </>
  );
  [0, 1].forEach((i) => [0, 1].forEach((j) => sc.mod(`rm${i}${j}`, { on: false })));
  sc.mod("l2", { a: bt[0], b: bt[1] });
  sc.mod("card", { towardPt: bt[0], fits: false, on: true });
  const tilt = sc.snap("Turn the green line a little. Now the checker does not fit. Not parallel and not perpendicular. We call that neither.", { work: "neither" });
  // Draw one: through P.
  sc.mod("card", { on: false, towardPt: b[0], fits: true });
  sc.mod("l2", { a: b[0], b: b[1], drawn: false });
  sc.mod("st1", { drawn: true });
  sc.mod("st2", { drawn: true });
  const steps = sc.snap(
    <>
      Now draw one. The <A_>blue line</A_> goes 2 right and 1 down.
    </>,
    { work: "blue: 2 right, 1 down" }
  );
  sc.mod("st1", { drawn: false });
  sc.mod("st2", { drawn: false });
  sc.mod("pP", { pts: [{ p: P, name: "P", dir: [-1, -0.4] as Pt }] });
  sc.mod("sw1", { drawn: true });
  sc.mod("sw2", { drawn: true });
  const swap = sc.snap("Swap the numbers. Down becomes up. From P, go 1 right and 2 up.", { work: "new line: 1 right, 2 up" });
  sc.mod("l2", { drawn: true });
  const drawn = sc.snap("Draw the line through P and that dot.");
  sc.mod("sw1", { drawn: false });
  sc.mod("sw2", { drawn: false });
  sc.mod("card", { on: true });
  [0, 1].forEach((i) => [0, 1].forEach((j) => sc.mod(`rm${i}${j}`, { on: true })));
  const fit = sc.snap(
    <>
      The <C>corner checker</C> fits where they cross. The lines are <C>perpendicular</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, check, marks, name, tilt, steps, swap, drawn, fit } };
}

const A_ = ({ children }: { children: ReactNode }) => <span style={{ color: BLUE, fontWeight: 800 }}>{children}</span>;

// ---------------------------------------------------------------------------
// Three lines (round 1, C1-02): which line is perpendicular to the blue line?
// ---------------------------------------------------------------------------

const ORANGE_LINE = ORANGE;

/**
 * Blue, green and orange lines on the grid. at.ask; at.checkG (the checker
 * where green crosses blue); at.checkO (also where orange crosses blue);
 * at.name (right-angle marks on the blue line's perpendicular crossings);
 * at.checkZ (also where green and orange cross); at.marks (every right
 * angle marked, the count).
 */
export function threeLinesFrames(t: ThreeLines): Built<"ask" | "checkG" | "checkO" | "name" | "checkZ" | "marks"> & { spots: Spot[] } {
  const sc = new LScene(LW, LH);
  const box: [number, number, number, number] = [X0, Y0, X0 + COLS * S, Y0 + ROWS * S];
  const line = (p: [number, number], d: Pt) => clipLine(px(p as Pt), px([p[0] + d[0], p[1] + d[1]]), box);
  const lb = line(t.X, t.d1);
  const lg = line(t.X, t.d2);
  const lo = line(t.Y, t.d3);
  const X = px(t.X);
  const Y = px(t.Y);
  const Z = t.Z ? px(t.Z as Pt) : null;
  sc.add("grid", SqGrid, { x0: X0, y0: Y0, cols: COLS, rows: ROWS, s: S });
  sc.add("cX", ACard, { V: X, alongPt: lb[1], towardPt: lg[1], size: 40, fits: t.greenPerp, on: false });
  sc.add("cY", ACard, { V: Y, alongPt: lb[1], towardPt: lo[1], size: 40, fits: t.orangePerp, on: false });
  if (Z) sc.add("cZ", ACard, { V: Z, alongPt: lg[1], towardPt: lo[1], size: 40, fits: t.goPerp, on: false });
  sc.add("lb", Fig, { a: lb[0], b: lb[1], arrows: ARW, ext: 12, color: BLUE });
  sc.add("lg", Fig, { a: lg[0], b: lg[1], arrows: ARW, ext: 12, color: GREEN });
  sc.add("lo", Fig, { a: lo[0], b: lo[1], arrows: ARW, ext: 12, color: ORANGE_LINE });
  const marksAt = (id: string, V: Pt, p: [Pt, Pt], q: [Pt, Pt]) => [0, 1].forEach((i) => [0, 1].forEach((j) => sc.add(`${id}${i}${j}`, RMark, { V, p1: p[i], p2: q[j], on: false, size: 13 })));
  const marksOn = (id: string, on: boolean) => [0, 1].forEach((i) => [0, 1].forEach((j) => sc.mod(`${id}${i}${j}`, { on })));
  marksAt("rX", X, lb, lg);
  marksAt("rY", Y, lb, lo);
  if (Z) marksAt("rZ", Z, lg, lo);
  const ask = sc.snap("Look at the blue, green and orange lines.");
  sc.mod("cX", { on: true });
  const checkG = sc.snap(
    <>
      Lay the <C>corner checker</C> where the <G>green line</G> crosses the <A_>blue line</A_>. {t.greenPerp ? "It fits." : "It does not fit."}
    </>
  );
  sc.mod("cY", { on: true });
  const checkO = sc.snap(
    <>
      Now where the <B>orange line</B> crosses the <A_>blue line</A_>. {t.orangePerp ? "It fits." : "It does not fit."}
    </>
  );
  sc.mod("cX", { on: false });
  sc.mod("cY", { on: false });
  if (t.greenPerp) marksOn("rX", true);
  if (t.orangePerp) marksOn("rY", true);
  const name = sc.snap(
    t.perpTo === "both" ? (
      <>
        Both lines cross the blue line at right angles. Both are <C>perpendicular</C> to it.
      </>
    ) : t.perpTo === "neither" ? (
      <>
        No line crosses the blue line at a right angle. No line is <C>perpendicular</C> to it.
      </>
    ) : (
      <>
        The {t.perpTo === "green" ? <G>green line</G> : <B>orange line</B>} crosses the blue line at right angles. It is <C>perpendicular</C> to the blue line.
      </>
    )
  );
  let checkZ = name;
  if (Z) {
    sc.mod("cZ", { on: true });
    checkZ = sc.snap(<>The green and orange lines cross too. Check there. {t.goPerp ? "It fits." : "It does not fit."}</>);
    sc.mod("cZ", { on: false });
    if (t.goPerp) marksOn("rZ", true);
  }
  const k = t.rights;
  const marks = sc.snap(
    <>
      {k === 0 ? "No right angles in the picture. 0 right angles." : k === 4 ? "1 crossing has 4 right angles. That is 4 right angles." : `${k / 4} crossings have 4 right angles each. That is ${k} right angles.`}
    </>,
    { work: `${k} right angles` }
  );
  const spots: Spot[] = [
    { V: X, along: lb[1], toward: lg[1], size: 40 },
    { V: Y, along: lb[1], toward: lo[1], size: 40 },
    ...(Z ? [{ V: Z, along: lg[1], toward: lo[1], size: 40 }] : []),
  ];
  return { frames: sc.frames, at: { ask, checkG, checkO, name, checkZ, marks }, spots };
}

// ---------------------------------------------------------------------------
// Sides of a shape: which sides are parallel?
// ---------------------------------------------------------------------------

export const SW = 330;
export const SH = 240;

/**
 * A 4-sided shape with named corners, on the square grid (round 1, C1-23;
 * round 2, C2-20: the grid goes one square past the shape). at.ask; at.gaps
 * (help for "parallel to side i": the gap strip from each end of side i
 * straight to the side across from it); at.side (the side parallel to side i
 * marked with matching arrows, or none); at.gaps2 (round 2, C2-11: the gap
 * strips on the other pair of sides); at.pairs (every parallel pair marked);
 * at.corners (help for "perpendicular to side i": the checker at both ends of
 * side i); at.perp (the side perpendicular to side i, with its right-angle
 * mark); at.allCards (round 2, C2-03: the checker in every corner, ✓ / ✗);
 * at.rights (a right-angle mark in every corner it fits, the count).
 */
export function sidesFrames(f: SideFigure, i: number): Built<"ask" | "gaps" | "side" | "gaps2" | "pairs" | "corners" | "perp" | "allCards" | "rights"> & { pts: Pt[]; spots: Spot[] } {
  const xs = f.pts.map((p) => p[0]);
  const ys = f.pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const w = Math.max(...xs) - minX || 1;
  const h = Math.max(...ys) - minY || 1;
  const k = Math.min((SW - 110) / w, (SH - 80) / h);
  const x0 = SW / 2 - (w * k) / 2;
  const y0 = SH / 2 - (h * k) / 2;
  const toPx = (p: Pt): Pt => [x0 + (p[0] - minX) * k, y0 + (p[1] - minY) * k];
  const pts = f.pts.map(toPx);
  const n = pts.length;
  const seg = (q: number): [Pt, Pt] => [pts[q], pts[(q + 1) % n]];
  const nm = (q: number) => <Seg n={`${f.letters[q]}${f.letters[(q + 1) % n]}`} />;
  const sc = new LScene(SW, SH);
  // One square past the shape where it fits on the stage (round 2, C2-20).
  const mx = Math.min(1, Math.floor(x0 / k)) || 0;
  const my = Math.min(1, Math.floor(y0 / k)) || 0;
  sc.add("grid", SqGrid, { x0: x0 - mx * k, y0: y0 - my * k, cols: w + 2 * mx, rows: h + 2 * my, s: k });
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  sc.add("hi", Fig, { a: seg(i)[0], b: seg(i)[1], color: "var(--qb, #d9480f)", sw: 7, op: 0 });
  // Gap strips: from each end of side i, straight (up-down or across) to the line of the side across from it.
  const o = (i + 2) % n;
  const strips = gapStrips(f.pts[i], f.pts[(i + 1) % n], f.pts[o], f.pts[(o + 1) % n]);
  strips.forEach((st, q) => sc.add(`gap${q}`, Gap, { a: toPx(st.from), b: toPx(st.to), label: st.label, on: false, side: q === 0 ? -1 : 1 }));
  // The other pair (round 2, C2-11).
  const j = (i + 1) % n;
  const o2 = (i + 3) % n;
  const strips2 = gapStrips(f.pts[j], f.pts[(j + 1) % n], f.pts[o2], f.pts[(o2 + 1) % n]);
  strips2.forEach((st, q) => sc.add(`gapB${q}`, Gap, { a: toPx(st.from), b: toPx(st.to), label: st.label, on: false, side: q === 0 ? -1 : 1 }));
  sc.add("pm1", PMarks, { segs: [], n: 1 });
  sc.add("pm2", PMarks, { segs: [], n: 2 });
  const perpTo = sidesPerpendicularTo(f.pts, i);
  const cornerAt = (q: number) => q; // corner q starts side q
  const ends = [cornerAt(i), cornerAt((i + 1) % n)];
  ends.forEach((v, q) => {
    const other = q === 0 ? pts[(v - 1 + n) % n] : pts[(v + 1) % n];
    const alongP = q === 0 ? pts[(v + 1) % n] : pts[(v - 1 + n) % n];
    const fits = q === 0 ? perpTo.includes((v - 1 + n) % n) : perpTo.includes(v);
    sc.add(`card${q}`, ACard, { V: pts[v], alongPt: alongP, towardPt: other, size: 30, fits, on: false });
    sc.add(`rm${q}`, RMark, { V: pts[v], p1: alongP, p2: other, size: 16, on: false });
  });
  // Every corner (round 2, C2-03): is it a right angle? (exact, on the grid points)
  const square = [0, 1, 2, 3].map((v) => {
    const a = sideVec(f.pts, (v + n - 1) % n);
    const b = sideVec(f.pts, v);
    return a[0] * b[0] + a[1] * b[1] === 0;
  });
  [0, 1, 2, 3].forEach((v) => {
    sc.add(`ac${v}`, ACard, { V: pts[v], alongPt: pts[(v + 1) % n], towardPt: pts[(v - 1 + n) % n], size: 26, fits: square[v], on: false });
    sc.add(`rmA${v}`, RMark, { V: pts[v], p1: pts[(v + 1) % n], p2: pts[(v - 1 + n) % n], size: 16, on: false });
  });
  sc.add("pts", Pts, { pts: cornerNames(pts, f.letters), r: 0, gap: 36 });
  const ask = sc.snap("Look at the sides.");
  sc.mod("hi", { op: 1 });
  strips.forEach((_, q) => sc.mod(`gap${q}`, { on: true }));
  const gaps = sc.snap(
    strips.length === 2 && strips[0].len === strips[1].len ? (
      <>
        Count the gap from each end of {nm(i)} to {nm(o)}. The same gap: they run the same way.
      </>
    ) : (
      <>
        Count the gap from each end of {nm(i)} to {nm(o)}. Does it stay the same?
      </>
    )
  );
  strips.forEach((_, q) => sc.mod(`gap${q}`, { on: false }));
  const par = sidesParallelTo(f.pts, i);
  if (par.length) sc.mod("pm1", { segs: [seg(i), seg(par[0])] });
  const side = sc.snap(
    par.length ? (
      <>
        {nm(par[0])} runs the same way as {nm(i)}. They never meet. They are <C>parallel</C>.
      </>
    ) : (
      <>
        No side runs the same way as {nm(i)}. Every other side meets {nm(i)}, or would meet it if they kept going.
      </>
    )
  );
  sc.mod("hi", { op: 0 });
  strips2.forEach((_, q) => sc.mod(`gapB${q}`, { on: true }));
  const gaps2 = sc.snap(
    <>
      Now count the gap from {nm(j)} to {nm(o2)}. Does it stay the same?
    </>
  );
  strips2.forEach((_, q) => sc.mod(`gapB${q}`, { on: false }));
  const pairs: [number, number][] = [];
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (lineRelation(sideVec(f.pts, a), sideVec(f.pts, b)) === "parallel") pairs.push([a, b]);
  sc.mod("pm1", { segs: pairs[0] ? [seg(pairs[0][0]), seg(pairs[0][1])] : [] });
  sc.mod("pm2", { segs: pairs[1] ? [seg(pairs[1][0]), seg(pairs[1][1])] : [] });
  const kp = parallelPairCount(f.pts);
  const pairsF = sc.snap(
    <>
      {kp === 0
        ? "No sides are parallel. "
        : pairs.map(([a, b], q) => (
            <span key={q}>
              {nm(a)} and {nm(b)}.{" "}
            </span>
          ))}
      {kp} {kp === 1 ? "pair" : "pairs"} of <C>parallel</C> sides.
    </>,
    { work: `${kp} ${kp === 1 ? "pair" : "pairs"}` }
  );
  sc.mod("pm1", { segs: [] });
  sc.mod("pm2", { segs: [] });
  sc.mod("hi", { op: 1 });
  sc.mod("card0", { on: true });
  sc.mod("card1", { on: true });
  const corners = sc.snap(
    <>
      Lay the <C>corner checker</C> at each end of {nm(i)}.
    </>
  );
  sc.mod("card0", { on: false });
  sc.mod("card1", { on: false });
  ends.forEach((v, q) => {
    const fits = q === 0 ? perpTo.includes((v - 1 + n) % n) : perpTo.includes(v);
    if (fits) sc.mod(`rm${q}`, { on: true });
  });
  const perpF = sc.snap(
    perpTo.length === 0 ? (
      <>No side meets {nm(i)} at a right angle. No side is perpendicular to it.</>
    ) : perpTo.length === 1 ? (
      <>
        {nm(perpTo[0])} meets {nm(i)} at a right angle. {nm(perpTo[0])} is <C>perpendicular</C> to {nm(i)}.
      </>
    ) : (
      <>
        {nm(perpTo[0])} and {nm(perpTo[1])} meet {nm(i)} at right angles. Both are <C>perpendicular</C> to it.
      </>
    )
  );
  sc.mod("hi", { op: 0 });
  sc.mod("rm0", { on: false });
  sc.mod("rm1", { on: false });
  [0, 1, 2, 3].forEach((v) => sc.mod(`ac${v}`, { on: true }));
  const allCards = sc.snap(
    <>
      Lay the <C>corner checker</C> in each corner.
    </>
  );
  [0, 1, 2, 3].forEach((v) => {
    sc.mod(`ac${v}`, { on: false });
    if (square[v]) sc.mod(`rmA${v}`, { on: true });
  });
  const fitAt = [0, 1, 2, 3].filter((v) => square[v]).map((v) => f.letters[v]);
  const r = fitAt.length;
  const rights = sc.snap(
    r === 0 ? "It fits no corner. 0 right angles." : `It fits at ${fitAt.length === 1 ? fitAt[0] : `${fitAt.slice(0, -1).join(", ")} and ${fitAt[fitAt.length - 1]}`}. ${r} right ${r === 1 ? "angle" : "angles"}.`,
    { work: `${r} right ${r === 1 ? "angle" : "angles"}` }
  );
  return { frames: sc.frames, at: { ask, gaps, side, gaps2, pairs: pairsF, corners, perp: perpF, allCards, rights }, pts, spots: cornerSpots(pts, 34) };
}

/**
 * The gap strips from the ends a, b of one side straight to the LINE through
 * c, d (the side across from it): straight up or down when the side runs
 * more across, straight across when it runs more up and down. A strip that
 * would leave the shape's box is left out. `label`: the length in squares
 * when it is a whole number.
 */
function gapStrips(a: Pt, b: Pt, c: Pt, d: Pt): { from: Pt; to: Pt; len: number; label?: string }[] {
  const across = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]);
  const xs = [a[0], b[0], c[0], d[0]];
  const ys = [a[1], b[1], c[1], d[1]];
  const out: { from: Pt; to: Pt; len: number; label?: string }[] = [];
  for (const p of [a, b]) {
    let to: Pt;
    if (across) {
      if (d[0] === c[0]) return [];
      to = [p[0], c[1] + ((p[0] - c[0]) * (d[1] - c[1])) / (d[0] - c[0])];
    } else {
      if (d[1] === c[1]) return [];
      to = [c[0] + ((p[1] - c[1]) * (d[0] - c[0])) / (d[1] - c[1]), p[1]];
    }
    if (to[0] < Math.min(...xs) - 0.01 || to[0] > Math.max(...xs) + 0.01 || to[1] < Math.min(...ys) - 0.01 || to[1] > Math.max(...ys) + 0.01) return [];
    const len = Math.hypot(to[0] - p[0], to[1] - p[1]);
    if (len < 0.01) return [];
    const whole = Math.abs(len - Math.round(len)) < 1e-9;
    out.push({ from: p, to, len: Math.round(len * 1000) / 1000, label: whole ? `${Math.round(len)}` : undefined });
  }
  return out;
}

/** For the Watch tab: a right trapezoid, AB and DC parallel (1 pair), BC perpendicular to AB. */
export const WATCH_TRAP: SideFigure = {
  kind: "rightTrapezoid",
  pts: [
    [0, 0],
    [5, 0],
    [5, 4],
    [2, 4],
  ],
  letters: ["A", "B", "C", "D"],
  parallelPairs: 1,
};

// ---------------------------------------------------------------------------
// Draw a parallel or perpendicular line (decision 4A): the given line is blue
// ---------------------------------------------------------------------------

/** A dot grid for drawing (9 by 6 dots). */
export const LGRID = { cols: 9, rows: 6, gap: 44, x0: 24, y0: 24 };

export interface DrawLines {
  want: "parallel" | "perpendicular";
  /** The given (blue) line: two dots, as grid cells. */
  g: [Pt, Pt];
  /** The dot the student's line goes through. */
  P: Pt;
  /** One right answer: a second dot. */
  Q: Pt;
  /** Perpendicular: the grid dot where the right line crosses the blue line. */
  F?: Pt;
  /** Perpendicular: 3 named dots on the blue line (one is F), for "Which dot is where the lines cross?". */
  marks?: { cell: Pt; name: string }[];
  /** Parallel: the dot on the blue line straight up / down (or across) from P, and how many squares away. */
  gapTo?: Pt;
  gap?: number;
  /** Parallel: the gap is counted straight across (the blue line goes straight up and down). */
  across?: boolean;
}
const GIVEN_DIRS: Pt[] = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
  [2, 1],
  [1, 2],
  [2, -1],
  [1, -2],
];
const onGrid = (p: Pt) => p[0] >= 0 && p[0] < LGRID.cols && p[1] >= 0 && p[1] < LGRID.rows;
export const crossZ = (u: Pt, v: Pt) => u[0] * v[1] - u[1] * v[0];
export const dotZ = (u: Pt, v: Pt) => u[0] * v[0] + u[1] * v[1];

const NAME_SETS = [
  ["K", "L", "M"],
  ["R", "S", "T"],
  ["E", "F", "G"],
];

/**
 * A blue line and a point P. Round 1 (C1-02): a parallel draw has a whole
 * number of squares from P straight to the blue line (asked after the
 * drawing); a perpendicular draw crosses the blue line at a grid dot, with 2
 * more named dots on the blue line ("Which dot is where the lines cross?").
 */
export function makeDrawLines(want: "parallel" | "perpendicular"): DrawLines {
  for (;;) {
    const d = pick(GIVEN_DIRS);
    const A: Pt = [randInt(1, LGRID.cols - 2), randInt(1, LGRID.rows - 2)];
    const B: Pt = [A[0] + d[0] * 2, A[1] + d[1] * 2];
    if (!onGrid(B)) continue;
    const P: Pt = [randInt(0, LGRID.cols - 1), randInt(0, LGRID.rows - 1)];
    const AP: Pt = [P[0] - A[0], P[1] - A[1]];
    if (crossZ(d, AP) === 0) continue; // P is not on the given line
    const e: Pt = want === "parallel" ? d : [-d[1], d[0]];
    const Q = [1, -1, 2, -2].map((k) => [P[0] + e[0] * k, P[1] + e[1] * k] as Pt).find(onGrid);
    if (!Q) continue;
    if (want === "parallel") {
      const dist2 = crossZ(d, AP) ** 2 / dotZ(d, d);
      if (dist2 < 1.9) continue; // at least about 1.4 squares away, so the lines look apart
      const across = d[0] === 0;
      let to: Pt;
      if (across) to = [A[0], P[1]];
      else {
        const num = AP[0] * d[1];
        if (num % d[0] !== 0) continue;
        to = [P[0], A[1] + num / d[0]];
      }
      if (!onGrid(to)) continue;
      const gap = Math.abs(across ? to[0] - P[0] : to[1] - P[1]);
      if (gap < 1 || gap > 5) continue;
      return { want, g: [A, B], P, Q, gapTo: to, gap, across };
    }
    const dd = dotZ(d, d);
    const t = dotZ(AP, d);
    if (t % dd !== 0) continue;
    const F: Pt = [A[0] + (d[0] * t) / dd, A[1] + (d[1] * t) / dd];
    if (!onGrid(F)) continue;
    const others = [-2, -1, 1, 2].map((k) => [F[0] + d[0] * k, F[1] + d[1] * k] as Pt).filter(onGrid);
    if (others.length < 2) continue;
    const two = pick([0, 1, 2].map((s) => others.slice(s, s + 2)).filter((x) => x.length === 2));
    const cells = [F, ...two].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const names = pick(NAME_SETS);
    return { want, g: [A, B], P, Q, F, marks: cells.map((cell, k) => ({ cell, name: names[k] })) };
  }
}

/**
 * The show-it: the given line, then a line through P that is parallel /
 * perpendicular. at.ask; at.drawn; at.after (the follow-up's picture: the
 * named dots on the blue line, or the line through P); at.fit (the checker
 * at the crossing, or the gap strip from P).
 */
export function drawLinesFrames(t: DrawLines): Built<"ask" | "drawn" | "check" | "after" | "hint" | "fit"> {
  const { W, H } = { W: LGRID.x0 * 2 + (LGRID.cols - 1) * LGRID.gap, H: LGRID.y0 * 2 + (LGRID.rows - 1) * LGRID.gap };
  const at = (c: Pt): Pt => [LGRID.x0 + c[0] * LGRID.gap, LGRID.y0 + c[1] * LGRID.gap];
  const dots: { p: Pt }[] = [];
  for (let r = 0; r < LGRID.rows; r++) for (let c = 0; c < LGRID.cols; c++) dots.push({ p: at([c, r]) });
  const sc = new LScene(W, H);
  const box: [number, number, number, number] = [6, 6, W - 6, H - 6];
  const gl = clipLine(at(t.g[0]), at(t.g[1]), box);
  const sl = clipLine(at(t.P), at(t.Q), box);
  sc.add("grid", SqGrid, { x0: LGRID.x0, y0: LGRID.y0, cols: LGRID.cols - 1, rows: LGRID.rows - 1, s: LGRID.gap });
  sc.add("dots", Pts, { pts: dots, r: 3.5, color: "var(--lasc-gridline, #b9c3d3)" });
  if (t.F) sc.add("card", ACard, { V: at(t.F), alongPt: gl[1], towardPt: sl[0], size: 40, fits: true, on: false });
  if (t.gapTo) sc.add("gap", Gap, { a: at(t.P), b: at(t.gapTo), label: `${t.gap}`, on: false });
  sc.add("given", Fig, { a: gl[0], b: gl[1], color: BLUE, arrows: ARW, ext: 8 });
  sc.add("mine", Fig, { a: sl[0], b: sl[1], color: GREEN, arrows: ARW, ext: 8, drawn: false });
  sc.add("p", Pts, { pts: [{ p: at(t.P), name: "P", dir: [-1, -1] as Pt }] });
  sc.add("names", Pts, { pts: [] });
  const ask = sc.snap(`Draw a line through P that is ${t.want} to the blue line.`);
  sc.mod("mine", { drawn: true });
  const drawn = sc.snap(t.want === "parallel" ? "It runs the same way as the blue line. They never meet." : "It crosses the blue line.");
  if (t.F) sc.mod("card", { on: true });
  const check = sc.snap(t.want === "parallel" ? "The gap stays the same. They are parallel." : <>The <C>corner checker</C> fits where they cross. They are perpendicular.</>);
  if (t.F) sc.mod("card", { on: false });
  if (t.marks) sc.mod("names", { pts: t.marks.map((m) => ({ p: at(m.cell), name: m.name, dir: [1, -1] as Pt })) });
  const after = sc.snap(t.want === "parallel" ? "Count the squares from P straight to the blue line." : "Where do the lines cross?");
  // Round 2 (C2-13): the help picture shows the strip with no number; the number comes in Show me.
  if (t.gapTo) sc.mod("gap", { on: true, label: undefined });
  const hint = t.gapTo ? sc.snap("Count the squares along the strip.") : after;
  if (t.F) sc.mod("card", { on: true });
  if (t.gapTo) sc.mod("gap", { on: true, label: `${t.gap}` });
  const fit = sc.snap(
    t.want === "parallel" ? (
      <>
        {t.gap} {t.gap === 1 ? "square" : "squares"} from P to the blue line.
      </>
    ) : (
      <>
        They cross at {t.marks?.find((m) => m.cell[0] === t.F?.[0] && m.cell[1] === t.F?.[1])?.name}. The <C>corner checker</C> fits there.
      </>
    )
  );
  return { frames: sc.frames, at: { ask, drawn, check, after, hint, fit } };
}
