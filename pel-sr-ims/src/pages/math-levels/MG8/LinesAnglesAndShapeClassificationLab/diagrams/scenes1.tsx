import type { Pt } from "../../../shared/anim/GeoNodes";
import { pick } from "../../../shared/lib/math";
import { polygonAngleTypes, type AngleType } from "../lib/geometry";
import { ACard, Arc, B, C, Fig, INK, LScene, Pts, RMark, SHAPE, Words, centroid, polar, unitv, type Built } from "./kit";
import { cornerSpots, type Spot } from "./tool";

/*
 * Unit 1 (4.G.1) step-by-step pictures, from the mockup's Unit 1 Watch.
 * Every builder returns its frames and the index of each named step (`at`),
 * so the Watch, the Check (Look here / show-it) and Practice (Show me) can
 * name steps. Angles and the corner checker violet; figures ink.
 */

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

/** Scale grid points into a box (uniform), centered on (cx, cy). */
export function fitGrid(pts: Pt[], cx: number, cy: number, maxW: number, maxH: number): Pt[] {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs) || 1;
  const h = Math.max(...ys) - Math.min(...ys) || 1;
  const k = Math.min(maxW / w, maxH / h);
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const my = (Math.max(...ys) + Math.min(...ys)) / 2;
  return pts.map((p) => [cx + (p[0] - mx) * k, cy + (p[1] - my) * k] as Pt);
}

/** Corner names placed outside a shape. */
export function cornerNames(pts: Pt[], names: string[], ring?: number | number[]): { p: Pt; name: string; dir: Pt; ring?: boolean }[] {
  const c = centroid(pts);
  const rings = ring === undefined ? [] : Array.isArray(ring) ? ring : [ring];
  return pts.map((p, i) => ({ p, name: names[i], dir: unitv(c, p), ring: rings.includes(i) }));
}

export type FigKind = "segment" | "ray" | "line";
export const FIG_NAME: Record<FigKind, string> = { segment: "line segment", ray: "ray", line: "line" };
export const FIG_ENDS: Record<FigKind, number> = { segment: 2, ray: 1, line: 0 };

// ---------------------------------------------------------------------------
// Watch: Segment, ray, line (left of the pair)
// ---------------------------------------------------------------------------

export function segRayLineFrames(): Built<"ask" | "seg" | "ends" | "ray" | "ray1" | "line" | "line0"> {
  const W = 340;
  const H = 190;
  const sc = new LScene(W, H);
  const P: Pt = [115, 110];
  const Q: Pt = [225, 110];
  sc.add("fig", Fig, { a: P, b: Q, drawn: false, arrows: [false, false] as [boolean, boolean] });
  sc.add("pts", Pts, { pts: [{ p: P, name: "P" }, { p: Q, name: "Q" }] });
  const ask = sc.snap("Here are two points, P and Q. A point is one exact spot.");
  sc.mod("fig", { drawn: true });
  const seg = sc.snap(
    <>
      Join them. This is a <B>line segment</B>. It stops at both ends.
    </>
  );
  sc.mod("pts", { pts: [{ p: P, name: "P", ring: true }, { p: Q, name: "Q", ring: true }] });
  const ends = sc.snap(
    <>
      It has 2 <C>endpoints</C>: P and Q.
    </>,
    { work: <>line segment: 2 endpoints</> }
  );
  sc.mod("pts", { pts: [{ p: P, name: "P" }, { p: Q, name: "Q" }] });
  sc.mod("fig", { arrows: [false, true] });
  const ray = sc.snap("Now it keeps going past Q. It never stops. This is a ray.");
  sc.mod("pts", { pts: [{ p: P, name: "P", ring: true }, { p: Q, name: "Q" }] });
  const ray1 = sc.snap(
    <>
      A ray has 1 <C>endpoint</C>. It starts at P.
    </>,
    { work: <>ray: 1 endpoint</> }
  );
  sc.mod("pts", { pts: [{ p: P, name: "P" }, { p: Q, name: "Q" }] });
  sc.mod("fig", { arrows: [true, true] });
  const line = sc.snap("Now it goes on past P too. This is a line.");
  const line0 = sc.snap(
    <>
      A line goes on forever both ways. It has 0 <C>endpoints</C>.
    </>,
    { work: <>line: 0 endpoints</> }
  );
  return { frames: sc.frames, at: { ask, seg, ends, ray, ray1, line, line0 } };
}

// ---------------------------------------------------------------------------
// Watch: What makes an angle (right of the pair)
// ---------------------------------------------------------------------------

