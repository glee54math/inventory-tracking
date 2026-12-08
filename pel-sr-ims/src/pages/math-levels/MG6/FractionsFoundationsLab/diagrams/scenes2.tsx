import { GeoScene } from "../../../shared/anim/GeoNodes";
import { ORANGE_T, RED, VIOLET, VIOLET_T, Say, hide, arcs, bar, frLabel, fw, hopDot, hops, many, nline, nums, one, rectD, ringCircle, show, showLine, type Built, type LineRef } from "../../../shared/anim/FractionKit";

/*
 * Unit 2 pictures (Fractions on a Number Line, 3.NF.2a/b).
 *   - lineFrames: a line cut into equal spaces, a point at n / d: count the
 *     spaces from 0 to 1, hop from 0 to the point, write it. `fromBar`: the
 *     Watch's "From a bar to a line". `marks`: "Count the spaces, not the marks".
 *   - makeMarksFrames: a blank line from 0 to 1, cut in half (or into 3) again
 *     and again; the first space ends at 1 / d.
 *   - placeFrames: a line already cut; put n / d on it (count the spaces, hop
 *     n from 0). `letters`: the marks carry letters A, B, C … to pick from
 *     (round 1 fix C1-03, 3.NF.2 "place").
 * Marks stay evenly spaced (strand note).
 */

export const W = 360;
export const H = 200;
const X0 = 40;
const X1 = 320;
const LY = 140;

/**
 * Space numbers (orange, under each space, below the whole-number labels so
 * they don't run into "0" and "1" at eighths: round 2 C2-12) and mark numbers
 * (red, above each mark).
 */
function spaceLabels(sc: GeoScene, L: LineRef, count: number) {
  for (let k = 0; k < count; k++) sc.label(`sp${k}`, (L.X(k) + L.X(k + 1)) / 2, L.y + 38, <Say size={15} color={ORANGE_T}>{k + 1}</Say>, { hide: true });
}
const showSpaces = (sc: GeoScene, from: number, to: number, delay = 300, step = 650) => {
  for (let k = from; k < to; k++) sc.set(`sp${k}`, { hide: false, delay: delay + (k - from) * step });
};
const hideSpaces = (sc: GeoScene, count: number) => {
  for (let k = 0; k < count; k++) sc.set(`sp${k}`, { hide: true });
};

export interface LineOpts {
  /** The Watch's first example: a bar lies down on the line. */
  fromBar?: boolean;
  /** Count the marks first (red), then the spaces. */
  marks?: boolean;
  /** The point is on the line from the start (a Check / Practice picture). */
  dotShown?: boolean;
  /** A Watch example (no hint step). */
  watch?: boolean;
}

