import type { ReactNode } from "react";
import { GeoScene, type Pt } from "../../../shared/anim/GeoNodes";
import { B, C, INK, ORANGE, RINGS, REGION_SLOTS, SHAPE, VIOLET, Say, center, countTrue, ellipseD, fitPts, kindOf, makeLook, nums, pentaPts, rectQuad, sameAsFirst, sideLens, squareCorners, turn, type Built, type Look, type Region } from "./qp";

/*
 * Unit 1 (3.G.1) step-by-step pictures, from the mockup (decisions 1-3).
 * Every builder returns its frames and the index of each named step (`at`),
 * so the Watch, the Check (Look here / show-it) and Practice (Show me) can
 * name steps. Sides orange, corners violet.
 */

/** A shape's fact marks: square-corner marks at its square corners, tick marks when all 4 sides match. */
export function putMarks(sc: GeoScene, id: string, pts: Pt[], on: boolean) {
  const sq = squareCorners(pts);
  const at = sq.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
  const same = sameAsFirst(pts).every(Boolean);
  sc.corners(`${id}cm`, { pts, at, lit: on ? at.length : 0 });
  sc.ticks(`${id}tk`, { pts, lit: on && same ? 4 : 0 });
}
export function showMarks(sc: GeoScene, id: string, pts: Pt[]) {
  const at = squareCorners(pts).filter(Boolean).length;
  sc.g(`${id}cm`, { lit: at });
  if (sameAsFirst(pts).every(Boolean)) sc.g(`${id}tk`, { lit: 4 });
}

export type QuadStep = "sides" | "corners" | "strip" | "name";
/** A step's "decide" frame (round 1, C1-03 / C1-05): the tool laid on the shape, no count said or shown. */
export type QuadDecide = "sidesDo" | "cornersDo" | "stripDo";

/** How far a tool goes before it decides: up to the first miss, or all of them when every one fits. */
const upToMiss = (fits: boolean[], min = 1) => {
  const i = fits.indexOf(false);
  return i < 0 ? fits.length : Math.max(min, i + 1);
};

/**
 * A Check / Practice picture of one shape: asked with or without its marks,
 * then the steps in `order`: count the sides; lay the corner checker on each
 * corner (then the square-corner marks stay); lay the side strip on each side
 * (then the tick marks stay); its name. Steps left out point at the last one
 * before them.
 *
 * Each step first has a "decide" frame (`sidesDo` / `cornersDo` / `stripDo`):
 * the sides lit with no numbers; the corner checker laid up to the first
 * corner where it does not fit (all 4 when it fits them all); the side strip
 * laid up to the first side where it does not fit. No count is said or shown
 * there, so a Yes / No show-it can end on it and a follow-up's count is still
 * the student's to find; it is also the Practice hint frame.
 */
