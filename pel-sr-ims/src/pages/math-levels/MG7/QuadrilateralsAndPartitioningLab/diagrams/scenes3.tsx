import type { ReactNode } from "react";
import { GeoScene } from "../../../shared/anim/GeoNodes";
import { Frac } from "../../../shared/engine/controls";
import { A, B, C, GRIDLINE, INK, ORANGE, PAPER, PART, VIOLET, OneOver, Say, cellCenter, cellsOf, edgePaths, gridPath, nums, partMid, partPath, partSizes, stripsMap, wholeSize, type Built, type GridGeom, type PartMap } from "./qp";

/*
 * Unit 3 (3.G.2) step-by-step pictures: a whole made of squares, cut into
 * parts (decision 12: the counted part blue, cuts orange, the whole violet).
 * "Area is how many squares cover it" is said once, in the first Watch
 * (decision 8). Working back from a part lays copies and skip counts; no ×
 * or ÷ (decision 9).
 */

const W3 = 340;

/** Where the grid goes on the stage (squares up to 46 wide, centered). */
export function geomFor(m: PartMap, W = W3, top = 16, maxH = 190): GridGeom {
  const rows = m.length;
  const cols = m[0].length;
  const s = Math.min(46, Math.floor((W - 40) / cols), Math.floor(maxH / rows));
  return { x0: Math.round((W - s * cols) / 2), y0: top, s };
}

/** Put the whole: part fills (white), grid lines, cuts (hidden until `cut`), outline (violet). */
function drawWhole(sc: GeoScene, m: PartMap, g: GridGeom, o: { cut: boolean; blue?: number }) {
  const n = partSizes(m).length;
  for (let k = 0; k < n; k++) sc.shape(`p${k}`, { d: partPath(m, g, k), fill: k === o.blue ? PART : PAPER, stroke: "none", sw: 0 });
  sc.shape("lines", { d: gridPath(m, g), fill: "none", stroke: GRIDLINE, sw: 1.5 });
  const e = edgePaths(m, g);
  sc.shape("cuts", { d: e.cuts || "M 0 0", fill: "none", stroke: ORANGE, sw: 5, op: o.cut ? 1 : 0 });
  sc.shape("outline", { d: e.outline, fill: "none", stroke: VIOLET, sw: 4 });
  // Count numbers, one in each square (hidden), and one per part (hidden).
  m.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v < 0) return;
      const [x, y] = cellCenter(g, r, c);
      sc.label(`c${r}_${c}`, x, y - 10, <Say size={16}>0</Say>, { hide: true });
    })
  );
  for (let k = 0; k < n; k++) {
    const [x, y] = partMid(m, g, k);
    sc.label(`n${k}`, x, y - 12, <Say size={20}>{partSizes(m)[k]}</Say>, { hide: true });
  }
}

/** Count the squares of part k, 1, 2, 3 … (each number arrives in turn). */
function countCells(sc: GeoScene, m: PartMap, k: number, color: string, lead = 500, step = 600) {
  cellsOf(m, k).forEach(([r, c], i) => sc.set(`c${r}_${c}`, { hide: false, delay: lead + i * step, node: <Say size={16} color={color}>{i + 1}</Say> }));
}
function hideCells(sc: GeoScene, m: PartMap) {
  m.forEach((row, r) => row.forEach((v, c) => v >= 0 && sc.set(`c${r}_${c}`, { hide: true })));
}
function showPartCounts(sc: GeoScene, m: PartMap, lead = 500, step = 800) {
  partSizes(m).forEach((_, k) => sc.set(`n${k}`, { hide: false, delay: lead + k * step }));
}
const below = (m: PartMap, g: GridGeom) => g.y0 + m.length * g.s + 30;

export type PartStep = "cut" | "tint" | "others" | "count" | "blue" | "other" | "frac" | "back";

const SAME_TINT = "var(--qa-soft, #DCE4FB)";
const DIFF_TINT = "var(--qb-soft, #FBEBCB)";

/**
 * A Check / Practice picture of a whole in parts. Asked with the cuts on
 * (`cut`) or not; then the steps in `order`: the cuts draw; each part's count
 * arrives; the blue part's squares are counted 1, 2, 3; another part's
 * (`other`) squares are counted; the fraction 1 / n of one equal part.
 *
 * `tint` (round 1, C1-03 / C1-05): each other part is tinted blue-grey when it
 * has as many squares as the blue part (or part 1) and orange when it does
 * not, with no numbers. A Yes / No show-it ends there, so a follow-up's
 * count is still the student's to find; it is also the Practice hint frame.
 */