/** A line from 0 to `wholes`, d spaces in each whole, a point at n / d. */
export function lineFrames(d: number, wholes: number, n: number, o: LineOpts = {}): Built<"bar" | "flat" | "ask" | "hint" | "marks" | "spaces" | "hops" | "write" | "past" | "end"> {
  const sc = new GeoScene(W, H);
  const L = nline(sc, "L", X0, X1, LY, d, wholes, { op: o.fromBar ? 0 : 1 });
  spaceLabels(sc, L, d * wholes);
  for (let k = 0; k <= d; k++) sc.label(`mk${k}`, L.X(k), LY - 40, <Say size={15} color={RED}>{k + 1}</Say>, { hide: true });
  sc.shape("ring01", { d: rectD(L.X(0) - 8, LY - 22, L.X(d) - L.X(0) + 16, 44), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  ringCircle(sc, "ring1", L.X(d), LY, 20);
  arcs(sc, "h", L, 0, n);
  hopDot(sc, "dot", L, o.dotShown ? n : 0, !!o.dotShown);
  frLabel(sc, "F", L.X(n), LY - 112, n, d, { size: 22 });

  let barK = 0;
  let flat = 0;
  let ask: number;
  if (o.fromBar) {
    const b = bar(sc, "b", X0, 30, X1 - X0, 46, d, { blue: Array.from({ length: n }, (_, i) => i) });
    barK = sc.snap(`Here is a bar in ${d} equal parts. ${fw(n, d)} are blue.`);
    const dy = LY - 53;
    for (let i = 0; i < d; i++) sc.g(`bp${i}`, { tf: `translate(0px, ${dy}px) scale(1, 0.05)`, origin: [X0, 53], op: 0, ms: 1000 });
    sc.g("bO", { op: 0, ms: 800 });
    for (let i = 1; i < d; i++) sc.g(`bc${i}`, { tf: `translate(0px, ${dy}px) scale(1, 0.45)`, origin: [b.left(i), 53], op: 0, ms: 1000 });
    showLine(sc, L, 700);
    flat = sc.snap("Lay the bar on a line from 0 to 1. The cuts are marks.");
    ask = flat;
  } else ask = sc.snap(o.dotShown ? `Here is a line from 0 to ${wholes}. Where is the point?` : `Where is ${fw(n, d)}?`);

  let hint = ask;
  if (!o.fromBar && !o.marks && !o.watch) {
    sc.g("ring01", { op: 1 });
    hint = sc.snap("Look from 0 to 1. Count the spaces.");
    sc.g("ring01", { op: 0 });
  }
  let marksK = ask;
  if (o.marks) {
    for (let k = 0; k <= d; k++) sc.set(`mk${k}`, { hide: false, delay: 300 + k * 650 });
    marksK = sc.snap(`Count the marks: ${nums(d + 1)}. That is ${d + 1} marks.`);
    for (let k = 0; k <= d; k++) sc.set(`mk${k}`, { hide: true });
  }
  showSpaces(sc, 0, d);
  const spaces = sc.snap(
    o.marks ? `Now count the spaces: ${nums(d)}. ${d} spaces. Count the spaces, not the marks.` : `Count the spaces from 0 to 1: ${nums(d)}. Each space is 1 ${one(d)}.`
  );
  hideSpaces(sc, d * wholes);
  hops(sc, "h", L, 0, n, { dot: o.dotShown ? undefined : "dot", delay: 300, step: 700 });
  if (o.dotShown) sc.g("dot", { op: 1 });
  const hopsK = sc.snap(`Hop from 0: ${nums(n)}. ${cap(fw(n, d))}.`);
  show(sc, "F");
  const write = sc.snap(`The point is ${fw(n, d)}.`);
  let past = write;
  if (wholes > 1) {
    sc.g("ring1", { op: 1 });
    past = sc.snap(n > d ? `The point is past 1. ${cap(fw(n, d))} is more than 1.` : n === d ? `The point is at 1.` : `The point is before 1. ${cap(fw(n, d))} is less than 1.`);
    sc.g("ring1", { op: 0 });
  }
  const end = o.fromBar ? sc.snap(`${cap(fw(n, d))} is a point on the line. It is a number, like 0 and 1.`) : past;
  return { frames: sc.frames, at: { bar: barK, flat, ask, hint, marks: marksK, spaces, hops: hopsK, write, past, end } };
}

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/** How to make d equal spaces: cut in half / in 3, again and again. */
export const CUTS: Record<number, number[]> = { 2: [2], 3: [3], 4: [2, 2], 6: [2, 3], 8: [2, 2, 2] };

/** A blank line from 0 to 1, cut into d equal spaces step by step. */
export function makeMarksFrames(d: number): Built<"blank" | "cut" | "spaces" | "first" | "mid"> & { cutsAt: number[] } {
  const sc = new GeoScene(W, H);
  const L = nline(sc, "L", X0, X1, LY, d, 1, { marks: false });
  spaceLabels(sc, L, d);
  arcs(sc, "h", L, 0, d);
  hopDot(sc, "dot", L, 0, false);
  frLabel(sc, "F1", L.X(1), LY - 100, 1, d, { size: 22 });
  if (d % 2 === 0) frLabel(sc, "Fm", L.X(d / 2), LY - 100, d / 2, d, { size: 22 });
  const blank = sc.snap(`Make ${many(d)} from 0 to 1.`);
  let s = 1;
  const cutsAt: number[] = [];
  CUTS[d].forEach((c, i) => {
    s *= c;
    const step = d / s;
    let j = 0;
    for (let k = step; k < d; k += step) if (!sc.props(`Lt${k}`)?.drawn) sc.g(`Lt${k}`, { drawn: true, delay: 400 + 300 * j++ });
    const what = c === 2 ? "in half" : "into 3 equal spaces";
    cutsAt.push(sc.snap(i === 0 ? `Cut the space from 0 to 1 ${what}.` : `Cut each space ${what}. Now there are ${s} equal spaces.`));
  });
  const cut = cutsAt[cutsAt.length - 1];
  showSpaces(sc, 0, d);
  const spaces = sc.snap(`Count the spaces: ${nums(d)}. ${d} equal spaces. Each one is 1 ${one(d)}.`);
  hideSpaces(sc, d);
  hops(sc, "h", L, 0, 1, { dot: "dot", delay: 300 });
  show(sc, "F1", 900);
  const first = sc.snap(`The first space ends at a mark. Its end is the point 1 ${one(d)}.`);
  let mid = first;
  if (d % 2 === 0) {
    sc.set("F1", { hide: true });
    hops(sc, "h", L, 1, d / 2, { dot: "dot", delay: 300, start: 2 });
    show(sc, "Fm", 300 + 700 * (d / 2 - 1));
    mid = sc.snap(`Hop to the middle mark: ${nums(d / 2)}. It is ${fw(d / 2, d)}.`);
  }
  return { frames: sc.frames, at: { blank, cut, spaces, first, mid }, cutsAt };
}

export const LETTERS = ["A", "B", "C", "D", "E", "F", "G"];

/** A line from 0 to 1 cut into d spaces: where does n / d go? (`letters`: marks A, B, C … above the line.) */
export function placeFrames(d: number, n: number, o: { letters?: boolean } = {}): Built<"ask" | "hint" | "spaces" | "hops" | "done"> {
  const sc = new GeoScene(W, H);
  const L = nline(sc, "L", X0, X1, LY, d, 1);
  spaceLabels(sc, L, d);
  sc.shape("ring01", { d: rectD(L.X(0) - 8, LY - 22, L.X(d) - L.X(0) + 16, 44), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  arcs(sc, "h", L, 0, n);
  hopDot(sc, "dot", L, 0, false);
  frLabel(sc, "F", L.X(n), LY - 112, n, d, { size: 22 });
  if (o.letters) for (let k = 1; k < d; k++) sc.label(`lt${k}`, L.X(k), LY - 40, <Say size={16} color={VIOLET_T}>{LETTERS[k - 1]}</Say>, { hide: false });
  const ask = sc.snap(`Where does ${fw(n, d)} go?`);
  sc.g("ring01", { op: 1 });
  const hint = sc.snap("Look from 0 to 1. Count the spaces.");
  sc.g("ring01", { op: 0 });
  if (o.letters) for (let k = 1; k < d; k++) hide(sc, `lt${k}`);
  showSpaces(sc, 0, d);
  const spaces = sc.snap(`Count the spaces from 0 to 1: ${nums(d)}. Each space is 1 ${one(d)}.`);
  hideSpaces(sc, d);
  hops(sc, "h", L, 0, n, { dot: "dot", delay: 300, step: 700 });
  const hopsK = sc.snap(`Hop from 0: ${nums(n)}.`);
  show(sc, "F");
  if (o.letters) show(sc, `lt${n}`);
  const done = sc.snap(o.letters ? `${cap(fw(n, d))} goes at mark ${LETTERS[n - 1]}.` : `${cap(fw(n, d))} goes here.`);
  return { frames: sc.frames, at: { ask, hint, spaces, hops: hopsK, done } };
}
