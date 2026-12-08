import { GeoScene, sectorPath } from "../../../shared/anim/GeoNodes";
import {
  INK,
  ORANGE_T,
  PART,
  PAPER,
  RED,
  VIOLET,
  bar,
  countBelow,
  countInside,
  cutBar,
  fillParts,
  frLabel,
  fw,
  nParts,
  hideBelow,
  hideInside,
  nums,
  one,
  pie,
  rectD,
  setFr,
  word,
  show,
  type BarRef,
  type Built,
} from "../../../shared/anim/FractionKit";

/*
 * Unit 1 pictures (What a Fraction Is, 3.NF.1). One builder per picture; the
 * Watch, the Check show-its and Practice Show me play the same steps.
 *   - nameFrames: a bar or a circle in equal parts, some blue: count the
 *     parts, each part is 1 fourth, count the blue parts, write bottom then top.
 *   - unequalFrames: parts that may not be equal: lay a real part on the blue
 *     part (it fits, or a red gap).
 *   - eighthsFrames: the "Show 5 eighths" tab (cut in half, half again, half
 *     again; denominator and numerator named once).
 */

export const W = 360;
export const H = 230;

const ringPart = (sc: GeoScene, id: string, b: BarRef, i: number, isPie: boolean, d: number) => {
  if (isPie) {
    const cx = b.x + b.w / 2;
    const cy = b.y + b.h / 2;
    const r = b.w / 2;
    sc.shape(id, { d: sectorPath(cx, cy, r + 3, -90 + (360 / d) * i, -90 + (360 / d) * (i + 1)), fill: "none", stroke: VIOLET, sw: 5, op: 0 });
  } else sc.shape(id, { d: rectD(b.left(i) - 3, b.y - 3, b.left(i + 1) - b.left(i) + 6, b.h + 6), fill: "none", stroke: VIOLET, sw: 5, op: 0 });
};

export interface NameOpts {
  pie?: boolean;
  /** The Watch: starts at 1 whole, the cuts draw, the blue parts fill as they are counted; no hint frames. */
  watch?: boolean;
  /** The Watch's bridge line from MG5 ("Equal shares are equal parts."). */
  bridge?: boolean;
  /** Blue parts and the fraction are there from the start (a Check / Practice picture). */
  showFr?: boolean;
  /** Add a "count the white parts" step (after the blue count). */
  white?: boolean;
  /** The last caption. */
  end?: string;
  /** The blue parts are not there at the start; they fill in at the "blue" step (round 1 C1-22: a hint never shows the answer). */
  fill?: boolean;
  /** The Watch: one more step moves a blue part to the end ("still 3 fourths"; round 1 C1-23). */
  apart?: boolean;
}

