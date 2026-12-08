import type { ReactNode } from "react";
import { GeoScene } from "../../../shared/anim/GeoNodes";
import { diagramFont } from "../../../shared/lib/palette";
import {
  INK,
  PART_SOFT,
  StageFr,
  VIOLET,
  VIOLET_T,
  Say,
  arcs,
  bar,
  countInside,
  cutBar,
  fillParts,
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
  showLine,
  word,
  type BarRef,
  type Built,
} from "../../../shared/anim/FractionKit";

/*
 * Unit 3 pictures (Fractions Equal to Whole Numbers, 3.NF.3c).
 *   - wholesFrames: whole bars end to end, cut into d parts; count the blue
 *     parts across the bars; full bars are wholes; hop on the line below.
 *   - overOneFrames: w uncut wholes (w = w over 1), then each cut into k
 *     parts (w = w·k over k). No "multiple", no "divides evenly" (curriculum fix).
 */

export const W = 360;
export const H = 250;
const X0 = 30;
const TW = 300;
const BY = 44;
const BH = 46;
const LY = 150;

/** "6/3 = 2" on the stage (stacked). */
export function Eq({ n, d, rhs, plain }: { n: number | string; d: number | string; rhs: ReactNode; plain?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: diagramFont, fontWeight: 800, fontSize: 26, color: INK }}>
      <StageFr n={n} d={d} size={26} plain={plain} />
      <span>=</span>
      <span style={{ color: plain ? INK : VIOLET_T }}>{rhs}</span>
    </span>
  );
}

function bars(sc: GeoScene, count: number, d: number, blue: number, o: { cut?: boolean; blueNow?: boolean } = {}): BarRef[] {
  const bw = TW / count;
  const out: BarRef[] = [];
  for (let i = 0; i < count; i++) {
    const has = Math.max(0, Math.min(d, blue - i * d));
    out.push(bar(sc, `b${i}`, X0 + i * bw, BY, bw, BH, d, { blue: o.blueNow ? Array.from({ length: has }, (_, j) => j) : [], cut: o.cut }));
    sc.shape(`ring${i}`, { d: rectD(X0 + i * bw + 3, BY - 3, bw - 6, BH + 6), fill: "none", stroke: VIOLET, sw: 5, op: 0 });
    word(sc, `wl${i}`, X0 + i * bw + bw / 2, BY - 30, i === 0 ? "1 whole" : `${i + 1} wholes`, { size: 15, color: VIOLET_T });
  }
  return out;
}

export interface WholesOpts {
  /** The Watch: parts fill as they are counted; no "rest" step. */
  watch?: boolean;
  /** A number line under the bars (hop and land). */
  line?: boolean;
  /** The Watch's first example: say what a whole number is (round 1 E1-06). */
  wholeWord?: boolean;
  /**
   * With `watch`: this many parts are blue from the start, and the count goes
   * on from there ("count on into a 2nd bar"; round 1 C1-21).
   */
  given?: number;
}

