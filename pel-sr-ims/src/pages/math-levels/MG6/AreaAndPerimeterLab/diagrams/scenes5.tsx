import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { A, C, O, AreaScene, rowsOf, BLUE, BLUE_SOFT, INK, ORANGE, PAPER, VIOLET, rectPts, rectRows, skipOk, type Built } from "./apKit";
import type { Pt } from "../../../shared/anim/GeoNodes";

/*
 * Unit 5 (3.MD.8) pictures. Perimeter goes AROUND (orange); area fills the
 * inside (blue squares, violet total). Rectangle perimeter the faster way
 * (decision 13): "5 + 3 = 8, 8 + 8 = 16", no formula. Units in words
 * (decision 12).
 */

const dotPath = (r = 8) => `M ${-r} 0 a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`;

export interface WalkOpts {
  /** The unit word, e.g. "meters" (labels read "9 meters"). */
  unit?: string;
  ask?: string;
  maxW?: number;
  /**
   * Round 1 (C1-07/22, M2): no unit word in the answers (totals, area and
   * perimeter labels and captions) before the student picks the unit words.
   * The given sides keep their unit.
   */
  bare?: boolean;
}

const withUnit = (n: number, unit?: string) => (unit ? `${n} ${unit}` : String(n));
/** Distance from the rectangle edge to the center of a side label, so long labels ("3 centimeters") are never clipped. */
const sideGap = (n: number, unit?: string) => (unit ? Math.ceil((withUnit(n, unit).length * 9.6) / 2) + 10 : 18);

/**
 * A rectangle L long and W wide. A dot walks around; each side lights orange
 * with a running total; then the faster way (L + W, then double it).
 * Frames: ask, s1, s2, s3, s4, half, fast; still hint frame hintOpp
 * (all four sides labeled).
 */
export function walkFrames(L: number, W: number, o: WalkOpts = {}): Built<"ask" | "s1" | "s2" | "s3" | "s4" | "half" | "fast" | "hintOpp"> {
  const s = Math.max(14, Math.min(30, Math.floor((o.maxW ?? 230) / L), Math.floor(130 / W)));
  const gap = sideGap(W, o.unit);
  const x0 = o.unit ? 2 * gap + 6 : 52;
  const y0 = 40;
  const w = L * s;
  const h = W * s;
  const P = 2 * (L + W);
  const sc = new AreaScene(x0 + w + (o.unit ? 2 * gap + 10 : 70), y0 + h + 46, s);
  sc.shape("rect", { pts: rectPts(x0, y0, w, h), fill: PAPER, stroke: INK, sw: 3 });
  const corners: Pt[] = [
    [x0, y0],
    [x0 + w, y0],
    [x0 + w, y0 + h],
    [x0, y0 + h],
  ];
  for (let i = 0; i < 4; i++) sc.line(`side${i}`, { a: corners[i], b: corners[(i + 1) % 4], color: ORANGE, sw: 7, drawn: false });
  sc.shape("dot", { d: dotPath(), fill: VIOLET, stroke: "#fff", sw: 2, tf: `translate(${x0}px, ${y0}px)`, ms: 900 });
  sc.text("lTop", x0 + w / 2, y0 - 30, withUnit(L, o.unit), INK, 17);
  sc.text("lLeft", x0 - gap, y0 + h / 2 - 11, withUnit(W, o.unit), INK, 17);
  sc.text("lBot", x0 + w / 2, y0 + h + 10, withUnit(L, o.unit), INK, 17, true);
  sc.text("lRight", x0 + w + gap, y0 + h / 2 - 11, withUnit(W, o.unit), INK, 17, true);
  const sides = [L, W, L, W];
  const run = [L, L + W, 2 * L + W, P];
  const ask = sc.snap(o.ask ?? <>How far is it all the way around?</>);
  const k: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [nx, ny] = corners[(i + 1) % 4];
    sc.g(`side${i}`, { drawn: true, delay: 200 });
    sc.g("dot", { tf: `translate(${nx}px, ${ny}px)`, delay: 200 });
    if (i === 2) sc.reveal("lBot", 600);
    if (i === 1) sc.reveal("lRight", 600);
    const sum = sides.slice(0, i + 1).join(" + ");
    k.push(
      sc.snap(
        i === 0 ? (
          <>
            Walk around. <O>{L}</O>.
          </>
        ) : i < 3 ? (
          <>
            {i === 1 ? "The other side is the same, " : "The bottom is the same as the top, "}
            <O>{sides[i]}</O>. {sum} = <O>{run[i]}</O>.
          </>
        ) : (
          <>
            {sum} = <O>{P}</O>.{o.bare ? null : <> The perimeter is <O>{withUnit(P, o.unit)}</O>.</>}
          </>
        ),
        i === 3 ? { work: <O>{sum} = {P}</O> } : {}
      )
    );
  }
  // The faster way: top + side is halfway; double it.
  sc.g("side2", { op: 0.25 }).g("side3", { op: 0.25 });
  const half = sc.snap(
    <>
      A faster way: {L} + {W} = <O>{L + W}</O>. That is halfway around.
    </>,
    { work: <O>{L} + {W} = {L + W}</O>, speak: `A faster way: ${L} plus ${W} is ${L + W}. That is halfway around.` }
  );
  sc.g("side2", { op: 1 }).g("side3", { op: 1 });
  const fast = sc.snap(
    <>
      {L + W} + {L + W} = <O>{P}</O>. The same perimeter.
    </>,
    { work: <O>{L + W} + {L + W} = {P}</O> }
  );
  // Still hint frame: no lit sides, all four labeled.
  for (let i = 0; i < 4; i++) sc.g(`side${i}`, { drawn: false, op: 1 });
  sc.g("dot", { tf: `translate(${x0}px, ${y0}px)` });
  const hintOpp = sc.snap("Sides across from each other are the same.");
  return { frames: sc.frames, at: { ask, s1: k[0], s2: k[1], s3: k[2], s4: k[3], half, fast, hintOpp } };
}

