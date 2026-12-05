import type { ReactNode } from "react";
import { GeoScene, type Pt } from "../../../shared/anim/GeoNodes";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { A, B, C, BLUE, BLUE_SOFT, INK, ORANGE, PAPER, VIOLET, Say, dotPath, fitPts, rectPts, type ShapeName } from "./ses";

/*
 * Unit 1 (2.G.1) step-by-step pictures, from the approved mockup. Every
 * builder returns its frames and the index of each named step (`at`), so the
 * Watch, the Check (Look here / show-it) and Practice (Show me) name steps.
 * Sides orange, angles violet, faces blue (decision 5). "angle" (decision 1):
 * the first Watch example says once "A corner is called an angle."
 */

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

const nums = (n: number) => Array.from({ length: n }, (_, i) => i + 1).join(", ");

/**
 * "Same length" tick marks (round 2, SHC2-04): one short mark across the middle
 * of every side, hidden until `op: 1` is set on each `${id}${i}`.
 */
function tickMarks(sc: GeoScene, id: string, p: Pt[], len = 9) {
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length];
    const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / d) * len;
    const ny = ((b[0] - a[0]) / d) * len;
    sc.line(`${id}${i}`, { a: [m[0] - nx, m[1] - ny], b: [m[0] + nx, m[1] + ny], color: INK, sw: 3.5, op: 0 });
  });
}
const showTicks = (sc: GeoScene, id: string, n: number, delay = 0) => {
  for (let i = 0; i < n; i++) sc.g(`${id}${i}`, { op: 1, delay: delay + i * 350 });
};

/** "Count to name it": a lopsided, turned pentagon; count sides, then angles; turn it and grow it. */
export function countToNameFrames(): Built<"ask" | "dot" | "sides" | "angle" | "angles" | "name" | "turn"> {
  const W = 350;
  const H = 250;
  const sc = new GeoScene(W, H);
  const pts: Pt[] = [
    [120, 38],
    [205, 92],
    [182, 192],
    [72, 206],
    [48, 104],
  ];
  const o: Pt = [126, 126];
  const tf0 = "rotate(0deg) scale(1)";
  sc.shape("shape", { pts, fill: PAPER, tf: tf0, origin: o });
  sc.sides("sides", { pts, lit: 0, tf: tf0, origin: o });
  sc.angles("ang", { pts, lit: 0, tf: tf0, origin: o });
  sc.shape("dot", { d: dotPath(pts[0][0], pts[0][1]), fill: INK, stroke: "none", op: 0, tf: tf0, origin: o });
  sc.label("name", 292, 112, <Say size={22}>pentagon</Say>, { hide: true });
  const ask = sc.snap("Here is a shape. What is it? Count to find out.");
  sc.g("dot", { op: 1 });
  const dot = sc.snap("Start at the dot. Go around once.");
  sc.g("sides", { lit: 5, from: 0, lead: 900 });
  const sides = sc.snap(
    <>
      Count the <B>sides</B>: {nums(5)}.
    </>,
    { work: <>5 <B>sides</B></> }
  );
  sc.g("ang", { lit: 1, nums: false, ring: 0 });
  const angle = sc.snap(
    <>
      A corner is called an <C>angle</C>.
    </>
  );
  sc.g("ang", { lit: 5, from: 1, nums: true, ring: undefined, lead: 900 });
  const angles = sc.snap(
    <>
      Count the <C>angles</C>: {nums(5)}.
    </>,
    { work: <>5 <C>angles</C></> }
  );
  sc.set("name", { hide: false });
  const name = sc.snap(
    <>
      5 <B>sides</B> and 5 <C>angles</C>. It is a pentagon.
    </>
  );
  const tf1 = "rotate(40deg) scale(1.12)";
  sc.g("shape", { tf: tf1 }).g("sides", { tf: tf1, nums: false }).g("ang", { tf: tf1, nums: false }).g("dot", { tf: tf1 });
  const turn = sc.snap("Turn it and make it bigger. It is still a pentagon.");
  return { frames: sc.frames, at: { ask, dot, sides, angle, angles, name, turn } };
}