/** `count` bars end to end in d parts each, `blue` parts blue. */
export function wholesFrames(d: number, count: number, blue: number, o: WholesOpts = {}): Built<"ask" | "count" | "wholes" | "lineAsk" | "line" | "eq" | "rest"> {
  const sc = new GeoScene(W, H);
  const given = o.watch ? (o.given ?? 0) : 0;
  const B = bars(sc, count, d, o.watch ? given : blue, { blueNow: !o.watch || given > 0 });
  const full = Math.floor(blue / d);
  const r = blue % d;
  const whole = r === 0;
  const L = nline(sc, "L", X0, X0 + TW, LY, d, count, { op: 0 });
  arcs(sc, "h", L, 0, blue);
  hopDot(sc, "dot", L, 0, false);
  sc.label("eq", W / 2, 192, <Eq n={blue} d={d} rhs={whole ? full : "?"} />, { hide: true });

  const ask = sc.snap(o.watch ? `Here ${count === 1 ? "is 1 whole" : `are ${count} wholes`}, cut into ${many(d)}.` : `Each bar is 1 whole, cut into ${many(d)}.`);
  // Count across the bars (count on into the next bar).
  let k = 0;
  B.forEach((b, i) => {
    const has = Math.max(0, Math.min(d, blue - i * d));
    const parts = Array.from({ length: has }, (_, j) => j).filter((j) => i * d + j >= given);
    if (!parts.length) return;
    if (o.watch) fillParts(sc, b, parts, { start: given + k + 1, delay: 300 + k * 650, step: 650 });
    else countInside(sc, b, parts, { start: k + 1, delay: 300 + k * 650, step: 650 });
    k += parts.length;
  });
  const countK = sc.snap(given ? `${cap(fw(given, d))} fill 1 bar. Count on: ${nums(blue, given + 1)}.` : `Count the ${many(d)}: ${nums(blue)}.`);
  for (let i = 0; i < full; i++) {
    sc.g(`ring${i}`, { op: 1 });
    show(sc, `wl${i}`);
  }
  const wholes = sc.snap(
    whole
      ? `${cap(fw(blue, d))} fill ${full === 1 ? "1 whole bar" : `${full} whole bars`}. No parts are left over.`
      : full === 0
        ? `${cap(fw(blue, d))} ${blue === 1 ? "does" : "do"} not fill 1 whole bar.`
        : `${cap(fw(blue, d))} fill ${full === 1 ? "1 whole bar" : `${full} whole bars`} and ${r} more ${r === 1 ? "part" : "parts"}.`
  );
  let line = wholes;
  let lineAsk = wholes;
  if (o.line) {
    B.forEach((b) => hideInside(sc, b));
    showLine(sc, L);
    // Round 3 C3-05: outside the Watch, the empty line (dot at 0) is its own
    // frame, so a question about "the line" is asked with the line on screen.
    if (!o.watch) lineAsk = sc.snap(`Here is a number line from 0 to ${count}.`);
    hops(sc, "h", L, 0, blue, { dot: "dot", delay: 500, step: 550 });
    line = sc.snap(whole ? `Hop ${fw(blue, d)} on the line. You land on ${full}.` : `Hop ${fw(blue, d)} on the line. You land between ${full} and ${full + 1}.`);
  }
  let eq = line;
  if (whole) {
    show(sc, "eq");
    // Round 2 E2-50: name the number before calling it a whole number.
    eq = sc.snap(`${cap(fw(blue, d))} = ${full}. ${full} is a whole number.`);
    if (o.wholeWord) eq = sc.snap("Whole numbers are 0, 1, 2, 3 and so on.");
  } else {
    sc.set("eq", { node: <StageFr n={blue} d={d} size={26} />, hide: false });
    eq = sc.snap(`${cap(fw(blue, d))} is not a whole number. It is between ${full} and ${full + 1}.`);
  }
  let rest = eq;
  if (!whole && !o.watch) {
    const b = B[full];
    B.forEach((bb) => hideInside(sc, bb));
    for (let j = r; j < d; j++) {
      sc.g(`${b.pre}p${j}`, { fill: PART_SOFT, delay: 300 + (j - r) * 650 });
      sc.set(`${b.pre}b${j}`, { node: <Say size={18} color={VIOLET_T}>{j - r + 1}</Say>, hide: false, delay: 300 + (j - r) * 650 });
    }
    sc.g(`ring${full}`, { op: 1, delay: 300 + (d - r) * 650 });
    show(sc, `wl${full}`, 300 + (d - r) * 650);
    rest = sc.snap(`${d - r} more ${d - r === 1 ? `${one(d)} fills` : `${many(d)} fill`} the bar. Then it is ${full + 1 === 1 ? "1 whole" : `${full + 1} wholes`}.`);
  }
  return { frames: sc.frames, at: { ask, count: countK, wholes, lineAsk, line, eq, rest } };
}

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/** w wholes: w = w over 1; then each whole cut into k parts: w = w·k over k. */
export function overOneFrames(w: number, k: number, o: { plain?: boolean } = {}): Built<"ask" | "count" | "over1" | "cut" | "count2" | "eq2"> {
  const sc = new GeoScene(W, H);
  const B = bars(sc, w, k, w * k, { cut: false, blueNow: true });
  const small = w * k > 8;
  B.forEach((b, i) => sc.label(`wn${i}`, b.x + b.w / 2, BY + BH / 2 - 13, <Say size={22} color="#fff">{i + 1}</Say>, { hide: true }));
  sc.label("eq1", W / 2, 130, <Eq n={w} d={1} rhs={w} plain={o.plain} />, { hide: true });
  sc.label("eq2", W / 2, 190, <Eq n={w * k} d={k} rhs={w} plain={o.plain} />, { hide: true });
  const ask = sc.snap(`Here are ${w} wholes.`);
  B.forEach((_, i) => sc.set(`wn${i}`, { hide: false, delay: 300 + i * 700 }));
  const count = sc.snap(`Count the wholes: ${nums(w)}. ${w} wholes.`);
  show(sc, "eq1");
  const over1 = sc.snap(`Each whole is 1 part. Count the parts: ${w}. ${w} is ${w} over 1.`);
  B.forEach((_, i) => sc.set(`wn${i}`, { hide: true }));
  B.forEach((b, i) => cutBar(sc, b, undefined, 300 + i * 500, 250));
  const word2 = k === 2 ? "in half" : `into ${k} equal parts`;
  const cut = sc.snap(`Cut each whole ${word2}.`);
  let c = 0;
  B.forEach((b) => {
    for (let j = 0; j < k; j++) {
      sc.set(`${b.pre}b${j}`, { node: <Say size={small ? 14 : 18} color="#fff">{c + 1}</Say>, hide: false, delay: 300 + c * 450 });
      c++;
    }
  });
  const count2 = sc.snap(`Count the ${many(k)}: ${nums(w * k)}.`);
  show(sc, "eq2");
  const eq2 = sc.snap(`${cap(fw(w * k, k))} make ${w} wholes. ${w} = ${fw(w * k, k)} too.`);
  return { frames: sc.frames, at: { ask, count, over1, cut, count2, eq2 } };
}