export function angleFrames(): Built<"start" | "angle" | "vertex" | "right" | "acute" | "obtuse"> {
  const W = 340;
  const H = 240;
  const sc = new LScene(W, H);
  const V: Pt = [130, 190];
  const p1 = polar(V, 0, 170);
  const p2 = polar(V, -90, 150);
  const acuteP = polar(V, -50, 150);
  const obtuseP = polar(V, -130, 150);
  sc.add("card", ACard, { V, alongPt: p1, towardPt: p2, on: false, fits: true, size: 50 });
  sc.add("arc", Arc, { V, p1, p2, on: false });
  sc.add("r1", Fig, { a: V, b: p1, arrows: [false, true] as [boolean, boolean], ext: 18, drawn: false });
  sc.add("r2", Fig, { a: V, b: p2, arrows: [false, true] as [boolean, boolean], ext: 18, drawn: false, tf: "rotate(0deg)", origin: V });
  sc.add("rm", RMark, { V, p1, p2, on: false });
  sc.add("pts", Pts, { pts: [{ p: V, name: "B", dir: [-1, 0.4] }] });
  const start = sc.snap("Start at one point. Call it B.");
  sc.mod("r1", { drawn: true });
  sc.snap("Draw a ray from B.");
  sc.mod("r2", { drawn: true });
  sc.mod("arc", { on: true });
  const angle = sc.snap(
    <>
      Draw another ray from B. Two rays from one point make an <C>angle</C>.
    </>
  );
  sc.mod("pts", { pts: [{ p: V, name: "B", dir: [-1, 0.4], ring: true }] });
  const vertex = sc.snap(
    <>
      The point where the rays meet is the <C>vertex</C>.
    </>
  );
  sc.mod("pts", { pts: [{ p: V, name: "B", dir: [-1, 0.4] }] });
  sc.mod("card", { on: true, fits: true });
  sc.mod("rm", { on: true });
  const right = sc.snap(
    <>
      Lay the <C>corner checker</C> in it. It is a card with a square corner. It fits. A <C>right angle</C> is a square corner.
    </>,
    { work: <>right angle: the checker fits</> }
  );
  sc.mod("rm", { on: false });
  sc.mod("r2", { tf: "rotate(40deg)" });
  sc.mod("arc", { p2: acuteP });
  sc.mod("card", { fits: false });
  const acute = sc.snap(
    <>
      Turn the ray in. It lands inside the card. The angle is smaller than a right angle. It is <C>acute</C>.
    </>,
    { work: <>acute: smaller than a right angle</> }
  );
  sc.mod("r2", { tf: "rotate(-40deg)" });
  sc.mod("arc", { p2: obtuseP });
  const obtuse = sc.snap(
    <>
      Open it wide. The ray is outside the card. The angle is bigger than a right angle. It is <C>obtuse</C>.
    </>,
    { work: <>obtuse: bigger than a right angle</> }
  );
  return { frames: sc.frames, at: { start, angle, vertex, right, acute, obtuse } };
}

// ---------------------------------------------------------------------------
// Watch tab: Almost a right angle (the near-right trap, decision 3A: 10° off)
// ---------------------------------------------------------------------------

export function nearRightFrames(): Built<"ask" | "gap" | "acute" | "wide"> {
  const W = 340;
  const H = 230;
  const sc = new LScene(W, H);
  const V: Pt = [130, 185];
  const p1 = polar(V, 0, 170);
  const p2 = polar(V, -80, 150);
  const p3 = polar(V, -100, 150);
  sc.add("card", ACard, { V, alongPt: p1, towardPt: p2, on: false, fits: false, size: 60 });
  sc.add("arc", Arc, { V, p1, p2 });
  sc.add("r1", Fig, { a: V, b: p1, arrows: [false, true] as [boolean, boolean], ext: 18 });
  sc.add("r2", Fig, { a: V, b: polar(V, -90, 150), arrows: [false, true] as [boolean, boolean], ext: 18, tf: "rotate(10deg)", origin: V });
  sc.add("pts", Pts, { pts: [{ p: V }] });
  const ask = sc.snap("This angle looks like a square corner. Is it a right angle?");
  sc.mod("card", { on: true });
  const gap = sc.snap(
    <>
      Lay the <C>corner checker</C> in it. There is a gap. It is not a right angle.
    </>
  );
  const acute = sc.snap(
    <>
      Almost square is not a right angle. This one is a little smaller. It is <C>acute</C>.
    </>,
    { work: <>almost square is not a right angle</> }
  );
  sc.mod("r2", { tf: "rotate(-10deg)" });
  sc.mod("arc", { p2: p3 });
  const wide = sc.snap(
    <>
      This one opens a little too wide. The ray is outside the card. It is <C>obtuse</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, gap, acute, wide } };
}