export function quadFrames(
  pts: Pt[],
  o: { W?: number; H?: number; marks?: boolean; order: QuadStep[]; name?: ReactNode; dot?: boolean; grid?: { x0: number; y0: number; cols: number; rows: number; gap: number } }
): Built<"ask" | QuadStep | QuadDecide | "cornersAll"> {
  const W = o.W ?? 300;
  const H = o.H ?? 230;
  const sc = new GeoScene(W, H);
  if (o.grid) sc.grid("grid", o.grid);
  sc.shape("s", { pts, fill: SHAPE, stroke: INK });
  sc.sides("sides", { pts, lit: 0 });
  putMarks(sc, "m", pts, !!o.marks);
  const sq = squareCorners(pts);
  const same = sameAsFirst(pts);
  sc.checker("chk", { pts, lit: 0, fits: sq });
  sc.strip("str", { pts, lit: 0, fits: same, len: sideLens(pts)[0] });
  const ask = sc.snap("Look at the shape.");
  const at: Record<string, number> = { ask };
  let last = ask;
  for (const step of o.order) {
    if (step === "sides") {
      sc.g("sides", { lit: pts.length, from: 0, lead: 400, nums: false });
      at.sidesDo = sc.snap("Count each side once. Go all the way around.");
      sc.g("sides", { nums: true });
      last = sc.snap(
        <>
          Count the <B>sides</B>: {nums(pts.length)}.
        </>,
        { work: <>{pts.length} <B>sides</B></> }
      );
    } else if (step === "corners") {
      // Round 3 (E3 out of lane): after the side strip, only its tick marks stay;
      // its ✓ / ✗ go, so the corner count's hint shows the checker's marks only.
      if (at.stripDo !== undefined) sc.g("str", { lit: 0 });
      const j = upToMiss(sq);
      sc.g("chk", { lit: j, from: 0, lead: 400 });
      at.cornersDo = sc.snap(
        j === pts.length && sq.every(Boolean) ? (
          <>
            The <C>corner checker</C> fits each corner.
          </>
        ) : (
          <>
            The <C>corner checker</C> does not fit this corner.
          </>
        )
      );
      sc.g("chk", { lit: pts.length, from: j, lead: 300 });
      // Round 2 (C2-10): the checker on every corner, ✓ / ✗, no count (the count step's hint frame).
      at.cornersAll = sc.snap(
        <>
          The <C>corner checker</C> is on each corner. Count the corners where it fits.
        </>
      );
      const k = countTrue(sq);
      last = sc.snap(
        <>
          Lay the <C>corner checker</C> on each corner. {k} <C>square {k === 1 ? "corner" : "corners"}</C>.
        </>,
        { work: <>{k} <C>square {k === 1 ? "corner" : "corners"}</C></> }
      );
      sc.g("chk", { cards: false });
      sc.g("mcm", { lit: sq.filter(Boolean).length });
    } else if (step === "strip") {
      const j = upToMiss(same, 2);
      sc.g("str", { lit: j, from: 0, lead: 400 });
      at.stripDo = sc.snap(
        same.every(Boolean) ? (
          <>
            The <C>side strip</C> fits each side.
          </>
        ) : (
          <>
            The <C>side strip</C> does not fit this side.
          </>
        )
      );
      sc.g("str", { lit: pts.length, from: j, lead: 300 });
      const k = countTrue(same);
      last = sc.snap(
        <>
          Lay the <C>side strip</C> on each side. {k === 4 ? <>4 <B>sides</B> the same length.</> : <>The <B>sides</B> are not all the same length.</>}
        </>,
        { work: k === 4 ? <>4 <B>sides</B> the same length</> : <>not all the same length</> }
      );
      sc.g("str", { cards: false });
      if (k === 4) sc.g("mtk", { lit: 4 });
    } else {
      sc.label("name", W / 2, H - 26, <Say size={20}>{o.name}</Say>);
      last = sc.snap(<>{o.name}</>);
    }
    at[step] = last;
  }
  for (const s of ["sides", "corners", "strip", "name"] as QuadStep[]) if (at[s] === undefined) at[s] = last;
  for (const [d, s] of [
    ["sidesDo", "sides"],
    ["cornersDo", "corners"],
    ["stripDo", "strip"],
  ] as [QuadDecide, QuadStep][])
    if (at[d] === undefined) at[d] = at[s];
  if (at.cornersAll === undefined) at.cornersAll = at.corners;
  return { frames: sc.frames, at: at as Record<"ask" | QuadStep | QuadDecide | "cornersAll", number> };
}

/** The name of a kind, as said. */
export const KIND_WORD = { square: "a square", rectangle: "a rectangle", rhombus: "a rhombus", none: "none of the 3 kinds", notQuad: "not a quadrilateral" } as const;

// ---------------------------------------------------------------------------
// The Watch (pair: Count the sides · Check the corners; tabs: Same-length
// sides · A square is both)
// ---------------------------------------------------------------------------

