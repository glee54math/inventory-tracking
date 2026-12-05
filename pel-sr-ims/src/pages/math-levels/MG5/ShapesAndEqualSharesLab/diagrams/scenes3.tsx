import type { ReactNode } from "react";
import { GeoScene, sectorPath, type Pt } from "../../../shared/anim/GeoNodes";
import { A, B, BLUE, GREEN, INK, ORANGE, PAPER, PINK, RED, SHARE_COLORS, ShareWord, VIOLET, OneThird, Say, G, Pk, rectPts } from "./ses";
import type { Built } from "./scenes1";

/*
 * Unit 3 (2.G.3) step-by-step pictures, from the approved mockup. Each share
 * has its own color (blue, orange, green, pink) and the words that name a
 * share use its color (decision 5). Equal parts are "equal shares"; parts
 * that are not equal are "parts" (decision 2). Lay one share on another to
 * compare; cut and turn a piece instead of guessing by eye.
 */

const nums = (n: number) => Array.from({ length: n }, (_, i) => i + 1).join(", ");
export const SHARE_NAME: Record<number, { one: string; many: string }> = {
  2: { one: "a half", many: "halves" },
  3: { one: "a third", many: "thirds" },
  4: { one: "a fourth", many: "fourths" },
};
/** The color of one share of a whole cut into n (compare pictures): halves blue, thirds green, fourths pink. */
export const N_COLOR: Record<number, string> = { 2: BLUE, 3: GREEN, 4: PINK };
/** Words in the color of n's shares (compare pictures). */
export const NWord = ({ n, children }: { n: number; children: ReactNode }) => (n === 2 ? <A>{children}</A> : n === 3 ? <G>{children}</G> : <Pk>{children}</Pk>);
const soft = (c: string, a = 0.45) => (c === BLUE ? `rgba(49,87,213,${a})` : c === ORANGE ? `rgba(227,154,30,${a})` : c === GREEN ? `rgba(22,163,74,${a})` : `rgba(219,39,119,${a})`);

// ---------------------------------------------------------------------------
// A whole cut into shares
// ---------------------------------------------------------------------------

/**
 * "diagOff" and "gridOff" (round 1, SHC1-04 / SHC1-11) are NOT equal: a cut
 * from one corner to a point that is not a corner (2 parts), and a 2 × 2 cut
 * with its lines off the middle (4 parts). So triangles and grids show up in
 * No pictures too, and the cut type never tells the answer.
 */
export type Cut = "circle" | "stripesV" | "stripesH" | "grid" | "diag" | "diag2" | "diagOff" | "gridOff";

export interface Whole {
  cut: Cut;
  n: number;
  /** Each share's part of the whole (sums to 1). Default: equal. */
  fr?: number[];
  /** Top-left of the whole's box. */
  x: number;
  y: number;
  /** Box width (a circle: its diameter). */
  w: number;
  /** Box height (rectangles). */
  h?: number;
  /** "diagOff": [p] the cut ends p of the way down the right side. "gridOff": [a, b] the lines' places (fractions of the width and height). */
  off?: number[];
}

export const isEqual = (wh: Whole) => wh.cut !== "diagOff" && wh.cut !== "gridOff" && (!wh.fr || wh.fr.every((f) => Math.abs(f - 1 / wh.n) < 1e-6));
const fracs = (wh: Whole) => wh.fr ?? offFr(wh) ?? Array.from({ length: wh.n }, () => 1 / wh.n);
/** The part sizes of an off cut (share 0 is the smaller one laid on share 1). */
function offFr(wh: Whole): number[] | undefined {
  if (wh.cut === "diagOff") {
    const p = wh.off?.[0] ?? 0.5;
    return [p / 2, 1 - p / 2];
  }
  if (wh.cut === "gridOff") {
    const [a, b] = wh.off ?? [0.35, 0.4];
    return [a * b, (1 - a) * b, (1 - a) * (1 - b), a * (1 - b)];
  }
  return undefined;
}