// ---------------------------------------------------------------------------
// Watch tab: Angles inside a shape
// ---------------------------------------------------------------------------

export function shapeAnglesFrames(): Built<"ask" | "check" | "rights" | "obtuse" | "acute"> {
  const W = 340;
  const H = 230;
  const sc = new LScene(W, H);
  const pts: Pt[] = [
    [70, 50],
    [190, 50],
    [270, 185],
    [70, 185],
  ];
  const fits = [true, false, false, true];
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  sc.add("arcB", Arc, { V: pts[1], p1: pts[0], p2: pts[2], on: false, r: 26 });
  sc.add("arcC", Arc, { V: pts[2], p1: pts[1], p2: pts[3], on: false, r: 30 });
  sc.checker("chk", { pts, lit: 0, fits, size: 30 });
  sc.corners("cm", { pts, at: [0, 3], lit: 0 });
  sc.add("pts", Pts, { pts: cornerNames(pts, ["A", "B", "C", "D"]), r: 0, gap: 36 });
  const ask = sc.snap("A shape has angles too. Each corner is an angle.");
  sc.g("chk", { lit: 4, from: 0, lead: 400 });
  const check = sc.snap(
    <>
      Lay the <C>corner checker</C> in each corner: A, B, C, D.
    </>,
    { beats: 4.5 }
  );
  sc.g("chk", { cards: false });
  sc.g("cm", { lit: 2 });
  const rights = sc.snap(
    <>
      It fits at A and D. 2 <C>right angles</C>.
    </>,
    { work: <>2 right angles</> }
  );
  sc.g("chk", { lit: 0 });
  sc.mod("arcB", { on: true });
  const obtuse = sc.snap(
    <>
      The angle at B is bigger than a right angle. It is <C>obtuse</C>.
    </>
  );
  sc.mod("arcB", { on: false });
  sc.mod("arcC", { on: true });
  const acute = sc.snap(
    <>
      The angle at C is smaller than a right angle. It is <C>acute</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, check, rights, obtuse, acute } };
}

// ---------------------------------------------------------------------------
// Check / Practice / Test: one figure (segment, ray or line)
// ---------------------------------------------------------------------------

export const NAME_PAIRS: [string, string][] = [
  ["P", "Q"],
  ["M", "N"],
  ["R", "S"],
  ["X", "Y"],
  ["J", "K"],
  ["E", "F"],
];

export interface FigSpec {
  kind: FigKind;
  names: [string, string];
  deg: number;
  /** A ray: which named point is its endpoint (0 or 1). */
  start: 0 | 1;
}
export const makeFigSpec = (kind: FigKind): FigSpec => ({ kind, names: pick(NAME_PAIRS), deg: pick([0, 0, 20, -20, 35, -35, 90]), start: Math.random() < 0.5 ? 0 : 1 });

/** A figure with its two named points; then its endpoints ringed; then its name. */
export function figureFrames(f: FigSpec): Built<"ask" | "endsDo" | "ends" | "name"> {
  const W = 320;
  const H = 180;
  const sc = new LScene(W, H);
  const c: Pt = [W / 2, H / 2 + 4];
  const a = polar(c, f.deg + 180, 62);
  const b = polar(c, f.deg, 62);
  const arrows: [boolean, boolean] = f.kind === "line" ? [true, true] : f.kind === "ray" ? (f.start === 0 ? [false, true] : [true, false]) : [false, false];
  sc.add("fig", Fig, { a, b, arrows, ext: 46 });
  const dirFor = (): Pt => {
    const u = unitv(a, b);
    const n: Pt = [-u[1], u[0]];
    return n[1] > 0 ? [-n[0], -n[1]] : n;
  };
  const marks = (ringEnds: boolean) => [
    { p: a, name: f.names[0], dir: dirFor(), ring: ringEnds && !arrows[0] },
    { p: b, name: f.names[1], dir: dirFor(), ring: ringEnds && !arrows[1] },
  ];
  sc.add("pts", Pts, { pts: marks(false) });
  const ask = sc.snap("Look at the ends.");
  sc.mod("pts", { pts: marks(true) });
  const endsDo = sc.snap("An arrow means it keeps going. A dot with a ring is an endpoint.");
  const k = FIG_ENDS[f.kind];
  const ends = sc.snap(
    <>
      {k} <C>{k === 1 ? "endpoint" : "endpoints"}</C>.
    </>,
    { work: <>{k} {k === 1 ? "endpoint" : "endpoints"}</> }
  );
  const name = sc.snap(<>{k === 2 ? "It stops at both ends. It is a line segment." : k === 1 ? "It starts at one end and keeps going. It is a ray." : "It keeps going both ways. It is a line."}</>);
  return { frames: sc.frames, at: { ask, endsDo, ends, name } };
}