/**
 * The same rectangle: area fills the inside (blue rows, violet total),
 * perimeter goes around (orange). Frames: ask, area, perim, both.
 */
export function areaPerimFrames(L: number, W: number, o: WalkOpts = {}): Built<"ask" | "area" | "perim" | "both"> {
  const s = Math.max(16, Math.min(30, Math.floor((o.maxW ?? 220) / L), Math.floor(130 / W)));
  const gap = sideGap(W, o.unit);
  const x0 = o.unit ? 2 * gap + 6 : 50;
  const y0 = 40;
  const w = L * s;
  const h = W * s;
  const sc = new AreaScene(Math.max(x0 + w + (o.unit ? 40 : 64), x0 + w / 2 + 130), y0 + h + 76, s);
  sc.shape("rect", { pts: rectPts(x0, y0, w, h), fill: PAPER, stroke: INK, sw: 3 });
  sc.rows("a", x0, y0, rectRows(W, L), { fill: BLUE_SOFT, stroke: BLUE });
  sc.shape("around", { pts: rectPts(x0, y0, w, h), fill: "none", stroke: ORANGE, sw: 7, op: 0 });
  sc.text("lTop", x0 + w / 2, y0 - 30, withUnit(L, o.unit), INK, 17);
  sc.text("lLeft", x0 - gap, y0 + h / 2 - 11, withUnit(W, o.unit), INK, 17);
  const sqU = o.bare ? "" : o.unit ? ` square ${o.unit}` : " square units";
  const pU = o.bare ? "" : ` ${o.unit ?? "units"}`;
  const area = L * W;
  const P = 2 * (L + W);
  sc.text("aT", x0 + w / 2, y0 + h + 10, `Area: ${area}${sqU}`, VIOLET, 16, true);
  sc.text("pT", x0 + w / 2, y0 + h + 36, `Perimeter: ${P}${pU}`, ORANGE, 16, true);
  const ask = sc.snap(o.ask ?? <>Area or perimeter?</>);
  for (let r = 0; r < W; r++) sc.showRow("a", r, 200 + r * 450);
  sc.reveal("aT", 200 + W * 450);
  const areaK = sc.snap(
    <>
      <C>Area</C> covers the inside: {W} rows of {L} = <C>{area}</C>
      {sqU}.
    </>
  );
  sc.g("around", { op: 1, delay: 200 });
  sc.reveal("pT", 700);
  const perim = sc.snap(
    <>
      <O>Perimeter</O> goes around: {L} + {W} = {L + W}, {L + W} + {L + W} = <O>{P}</O>
      {pU}.
    </>
  );
  const both = sc.snap(
    <>
      Same rectangle, two questions. <C>Area</C> counts squares. <O>Perimeter</O> is a length.
    </>
  );
  return { frames: sc.frames, at: { ask, area: areaK, perim, both } };
}

