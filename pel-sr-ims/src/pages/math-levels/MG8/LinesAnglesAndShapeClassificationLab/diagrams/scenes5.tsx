import type { Pt } from "../../../shared/anim/GeoNodes";
import { pick, randInt } from "../../../shared/lib/math";
import { candidateFolds, clipToSide, foldEndpoints, foldPoint, foldWays, isSymmetryLine, orient, symmetryLines, type FoldLine } from "../lib/geometry";
import { C, Fig, FoldPart, INK, LScene, Mark, SHAPE, VIOLET, Words, type Built } from "./kit";
import { dotCell, type DotGrid2, type Drawn2 } from "./draw";

// ============================================================================
// Unit 5 pictures: fold a shape on a dashed violet line; the folded half
// lands on the other half (✓) or sticks out in red (✗). Lines of symmetry
// come from the exact test in lib/geometry.ts, never by eye.
// ============================================================================

export const FW = 320;
export const FH = 260;
const BAD = "var(--bad, #c92a2a)";

/** Pixel placement for a grid shape (to scale, centered). */
function place(pts: Pt[], W = FW, H = FH, pad = 46) {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const w = Math.max(...xs) - x0 || 1;
  const h = Math.max(...ys) - y0 || 1;
  const s = Math.min((W - 2 * pad) / w, (H - 2 * pad) / h, 36);
  const ox = (W - w * s) / 2 - x0 * s;
  const oy = (H - h * s) / 2 - y0 * s;
  const px = (p: Pt): Pt => [ox + p[0] * s, oy + p[1] * s];
  const box = [x0 - 0.8, y0 - 0.8, x0 + w + 0.8, y0 + h + 0.8] as const;
  return { px, box };
}
const lineDeg = (l: FoldLine) => (Math.atan2(l.d[1], l.d[0]) * 180) / Math.PI;

/** Put the shape and a fold on line `l` (half B is the piece that folds). */
function putFold(sc: LScene, pts: Pt[], l: FoldLine, id = "") {
  const { px, box } = place(pts);
  const [e0, e1] = foldEndpoints(l, box[0], box[1], box[2], box[3]);
  const halfA = clipToSide(pts, l, 1).map(px);
  const halfB = clipToSide(pts, l, -1).map(px);
  const L0 = px([l.a[0] / 2, l.a[1] / 2]);
  sc.shape(`a${id}`, { pts: halfA, fill: SHAPE, stroke: INK });
  sc.add(`b${id}`, FoldPart, { pts: halfB, L0, deg: lineDeg(l), s: 1 });
  sc.add(`ln${id}`, Fig, { a: px(e0), b: px(e1), dash: true, color: VIOLET, sw: 3.5 });
  return { px, L0 };
}

/**
 * Fold on one line. at.ask (the shape, a dashed line); at.fold (half folds
 * over); at.verdict (✓ the halves match, or ✗ a part sticks out in red).
 */
export function foldFrames(pts: Pt[], l: FoldLine): Built<"ask" | "fold" | "verdict"> {
  const sc = new LScene(FW, FH);
  putFold(sc, pts, l);
  const ok = isSymmetryLine(pts, l);
  const ask = sc.snap("Look at the dashed line.");
  sc.mod("b", { s: -1, fill: ok ? SHAPE : "var(--bad-soft, #ffe3e3)", stroke: ok ? INK : BAD });
  const fold = sc.snap("Fold the shape on the dashed line.");
  sc.add("mk", Mark, { x: FW - 30, y: 30, ok });
  const verdict = sc.snap(ok ? <>The halves match. It is a <C>line of symmetry</C>.</> : <>A part sticks out. The halves do not match. Not a line of symmetry.</>);
  return { frames: sc.frames, at: { ask, fold, verdict } };
}

