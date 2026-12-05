import { randInt } from "../../../shared/lib/math";
import { A, O, AreaScene, BLUE, BLUE_SOFT, C, INK, ORANGE, PAPER, PINK, PINK_SOFT, RED, Rd, VIOLET, VIOLET_SOFT, GRIDLINE, plusRow, rectPts, rectRows, rowsOf, runList, cellFor, type Built, type RowSpec } from "./apKit";

/*
 * Unit 1 (3.MD.5, 3.MD.6) pictures: squares cover a shape, one row is
 * counted once, then the rows are added (decision 1: rows first, no ×).
 * Squares and rows blue, the area total violet, side marks orange (top) and
 * blue (side).
 */

/** Watch "Cover it with squares": a 3 by 5 rectangle covered row by row. */
export function coverFrames(): Built<"ask" | "unit" | "row1" | "row2" | "row3" | "noGaps" | "area"> {
  const R = 3;
  const Cn = 5;
  const s = 40;
  const x0 = 24;
  const y0 = 46;
  const sc = new AreaScene(380, y0 + R * s + 24, s);
  sc.box("bg", x0, y0, Cn * s, R * s, { fill: PAPER });
  for (let c = 0; c < Cn; c++) sc.shape(`q${c}`, { pts: rectPts(x0 + c * s, y0, s, s), fill: BLUE_SOFT, stroke: BLUE, sw: 1.5, op: 0, tf: "translate(0px, -14px)" });
  // Rows 2 and 3 (pieces t r0, t r1) sit one row down; row 1 is single squares.
  sc.rows("t", x0, y0 + s, rectRows(R - 1, Cn));
  for (let c = 0; c < Cn; c++) sc.text(`n${c}`, x0 + c * s + s / 2, y0 + s / 2 - 11, String(c + 1), BLUE, 17, true);
  sc.runs("t", x0 + Cn * s + 28, y0, [5, 10, 15]);
  sc.box("box", x0, y0, Cn * s, R * s);
  sc.shape("us", { pts: rectPts(300, y0 + 6, s, s), fill: BLUE_SOFT, stroke: BLUE, sw: 2, op: 0 });
  sc.text("usl", 320, y0 + s + 12, "1 unit", INK, 14, true);
  sc.text("usl2", 356, y0 + s / 2 - 2, "1 unit", INK, 14, true);
  sc.text("cap", x0 + (Cn * s) / 2, 8, "15 square units", VIOLET, 19, true);
  const ask = sc.snap("How much space is inside? Let's cover it with squares.");
  sc.g("us", { op: 1 });
  sc.reveal("usl").reveal("usl2");
  const unit = sc.snap(
    <>
      This is a <A>unit square</A>. Each side is 1 unit long.
    </>
  );
  sc.g("us", { op: 0 });
  sc.conceal("usl").conceal("usl2");
  for (let c = 0; c < Cn; c++) {
    sc.g(`q${c}`, { op: 1, tf: "translate(0px, 0px)", delay: 400 + c * 800 });
    sc.reveal(`n${c}`, 400 + c * 800);
  }
  sc.reveal("trun0", 400 + Cn * 800);
  const row1 = sc.snap(
    <>
      <A>Row</A> 1: 1, 2, 3, 4, 5.
    </>,
    { work: <A>5</A> }
  );
  for (let c = 0; c < Cn; c++) sc.conceal(`n${c}`);
  sc.showRow("t", 0);
  sc.reveal("trun1", 500);
  const row2 = sc.snap(
    <>
      <A>Row</A> 2 is the same. 5 more: <C>10</C>.
    </>,
    { work: <>5 + 5 = <C>10</C></> }
  );
  sc.showRow("t", 1);
  sc.reveal("trun2", 500);
  const row3 = sc.snap(
    <>
      <A>Row</A> 3: 5 more. <C>15</C>.
    </>,
    { work: <>5 + 5 + 5 = <C>15</C></> }
  );
  sc.box("ok", x0 - 4, y0 - 4, Cn * s + 8, R * s + 8, { stroke: VIOLET, sw: 3, op: 1 });
  const noGaps = sc.snap("No gaps. No overlaps. Squares cover every space inside.");
  sc.g("ok", { op: 0 });
  sc.reveal("cap");
  const area = sc.snap(
    <>
      The <C>area</C> is <C>15</C> square units.
    </>
  );
  return { frames: sc.frames, at: { ask, unit, row1, row2, row3, noGaps, area } };
}