export function partsFrames(m: PartMap, o: { order: PartStep[]; cut?: boolean; blue?: number; other?: number; whole?: string; H?: number }): Built<"ask" | PartStep> {
  const g = geomFor(m);
  const H = o.H ?? below(m, g) + 20;
  const sc = new GeoScene(W3, H);
  drawWhole(sc, m, g, { cut: o.cut !== false, blue: o.blue });
  const sizes = partSizes(m);
  const n = sizes.length;
  const equal = sizes.every((s) => s === sizes[0]);
  const ask = sc.snap(<>Here is {o.whole ?? "1 whole"}.</>);
  const at: Record<string, number> = { ask };
  let last = ask;
  for (const step of o.order) {
    hideCells(sc, m);
    if (step === "cut") {
      sc.g("cuts", { op: 1, delay: 300 });
      last = sc.snap(
        <>
          <B>Cut</B> it into {n} parts.
        </>
      );
    } else if (step === "tint") {
      const ref = o.blue ?? 0;
      for (let k = 0; k < n; k++) if (k !== ref) sc.g(`p${k}`, { fill: sizes[k] === sizes[ref] ? SAME_TINT : DIFF_TINT, delay: 300 + k * 250 });
      // Round 2 (C2-02 + E2-41): the orange part can be bigger or smaller, so "a different number".
      const odd = sizes.filter((z, k) => k !== ref && z !== sizes[ref]).length;
      last = sc.snap(
        equal ? (
          <>Count each part. Each part has the same number of squares.</>
        ) : odd === 1 ? (
          <>Count each part. The orange part has a different number of squares.</>
        ) : (
          <>Count each part. The orange parts have a different number of squares.</>
        )
      );
      for (let k = 0; k < n; k++) sc.g(`p${k}`, { fill: k === o.blue ? PART : PAPER });
    } else if (step === "others") {
      // Round 2 (C2-06): the hint for "How many squares are in the blue part?" starts the count
      // (the blue part's first row, at most one less than its size) and the student finishes it.
      // No other part's count, so the answer is never there to copy.
      const b = o.blue ?? 0;
      const cells = cellsOf(m, b);
      const row0 = cells.length ? cells[0][0] : 0;
      const upTo = Math.min(cells.filter(([r]) => r === row0).length, cells.length - 1);
      cells.slice(0, upTo).forEach(([r, c], i) => sc.set(`c${r}_${c}`, { hide: false, delay: 400 + i * 450, node: <Say size={16} color="var(--qa-text, #1f548a)">{i + 1}</Say> }));
      last = sc.snap(<>Count the <A>blue</A> squares, row by row. Keep counting.</>);
      hideCells(sc, m);
    } else if (step === "count") {
      showPartCounts(sc, m);
      last = sc.snap(<>Count the squares in each part: {sizes.join(", ")}.</>, { work: equal ? <>same area</> : <>not the same area</> });
    } else if (step === "blue" && o.blue !== undefined) {
      countCells(sc, m, o.blue, "var(--qa-text, #1f548a)");
      last = sc.snap(
        <>
          Count the <A>blue</A> squares: {nums(sizes[o.blue])}.
        </>,
        { work: <><A>{sizes[o.blue]} blue</A></> }
      );
    } else if (step === "other" && o.other !== undefined) {
      countCells(sc, m, o.other, INK);
      last = sc.snap(<>Count the squares in this part: {nums(sizes[o.other])}.</>, { work: <>{sizes[o.other]} squares</> });
      sc.set(`n${o.other}`, { hide: false });
    } else if (step === "frac") {
      sc.label("frac", W3 / 2, below(m, g) - 18, <OneOver d={n} />);
      last = sc.snap(
        // Round 2 (C2-05): caption fractions are stacked (captions do not go through MathText).
        equal ? (
          <>
            {n} equal parts. Each part is <Frac n={1} d={n} /> of the area.
          </>
        ) : (
          <>The parts do not have the same area. They are not {n === 2 ? "halves" : n === 3 ? "thirds" : n === 4 ? "fourths" : "equal parts"}.</>
        )
      );
    }
    at[step] = last;
  }
  for (const s of ["cut", "tint", "others", "count", "blue", "other", "frac", "back"] as PartStep[]) if (at[s] === undefined) at[s] = last;
  return { frames: sc.frames, at: at as Record<"ask" | PartStep, number> };
}

/**
 * Work back from 1 / n: the blue part alone; n equal parts make the whole;
 * copies are laid one at a time while the squares are skip counted; the whole.
 * The whole is a rows × cols rectangle in n strips (or the map given).
 */