/**
 * A number line from 0 to `wn` in d spaces per whole (round 1 fix C1-09,
 * 3.NF.3c "locate 4/4 and 1 at the same point"): hop kd d-ths and land on k;
 * then keep hopping to k + 1. Round 2 C2-01: the line runs 1 or 2 wholes past
 * k (`wn` = k + 1 or k + 2, drawn by the caller), so "the label before the end"
 * is not the answer.
 */
export function lineWholesFrames(d: number, k: number, wn = k + 1): Built<"ask" | "hint" | "hopK" | "land" | "hopNext" | "next"> {
  const sc = new GeoScene(W, 200);
  const y = 130;
  const L = nline(sc, "L", X0, X0 + TW, y, d, wn);
  arcs(sc, "h", L, 0, (k + 1) * d);
  hopDot(sc, "dot", L, 0, false);
  sc.shape("ringW", { d: rectD(L.X(0) - 6, y - 20, L.X(d) - L.X(0) + 12, 40), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.shape("ringK", { d: rectD(L.X(k * d) - 16, y + 12, 32, 30), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.shape("ringN", { d: rectD(L.X((k + 1) * d) - 16, y + 12, 32, 30), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.label("F", L.X(k * d), 6, <StageFr n={k * d} d={d} size={20} />, { hide: true });
  const ask = sc.snap(`A number line in ${many(d)}, from 0 to ${wn}.`);
  sc.g("ringW", { op: 1 });
  const hint = sc.snap(`${cap(fw(d, d))} make 1 whole. Count a whole at a time.`);
  sc.g("ringW", { op: 0 });
  hops(sc, "h", L, 0, k * d, { dot: "dot", delay: 300, step: 450 });
  const hopK = sc.snap(`Hop ${fw(k * d, d)} from 0: ${nums(k * d)}.`);
  show(sc, "F");
  sc.g("ringK", { op: 1 });
  const land = sc.snap(`You land on ${k}. ${cap(fw(k * d, d))} and ${k} are the same point.`);
  sc.g("ringK", { op: 0 });
  sc.set("F", { hide: true });
  hops(sc, "h", L, k * d, (k + 1) * d, { dot: "dot", delay: 300, step: 450 });
  const hopNext = sc.snap(`Keep hopping to ${k + 1}: ${nums((k + 1) * d, k * d + 1)}.`);
  sc.g("ringN", { op: 1 });
  const next = sc.snap(`${cap(fw((k + 1) * d, d))} = ${k + 1}.`);
  return { frames: sc.frames, at: { ask, hint, hopK, land, hopNext, next } };
}

/** How far past k the "Land on a whole number" line runs (round 2 C2-01): 1 or 2 wholes, keeping d · wn ≤ 16 marks. */
export const landOnEnd = (d: number, k: number) => {
  const opts = [k + 1, k + 2].filter((wn) => d * wn <= 16);
  return opts[Math.floor(Math.random() * opts.length)];
};

/**
 * One "A whole number?" draw (round 2 C2-03 / C2-04; shared by Practice and the
 * Test so they stay the same). `whole` is decided first (half and half).
 *   - Whole: k = 1, 2 or 3 (a third each). k = 2 shows 2 bars or 3 bars (the
 *     last one empty). k = 1 never shows an empty bar next to the full one
 *     (round 2 English note); k = 3 shows 3 bars.
 *   - Not whole: k + 1 bars, k = 0 (one bar, less than 1; 1 in 3), 1 (1 in 6)
 *     or 2 (1 in 2). "How many more" is drawn evenly from 1 to d − 1.
 *   - So each bar count is Yes about half the time (the count predicts nothing).
 *   - No halves (they would always be "1 more"); d = 6 only with 1 or 2 bars
 *     (3 bars of sixths are too small to count in).
 */
export function wholeOrNotDraw(whole: boolean) {
  if (whole) {
    const k = 1 + Math.floor(Math.random() * 3);
    const count = k === 2 && Math.random() < 0.5 ? 3 : k;
    const d = count >= 3 ? (Math.random() < 0.5 ? 3 : 4) : [3, 4, 6][Math.floor(Math.random() * 3)];
    return { d, k, count, r: 0, n: k * d, more: 0 };
  }
  const u = Math.random();
  const k = u < 1 / 3 ? 0 : u < 1 / 2 ? 1 : 2;
  const count = k + 1;
  const d = count >= 3 ? (Math.random() < 0.5 ? 3 : 4) : [3, 4, 6][Math.floor(Math.random() * 3)];
  const more = 1 + Math.floor(Math.random() * (d - 1));
  const r = d - more;
  return { d, k, count, r, n: k * d + r, more };
}