export type GapKind = "both" | "gap" | "overlap" | "right";

/**
 * Squares on a rectangle with a gap, an overlap, both, or laid right.
 * The missing square waits on the right and slides into the gap; the
 * overlapping square slides back to its own place. Then the rows are added.
 */
export function gapsFrames(R: number, Cn: number, kind: GapKind, ask = "Do the squares cover it with no gaps and no overlaps?"): Built<"ask" | "gap" | "overlap" | "fix" | "fits" | "add" | "area"> {
  const s = cellFor(R, Cn, 230, 170);
  const x0 = 20;
  const y0 = 26;
  const W = x0 + Cn * s + 110;
  const sc = new AreaScene(Math.max(W, 260), y0 + R * s + 46, s);
  sc.box("bg", x0, y0, Cn * s, R * s, { fill: PAPER });
  // Which cells are off: the gap cell (its square waits on the right) and the overlap cell.
  const gapCell: [number, number] | null = kind === "gap" || kind === "both" ? [0, Math.min(Cn - 1, 2)] : null;
  const ovCell: [number, number] | null = kind === "overlap" || kind === "both" ? [R - 1, Math.min(Cn - 1, kind === "both" ? 2 : 1)] : null;
  const pileX = x0 + Cn * s + 30;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < Cn; c++) {
      const isGap = gapCell && gapCell[0] === r && gapCell[1] === c;
      const isOv = ovCell && ovCell[0] === r && ovCell[1] === c;
      const dx = isGap ? pileX - (x0 + c * s) : isOv ? -Math.round(s * 0.55) : 0;
      sc.shape(`t${r}_${c}`, { pts: rectPts(x0 + c * s, y0 + r * s, s, s), fill: isOv ? "rgba(160,184,246,.85)" : BLUE_SOFT, stroke: BLUE, sw: 1.5, tf: `translate(${dx}px, 0px)`, ms: 900 });
    }
  for (let r = 0; r < R; r++) sc.shape(`lit${r}`, { pts: rectPts(x0, y0 + r * s, Cn * s, s), fill: "none", stroke: BLUE, sw: 4, op: 0 });
  sc.runs("t", x0 + Cn * s + 28, y0, Array.from({ length: R }, (_, k) => Cn * (k + 1)));
  if (gapCell) sc.shape("gapRing", { pts: rectPts(x0 + gapCell[1] * s + 3, y0 + gapCell[0] * s + 3, s - 6, s - 6), fill: "none", stroke: RED, sw: 3, dash: "5 4", op: 0 });
  if (ovCell) sc.shape("ovRing", { pts: rectPts(x0 + (ovCell[1] - 1) * s + s * 0.45, y0 + ovCell[0] * s + 2, s * 0.55, s - 4), fill: "rgba(219,39,119,.25)", stroke: PINK, sw: 3, op: 0 });
  sc.box("box", x0, y0, Cn * s, R * s);
  sc.box("ok", x0 - 4, y0 - 4, Cn * s + 8, R * s + 8, { stroke: VIOLET, sw: 3, op: 0 });
  sc.text("cap", x0 + (Cn * s) / 2, y0 + R * s + 14, `${R * Cn} square units`, VIOLET, 18, true);
  const askK = sc.snap(ask);
  let gap = askK;
  let overlap = askK;
  if (gapCell) {
    sc.g("gapRing", { op: 1 });
    gap = sc.snap(
      <>
        A <Rd>gap</Rd>! This space has no square.
      </>
    );
  }
  if (ovCell) {
    sc.g("ovRing", { op: 1 });
    overlap = sc.snap(
      <>
        These two <Rd>overlap</Rd>. Two squares cover the same space.
      </>
    );
  }
  let fix = askK;
  let fits = askK;
  if (gapCell || ovCell) {
    if (gapCell) sc.g("gapRing", { op: 0 }).g(`t${gapCell[0]}_${gapCell[1]}`, { tf: "translate(0px, 0px)" });
    if (ovCell) sc.g("ovRing", { op: 0 }).g(`t${ovCell[0]}_${ovCell[1]}`, { tf: "translate(0px, 0px)", fill: BLUE_SOFT });
    // E1-13: say what moves (one square into the gap, one back to its place, or both).
    fix = sc.snap(kind === "gap" ? "Slide the square into the gap. No gaps. No overlaps." : kind === "overlap" ? "Slide the square back to its place. No gaps. No overlaps." : "Slide them into place. No gaps. No overlaps.");
    fits = fix;
  } else {
    sc.g("ok", { op: 1 });
    fits = sc.snap("No gaps. No overlaps. The squares fit.");
    fix = fits;
    sc.g("ok", { op: 0 });
  }
  for (let r = 0; r < R; r++) {
    sc.g(`lit${r}`, { op: 1, delay: 500 + r * 900 });
    sc.reveal(`trun${r}`, 500 + r * 900);
  }
  const add = sc.snap(
    <>
      Add the <A>rows</A>: {runList(Cn, R)}.
    </>,
    { work: <>{plusRow(Cn, R)} = <C>{R * Cn}</C></> }
  );
  for (let r = 0; r < R; r++) sc.g(`lit${r}`, { op: 0 });
  sc.reveal("cap");
  const area = sc.snap(
    <>
      The <C>area</C> is <C>{R * Cn}</C> square units.
    </>
  );
  return { frames: sc.frames, at: { ask: askK, gap, overlap, fix, fits, add, area } };
}

