import { useMemo, useState, type ReactNode } from "react";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { lineRelation, quadBestName, quadInfo, sideVec, type QuadCategory } from "../lib/geometry";
import { C, Seg, INK, LScene, ORANGE, PMarks, Pts, SHAPE, SqGrid, VIOLET, BLUE, GREEN, Say, Words, centroid, mid, unitv, type Built } from "./kit";
import { cornerNames, fitGrid } from "./scenes1";
import { cornerSpots, sideSpots, type SideSpot, type Spot } from "./tool";

// ============================================================================
// Unit 4 pictures. The MG7 rings grow (decision 7A): Quadrilaterals ⊃
// Trapezoids ⊃ Parallelograms ⊃ Rectangles and Rhombuses, squares where
// those two overlap. Trapezoid = at least 1 pair of parallel sides
// (decision 6A), so every parallelogram is a trapezoid too.
// ============================================================================

export type Best = QuadCategory | "quadrilateral";
export const BEST_WORD: Record<Best, string> = { quadrilateral: "quadrilateral", trapezoid: "trapezoid", parallelogram: "parallelogram", rectangle: "rectangle", rhombus: "rhombus", square: "square" };
export const PLURAL: Record<Best, string> = { quadrilateral: "quadrilaterals", trapezoid: "trapezoids", parallelogram: "parallelograms", rectangle: "rectangles", rhombus: "rhombuses", square: "squares" };
/** Each kind's ring, by the name written on the picture (round 1, E1-21). Squares sit where 2 rings overlap. */
export const RING_NAME: Record<Best, string> = { quadrilateral: "Quadrilaterals", trapezoid: "Trapezoids", parallelogram: "Parallelograms", rectangle: "Rectangles", rhombus: "Rhombuses", square: "Squares" };

// ---------------------------------------------------------------------------
// One quadrilateral: parallel pairs, right angles, sides, its name
// ---------------------------------------------------------------------------

export const QW = 330;
export const QH = 240;
const NAMES = ["A", "B", "C", "D"];

export function parallelPairs(pts: Pt[]): [number, number][] {
  const out: [number, number][] = [];
  for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) if (lineRelation(sideVec(pts, a), sideVec(pts, b)) === "parallel") out.push([a, b]);
  return out;
}

export const bestSay = (b: Best): ReactNode =>
  b === "quadrilateral" ? (
    <>No parallel sides. It is just a <C>quadrilateral</C>.</>
  ) : b === "trapezoid" ? (
    <>1 pair of parallel sides: a <C>trapezoid</C>.</>
  ) : b === "parallelogram" ? (
    <>2 pairs, no right angles, sides not all the same: a <C>parallelogram</C>.</>
  ) : b === "rectangle" ? (
    <>2 pairs and 4 right angles: a <C>rectangle</C>.</>
  ) : b === "rhombus" ? (
    <>2 pairs and 4 sides the same length: a <C>rhombus</C>.</>
  ) : (
    <>4 right angles and 4 sides the same: a <C>square</C>.</>
  );

/**
 * Grid points to pixels on a whole-square grid (round 1, C1-08: the shape sits
 * on the square grid, so sides along the grid can be counted).
 */
export function onGrid(g: Pt[], cx: number, cy: number, maxW: number, maxH: number) {
  const xs = g.map((p) => p[0]);
  const ys = g.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const w = Math.max(...xs) - minX || 1;
  const h = Math.max(...ys) - minY || 1;
  const k = Math.min(maxW / w, maxH / h);
  const x0 = cx - (w * k) / 2;
  const y0 = cy - (h * k) / 2;
  return { pts: g.map((p) => [x0 + (p[0] - minX) * k, y0 + (p[1] - minY) * k] as Pt), x0, y0, k, w, h };
}

