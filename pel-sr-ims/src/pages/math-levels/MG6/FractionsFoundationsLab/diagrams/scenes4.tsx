import { GeoScene } from "../../../shared/anim/GeoNodes";
import {
  RED,
  StageFr,
  VIOLET,
  arcs,
  bar,
  countInside,
  cutBar,
  frLabel,
  fw,
  hideInside,
  hopDot,
  hops,
  many,
  nline,
  nums,
  one,
  rectD,
  show,
  word,
  type Built,
} from "../../../shared/anim/FractionKit";
import { Eq } from "./scenes3";

/*
 * Unit 4 pictures (Equivalent Fractions, 3.NF.3a/b). Equivalents come from
 * cutting each part again (decision 10; no "times 2" rule).
 *   - cutAgainFrames: n / d, each part cut into k: count the small blue parts.
 *   - twoBarsFrames: two bars, the same whole; do the blue ends match?
 *   - twoLinesFrames: two number lines; are the points at the same place?
 */

export const W = 360;

const cutWord = (k: number) => (k === 2 ? "in half" : `into ${k} equal parts`);

/** n / d; each part cut into k; nk / dk. */
export function cutAgainFrames(n: number, d: number, k: number, o: { plain?: boolean } = {}): Built<"ask" | "cut" | "count" | "eq"> {
  const sc = new GeoScene(W, 210);
  const D = d * k;
  const b = bar(sc, "q", 20, 44, 250, 58, D, { blue: Array.from({ length: n * k }, (_, i) => i), cut: false });
  for (let i = k; i < D; i += k) sc.g(`qc${i}`, { drawn: true });
  frLabel(sc, "F", 318, 40, n, d, { size: 28, hide: false, plain: o.plain });
  sc.label("eq", W / 2, 140, <Eq n={n} d={d} plain={o.plain} rhs={<StageFr n={n * k} d={D} size={26} plain={o.plain} />} />, { hide: true });
  const ask = sc.snap(`${cap(fw(n, d))} is blue.`);
  const sub: number[] = [];
  for (let i = 1; i < D; i++) if (i % k) sub.push(i);
  for (const i of sub) sc.g(`qc${i}`, { sw: 2.5 });
  cutBar(sc, b, sub, 400, 250);
  const cut = sc.snap(`Cut each ${one(d)} ${cutWord(k)}. Now there are ${D} equal parts: ${many(D)}.`);
  countInside(sc, b, Array.from({ length: n * k }, (_, i) => i), { delay: 300, step: 600 });
  sc.set("F", { node: <StageFr n={n * k} d={D} size={28} plain={o.plain} /> });
  const count = sc.snap(`Count the blue ${many(D)}: ${nums(n * k)}. ${cap(fw(n * k, D))}.`);
  hideInside(sc, b);
  sc.set("F", { hide: true });
  show(sc, "eq");
  const eq = sc.snap(`${cap(fw(n, d))} = ${fw(n * k, D)}. Same amount, more parts. They are equivalent.`);
  return { frames: sc.frames, at: { ask, cut, count, eq } };
}

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/**
 * Two bars, the same whole: top n1 / d1 (its parts cut again into k, when
 * k > 1), bottom n2 / d2. Do the blue ends match?
 */
export function twoBarsFrames(top: [number, number], bot: [number, number], k = 1, o: { plain?: boolean } = {}): Built<"ask" | "cut" | "count" | "ends" | "say"> {
  const sc = new GeoScene(W, 220);
  const [n1, d1] = top;
  const [n2, d2] = bot;
  const D = d1 * k;
  const X = 20;
  const BW = 250;
  const t = bar(sc, "t", X, 30, BW, 50, D, { blue: Array.from({ length: n1 * k }, (_, i) => i), cut: false });
  for (let i = k; i < D; i += k) sc.g(`tc${i}`, { drawn: true });
  bar(sc, "u", X, 130, BW, 50, d2, { blue: Array.from({ length: n2 }, (_, i) => i) });
  frLabel(sc, "Ft", 318, 26, n1, d1, { size: 24, hide: false, plain: o.plain });
  frLabel(sc, "Fu", 318, 126, n2, d2, { size: 24, hide: false, plain: o.plain });
  const xa = X + (BW * n1) / d1;
  const xb = X + (BW * n2) / d2;
  const same = n1 * d2 === n2 * d1;
  sc.line("end", { a: [xa, 18], b: [xa, 194], color: VIOLET, sw: 3.5, drawn: false });
  sc.shape("gap", { d: rectD(Math.min(xa, xb), 126, Math.abs(xa - xb) || 1, 58), fill: "rgba(220,38,38,.18)", stroke: RED, sw: 3, op: 0 });
  word(sc, "same", xa, 196, "same", { size: 15, color: VIOLET });
  const ask = sc.snap(`Two bars, the same whole. Is ${fw(n1, d1)} the same amount as ${fw(n2, d2)}?`);
  let cut = ask;
  if (k > 1) {
    const sub: number[] = [];
    for (let i = 1; i < D; i++) if (i % k) sub.push(i);
    for (const i of sub) sc.g(`tc${i}`, { sw: 2.5 });
    cutBar(sc, t, sub, 400, 250);
    cut = sc.snap(`Cut each ${one(d1)} ${cutWord(k)}. Now the first bar is in ${many(D)}.`);
  }
  countInside(sc, t, Array.from({ length: n1 * k }, (_, i) => i), { delay: 300, step: 600 });
  const count = sc.snap(k > 1 ? `Count the blue ${many(D)} in the first bar: ${nums(n1 * k)}.` : `Look at the blue parts in the first bar: ${fw(n1, d1)}.`);
  hideInside(sc, t);
  sc.g("end", { drawn: true, delay: 300 });
  if (same) show(sc, "same", 900);
  else sc.g("gap", { op: 1, delay: 1000 });
  const ends = sc.snap(
    same ? "Draw a line down from where the blue ends in the first bar. The ends match." : "Draw a line down from where the blue ends in the first bar. The ends do not match."
  );
  const say = sc.snap(same ? `Same amount. ${cap(fw(n1, d1))} and ${fw(n2, d2)} are equivalent.` : `Not the same amount. ${cap(fw(n1, d1))} and ${fw(n2, d2)} are not equivalent.`);
  return { frames: sc.frames, at: { ask, cut, count, ends, say } };
}