// ---------------------------------------------------------------------------
// One angle (with the corner checker in help)
// ---------------------------------------------------------------------------

export const kindOfDeg = (deg: number): AngleType => (Math.abs(deg - 90) < 0.5 ? "right" : deg < 90 ? "acute" : "obtuse");

/** Angle sizes by kind (decision 3A: near-right angles are at least 10° off). */
export function angleDegFor(band: "acute" | "right" | "obtuse" | "nearAcute" | "nearObtuse"): number {
  if (band === "right") return 90;
  if (band === "nearAcute") return pick([76, 78, 80]);
  if (band === "nearObtuse") return pick([100, 102, 104]);
  if (band === "acute") return pick([30, 35, 40, 45, 50, 55, 60, 65]);
  return pick([115, 120, 125, 130, 135, 140, 150]);
}

export interface AngleSpecPx {
  deg: number;
  /** Direction of the first ray (degrees, clockwise from the right). */
  base: number;
  /** The second ray opens to the left of the first (counterclockwise on screen) when true. */
  ccw: boolean;
  names?: [string, string, string];
}
export const makeAngleSpec = (deg: number, names?: [string, string, string]): AngleSpecPx => ({ deg, base: pick([0, 0, 0, 180, 15, -15, 30, 200]), ccw: Math.random() < 0.6, names });

function angleRays(s: AngleSpecPx, V: Pt, L: number): { p1: Pt; p2: Pt } {
  const p1 = polar(V, s.base, L);
  const p2 = polar(V, s.base + (s.ccw ? -s.deg : s.deg), L);
  return { p1, p2 };
}

/** A center for the vertex so both rays (and the card) stay on the stage. */
function placeVertex(s: AngleSpecPx, W: number, H: number, L: number): Pt {
  const probe = angleRays(s, [0, 0], L);
  const xs = [0, probe.p1[0], probe.p2[0]];
  const ys = [0, probe.p1[1], probe.p2[1]];
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  return [W / 2 - cx, H / 2 - cy + 4];
}

/** One angle: asked; the corner checker laid in it (help); its kind named. */
export function oneAngleFrames(s: AngleSpecPx, o: { W?: number; H?: number; L?: number } = {}): Built<"ask" | "check" | "kind"> & { spots: Spot[] } {
  const W = o.W ?? 300;
  const H = o.H ?? 210;
  const L = o.L ?? 120;
  const V = placeVertex(s, W, H, L);
  const { p1, p2 } = angleRays(s, V, L);
  const sc = new LScene(W, H);
  const kind = kindOfDeg(s.deg);
  sc.add("card", ACard, { V, alongPt: p1, towardPt: p2, on: false, fits: kind === "right", size: Math.min(58, L * 0.5) });
  sc.add("arc", Arc, { V, p1, p2, r: 28 });
  sc.add("r1", Fig, { a: V, b: p1, arrows: [false, true] as [boolean, boolean], ext: 16 });
  sc.add("r2", Fig, { a: V, b: p2, arrows: [false, true] as [boolean, boolean], ext: 16 });
  sc.add("rm", RMark, { V, p1, p2, on: false });
  sc.add("pts", Pts, { pts: s.names ? [{ p: V, name: s.names[1], dir: unitv(polar(V, s.base + (s.ccw ? -s.deg / 2 : s.deg / 2), 10), V) }, { p: p1, name: s.names[0], dir: [0, -1] as Pt }, { p: p2, name: s.names[2], dir: [0, -1] as Pt }] : [{ p: V }] });
  const ask = sc.snap("Look at the angle.");
  sc.mod("card", { on: true });
  if (kind === "right") sc.mod("rm", { on: true });
  const check = sc.snap(
    kind === "right" ? (
      <>
        The <C>corner checker</C> fits.
      </>
    ) : kind === "acute" ? (
      <>
        The ray lands inside the <C>corner checker</C>.
      </>
    ) : (
      <>
        The ray is outside the <C>corner checker</C>.
      </>
    )
  );
  const k = sc.snap(
    kind === "right" ? (
      <>
        It fits. It is a <C>right angle</C>.
      </>
    ) : kind === "acute" ? (
      <>
        Smaller than a right angle. It is <C>acute</C>.
      </>
    ) : (
      <>
        Bigger than a right angle. It is <C>obtuse</C>.
      </>
    )
  );
  return { frames: sc.frames, at: { ask, check, kind: k }, spots: [{ V, along: p1, toward: p2, size: Math.min(58, L * 0.5) }] };
}

