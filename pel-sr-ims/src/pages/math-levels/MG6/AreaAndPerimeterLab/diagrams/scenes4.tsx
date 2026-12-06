import { randInt } from "../../../shared/lib/math";
import type { ReactNode } from "react";
import { A, O, C, G, Pk, Tl, Rd, AreaScene, rowsOf as rowsOfW, BLUE, GREEN, GREEN_SOFT, GRIDLINE, INK, ORANGE, PINK, PINK_SOFT, RED, TEAL, TEAL_SOFT, VIOLET, rectPts, rectRows, runList, type Built } from "./apKit";

/*
 * Unit 4 (3.MD.7d) pictures: a shape that is not a rectangle is cut into
 * rectangles (green, pink, teal); each part uses ITS OWN sides; a side with
 * no number is found from the others; or the missing corner is filled in
 * and taken away (red slash, the MG5 take-away rule).
 * An L: a green part (gw wide, gh tall) on the left, a pink part (pw wide,
 * ph tall) on the right, lined up at the bottom.
 */

export interface LSpec {
  gw: number;
  gh: number;
  pw: number;
  ph: number;
}

export interface LOpts {
  /** The pink part's top has no number; the whole bottom is given (find pw first). */
  missingWidth?: boolean;
  /** Add the "fill the corner, take it away" frames. */
  corner?: boolean;
  ask?: string;
  maxW?: number;
  /**
   * Round 1 (C1-18 / M6): cut across instead of down. Green is the top part
   * (gh − ph rows of gw), pink the bottom part (ph rows of gw + pw); the cut
   * frame shows each part's own sides.
   */
  across?: boolean;
  /**
   * Round 2 (C2-09): the parts are named by place in the captions ("the left
   * part", "the top part"), for the replay of the other cut after the student
   * cut the shape: the replay's green is not the student's green.
   */
  place?: boolean;
}

const PLAIN = "var(--aap-plain, #f1f5f9)";
/** How strong a part's tint is before it is counted (the counted rows are full color). */
const TINT = 0.55;
/** "4 rows" (or "1 row"). */
const rowsN = (h: number) => `${h} ${h === 1 ? "row" : "rows"}`;

/** A random L: green gw × gh on the left, pink pw × ph (shorter) on the right; up to 9 wide. `corner`: the missing corner (gh − ph) is 2 or more rows. */
export function randomL(big = false, corner = false): LSpec {
  const gh = big || corner ? randInt(corner ? 4 : 5, 6) : randInt(3, 6);
  const gw = randInt(2, 5);
  const pw = randInt(2, Math.min(5, 9 - gw));
  // `corner`: the missing corner is at least 2 rows tall.
  const ph = randInt(2, corner ? gh - 2 : gh - 1);
  return { gw, gh, pw, ph };
}

export const lArea = (l: LSpec) => l.gw * l.gh + l.pw * l.ph;

/**
 * Round 2 (C2-05): an L for "How many rows does the pink part have?". The
 * pink rows (ph) are drawn first, spread evenly over 2–5 (5 only when the green
 * part is 6 rows), so no answer is right much more often than the others.
 * No area equals a printed side; the pink rows never equal a top; the two
 * parts' areas differ.
 */
export function ownSideL(): LSpec {
  for (let i = 0; i < 500; i++) {
    const ph = randInt(2, 5);
    const gh = ph === 5 ? 6 : randInt(ph + 1, 6);
    const gw = randInt(2, 5);
    const pw = randInt(2, Math.min(5, 9 - gw));
    const gA = gw * gh;
    const pA = pw * ph;
    const shown = [gw, gh, pw, ph];
    if (pw === ph || gw === ph || pA === gA) continue;
    if ([gA, pA, gA + pA].some((a) => shown.includes(a))) continue;
    return { gw, gh, pw, ph };
  }
  return { gw: 3, gh: 5, pw: 4, ph: 2 };
}

/**
 * Round 2 (C2-06): stairs, 3 steps each `w` wide (2–4), the tallest 5–7 rows,
 * the shortest 2–4 rows; no step's area equals a printed number.
 */