/** Watch tab "Same area, new shape": 12 squares as 3 rows of 4, 2 rows of 6, then stairs 2, 4, 6. */
export function sameAreaFrames(): Built<"ask" | "add1" | "move2" | "add2" | "move3" | "add3" | "same"> {
  const s = 30;
  const x0 = 30;
  const y0 = 24;
  const sc = new AreaScene(330, y0 + 3 * s + 20, s);
  const posA = (i: number): [number, number] => [Math.floor(i / 4), i % 4];
  const posB = (i: number): [number, number] => [Math.floor(i / 6), i % 6];
  const posC = (i: number): [number, number] => (i < 2 ? [0, i] : i < 6 ? [1, i - 2] : [2, i - 6]);
  for (let i = 0; i < 12; i++) {
    const [r, c] = posA(i);
    sc.shape(`q${i}`, { pts: rectPts(x0 + c * s, y0 + r * s, s, s), fill: BLUE_SOFT, stroke: BLUE, sw: 1.5, tf: "translate(0px, 0px)", ms: 900 });
  }
  const move = (f: (i: number) => [number, number]) => {
    for (let i = 0; i < 12; i++) {
      const [r0, c0] = posA(i);
      const [r1, c1] = f(i);
      sc.g(`q${i}`, { tf: `translate(${(c1 - c0) * s}px, ${(r1 - r0) * s}px)` });
    }
  };
  // The 5-line in the 2 rows of 6 (decision 6).
  for (let r = 0; r < 2; r++) sc.line(`f${r}`, { a: [x0 + 5 * s, y0 + r * s], b: [x0 + 5 * s, y0 + (r + 1) * s], color: "var(--aap-five, #1e3a8a)", sw: 3.5, op: 0 });
  sc.line("fC", { a: [x0 + 5 * s, y0 + 2 * s], b: [x0 + 5 * s, y0 + 3 * s], color: "var(--aap-five, #1e3a8a)", sw: 3.5, op: 0 });
  const rx = 270;
  [4, 8, 12].forEach((t, r) => sc.text(`a${r}`, rx, y0 + r * s + 3, String(t), VIOLET, 19, true));
  [6, 12].forEach((t, r) => sc.text(`b${r}`, rx, y0 + r * s + 3, String(t), VIOLET, 19, true));
  [2, 6, 12].forEach((t, r) => sc.text(`c${r}`, rx, y0 + r * s + 3, String(t), VIOLET, 19, true));
  const ask = sc.snap(
    <>
      Here are 3 <A>rows</A> of 4 squares.
    </>
  );
  [0, 1, 2].forEach((r) => sc.reveal(`a${r}`, 400 + r * 900));
  const add1 = sc.snap(
    <>
      Add the <A>rows</A>: 4, 8, <C>12</C>.
    </>,
    { work: <>4 + 4 + 4 = <C>12</C></> }
  );
  [0, 1, 2].forEach((r) => sc.conceal(`a${r}`));
  move(posB);
  sc.g("f0", { op: 1 }).g("f1", { op: 1 });
  const move2 = sc.snap(
    <>
      Move the squares into 2 <A>rows</A> of 6.
    </>
  );
  [0, 1].forEach((r) => sc.reveal(`b${r}`, 400 + r * 900));
  const add2 = sc.snap(
    <>
      Add the <A>rows</A>: 6, <C>12</C>. Still 12.
    </>,
    { work: <>6 + 6 = <C>12</C></> }
  );
  [0, 1].forEach((r) => sc.conceal(`b${r}`));
  sc.g("f0", { op: 0 }).g("f1", { op: 0 }).g("fC", { op: 1 });
  move(posC);
  const move3 = sc.snap("Move them again. Now it is not a rectangle.");
  [0, 1, 2].forEach((r) => sc.reveal(`c${r}`, 400 + r * 900));
  const add3 = sc.snap(
    <>
      Add the <A>rows</A>: 2, 6, <C>12</C>.
    </>,
    { work: <>2 + 4 + 6 = <C>12</C></> }
  );
  const same = sc.snap(
    <>
      Still <C>12</C> square units. Moving the squares did not change the area.
    </>
  );
  return { frames: sc.frames, at: { ask, add1, move2, add2, move3, add3, same } };
}