/** "Does it look like one?": a neat hexagon, then a dented hexagon; the angle that points in counts too. */
export function lookLikeFrames(): Built<"neat" | "other" | "sides" | "angles" | "pointsIn" | "name" | "rule"> {
  const W = 350;
  const H = 245;
  const sc = new GeoScene(W, H);
  const L: Pt[] = Array.from({ length: 6 }, (_, k) => {
    const a = ((-90 + 60 * k) * Math.PI) / 180;
    return [Math.round(88 + 62 * Math.cos(a)), Math.round(112 + 62 * Math.sin(a))] as Pt;
  });
  const R: Pt[] = [
    [200, 58],
    [262, 58],
    [326, 116],
    [262, 174],
    [200, 174],
    [244, 116],
  ];
  sc.shape("L", { pts: L, fill: PAPER });
  sc.sides("Ls", { pts: L, lit: 0, faint: true });
  sc.angles("La", { pts: L, lit: 0, faint: true, r: 13 });
  sc.label("nL", 88, 210, <Say size={19}>hexagon</Say>);
  sc.shape("R", { pts: R, fill: PAPER, op: 0 });
  sc.sides("Rs", { pts: R, lit: 0 });
  sc.angles("Ra", { pts: R, lit: 0, r: 13 });
  sc.shape("dot", { d: dotPath(R[0][0], R[0][1], 6), fill: INK, stroke: "none", op: 0 });
  sc.label("nR", 265, 210, <Say size={19}>hexagon too</Say>, { hide: true });
  const neat = sc.snap(
    <>
      This is a hexagon. It has 6 <B>sides</B> and 6 <C>angles</C>.
    </>
  );
  sc.g("R", { op: 1 });
  const other = sc.snap("This shape looks different. What is it?");
  sc.g("dot", { op: 1 }).g("Rs", { lit: 6, from: 0, lead: 1500 });
  const sides = sc.snap(
    <>
      Start at the dot. Count the <B>sides</B>: {nums(6)}.
    </>,
    { work: <>6 <B>sides</B></> }
  );
  sc.g("Ra", { lit: 6, from: 0, lead: 900 });
  const angles = sc.snap(
    <>
      Count the <C>angles</C>: {nums(6)}.
    </>,
    { work: <>6 <C>angles</C></> }
  );
  sc.g("Ra", { ring: 5 });
  const pointsIn = sc.snap(
    <>
      This <C>angle</C> points in. It counts too.
    </>
  );
  sc.g("Ra", { ring: undefined });
  sc.set("nR", { hide: false });
  const name = sc.snap(
    <>
      6 <B>sides</B> and 6 <C>angles</C>. It is a hexagon too.
    </>
  );
  const rule = sc.snap("The count tells the name, not the look.");
  return { frames: sc.frames, at: { neat, other, sides, angles, pointsIn, name, rule } };
}

// ---------------------------------------------------------------------------
// The cube (decision 8: faces counted 1 to 6, one at a time, in pairs order)
// ---------------------------------------------------------------------------

const FACES: Record<"front" | "back" | "top" | "bottom" | "left" | "right", Pt[]> = {
  front: [
    [60, 90],
    [150, 90],
    [150, 180],
    [60, 180],
  ],
  back: [
    [105, 55],
    [195, 55],
    [195, 145],
    [105, 145],
  ],
  top: [
    [60, 90],
    [150, 90],
    [195, 55],
    [105, 55],
  ],
  bottom: [
    [60, 180],
    [150, 180],
    [195, 145],
    [105, 145],
  ],
  left: [
    [60, 90],
    [105, 55],
    [105, 145],
    [60, 180],
  ],
  right: [
    [150, 90],
    [195, 55],
    [195, 145],
    [150, 180],
  ],
};
export type Face = keyof typeof FACES;
export const FACE_ORDER: Face[] = ["front", "back", "top", "bottom", "left", "right"];
const HIDDEN: Face[] = ["back", "bottom", "left"];
const PAIRS: [Face, Face][] = [
  ["front", "back"],
  ["top", "bottom"],
  ["left", "right"],
];
const TILE = 28;
const tileXY = (i: number): Pt => [250 + (i % 5) * 34, 62 + Math.floor(i / 5) * 34];
const center = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];