export function stairsDraw(): { hs: [number, number, number]; w: number } {
  for (let i = 0; i < 500; i++) {
    const w = randInt(2, 4);
    const a = randInt(5, 7);
    const c = randInt(2, Math.min(4, a - 2));
    const b = randInt(c + 1, a - 1);
    const hs: [number, number, number] = [a, b, c];
    if (!hs.some((h) => [...hs, w].includes(h * w))) return { hs, w };
  }
  return { hs: [5, 3, 2], w: 3 };
}

/** The two parts of an L for a cut: [rows, in a row] for green and pink. */
export const lParts = (l: LSpec, across = false): { g: [number, number]; p: [number, number] } =>
  across ? { g: [l.gh - l.ph, l.gw], p: [l.ph, l.gw + l.pw] } : { g: [l.gh, l.gw], p: [l.ph, l.pw] };

/**
 * Round 1 (M3, C1-17): a random L whose asked answers never equal a number
 * printed on the picture. `answers(l)` lists the answers; `shown(l)` the
 * printed numbers (default: the four side labels).
 */
export function cleanL(answers: (l: LSpec) => number[], o: { big?: boolean; corner?: boolean; shown?: (l: LSpec) => number[]; ok?: (l: LSpec) => boolean } = {}): LSpec {
  const shown = o.shown ?? ((l: LSpec) => [l.gw, l.gh, l.pw, l.ph]);
  // `ok` (2026-12-05, rule page Q2): e.g. the filled-in big rectangle is easy to skip count.
  const bad = (l: LSpec) => answers(l).some((a) => shown(l).includes(a)) || (o.ok ? !o.ok(l) : false);
  let l = randomL(o.big, o.corner);
  for (let i = 0; i < 2000 && bad(l); i++) l = randomL(o.big, o.corner);
  return l;
}

/**
 * Frames: ask, cut, (missingWidth: bottom, slide, width), green, pinkSide,
 * pink, sum, (corner: fill, big, slash, minus, same); still hints hintCut,
 * hintPinkSide.
 */