/**
 * Only marks are drawn (Watch tab "Picture the lines", Practice, Tests):
 * tick marks on the top and the side; the top's marks give the squares in a
 * row, the side's marks the rows; the lines draw; the rows are added.
 */
export function partialFrames(R: number, Cn: number): Built<"ask" | "top" | "side" | "lines" | "add" | "area"> {
  const s = cellFor(R, Cn, 230, 170);
  const x0 = 40;
  const y0 = 34;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 80, 280), y0 + R * s + 22, s);
  sc.box("bg", x0, y0, Cn * s, R * s, { fill: PAPER });
  for (let r = 0; r < R; r++) sc.shape(`rt${r}`, { pts: rectPts(x0, y0 + r * s, Cn * s, s), fill: BLUE_SOFT, stroke: "none", op: 0 });
  for (let c = 1; c < Cn; c++) sc.line(`gv${c}`, { a: [x0 + c * s, y0], b: [x0 + c * s, y0 + R * s], color: c % 5 === 0 ? "var(--aap-five, #1e3a8a)" : GRIDLINE, sw: c % 5 === 0 ? 3.5 : 1.5, drawn: false });
  for (let r = 1; r < R; r++) sc.line(`gh${r}`, { a: [x0, y0 + r * s], b: [x0 + Cn * s, y0 + r * s], color: GRIDLINE, sw: 1.5, drawn: false });
  sc.box("box", x0, y0, Cn * s, R * s);
  for (let c = 1; c < Cn; c++) sc.line(`tt${c}`, { a: [x0 + c * s, y0], b: [x0 + c * s, y0 + 10], color: INK, sw: 2.5 });
  for (let r = 1; r < R; r++) sc.line(`tl${r}`, { a: [x0, y0 + r * s], b: [x0 + 10, y0 + r * s], color: INK, sw: 2.5 });
  for (let c = 0; c < Cn; c++) sc.text(`nt${c}`, x0 + c * s + s / 2, y0 - 22, String(c + 1), ORANGE, 15, true);
  for (let r = 0; r < R; r++) sc.text(`nl${r}`, x0 - 16, y0 + r * s + s / 2 - 10, String(r + 1), BLUE, 15, true);
  sc.runs("p", x0 + Cn * s + 30, y0, Array.from({ length: R }, (_, k) => Cn * (k + 1)));
  const ask = sc.snap("This rectangle has only a few marks. How many unit squares cover it?");
  for (let c = 0; c < Cn; c++) sc.reveal(`nt${c}`, 300 + c * 350);
  const top = sc.snap(
    <>
      The top has <O>{Cn}</O> units. So <O>{Cn}</O> squares fit in each <A>row</A>.
    </>
  );
  for (let r = 0; r < R; r++) sc.reveal(`nl${r}`, 300 + r * 400);
  const side = sc.snap(
    <>
      The side has <A>{R}</A> units. So there are <A>{R}</A> rows.
    </>
  );
  for (let c = 1; c < Cn; c++) sc.g(`gv${c}`, { drawn: true, delay: 200 });
  for (let r = 1; r < R; r++) sc.g(`gh${r}`, { drawn: true, delay: 200 });
  const lines = sc.snap("Draw the other lines in your head.");
  for (let r = 0; r < R; r++) {
    sc.g(`rt${r}`, { op: 1, delay: 400 + r * 900 });
    sc.reveal(`prun${r}`, 400 + r * 900);
  }
  const add = sc.snap(
    <>
      Add the <A>rows</A>: {runList(Cn, R)}.
    </>,
    { work: <>{plusRow(Cn, R)} = <C>{R * Cn}</C></> }
  );
  const area = sc.snap(
    <>
      The <C>area</C> is <C>{R * Cn}</C> square units.
    </>
  );
  return { frames: sc.frames, at: { ask, top, side, lines, add, area } };
}