// ---------------------------------------------------------------------------
// Three angles in a row (count the right angles)
// ---------------------------------------------------------------------------

export function threeAnglesFrames(degs: number[], ask?: number): Built<"ask" | "check" | "count" | "one"> & { spots: Spot[] } {
  // Rays 62 px long (round 1, C1-26: 46 px was too small to judge on an iPad).
  const W = 420;
  const H = 168;
  const L = 62;
  const spots: Spot[] = [];
  const sc = new LScene(W, H);
  const specs = degs.map((d, i) => ({ deg: d, base: 0, ccw: true, i }));
  specs.forEach((s) => {
    const cx = 8 + s.i * 140;
    const V: Pt = [cx + (s.deg > 90 ? 58 : 26), 124];
    const p1 = polar(V, 0, L);
    const p2 = polar(V, -s.deg, L);
    spots.push({ V, along: p1, toward: p2, size: 46 });
    sc.add(`card${s.i}`, ACard, { V, alongPt: p1, towardPt: p2, on: false, fits: kindOfDeg(s.deg) === "right", size: 46 });
    sc.add(`arc${s.i}`, Arc, { V, p1, p2, r: 22 });
    sc.add(`a${s.i}`, Fig, { a: V, b: p1, arrows: [false, true] as [boolean, boolean], ext: 12, sw: 3.5 });
    sc.add(`b${s.i}`, Fig, { a: V, b: p2, arrows: [false, true] as [boolean, boolean], ext: 12, sw: 3.5 });
    sc.add(`rm${s.i}`, RMark, { V, p1, p2, on: false, size: 13 });
    sc.add(`n${s.i}`, Words, { x: V[0], y: 156, text: `${s.i + 1}`, size: 20, color: INK });
  });
  const askF = sc.snap("Look at angles 1, 2 and 3.");
  specs.forEach((s) => {
    sc.mod(`card${s.i}`, { on: ask === undefined || ask === s.i });
  });
  const check = sc.snap(
    <>
      Lay the <C>corner checker</C> in {ask === undefined ? "each angle" : `angle ${ask + 1}`}.
    </>
  );
  specs.forEach((s) => {
    sc.mod(`card${s.i}`, { on: true });
    if (kindOfDeg(s.deg) === "right") sc.mod(`rm${s.i}`, { on: true });
  });
  const n = degs.filter((d) => kindOfDeg(d) === "right").length;
  const count = sc.snap(
    <>
      It fits in {n === 0 ? "none of them" : n === 1 ? "1 angle" : `${n} angles`}. {n} <C>{n === 1 ? "right angle" : "right angles"}</C>.
    </>,
    { work: <>{n} right {n === 1 ? "angle" : "angles"}</> }
  );
  return { frames: sc.frames, at: { ask: askF, check, count, one: check }, spots };
}

// ---------------------------------------------------------------------------
// Angles inside a shape (Check / Practice / Test)
// ---------------------------------------------------------------------------