/** Fixed outlines for a 4- or 5-sided shape (not to scale), with label spots. */
const POLY: Record<number, { pts: Pt[]; lab: Pt[] }> = {
  4: {
    pts: [
      [70, 40],
      [250, 52],
      [230, 170],
      [50, 150],
    ],
    lab: [
      [160, 16],
      [262, 100],
      [140, 168],
      [30, 85],
    ],
  },
  5: {
    pts: [
      [150, 22],
      [260, 80],
      [222, 180],
      [78, 180],
      [40, 80],
    ],
    lab: [
      [220, 30],
      [262, 128],
      [150, 186],
      [36, 128],
      [76, 30],
    ],
  },
};

/**
 * A shape with its sides marked, one side "?", and its perimeter. Frames:
 * ask, known (the known sides light up, added), minus (P − known), done.
 */
export function missingPerimFrames(sides: number[], missing: number, unit = "centimeters"): Built<"ask" | "known" | "minus" | "done"> {
  const n = sides.length;
  const geo = POLY[n] ?? POLY[4];
  const sc = new AreaScene(310, 230, 20);
  const P = sides.reduce((a, b) => a + b, 0);
  const known = sides.filter((_, i) => i !== missing);
  const kSum = known.reduce((a, b) => a + b, 0);
  sc.shape("poly", { pts: geo.pts, fill: PAPER, stroke: INK, sw: 3 });
  geo.pts.forEach((p, i) => {
    const q = geo.pts[(i + 1) % n];
    sc.line(`side${i}`, { a: p, b: q, color: ORANGE, sw: 7, drawn: false });
    const [lx, ly] = geo.lab[i];
    sc.text(`l${i}`, lx, ly - 11, i === missing ? "?" : String(sides[i]), i === missing ? VIOLET : INK, 18);
    if (i === missing) sc.text(`ans`, lx, ly - 11, String(sides[i]), ORANGE, 18, true);
  });
  if (missing < 0) {
    // Round 1 (C1-34): every side is known. Walk around and add them.
    const ask0 = sc.snap(<>How far is it all the way around?</>);
    sides.forEach((_, i) => sc.g(`side${i}`, { drawn: true, delay: 200 + i * 500 }));
    const all = sc.snap(
      <>
        Add all the sides: {sides.join(" + ")} = <O>{P}</O>.
      </>,
      { work: <O>{sides.join(" + ")} = {P}</O> }
    );
    return { frames: sc.frames, at: { ask: ask0, known: all, minus: all, done: all } };
  }
  const ask = sc.snap(
    <>
      The perimeter is <O>{P} {unit}</O>. One side has no number.
    </>
  );
  known.forEach((_, j) => {
    const i = j >= missing ? j + 1 : j;
    sc.g(`side${i}`, { drawn: true, delay: 200 + j * 500 });
  });
  const knownK = sc.snap(
    <>
      Add the sides you know: {known.join(" + ")} = <O>{kSum}</O>.
    </>,
    { work: <O>{known.join(" + ")} = {kSum}</O> }
  );
  sc.g(`side${missing}`, { drawn: true, delay: 300 });
  const minus = sc.snap(
    <>
      The whole way around is {P}. {P} − {kSum} = <O>{sides[missing]}</O>.
    </>,
    { work: <O>{P} − {kSum} = {sides[missing]}</O>, speak: `${P} minus ${kSum} is ${sides[missing]}.` }
  );
  sc.conceal(`l${missing}`).reveal("ans");
  const done = sc.snap(
    <>
      The missing side is <O>{withUnit(sides[missing], unit)}</O>.
    </>
  );
  return { frames: sc.frames, at: { ask, known: knownK, minus, done } };
}