/** Every line of symmetry, one at a time, numbered. at.ask; at.lines (all shown and counted). */
export function allLinesFrames(pts: Pt[], o: { word?: string } = {}): Built<"ask" | "cands" | "lines"> {
  const sc = new LScene(FW, FH);
  const { px, box } = place(pts);
  const lines = symmetryLines(pts);
  sc.shape("s", { pts: pts.map(px), fill: SHAPE, stroke: INK });
  const ask = sc.snap(`Look at the ${o.word ?? "shape"}.`);
  // Round 2 (C2-11): the help picture draws the folds to try (dashed, gray, no ✓ / ✗).
  const cand = candidateFolds(pts);
  cand.forEach((l, i) => {
    const [e0, e1] = foldEndpoints(l, box[0], box[1], box[2], box[3]);
    sc.add(`c${i}`, Fig, { a: px(e0), b: px(e1), dash: true, color: "var(--lasc-gridline, #8a94a6)", sw: 3 });
  });
  const cands = sc.snap(`Try each fold: ${foldWays(pts)}.`);
  cand.forEach((_, i) => sc.drop(`c${i}`));
  lines.forEach((l, i) => {
    const [e0, e1] = foldEndpoints(l, box[0], box[1], box[2], box[3]);
    sc.add(`l${i}`, Fig, { a: px(e0), b: px(e1), dash: true, color: VIOLET, sw: 3.5 });
    sc.add(`n${i}`, Words, { x: px(e1)[0] + 10, y: px(e1)[1] + 6, text: `${i + 1}`, color: VIOLET, size: 18 });
    sc.snap(`Fold here: the halves match. ${i + 1}.`);
  });
  const n = lines.length;
  const linesF = n === 0 ? sc.snap("No fold makes the halves match. 0 lines of symmetry.", { work: "0 lines" }) : sc.snap(`${n} ${n === 1 ? "line" : "lines"} of symmetry.`, { work: `${n} ${n === 1 ? "line" : "lines"}` });
  return { frames: sc.frames, at: { ask, cands, lines: linesF } };
}

// ---------------------------------------------------------------------------
// Watch
// ---------------------------------------------------------------------------

export const ISO: Pt[] = [
  [0, 5],
  [3, 0],
  [6, 5],
];
export const RECT: Pt[] = [
  [0, 0],
  [6, 0],
  [6, 3],
  [0, 3],
];
/** Fold and match: an isosceles triangle on its middle line (match). */
export const ISO_LINE: FoldLine = { a: [6, 0], d: [0, 1] };
/** A rectangle: corner to corner (no match), then the middle (match). */
export const RECT_DIAG: FoldLine = { a: [0, 0], d: [2, 1] };
export const RECT_MID: FoldLine = { a: [6, 0], d: [0, 1] };

export function middleWatchFrames(): Built<"diag" | "diagNo" | "mid" | "midYes"> {
  const sc = new LScene(FW, FH);
  putFold(sc, RECT, RECT_DIAG);
  sc.snap("This line goes through the middle, corner to corner.");
  sc.mod("b", { s: -1, fill: "var(--bad-soft, #ffe3e3)", stroke: BAD });
  const diag = sc.snap("Fold on it.");
  sc.add("mk", Mark, { x: FW - 30, y: 30, ok: false });
  const diagNo = sc.snap("A part sticks out. Through the middle is not enough.");
  sc.drop("mk").drop("b").drop("ln");
  putFold(sc, RECT, RECT_MID);
  const mid = sc.snap("Try a line straight down the middle.");
  sc.mod("b", { s: -1 });
  sc.add("mk", Mark, { x: FW - 30, y: 30, ok: true });
  const midYes = sc.snap(
    <>
      The halves match. This is a <C>line of symmetry</C>.
    </>
  );
  return { frames: sc.frames, at: { diag, diagNo, mid, midYes } };
}

// ---------------------------------------------------------------------------
// Letters (decision 12A: block capital letters on the grid)
// ---------------------------------------------------------------------------