function cubeBase(sc: GeoScene) {
  for (const k of ["front", "top", "right"] as Face[]) sc.shape(`f_${k}`, { pts: FACES[k], fill: PAPER, sw: 2.5 });
  // Faces you can't see: dashed, drawn on top (like hidden edges in a book picture).
  for (const k of HIDDEN) sc.shape(`f_${k}`, { pts: FACES[k], fill: "rgba(0,0,0,0)", stroke: "#94a3b8", sw: 2, dash: "6 5" });
}

/**
 * The faces counted ON in "How many more faces?" (round 2, SHC2-01): their own
 * color, numbered from 1. Violet, like the answer box (tone c); no angles are
 * on a cube picture, and its hint already rings the faces you can't see in violet.
 */
const MORE = VIOLET;
const MORE_SOFT = "rgba(138,79,216,.22)";

const lightFace = (sc: GeoScene, k: Face, delay = 0, more = false) =>
  sc.g(
    `f_${k}`,
    more
      ? { fill: HIDDEN.includes(k) ? "rgba(138,79,216,.14)" : MORE_SOFT, stroke: MORE, sw: 3, delay }
      : HIDDEN.includes(k)
        ? { fill: "rgba(49,87,213,.18)", stroke: BLUE, sw: 3, delay }
        : { fill: BLUE_SOFT, stroke: BLUE, sw: 3, delay }
  );

/**
 * A numbered tile that flies from face `k` to its place in the row (rows of 5).
 * `more`: a counted-on face, violet, numbered `num`. `at`: its place in the rows
 * (default `i`); the "more" tiles start their own row (round 3, SHC3-02).
 */
function tile(sc: GeoScene, i: number, k: Face, more = false, num = i + 1, at = i) {
  const [sx, sy] = tileXY(at);
  const [cx, cy] = center(FACES[k]);
  sc.shape(`q${i}`, { pts: rectPts(sx, sy, TILE, TILE), fill: more ? MORE_SOFT : BLUE_SOFT, stroke: more ? MORE : BLUE, sw: 2.5, op: 0, tf: `translate(${cx - TILE / 2 - sx}px, ${cy - TILE / 2 - sy}px)` });
  sc.label(`qt${i}`, sx + TILE / 2, sy + 5, <Say size={15} color={more ? MORE : BLUE}>{num}</Say>, { hide: true });
}

/** "A cube": faces lit and counted 1 to 6 in pairs; each face flies out to a row of 5 and 1 more. */
export function cubeFrames(): Built<"cube" | "faces" | "fb" | "tb" | "lr" | "all"> {
  const sc = new GeoScene(420, 230);
  cubeBase(sc);
  FACE_ORDER.forEach((k, i) => tile(sc, i, k));
  sc.shape("row", { pts: rectPts(243, 52, 176, 78), fill: "none", stroke: VIOLET, sw: 2.5, dash: "6 4", op: 0 });
  sc.label("lab", 330, 150, <Say size={20} color={BLUE}>6 faces</Say>, { hide: true });
  const cube = sc.snap("This is a cube. It is a solid shape.");
  lightFace(sc, "front");
  const faces = sc.snap(
    <>
      The flat parts of a cube are called <A>faces</A>.
    </>
  );
  const pairStep = (i: number, [k1, k2]: [Face, Face], first: boolean) => {
    const lead = first ? 1600 : 200;
    lightFace(sc, k1, lead);
    sc.g(`q${i}`, { op: 1, tf: "translate(0px, 0px)", delay: lead });
    sc.set(`qt${i}`, { hide: false, delay: lead + 600 });
    lightFace(sc, k2, lead + 1300);
    sc.g(`q${i + 1}`, { op: 1, tf: "translate(0px, 0px)", delay: lead + 1300 });
    sc.set(`qt${i + 1}`, { hide: false, delay: lead + 1900 });
  };
  const cap = (k1: string, n1: number, k2: string, n2: number) => `${k1}: ${n1}. ${k2}: ${n2}.`;
  pairStep(0, PAIRS[0], true);
  const fb = sc.snap(
    <>
      Count the <A>faces</A> in pairs. {cap("Front", 1, "Back", 2)}
    </>
  );
  pairStep(2, PAIRS[1], false);
  const tb = sc.snap(cap("Top", 3, "Bottom", 4));
  pairStep(4, PAIRS[2], false);
  const lr = sc.snap(cap("Left", 5, "Right", 6));
  sc.g("row", { op: 1 });
  sc.set("lab", { hide: false });
  const all = sc.snap(
    <>
      6 <A>faces</A>. Each face is a square. They are all the same size.
    </>,
    { work: <>6 <A>faces</A>, all squares</> }
  );
  return { frames: sc.frames, at: { cube, faces, fb, tb, lr, all } };
}