export interface RectCompare {
  /** Each rectangle: [long, wide]. */
  rects: [number, number][];
  /** "area": the perimeters match, find each area. "perim": the areas match, find each perimeter. */
  find: "area" | "perim";
  ask?: string;
  names?: string[];
  /** Piece id prefix, so two scenes' frames can play one after the other. */
  prefix?: string;
}

/**
 * Rectangles side by side with their sides marked. Frames: ask, r0, r1,
 * (r2), end. "area": rows fill in and the area shows; "perim": the outline
 * lights orange and the perimeter shows.
 */
export function compareRectFrames(o: RectCompare): Built<"ask" | "r0" | "r1" | "r2" | "end"> {
  const n = o.rects.length;
  const maxL = Math.max(...o.rects.map((r) => r[0]));
  const maxW = Math.max(...o.rects.map((r) => r[1]));
  const s = Math.max(12, Math.min(24, Math.floor((n === 3 ? 210 : 280) / (n * maxL)), Math.floor(110 / maxW)));
  const gap = 46;
  const y0 = 56;
  let x = 30;
  const xs: number[] = [];
  for (const [L] of o.rects) {
    xs.push(x);
    x += L * s + gap;
  }
  const sc = new AreaScene(Math.max(x, 300), y0 + maxW * s + 70, s);
  const P = o.prefix ?? "";
  const names = o.names ?? o.rects.map((_, i) => String.fromCharCode(65 + i));
  o.rects.forEach(([L, W], i) => {
    const x0 = xs[i];
    sc.text(`${P}n${i}`, x0 + (L * s) / 2, 4, names[i], INK, 16);
    sc.shape(`${P}b${i}`, { pts: rectPts(x0, y0, L * s, W * s), fill: PAPER, stroke: INK, sw: 2.5 });
    sc.rows(`${P}g${i}`, x0, y0, rectRows(W, L), { fill: BLUE_SOFT, stroke: BLUE, five: false });
    sc.shape(`${P}o${i}`, { pts: rectPts(x0, y0, L * s, W * s), fill: "none", stroke: ORANGE, sw: 6, op: 0 });
    sc.text(`${P}t${i}`, x0 + (L * s) / 2, y0 - 26, String(L), INK, 15);
    sc.text(`${P}s${i}`, x0 - 12, y0 + (W * s) / 2 - 10, String(W), INK, 15);
    sc.text(`${P}v${i}`, x0 + (L * s) / 2, y0 + W * s + 10, o.find === "area" ? String(L * W) : String(2 * (L + W)), o.find === "area" ? VIOLET : ORANGE, 18, true);
  });
  const same = o.find === "area" ? 2 * (o.rects[0][0] + o.rects[0][1]) : o.rects[0][0] * o.rects[0][1];
  const ask = sc.snap(
    o.ask ?? (o.find === "area" ? <>Each has a perimeter of {same} units. Find each area.</> : <>Each has an area of {same} square units. Find each perimeter.</>)
  );
  const steps: number[] = [];
  o.rects.forEach(([L, W], i) => {
    if (o.find === "area") {
      for (let r = 0; r < W; r++) sc.showRow(`${P}g${i}`, r, 200 + r * 350);
      sc.reveal(`${P}v${i}`, 200 + W * 350);
      steps.push(
        sc.snap(
          <>
            {names[i]}: <A>{rowsOf(W, L)}</A> = <C>{L * W}</C> square units.
          </>
        )
      );
    } else {
      for (let r = 0; r < W; r++) sc.showRow(`${P}g${i}`, r);
      sc.g(`${P}o${i}`, { op: 1, delay: 200 });
      sc.reveal(`${P}v${i}`, 700);
      steps.push(
        sc.snap(
          <>
            {names[i]}: {L} + {W} = {L + W}, {L + W} + {L + W} = <O>{2 * (L + W)}</O> units.
          </>
        )
      );
    }
  });
  const end = sc.snap(
    o.find === "area" ? (
      <>
        The same perimeter, but not the same <C>area</C>.
      </>
    ) : (
      <>
        The same area, but not the same <O>perimeter</O>.
      </>
    )
  );
  return { frames: sc.frames, at: { ask, r0: steps[0], r1: steps[1], r2: steps[2] ?? steps[1], end } };
}