function putQuad(sc: LScene, gridPts: Pt[], cx = QW / 2, cy = QH / 2, o: { labels?: boolean } = {}) {
  // Room for the corner letters (36 px out) and the written-on lengths on every side (round 1).
  const fit = onGrid(gridPts, cx, cy, QW - 130, QH - 100);
  const pts = fit.pts;
  const q = quadInfo(gridPts);
  // One grid square past the shape on every side, so a shape on the grid lines still shows its grid.
  sc.add("grid", SqGrid, { x0: fit.x0 - fit.k, y0: fit.y0 - fit.k, cols: fit.w + 2, rows: fit.h + 2, s: fit.k, on: !o.labels });
  const pairs = parallelPairs(gridPts);
  const seg = (k: number): [Pt, Pt] => [pts[k], pts[(k + 1) % 4]];
  const rights = [0, 1, 2, 3].filter((i) => {
    const a = sideVec(gridPts, (i + 3) % 4);
    const b = sideVec(gridPts, i);
    return a[0] * b[0] + a[1] * b[1] === 0;
  });
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  sc.add("pm1", PMarks, { segs: pairs[0] ? [seg(pairs[0][0]), seg(pairs[0][1])] : [], n: 1, on: false });
  sc.add("pm2", PMarks, { segs: pairs[1] ? [seg(pairs[1][0]), seg(pairs[1][1])] : [], n: 2, on: false });
  sc.checker("chk", { pts, lit: 0, fits: [0, 1, 2, 3].map((i) => rights.includes(i)), size: 24 });
  sc.corners("cm", { pts, at: rights, lit: 0 });
  sc.ticks("tk", { pts, at: q.allSidesEqual ? [0, 1, 2, 3] : [], lit: 0, color: ORANGE });
  // The side strip: as long as side AB, laid along each side (✓ where the side is as long).
  const sideLen = (i: number) => Math.hypot(pts[(i + 1) % 4][0] - pts[i][0], pts[(i + 1) % 4][1] - pts[i][1]);
  sc.strip("st", { pts, lit: 0, fits: [0, 1, 2, 3].map((i) => q.sideSq[i] === q.sideSq[0]), len: sideLen(0) });
  sc.add("pts", Pts, { pts: cornerNames(pts, NAMES), r: 0, gap: 36 });
  // Side lengths (Tests that ask about side lengths, round 1, C1-08): whole numbers only.
  const c = centroid(pts);
  [0, 1, 2, 3].forEach((i) => {
    const m = mid(pts[i], pts[(i + 1) % 4]);
    const u = unitv(c, m);
    const len = Math.sqrt(q.sideSq[i]);
    sc.add(`lab${i}`, Words, { x: m[0] + u[0] * 26, y: m[1] + u[1] * 24 + 6, text: `${Math.round(len)} cm`, size: 17, on: !!o.labels });
  });
  return { pts, q, pairs, rights };
}

/**
 * at.ask; at.pairs (parallel marks); at.check / at.rights (corner checker,
 * marks); at.strip (the side strip on each side, round 1, C1-08); at.sides
 * (ticks if all 4 the same); at.name. `labels`: side lengths written on (no
 * grid). `spots`: the corners, for the checker tool.
 */