/**
 * A cube for Check / Practice / Tests: `lit` faces already counted (in pairs
 * order, numbered tiles in the row), then the rest counted one at a time.
 * With `lit` faces, the rest are the "more" faces (round 2, SHC2-01, lead
 * call): violet, numbered from 1, in their own row under the blue tiles
 * (round 3, SHC3-02), so the count ends on the answer, not on 6.
 */
export function cubeCountFrames(lit: number): Built<"ask" | "rest" | "all" | "hint"> {
  const sc = new GeoScene(420, 230);
  cubeBase(sc);
  FACE_ORDER.forEach((k, i) => (lit && i >= lit ? tile(sc, i, k, true, i - lit + 1, 5 + i - lit) : tile(sc, i, k)));
  for (let i = 0; i < lit; i++) {
    lightFace(sc, FACE_ORDER[i]);
    sc.g(`q${i}`, { op: 1, tf: "translate(0px, 0px)" });
    sc.set(`qt${i}`, { hide: false });
  }
  const ask = sc.snap(lit ? `${lit} faces have numbers.` : "A cube.");
  for (let i = lit; i < 6; i++) {
    const d = 300 + (i - lit) * 900;
    lightFace(sc, FACE_ORDER[i], d, lit > 0);
    sc.g(`q${i}`, { op: 1, tf: "translate(0px, 0px)", delay: d });
    sc.set(`qt${i}`, { hide: false, delay: d + 500 });
  }
  const more = 6 - lit;
  const restWords = FACE_ORDER.slice(lit)
    .map((k, j) => `${k[0].toUpperCase()}${k.slice(1)}: ${j + 1}.`)
    .join(" ");
  const rest = sc.snap(
    lit ? (
      <>
        Count the <C>new faces</C>. {restWords} <C>{more} more</C>.
      </>
    ) : (
      `Count in pairs. ${restWords}`
    )
  );
  const all = sc.snap(lit ? `${lit} + ${more} = 6. 6 faces in all.` : "6 faces in all.");
  // Hint. No numbers yet: the faces you can't see are outlined (they count too).
  // With numbers (round 3, SHC3-01): only the faces still to count are outlined
  // in violet (the ones you see solid, the ones you can't see dashed); the faces
  // that have numbers stay blue.
  if (!lit) for (const k of HIDDEN) sc.g(`f_${k}`, { stroke: VIOLET, sw: 3.5 });
  for (let i = lit; i < 6; i++) {
    const k = FACE_ORDER[i];
    sc.g(`f_${k}`, HIDDEN.includes(k) ? { fill: "rgba(0,0,0,0)", stroke: VIOLET, sw: 3.5 } : { fill: PAPER, stroke: lit ? VIOLET : INK, sw: lit ? 3.5 : 2.5 });
    sc.g(`q${i}`, { op: 0, tf: `translate(0px, 0px)` });
    sc.set(`qt${i}`, { hide: true });
  }
  const hint = sc.snap(lit ? "Count the faces that are not blue." : "Count the faces you can't see too.");
  return { frames: sc.frames, at: { ask, rest, all, hint } };
}