/** A bar (or circle) in d equal parts with `blue` parts blue. */
export function nameFrames(d: number, blue: number[], o: NameOpts = {}): Built<"whole" | "ask" | "hint" | "parts" | "each" | "blue" | "white" | "bottom" | "write" | "end" | "apart"> {
  const sc = new GeoScene(W, H);
  const n = blue.length;
  const isPie = !!o.pie;
  const later = !!(o.watch || o.fill);
  const b: BarRef = isPie ? pie(sc, "q", 130, 112, 88, d, { blue: later ? [] : blue, cut: !o.watch }) : bar(sc, "q", 20, 78, 250, 58, d, { blue: later ? [] : blue, cut: !o.watch });
  sc.shape("ringW", { d: isPie ? sectorPath(130, 112, 92, 0, 360) : rectD(16, 74, 258, 66), fill: "none", stroke: VIOLET, sw: 5, op: 0 });
  for (let i = 0; i < d; i++) ringPart(sc, `r${i}`, b, i, isPie, d);
  word(sc, "wholeW", isPie ? 130 : 145, isPie ? 0 : 40, "1 whole", { size: 18, color: VIOLET });
  frLabel(sc, "each", isPie ? 290 : b.cx(0), isPie ? 20 : 8, 1, d, { size: 18 });
  const FX = 318;
  frLabel(sc, "F", FX, 70, n, d, { size: 32, hide: !o.showFr });

  let whole = 0;
  let ask: number;
  if (o.watch) {
    sc.g("ringW", { op: 1 });
    show(sc, "wholeW");
    whole = sc.snap("Here is 1 whole.");
    sc.g("ringW", { op: 0 });
    sc.set("wholeW", { hide: true });
    cutBar(sc, b, undefined, 500, 350);
    ask = sc.snap(o.bridge ? `Equal shares are equal parts. Cut it into ${d} equal parts.` : `Cut it into ${d} equal parts.`);
  } else ask = sc.snap(isPie ? "Here is a circle cut into equal parts." : "Here is a bar cut into equal parts.");
  let hint = ask;
  if (!o.watch) {
    sc.g("ringW", { op: 1 });
    hint = sc.snap("Count each part once.");
    sc.g("ringW", { op: 0 });
  }
  countBelow(sc, b, d, 300, 700);
  const parts = sc.snap(`Count the equal parts: ${nums(d)}. ${d} equal parts.`);
  sc.g("r0", { op: 1 });
  show(sc, "each");
  const each = sc.snap(`Each part is 1 ${one(d)}.`);
  sc.g("r0", { op: 0 });
  sc.set("each", { hide: true });
  hideBelow(sc, b);
  if (later) fillParts(sc, b, blue, { delay: 300 });
  else countInside(sc, b, blue, { delay: 300 });
  const blueK = sc.snap(`Count the blue parts: ${nums(n)}. ${fw(n, d)}.`);
  let white = blueK;
  if (o.white) {
    hideInside(sc, b);
    const whites = Array.from({ length: d }, (_, i) => i).filter((i) => !blue.includes(i));
    countInside(sc, b, whites, { delay: 300, color: INK });
    white = sc.snap(`Count the white parts: ${nums(whites.length)}. ${fw(whites.length, d)}.`);
  }
  hideInside(sc, b);
  setFr(sc, "F", " ", d, { size: 32 });
  for (let i = 0; i < d; i++) sc.set(`qn${i}`, { hide: false });
  const bottom = sc.snap(`The bottom number tells the equal parts: ${d}.`);
  hideBelow(sc, b);
  setFr(sc, "F", n, d, { size: 32 });
  blue.forEach((i) => sc.g(`r${i}`, { op: 1 }));
  const write = sc.snap(`The top number tells the blue parts: ${n}.`);
  blue.forEach((i) => sc.g(`r${i}`, { op: 0 }));
  const end = sc.snap(o.end ?? `${cap1(fw(n, d))} is ${nParts(n)}. Each part is 1 ${one(d)}.`);
  let apart = end;
  if (o.apart && n > 1 && n < d) {
    const from = blue[n - 1];
    const to = d - 1;
    sc.g(`qp${from}`, { fill: PAPER, delay: 300 });
    sc.g(`qp${to}`, { fill: PART, delay: 700 });
    sc.g(`r${to}`, { op: 1, delay: 700 });
    apart = sc.snap(`Move a blue part to the end. The blue parts are apart. It is still ${fw(n, d)}.`);
    sc.g(`r${to}`, { op: 0 });
  }
  return { frames: sc.frames, at: { whole, ask, hint, parts, each, blue: blueK, white, bottom, write, end, apart } };
}

const cap1 = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/** Part sizes (of 1) for parts that are NOT equal; part 0 (the blue one) is clearly not 1 / d. */
const UNEQUAL: Record<number, number[][]> = {
  2: [
    [0.62, 0.38],
    [0.36, 0.64],
  ],
  3: [
    [0.22, 0.45, 0.33],
    [0.46, 0.27, 0.27],
  ],
  4: [
    [0.36, 0.18, 0.24, 0.22],
    [0.15, 0.3, 0.3, 0.25],
  ],
  6: [
    [0.26, 0.12, 0.15, 0.17, 0.14, 0.16],
    [0.09, 0.2, 0.17, 0.18, 0.18, 0.18],
  ],
  8: [
    [0.21, 0.1, 0.12, 0.1, 0.13, 0.1, 0.12, 0.12],
    [0.07, 0.14, 0.13, 0.13, 0.14, 0.13, 0.13, 0.13],
  ],
};

/**
 * A bar in d parts, part 0 blue. `equal`: the parts are equal (it fits), or not
 * (a red gap). `watch`: the "Not fourths" example, which then makes the parts
 * equal and lays the part again.
 */