export function quadFrames(gridPts: Pt[], o: { labels?: boolean } = {}): Built<"ask" | "pairs" | "check" | "rights" | "strip" | "sides" | "name"> & { spots: Spot[]; sides: SideSpot[] } {
  const sc = new LScene(QW, QH);
  const p = putQuad(sc, gridPts, QW / 2, QH / 2, o);
  const ask = sc.snap("Look at the shape.");
  const k = p.pairs.length;
  sc.mod("pm1", { on: true }).mod("pm2", { on: true });
  const pairs = sc.snap(k === 0 ? "No sides are parallel. 0 pairs." : `${k} ${k === 1 ? "pair" : "pairs"} of parallel sides. Matching arrows show each pair.`, { work: `${k} ${k === 1 ? "pair" : "pairs"}` });
  sc.g("chk", { lit: 4, from: 0, lead: 300 });
  const check = sc.snap(
    <>
      The <C>corner checker</C> in each corner.
    </>,
    { beats: 4.5 }
  );
  sc.g("chk", { cards: false });
  sc.g("cm", { lit: p.rights.length });
  const r = p.rights.length;
  const rights = sc.snap(`${r} right ${r === 1 ? "angle" : "angles"}.`, { work: `${r} right ${r === 1 ? "angle" : "angles"}` });
  // Round 2 (C2-19): the strip frames show only the strip (no checker ✓ / ✗, no right-angle marks, no arrows).
  sc.g("chk", { lit: 0 });
  sc.g("cm", { lit: 0 });
  sc.mod("pm1", { on: false }).mod("pm2", { on: false });
  sc.g("st", { lit: 4, from: 0, lead: 300 });
  const strip = sc.snap(
    <>
      Lay the <C>side strip</C> along each side. It is as long as side <Seg n="AB" />.
    </>,
    { beats: 4.5 }
  );
  sc.g("st", { lit: 0 });
  sc.g("tk", { lit: p.q.allSidesEqual ? 4 : 0 });
  const sides = sc.snap(p.q.allSidesEqual ? "It matches every side. All 4 sides are the same length. They get the same mark." : "It does not match every side. The 4 sides are not all the same length.");
  const name = sc.snap(bestSay(quadBestName(gridPts)));
  return { frames: sc.frames, at: { ask, pairs, check, rights, strip, sides, name }, spots: cornerSpots(p.pts, 34), sides: sideSpots(p.pts) };
}

/** A quadrilateral's tap targets, corners and sides, for fitTaps (round 3, C3-04: a short side's strip circle must not sit on a corner's circle). */
export const quadTaps = (q: { pts: Pt[] }) => {
  const f = quadFrames(q.pts);
  return { spots: f.spots, sides: f.sides };
};

/** Watch: count parallel pairs: 0 (just a quadrilateral), 1 (trapezoid), 2 (parallelogram). */
export const PAIRS_WATCH: Pt[][] = [
  [
    [0, 1],
    [3, 0],
    [6, 2],
    [2, 4],
  ],
  [
    [0, 0],
    [5, 0],
    [5, 4],
    [1, 4],
  ],
  [
    [2, 0],
    [7, 0],
    [5, 4],
    [0, 4],
  ],
];
export function pairsWatchFrames(): Built<"start" | "none" | "one" | "check" | "rights" | "two" | "also"> {
  const sc = new LScene(QW, QH);
  const at: number[] = [];
  let rightsAt = 0;
  let checkAt = 0;
  let start = 0;
  PAIRS_WATCH.forEach((g, i) => {
    const p = putQuad(sc, g);
    const first = sc.snap(i === 0 ? "Count the pairs of parallel sides." : "Another shape.");
    if (i === 0) start = first;
    sc.mod("pm1", { on: true }).mod("pm2", { on: true });
    const k = p.pairs.length;
    at.push(sc.snap(k === 0 ? <>0 pairs. It is just a <C>quadrilateral</C>.</> : k === 1 ? <>1 pair. It is a <C>trapezoid</C>.</> : <>2 pairs. It is a <C>parallelogram</C>.</>, { work: `${k} ${k === 1 ? "pair" : "pairs"}` }));
    if (i === 1) {
      // Round 1 (C1-14): check the corners of a 4-sided shape too.
      sc.g("chk", { lit: 4, from: 0, lead: 300 });
      checkAt = sc.snap(
        <>
          Now lay the <C>corner checker</C> in each corner.
        </>,
        { beats: 4.5 }
      );
      sc.g("chk", { cards: false });
      sc.g("cm", { lit: p.rights.length });
      rightsAt = sc.snap(
        <>
          It fits at {p.rights.map((r) => NAMES[r]).join(" and ")}. {p.rights.length} <C>right angles</C>.
        </>,
        { work: `${p.rights.length} right angles` }
      );
    }
  });
  const also = sc.snap(
    <>
      A trapezoid has at least 1 pair. This one has 2, so it is a <C>trapezoid</C> too.
    </>
  );
  // at.start / at.check: method steps (round 3, C3-01: Check Look-heres open these, not a result step).
  return { frames: sc.frames, at: { start, none: at[0], one: at[1], check: checkAt, rights: rightsAt, two: at[2], also } };
}