export function workBackFrames(m: PartMap, o: { fast?: boolean; H?: number } = {}): Built<"ask" | "four" | "lay" | "whole"> {
  const g = geomFor(m);
  const H = o.H ?? below(m, g) + 10;
  const sc = new GeoScene(W3, H);
  const sizes = partSizes(m);
  const n = sizes.length;
  const p = sizes[0];
  const total = wholeSize(m);
  for (let k = 0; k < n; k++) sc.shape(`p${k}`, { d: partPath(m, g, k), fill: k === 0 ? PART : PAPER, stroke: GRIDLINE, sw: 1.5, op: k === 0 ? 1 : 0 });
  const e = edgePaths(m, g);
  sc.shape("cuts", { d: e.cuts || "M 0 0", fill: "none", stroke: ORANGE, sw: 4, op: 0 });
  sc.shape("outline", { d: e.outline, fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  for (let k = 0; k < n; k++) {
    const [x, y] = partMid(m, g, k);
    sc.label(`t${k}`, x, y - 12, <Say size={20}>{(k + 1) * p}</Say>, { hide: true });
  }
  const ask = sc.snap(
    <>
      This <A>blue part</A> is <Frac n={1} d={n} /> of a shape.
    </>
  );
  const four = sc.snap(
    <>
      The bottom number is <B>{n}</B>: <B>{n} equal parts</B> make the <C>whole</C>.
    </>
  );
  const step = o.fast ? 450 : 700;
  sc.set("t0", { hide: false, delay: 300 });
  for (let k = 1; k < n; k++) {
    sc.g(`p${k}`, { op: 1, delay: 300 + k * step });
    sc.set(`t${k}`, { hide: false, delay: 300 + k * step });
  }
  sc.g("cuts", { op: 1, delay: 300 + n * step });
  const lay = sc.snap(
    <>
      The <A>blue part</A> has {p} squares. Lay copies next to it: {Array.from({ length: n }, (_, k) => (k + 1) * p).join(", ")}.
    </>,
    { work: <>{Array.from({ length: n }, (_, k) => (k + 1) * p).join(", ")}</> }
  );
  sc.g("outline", { op: 1 });
  const whole = sc.snap(
    <>
      {n} parts. The <C>whole</C> rectangle has {total} squares.
    </>
  );
  return { frames: sc.frames, at: { ask, four, lay, whole } };
}

// ---------------------------------------------------------------------------
// The Watch (pair: Cut into 4 equal parts · Same area, new shape; tabs:
// Not thirds · Work back from 1/4)
// ---------------------------------------------------------------------------

/** "Cut into 4 equal parts": 2 rows of 4; 4 parts of 2 squares; 1 part is 1/4 of the area. */
export function fourthsFrames(): Built<"whole" | "cut" | "count" | "area" | "same" | "one" | "unit"> {
  const m = stripsMap(2, 4, 4);
  const g = geomFor(m);
  const sc = new GeoScene(W3, below(m, g) + 26);
  drawWhole(sc, m, g, { cut: false });
  const whole = sc.snap(
    <>
      Here is <C>1 whole</C> rectangle.
    </>
  );
  sc.g("cuts", { op: 1, delay: 300 });
  const cut = sc.snap(
    <>
      <B>Cut</B> it into 4 parts.
    </>
  );
  showPartCounts(sc, m, 600, 700);
  const count = sc.snap(<>Count the squares in each part: 2, 2, 2, 2.</>, { work: <>2, 2, 2, 2</> });
  const area = sc.snap("Area is how many squares cover it.");
  const same = sc.snap("Each part has 2 squares. The parts have the same area.", { work: <>equal parts: same area</> });
  sc.g("p0", { fill: PART });
  sc.label("frac", W3 / 2, below(m, g) - 14, <OneOver d={4} />);
  const one = sc.snap(
    <>
      <A>1 part</A> of <B>4 equal parts</B> is <Frac n={1} d={4} /> of the area.
    </>,
    { work: <><Frac n={1} d={4} /> = <A>1 fourth</A></> }
  );
  // Round 1 (E1-26, lead's call): the title's "unit fraction", taught once.
  const unit = sc.snap(
    <>
      <Frac n={1} d={4} /> is a <A>unit fraction</A>: 1 part of the whole rectangle. The top number is 1.
    </>
  );
  return { frames: sc.frames, at: { whole, cut, count, area, same, one, unit } };
}

/** The Watch's 4 × 4 cut into 2 parts of 8 that are not the same shape. */
export const STAIR_WATCH: PartMap = [
  [0, 0, 0, 0],
  [0, 1, 1, 0],
  [0, 1, 1, 1],
  [0, 1, 1, 1],
];

/** "Same area, new shape": 8 blue and 8 white; each part is 1/2. */
export function stairFrames(): Built<"whole" | "cut" | "blue" | "white" | "same" | "half"> {
  const m = STAIR_WATCH;
  const g = geomFor(m);
  const sc = new GeoScene(W3, below(m, g) + 26);
  drawWhole(sc, m, g, { cut: false });
  const whole = sc.snap(
    <>
      Here is <C>1 whole</C> square.
    </>
  );
  sc.g("cuts", { op: 1, delay: 300 });
  const cut = sc.snap(
    <>
      <B>Cut</B> it into 2 parts. The parts have different shapes.
    </>
  );
  sc.g("p0", { fill: PART });
  countCells(sc, m, 0, "var(--qa-text, #1f548a)", 500, 450);
  const blue = sc.snap(
    <>
      Count the <A>blue</A> squares: {nums(8)}.
    </>,
    { work: <><A>8 blue</A></> }
  );
  hideCells(sc, m);
  countCells(sc, m, 1, INK, 500, 450);
  const white = sc.snap(<>Count the white squares: {nums(8)}.</>, { work: <>8 white</> });
  hideCells(sc, m);
  showPartCounts(sc, m, 200, 300);
  const same = sc.snap(
    <>
      <A>8</A> and 8. Same area. Different shapes.
    </>
  );
  sc.label("frac", W3 / 2, below(m, g) - 14, <OneOver d={2} />);
  const half = sc.snap(
    <>
      2 equal parts. Each part is <Frac n={1} d={2} /> of the area.
    </>
  );
  return { frames: sc.frames, at: { whole, cut, blue, white, same, half } };
}

/** Tab "Not thirds": 2 × 4 cut 2, 2, 4. */
export function notThirdsFrames(): Built<"whole" | "cut" | "count" | "diff" | "not" | "look" | "nine" | "seven" | "notSame"> {
  const m: PartMap = [
    [0, 1, 2, 2],
    [0, 1, 2, 2],
  ];
  const g = geomFor(m);
  const sc = new GeoScene(W3, below(m, g) + 10);
  drawWhole(sc, m, g, { cut: false });
  const whole = sc.snap(
    <>
      Here is <C>1 whole</C> rectangle.
    </>
  );
  sc.g("cuts", { op: 1, delay: 300 });
  const cut = sc.snap(
    <>
      <B>Cut</B> it into 3 parts.
    </>
  );
  showPartCounts(sc, m, 600, 700);
  const count = sc.snap(<>Count the squares in each part: 2, 2, 4.</>, { work: <>2, 2, 4</> });
  const diff = sc.snap("4 is not 2. The parts do not have the same area.");
  const not = sc.snap("3 parts, but they are not thirds.");
  // Round 1 (C1-06): parts that look the same size but are one square off.
  const off = offByOneFrames();
  const base = sc.frames.length;
  return {
    frames: [...sc.frames, ...off.frames],
    at: { whole, cut, count, diff, not, look: base + off.at.look, nine: base + off.at.nine, seven: base + off.at.seven, notSame: base + off.at.notSame },
  };
}

/** The Watch's look-alike: a 4 × 4 cut into 9 and 7 (both parts joined). */
export const OFF_WATCH: PartMap = [
  [0, 0, 0, 0],
  [0, 0, 1, 1],
  [0, 0, 1, 1],
  [0, 1, 1, 1],
];

function offByOneFrames(): Built<"look" | "nine" | "seven" | "notSame"> {
  const m = OFF_WATCH;
  const g = geomFor(m);
  const sc = new GeoScene(W3, below(m, g) + 10);
  drawWhole(sc, m, g, { cut: true, blue: 0 });
  const look = sc.snap("These 2 parts look about the same size.");
  countCells(sc, m, 0, "var(--qa-text, #1f548a)", 400, 350);
  const nine = sc.snap(
    <>
      Count the <A>blue</A> squares: {nums(9)}.
    </>,
    { work: <><A>9 blue</A></> }
  );
  hideCells(sc, m);
  countCells(sc, m, 1, INK, 400, 350);
  const seven = sc.snap(<>Count the white squares: {nums(7)}.</>, { work: <>7 white</> });
  hideCells(sc, m);
  showPartCounts(sc, m, 200, 300);
  const notSame = sc.snap(
    <>
      <A>9</A> and 7. Not the same area. Count the squares. Do not just look.
    </>
  );
  return { frames: sc.frames, at: { look, nine, seven, notSame } };
}

/** Tab "Work back from 1/4": a blue part of 2 squares; 4 parts make the whole: 2, 4, 6, 8. */
export const workBack4Frames = () => workBackFrames(stripsMap(2, 4, 4), { fast: true });

/** Plain picture for a Test (cuts on, nothing counted). */
export function plainPartsFrames(m: PartMap, blue?: number): Built<"ask"> {
  const g = geomFor(m);
  const sc = new GeoScene(W3, below(m, g) - 10);
  drawWhole(sc, m, g, { cut: true, blue });
  const ask = sc.snap("");
  return { frames: sc.frames, at: { ask } };
}

/** A caption helper: "1 whole rectangle" / "1 whole shape". */
export const wholeWord = (m: PartMap): ReactNode => (m.flat().some((v) => v < 0) ? "1 whole shape" : "1 whole rectangle");