export const LETTER_SHAPES: Record<string, Pt[]> = {
  T: [[0, 0], [6, 0], [6, 2], [4, 2], [4, 7], [2, 7], [2, 2], [0, 2]],
  H: [[0, 0], [2, 0], [2, 3], [4, 3], [4, 0], [6, 0], [6, 7], [4, 7], [4, 4], [2, 4], [2, 7], [0, 7]],
  E: [[0, 0], [5, 0], [5, 2], [2, 2], [2, 3], [4, 3], [4, 4], [2, 4], [2, 5], [5, 5], [5, 7], [0, 7]],
  U: [[0, 0], [2, 0], [2, 5], [4, 5], [4, 0], [6, 0], [6, 7], [0, 7]],
  F: [[0, 0], [5, 0], [5, 2], [2, 2], [2, 3], [4, 3], [4, 5], [2, 5], [2, 7], [0, 7]],
  I: [[0, 0], [6, 0], [6, 2], [4, 2], [4, 6], [6, 6], [6, 8], [0, 8], [0, 6], [2, 6], [2, 2], [0, 2]],
  L: [[0, 0], [2, 0], [2, 5], [5, 5], [5, 7], [0, 7]],
};
export const LETTER_LIST = Object.keys(LETTER_SHAPES);
export const letterLines = (k: string) => symmetryLines(LETTER_SHAPES[k]).length;

/** Watch tab "Letters": T (1 line), H (2), F (0). */
export function lettersWatchFrames(): Built<"T" | "H" | "F"> {
  const out: number[] = [];
  const sc = new LScene(FW, FH);
  ["T", "H", "F"].forEach((k) => {
    const pts = LETTER_SHAPES[k];
    const { px, box } = place(pts);
    for (let i = 0; i < 4; i++) sc.drop(`l${i}`);
    sc.shape("s", { pts: pts.map(px), fill: SHAPE, stroke: INK });
    sc.snap(`The letter ${k}.`);
    const lines = symmetryLines(pts);
    lines.forEach((l, i) => {
      const [e0, e1] = foldEndpoints(l, box[0], box[1], box[2], box[3]);
      sc.add(`l${i}`, Fig, { a: px(e0), b: px(e1), dash: true, color: VIOLET, sw: 3.5 });
    });
    const n = lines.length;
    out.push(sc.snap(n === 0 ? `No fold makes the halves of ${k} match. 0 lines.` : `${k} has ${n} ${n === 1 ? "line" : "lines"} of symmetry.`));
  });
  return { frames: sc.frames, at: { T: out[0], H: out[1], F: out[2] } };
}

/** Watch tab "How many?": a square (4), a parallelogram (0), and a circle (more than you can count; never asked). */
export function howManyWatchFrames(): Built<"square" | "para" | "circle"> {
  const sc = new LScene(FW, FH);
  const sq: Pt[] = [[0, 0], [5, 0], [5, 5], [0, 5]];
  const pa: Pt[] = [[0, 0], [5, 0], [7, 3], [2, 3]];
  const show = (pts: Pt[], say: string) => {
    const { px, box } = place(pts);
    for (let i = 0; i < 4; i++) sc.drop(`l${i}`);
    sc.drop("circ");
    sc.shape("s", { pts: pts.map(px), fill: SHAPE, stroke: INK, op: 1 });
    symmetryLines(pts).forEach((l, i) => {
      const [e0, e1] = foldEndpoints(l, box[0], box[1], box[2], box[3]);
      sc.add(`l${i}`, Fig, { a: px(e0), b: px(e1), dash: true, color: VIOLET, sw: 3.5 });
    });
    return sc.snap(say);
  };
  const square = show(sq, "A square: 4 lines of symmetry.");
  const para = show(pa, "A parallelogram: no fold makes the halves match. 0 lines.");
  for (let i = 0; i < 4; i++) sc.drop(`l${i}`);
  sc.shape("s", { pts: [], fill: SHAPE, stroke: INK, op: 0 });
  sc.shape("circ", { d: `M ${FW / 2 - 90} ${FH / 2} a 90 90 0 1 0 180 0 a 90 90 0 1 0 -180 0 Z`, fill: SHAPE, stroke: INK });
  const circle = sc.snap("A circle folds in half on any line through its center. More lines than you can count!");
  return { frames: sc.frames, at: { square, para, circle } };
}