/** The face that goes with each face (the pairs). */
export const PAIR_OF: Record<Face, Face> = { front: "back", back: "front", top: "bottom", bottom: "top", left: "right", right: "left" };

/** A cube with one face lit (pair questions): then its pair lights. */
export function cubePairFrames(face: Face): Built<"ask" | "pair"> {
  const sc = new GeoScene(420, 230);
  cubeBase(sc);
  lightFace(sc, face);
  sc.label("tag", 320, 90, <Say size={18} color={BLUE}>{`${face[0].toUpperCase()}${face.slice(1)}`}</Say>);
  const ask = sc.snap(`The ${face} face.`);
  const other = PAIR_OF[face];
  lightFace(sc, other, 600);
  sc.label("tag2", 320, 125, <Say size={18} color={BLUE}>{`${other[0].toUpperCase()}${other.slice(1)}`}</Say>, { delay: 900 });
  const pair = sc.snap(`The ${face} and the ${other} are a pair.`);
  return { frames: sc.frames, at: { ask, pair } };
}

// ---------------------------------------------------------------------------
// "Draw it": dots first, then the sides
// ---------------------------------------------------------------------------

export function drawItFrames(): Built<"ask" | "dots" | "join" | "name" | "same" | "another" | "lopsided" | "still"> {
  const sc = new GeoScene(420, 235);
  sc.grid("gA", { x0: 30, y0: 30, cols: 6, rows: 6, gap: 30 });
  sc.grid("gB", { x0: 230, y0: 30, cols: 6, rows: 6, gap: 30 });
  const A_: Pt[] = [
    [60, 60],
    [150, 60],
    [150, 150],
    [60, 150],
  ];
  const B_: Pt[] = [
    [260, 90],
    [320, 30],
    [380, 150],
    [290, 180],
  ];
  const lines = (pre: string, p: Pt[]) => p.forEach((a, i) => sc.line(`${pre}l${i}`, { a, b: p[(i + 1) % p.length], color: ORANGE, sw: 5, drawn: false }));
  // Round 2 (SHC2-04): "same length" is shown, not only told: tick marks on the
  // first shape's 4 sides; on the lopsided one, its shortest and longest sides get
  // a dark edge (drawn under the orange side) and are named.
  sc.line("Bshort", { a: B_[0], b: B_[1], color: INK, sw: 12, op: 0 });
  sc.line("Blong", { a: B_[1], b: B_[2], color: INK, sw: 12, op: 0 });
  lines("A", A_);
  lines("B", B_);
  tickMarks(sc, "At", A_);
  sc.dots("Ad", { pts: A_, lit: 0 });
  sc.dots("Bd", { pts: B_, lit: 0 });
  sc.label("nA", 105, 205, <Say size={18}>quadrilateral</Say>, { hide: true });
  sc.label("nB", 315, 205, <Say size={18}>quadrilateral too</Say>, { hide: true });
  sc.label("short", 262, 38, <Say size={16}>short</Say>, { hide: true });
  sc.label("long", 400, 80, <Say size={16}>long</Say>, { hide: true });
  const ask = sc.snap(
    <>
      Draw a shape with 4 <C>angles</C>.
    </>
  );
  sc.g("Ad", { lit: 4, from: 0, lead: 1800 });
  const dots = sc.snap(
    <>
      Put 4 dots first. Each dot is an <C>angle</C>: {nums(4)}.
    </>
  );
  A_.forEach((_, i) => sc.g(`Al${i}`, { drawn: true, delay: 1700 + i * 700 }));
  const join = sc.snap(
    <>
      Join the dots with straight <B>sides</B>: {nums(4)}.
    </>
  );
  sc.set("nA", { hide: false });
  const name = sc.snap(
    <>
      4 <B>sides</B> and 4 <C>angles</C>. It is a quadrilateral.
    </>
  );
  showTicks(sc, "At", 4, 900);
  // Round 3 (SHC3-06, SHE3-03): a check the student can do on the dots, and what a mark means.
  const same = sc.snap(
    <>
      Count the spaces on each <B>side</B>: 3, 3, 3, 3. Same marks mean the same length.
    </>
  );
  sc.g("Bd", { lit: 4, from: 0, lead: 1200, step: 600 });
  B_.forEach((_, i) => sc.g(`Bl${i}`, { drawn: true, delay: 4000 + i * 500 }));
  const another = sc.snap("Here is another one. 4 dots, then the sides.");
  // Round 1 (Mr. Lee 2026-12-04, SHE1-11): "lopsided" is explained once, here.
  // Round 2 (SHE2-01, lead call): not "not even" ("even" is a number word in MG5 Even/Odd).
  sc.g("Bshort", { op: 1, delay: 900 }).g("Blong", { op: 1, delay: 1700 });
  sc.set("short", { hide: false, delay: 900 }).set("long", { hide: false, delay: 1700 });
  const lopsided = sc.snap(
    <>
      It looks lopsided. Its <B>sides</B> are not the same length.
    </>
  );
  sc.set("nB", { hide: false });
  const still = sc.snap(
    <>
      It still has 4 <C>angles</C>. It is a quadrilateral too.
    </>
  );
  return { frames: sc.frames, at: { ask, dots, join, name, same, another, lopsided, still } };
}