// ---------------------------------------------------------------------------
// The rings
// ---------------------------------------------------------------------------

export const RW = 468;
export const RH = 328;
type Ring = { cx: number; cy: number; rx: number; ry: number };
export const RINGS: Record<"quad" | "trap" | "para" | "rect" | "rh", Ring> = {
  quad: { cx: 234, cy: 168, rx: 228, ry: 156 },
  trap: { cx: 257, cy: 181, rx: 191, ry: 133 },
  para: { cx: 277, cy: 193, rx: 156, ry: 108 },
  rect: { cx: 234, cy: 211, rx: 66, ry: 66 },
  rh: { cx: 320, cy: 211, rx: 66, ry: 66 },
};
const RING_COLOR = { quad: INK, trap: GREEN, para: BLUE, rect: VIOLET, rh: ORANGE };
/** Label text, x, baseline y (checked by hand to sit between each ring and the next one in). */
const RING_LABEL: Record<keyof typeof RINGS, [string, number, number]> = {
  quad: ["Quadrilaterals", 234, 38],
  trap: ["Trapezoids", 257, 74],
  para: ["Parallelograms", 277, 108],
  rect: ["Rectangles", 215, 138],
  rh: ["Rhombuses", 338, 138],
};
export const SLOT: Record<Best, Pt> = {
  quadrilateral: [36, 168],
  trapezoid: [94, 190],
  parallelogram: [146, 212],
  rectangle: [205, 222],
  rhombus: [349, 222],
  square: [277, 211],
};
const SLOT_SIZE: Record<Best, number> = { quadrilateral: 40, trapezoid: 40, parallelogram: 32, rectangle: 40, rhombus: 40, square: 30 };
const ellipseD = (r: Ring) => `M ${r.cx - r.rx} ${r.cy} a ${r.rx} ${r.ry} 0 1 0 ${2 * r.rx} 0 a ${r.rx} ${r.ry} 0 1 0 ${-2 * r.rx} 0 Z`;
export const inRing = (r: Ring, p: Pt) => ((p[0] - r.cx) / r.rx) ** 2 + ((p[1] - r.cy) / r.ry) ** 2 <= 1;

/** The region a point falls in (the smallest ring), or null outside. */
export function regionAt(p: Pt): Best | null {
  const R = RINGS;
  const r = inRing(R.rect, p);
  const h = inRing(R.rh, p);
  if (r && h) return "square";
  if (r) return "rectangle";
  if (h) return "rhombus";
  if (inRing(R.para, p)) return "parallelogram";
  if (inRing(R.trap, p)) return "trapezoid";
  if (inRing(R.quad, p)) return "quadrilateral";
  return null;
}

function drawRings(sc: LScene, show: (keyof typeof RINGS)[], lit?: (keyof typeof RINGS)[]) {
  (Object.keys(RINGS) as (keyof typeof RINGS)[]).forEach((k) => {
    const on = show.includes(k);
    const dim = lit && !lit.includes(k);
    sc.shape(`r_${k}`, { d: ellipseD(RINGS[k]), fill: "none", stroke: RING_COLOR[k], sw: lit && !dim ? 5 : 3, op: on ? (dim ? 0.35 : 1) : 0 });
    const [t, x, y] = RING_LABEL[k];
    sc.label(`l_${k}`, x, y - 16, <Say size={20} color={RING_COLOR[k]}>{t}</Say>, { hide: !on });
  });
}

/** A small copy of a shape at its slot. */
export const iconAt = (g: Pt[], at: Pt, size = 40): Pt[] => fitGrid(g, at[0], at[1], size, size);
const iconOf = (b: Best) => iconAt(ICONS[b], SLOT[b], SLOT_SIZE[b]);