export function lFrames(
  l: LSpec,
  o: LOpts = {}
): Built<"ask" | "cut" | "bottom" | "slide" | "width" | "green" | "pinkSide" | "pink" | "sum" | "fill" | "big" | "slash" | "minus" | "same" | "hintCut" | "hintPinkSide" | "greenDone"> {
  const { gw, gh, pw, ph } = l;
  const Wc = gw + pw;
  const across = !!o.across;
  const s = Math.max(16, Math.min(32, Math.floor((o.maxW ?? 220) / Wc), Math.floor(160 / gh)));
  const x0 = 44;
  const y0 = 58;
  const W = Wc * s;
  const H = gh * s;
  const yP = y0 + (gh - ph) * s;
  const cw = pw;
  const ch = gh - ph;
  const cA = cw * ch;
  // The parts: down = green gh × gw (left), pink ph × pw; across = green ch × gw (top), pink ph × Wc (bottom).
  const gR = across ? ch : gh;
  const pWd = across ? Wc : pw;
  const pC0 = across ? 0 : gw;
  const gA = gw * gR;
  const pA = pWd * ph;
  const sc = new AreaScene(Math.max(x0 + W + 84, 300), y0 + H + (o.missingWidth ? 70 : o.corner || across ? 44 : 36), s);
  // The plain L, then the colored parts on top (hidden until counted).
  sc.rows("t", x0, y0, [...rectRows(gh - ph, gw), ...rectRows(ph, Wc)], { shown: true, fill: PLAIN, stroke: GRIDLINE, five: false });
  // Round 2 (C2-02): once the shape is cut, each part is tinted in its color (no
  // totals), so a question that names "the green part" is asked over green.
  // The counted rows come in on top, brighter.
  sc.shape("tintG", { pts: rectPts(x0, y0, gw * s, gR * s), fill: GREEN_SOFT, stroke: GREEN, sw: 3, op: 0 });
  sc.shape("tintP", { pts: rectPts(x0 + pC0 * s, yP, pWd * s, ph * s), fill: PINK_SOFT, stroke: PINK, sw: 3, op: 0 });
  sc.rows("cf", x0, y0, rectRows(ch, cw, gw), { fill: "rgba(220,38,38,.10)", stroke: RED, five: false });
  sc.rows("g", x0, y0, rectRows(gR, gw), { fill: GREEN_SOFT, stroke: GREEN, five: false });
  sc.rows("p", x0, yP, rectRows(ph, pWd, pC0), { fill: PINK_SOFT, stroke: PINK, five: false });
  sc.shape("outline", {
    pts: [
      [x0, y0],
      [x0 + gw * s, y0],
      [x0 + gw * s, yP],
      [x0 + W, yP],
      [x0 + W, y0 + H],
      [x0, y0 + H],
    ],
    fill: "none",
    stroke: INK,
    sw: 3,
  });
  sc.shape("bigBox", { pts: rectPts(x0, y0, W, H), fill: "none", stroke: INK, sw: 3, dash: "7 5", op: 0 });
  sc.shape("cSlash", { d: `M ${x0 + gw * s + 4} ${yP - 4} L ${x0 + W - 4} ${y0 + 4}`, fill: "none", stroke: RED, sw: 5, op: 0 });
  sc.line("cut", across ? { a: [x0, yP], b: [x0 + gw * s, yP], color: INK, sw: 4.5, drawn: false } : { a: [x0 + gw * s, yP], b: [x0 + gw * s, y0 + H], color: INK, sw: 4.5, drawn: false });
  // Side labels: green top (orange), left (blue), pink top (orange, or "?"), pink right side (blue), bottom (orange, missingWidth).
  sc.text("gTop", x0 + (gw * s) / 2, y0 - 26, String(gw), ORANGE, 18);
  sc.text("left", x0 - 16, y0 + H / 2 - 11, String(gh), BLUE, 18);
  sc.text("pTop", x0 + gw * s + (pw * s) / 2, yP - 26, o.missingWidth ? "?" : String(pw), o.missingWidth ? VIOLET : ORANGE, 18);
  // Round 1 (M14): the found top is orange like every top (and the orange answer box).
  sc.text("pTopN", x0 + gw * s + (pw * s) / 2, yP - 26, String(pw), ORANGE, 18, true);
  // Round 3 (C3-05): in the corner frames the pink top moves up to the big
  // rectangle's top (the corner's own width), out of the red corner.
  if (o.corner && !o.missingWidth) sc.text("pTopC", x0 + gw * s + (pw * s) / 2, y0 - 26, String(pw), ORANGE, 18, true);
  sc.text("right", x0 + W + 16, yP + (ph * s) / 2 - 11, String(ph), BLUE, 18);
  sc.shape("ringRight", { pts: rectPts(x0 + W + 2, yP + (ph * s) / 2 - 15, 28, 30), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  sc.shape("ringLeft", { pts: rectPts(x0 - 30, y0 + H / 2 - 15, 28, 30), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  if (o.missingWidth || o.corner) sc.text("bot", x0 + W / 2, y0 + H + 8, String(Wc), ORANGE, 18);
  if (across) {
    // Each part's own sides, shown with the cut: green ch (left of the top part), pink ph (left of the bottom part), the bottom Wc.
    sc.text("bot", x0 + W / 2, y0 + H + 8, String(Wc), ORANGE, 18, true);
    sc.text("gSide", x0 - 16, y0 + (ch * s) / 2 - 11, String(ch), BLUE, 18, true);
    sc.text("pSide", x0 - 16, yP + (ph * s) / 2 - 11, String(ph), BLUE, 18, true);
  }
  if (o.missingWidth) {
    // Bars under the shape: the whole bottom (orange), the green top (green) sliding down, the rest (pink).
    const by = y0 + H + 34;
    sc.shape("barAll", { pts: rectPts(x0, by, W, 14), fill: "rgba(227,154,30,.35)", stroke: ORANGE, sw: 2, op: 0 });
    sc.shape("barG", { pts: rectPts(x0, y0 - 12, gw * s, 12), fill: GREEN_SOFT, stroke: GREEN, sw: 2, op: 0, tf: "translate(0px, 0px)", ms: 1000 });
    sc.shape("barP", { pts: rectPts(x0 + gw * s, by, pw * s, 14), fill: PINK_SOFT, stroke: PINK, sw: 2.5, op: 0 });
  }
  sc.runs("gr", x0 + W + 50, y0, Array.from({ length: gR }, (_, k) => gw * (k + 1)), GREEN);
  sc.runs("pr", x0 + W + 50, yP, Array.from({ length: ph }, (_, k) => pWd * (k + 1)), PINK);
  sc.text("gT", x0 + (gw * s) / 2, y0 + (gR * s) / 2 - 12, String(gA), GREEN, 20, true);
  sc.text("pT", x0 + pC0 * s + (pWd * s) / 2, yP + (ph * s) / 2 - 12, String(pA), PINK, 20, true);
  sc.text("all", x0 + W / 2, 2, `${gA + pA} square units`, VIOLET, 17, true);
  const ask = sc.snap(o.ask ?? "This shape is not a rectangle. Find its area.");
  const tint = (on: boolean) => sc.g("tintG", { op: on ? TINT : 0 }).g("tintP", { op: on ? TINT : 0 });
  // Place words for the replay (C2-09): green is the left or top part, pink the right or bottom part.
  const gName = across ? "top part" : "left part";
  const pName = across ? "bottom part" : "right part";
  sc.g("cut", { drawn: true, delay: 300 });
  tint(true);
  if (across) sc.conceal("left").reveal("gSide", 900).reveal("pSide", 900).reveal("bot", 900);
  const cut = across
    ? o.place
      ? sc.snap(
          <>
            The other way: cut across. <G>Top</G>: {gh} − {ph} = <A>{ch}</A> {ch === 1 ? "row" : "rows"}. <Pk>Bottom</Pk>: {gw} + {pw} = <O>{Wc}</O> in each row.
          </>,
          { speak: `The other way: cut across. Top: ${gh} minus ${ph} is ${ch} ${ch === 1 ? "row" : "rows"}. Bottom: ${gw} plus ${pw} is ${Wc} in each row.` }
        )
      : sc.snap(
          <>
            Cut across. <G>Green</G>: {gh} − {ph} = <A>{ch}</A> {ch === 1 ? "row" : "rows"}. <Pk>Pink</Pk>: {gw} + {pw} = <O>{Wc}</O> in each row.
          </>,
          { speak: `Cut across. Green: ${gh} minus ${ph} is ${ch} ${ch === 1 ? "row" : "rows"}. Pink: ${gw} plus ${pw} is ${Wc} in each row.` }
        )
    : sc.snap(o.place ? "The other way: cut down." : "Cut it into 2 rectangles.");
  let bottom = cut;
  let slide = cut;
  let width = cut;
  if (o.missingWidth) {
    sc.g("barAll", { op: 1 });
    bottom = sc.snap(
      <>
        The <Pk>pink part</Pk>'s top has no number. The whole bottom is <O>{Wc}</O>.
      </>
    );
    sc.g("barG", { op: 1 }).g("barG", { op: 1, tf: `translate(0px, ${y0 + H + 34 - (y0 - 12)}px)`, delay: 400 });
    slide = sc.snap(
      <>
        The top of the <G>green part</G> is <G>{gw}</G>. Slide it down.
      </>
    );
    sc.g("barP", { op: 1 });
    sc.conceal("pTop").reveal("pTopN");
    width = sc.snap(
      <>
        {Wc} − {gw} = <O>{pw}</O>. The <Pk>pink part</Pk>'s top is <O>{pw}</O>.
      </>,
      { work: <>{Wc} − {gw} = <O>{pw}</O></>, speak: `${Wc} minus ${gw} is ${pw}. The pink part's top is ${pw}.` }
    );
    sc.g("barAll", { op: 0 }).g("barG", { op: 0 }).g("barP", { op: 0 });
  }
  for (let k = 0; k < gR; k++) {
    sc.showRow("g", k, 300 + k * 600);
    sc.reveal(`grrun${k}`, 300 + k * 600);
  }
  sc.reveal("gT", 300 + gR * 600);
  const green = sc.snap(
    <>
      <G>{o.place ? `The ${gName}` : "Green"}</G>: {rowsOfW(gR, gw)}. Skip count by {gw}s: {runList(gw, gR)}.
    </>,
    { work: <G>{rowsOfW(gR, gw)} = {gA}</G> }
  );
  for (let k = 0; k < gR; k++) sc.conceal(`grrun${k}`);
  sc.g("ringRight", { op: 1 });
  const pinkSide = sc.snap(
    <>
      How many rows does <Pk>{o.place ? `the ${pName}` : "pink"}</Pk> have? Look at its own side: <A>{ph}</A>.
    </>
  );
  sc.g("ringRight", { op: 0 });
  for (let k = 0; k < ph; k++) {
    sc.showRow("p", k, 300 + k * 600);
    sc.reveal(`prrun${k}`, 300 + k * 600);
  }
  sc.reveal("pT", 300 + ph * 600);
  const pink = sc.snap(
    <>
      <Pk>{o.place ? `The ${pName}` : "Pink"}</Pk>: {ph} rows of {pWd}. Skip count by {pWd}s: {runList(pWd, ph)}.
    </>,
    { work: <Pk>{ph} rows of {pWd} = {pA}</Pk> }
  );
  for (let k = 0; k < ph; k++) sc.conceal(`prrun${k}`);
  sc.reveal("all");
  const sum = sc.snap(
    <>
      Add the parts: <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C> square units.
    </>,
    { work: <><G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C></> }
  );
  let fill = sum;
  let big = sum;
  let slash = sum;
  let minus = sum;
  let same = sum;
  if (o.corner) {
    // Start over on the same L: fill the corner, the big rectangle, take the corner away.
    for (let k = 0; k < gR; k++) sc.hideRow("g", k);
    for (let k = 0; k < ph; k++) sc.hideRow("p", k);
    sc.conceal("gT").conceal("pT").conceal("all");
    sc.g("cut", { drawn: false });
    tint(false);
    if (!o.missingWidth) sc.conceal("pTop").reveal("pTopC");
    for (let k = 0; k < ch; k++) sc.showRow("cf", k, 300);
    sc.g("bigBox", { op: 1 });
    fill = sc.snap("The same shape. Fill in the missing corner.");
    const bigA = gh * Wc;
    sc.text("bigT", x0 + (gw * s) / 2, y0 + H - 34, String(bigA), BLUE, 20, true);
    sc.reveal("bigT", 500);
    big = sc.snap(
      <>
        Now it is a big rectangle: {gh} rows of {Wc}. That is <A>{bigA}</A>.
      </>,
      { work: <A>{gh} rows of {Wc} = {bigA}</A> }
    );
    sc.g("cSlash", { op: 1 });
    sc.text("cT", x0 + gw * s + (pw * s) / 2, y0 + (ch * s) / 2 - 11, String(cA), RED, 18, true);
    sc.reveal("cT", 300);
    slash = sc.snap(
      <>
        The corner is not part of the shape. {ch} rows of {cw} = <Rd>{cA}</Rd>. Take it away.
      </>
    );
    minus = sc.snap(
      <>
        <A>{bigA}</A> − <Rd>{cA}</Rd> = <C>{bigA - cA}</C> square units.
      </>,
      { work: <><A>{bigA}</A> − <Rd>{cA}</Rd> = <C>{bigA - cA}</C></>, speak: `${bigA} minus ${cA} is ${bigA - cA} square units.` }
    );
    same = sc.snap(
      <>
        The same as cutting it into parts: <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C>.
      </>
    );
    // Back to the plain L for the hint frames.
    for (let k = 0; k < ch; k++) sc.hideRow("cf", k);
    sc.g("bigBox", { op: 0 }).g("cSlash", { op: 0 });
    sc.conceal("bigT").conceal("cT");
    if (!o.missingWidth) sc.conceal("pTopC").reveal("pTop");
  }
  for (let k = 0; k < gR; k++) sc.hideRow("g", k);
  for (let k = 0; k < ph; k++) sc.hideRow("p", k);
  sc.conceal("gT").conceal("pT").conceal("all");
  sc.g("cut", { drawn: true });
  tint(true);
  const hintCut = sc.snap("Cut it into 2 rectangles.");
  sc.g("ringRight", { op: 1 });
  for (let k = 0; k < ph; k++) sc.showRow("p", k);
  const hintPinkSide = sc.snap("Look at the pink part's own side.");
  // Round 1 (M3): a still frame for asking the pink part: green counted (its
  // total, no running totals that could show the pink answer), pink not yet.
  sc.g("ringRight", { op: 0 });
  for (let k = 0; k < ph; k++) sc.hideRow("p", k);
  for (let k = 0; k < gR; k++) sc.showRow("g", k);
  sc.reveal("gT");
  const greenDone = sc.snap("Green is done. Now the pink part.");
  return { frames: sc.frames, at: { ask, cut, bottom, slide, width, green, pinkSide, pink, sum, fill, big, slash, minus, same, hintCut, hintPinkSide, greenDone } };
}

/** Stairs: 3 rectangles side by side, each `w` wide, `hs` tall (lined up at the bottom). */
export function stairsFrames(hs: [number, number, number], w: number): Built<"ask" | "cut" | "one" | "two" | "three" | "sum"> {
  const maxH = Math.max(...hs);
  const s = Math.max(18, Math.min(32, Math.floor(240 / (3 * w)), Math.floor(170 / maxH)));
  const x0 = 40;
  // Round 2 (C2-04): room for the two-line label over the tallest step.
  const y0 = 46;
  const W = 3 * w * s;
  const H = maxH * s;
  const sc = new AreaScene(Math.max(x0 + W + 60, 280), y0 + H + 44, s);
  const fills = [
    [GREEN_SOFT, GREEN],
    [PINK_SOFT, PINK],
    [TEAL_SOFT, TEAL],
  ];
  hs.forEach((h, i) => {
    const yy = y0 + (maxH - h) * s;
    sc.rows(`b${i}`, x0, yy, rectRows(h, w, i * w), { shown: true, fill: PLAIN, stroke: GRIDLINE, five: false });
    // Round 2 (C2-02): the step's tint, shown once the stairs are cut.
    sc.shape(`tint${i}`, { pts: rectPts(x0 + i * w * s, yy, w * s, h * s), fill: fills[i][0], stroke: fills[i][1], sw: 3, op: 0 });
    sc.rows(`c${i}`, x0, yy, rectRows(h, w, i * w), { fill: fills[i][0], stroke: fills[i][1], five: false });
    // Round 2 (C2-04): two short lines that fit inside the step's own column, so
    // the taller step's outline never runs through them ("4 rows" / "of 3").
    sc.text(
      `h${i}`,
      x0 + i * w * s + (w * s) / 2,
      yy - 36,
      <>
        <span style={{ color: BLUE }}>{rowsN(h)}</span>
        <br />
        of <span style={{ color: ORANGE }}>{w}</span>
      </>,
      INK,
      13
    );
    sc.text(`t${i}`, x0 + i * w * s + (w * s) / 2, y0 + H + 10, String(h * w), fills[i][1], 18, true);
  });
  // The outline: up and down the steps.
  const pts: [number, number][] = [[x0, y0 + H]];
  hs.forEach((h, i) => {
    const yy = y0 + (maxH - h) * s;
    pts.push([x0 + i * w * s, yy], [x0 + (i + 1) * w * s, yy]);
  });
  pts.push([x0 + W, y0 + H]);
  sc.shape("outline", { pts, fill: "none", stroke: INK, sw: 3 });
  for (let i = 1; i < 3; i++) {
    const yy = y0 + (maxH - Math.min(hs[i - 1], hs[i])) * s;
    sc.line(`cut${i}`, { a: [x0 + i * w * s, yy], b: [x0 + i * w * s, y0 + H], color: INK, sw: 4.5, drawn: false });
  }
  const tot = hs.reduce((a, h) => a + h * w, 0);
  const ask = sc.snap("This shape looks like stairs. Cut it into 3 rectangles.");
  sc.g("cut1", { drawn: true, delay: 200 }).g("cut2", { drawn: true, delay: 700 });
  for (let i = 0; i < 3; i++) sc.g(`tint${i}`, { op: TINT });
  const cut = sc.snap("Each step is its own rectangle.");
  const part = (i: number, node: ReactNode) => {
    for (let k = 0; k < hs[i]; k++) sc.showRow(`c${i}`, k, 300 + k * 400);
    sc.reveal(`t${i}`, 300 + hs[i] * 400);
    return sc.snap(node);
  };
  const one = part(0, <G>{hs[0]} rows of {w} = {hs[0] * w}.</G>);
  const two = part(1, <Pk>{hs[1]} rows of {w} = {hs[1] * w}.</Pk>);
  const three = part(2, <Tl>{hs[2]} rows of {w} = {hs[2] * w}.</Tl>);
  const sum = sc.snap(
    <>
      <G>{hs[0] * w}</G> + <Pk>{hs[1] * w}</Pk> + <Tl>{hs[2] * w}</Tl> = <C>{tot}</C> square units.
    </>,
    { work: <><G>{hs[0] * w}</G> + <Pk>{hs[1] * w}</Pk> + <Tl>{hs[2] * w}</Tl> = <C>{tot}</C></> }
  );
  return { frames: sc.frames, at: { ask, cut, one, two, three, sum } };
}