/** A shape with named corners; the corner checker on every corner (help); marks + count; then one corner's arc. */
export function shapeFrames(gridPts: Pt[], o: { target?: number | number[]; W?: number; H?: number } = {}): Built<"ask" | "checkDo" | "rights" | "target"> & { pts: Pt[]; types: AngleType[]; spots: Spot[] } {
  // Round 3 (C3-10): letters 54 px out (as Unit 3), so a ✓ / ✗ never sits on a letter; more room for them.
  const W = o.W ?? 320;
  const H = o.H ?? 240;
  const pts = fitGrid(gridPts, W / 2, H / 2, W - 130, H - 116);
  const types = polygonAngleTypes(gridPts);
  const names = LETTERS_FOR(pts.length);
  const sc = new LScene(W, H);
  const fits = types.map((t) => t === "right");
  const rightAt = types.map((t, i) => (t === "right" ? i : -1)).filter((i) => i >= 0);
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  pts.forEach((V, i) => sc.add(`arc${i}`, Arc, { V, p1: pts[(i - 1 + pts.length) % pts.length], p2: pts[(i + 1) % pts.length], on: false, r: 24 }));
  sc.checker("chk", { pts, lit: 0, fits, size: 26 });
  sc.corners("cm", { pts, at: rightAt, lit: 0 });
  sc.add("pts", Pts, { pts: cornerNames(pts, names), r: 0, gap: 54 });
  const ask = sc.snap("Look at the corners.");
  sc.g("chk", { lit: pts.length, from: 0, lead: 300 });
  const checkDo = sc.snap(
    <>
      The <C>corner checker</C> is in each corner.
    </>,
    { beats: pts.length + 0.5 }
  );
  sc.g("chk", { cards: false });
  sc.g("cm", { lit: rightAt.length });
  const k = rightAt.length;
  const rights = sc.snap(
    <>
      It fits at {k === 0 ? "no corner" : rightAt.map((i) => names[i]).join(" and ")}. {k} <C>{k === 1 ? "right angle" : "right angles"}</C>.
    </>,
    { work: <>{k} right {k === 1 ? "angle" : "angles"}</> }
  );
  let target = rights;
  if (o.target !== undefined) {
    sc.g("chk", { lit: 0 });
    // Round 3 (C3-01): a list of corners of one kind ("The angles at A and C are…").
    const list = Array.isArray(o.target) ? o.target : [o.target];
    list.forEach((i) => sc.mod(`arc${i}`, { on: true }));
    sc.mod("pts", { pts: cornerNames(pts, names, list) });
    const t = types[list[0]];
    const at = list.map((i) => names[i]).join(" and ");
    target = sc.snap(
      list.length > 1 ? (
        <>
          The angles at {at} are {t === "obtuse" ? "bigger than a right angle. They are obtuse" : "smaller than a right angle. They are acute"}.
        </>
      ) : (
        <>
          The angle at {at} is {t === "right" ? "a right angle" : t === "obtuse" ? "bigger than a right angle. It is obtuse" : "smaller than a right angle. It is acute"}.
        </>
      )
    );
  }
  return { frames: sc.frames, at: { ask, checkDo, rights, target }, pts, types, spots: cornerSpots(pts, 40) };
}

export const LETTERS_FOR = (n: number) => ["A", "B", "C", "D", "E"].slice(0, n);

// ---------------------------------------------------------------------------
// A named angle (A, B, C): its 2 rays, then its vertex
// ---------------------------------------------------------------------------

export function namedAngleFrames(s: AngleSpecPx & { names: [string, string, string] }): Built<"ask" | "rays" | "vertex"> {
  const W = 300;
  const H = 210;
  const L = 120;
  const V = placeVertex(s, W, H, L);
  const { p1, p2 } = angleRays(s, V, L);
  const sc = new LScene(W, H);
  const out = unitv(polar(V, s.base + (s.ccw ? -s.deg / 2 : s.deg / 2), 10), V);
  const marks = (ring: boolean) => [
    { p: V, name: s.names[1], dir: out, ring },
    { p: polar(V, s.base, L * 0.62), name: s.names[0], dir: [0, -1] as Pt },
    { p: polar(V, s.base + (s.ccw ? -s.deg : s.deg), L * 0.62), name: s.names[2], dir: [0, -1] as Pt },
  ];
  sc.add("arc", Arc, { V, p1, p2, r: 26 });
  sc.add("r1", Fig, { a: V, b: p1, arrows: [false, true] as [boolean, boolean], ext: 16 });
  sc.add("r2", Fig, { a: V, b: p2, arrows: [false, true] as [boolean, boolean], ext: 16 });
  sc.add("pts", Pts, { pts: marks(false) });
  const ask = sc.snap("Look at the figure.");
  sc.mod("r1", { color: VIOLET_RAY });
  sc.mod("r2", { color: VIOLET_RAY });
  // Round 3 (C3-06): this step does not name the vertex (the next step asks for it).
  const rays = sc.snap(
    <>
      2 rays start at the same point. They make an <C>angle</C>.
    </>
  );
  sc.mod("pts", { pts: marks(true) });
  const vertex = sc.snap(
    <>
      The rays meet at {s.names[1]}. {s.names[1]} is the <C>vertex</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, rays, vertex } };
}
const VIOLET_RAY = "var(--qc, #7b4fd8)";