export const ICONS: Record<Best, Pt[]> = {
  quadrilateral: PAIRS_WATCH[0],
  trapezoid: PAIRS_WATCH[1],
  parallelogram: PAIRS_WATCH[2],
  rectangle: [
    [0, 0],
    [6, 0],
    [6, 3],
    [0, 3],
  ],
  rhombus: [
    [0, 0],
    [5, 0],
    [8, 4],
    [3, 4],
  ],
  square: [
    [0, 0],
    [4, 0],
    [4, 4],
    [0, 4],
  ],
};
const RING_ORDER: [keyof typeof RINGS, Best, ReactNode][] = [
  ["quad", "quadrilateral", <>Every 4-sided shape is in the <C>Quadrilaterals</C> ring.</>],
  ["trap", "trapezoid", <>At least 1 pair of parallel sides: the <C>Trapezoids</C> ring.</>],
  ["para", "parallelogram", <>2 pairs of parallel sides: the <C>Parallelograms</C> ring, inside the Trapezoids ring.</>],
  ["rect", "rectangle", <>4 right angles: the <C>Rectangles</C> ring.</>],
  ["rh", "rhombus", <>4 sides the same length: the <C>Rhombuses</C> ring.</>],
];

/** Watch: the rings grow one at a time, a shape in each; then a square goes where they overlap. */
export function ringsFrames(): Built<"quad" | "trap" | "para" | "rect" | "rh" | "square" | "inside"> {
  const sc = new LScene(RW, RH);
  drawRings(sc, []);
  (Object.keys(ICONS) as Best[]).forEach((b) => sc.shape(`i_${b}`, { pts: iconOf(b), fill: SHAPE, stroke: INK, op: 0 }));
  const at: number[] = [];
  const shown: (keyof typeof RINGS)[] = [];
  RING_ORDER.forEach(([k, b, say]) => {
    shown.push(k);
    drawRings(sc, shown);
    sc.g(`i_${b}`, { op: 1 });
    at.push(sc.snap(say));
  });
  sc.g("i_square", { op: 1 });
  const square = sc.snap(
    <>
      A square has both: it goes where the Rectangles and Rhombuses rings overlap.
    </>
  );
  drawRings(sc, shown, ["trap", "para"]);
  const inside = sc.snap(
    <>
      The Parallelograms ring is inside the Trapezoids ring. Every parallelogram is a <C>trapezoid</C> too.
    </>
  );
  return { frames: sc.frames, at: { quad: at[0], trap: at[1], para: at[2], rect: at[3], rh: at[4], square, inside } };
}

const RING_OF: Record<Best, keyof typeof RINGS> = { quadrilateral: "quad", trapezoid: "trap", parallelogram: "para", rectangle: "rect", rhombus: "rh", square: "rect" };

/** "Is every SUB a SUPER?": the rings, SUB's shape in its place; then SUB's ring and SUPER's ring lit. */
export function everyFrames(sub: Best, sup: Best): Built<"ask" | "lit"> {
  const sc = new LScene(RW, RH);
  const all = Object.keys(RINGS) as (keyof typeof RINGS)[];
  drawRings(sc, all);
  sc.shape("icon", { pts: iconOf(sub), fill: SHAPE, stroke: INK });
  const ask = sc.snap("Find each ring.");
  const lit: (keyof typeof RINGS)[] = sub === "square" ? ["rect", "rh", RING_OF[sup]] : [RING_OF[sub], RING_OF[sup]];
  drawRings(sc, all, lit);
  const yes = isEvery(sub, sup);
  const lit2 = sc.snap(
    yes ? (
      sub === "square" ? (
        <>
          Squares sit inside the {RING_NAME[sup]} ring. Every square is a {sup}.
        </>
      ) : (
        <>
          The {RING_NAME[sub]} ring is inside the {RING_NAME[sup]} ring. Every {sub} is a {sup}.
        </>
      )
    ) : sup === "square" ? (
      <>
        Squares are only where the Rectangles and Rhombuses rings overlap. Not every {sub} is a square.
      </>
    ) : (
      <>
        Part of the {RING_NAME[sub]} ring is outside the {RING_NAME[sup]} ring. Not every {sub} is a {sup}.
      </>
    )
  );
  return { frames: sc.frames, at: { ask, lit: lit2 } };
}