export interface GridOpts {
  /** The edge squares pink from the start (the "only the edge" trap picture). */
  edge?: boolean;
  ask?: string;
}

/**
 * A rectangle already covered by R rows of Cn squares (Check, Practice,
 * Tests). Frames: ask; row (the top row counted 1, 2, 3 …); add (rows added,
 * running totals); area; still hint frames hintRow, hintAdd, middle (the
 * middle squares lit: "they count too").
 */
export function gridFrames(R: number, Cn: number, o: GridOpts = {}): Built<"ask" | "row" | "add" | "area" | "hintRow" | "hintAdd" | "middle"> {
  const s = cellFor(R, Cn, 240, 180);
  const x0 = 20;
  const y0 = 20;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 80, 250), y0 + R * s + 40, s);
  sc.rows("t", x0, y0, rectRows(R, Cn), { shown: true });
  const edge: [number, number, number, number][] = [];
  const mid: [number, number, number, number][] = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) (r === 0 || c === 0 || r === R - 1 || c === Cn - 1 ? edge : mid).push([x0 + c * s, y0 + r * s, s, s]);
  const path = (cells: [number, number, number, number][]) => (cells.length ? cells.map(([x, y, w, h]) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`).join(" ") : "M 0 0");
  sc.shape("edge", { d: path(edge), fill: PINK_SOFT, stroke: PINK, sw: 1.5, op: o.edge ? 1 : 0 });
  sc.shape("mid", { d: path(mid), fill: VIOLET_SOFT, stroke: VIOLET, sw: 2.5, op: 0 });
  for (let r = 0; r < R; r++) sc.shape(`lit${r}`, { pts: rectPts(x0 + 2, y0 + r * s + 2, Cn * s - 4, s - 4), fill: "none", stroke: BLUE, sw: 4, op: 0 });
  for (let c = 0; c < Cn; c++) sc.text(`n${c}`, x0 + c * s + s / 2, y0 + s / 2 - 10, String(c + 1), INK, 15, true);
  sc.runs("t", x0 + Cn * s + 30, y0, Array.from({ length: R }, (_, k) => Cn * (k + 1)));
  sc.box("box", x0, y0, Cn * s, R * s);
  sc.text("cap", x0 + (Cn * s) / 2, y0 + R * s + 12, `${R * Cn} square units`, VIOLET, 17, true);
  const ask = sc.snap(o.ask ?? "Squares cover this rectangle.");
  sc.g("lit0", { op: 1 });
  for (let c = 0; c < Cn; c++) sc.reveal(`n${c}`, 400 + c * 550);
  const row = sc.snap(
    <>
      Count one <A>row</A>: {Array.from({ length: Cn }, (_, i) => i + 1).join(", ")}.
    </>
  );
  for (let c = 0; c < Cn; c++) sc.conceal(`n${c}`);
  sc.g("lit0", { op: 0 });
  sc.g("edge", { op: 0 });
  for (let r = 0; r < R; r++) {
    sc.g(`lit${r}`, { op: 1, delay: 400 + r * 900 });
    sc.reveal(`trun${r}`, 400 + r * 900);
  }
  const add = sc.snap(
    <>
      Add the <A>rows</A>: {runList(Cn, R)}.
    </>,
    { work: <>{plusRow(Cn, R)} = <C>{R * Cn}</C></> }
  );
  sc.reveal("cap");
  const area = sc.snap(
    <>
      The <C>area</C> is <C>{R * Cn}</C> square units.
    </>
  );
  // Still hint frames.
  for (let r = 0; r < R; r++) {
    sc.g(`lit${r}`, { op: 0 });
    sc.conceal(`trun${r}`);
  }
  sc.conceal("cap");
  sc.g("edge", { op: o.edge ? 1 : 0 });
  sc.g("lit0", { op: 1 });
  const hintRow = sc.snap("Look at the top row.");
  for (let r = 0; r < R; r++) sc.g(`lit${r}`, { op: r % 2 === 0 ? 1 : 0 });
  const hintAdd = sc.snap("Add one row at a time.");
  for (let r = 0; r < R; r++) sc.g(`lit${r}`, { op: 0 });
  sc.g("mid", { op: 1 });
  const middle = sc.snap("The middle squares are inside too. They count.");
  return { frames: sc.frames, at: { ask, row, add, area, hintRow, hintAdd, middle } };
}

/**
 * "One more row" (round 1, C1-04): the R rows (blue) and one more row of Cn
 * in another shade (violet). Frames: ask (the new row drawn in, no totals),
 * old (the old rows ringed, their area), add (Cn more), area.
 */
export function moreRowFrames(R: number, Cn: number): Built<"ask" | "old" | "add" | "area"> {
  const s = cellFor(R + 1, Cn, 240, 180);
  const x0 = 20;
  const y0 = 20;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 90, 250), y0 + (R + 1) * s + 40, s);
  sc.rows("t", x0, y0, rectRows(R, Cn), { shown: true });
  sc.rows("n", x0, y0 + R * s, rectRows(1, Cn), { shown: true, fill: VIOLET_SOFT, stroke: VIOLET });
  sc.box("box", x0, y0, Cn * s, (R + 1) * s);
  sc.shape("oldRing", { pts: rectPts(x0 - 3, y0 - 3, Cn * s + 6, R * s + 6), fill: "none", stroke: BLUE, sw: 4, op: 0 });
  sc.shape("newRing", { pts: rectPts(x0 - 3, y0 + R * s - 1, Cn * s + 6, s + 4), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.text("old", x0 + Cn * s + 40, y0 + (R * s) / 2 - 12, String(R * Cn), VIOLET, 20, true);
  sc.text("new", x0 + Cn * s + 40, y0 + R * s + s / 2 - 12, `${Cn} more`, VIOLET, 16, true);
  sc.text("cap", x0 + (Cn * s) / 2, y0 + (R + 1) * s + 12, `${(R + 1) * Cn} square units`, VIOLET, 17, true);
  const ask = sc.snap(
    <>
      One more <A>row</A> of {Cn}.
    </>
  );
  sc.g("oldRing", { op: 1 });
  sc.reveal("old", 400);
  const old = sc.snap(
    <>
      Before: {rowsOf(R, Cn)} = <C>{R * Cn}</C>.
    </>
  );
  sc.g("oldRing", { op: 0 }).g("newRing", { op: 1 });
  sc.reveal("new", 400);
  const add = sc.snap(
    <>
      One more <A>row</A>: {Cn} more. {R * Cn} + {Cn} = <C>{(R + 1) * Cn}</C>.
    </>,
    { work: <>{R * Cn} + {Cn} = <C>{(R + 1) * Cn}</C></> }
  );
  sc.g("newRing", { op: 0 });
  sc.reveal("cap");
  const area = sc.snap(
    <>
      The <C>area</C> is now <C>{(R + 1) * Cn}</C> square units.
    </>
  );
  return { frames: sc.frames, at: { ask, old, add, area } };
}

/** A shape made of rows (any first column): rows added one at a time (their own sizes). */
export function shapeFrames(rows: RowSpec[], o: { ask?: string; label?: string } = {}): Built<"ask" | "row" | "add" | "area"> {
  const maxC = Math.max(...rows.map((r) => r.c0 + r.n));
  const R = rows.length;
  const s = cellFor(R, maxC, 230, 170);
  const x0 = 20;
  const y0 = o.label ? 34 : 20;
  const sc = new AreaScene(Math.max(x0 + maxC * s + 80, 240), y0 + R * s + 40, s);
  if (o.label) sc.text("lab", x0 + (maxC * s) / 2, 4, o.label, INK, 18);
  sc.rows("t", x0, y0, rows, { shown: true });
  rows.forEach((r, k) => sc.shape(`lit${k}`, { pts: rectPts(x0 + r.c0 * s + 2, y0 + k * s + 2, r.n * s - 4, s - 4), fill: "none", stroke: BLUE, sw: 4, op: 0 }));
  let acc = 0;
  const totals = rows.map((r) => (acc += r.n));
  sc.runs("t", x0 + maxC * s + 30, y0, totals);
  const area = acc;
  sc.text("cap", x0 + (maxC * s) / 2, y0 + R * s + 12, `${area} square units`, VIOLET, 17, true);
  const askK = sc.snap(o.ask ?? "Squares cover this shape.");
  sc.g("lit0", { op: 1 });
  const row = sc.snap(
    <>
      <A>Row</A> 1 has {rows[0].n} {rows[0].n === 1 ? "square" : "squares"}.
    </>
  );
  sc.g("lit0", { op: 0 });
  rows.forEach((_, k) => {
    sc.g(`lit${k}`, { op: 1, delay: 400 + k * 900 });
    sc.reveal(`trun${k}`, 400 + k * 900);
  });
  const add = sc.snap(
    <>
      Add the <A>rows</A>: {totals.join(", ")}.
    </>,
    { work: <>{rows.map((r) => r.n).join(" + ")} = <C>{area}</C></> }
  );
  sc.reveal("cap");
  const areaK = sc.snap(
    <>
      The <C>area</C> is <C>{area}</C> square units.
    </>
  );
  return { frames: sc.frames, at: { ask: askK, row, add, area: areaK } };
}

/** Two shapes, A and B, side by side: add A's rows, then B's, then compare. */
export function compareFrames(rowsA: RowSpec[], rowsB: RowSpec[]): Built<"ask" | "addA" | "addB" | "end"> {
  const all = [...rowsA, ...rowsB];
  const maxA = Math.max(...rowsA.map((r) => r.c0 + r.n));
  const maxB = Math.max(...rowsB.map((r) => r.c0 + r.n));
  const s = Math.max(18, Math.min(30, Math.floor(300 / (maxA + maxB + 4)), Math.floor(150 / Math.max(rowsA.length, rowsB.length))));
  void all;
  const xA = 16;
  const xB = xA + maxA * s + 2 * s + 30;
  const y0 = 30;
  const H = Math.max(rowsA.length, rowsB.length) * s;
  const sc = new AreaScene(xB + maxB * s + 20, y0 + H + 40, s);
  sc.text("la", xA + (maxA * s) / 2, 4, "A", INK, 19);
  sc.text("lb", xB + (maxB * s) / 2, 4, "B", INK, 19);
  sc.rows("a", xA, y0, rowsA, { shown: true });
  sc.rows("b", xB, y0, rowsB, { shown: true });
  const sum = (rs: RowSpec[]) => rs.reduce((t, r) => t + r.n, 0);
  const tA = sum(rowsA);
  const tB = sum(rowsB);
  rowsA.forEach((r, k) => sc.shape(`la${k}`, { pts: rectPts(xA + r.c0 * s + 2, y0 + k * s + 2, r.n * s - 4, s - 4), fill: "none", stroke: BLUE, sw: 3.5, op: 0 }));
  rowsB.forEach((r, k) => sc.shape(`lb${k}`, { pts: rectPts(xB + r.c0 * s + 2, y0 + k * s + 2, r.n * s - 4, s - 4), fill: "none", stroke: BLUE, sw: 3.5, op: 0 }));
  sc.text("ta", xA + (maxA * s) / 2, y0 + H + 10, String(tA), VIOLET, 19, true);
  sc.text("tb", xB + (maxB * s) / 2, y0 + H + 10, String(tB), VIOLET, 19, true);
  const ask = sc.snap("Which has more area, or are they the same?");
  rowsA.forEach((_, k) => sc.g(`la${k}`, { op: 1, delay: 300 + k * 700 }));
  sc.reveal("ta", 300 + rowsA.length * 700);
  const addA = sc.snap(
    <>
      A: add the <A>rows</A>. {rowsA.map((r) => r.n).join(" + ")} = <C>{tA}</C>.
    </>
  );
  rowsA.forEach((_, k) => sc.g(`la${k}`, { op: 0 }));
  rowsB.forEach((_, k) => sc.g(`lb${k}`, { op: 1, delay: 300 + k * 700 }));
  sc.reveal("tb", 300 + rowsB.length * 700);
  const addB = sc.snap(
    <>
      B: add the <A>rows</A>. {rowsB.map((r) => r.n).join(" + ")} = <C>{tB}</C>.
    </>
  );
  rowsB.forEach((_, k) => sc.g(`lb${k}`, { op: 0 }));
  const end = sc.snap(tA === tB ? `Both are ${tA} square units. They have the same area.` : tA > tB ? `${tA} is more than ${tB}. A has more area.` : `${tB} is more than ${tA}. B has more area.`);
  return { frames: sc.frames, at: { ask, addA, addB, end } };
}

/** Rows (left-lined) that add up to `total`, not all the same length (not a rectangle). */
export function unevenRows(total: number, nRows: number): RowSpec[] {
  for (let t = 0; t < 400; t++) {
    const ns = Array.from({ length: nRows }, () => randInt(1, 8));
    const sum = ns.reduce((a, b) => a + b, 0);
    if (sum !== total) continue;
    if (ns.every((n) => n === ns[0])) continue;
    return ns.map((n) => ({ c0: 0, n }));
  }
  // Fallback: an L.
  const last = total - 2 * (nRows - 1);
  return Array.from({ length: nRows }, (_, k) => ({ c0: 0, n: k === nRows - 1 ? last : 2 }));
}