// ---------------------------------------------------------------------------
// Draw a line of symmetry (decision 4A)
// ---------------------------------------------------------------------------

export const SGRID: DotGrid2 = { cols: 9, rows: 7, gap: 40, x0: 24, y0: 24 };

export interface SymDraw {
  pts: Pt[];
  /** Dot pairs that make a right line (at least one). */
  good: [number, number][];
  total: number;
}

const dotLine = (g: DotGrid2, i: number, j: number): FoldLine => {
  const a = dotCell(g, i);
  const b = dotCell(g, j);
  return { a: [a[0] * 2, a[1] * 2], d: [b[0] - a[0], b[1] - a[1]] };
};

/** A shape placed on the dot grid with at least one line of symmetry through 2 dots. */
export function makeSymDraw(pool: Pt[][]): SymDraw {
  for (;;) {
    const o = orient(pick(pool), randInt(0, 7), 0);
    if (o.w > SGRID.cols - 1 || o.h > SGRID.rows - 1) continue;
    const dx = randInt(0, SGRID.cols - 1 - o.w);
    const dy = randInt(0, SGRID.rows - 1 - o.h);
    const pts = o.pts.map((p) => [p[0] + dx, p[1] + dy] as Pt);
    const n = SGRID.cols * SGRID.rows;
    const good: [number, number][] = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (isSymmetryLine(pts, dotLine(SGRID, i, j))) good.push([i, j]);
    if (!good.length) continue;
    return { pts, good, total: symmetryLines(pts).length };
  }
}

export function symJudge(t: SymDraw) {
  return (d: Drawn2): string | null => {
    if (d.ids.length < 2) return "Tap 2 dots.";
    return isSymmetryLine(t.pts, dotLine(SGRID, d.ids[0], d.ids[1])) ? null : "Fold on your line: the halves do not match. The red outline shows where the half lands.";
  };
}

/** The folded outline over a wrong line (red, dashed). */
export function reflectedOutline(t: SymDraw, d: Drawn2, at: (i: number) => Pt): Pt[] | null {
  if (d.ids.length < 2) return null;
  const l = dotLine(SGRID, d.ids[0], d.ids[1]);
  if (isSymmetryLine(t.pts, l)) return null;
  const P = (p: Pt): Pt => {
    const q = at(0);
    return [q[0] + p[0] * SGRID.gap, q[1] + p[1] * SGRID.gap];
  };
  return t.pts.map((p) => P(foldPoint(p, l, -1)));
}

/** The show-it for the drawing: the shape, then one right line, folded. */
export function symDrawFrames(t: SymDraw): Built<"ask" | "drawn"> {
  const W = SGRID.x0 * 2 + (SGRID.cols - 1) * SGRID.gap;
  const H = SGRID.y0 * 2 + (SGRID.rows - 1) * SGRID.gap;
  const P = (p: Pt): Pt => [SGRID.x0 + p[0] * SGRID.gap, SGRID.y0 + p[1] * SGRID.gap];
  const sc = new LScene(W, H);
  const [i, j] = t.good[0];
  const l = dotLine(SGRID, i, j);
  const [e0, e1] = foldEndpoints(l, -0.5, -0.5, SGRID.cols - 0.5, SGRID.rows - 0.5);
  sc.shape("s", { pts: t.pts.map(P), fill: SHAPE, stroke: INK });
  sc.add("ln", Fig, { a: P(e0), b: P(e1), dash: true, color: VIOLET, sw: 3.5, drawn: false });
  const ask = sc.snap("Find a fold where the halves match.");
  sc.mod("ln", { drawn: true });
  const drawn = sc.snap(
    <>
      Here the halves match. It is a <C>line of symmetry</C>.
    </>
  );
  return { frames: sc.frames, at: { ask, drawn } };
}