/**
 * A rectangle: the top is L, the side is "?", the perimeter is given. Half
 * of the way around is the top and one side. Frames: ask, half, minus, done.
 */
export function rectHalfFrames(L: number, W: number, unit = "centimeters"): Built<"ask" | "half" | "minus" | "done"> {
  const s = Math.max(14, Math.min(30, Math.floor(220 / L), Math.floor(130 / W)));
  const x0 = 52;
  const y0 = 40;
  const w = L * s;
  const h = W * s;
  const P = 2 * (L + W);
  const half = L + W;
  const sc = new AreaScene(x0 + w + 70, y0 + h + 46, s);
  sc.shape("rect", { pts: rectPts(x0, y0, w, h), fill: PAPER, stroke: INK, sw: 3 });
  sc.line("top", { a: [x0, y0], b: [x0 + w, y0], color: ORANGE, sw: 7, drawn: false });
  sc.line("right", { a: [x0 + w, y0], b: [x0 + w, y0 + h], color: ORANGE, sw: 7, drawn: false });
  sc.text("lTop", x0 + w / 2, y0 - 30, String(L), INK, 17);
  sc.text("q", x0 + w + 18, y0 + h / 2 - 11, "?", VIOLET, 18);
  sc.text("ans", x0 + w + 18, y0 + h / 2 - 11, String(W), ORANGE, 18, true);
  sc.text("pT", x0 + w / 2, y0 + h + 10, `Perimeter: ${P} ${unit}`, ORANGE, 16);
  const ask = sc.snap(
    <>
      The perimeter is <O>{P}</O>. The top is {L}. How long is the side?
    </>
  );
  sc.g("top", { drawn: true, delay: 200 }).g("right", { drawn: true, delay: 900 });
  const halfK = sc.snap(
    <>
      The top and one side are halfway around. Half of {P}: {half} + {half} = {P}. So halfway is <O>{half}</O>.
    </>,
    { work: <O>{half} + {half} = {P}</O>, speak: `The top and one side are halfway around. ${half} plus ${half} is ${P}. So halfway is ${half}.` }
  );
  const minus = sc.snap(
    <>
      {half} − {L} = <O>{W}</O>.
    </>,
    { work: <O>{half} − {L} = {W}</O>, speak: `${half} minus ${L} is ${W}.` }
  );
  sc.conceal("q").reveal("ans");
  const done = sc.snap(
    <>
      The side is <O>{W}</O>. Check: {L} + {W} = {half}, {half} + {half} = {P}.
    </>
  );
  return { frames: sc.frames, at: { ask, half: halfK, minus, done } };
}

/** Two rectangles with the same perimeter (find areas) or the same area (find perimeters). */
export function fencePair(find: "area" | "perim"): [number, number][] {
  if (find === "area") {
    const half = randInt(6, 10);
    // Rule page Q2 (2026-12-05): each area is easy to skip count (skipOk); every half keeps 2+ pairs.
    const Ls = shuffle(Array.from({ length: half - 1 }, (_, i) => i + 1).filter((L) => L >= half - L && L <= 9 && half - L <= 6 && half - L >= 2 && skipOk(half - L, L)));
    const [a, b] = Ls;
    return [
      [a, half - a],
      [b, half - b],
    ];
  }
  const area = pick([12, 16, 18, 20, 24]);
  const pairs = Array.from({ length: 12 }, (_, i) => i + 1)
    .filter((w) => area % w === 0 && area / w >= w && area / w <= 10 && w <= 6)
    .map((w) => [area / w, w] as [number, number]);
  const [p, q] = shuffle(pairs);
  return [p, q];
}