/** "Count the sides": a shape with an angle that points in; 4 sides; turned, still 4. */
export function countSidesFrames(): Built<"ask" | "count" | "name" | "in" | "turn" | "rule"> {
  // Round 1 (E1-11): "corner" in this lab's own words; one bridge line says a corner is an angle.
  const W = 330;
  const H = 240;
  const sc = new GeoScene(W, H);
  const pts: Pt[] = [
    [70, 40],
    [250, 110],
    [80, 200],
    [130, 116],
  ];
  const o: Pt = center(pts);
  sc.shape("s", { pts, fill: SHAPE, tf: "rotate(0deg)", origin: o });
  sc.sides("sides", { pts, lit: 0, tf: "rotate(0deg)", origin: o });
  sc.angles("ang", { pts, lit: 0, nums: false, tf: "rotate(0deg)", origin: o });
  const ask = sc.snap("Here is a shape. Count its sides.");
  sc.g("sides", { lit: 4, from: 0, lead: 900 });
  const count = sc.snap(
    <>
      Count the <B>sides</B>: {nums(4)}.
    </>,
    { work: <>4 <B>sides</B></> }
  );
  const name = sc.snap(
    <>
      4 <B>sides</B>. It is a quadrilateral.
    </>
  );
  sc.g("ang", { lit: 4 });
  sc.snap(
    <>
      Each corner is also called an <C>angle</C>.
    </>
  );
  sc.g("ang", { ring: 3 });
  const pointsIn = sc.snap(
    <>
      This <C>corner</C> points in. It still has 4 <B>sides</B>.
    </>
  );
  sc.g("ang", { lit: 0, ring: undefined });
  const tf = "rotate(-35deg)";
  sc.g("s", { tf }).g("sides", { tf, nums: false });
  const turned = sc.snap(
    <>
      Turn it. It still has 4 <B>sides</B>.
    </>
  );
  const rule = sc.snap(
    <>
      Any shape with 4 <B>sides</B> is a quadrilateral.
    </>
  );
  return { frames: sc.frames, at: { ask, count, name, in: pointsIn, turn: turned, rule } };
}

/** "Check the corners": a long rectangle, turned a little; the corner checker fits 4 corners. */
export function cornersFrames(): Built<"ask" | "tool" | "check" | "rect" | "right"> {
  const W = 330;
  const H = 240;
  const sc = new GeoScene(W, H);
  const pts = fitPts(turn(rectQuad(1, 0.5), -14, [0, 0]), 150, 120, 200);
  sc.shape("s", { pts, fill: SHAPE });
  // The corner checker card, off to the side at first.
  const card: Pt[] = [
    [270, 30],
    [310, 30],
    [310, 70],
    [270, 70],
  ];
  sc.shape("card", { pts: card, fill: "var(--qc-soft, #EADFFA)", stroke: VIOLET, sw: 2.5, op: 0 });
  sc.corners("cardm", { pts: card, at: [3], lit: 0, size: 10 });
  sc.checker("chk", { pts, lit: 0, fits: [true, true, true, true] });
  sc.corners("cm", { pts, lit: 0 });
  const ask = sc.snap("This shape is long. It is turned a little.");
  sc.g("card", { op: 1 }).g("cardm", { lit: 1 });
  // Round 1 (E1-05, lead's call): "square corner" is first met here; say what it is, then name the tool.
  sc.snap(
    <>
      This card has a <C>square corner</C>. It looks like the corner of a page.
    </>
  );
  const tool = sc.snap(
    <>
      We call it the <C>corner checker</C>.
    </>
  );
  sc.g("chk", { lit: 4, from: 0, lead: 1200 });
  const check = sc.snap(
    <>
      Lay it on each corner: {nums(4)}. It fits.
    </>,
    { work: <>4 <C>square corners</C></> }
  );
  sc.g("chk", { cards: false }).g("cm", { lit: 4 });
  const rect = sc.snap(
    <>
      4 <C>square corners</C>. It is a <C>rectangle</C>.
    </>
  );
  const right = sc.snap(
    <>
      A square corner is also called a <C>right angle</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, tool, check, rect, right } };
}

/** "Same-length sides": a slanted rhombus; the side strip fits 4 sides; the corner checker does not fit. */
export function sameSidesFrames(): Built<"ask" | "strip" | "sides" | "rhombus" | "corner" | "notRect"> {
  const W = 330;
  const H = 240;
  const sc = new GeoScene(W, H);
  const raw: Pt[] = [
    [0, 0],
    [1, 0],
    [1.5, 0.866],
    [0.5, 0.866],
  ];
  const pts = fitPts(raw, 160, 118, 210);
  sc.shape("s", { pts, fill: SHAPE });
  sc.strip("str", { pts, lit: 0, fits: [true, true, true, true], len: sideLens(pts)[0] });
  sc.ticks("tk", { pts, lit: 0 });
  sc.checker("chk", { pts, lit: 0, fits: [false, false, false, false] });
  const ask = sc.snap("This shape is slanted.");
  sc.g("str", { lit: 1 });
  const strip = sc.snap(
    <>
      This <C>side strip</C> is as long as this side.
    </>
  );
  sc.g("str", { lit: 4, from: 1, lead: 900 });
  const sides = sc.snap(
    <>
      Lay it on each side: {nums(4)}. It fits.
    </>,
    { work: <>4 <B>sides</B> the same length</> }
  );
  sc.g("str", { cards: false, lit: 0 }).g("tk", { lit: 4 });
  const rhombus = sc.snap(
    <>
      4 <B>sides</B> the same length. It is a <B>rhombus</B>.
    </>
  );
  sc.g("chk", { lit: 1 });
  const corner = sc.snap(
    <>
      Check a corner with the <C>corner checker</C>. It does not fit.
    </>
  );
  const notRect = sc.snap(
    <>
      Its corners are not square. It is not a <C>rectangle</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, strip, sides, rhombus, corner, notRect } };
}