/** Is every SUB a SUPER? (the rings' nesting). */
export function isEvery(sub: Best, sup: Best): boolean {
  const parents: Record<Best, Best[]> = {
    quadrilateral: ["quadrilateral"],
    trapezoid: ["trapezoid", "quadrilateral"],
    parallelogram: ["parallelogram", "trapezoid", "quadrilateral"],
    rectangle: ["rectangle", "parallelogram", "trapezoid", "quadrilateral"],
    rhombus: ["rhombus", "parallelogram", "trapezoid", "quadrilateral"],
    square: ["square", "rectangle", "rhombus", "parallelogram", "trapezoid", "quadrilateral"],
  };
  return parents[sub].includes(sup);
}

// ---------------------------------------------------------------------------
// Now you try (decision 11A): sort shapes into the rings
// ---------------------------------------------------------------------------

const SORT: Best[] = ["rhombus", "trapezoid", "square", "quadrilateral", "rectangle", "parallelogram"];

export function RingSort4() {
  const [placed, setPlaced] = useState<Best[]>([]);
  const [msg, setMsg] = useState<ReactNode>(null);
  const next = SORT.find((b) => !placed.includes(b));
  const big = useMemo(() => (next ? fitGrid(ICONS[next], 60, 50, 90, 70) : []), [next]);
  const tap = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!next) return;
    const svg = e.currentTarget;
    const r = svg.getBoundingClientRect();
    const p: Pt = [((e.clientX - r.left) / r.width) * RW, ((e.clientY - r.top) / r.height) * RH];
    const got = regionAt(p);
    if (got === next) {
      setPlaced([...placed, next]);
      setMsg(<>Yes! {bestSay(next)}</>);
    } else if (got && isEvery(next, got)) setMsg(`It is a ${got}. A smaller ring fits it. Find the smallest ring.`);
    else setMsg(got ? `Not that ring. Check its parallel sides, right angles and side lengths.` : "Tap inside a ring.");
  };
  return (
    <div {...lookHereSpot("u4-try")} className="lasc-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        {next ? "Now you try. Tap the smallest ring this shape fits in." : "You sorted all 6 shapes!"}
      </ReadAloud>
      {next && (
        <svg viewBox="0 0 120 100" className="lasc-sortshape" role="img" aria-label="The shape to sort">
          <polygon points={big.map((q) => q.join(",")).join(" ")} style={{ fill: SHAPE, stroke: INK, strokeWidth: 3 }} />
        </svg>
      )}
      <svg viewBox={`0 0 ${RW} ${RH}`} className="lasc-rings" role="img" aria-label="The rings: Quadrilaterals, Trapezoids, Parallelograms, Rectangles and Rhombuses" onClick={tap}>
        {(Object.keys(RINGS) as (keyof typeof RINGS)[]).map((k) => {
          const [t, x, y] = RING_LABEL[k];
          return (
            <g key={k}>
              <path d={ellipseD(RINGS[k])} style={{ fill: "rgba(0,0,0,0.001)", stroke: RING_COLOR[k], strokeWidth: 3 }} />
              <text x={x} y={y} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: RING_COLOR[k] }}>
                {t}
              </text>
            </g>
          );
        })}
        {placed.map((b) => (
          <polygon key={b} points={iconOf(b).map((q) => q.join(",")).join(" ")} style={{ fill: SHAPE, stroke: INK, strokeWidth: 2.5, pointerEvents: "none" }} />
        ))}
      </svg>
      {msg && (
        <ReadAloud as="p" className="feedback" role="status" style={{ margin: 0 }}>
          {msg}
        </ReadAloud>
      )}
    </div>
  );
}