// ---------------------------------------------------------------------------
// Count a shape (Check, Practice, Tests)
// ---------------------------------------------------------------------------

export interface CountOpts {
  /** Count the sides first, or the angles first. */
  first: "sides" | "angles";
  /** The shape's name, shown on the last frame. */
  name?: ShapeName;
  /** A corner that points in: ringed on the hint frame. */
  dent?: number;
  W?: number;
  H?: number;
  /** A letter beside the shape (picture choices). */
  tag?: string;
}

/**
 * One shape, counted: 0 ask (start dot), 1 first count, 2 the other count, 3
 * the name; then the still hint frames 4 (first: marks pale, no numbers) and 5
 * (other). Show-it ranges: first 0→1, other 1→2, name 2→3.
 */
export function countFrames(pts: Pt[], o: CountOpts): Built<"ask" | "first" | "second" | "name" | "hint1" | "hint2"> {
  const W = o.W ?? 260;
  const H = o.H ?? 230;
  const sc = new GeoScene(W, H);
  sc.shape("shape", { pts, fill: PAPER });
  sc.sides("s", { pts, lit: 0 });
  sc.angles("a", { pts, lit: 0, r: 14 });
  sc.shape("dot", { d: dotPath(pts[0][0], pts[0][1], 6), fill: INK, stroke: "none" });
  const n = pts.length;
  const ys = pts.map((p) => p[1]);
  if (o.name) sc.label("nm", W / 2, Math.min(H - 26, Math.max(...ys) + 16), <Say size={19}>{o.name}</Say>, { hide: true });
  const ask = sc.snap("Here is a shape. Start at the dot.");
  const sideCap: ReactNode = (
    <>
      Start at the dot. Count the <B>sides</B>: {nums(n)}.
    </>
  );
  const angCap: ReactNode = (
    <>
      Count the <C>angles</C>: {nums(n)}.
    </>
  );
  const [k1, k2] = o.first === "sides" ? (["s", "a"] as const) : (["a", "s"] as const);
  sc.g(k1, { lit: n, from: 0, lead: 900 });
  const first = sc.snap(o.first === "sides" ? sideCap : angCap);
  sc.g(k2, { lit: n, from: 0, lead: 700 });
  const second = sc.snap(o.first === "sides" ? angCap : sideCap);
  if (o.name) sc.set("nm", { hide: false });
  const name = sc.snap(
    <>
      {n} <B>sides</B> and {n} <C>angles</C>.{o.name ? ` It is a ${o.name}.` : ""}
    </>
  );
  if (o.name) sc.set("nm", { hide: true });
  sc.g("s", { lit: 0, nums: false, faint: o.first === "sides" }).g("a", { lit: 0, nums: false, faint: o.first === "angles", ring: o.dent });
  const hint1 = sc.snap(o.first === "sides" ? "Go around once. Count each side once." : "Count each angle once.");
  sc.g("s", { faint: o.first !== "sides" }).g("a", { faint: o.first !== "angles", ring: o.first !== "angles" ? undefined : o.dent });
  const hint2 = sc.snap(o.first === "sides" ? "Count each angle once." : "Go around once. Count each side once.");
  return { frames: sc.frames, at: { ask, first, second, name, hint1, hint2 } };
}