/** The rings: the big Quadrilaterals ring; Rectangles (violet) and Rhombuses (orange) overlap. */
export function drawRings(sc: GeoScene, show: { big: boolean; rect: boolean; rh: boolean }) {
  const { big, rect, rh } = RINGS;
  sc.shape("bigR", { d: ellipseD(big.cx, big.cy, big.rx, big.ry), fill: "none", stroke: INK, sw: 3, op: show.big ? 1 : 0 });
  sc.label("bigL", big.cx, 14, <Say size={16}>Quadrilaterals: 4 sides</Say>, { hide: !show.big });
  sc.shape("rectR", { d: ellipseD(rect.cx, rect.cy, rect.r, rect.r), fill: "none", stroke: VIOLET, sw: 4, op: show.rect ? 1 : 0 });
  sc.label("rectL", rect.cx - 30, 58, <Say size={15} color={VIOLET}>Rectangles</Say>, { hide: !show.rect });
  sc.shape("rhR", { d: ellipseD(rh.cx, rh.cy, rh.r, rh.r), fill: "none", stroke: ORANGE, sw: 4, op: show.rh ? 1 : 0 });
  sc.label("rhL", rh.cx + 30, 58, <Say size={15} color={ORANGE}>Rhombuses</Say>, { hide: !show.rh });
}

/** A small shape of a look at a ring slot. */
export const ringShape = (look: Look, region: Region, slot = 0, size = 46, deg = 0): Pt[] => {
  const [x, y] = REGION_SLOTS[region][slot];
  return fitPts(makeLook(look, deg), x, y, size);
};

/** "A square is both": shapes go into the rings; a square goes where they overlap. */
export function ringsFrames(): Built<"big" | "R" | "H" | "other" | "rect" | "rhomb" | "sq" | "both" | "all"> {
  const sc = new GeoScene(RINGS.W, RINGS.H);
  drawRings(sc, { big: true, rect: false, rh: false });
  const shapes: [string, Pt[]][] = [
    ["o", ringShape("lopsided", "quad", 0)],
    ["r", ringShape("rectangle", "rect", 0, 54)],
    ["h", ringShape("rhombus", "rh", 0, 50)],
    ["q", ringShape("square", "both", 0, 42, 0)],
  ];
  for (const [id, pts] of shapes) {
    sc.shape(id, { pts, fill: SHAPE, op: 0, tf: "translate(0px, 40px)" });
    putMarks(sc, id, pts, false);
  }
  const big = sc.snap(
    <>
      The Quadrilaterals ring holds every quadrilateral: 4 <B>sides</B>.
    </>
  );
  sc.g("rectR", { op: 1 }).set("rectL", { hide: false });
  const R = sc.snap(
    <>
      <C>Rectangles</C> go in this ring: 4 <C>square corners</C>.
    </>
  );
  sc.g("rhR", { op: 1 }).set("rhL", { hide: false });
  const H = sc.snap(
    <>
      <B>Rhombuses</B> go in this ring: 4 <B>sides</B> the same length.
    </>
  );
  const slide = (id: string, pts: Pt[]) => {
    sc.g(id, { op: 1, tf: "translate(0px, 0px)" });
    showMarks(sc, id, pts);
  };
  slide("o", shapes[0][1]);
  const other = sc.snap("This shape has no square corners. Its sides are not all the same length. It goes in the Quadrilaterals ring only.");
  slide("r", shapes[1][1]);
  const rect = sc.snap(
    <>
      This shape has 4 <C>square corners</C>. It goes in the <C>Rectangles</C> ring.
    </>
  );
  slide("h", shapes[2][1]);
  const rhomb = sc.snap(
    <>
      This shape has 4 <B>sides</B> the same length. It goes in the <B>Rhombuses</B> ring.
    </>
  );
  sc.g("q", { op: 1, tf: "translate(0px, -110px)" });
  showMarks(sc, "q", shapes[3][1]);
  sc.g("qcm", { tf: "translate(0px, -110px)" }).g("qtk", { tf: "translate(0px, -110px)" });
  const sq = sc.snap(
    <>
      A square has 4 <C>square corners</C> and 4 <B>sides</B> the same length.
    </>
  );
  sc.g("q", { tf: "translate(0px, 0px)" }).g("qcm", { tf: "translate(0px, 0px)" }).g("qtk", { tf: "translate(0px, 0px)" });
  const both = sc.snap(
    <>
      It goes where the rings overlap. A square is a <C>rectangle</C> and a <B>rhombus</B>.
    </>
  );
  const all = sc.snap("They are all quadrilaterals.");
  return { frames: sc.frames, at: { big, R, H, other, rect, rhomb, sq, both, all } };
}