export function unequalFrames(d: number, equal: boolean, o: { watch?: boolean; variant?: number } = {}): Built<"ask" | "count" | "lay" | "name" | "fix" | "fits"> {
  const sc = new GeoScene(W, H);
  const sizes = equal ? undefined : UNEQUAL[d][(o.variant ?? 0) % 2];
  const X = 30;
  const BW = 280;
  const Y = 104;
  const BH = 54;
  const b = bar(sc, "q", X, Y, BW, BH, d, { blue: [0], sizes, plainNums: true });
  const real = BW / d;
  const blueW = b.left(1) - X;
  // A real 1 / d, dashed, that lays on the blue part.
  sc.shape("copy", { d: rectD(X, Y - 78, real, BH), fill: "rgba(91,130,232,.25)", stroke: VIOLET, sw: 4, dash: "7 5", op: 0, tf: "translate(0px, 0px)" });
  word(sc, "copyW", X + real / 2, Y - 102, `1 ${one(d)}`, { size: 15, color: VIOLET });
  const gx = Math.min(X + real, X + blueW);
  const gw = Math.abs(real - blueW);
  sc.shape("gap", { d: rectD(gx, Y - 4, gw, BH + 8), fill: "rgba(220,38,38,.18)", stroke: RED, sw: 3, op: 0 });
  word(sc, "gapW", gx + gw / 2, Y + BH + 30, "does not fit", { size: 15, color: RED });
  frLabel(sc, "F", X + real / 2, Y - 76, 1, d, { size: 22 });

  const ask = sc.snap(o.watch ? `This bar has ${d} parts. Is the blue part 1 ${one(d)}?` : `Here is a bar in ${d} parts.`);
  countBelow(sc, b, d, 300, 700);
  const count = sc.snap(`Count the parts: ${nums(d)}. ${d} parts.`);
  hideBelow(sc, b);
  sc.g("copy", { op: 1 });
  sc.g("copy", { tf: `translate(0px, 78px)`, delay: 900, ms: 900 });
  // Round 2 C2-15: the "1 fourth" word shows beside the dashed part where it lands (it used to stay at the top).
  sc.set("copyW", { hide: false, y: Y - 24, delay: 1800 });
  if (!equal) {
    sc.g("gap", { op: 1, delay: 1900 });
    show(sc, "gapW", 1900);
  }
  const lay = sc.snap(equal ? `Lay 1 ${one(d)} on the blue part. It fits.` : `Lay 1 ${one(d)} on the blue part. It does not fit.`);
  sc.set("copyW", { hide: true });
  let name: number;
  if (equal) {
    sc.g("copy", { op: 0 });
    show(sc, "F");
    name = sc.snap(`The parts are equal. The blue part is 1 ${one(d)}.`);
    return { frames: sc.frames, at: { ask, count, lay, name, fix: name, fits: name } };
  }
  name = sc.snap(`The parts are not equal. The blue part is not 1 ${one(d)}.`);
  if (!o.watch) return { frames: sc.frames, at: { ask, count, lay, name, fix: name, fits: name } };
  // Make the parts equal: the cuts slide, the parts follow.
  sc.g("copy", { op: 0, tf: "translate(0px, 0px)" });
  sc.g("gap", { op: 0 });
  sc.set("gapW", { hide: true });
  for (let i = 1; i < d; i++) sc.g(`qc${i}`, { tf: `translate(${(X + real * i - b.left(i)).toFixed(1)}px, 0px)`, ms: 1100 });
  for (let i = 0; i < d; i++) sc.g(`qp${i}`, { d: rectD(X + real * i, Y, real, BH), fill: i === 0 ? PART : PAPER, op: 1 });
  const fix = sc.snap("Make the parts equal. Slide the cuts.");
  sc.g("copy", { op: 1, tf: "translate(0px, 78px)", delay: 400, ms: 900 });
  show(sc, "F", 1300);
  const fits = sc.snap(`Now 1 ${one(d)} fits. The blue part is 1 ${one(d)}.`);
  return { frames: sc.frames, at: { ask, count, lay, name, fix, fits } };
}

/** The "Show 5 eighths" tab: halves, fourths, eighths; the bottom number (denominator), then the top number (numerator). */
export function eighthsFrames(): Built<"whole" | "half" | "fourths" | "eighths" | "bottom" | "blue" | "top"> {
  const sc = new GeoScene(W, H);
  const b = bar(sc, "q", 20, 84, 250, 58, 8, { cut: false });
  frLabel(sc, "F", 318, 76, " ", 8, { size: 32 });
  word(sc, "den", 318, 150, "denominator", { size: 13, color: ORANGE_T });
  word(sc, "num", 318, 40, "numerator", { size: 13, color: "var(--qa-text, #1f548a)" });
  const whole = sc.snap("Show 5 eighths. Start with 1 whole.");
  cutBar(sc, b, [4], 400);
  const half = sc.snap("Cut it in half.");
  cutBar(sc, b, [2, 6], 400);
  const fourths = sc.snap("Cut each half in half. Now there are 4 equal parts.");
  cutBar(sc, b, [1, 3, 5, 7], 400, 300);
  const eighths = sc.snap("Cut each part in half again. Now there are 8 equal parts.");
  countBelow(sc, b, 8, 200, 450);
  show(sc, "F");
  show(sc, "den");
  const bottom = sc.snap("The bottom number is 8. It is the denominator.");
  hideBelow(sc, b);
  sc.set("den", { hide: true });
  fillParts(sc, b, [0, 1, 2, 3, 4], { delay: 300 });
  const blue = sc.snap("Count 5 eighths: 1, 2, 3, 4, 5.");
  hideInside(sc, b);
  setFr(sc, "F", 5, 8, { size: 32 });
  show(sc, "num");
  const top = sc.snap("The top number is 5. It is the numerator.");
  return { frames: sc.frames, at: { whole, half, fourths, eighths, bottom, blue, top } };
}