/**
 * Three shapes side by side, lettered A, B, C (picture choices); `count` frames
 * count one shape's angles; `same` (round 2, SHC2-04) then puts a tick mark on
 * each of its sides: "All its sides are the same length."
 */
export function threeShapesFrames(shapes: Pt[][], count?: number, ticks = false): Built<"ask" | "count" | "same"> & { W: number } {
  const W = 390;
  const H = 175;
  const sc = new GeoScene(W, H);
  const letters = ["A", "B", "C"];
  shapes.forEach((p, i) => {
    const q = fitPts(p, 65 + i * 130, 75, 100);
    sc.shape(`s${i}`, { pts: q, fill: PAPER });
    sc.angles(`a${i}`, { pts: q, lit: 0, r: 12 });
    sc.label(`t${i}`, 65 + i * 130, 140, <Say size={20}>{letters[i]}</Say>);
    if (ticks && i === count) tickMarks(sc, `tk${i}_`, q, 7);
  });
  const ask = sc.snap("Here are shapes A, B and C.");
  if (count !== undefined) sc.g(`a${count}`, { lit: shapes[count].length, from: 0, lead: 600 });
  const k = sc.snap(count !== undefined ? <>Count the <C>angles</C> of shape {letters[count]}: {nums(shapes[count].length)}.</> : "");
  let same = k;
  if (ticks && count !== undefined) {
    showTicks(sc, `tk${count}_`, shapes[count].length, 600);
    // Round 3 (SHE3-03): the caption names the shape, so "its" has something to point back to.
    same = sc.snap(
      <>
        Each <B>side</B> of shape {letters[count]} has the same mark. All its <B>sides</B> are the same length.
      </>
    );
  }
  return { frames: sc.frames, at: { ask, count: k, same }, W };
}

/** Sample dots (grid column, row) for "Draw a shape" Show me, by angle count. */
const SAMPLE: Record<number, [number, number][]> = {
  3: [[1, 0], [5, 1], [2, 4]],
  4: [[1, 0], [4, 0], [5, 3], [0, 4]],
  5: [[3, 0], [6, 1], [5, 4], [1, 4], [0, 1]],
  6: [[2, 0], [4, 0], [6, 2], [4, 4], [2, 4], [0, 2]],
};

/** "Draw a shape" Show me: dots first (each an angle), then the sides join; on the student's dot grid. */
export function drawSampleFrames(n: number, name: ShapeName): Built<"ask" | "dots" | "join"> {
  const g = { x0: 24, y0: 22, gap: 40 };
  const sc = new GeoScene(g.x0 * 2 + 6 * g.gap, g.y0 * 2 + 4 * g.gap);
  sc.grid("g", { x0: g.x0, y0: g.y0, cols: 7, rows: 5, gap: g.gap });
  const p: Pt[] = SAMPLE[n].map(([c, r]) => [g.x0 + c * g.gap, g.y0 + r * g.gap]);
  p.forEach((a, i) => sc.line(`l${i}`, { a, b: p[(i + 1) % n], color: ORANGE, sw: 5, drawn: false }));
  sc.dots("d", { pts: p, lit: 0 });
  const ask = sc.snap("Here is a dot grid.");
  sc.g("d", { lit: n, from: 0, lead: 500, step: 600 });
  const dots = sc.snap(
    <>
      Tap {n} dots. Each dot is an <C>angle</C>: {nums(n)}.
    </>
  );
  p.forEach((_, i) => sc.g(`l${i}`, { drawn: true, delay: 300 + i * 500 }));
  const join = sc.snap(
    <>
      Join the dots with straight <B>sides</B>. It is a {name}.
    </>
  );
  return { frames: sc.frames, at: { ask, dots, join } };
}