/**
 * A Check / Practice picture: the rings with one shape (marks on) waiting above them, then going to its place.
 * `empty` (round 2, C2-07; the Test): the rings alone, so the Test can show the shape large beside them.
 */
export function ringPlaceFrames(look: Look, deg = 0, empty = false): Built<"ask" | "go"> {
  const sc = new GeoScene(RINGS.W, RINGS.H + 0);
  drawRings(sc, { big: true, rect: true, rh: true });
  if (empty) {
    const ask = sc.snap("Where does it go?");
    return { frames: sc.frames, at: { ask, go: ask } };
  }
  const raw = makeLook(look, deg);
  const kind = kindOf(raw);
  const region: Region = kind === "square" ? "both" : kind === "rectangle" ? "rect" : kind === "rhombus" ? "rh" : "quad";
  const [x, y] = REGION_SLOTS[region][0];
  const pts = fitPts(raw, x, y, look === "rectangle" ? 56 : 48);
  // It waits at the top left, then slides to its place.
  const dx = 40 - x;
  const dy = 40 - y;
  sc.shape("p", { pts, fill: SHAPE, tf: `translate(${dx}px, ${dy}px)` });
  sc.corners("pcm", { pts, at: squareCorners(pts).map((v, i) => (v ? i : -1)).filter((i) => i >= 0), lit: 4, tf: `translate(${dx}px, ${dy}px)` });
  sc.ticks("ptk", { pts, lit: sameAsFirst(pts).every(Boolean) ? 4 : 0, tf: `translate(${dx}px, ${dy}px)` });
  const ask = sc.snap("Where does it go?");
  sc.g("p", { tf: "translate(0px, 0px)" }).g("pcm", { tf: "translate(0px, 0px)" }).g("ptk", { tf: "translate(0px, 0px)" });
  const go = sc.snap(region === "both" ? "Square corners and same-length sides. It goes in both rings: the middle." : region === "rect" ? "Square corners. It goes in the Rectangles ring." : region === "rh" ? "Same-length sides. It goes in the Rhombuses ring." : "Not all 4 corners are square. Its sides are not all the same length. It goes in the Quadrilaterals ring only.");
  return { frames: sc.frames, at: { ask, go } };
}

/** A 5-sided shape, for "not a quadrilateral" pictures. */
export const fiveSided = pentaPts;
export { kindOf };

/** The 3 kinds side by side, with their marks ("Not these": a picture for drawing one that is none of them). */
export function kindsFrames(): Built<"ask"> {
  const W = 330;
  const H = 150;
  const sc = new GeoScene(W, H);
  const shapes: [string, Pt[], string][] = [
    ["sq", fitPts(makeLook("square", 0), 55, 62, 70), "square"],
    ["re", fitPts(rectQuad(1, 0.5), 165, 62, 95), "rectangle"],
    ["rh", fitPts(rhombusRaw, 275, 62, 90), "rhombus"],
  ];
  for (const [id, pts, name] of shapes) {
    sc.shape(id, { pts, fill: SHAPE });
    putMarks(sc, id, pts, true);
    sc.label(`${id}n`, center(pts)[0], 112, <Say size={16}>{name}</Say>);
  }
  const ask = sc.snap("Not these 3 kinds.");
  return { frames: sc.frames, at: { ask } };
}
const rhombusRaw: Pt[] = [
  [0, 0],
  [1, 0],
  [1.5, 0.866],
  [0.5, 0.866],
];