/**
 * Two number lines from 0 to 1 (d1 and d2 spaces), points at n1 / d1 and n2 / d2.
 * `hideB` (round 1 fix C1-01): the second point's label stays hidden until its
 * hops are counted, so a step that asks for its hops can't be copied.
 */
export function twoLinesFrames(
  a: [number, number],
  b: [number, number],
  o: { dots?: boolean; hideB?: boolean; plain?: boolean; down?: boolean } = {}
): Built<"ask" | "hopsA" | "hopsB" | "join" | "say" | "down"> {
  const sc = new GeoScene(W, 270);
  const [n1, d1] = a;
  const [n2, d2] = b;
  const LA = nline(sc, "A", 30, 320, 100, d1, 1);
  const LB = nline(sc, "B", 30, 320, 200, d2, 1);
  arcs(sc, "ha", LA, 0, n1);
  arcs(sc, "hb", LB, 0, n2);
  // Mr. Lee 2026-12-05 (Q4 follow-up): one more frame, looking down from the first point and hopping on the second line.
  const nk = (n1 * d2) / d1;
  const canDown = !!o.down && Number.isInteger(nk);
  if (canDown) arcs(sc, "hk", LB, 0, nk);
  hopDot(sc, "da", LA, o.dots ? n1 : 0, !!o.dots);
  hopDot(sc, "db", LB, o.dots ? n2 : 0, !!o.dots);
  frLabel(sc, "Fa", LA.X(n1), 2, n1, d1, { size: 22, hide: !o.dots, plain: o.plain });
  frLabel(sc, "Fb", LB.X(n2), 226, n2, d2, { size: 20, hide: !o.dots || !!o.hideB, plain: o.plain });
  const same = n1 * d2 === n2 * d1;
  sc.line("join", { a: [LA.X(n1), 108], b: [LA.X(n1), 192], color: same ? VIOLET : RED, sw: 3.5, drawn: false });
  word(sc, "jw", LA.X(n1) + (LA.X(n1) > 250 ? -44 : 44), 140, same ? "same point" : "not the same", { size: 14, color: same ? VIOLET : RED });
  const ask = sc.snap(o.dots ? `Two number lines, ${many(d1)} and ${many(d2)}.` : `Two number lines: one in ${many(d1)}, one in ${many(d2)}.`);
  let hopsA = ask;
  if (!o.dots) {
    hops(sc, "ha", LA, 0, n1, { dot: "da", delay: 300, step: 650 });
    show(sc, "Fa", 300 + n1 * 650);
    hopsA = sc.snap(`Hop ${fw(n1, d1)} on the line in ${many(d1)}: ${nums(n1)}.`);
  }
  hops(sc, "hb", LB, 0, n2, { dot: o.dots ? undefined : "db", delay: 300, step: 600 });
  show(sc, "Fb", 300 + n2 * 600);
  const hopsB = sc.snap(`Hop ${fw(n2, d2)} on the line in ${many(d2)}: ${nums(n2)}.`);
  sc.g("join", { drawn: true, delay: 300 });
  show(sc, "jw", 900);
  const join = sc.snap(same ? "Draw a line down from the first point. It lands on the second point." : "Draw a line down from the first point. It misses the second point.");
  const say = sc.snap(same ? `Same point, same number. ${cap(fw(n1, d1))} and ${fw(n2, d2)} are equivalent.` : `Not the same point. They are not equivalent.`);
  let down = say;
  if (canDown) {
    // The second point's hops go away; a violet line goes down from the first point; hop to it on the second line.
    for (let k = 0; k < n2; k++) {
      sc.g(`hb${k}`, { op: 0 });
      sc.set(`hbk${k}`, { hide: true });
    }
    sc.set("jw", { hide: true });
    sc.g("join", { drawn: true, color: VIOLET });
    hops(sc, "hk", LB, 0, nk, { delay: 500, step: 600 });
    down = sc.snap(`Look straight down from ${fw(n1, d1)}. Hop on the line in ${many(d2)}: ${nums(nk)}. ${cap(fw(nk, d2))} make ${fw(n1, d1)}.`);
  }
  return { frames: sc.frames, at: { ask, hopsA, hopsB, join, say, down } };
}