/** Each share's outline (a path) and a point inside it for its number. */
export function shares(wh: Whole): { d: string; c: Pt }[] {
  const h = wh.h ?? wh.w;
  const { x, y, w } = wh;
  const f = fracs(wh);
  if (wh.cut === "circle") {
    const r = w / 2;
    const cx = x + r;
    const cy = y + r;
    let a = -90;
    return f.map((fr) => {
      const a0 = a;
      a += fr * 360;
      const mid = ((a0 + a) / 2) * (Math.PI / 180);
      return { d: sectorPath(cx, cy, r, a0, a), c: [cx + r * 0.58 * Math.cos(mid), cy + r * 0.58 * Math.sin(mid)] as Pt };
    });
  }
  if (wh.cut === "grid") {
    const q: [number, number][] = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    return q.map(([i, j]) => ({ d: rectD(x + (i * w) / 2, y + (j * h) / 2, w / 2, h / 2), c: [x + (i + 0.5) * (w / 2), y + (j + 0.5) * (h / 2)] as Pt }));
  }
  if (wh.cut === "gridOff") {
    const [a, b] = wh.off ?? [0.35, 0.4];
    const xs = [x, x + a * w, x + w];
    const ys = [y, y + b * h, y + h];
    const q: [number, number][] = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    return q.map(([i, j]) => ({ d: rectD(xs[i], ys[j], xs[i + 1] - xs[i], ys[j + 1] - ys[j]), c: [(xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2] as Pt }));
  }
  if (wh.cut === "diagOff") {
    const p = wh.off?.[0] ?? 0.5;
    return [
      { d: polyD([[x, y], [x + w, y], [x + w, y + h * p]]), c: [x + w * 0.72, y + h * p * 0.36] },
      { d: polyD([[x, y], [x + w, y + h * p], [x + w, y + h], [x, y + h]]), c: [x + w * 0.38, y + h * 0.66] },
    ];
  }
  if (wh.cut === "diag")
    return [
      { d: polyD([[x, y], [x, y + h], [x + w, y + h]]), c: [x + w * 0.3, y + h * 0.7] },
      { d: polyD([[x, y], [x + w, y], [x + w, y + h]]), c: [x + w * 0.7, y + h * 0.3] },
    ];
  if (wh.cut === "diag2")
    return [
      { d: polyD([[x, y], [x + w, y], [x, y + h]]), c: [x + w * 0.3, y + h * 0.3] },
      { d: polyD([[x + w, y], [x + w, y + h], [x, y + h]]), c: [x + w * 0.7, y + h * 0.7] },
    ];
  let acc = 0;
  return f.map((fr) => {
    const a0 = acc;
    acc += fr;
    return wh.cut === "stripesV"
      ? { d: rectD(x + a0 * w, y, fr * w, h), c: [x + (a0 + fr / 2) * w, y + h / 2] as Pt }
      : { d: rectD(x, y + a0 * h, w, fr * h), c: [x + w / 2, y + (a0 + fr / 2) * h] as Pt };
  });
}

const rectD = (x: number, y: number, w: number, h: number) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`;
const polyD = (p: Pt[]) => `M ${p.map((q) => `${q[0]} ${q[1]}`).join(" L ")} Z`;

/** The whole's outline. */
export function wholeD(wh: Whole): string {
  const h = wh.h ?? wh.w;
  return wh.cut === "circle" ? sectorPath(wh.x + wh.w / 2, wh.y + wh.w / 2, wh.w / 2, 0, 360) : rectD(wh.x, wh.y, wh.w, h);
}

/** The transform that lays share 0 onto share 1 (and its origin). */
export function layTf(wh: Whole): { tf: string; origin: Pt } {
  const h = wh.h ?? wh.w;
  const f = fracs(wh);
  if (wh.cut === "circle") return { tf: `rotate(${f[0] * 360}deg)`, origin: [wh.x + wh.w / 2, wh.y + wh.w / 2] };
  if (wh.cut === "stripesV") return { tf: `translate(${f[0] * wh.w}px, 0px)`, origin: [wh.x, wh.y] };
  if (wh.cut === "stripesH") return { tf: `translate(0px, ${f[0] * h}px)`, origin: [wh.x, wh.y] };
  if (wh.cut === "grid") return { tf: `translate(${wh.w / 2}px, 0px)`, origin: [wh.x, wh.y] };
  if (wh.cut === "gridOff") return { tf: `translate(${(wh.off?.[0] ?? 0.35) * wh.w}px, 0px)`, origin: [wh.x, wh.y] };
  return { tf: "rotate(180deg)", origin: [wh.x + wh.w / 2, wh.y + h / 2] };
}
const tf0 = (wh: Whole) => (wh.cut === "circle" || wh.cut === "diag" || wh.cut === "diag2" || wh.cut === "diagOff" ? "rotate(0deg)" : "translate(0px, 0px)");

/** The part of share 1 the laid share does not cover (share 1 is the bigger one in unequal cuts). */
export function gapD(wh: Whole): string | null {
  if (isEqual(wh)) return null;
  const h = wh.h ?? wh.w;
  const f = fracs(wh);
  if (f[1] <= f[0]) return null;
  if (wh.cut === "circle") {
    const r = wh.w / 2;
    return sectorPath(wh.x + r, wh.y + r, r - 3, -90 + 2 * f[0] * 360, -90 + (f[0] + f[1]) * 360);
  }
  if (wh.cut === "stripesV") return rectD(wh.x + 2 * f[0] * wh.w + 2, wh.y + 3, (f[1] - f[0]) * wh.w - 4, h - 6);
  if (wh.cut === "gridOff") {
    const [a, b] = wh.off ?? [0.35, 0.4];
    return rectD(wh.x + 2 * a * wh.w + 2, wh.y + 3, (1 - 2 * a) * wh.w - 4, b * h - 6);
  }
  if (wh.cut === "diagOff") {
    // Share 0 (the small triangle) turned half way round covers the bottom-left corner of share 1; the rest is the gap.
    const p = wh.off?.[0] ?? 0.5;
    const { x, y, w } = wh;
    return polyD([[x + 3, y + 6], [x + 3, y + h * (1 - p) - 2], [x + w - 6, y + h - 3], [x + w - 3, y + h * p + 4]]);
  }
  return rectD(wh.x + 3, wh.y + 2 * f[0] * h + 2, wh.w - 6, (f[1] - f[0]) * h - 4);
}

export interface SharesOpts {
  W: number;
  H: number;
  /** "shares" (known equal) or "parts" (not known yet). */
  word?: "shares" | "parts";
  /** One color for every share (compare pictures), else each share its own color. */
  oneColor?: string;
  /** The shape's name in captions ("circle", "rectangle", "pizza"). */
  thing?: string;
}

/** Draw a whole's shares onto a scene (ids prefixed). */
export function putWhole(sc: GeoScene, pre: string, wh: Whole, o: { oneColor?: string; op?: number } = {}) {
  const sh = shares(wh);
  sh.forEach((s, k) => sc.shape(`${pre}s${k}`, { d: s.d, fill: o.oneColor ?? SHARE_COLORS[k % 4], stroke: INK, sw: 2.5, op: o.op ?? 1 }));
  sc.shape(`${pre}w`, { d: wholeD(wh), fill: "none", stroke: INK, sw: 3, op: o.op ?? 1 });
  return sh;
}

/**
 * One whole cut into n parts. Frames: 0 ask, 1 count (numbers on the parts),
 * 2 lay share 0 on share 1 (fits / gap), 3 name (equal: share 0 ringed, "a
 * third"; not equal: "not thirds"), then still hints 4 (count: thick
 * outlines) and 5 (lay: the copy waits on share 0).
 */
export function sharesFrames(wh: Whole, o: SharesOpts): Built<"ask" | "count" | "lay" | "name" | "hintCount" | "hintLay"> {
  const sc = new GeoScene(o.W, o.H);
  const eq = isEqual(wh);
  const word = o.word ?? (eq ? "shares" : "parts");
  const one = word === "shares" ? "share" : "part";
  const sh = putWhole(sc, "", wh, { oneColor: o.oneColor });
  sh.forEach((s, k) => sc.label(`n${k}`, s.c[0], s.c[1] - 11, <Say size={19} color="#fff">{k + 1}</Say>, { hide: true }));
  const lay = layTf(wh);
  sc.shape("cp", { d: sh[0].d, fill: soft(o.oneColor ?? BLUE), stroke: VIOLET, sw: 3, dash: "7 5", op: 0, tf: tf0(wh), origin: lay.origin });
  const gap = gapD(wh);
  sc.shape("gap", { d: gap ?? "M 0 0", fill: "none", stroke: RED, sw: 3.5, op: 0 });
  sc.shape("ring", { d: sh[0].d, fill: "none", stroke: VIOLET, sw: 5, op: 0 });
  const ask = sc.snap(`Here is the ${o.thing ?? "whole"}, cut into ${word}.`);
  sh.forEach((_, k) => sc.set(`n${k}`, { hide: false, delay: 700 + k * 700 }));
  const count = sc.snap(`Count the ${word}: ${nums(wh.n)}.`);
  sh.forEach((_, k) => sc.set(`n${k}`, { hide: true }));
  sc.g("cp", { op: 1, tf: lay.tf, delay: 600 });
  if (gap) sc.g("gap", { op: 1, delay: 1700 });
  const c0 = <ShareWord k={0}>{`blue ${one}`}</ShareWord>;
  const c1 = <ShareWord k={1}>{`orange ${one}`}</ShareWord>;
  const layK = sc.snap(
    o.oneColor ? (
      eq ? (
        "Lay one share on the next one. It fits."
      ) : (
        "Lay one part on the next one. It does not fit."
      )
    ) : eq ? (
      <>
        Lay the {c0} on the {c1}. It fits.
      </>
    ) : (
      <>
        Lay the {c0} on the {c1}. It does not fit.
      </>
    )
  );
  sc.g("cp", { op: 0 }).g("gap", { op: 0 });
  if (eq) sc.g("ring", { op: 1 });
  const nm = SHARE_NAME[wh.n];
  const name = sc.snap(
    eq ? (
      <>
        {wh.n} equal shares are {nm.many}. Each share is <ShareWord k={0}>{nm.one}</ShareWord> of the {o.thing ?? "whole"}.
      </>
    ) : (
      <>
        {wh.n} parts, but not the same size. They are not {nm.many}.
      </>
    )
  );
  sc.g("ring", { op: 0 });
  sh.forEach((_, k) => sc.g(`s${k}`, { sw: 4.5 }));
  const hintCount = sc.snap(`Count each ${one} once.`);
  sh.forEach((_, k) => sc.g(`s${k}`, { sw: 2.5 }));
  sc.g("cp", { op: 1, tf: tf0(wh) });
  const hintLay = sc.snap(`Lay one ${one} on the next one. Does it fit?`);
  return { frames: sc.frames, at: { ask, count, lay: layK, name, hintCount, hintLay } };
}

// ---------------------------------------------------------------------------
// Watch examples
// ---------------------------------------------------------------------------

/**
 * "Thirds of a circle": cut from the middle, pull apart, lay one share on the
 * next, thirds. Round 1 (Mr. Lee 2026-12-04, SHC1-18): 5 steps, not 8, so the
 * first-visit "Watch first" wait is about 30–40 s (it was about 68 s).
 */
export function thirdsFrames(): Built<"cut" | "apart" | "lay" | "thirds" | "whole"> {
  const sc = new GeoScene(360, 245);
  const cx = 120;
  const cy = 122;
  const r = 85;
  sc.shape("whole", { d: sectorPath(cx, cy, r, 0, 360), fill: PAPER });
  const mids: Pt[] = [];
  for (let k = 0; k < 3; k++) {
    const a0 = -90 + 120 * k;
    const mid = ((a0 + 60) * Math.PI) / 180;
    mids.push([Math.cos(mid), Math.sin(mid)]);
    sc.shape(`sh${k}`, { d: sectorPath(cx, cy, r, a0, a0 + 120), fill: SHARE_COLORS[k], sw: 2.5, op: 0, tf: "translate(0px, 0px)" });
  }
  for (let k = 0; k < 3; k++) {
    const a = ((-90 + 120 * k) * Math.PI) / 180;
    sc.line(`cut${k}`, { a: [cx, cy], b: [cx + r * Math.cos(a), cy + r * Math.sin(a)], color: INK, sw: 3, drawn: false });
  }
  sc.shape("copy", { d: sectorPath(cx, cy, r, -90, 30), fill: "rgba(49,87,213,.35)", stroke: VIOLET, sw: 4, dash: "7 5", op: 0, tf: "rotate(0deg)", origin: [cx, cy] });
  sc.shape("ring", { d: sectorPath(cx, cy, r + 2, -90, 30), fill: "none", stroke: VIOLET, sw: 5, op: 0 });
  sc.label("nm", 290, 100, <Say size={22}>thirds</Say>, { hide: true });
  sc.label("nm2", 290, 132, <Say size={14}>3 thirds make the whole</Say>, { hide: true });
  for (let k = 0; k < 3; k++) sc.g(`cut${k}`, { drawn: true, delay: 900 + k * 500 });
  // Decision 2's bridge line, said the first time.
  const cut = sc.snap("Equal parts are called equal shares. Cut 3 equal shares.");
  sc.g("whole", { op: 0 });
  for (let k = 0; k < 3; k++) {
    sc.g(`cut${k}`, { op: 0 });
    sc.g(`sh${k}`, { op: 1, tf: `translate(${(mids[k][0] * 16).toFixed(1)}px, ${(mids[k][1] * 16).toFixed(1)}px)` });
  }
  const apart = sc.snap(
    <>
      Pull them apart: <A>blue</A>, <B>orange</B>, <G>green</G>.
    </>
  );
  for (let k = 0; k < 3; k++) sc.g(`sh${k}`, { tf: "translate(0px, 0px)" });
  sc.g("copy", { op: 1, tf: "rotate(120deg)", delay: 1200 });
  const lay = sc.snap(
    <>
      Lay the <A>blue share</A> on the <B>orange share</B>. It fits.
    </>
  );
  sc.g("copy", { op: 0 });
  sc.set("nm", { hide: false });
  sc.g("ring", { op: 1 });
  const thirds = sc.snap(
    <>
      3 equal shares are thirds. Each share is <A>a third</A>
      <OneThird />.
    </>,
    { speak: "3 equal shares are thirds. Each share is a third." }
  );
  sc.g("ring", { op: 0 });
  sc.set("nm2", { hide: false });
  const whole = sc.snap("3 thirds make the whole circle.");
  return { frames: sc.frames, at: { cut, apart, lay, thirds, whole } };
}

/**
 * "Same size, new shape": two same squares; one cut down the middle, one corner
 * to corner; the triangle half is cut, its tip turns, and it lays on the
 * rectangle half: it fits.
 */
export function sameSizeFrames(): Built<"ask" | "middle" | "corner" | "q" | "turn" | "layOn" | "fits" | "whole"> {
  const sc = new GeoScene(350, 225);
  sc.shape("Lw", { pts: rectPts(30, 40, 120, 120), fill: PAPER });
  sc.shape("L1", { pts: rectPts(30, 40, 60, 120), fill: BLUE, sw: 2.5, op: 0 });
  sc.shape("L2", { pts: rectPts(90, 40, 60, 120), fill: ORANGE, sw: 2.5, op: 0 });
  sc.line("Lc", { a: [90, 40], b: [90, 160], color: INK, sw: 3, drawn: false });
  sc.shape("Rw", { pts: rectPts(200, 40, 120, 120), fill: PAPER });
  sc.shape("T2", { pts: [[200, 40], [320, 40], [320, 160]], fill: ORANGE, sw: 2.5, op: 0 });
  sc.shape("T1", { pts: [[200, 40], [200, 160], [320, 160]], fill: BLUE, sw: 2.5, op: 0 });
  sc.line("Rc", { a: [200, 40], b: [320, 160], color: INK, sw: 3, drawn: false });
  sc.shape("pA", { pts: [[200, 40], [200, 160], [260, 160], [260, 100]], fill: BLUE, sw: 2.5, op: 0, tf: "translate(0px, 0px)" });
  sc.shape("pB", { pts: [[260, 100], [260, 160], [320, 160]], fill: BLUE, sw: 2.5, op: 0, tf: "translate(0px, 0px) rotate(0deg)", origin: [260, 100] });
  sc.line("cut2", { a: [260, 100], b: [260, 160], color: VIOLET, sw: 4, drawn: false });
  sc.shape("ringL", { pts: rectPts(26, 36, 68, 128), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  // Round 1 (Mr. Lee 2026-12-04, SHE1-23): "parts" until the Watch shows they fit; then "halves".
  sc.label("hL", 90, 172, <Say size={17}>2 parts</Say>, { hide: true });
  sc.label("hR", 260, 172, <Say size={17}>2 parts</Say>, { hide: true });
  sc.label("hL2", 90, 172, <Say size={17}>2 halves</Say>, { hide: true });
  sc.label("hR2", 260, 172, <Say size={17}>2 halves</Say>, { hide: true });
  const ask = sc.snap("Two squares. They are the same size.");
  sc.g("Lc", { drawn: true, delay: 900 }).g("L1", { op: 1, delay: 1900 }).g("L2", { op: 1, delay: 1900 });
  sc.set("hL", { hide: false, delay: 1900 });
  const middle = sc.snap("Cut this one down the middle. 2 parts.");
  sc.g("Lc", { op: 0 });
  sc.g("Rc", { drawn: true, delay: 900 }).g("T1", { op: 1, delay: 1900 }).g("T2", { op: 1, delay: 1900 });
  sc.set("hR", { hide: false, delay: 1900 });
  const corner = sc.snap("Cut this one from one angle to the other. 2 parts.");
  sc.g("Rc", { op: 0 });
  const q = sc.snap(
    <>
      The <A>blue parts</A> look different. Are they the same size?
    </>
  );
  sc.g("T1", { op: 0 }).g("pA", { op: 1 }).g("pB", { op: 1 }).g("cut2", { drawn: true, delay: 500 });
  sc.g("pB", { tf: "translate(0px, 0px) rotate(180deg)", delay: 1700 });
  const turn = sc.snap(
    <>
      Cut the <A>blue triangle</A>. Turn the small part.
    </>
  );
  sc.g("cut2", { op: 0 });
  sc.g("T1", { op: 0.22 });
  sc.g("pA", { tf: "translate(-170px, 0px)", stroke: VIOLET, sw: 3, delay: 500 }).g("pB", { tf: "translate(-170px, 0px) rotate(180deg)", stroke: VIOLET, sw: 3, delay: 500 });
  const layOn = sc.snap(
    <>
      Now it is a rectangle. Lay it on the other <A>blue part</A>.
    </>
  );
  sc.g("ringL", { op: 1 });
  sc.set("hL", { hide: true }).set("hR", { hide: true }).set("hL2", { hide: false }).set("hR2", { hide: false });
  const fits = sc.snap("It fits. Same size. They are halves.");
  // SHC1-19: the Watch says "2 halves make the whole" (2.G.3: describe the whole).
  const whole = sc.snap("2 halves make the whole square. Equal shares can have different shapes.");
  return { frames: sc.frames, at: { ask, middle, corner, q, turn, layOn, fits, whole } };
}

/** "Not thirds": 3 parts; the blue part laid on the orange part does not fit. */
export function notThirdsFrames(): Built<"ask" | "lay" | "noFit" | "notSame" | "not"> {
  const sc = new GeoScene(330, 195);
  const y0 = 45;
  const h = 100;
  const xs = [30, 80, 200, 300];
  for (let k = 0; k < 3; k++) sc.shape(`p${k}`, { pts: rectPts(xs[k], y0, xs[k + 1] - xs[k], h), fill: SHARE_COLORS[k], sw: 2.5 });
  sc.shape("cp", { pts: rectPts(30, y0, 50, h), fill: "rgba(49,87,213,.45)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  sc.shape("gap", { pts: rectPts(132, y0 + 3, 66, h - 6), fill: "none", stroke: RED, sw: 3.5, op: 0 });
  // Round 3 (SHE3-01): the numbers are hidden on the first step (a Look here spot: they printed the
  // Check's answer) and come in one at a time on the next step, which says "3 parts".
  for (let k = 0; k < 3; k++) sc.label(`n${k}`, (xs[k] + xs[k + 1]) / 2, y0 - 32, <Say size={17}>{k + 1}</Say>, { hide: true });
  sc.label("no", 165, 158, <Say size={20} color={RED}>not thirds</Say>, { hide: true });
  // Round 2 (SHC2-07): the first step (a Look here spot) doesn't say how many parts; the next one does.
  const ask = sc.snap("Here is a rectangle, cut into parts. Count them.");
  for (let k = 0; k < 3; k++) sc.set(`n${k}`, { hide: false, delay: 300 + k * 500 });
  sc.g("cp", { op: 1, tf: "translate(50px, 0px)", delay: 1900 });
  const lay = sc.snap(
    <>
      3 parts. Are they thirds? Lay the <A>blue part</A> on the <B>orange part</B>.
    </>
  );
  sc.g("gap", { op: 1 });
  const noFit = sc.snap(
    <>
      It does not fit. The <B>orange part</B> is bigger.
    </>
  );
  const notSame = sc.snap("The parts are not the same size.");
  sc.set("no", { hide: false });
  const not = sc.snap("3 parts, but not equal shares. They are not thirds.");
  return { frames: sc.frames, at: { ask, lay, noFit, notSame, not } };
}

/** "Which is bigger?": halves, thirds and fourths of the same rectangle; a third laid on a half; more shares, smaller shares. */
export function whichBiggerFrames(): Built<"halves" | "thirds" | "fourths" | "lay" | "part" | "smaller"> {
  const sc = new GeoScene(340, 250);
  const x0 = 30;
  const w = 240;
  const h = 52;
  const ys = [18, 98, 178];
  const ns = [2, 3, 4];
  ns.forEach((n, i) => {
    sc.shape(`w${i}`, { pts: rectPts(x0, ys[i], w, h), fill: PAPER });
    for (let k = 0; k < n; k++) sc.shape(`r${i}_${k}`, { pts: rectPts(x0 + (k * w) / n, ys[i], w / n, h), fill: N_COLOR[n], sw: 2.5, op: 0 });
    sc.label(`l${i}`, 305, ys[i] + 15, <Say size={16}>{SHARE_NAME[n].many}</Say>, { hide: true });
  });
  sc.shape("cp", { pts: rectPts(x0, ys[1], w / 3, h), fill: "rgba(22,163,74,.55)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  sc.shape("gap", { pts: rectPts(x0 + w / 3 + 2, ys[0] + 3, w / 2 - w / 3 - 4, h - 6), fill: "none", stroke: VIOLET, sw: 3.5, op: 0 });
  sc.shape("cp4", { pts: rectPts(x0, ys[2], w / 4, h), fill: "rgba(219,39,119,.55)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  const show = (i: number) => {
    for (let k = 0; k < ns[i]; k++) sc.g(`r${i}_${k}`, { op: 1 });
    sc.set(`l${i}`, { hide: false });
  };
  show(0);
  const halves = sc.snap(
    <>
      Three rectangles, all the same size. This one is cut into <A>halves</A>.
    </>
  );
  show(1);
  const thirds = sc.snap(
    <>
      This one is cut into <G>thirds</G>.
    </>
  );
  show(2);
  const fourths = sc.snap(
    <>
      This one is cut into <Pk>fourths</Pk>. We also say quarters. 4 <Pk>fourths</Pk> make the whole rectangle.
    </>
  );
  sc.g("cp", { op: 1, tf: `translate(0px, ${ys[0] - ys[1]}px)`, delay: 900 });
  const lay = sc.snap(
    <>
      Lay <G>a third</G> on <A>a half</A>.
    </>
  );
  sc.g("gap", { op: 1 });
  const part = sc.snap(
    <>
      <G>A third</G> covers only part of <A>a half</A>. It is smaller.
    </>
  );
  sc.g("gap", { op: 0 });
  sc.g("cp4", { op: 1, tf: `translate(0px, ${ys[1] - ys[2]}px)`, delay: 900 });
  const smaller = sc.snap(
    <>
      <Pk>A fourth</Pk> is smaller than <G>a third</G>. More shares make smaller shares.
    </>
  );
  return { frames: sc.frames, at: { halves, thirds, fourths, lay, part, smaller } };
}

// ---------------------------------------------------------------------------
// Check, Practice and Tests
// ---------------------------------------------------------------------------

/**
 * Two same wholes cut into a and b shares (compare): a share of the right one
 * is laid on a share of the left one. Frames: 0 ask, 1 count the right one's
 * shares, 2 lay, 3 which is bigger, 4 hint (copy waits).
 */
export function compareFrames(a: number, b: number, shape: "circle" | "rectangle", word: "bigger" | "smaller" = "bigger"): Built<"ask" | "countB" | "lay" | "bigger" | "hint"> {
  const circle = shape === "circle";
  const W = circle ? 330 : 300;
  const H = circle ? 175 : 200;
  const sc = new GeoScene(W, H);
  const L: Whole = circle ? { cut: "circle", n: a, x: 15, y: 20, w: 130 } : { cut: "stripesV", n: a, x: 20, y: 20, w: 240, h: 60 };
  const R: Whole = circle ? { cut: "circle", n: b, x: 180, y: 20, w: 130 } : { cut: "stripesV", n: b, x: 20, y: 110, w: 240, h: 60 };
  putWhole(sc, "L", L, { oneColor: N_COLOR[a] });
  const shR = putWhole(sc, "R", R, { oneColor: N_COLOR[b] });
  shR.forEach((s, k) => sc.label(`n${k}`, s.c[0], s.c[1] - 11, <Say size={18} color="#fff">{k + 1}</Say>, { hide: true }));
  const dx = R.x - L.x;
  const dy = R.y - L.y;
  sc.shape("cp", { d: shR[0].d, fill: soft(N_COLOR[b], 0.6), stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  const bigN = Math.min(a, b);
  const smallN = Math.max(a, b);
  const ask = sc.snap(`Here are two ${shape}s. They are the same size.`);
  shR.forEach((_, k) => sc.set(`n${k}`, { hide: false, delay: 600 + k * 600 }));
  const countB = sc.snap(
    <>
      Count the <NWord n={b}>{SHARE_NAME[b].many}</NWord>: {nums(b)}.
    </>
  );
  shR.forEach((_, k) => sc.set(`n${k}`, { hide: true }));
  sc.g("cp", { op: 1, tf: `translate(${-dx}px, ${-dy}px)`, delay: 700 });
  const lay = sc.snap(
    <>
      Lay <NWord n={b}>{SHARE_NAME[b].one}</NWord> on <NWord n={a}>{SHARE_NAME[a].one}</NWord>.
    </>
  );
  // Round 2 (SHC2-10): the caption answers the question that was asked (bigger or smaller).
  const bigger = sc.snap(
    word === "smaller" ? (
      <>
        <NWord n={smallN}>{cap(SHARE_NAME[smallN].one)}</NWord> is smaller than <NWord n={bigN}>{SHARE_NAME[bigN].one}</NWord>. More shares make smaller shares.
      </>
    ) : (
      <>
        <NWord n={bigN}>{cap(SHARE_NAME[bigN].one)}</NWord> is bigger than <NWord n={smallN}>{SHARE_NAME[smallN].one}</NWord>. More shares make smaller shares.
      </>
    )
  );
  sc.g("cp", { tf: "translate(0px, 0px)" });
  const hint = sc.snap(`Lay ${SHARE_NAME[b].one} on ${SHARE_NAME[a].one}.`);
  return { frames: sc.frames, at: { ask, countB, lay, bigger, hint } };
}

const cap = (s: string) => `${s[0].toUpperCase()}${s.slice(1)}`;

/**
 * Two same squares, each cut into n shares two ways (or one way not equal).
 * Frames: 0 ask, 1 count each, 2 compare (equal: "Each is the same size";
 * not equal: the copy doesn't fit), 3 hint.
 */
export function twoWaysFrames(left: Whole, right: Whole): Built<"ask" | "count" | "check" | "hint"> {
  const sc = new GeoScene(330, 170);
  const shL = putWhole(sc, "L", left);
  const shR = putWhole(sc, "R", right);
  [...shL.map((s, k) => ({ s, k, p: "L" })), ...shR.map((s, k) => ({ s, k, p: "R" }))].forEach(({ s, k, p }) => sc.label(`${p}n${k}`, s.c[0], s.c[1] - 11, <Say size={17} color="#fff">{k + 1}</Say>, { hide: true }));
  const bad = !isEqual(left) ? left : !isEqual(right) ? right : null;
  if (bad) {
    const pre = bad === left ? "L" : "R";
    const sh = bad === left ? shL : shR;
    const lay = layTf(bad);
    sc.shape("cp", { d: sh[0].d, fill: "rgba(49,87,213,.45)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: tf0(bad), origin: lay.origin });
    sc.shape("gap", { d: gapD(bad) ?? "M 0 0", fill: "none", stroke: RED, sw: 3.5, op: 0 });
    void pre;
  }
  const ask = sc.snap("Here are two squares. They are the same size.");
  shL.forEach((_, k) => sc.set(`Ln${k}`, { hide: false, delay: 500 + k * 500 }));
  shR.forEach((_, k) => sc.set(`Rn${k}`, { hide: false, delay: 500 + (shL.length + k) * 500 }));
  const count = sc.snap(`Count the parts of each square: ${nums(left.n)}. ${nums(right.n)}.`);
  shL.forEach((_, k) => sc.set(`Ln${k}`, { hide: true }));
  shR.forEach((_, k) => sc.set(`Rn${k}`, { hide: true }));
  let check: number;
  if (bad) {
    const lay = layTf(bad);
    sc.g("cp", { op: 1, tf: lay.tf, delay: 500 });
    sc.g("gap", { op: 1, delay: 1500 });
    check = sc.snap(
      <>
        Lay the <A>blue part</A> on the <B>orange part</B>. It does not fit. Not equal shares.
      </>
    );
    sc.g("cp", { op: 1, tf: tf0(bad) }).g("gap", { op: 0 });
  } else {
    check = sc.snap(`Both squares have ${left.n} equal shares. Both are ${SHARE_NAME[left.n].many}.`);
  }
  const hint = sc.snap("Are the parts of each square the same size?");
  return { frames: sc.frames, at: { ask, count, check, hint } };
}

/**
 * Check Q3: the same square cut across the middle and corner to corner; the
 * triangle half is cut, its tip turns, and it lays on the top half.
 * Frames: 0 ask, 1 count halves, 2 cut and turn, 3 lay on (fits), 4 hint.
 */
export function acrossAndCornerFrames(): Built<"ask" | "count" | "turn" | "layOn" | "hint"> {
  const sc = new GeoScene(330, 175);
  const x0 = 20;
  const x1 = 190;
  const y0 = 20;
  const s = 120;
  sc.shape("Lt", { pts: rectPts(x0, y0, s, s / 2), fill: BLUE, sw: 2.5 });
  sc.shape("Lb", { pts: rectPts(x0, y0 + s / 2, s, s / 2), fill: ORANGE, sw: 2.5 });
  sc.shape("T2", { pts: [[x1 + s, y0], [x1 + s, y0 + s], [x1, y0 + s]], fill: ORANGE, sw: 2.5 });
  sc.shape("T1", { pts: [[x1, y0], [x1 + s, y0], [x1, y0 + s]], fill: BLUE, sw: 2.5 });
  sc.shape("pA", { pts: [[x1, y0], [x1 + s, y0], [x1 + s / 2, y0 + s / 2], [x1, y0 + s / 2]], fill: BLUE, sw: 2.5, op: 0, tf: "translate(0px, 0px)" });
  sc.shape("pB", { pts: [[x1, y0 + s / 2], [x1 + s / 2, y0 + s / 2], [x1, y0 + s]], fill: BLUE, sw: 2.5, op: 0, tf: "translate(0px, 0px) rotate(0deg)", origin: [x1 + s / 2, y0 + s / 2] });
  sc.line("cut", { a: [x1, y0 + s / 2], b: [x1 + s / 2, y0 + s / 2], color: VIOLET, sw: 4, drawn: false });
  sc.shape("ring", { pts: rectPts(x0 - 4, y0 - 4, s + 8, s / 2 + 8), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.label("n0", x0 + s / 2, y0 + 15, <Say size={17} color="#fff">1</Say>, { hide: true });
  sc.label("n1", x0 + s / 2, y0 + s / 2 + 15, <Say size={17} color="#fff">2</Say>, { hide: true });
  const ask = sc.snap("Here are two squares. They are the same size.");
  sc.set("n0", { hide: false, delay: 500 }).set("n1", { hide: false, delay: 1100 });
  const count = sc.snap("Count the parts: 1, 2. Each square has 2 parts.");
  sc.set("n0", { hide: true }).set("n1", { hide: true });
  sc.g("T1", { op: 0 }).g("pA", { op: 1 }).g("pB", { op: 1 }).g("cut", { drawn: true, delay: 400 });
  sc.g("pB", { tf: "translate(0px, 0px) rotate(180deg)", delay: 1500 });
  const turn = sc.snap(
    <>
      Cut the <A>blue triangle</A>. Turn the small part. Now it is a rectangle.
    </>
  );
  sc.g("cut", { op: 0 });
  sc.g("T1", { op: 0.22 });
  sc.g("pA", { tf: `translate(${x0 - x1}px, 0px)`, stroke: VIOLET, sw: 3, delay: 400 }).g("pB", { tf: `translate(${x0 - x1}px, 0px) rotate(180deg)`, stroke: VIOLET, sw: 3, delay: 400 });
  sc.g("ring", { op: 1, delay: 1400 });
  const layOn = sc.snap(
    <>
      Lay it on the other <A>blue part</A>. It fits. Same size.
    </>
  );
  sc.g("ring", { op: 0 }).g("pA", { op: 0 }).g("pB", { op: 0 }).g("T1", { op: 1 });
  sc.g("Lt", { stroke: VIOLET, sw: 4 }).g("T1", { stroke: VIOLET, sw: 4 });
  const hint = sc.snap(
    <>
      Look at the two <A>blue parts</A>.
    </>
  );
  return { frames: sc.frames, at: { ask, count, turn, layOn, hint } };
}

/** Part sizes for a cut that is NOT equal: the first part clearly smaller than the second (so laying it on shows a gap). */
export function unevenFr(n: number, rnd: () => number = Math.random): number[] {
  for (let t = 0; t < 300; t++) {
    const w = Array.from({ length: n }, () => 0.45 + rnd() * 1.2);
    const sum = w.reduce((a, b) => a + b, 0);
    const f = w.map((x) => x / sum);
    if (f[1] - f[0] < 0.35 / n) continue;
    if (Math.min(...f) < 0.35 / n) continue;
    return f.map((x) => Math.round(x * 1000) / 1000);
  }
  return n === 2 ? [0.35, 0.65] : n === 3 ? [0.2, 0.45, 0.35] : [0.15, 0.35, 0.25, 0.25];
}

/** Where an off cut's lines go: clearly not the middle (round 1, SHC1-04 / SHC1-11). */
const diagOffAt = (rnd: () => number) => [Math.round((0.42 + rnd() * 0.2) * 100) / 100];
const gridOffAt = (rnd: () => number) => [Math.round((0.3 + rnd() * 0.08) * 100) / 100, Math.round((rnd() < 0.5 ? 0.32 + rnd() * 0.08 : 0.6 + rnd() * 0.08) * 100) / 100];

/** The cut families a whole can be cut in, for n parts (each one has an equal and a not-equal version). */
export type Family = "circle" | "stripesV" | "stripesH" | "tri" | "grid";
export const rectFamilies = (n: number): Family[] => ["stripesV", "stripesH", ...(n === 2 ? (["tri"] as Family[]) : []), ...(n === 4 ? (["grid"] as Family[]) : [])];
/** The family of a cut (so the brute force can check that no family tells the answer). */
export const familyOf = (wh: Whole): Family =>
  wh.cut === "diag" || wh.cut === "diag2" || wh.cut === "diagOff" ? "tri" : wh.cut === "grid" || wh.cut === "gridOff" ? "grid" : (wh.cut as Family);

/**
 * A whole for one-picture questions (fits a 260 × 200 stage). Round 1
 * (SHC1-11): the cut family is picked first, then the equal or not-equal
 * version of it, so triangles and 2 × 2 grids are in No pictures too.
 */
export function makeWhole(n: number, shape: "circle" | "rect", equal: boolean, rnd: () => number = Math.random): Whole {
  const fr = equal ? undefined : unevenFr(n, rnd);
  if (shape === "circle") return { cut: "circle", n, fr, x: 45, y: 15, w: 170 };
  const fams = rectFamilies(n);
  const fam = fams[Math.floor(rnd() * fams.length)];
  const sq = { x: 60, y: 25, w: 150, h: 150 };
  if (fam === "tri") return equal ? { cut: "diag", n, ...sq } : { cut: "diagOff", n, off: diagOffAt(rnd), ...sq };
  if (fam === "grid") {
    const box = rnd() < 0.5 ? sq : { x: 30, y: 40, w: 200, h: 120 };
    return equal ? { cut: "grid", n, ...box } : { cut: "gridOff", n, off: gridOffAt(rnd), ...box };
  }
  return fam === "stripesH" ? { cut: fam, n, fr, x: 50, y: 15, w: 160, h: 170 } : { cut: fam, n, fr, x: 30, y: 40, w: 200, h: 120 };
}

/**
 * Two same squares cut into n parts two different ways (equal: both equal
 * shares; else one of them not equal). Positions for twoWaysFrames.
 * Round 1 (SHC1-04): the pair of cut families is picked first (stripes both
 * ways, or stripes and triangles / a grid), then Yes or No, then which square
 * is not equal (left or right, half each). So neither the cut type nor the
 * side tells the answer.
 */
export function makeTwoWays(n: 2 | 4, equal: boolean, rnd: () => number = Math.random): [Whole, Whole] {
  const box = { x: 0, y: 20, w: 120, h: 120 };
  const stripe: Cut = rnd() < 0.5 ? "stripesV" : "stripesH";
  const other: Cut = rnd() < 0.5 ? (stripe === "stripesV" ? "stripesH" : "stripesV") : n === 2 ? "diag" : "grid";
  const make = (cut: Cut, fair: boolean): Whole => {
    if (fair) return { cut, n, ...box };
    if (cut === "diag") return { cut: "diagOff", n, off: diagOffAt(rnd), ...box };
    if (cut === "grid") return { cut: "gridOff", n, off: gridOffAt(rnd), ...box };
    return { cut, n, fr: unevenFr(n, rnd), ...box };
  };
  const pair: Cut[] = rnd() < 0.5 ? [stripe, other] : [other, stripe];
  const badSide = equal ? -1 : rnd() < 0.5 ? 0 : 1;
  const [l, r] = pair.map((c, i) => make(c, i !== badSide));
  return [
    { ...l, x: 20 },
    { ...r, x: 190 },
  ];
}
