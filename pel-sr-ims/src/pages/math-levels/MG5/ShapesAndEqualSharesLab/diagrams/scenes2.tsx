import { GeoScene, type Pt } from "../../../shared/anim/GeoNodes";
import { A, B, C, BLUE, BLUE_SOFT, INK, ORANGE, PAPER, RED, VIOLET, VIOLET_SOFT, Say, rectPts, rectsPath } from "./ses";
import type { Built } from "./scenes1";

/*
 * Unit 2 (2.G.2) step-by-step pictures, from the approved mockup. Rows blue,
 * columns orange, the total violet (decision 5). Rows are added one at a
 * time ("4, 4 + 4 = 8"), never counted by ones. A rectangle is cut into rows
 * and columns of same-size squares; uneven cuts are checked by laying one
 * part on the next.
 */

const runList = (c: number, r: number) => Array.from({ length: r }, (_, k) => c * (k + 1)).join(", ");
export const plusRow = (c: number, r: number) => Array.from({ length: r }, () => c).join(" + ");

/** "Rows and columns": 2 row cuts draw, 3 column cuts draw (3 rows of 4); rows added one at a time. */
export function rowsColumnsFrames(): Built<"ask" | "rows" | "cols" | "row1" | "row2" | "row3" | "total"> {
  const sc = new GeoScene(400, 225);
  const x0 = 30;
  const y0 = 25;
  const s = 60;
  const R = 3;
  const Cn = 4;
  sc.shape("box", { pts: rectPts(x0, y0, Cn * s, R * s), fill: PAPER });
  for (let r = 0; r < R; r++) sc.shape(`tint${r}`, { pts: rectPts(x0, y0 + r * s, Cn * s, s), fill: BLUE_SOFT, stroke: "none", op: 0 });
  sc.shape("box2", { pts: rectPts(x0, y0, Cn * s, R * s), fill: "none" });
  for (let r = 1; r < R; r++) sc.line(`rl${r}`, { a: [x0, y0 + r * s], b: [x0 + Cn * s, y0 + r * s], color: BLUE, sw: 4, drawn: false });
  for (let c = 1; c < Cn; c++) sc.line(`cl${c}`, { a: [x0 + c * s, y0], b: [x0 + c * s, y0 + R * s], color: ORANGE, sw: 4, drawn: false });
  for (let r = 0; r < R; r++) sc.label(`run${r}`, 330, y0 + r * s + 18, <Say size={22} color={VIOLET}>{4 * (r + 1)}</Say>, { hide: true });
  sc.shape("tot", { pts: rectPts(305, y0 + 2 * s + 8, 50, 42), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  const ask = sc.snap("Cut this rectangle into same-size squares.");
  for (let r = 1; r < R; r++) sc.g(`rl${r}`, { drawn: true, delay: 600 + (r - 1) * 800 });
  const rows = sc.snap(
    <>
      Cut it into 3 <A>rows</A>. A <A>row</A> goes across.
    </>,
    { work: <>3 <A>rows</A></> }
  );
  for (let c = 1; c < Cn; c++) sc.g(`cl${c}`, { drawn: true, delay: 600 + (c - 1) * 700 });
  const cols = sc.snap(
    <>
      Cut it into 4 <B>columns</B>. A <B>column</B> goes up and down.
    </>,
    { work: <>4 <B>columns</B></> }
  );
  sc.g("tint0", { op: 1 });
  sc.set("run0", { hide: false });
  const row1 = sc.snap(
    <>
      Add the <A>rows</A>. <A>Row</A> 1 has 4 squares.
    </>,
    { work: <C>4</C> }
  );
  sc.g("tint1", { op: 1 });
  sc.set("run1", { hide: false });
  const row2 = sc.snap(
    <>
      Add <A>row</A> 2: 4 + 4 = <C>8</C>.
    </>,
    { work: <>4 + 4 = <C>8</C></> }
  );
  sc.g("tint2", { op: 1 });
  sc.set("run2", { hide: false });
  const row3 = sc.snap(
    <>
      Add <A>row</A> 3: 4 + 4 + 4 = <C>12</C>.
    </>,
    { work: <>4 + 4 + 4 = <C>12</C></> }
  );
  sc.g("tot", { op: 1 });
  const total = sc.snap(
    <>
      3 <A>rows</A> of 4. <C>12</C> squares in all.
    </>
  );
  return { frames: sc.frames, at: { ask, rows, cols, row1, row2, row3, total } };
}

/** "Not the same size": uneven cuts; one part laid on the next doesn't fit; the lines slide to even; now it fits. */
export function notSameSizeFrames(): Built<"ask" | "lay" | "notSame" | "move" | "fits" | "total"> {
  const sc = new GeoScene(330, 205);
  const x0 = 40;
  const y0 = 30;
  const uneven = [80, 190, 240];
  const even = [100, 160, 220];
  sc.shape("box", { pts: rectPts(x0, y0, 240, 120), fill: PAPER });
  sc.line("rl", { a: [x0, y0 + 60], b: [x0 + 240, y0 + 60], color: BLUE, sw: 4 });
  uneven.forEach((x, i) => sc.line(`c${i}`, { a: [x, y0], b: [x, y0 + 120], color: ORANGE, sw: 4, tf: "translate(0px, 0px)" }));
  sc.shape("cp", { pts: rectPts(x0, y0, 40, 60), fill: "rgba(138,79,216,.28)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  sc.shape("gap", { pts: rectPts(122, y0 + 3, 66, 54), fill: "none", stroke: RED, sw: 3, op: 0 });
  sc.shape("cp2", { pts: rectPts(x0, y0, 60, 60), fill: "rgba(138,79,216,.28)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  sc.label("ok", 160, 160, <Say size={19}>2 rows of 4</Say>, { hide: true });
  const ask = sc.snap("This rectangle has 8 parts. Are they same-size squares?");
  sc.g("cp", { op: 1, tf: "translate(40px, 0px)", delay: 700 });
  sc.g("gap", { op: 1, delay: 1900 });
  const lay = sc.snap("Lay one part on the next one. It does not fit.");
  const notSame = sc.snap("They are not the same size. They are not same-size squares.");
  sc.g("cp", { op: 0 }).g("gap", { op: 0 });
  uneven.forEach((x, i) => sc.g(`c${i}`, { tf: `translate(${even[i] - x}px, 0px)`, delay: 500 }));
  const move = sc.snap(
    <>
      Move the <B>column</B> lines so the parts are the same size.
    </>
  );
  sc.g("cp2", { op: 1, tf: "translate(60px, 0px)", delay: 700 });
  const fits = sc.snap("Lay one part on the next one. Now it fits.");
  sc.g("cp2", { op: 0 });
  sc.set("ok", { hide: false });
  const total = sc.snap(
    <>
      2 <A>rows</A> of 4 same-size squares. 4 + 4 = <C>8</C>.
    </>,
    { work: <>4 + 4 = <C>8</C></> }
  );
  return { frames: sc.frames, at: { ask, lay, notSame, move, fits, total } };
}

/** "How many rows?": `total` squares, `per` in each row; rows are made one at a time from a pile. */
export function howManyRowsFrames(total: number, per: number, x0 = 40): Built<"ask" | "row1" | "rows" | "answer"> {
  const r = total / per;
  const s = per > 4 ? 40 : 44;
  const W = Math.max(x0 + per * s + 90, 300);
  const y0 = 44;
  const sc = new GeoScene(W, y0 + r * s + 26);
  sc.label("q", W / 2, 6, <Say size={17}>{`${total} squares. ${per} in each row.`}</Say>);
  for (let k = 0; k < r; k++) {
    sc.shape(`rw${k}`, { d: rectsPath(Array.from({ length: per }, (_, c) => [x0 + c * s, y0 + k * s, s, s] as [number, number, number, number])), fill: BLUE_SOFT, stroke: BLUE, sw: 1.5, op: 0, tf: "translate(0px, -16px)" });
    sc.label(`rn${k}`, x0 - 18, y0 + k * s + s / 2 - 10, <Say size={17} color={BLUE}>{k + 1}</Say>, { hide: true });
    sc.label(`run${k}`, x0 + per * s + 36, y0 + k * s + s / 2 - 12, <Say size={21} color={VIOLET}>{per * (k + 1)}</Say>, { hide: true });
  }
  const ask = sc.snap(
    <>
      {total} squares. {per} in each <A>row</A>. How many <A>rows</A>?
    </>
  );
  sc.g("rw0", { op: 1, tf: "translate(0px, 0px)" });
  sc.set("run0", { hide: false, delay: 500 });
  const row1 = sc.snap(
    <>
      Make a <A>row</A> of {per}. That is <C>{per}</C>.
    </>
  );
  for (let k = 1; k < r; k++) {
    sc.g(`rw${k}`, { op: 1, tf: "translate(0px, 0px)", delay: 900 * (k - 1) + 300 });
    sc.set(`run${k}`, { hide: false, delay: 900 * (k - 1) + 700 });
  }
  const rows = sc.snap(
    <>
      Another <A>row</A>, and another: {runList(per, r)}. That is all {total}.
    </>,
    { work: <>{plusRow(per, r)} = <C>{total}</C></> }
  );
  for (let k = 0; k < r; k++) sc.set(`rn${k}`, { hide: false, delay: 400 * k });
  const answer = sc.snap(
    <>
      {r} <A>rows</A> of {per} make {total}. There are {r} <A>rows</A>.
    </>,
    { work: <>{r} <A>rows</A></> }
  );
  return { frames: sc.frames, at: { ask, row1, rows, answer } };
}

/** "The middle counts": the edge alone is too few; the middle counts too; add every row. */
export function middleCountsFrames(R = 4, Cn = 5, x0 = 40): Built<"ask" | "edge" | "middle" | "add" | "total"> {
  const s = 40;
  const y0 = 25;
  const W = x0 + Cn * s + 110;
  const sc = new GeoScene(W, y0 + R * s + 20);
  const cell = (r: number, c: number): [number, number, number, number] => [x0 + c * s, y0 + r * s, s, s];
  const edge: [number, number, number, number][] = [];
  const mid: [number, number, number, number][] = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) (r === 0 || c === 0 || r === R - 1 || c === Cn - 1 ? edge : mid).push(cell(r, c));
  const edgeN = edge.length;
  const total = R * Cn;
  sc.shape("grid", { d: rectsPath([...edge, ...mid]), fill: PAPER, stroke: "#94a3b8", sw: 1 });
  sc.shape("edge", { d: rectsPath(edge), fill: "#fde2e2", stroke: "#94a3b8", sw: 1, op: 0 });
  sc.shape("mid", { d: rectsPath(mid), fill: VIOLET_SOFT, stroke: VIOLET, sw: 2.5, op: 0 });
  for (let r = 0; r < R; r++) sc.shape(`row${r}`, { d: rectsPath(Array.from({ length: Cn }, (_, c) => cell(r, c))), fill: BLUE_SOFT, stroke: "#94a3b8", sw: 1, op: 0 });
  sc.shape("box", { pts: rectPts(x0, y0, Cn * s, R * s), fill: "none" });
  sc.label("bad", x0 + Cn * s + 50, 50, <Say size={24} color={RED}>{`${edgeN}?`}</Say>, { hide: true });
  for (let r = 0; r < R; r++) sc.label(`run${r}`, x0 + Cn * s + 40, y0 + r * s + 8, <Say size={21} color={VIOLET}>{Cn * (r + 1)}</Say>, { hide: true });
  const ask = sc.snap(
    <>
      {R} <A>rows</A> of {Cn} squares. How many squares in all?
    </>
  );
  sc.g("edge", { op: 1 });
  sc.set("bad", { hide: false });
  const edgeK = sc.snap(`Count only the edge? That makes ${edgeN}. Some squares are missing.`);
  sc.g("mid", { op: 1 });
  sc.set("bad", { hide: true });
  const middle = sc.snap("The middle squares count too.");
  sc.g("edge", { op: 0 }).g("mid", { op: 0 });
  for (let r = 0; r < R; r++) {
    sc.g(`row${r}`, { op: 1, delay: 1200 + r * 900 });
    sc.set(`run${r}`, { hide: false, delay: 1200 + r * 900 });
  }
  const add = sc.snap(
    <>
      Add every <A>row</A>: {runList(Cn, R)}.
    </>
  );
  const totalK = sc.snap(
    <>
      {plusRow(Cn, R)} = <C>{total}</C>. <C>{total}</C> squares in all.
    </>,
    { work: <>{plusRow(Cn, R)} = <C>{total}</C></> }
  );
  return { frames: sc.frames, at: { ask, edge: edgeK, middle, add, total: totalK } };
}

// ---------------------------------------------------------------------------
// A grid (Check, Practice, Tests)
// ---------------------------------------------------------------------------

/** Column widths for an uneven cut: the first part narrower than the second (so laying it on shows a gap). */
export function unevenCols(Cn: number, rnd: () => number = Math.random): number[] {
  for (let t = 0; t < 200; t++) {
    const w = Array.from({ length: Cn }, () => 0.55 + rnd() * 1.1);
    const sum = w.reduce((a, b) => a + b, 0);
    const n = w.map((x) => x / sum);
    const even = 1 / Cn;
    // Clearly uneven: the first two differ a lot, and some part is far from even.
    if (n[1] - n[0] < 0.45 * even) continue;
    if (Math.max(...n.map((x) => Math.abs(x - even))) < 0.3 * even) continue;
    return n;
  }
  return Array.from({ length: Cn }, (_, i) => (i === 0 ? 0.6 : i === 1 ? 1.5 : 1) / (Cn + 0.1));
}

export interface GridOpts {
  /** Uneven column cuts (fractions of the width), else same-size squares. */
  uneven?: number[];
  /** The first line (caption) of the ask frame. */
  ask?: string;
  /** Square size (px). */
  s?: number;
}

/**
 * A rectangle cut into R rows and C columns. Frames: 0 ask; (uneven: 1 lay one
 * part on the next, 2 the lines move); then "row" (the top row counted 1, 2, 3
 * …), "add" (rows added, running totals), "edge" (the edge-only mistake shown),
 * and still hint frames "hintRow" (top row lit) and "hintAdd" (rows outlined).
 * Last, for same-size squares, "sameAsk" → "fits" (round 2, SHE2-06): one
 * square laid on the next one fits, so a "Yes, same size" show-it shows it.
 */
export function gridFrames(
  R: number,
  Cn: number,
  o: GridOpts = {}
): Built<"ask" | "lay" | "even" | "row" | "add" | "hintRow" | "hintAdd" | "hintEdge" | "hintRows" | "rowsAsk" | "rowCount" | "sameAsk" | "fits"> {
  const s = o.s ?? Math.min(44, Math.floor(220 / Cn), Math.floor(176 / R));
  const x0 = 22;
  const y0 = 20;
  const Wd = Cn * s;
  const Ht = R * s;
  const W = x0 + Wd + 70;
  const sc = new GeoScene(Math.max(W, 220), y0 + Ht + 16);
  const cell = (r: number, c: number): [number, number, number, number] => [x0 + c * s, y0 + r * s, s, s];
  sc.shape("box", { pts: rectPts(x0, y0, Wd, Ht), fill: PAPER });
  for (let r = 0; r < R; r++) sc.shape(`row${r}`, { d: rectsPath([[x0, y0 + r * s, Wd, s]]), fill: BLUE_SOFT, stroke: "none", op: 0 });
  const edge: [number, number, number, number][] = [];
  const mid: [number, number, number, number][] = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) (r === 0 || c === 0 || r === R - 1 || c === Cn - 1 ? edge : mid).push(cell(r, c));
  sc.shape("mid", { d: rectsPath(mid.length ? mid : [[0, 0, 0, 0]]), fill: VIOLET_SOFT, stroke: VIOLET, sw: 2.5, op: 0 });
  // Lines: even places, or uneven ones that slide to even.
  const evenX = Array.from({ length: Cn - 1 }, (_, i) => x0 + (i + 1) * s);
  let acc = 0;
  const unevenX = o.uneven ? o.uneven.slice(0, -1).map((f) => x0 + (acc += f) * Wd) : evenX;
  for (let r = 1; r < R; r++) sc.line(`rl${r}`, { a: [x0, y0 + r * s], b: [x0 + Wd, y0 + r * s], color: BLUE, sw: 3 });
  unevenX.forEach((x, i) => sc.line(`cl${i}`, { a: [x, y0], b: [x, y0 + Ht], color: ORANGE, sw: 3, tf: "translate(0px, 0px)" }));
  sc.shape("box2", { pts: rectPts(x0, y0, Wd, Ht), fill: "none" });
  for (let c = 0; c < Cn; c++) sc.label(`n${c}`, x0 + c * s + s / 2, y0 + s / 2 - 10, <Say size={16} color={BLUE}>{c + 1}</Say>, { hide: true });
  for (let r = 0; r < R; r++) sc.label(`run${r}`, x0 + Wd + 34, y0 + r * s + s / 2 - 12, <Say size={20} color={VIOLET}>{Cn * (r + 1)}</Say>, { hide: true });
  // Row numbers, for "How many rows?" (round 1, SHC1-13b): 1, 2, 3 down the right side.
  for (let r = 0; r < R; r++) sc.label(`rn${r}`, x0 + Wd + 34, y0 + r * s + s / 2 - 12, <Say size={20} color={BLUE}>{r + 1}</Say>, { hide: true });
  // "How many rows?" hint (round 2, SHC2-06): each row outlined in thick blue, with an arrow across it.
  for (let r = 0; r < R; r++) {
    const yc = y0 + r * s + s / 2;
    const ah = Math.min(9, s / 4);
    sc.shape(`ro${r}`, { pts: rectPts(x0 + 3, y0 + r * s + 3, Wd - 6, s - 6), fill: "none", stroke: BLUE, sw: 4.5, op: 0 });
    sc.line(`ra${r}`, { a: [x0 + 10, yc], b: [x0 + Wd - 14, yc], color: BLUE, sw: 3.5, op: 0 });
    sc.shape(`rh${r}`, { pts: [[x0 + Wd - 8, yc], [x0 + Wd - 8 - ah * 1.6, yc - ah], [x0 + Wd - 8 - ah * 1.6, yc + ah]], fill: BLUE, stroke: BLUE, sw: 1, op: 0 });
  }
  // A same-size square laid on the next one (SHE2-06).
  sc.shape("cpE", { pts: rectPts(x0, y0, s, s), fill: "rgba(138,79,216,.28)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
  const ask = sc.snap(o.ask ?? "Here is a rectangle cut into parts.");
  let lay = ask;
  let even = ask;
  if (o.uneven) {
    const w0 = unevenX[0] - x0;
    const w1 = unevenX[1] !== undefined ? unevenX[1] - unevenX[0] : x0 + Wd - unevenX[0];
    sc.shape("cp", { pts: rectPts(x0, y0, w0, s), fill: "rgba(138,79,216,.28)", stroke: VIOLET, sw: 3, dash: "6 4", op: 0, tf: "translate(0px, 0px)" });
    sc.shape("gap", { pts: rectPts(x0 + 2 * w0 + 2, y0 + 3, Math.max(6, w1 - w0 - 4), s - 6), fill: "none", stroke: RED, sw: 3, op: 0 });
    sc.g("cp", { op: 1, tf: `translate(${w0}px, 0px)`, delay: 600 });
    sc.g("gap", { op: 1, delay: 1700 });
    lay = sc.snap("Lay one part on the next one. It does not fit. They are not the same size.");
    sc.g("cp", { op: 0 }).g("gap", { op: 0 });
    unevenX.forEach((x, i) => sc.g(`cl${i}`, { tf: `translate(${evenX[i] - x}px, 0px)`, delay: 400 }));
    even = sc.snap(
      <>
        Move the <B>column</B> lines so the parts are the same size.
      </>
    );
  }
  sc.g("row0", { op: 1 });
  for (let c = 0; c < Cn; c++) sc.set(`n${c}`, { hide: false, delay: 600 + c * 600 });
  const row = sc.snap(
    <>
      Count the top <A>row</A>: {Array.from({ length: Cn }, (_, i) => i + 1).join(", ")}.
    </>
  );
  for (let c = 0; c < Cn; c++) sc.set(`n${c}`, { hide: true });
  sc.set("run0", { hide: false });
  for (let r = 1; r < R; r++) {
    sc.g(`row${r}`, { op: 1, delay: 900 + (r - 1) * 900 });
    sc.set(`run${r}`, { hide: false, delay: 900 + (r - 1) * 900 });
  }
  const add = sc.snap(
    <>
      Add the <A>rows</A>: {runList(Cn, R)}. {plusRow(Cn, R)} = <C>{R * Cn}</C>.
    </>
  );
  // Still hint frames.
  for (let r = 0; r < R; r++) {
    sc.g(`row${r}`, { op: 0 });
    sc.set(`run${r}`, { hide: true });
  }
  sc.g("row0", { op: 1 });
  const hintRow = sc.snap("Look at the top row.");
  for (let r = 0; r < R; r++) sc.g(`row${r}`, { op: r % 2 === 0 ? 1 : 0.45 });
  const hintAdd = sc.snap("Add one row at a time.");
  for (let r = 0; r < R; r++) sc.g(`row${r}`, { op: 0 });
  sc.g("mid", { op: 1 });
  const hintEdge = sc.snap("The middle squares count too.");
  // "How many rows?": a still hint (every other row lit), then its own show-it (rows lit and numbered one at a time).
  sc.g("mid", { op: 0 });
  for (let r = 0; r < R; r++) {
    sc.g(`row${r}`, { op: r % 2 === 0 ? 1 : 0 });
    sc.g(`ro${r}`, { op: 1 }).g(`ra${r}`, { op: 1 }).g(`rh${r}`, { op: 1 });
  }
  const hintRows = sc.snap(
    <>
      A <A>row</A> goes across.
    </>
  );
  for (let r = 0; r < R; r++) {
    sc.g(`row${r}`, { op: 0 });
    sc.g(`ro${r}`, { op: 0 }).g(`ra${r}`, { op: 0 }).g(`rh${r}`, { op: 0 });
  }
  const rowsAsk = sc.snap(o.ask ?? "Here is a rectangle cut into parts.");
  for (let r = 0; r < R; r++) {
    sc.g(`row${r}`, { op: 1, delay: 500 + r * 800 });
    sc.set(`rn${r}`, { hide: false, delay: 500 + r * 800 });
  }
  const rowCount = sc.snap(
    <>
      A <A>row</A> goes across. Count the <A>rows</A>: {Array.from({ length: R }, (_, i) => i + 1).join(", ")}.
    </>
  );
  for (let r = 0; r < R; r++) {
    sc.g(`row${r}`, { op: 0 });
    sc.set(`rn${r}`, { hide: true });
  }
  const sameAsk = sc.snap(o.ask ?? "Here is a rectangle cut into parts.");
  sc.g("cpE", { op: 1, tf: `translate(${s}px, 0px)`, delay: 700 });
  const fits = sc.snap("Lay one part on the next one. It fits. Every part is the same size.");
  return { frames: sc.frames, at: { ask, lay, even, row, add, hintRow, hintAdd, hintEdge, hintRows, rowsAsk, rowCount, sameAsk, fits } };
}

/** Loose squares (a pile) for "how many rows?" questions with no rows drawn. */
export function pileFrames(total: number): Built<"ask"> {
  const sc = new GeoScene(280, 120);
  const pos: Pt[] = [];
  for (let i = 0; i < total; i++) pos.push([20 + (i % 8) * 31 + (Math.floor(i / 8) % 2) * 12, 18 + Math.floor(i / 8) * 34 + ((i * 7) % 3) * 4]);
  sc.shape("pile", { d: rectsPath(pos.map(([x, y]) => [x, y, 26, 26] as [number, number, number, number])), fill: BLUE_SOFT, stroke: INK, sw: 1.2 });
  const ask = sc.snap("");
  return { frames: sc.frames, at: { ask } };
}
