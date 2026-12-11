import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { BLUE, GREEN, GREEN_SOFT, ORANGE, PINK, PINK_SOFT, VIOLET } from "../../../shared/anim/placeColors";
import { palette } from "../../../shared/lib/palette";
import { Digits, onesW, pv, tensW } from "../../../shared/components/placeWords";
import { idStarts, type Frame, type PicPlan } from "../../../shared/anim/StepCheck";
import { PLACES, carryNote, digitsOf, isClose, placeW, work } from "../mbLogic";

/*
 * MG7 Multiplying Bigger Numbers: the step pictures (approved mockup
 * 2026-12-11). Ones orange, tens blue, hundreds green, thousands pink; a
 * carried number and the pieces that move are violet. Every picture follows
 * the written steps in the same order, ones first.
 *
 *   - blocksFrames: rows of tens sticks and ones cubes (Unit 1).
 *   - rectFrames: the same rows pushed into a rectangle, cut, then a box (Unit 1).
 *   - boxFrames: the box way (Units 1–3).
 *   - matFrames: a place mat that follows the written lines (Unit 2; help in Units 3–4).
 *   - stackFrames: the stack, the parts way or the short way (Unit 3).
 *   - headFrames: in your head, right to left, with the head cloud (Unit 4).
 *   - storyFrames / roundFrames: a story and "Is it about right?" (Unit 5).
 */

/** Place colors, ones first. */
export const PC = [ORANGE, BLUE, GREEN, PINK];
export const PSOFT = [palette.bSoft, palette.aSoft, GREEN_SOFT, PINK_SOFT];
const pc = (k: number) => PC[Math.min(k, 3)];
const Col = ({ k, children }: { k: number; children: ReactNode }) => <span style={{ color: pc(k) }}>{children}</span>;
const Vi = ({ children }: { children: ReactNode }) => <span style={{ color: VIOLET }}>{children}</span>;

/** "345 = 3 hundreds + 4 tens + 5 ones". */
export const breakText = (n: number) =>
  `${n} = ${digitsOf(n)
    .map((d, k) => placeW(k, d))
    .reverse()
    .join(" + ")}`;

// ============================================================================
// Unit 1: blocks (2-digit × 1-digit)
// ============================================================================

export interface BlocksAt {
  /** "35 + 35 + 35 + 35" (intro only). */
  adds?: number;
  /** "4 groups of 35 = 4 × 35" (intro only). */
  groups?: number;
  /** "Turn it around: 35 × 4" (intro only). */
  turn?: number;
  start: number;
  ba: number;
  /** Round 3, C3-02 (`askOnes`): the ones ringed, "6 ones × 4." with no product (a Yes/No replay ends here). */
  onesAsk?: number;
  ones: number;
  rewrite: number;
  tens: number;
  add: number;
  combine: number;
}

const ROW = 34;
const SX = 52;

/** n × m with m rows of n (2-digit n). `intro`: start from adding (35 + 35 + 35 + 35). */
export function blocksFrames(n: number, m: number, o: { intro?: boolean; askOnes?: boolean } = {}): { frames: Frame[]; at: BlocksAt } {
  const [on, tn] = digitsOf(n);
  const P0 = on * m;
  const c1 = Math.floor(P0 / 10);
  const w0 = P0 % 10;
  const P1 = tn * m;
  const T1 = P1 + c1;
  const ans = n * m;
  const cubeX = SX + tn * 10 + 10;
  const carryX = SX + 9 * 10 + 10 + 10 * 12 + 26;
  const sumY = 12 + m * ROW + 8;
  const sc = new Scene(440, sumY + 44);
  const cubes: string[] = [];
  const sticks: string[] = [];
  for (let r = 0; r < m; r++) {
    const y = 10 + r * ROW;
    sc.txt(`lb${r}`, 22, y + 6, <Digits n={n} />, { size: 17, hide: !!o.intro });
    for (let j = 0; j < tn; j++) {
      const id = `t${r}_${j}`;
      sc.put({ id, k: "stick", x: SX + j * 10, y, w: 6, h: 28, c: BLUE, hide: !!o.intro });
      sticks.push(id);
    }
    for (let j = 0; j < on; j++) {
      const id = `o${r}_${j}`;
      sc.put({ id, k: "cube", x: cubeX + j * 12 + (j >= 5 ? 4 : 0), y: y + 9, w: 10, h: 10, c: ORANGE, hide: !!o.intro });
      cubes.push(id);
    }
  }
  sc.txt("sum", 200, sumY, "", { size: 20, w: 380 });
  const at: Partial<BlocksAt> = {};
  if (o.intro) {
    for (let r = 0; r < m; r++) {
      sc.set(`lb${r}`, { hide: false, delay: r * 700 });
      for (let j = 0; j < tn; j++) sc.set(`t${r}_${j}`, { hide: false, delay: r * 700 });
      for (let j = 0; j < on; j++) sc.set(`o${r}_${j}`, { hide: false, delay: r * 700 });
    }
    const adds = Array.from({ length: m }, () => n).join(" + ");
    sc.set("sum", { node: adds });
    at.adds = sc.snap(`${adds}.`, { beats: 1 + m * 0.7, work: adds });
    for (let r = 0; r < m; r++) sc.set(`lb${r}`, { ring: true });
    sc.set("sum", { node: `${m} groups of ${n} = ${m} × ${n}` });
    at.groups = sc.snap(`${m} groups of ${n} = ${m} × ${n}.`, { work: `${m} groups of ${n} = ${m} × ${n}` });
    sc.set("sum", { node: `${n} × ${m}` });
    at.turn = sc.snap(`Turn it around: ${n} × ${m}. Same total.`, { work: `${m} × ${n} = ${n} × ${m}` });
  } else {
    sc.set("sum", { node: `${n} × ${m}` });
  }
  at.start = o.intro ? at.turn! : sc.snap(`${n} × ${m}. ${m} rows of ${n}.`, { work: `${n} × ${m}` });
  for (let j = 0; j < tn; j++) sc.set(`t0_${j}`, { ring: true });
  for (let j = 0; j < on; j++) sc.set(`o0_${j}`, { ring: true });
  at.ba = sc.snap(pv(`Break apart: ${n} = ${tensW(tn)} + ${onesW(on)}.`), { work: pv(`${n} = ${tensW(tn)} + ${onesW(on)}`) });
  cubes.forEach((id) => sc.set(id, { ring: true }));
  if (o.askOnes) at.onesAsk = sc.snap(pv(`Step 1. Multiply the ones. ${onesW(on)} × ${m}.`), { work: pv(`${onesW(on)} × ${m}`) });
  at.ones = sc.snap(pv(`Step 1. Multiply the ones. ${onesW(on)} × ${m} = ${onesW(P0)}.`), { beats: 2.4, work: pv(`${onesW(on)} × ${m} = ${onesW(P0)}`) });
  // Every 10 ones slide to the side and become 1 violet ten (the carry).
  const gone: string[] = [];
  for (let g = 0; g < c1; g++) {
    const ten = cubes.slice(g * 10, g * 10 + 10);
    ten.forEach((id, j) => sc.set(id, { x: carryX + g * 12 - 2, y: 10 + j * 2.4, delay: g * 900 }));
    sc.put({ id: `cv${g}`, k: "stick", x: carryX + g * 12, y: 10, w: 6, h: 28, c: VIOLET, delay: g * 900 + 800 });
    gone.push(...ten);
  }
  if (c1) sc.txt("cvl", carryX + 30, 46, <Vi>the carry</Vi>, { size: 14, delay: c1 * 900 + 600 });
  at.rewrite = sc.snap(
    c1 ? pv(`Step 2. Rewrite the ones. ${P0} ones = ${tensW(c1)} + ${onesW(w0)}. The ${tensW(c1)} ${c1 === 1 ? "is" : "are"} the carry.`, { tens: "c" }) : pv(`Step 2. Rewrite the ones. ${onesW(P0)} = 0 tens + ${onesW(w0)}. No carry.`),
    { beats: 2 + c1 * 0.9, work: pv(`${P0} ones = ${tensW(c1)} + ${onesW(w0)}`, { tens: "c" }) }
  );
  gone.forEach((id) => sc.drop(id));
  sticks.forEach((id) => sc.set(id, { ring: true }));
  at.tens = sc.snap(pv(`Step 3. Multiply the tens. ${tensW(tn)} × ${m} = ${tensW(P1)}.`), { beats: 2.2, work: pv(`${tensW(tn)} × ${m} = ${tensW(P1)}`) });
  for (let g = 0; g < c1; g++) sc.set(`cv${g}`, { ring: true });
  sc.set("sum", { node: pv(`${tensW(P1)} + ${tensW(c1)} = ${tensW(T1)}`) });
  at.add = sc.snap(pv(`Step 4. Add the carry. ${tensW(P1)} + ${tensW(c1)} = ${tensW(T1)}.`), { work: pv(`${tensW(P1)} + ${tensW(c1)} = ${tensW(T1)}`) });
  sc.set("sum", {
    node: (
      <>
        {n} × {m} = <Vi>{ans}</Vi>
      </>
    ),
  });
  at.combine = sc.snap(pv(`Step 5. Combine. ${tensW(T1)} + ${onesW(w0)} = ${T1 * 10} + ${w0} = ${ans}.`), { work: pv(`${tensW(T1)} + ${onesW(w0)} = ${T1 * 10} + ${w0} = ${ans}`) });
  return { frames: sc.frames, at: at as BlocksAt };
}

// ============================================================================
// Unit 1: the rows are a rectangle, then a box
// ============================================================================

export interface RectAt {
  start: number;
  push: number;
  cut: number;
  left: number;
  right: number;
  sum: number;
  box: number;
}

export function rectFrames(n: number, m: number): { frames: Frame[]; at: RectAt } {
  const [on, tn] = digitsOf(n);
  const S = 8;
  const P = 9;
  const X0 = 44;
  const Y0 = 40;
  const cutCol = tn * 10;
  const gridH = m * P;
  const sc = new Scene(Math.max(420, X0 + n * P + 30), Y0 + m * (S + 14) + 70);
  const left: string[] = [];
  const right: string[] = [];
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      const id = `g${r}_${c}`;
      sc.put({ id, k: "cube", x: X0 + c * P, y: Y0 + r * (S + 14), w: S, h: S, c: c < cutCol ? BLUE : ORANGE });
      (c < cutCol ? left : right).push(id);
    }
  const at: Partial<RectAt> = {};
  at.start = sc.snap(`${n} × ${m}: ${m} rows of ${n}.`, { work: `${n} × ${m}` });
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) sc.set(`g${r}_${c}`, { y: Y0 + r * P });
  sc.txt("side", X0 - 18, Y0 + gridH / 2 - 10, m, { size: 18 });
  at.push = sc.snap(`Push the rows together. A rectangle: ${m} rows, ${n} in each row.`);
  for (let r = 0; r < m; r++) for (let c = cutCol; c < n; c++) sc.set(`g${r}_${c}`, { x: X0 + c * P + 8 });
  sc.put({ id: "cutline", k: "cube", x: X0 + cutCol * P + 1, y: Y0 - 6, w: 3, h: gridH + 12, c: palette.ink });
  sc.txt("topL", X0 + (cutCol * P) / 2, Y0 - 28, <Col k={1}>{tn * 10}</Col>, { size: 18 });
  sc.txt("topR", X0 + cutCol * P + 8 + (on * P) / 2, Y0 - 28, <Col k={0}>{on}</Col>, { size: 18 });
  at.cut = sc.snap(`Cut after ${tn * 10}. ${n} = ${tn * 10} + ${on}.`, { work: `${n} = ${tn * 10} + ${on}` });
  left.forEach((id) => sc.set(id, { ring: true }));
  const lowY = Y0 + gridH + 12;
  sc.txt("lv", X0 + (cutCol * P) / 2, lowY, <Col k={1}>{tn * 10 * m}</Col>, { size: 18 });
  at.left = sc.snap(`${tn * 10} × ${m} = ${tn * 10 * m}.`, { work: `${tn * 10} × ${m} = ${tn * 10 * m}` });
  right.forEach((id) => sc.set(id, { ring: true }));
  sc.txt("rv", X0 + cutCol * P + 8 + (on * P) / 2, lowY, <Col k={0}>{on * m}</Col>, { size: 18 });
  at.right = sc.snap(`${on} × ${m} = ${on * m}.`, { work: `${on} × ${m} = ${on * m}` });
  sc.txt("sum", 200, lowY + 32, <>{tn * 10 * m} + {on * m} = <Vi>{n * m}</Vi></>, { size: 20, w: 300 });
  at.sum = sc.snap(`${tn * 10 * m} + ${on * m} = ${n * m}. So ${n} × ${m} = ${n * m}.`, { work: `${tn * 10 * m} + ${on * m} = ${n * m}` });
  [...left, ...right].forEach((id) => sc.drop(id));
  sc.put({ id: "bxL", k: "cube", x: X0, y: Y0, w: cutCol * P, h: gridH, c: PSOFT[1] });
  sc.put({ id: "bxR", k: "cube", x: X0 + cutCol * P + 8, y: Y0, w: on * P, h: gridH, c: PSOFT[0] });
  at.box = sc.snap(`Now just draw the box: ${tn * 10} and ${on} on top, ${m} on the side. No squares to count.`);
  return { frames: sc.frames, at: at as RectAt };
}

// ============================================================================
// The box way (Units 1–3)
// ============================================================================

export interface BoxAt {
  /** Round 2, C2-12 (`blankOnes`): the box with "?" for the ones part, before the start frame. */
  blank?: number;
  start: number;
  /** One per part, biggest place first (a 0 part keeps the frame before it). */
  parts: number[];
  sum: number;
}

/** The parts of n, biggest place first: [300, 40, 5]. */
export const partsOf = (n: number) =>
  digitsOf(n)
    .map((d, k) => ({ d, k, v: d * 10 ** k }))
    .reverse();

export function boxFrames(n: number, m: number, o: { blankOnes?: boolean } = {}): { frames: Frame[]; at: BoxAt } {
  const parts = partsOf(n);
  const widths = parts.length === 2 ? [190, 90] : parts.length === 3 ? [150, 110, 70] : [120, 100, 90, 60];
  const X0 = 44;
  const Y0 = 42;
  const H = 84;
  const sc = new Scene(Math.max(420, X0 + widths.reduce((a, b) => a + b, 0) + 20), Y0 + H + 70);
  let x = X0;
  const xs: number[] = [];
  parts.forEach((p, i) => {
    xs.push(x);
    const w = widths[i];
    if (p.d === 0) sc.put({ id: `bp${i}`, k: "slot", x, y: Y0, w, h: H, c: palette.muted });
    else sc.put({ id: `bp${i}`, k: "cube", x, y: Y0, w, h: H, c: PSOFT[p.k] });
    sc.txt(`bt${i}`, x + w / 2, Y0 - 28, <Col k={p.k}>{p.v}</Col>, { size: 18 });
    sc.txt(`bv${i}`, x + w / 2, Y0 + H / 2 - 12, <Col k={p.k}>{p.v * m}</Col>, { size: 20, hide: true });
    x += w;
  });
  sc.txt("bm", X0 - 20, Y0 + H / 2 - 12, m, { size: 20 });
  const nz = parts.filter((p) => p.d !== 0);
  const zeroNote = parts.some((p) => p.d === 0) ? ` The ${PLACES[parts.find((p) => p.d === 0)!.k][1]} are 0, so that part is empty.` : "";
  const at: Partial<BoxAt> = { parts: [] };
  if (o.blankOnes) {
    // The ones part's label is "?" until the start frame (the question asks it).
    const last = parts.length - 1;
    sc.set(`bt${last}`, { node: "?" });
    at.blank = sc.snap(`${n} × ${m} with the box. ${m} on the side. Break ${n} apart to fill in the top.`);
    sc.set(`bt${last}`, { node: <Col k={parts[last].k}>{parts[last].v}</Col> });
  }
  at.start = sc.snap(`${n} × ${m}. Break ${n} apart: ${nz.map((p) => p.v).join(" + ")}.${zeroNote}`, { work: `${n} = ${nz.map((p) => p.v).join(" + ")}` });
  parts.forEach((p, i) => {
    if (p.d === 0) {
      at.parts!.push(at.parts!.length ? at.parts![at.parts!.length - 1] : at.start!);
      return;
    }
    sc.set(`bp${i}`, { ring: true });
    sc.set(`bv${i}`, { hide: false });
    const big = p.k >= 1 ? ` ${placeW(p.k, p.d)} × ${m} = ${placeW(p.k, p.d * m)} = ${p.v * m}.` : "";
    at.parts!.push(sc.snap(pv(`${p.v} × ${m} = ${p.v * m}.${big}`), { work: `${p.v} × ${m} = ${p.v * m}` }));
  });
  const sumText = `${nz.map((p) => p.v * m).join(" + ")} = ${n * m}`;
  sc.txt("sum", X0 + (x - X0) / 2, Y0 + H + 22, <>{nz.map((p) => p.v * m).join(" + ")} = <Vi>{n * m}</Vi></>, { size: 20, w: 360 });
  at.sum = sc.snap(`Add the parts: ${sumText}. So ${n} × ${m} = ${n * m}.`, { work: sumText });
  return { frames: sc.frames, at: at as BoxAt };
}

// ============================================================================
// The place mat (Unit 2; help in Units 3–4): follows the written lines
// ============================================================================

export interface MatAt {
  start: number;
  ba: number;
  /** Multiply each place, ones first. */
  mult: number[];
  /** Add the carry, for each place after the ones (index = place). */
  add: number[];
  /** Rewrite each place but the last (index = place). */
  rewrite: number[];
  /** "10 hundreds make 1 thousand" (Watch only, when the last place reaches 10). */
  thousand?: number;
  combine: number;
}

/** The line names of the written steps, in order (they number the steps the same way). */
export function lineNames(L: number, joined = false): string[] {
  const out = ["Break apart."];
  let s = 1;
  for (let k = 0; k < L; k++) {
    const pl = PLACES[k][1];
    if (k === 0) out.push(`Step ${s++}. Multiply the ${pl}.`);
    else if (joined) out.push(`Step ${s++}. Multiply the ${pl}. Add the carry.`);
    else {
      out.push(`Step ${s++}. Multiply the ${pl}.`);
      out.push(`Step ${s++}. Add the carry.`);
    }
    if (k < L - 1) out.push(`Step ${s++}. Rewrite the ${pl}.`);
  }
  out.push(`Step ${s}. Combine.`);
  return out;
}

export function matFrames(n: number, m: number, o: { thousand?: boolean } = {}): { frames: Frame[]; at: MatAt } {
  const ws = work(n, m);
  const L = ws.length;
  const last = ws[L - 1];
  const over = o.thousand && last.total >= 10 && L < 4;
  const C = L + (over ? 1 : 0);
  const CW = 108;
  const X0 = 10;
  const colX = (k: number) => X0 + (C - 1 - k) * CW;
  const sc = new Scene(Math.max(420, X0 + C * CW + 10), 236);
  for (let k = 0; k < C; k++) {
    sc.put({ id: `col${k}`, k: "slot", x: colX(k), y: 28, w: CW - 8, h: 150, c: palette.line });
    sc.txt(`hd${k}`, colX(k) + (CW - 8) / 2, 6, <Col k={k}>{PLACES[k][1]}</Col>, { size: 15 });
  }
  ws.forEach((w) => {
    sc.txt(`md${w.k}`, colX(w.k) + (CW - 8) / 2, 40, <Col k={w.k}>{w.d}</Col>, { size: 28, hide: true });
    sc.txt(`mv${w.k}`, colX(w.k) + (CW - 8) / 2, 92, "", { size: 16, hide: true });
  });
  if (over) sc.txt(`mv${L}`, colX(L) + (CW - 8) / 2, 92, "", { size: 16, hide: true });
  sc.txt("sum", (X0 + C * CW) / 2, 196, `${n} × ${m}`, { size: 20, w: 400 });
  const at: Partial<MatAt> = { mult: [], add: [], rewrite: [] };
  at.start = sc.snap(`${n} × ${m}.`, { work: `${n} × ${m}` });
  ws.forEach((w) => sc.set(`md${w.k}`, { hide: false, delay: (L - 1 - w.k) * 500 }));
  at.ba = sc.snap(pv(`Break apart: ${breakText(n)}.`), { beats: 1.4 + L * 0.5, work: pv(breakText(n)) });
  let s = 1;
  const val = (k: number, v: number, tone?: string) => sc.set(`mv${k}`, { hide: false, node: <span style={{ color: tone ?? pc(k) }}>{placeW(k, v)}</span> });
  ws.forEach((w) => {
    const pl = PLACES[w.k][1];
    sc.set(`md${w.k}`, { ring: true });
    if (w.k > 0) sc.set(`ch${w.k}`, { x: colX(w.k) + (CW - 8) / 2 });
    val(w.k, w.prod);
    at.mult![w.k] = sc.snap(pv(`Step ${s++}. Multiply the ${pl}. ${placeW(w.k, w.d)} × ${m} = ${placeW(w.k, w.prod)}.`), { beats: 2, work: pv(`${placeW(w.k, w.d)} × ${m} = ${placeW(w.k, w.prod)}`) });
    if (w.k > 0) {
      sc.set(`ch${w.k}`, { ring: true });
      val(w.k, w.total);
      at.add![w.k] = sc.snap(pv(`Step ${s++}. Add the carry. ${placeW(w.k, w.prod)} + ${placeW(w.k, w.carryIn)} = ${placeW(w.k, w.total)}.`), {
        work: pv(`${placeW(w.k, w.prod)} + ${placeW(w.k, w.carryIn)} = ${placeW(w.k, w.total)}`),
      });
    }
    if (w.k < L - 1) {
      val(w.k, w.write);
      // The carry is a violet chip under this place; it rides over to the next place when that place starts.
      sc.txt(`ch${w.k + 1}`, colX(w.k) + (CW - 8) / 2, 130, <Vi>+{w.carryOut}</Vi>, { size: 20, delay: 600 });
      // Round 1, E1-01 / E1-21: the same note as the written line ("The ten is the carry." for 1).
      at.rewrite![w.k] = sc.snap(
        pv(`Step ${s++}. Rewrite the ${pl}. ${placeW(w.k, w.total)} = ${placeW(w.k + 1, w.carryOut)} + ${placeW(w.k, w.write)}. ${carryNote(w.k + 1, w.carryOut)}`),
        { beats: 2.2, work: pv(`${placeW(w.k, w.total)} = ${placeW(w.k + 1, w.carryOut)} + ${placeW(w.k, w.write)}`) }
      );
    }
  });
  if (over) {
    const th = Math.floor(last.total / 10);
    val(L - 1, last.total % 10);
    sc.set(`mv${L}`, { hide: false, node: <Col k={L}>{placeW(L, th)}</Col>, delay: 600 });
    at.thousand = sc.snap(pv(`10 ${PLACES[L - 1][1]} make 1 ${PLACES[L][0]}. ${placeW(L - 1, last.total)} = ${placeW(L, th)} + ${placeW(L - 1, last.total % 10)}.`), { beats: 2.4 });
  }
  const terms = ws
    .slice()
    .reverse()
    .map((w) => placeW(w.k, w.write));
  const vals = ws
    .slice()
    .reverse()
    .map((w) => w.write * 10 ** w.k);
  sc.set("sum", {
    node: (
      <>
        {n} × {m} = <Vi>{n * m}</Vi>
      </>
    ),
  });
  at.combine = sc.snap(pv(`Step ${s}. Combine. ${terms.join(" + ")} = ${vals.join(" + ")} = ${n * m}.`), { work: pv(`${terms.join(" + ")} = ${vals.join(" + ")} = ${n * m}`) });
  return { frames: sc.frames, at: at as MatAt };
}

// ============================================================================
// Unit 3: the stack
// ============================================================================

export interface StackAt {
  start: number;
  /** One per place, ones first (short way), or one per part (parts way). */
  place: number[];
  /** Parts way: the line and the sum. */
  sum?: number;
  /** Short way, `circle`: the small carried number is the tens from the ones' product. */
  circle?: number;
  end: number;
}

const DW = 26;
/** Digits of v placed right-aligned at the ones column, each in its place color (or one color). */
function putNum(sc: Scene, id: string, v: number, x0: number, y: number, o: { color?: string; size?: number; hide?: boolean; delay?: number } = {}) {
  String(v)
    .split("")
    .reverse()
    .forEach((ch, k) => sc.txt(`${id}_${k}`, x0 - k * DW, y, <span style={{ color: o.color ?? pc(k) }}>{ch}</span>, { size: o.size ?? 28, hide: o.hide, delay: o.delay }));
}

export function stackFrames(n: number, m: number, o: { parts?: boolean; circle?: boolean } = {}): { frames: Frame[]; at: StackAt } {
  const ws = work(n, m);
  const ans = n * m;
  const L = Math.max(String(ans).length, String(n).length);
  const X1 = 60 + L * DW;
  const parts = partsOf(n).reverse(); // ones first
  const rows = o.parts ? parts.filter((p) => p.d !== 0).length : 0;
  const lineY = 112;
  const H = o.parts ? lineY + 14 + rows * 36 + 52 : lineY + 60;
  const sc = new Scene(420, H);
  putNum(sc, "top", n, X1, 34);
  sc.txt("xm", X1 - String(n).length * DW - 4, 72, "×", { size: 26 });
  sc.txt("m", X1, 72, m, { size: 28 });
  sc.put({ id: "ln", k: "line", x: X1 - L * DW - 10, y: lineY, w: L * DW + 30 });
  sc.txt("side", 330, 40, "", { size: 18, w: 170 });
  const at: Partial<StackAt> = { place: [] };
  at.start = sc.snap(`${n} × ${m}. Stack it: ${n} on top. ${m} under the ones.`, { work: `${n} × ${m}` });
  if (o.parts) {
    let r = 0;
    parts.forEach((p) => {
      if (p.d === 0) return;
      const y = lineY + 10 + r * 36;
      putNum(sc, `pr${r}`, p.v * m, X1, y, { color: pc(p.k) });
      sc.set(`top_${p.k}`, { ring: true });
      sc.set("side", { node: <>{p.v} × {m} = {p.v * m}</> });
      at.place!.push(sc.snap(`${p.v} × ${m} = ${p.v * m}.`, { work: `${p.v} × ${m} = ${p.v * m}` }));
      r++;
    });
    const sy = lineY + 10 + r * 36;
    sc.put({ id: "ln2", k: "line", x: X1 - L * DW - 10, y: sy - 4, w: L * DW + 30 });
    sc.txt("plus", X1 - L * DW - 14, sy - 34, "+", { size: 24 });
    putNum(sc, "ans", ans, X1, sy + 2, { color: VIOLET });
    const vals = parts.filter((p) => p.d !== 0).map((p) => p.v * m);
    sc.set("side", { node: <>Add the parts</> });
    at.sum = sc.snap(`Add the parts: ${vals.join(" + ")} = ${ans}.`, { work: `${vals.join(" + ")} = ${ans}` });
    at.end = sc.snap(`${n} × ${m} = ${ans}.`);
    return { frames: sc.frames, at: at as StackAt };
  }
  ws.forEach((w) => {
    const lastP = w.k === ws.length - 1;
    sc.set(`top_${w.k}`, { ring: true });
    sc.set("m", { ring: true });
    if (w.carryIn) sc.set(`cr${w.k}`, { ring: true });
    sc.set("side", { node: w.carryIn ? <>{w.d} × {m} = {w.prod}, + <Vi>{w.carryIn}</Vi> = {w.total}</> : <>{w.d} × {m} = {w.prod}</> });
    if (lastP) putNum(sc, `an${w.k}`, w.total, X1 - w.k * DW, lineY + 10, { color: VIOLET, delay: 600 });
    else sc.txt(`an${w.k}_0`, X1 - w.k * DW, lineY + 10, <span style={{ color: pc(w.k) }}>{w.write}</span>, { size: 28, delay: 600 });
    if (!lastP && w.carryOut) sc.txt(`cr${w.k + 1}`, X1 - (w.k + 1) * DW + 4, 6, <Vi>{w.carryOut}</Vi>, { size: 17, delay: 1100 });
    const said = `${w.d} × ${m} = ${w.prod}.${w.carryIn ? ` Add the ${w.carryIn} we carried: ${w.total}.` : ""}${lastP ? ` Write ${w.total}.` : w.carryOut ? ` Write the ${w.write}. Carry the ${w.carryOut}.` : ` Write the ${w.write}.`}`;
    at.place!.push(sc.snap(said, { beats: 2.6, work: said }));
  });
  if (o.circle && ws[0].carryOut) {
    sc.set("cr1", { ring: true });
    sc.set("side", { node: <Vi>{tensW(ws[0].carryOut)} from {ws[0].prod}</Vi> });
    at.circle = sc.snap(pv(`The small ${ws[0].carryOut} is the ${tensW(ws[0].carryOut)} from ${ws[0].prod}. They are the same ${tensW(ws[0].carryOut)} we carried with the blocks.`, { tens: "c" }));
  }
  sc.set("side", { node: <>{n} × {m} = <Vi>{ans}</Vi></> });
  at.end = sc.snap(`${n} × ${m} = ${ans}.`, { work: `${n} × ${m} = ${ans}` });
  return { frames: sc.frames, at: at as StackAt };
}

// ============================================================================
// Unit 4: in your head
// ============================================================================

export interface HeadAt {
  start: number;
  /** Round 3, C3-02 / C3-03 (`split`): the ones ringed, the cloud "3 × 4 = ?" (a Yes/No replay ends here). */
  onesAsk?: number;
  /** Round 3, C3-03 (`split`): the cloud "3 × 4 = 12", nothing written or kept yet (the ones-fact Show me ends here). */
  onesFact?: number;
  /** One per place, ones first. */
  place: number[];
  end: number;
}

export function headFrames(n: number, m: number, o: { split?: boolean } = {}): { frames: Frame[]; at: HeadAt } {
  const ws = work(n, m);
  const ans = n * m;
  const nd = String(n).length;
  // Round 2, C2-08: one more answer slot than n's digits, so the slots never show the answer's size.
  const A = nd + 1;
  const sc = new Scene(440, 170);
  // "345 × 6 =" with each digit its own piece (so a place can be ringed).
  const x0 = 30;
  String(n)
    .split("")
    .forEach((ch, j) => sc.txt(`hd${nd - 1 - j}`, x0 + j * 22, 26, <span style={{ color: pc(nd - 1 - j) }}>{ch}</span>, { size: 30 }));
  sc.txt("hx", x0 + nd * 22 + 30, 26, <>× {m} =</>, { size: 30 });
  const bx0 = x0 + nd * 22 + 90;
  const slotX = (k: number) => bx0 + (A - 1 - k) * 34;
  for (let k = 0; k < A; k++) sc.put({ id: `hs${k}`, k: "slot", x: slotX(k), y: 20, w: 30, h: 42, c: palette.line });
  sc.txt("cl", 330, 84, <span style={{ color: VIOLET }}>In my head</span>, { size: 14 });
  sc.put({ id: "cloud", k: "slot", x: 230, y: 104, w: 200, h: 50, c: VIOLET });
  sc.txt("ct", 330, 118, "", { size: 18, w: 190 });
  const at: Partial<HeadAt> = { place: [] };
  at.start = sc.snap(`${n} × ${m}. Start at the ones. This cloud is your head. Keep the carry here.`, { work: `${n} × ${m}` });
  ws.forEach((w) => {
    const lastP = w.k === ws.length - 1;
    sc.set(`hd${w.k}`, { ring: true });
    // Round 1: digit × multiplier, as in Units 1–3 ("5 × 6").
    const fact = `${w.d} × ${m} = ${w.prod}${w.carryIn ? `, + ${w.carryIn} = ${w.total}` : ""}`;
    if (o.split && w.k === 0) {
      sc.set("ct", { node: <span style={{ color: VIOLET }}>{w.d} × {m} = ?</span> });
      at.onesAsk = sc.snap(`Start at the ones: ${w.d} × ${m}.`, { work: `${w.d} × ${m}` });
      sc.set("ct", { node: <span style={{ color: VIOLET }}>{w.d} × {m} = {w.prod}</span> });
      at.onesFact = sc.snap(`${w.d} × ${m} = ${w.prod}.`, { work: `${w.d} × ${m} = ${w.prod}` });
    }
    if (lastP) {
      String(w.total)
        .split("")
        .reverse()
        .forEach((ch, j) => sc.txt(`hw${w.k + j}`, slotX(w.k + j) + 15, 26, <span style={{ color: pc(w.k + j) }}>{ch}</span>, { size: 28, delay: 700 }));
      sc.set("ct", { node: <span style={{ color: VIOLET }}>{fact}</span> });
    } else {
      sc.txt(`hw${w.k}`, slotX(w.k) + 15, 26, <span style={{ color: pc(w.k) }}>{w.write}</span>, { size: 28, delay: 700 });
      sc.set("ct", { node: <span style={{ color: VIOLET }}>{fact}. Keep {w.carryOut}.</span> });
    }
    const said = `${fact}. ${lastP ? `Write ${w.total}.` : w.carryOut ? `Write ${w.write}. Keep ${w.carryOut} in your head.` : `Write ${w.write}. Keep 0.`}`;
    at.place!.push(sc.snap(said, { beats: 2.6, work: said }));
  });
  sc.set("ct", { node: "" });
  at.end = sc.snap(`${n} × ${m} = ${ans}.`, { work: `${n} × ${m} = ${ans}` });
  return { frames: sc.frames, at: at as HeadAt };
}

// ============================================================================
// Unit 5: a story, and "Is it about right?"
// ============================================================================

export interface StoryAt {
  start: number;
  groups: number;
  turn: number;
  end: number;
}

export function storyFrames(g: number, each: number, things: string, holder: string): { frames: Frame[]; at: StoryAt } {
  // Round 1, E1-13: a rows story says rows, not groups.
  const isRows = holder === "rows";
  const grp = isRows ? "rows" : "groups";
  const per = 5;
  const rows = Math.ceil(g / per);
  const sc = new Scene(440, 20 + rows * 70 + 50);
  for (let i = 0; i < g; i++) {
    const x = 14 + (i % per) * 84;
    const y = 12 + Math.floor(i / per) * 70;
    sc.put({ id: `sb${i}`, k: "slot", x, y, w: 74, h: 58, c: BLUE, hide: true, delay: i * 350 });
    sc.txt(`sl${i}`, x + 37, y + 18, each, { size: 20, hide: true, delay: i * 350 });
  }
  sc.txt("sum", 220, 20 + rows * 70 + 6, "", { size: 20, w: 400 });
  const at: Partial<StoryAt> = {};
  for (let i = 0; i < g; i++) {
    sc.set(`sb${i}`, { hide: false });
    sc.set(`sl${i}`, { hide: false });
  }
  at.start = sc.snap(`${g} ${holder}. ${each} ${things} in each.`, { beats: 1.4 + g * 0.35 });
  for (let i = 0; i < g; i++) sc.set(`sb${i}`, { ring: true });
  sc.set("sum", { node: `${g} ${grp} of ${each} = ${g} × ${each}` });
  at.groups = sc.snap(isRows ? `${g} rows of ${each}. ${g} × ${each}.` : `${g} equal groups of ${each}. ${g} × ${each}.`, { work: `${g} ${grp} of ${each} = ${g} × ${each}` });
  sc.set("sum", { node: `${each} × ${g}` });
  at.turn = sc.snap(`Turn it around: ${each} × ${g}. Same total.`, { work: `${g} × ${each} = ${each} × ${g}` });
  sc.set("sum", { node: <>{each} × {g} = <Vi>{each * g}</Vi></> });
  at.end = sc.snap(`${each} × ${g} = ${each * g}. ${each * g} ${things} in all.`, { work: `${each} × ${g} = ${each * g}` });
  return { frames: sc.frames, at: at as StoryAt };
}

export interface RoundAt {
  start: number;
  between: number;
  closer: number;
  est: number;
  verdict: number;
  /** Round 1, C1-07 (Watch only): a second claim that is far off, and its verdict. */
  far?: number;
  farVerdict?: number;
}

export function roundFrames(n: number, m: number, claim: number, o: { far?: { who: string; claim: number } } = {}): { frames: Frame[]; at: RoundAt } {
  const unit = n < 100 ? 10 : 100;
  const lo = Math.floor(n / unit) * unit;
  const hi = lo + unit;
  const R = n - lo < hi - n ? lo : hi;
  const est = R * m;
  const X0 = 40;
  const W = 340;
  const xOf = (v: number) => X0 + ((v - lo) / unit) * W;
  const sc = new Scene(440, 160);
  sc.put({ id: "nl", k: "line", x: X0, y: 60, w: W });
  sc.put({ id: "tlo", k: "tick", x: xOf(lo) - 1, y: 53, h: 16 });
  sc.put({ id: "thi", k: "tick", x: xOf(hi) - 1, y: 53, h: 16 });
  sc.txt("llo", xOf(lo), 74, lo, { size: 18 });
  sc.txt("lhi", xOf(hi), 74, hi, { size: 18 });
  sc.put({ id: "dot", k: "dot", x: xOf(n) - 9, y: 52, w: 18 });
  sc.txt("ln", xOf(n), 24, <Vi>{n}</Vi>, { size: 18 });
  sc.txt("sum", 220, 110, "", { size: 18, w: 420 });
  const at: Partial<RoundAt> = {};
  at.start = sc.snap(`Is ${claim} about right for ${n} × ${m}? Round ${n} to check.`);
  sc.set("tlo", { ring: true });
  sc.set("thi", { ring: true });
  at.between = sc.snap(`${n} is between ${lo} and ${hi}.`);
  sc.set(R === lo ? "llo" : "lhi", { ring: true, node: <Vi>{R}</Vi> });
  at.closer = sc.snap(`${n} is closer to ${R}.`, { work: `${n} is about ${R}` });
  sc.set("sum", { node: <>{R} × {m} = <Vi>{est}</Vi></> });
  at.est = sc.snap(`${R} × ${m} = ${est}. The answer is about ${est}.`, { work: `${R} × ${m} = ${est}` });
  // One rule for both answers (round 1, C1-08): close means within a quarter of the estimate.
  const near = isClose(claim, est);
  sc.set("sum", { node: <>{claim} is {near ? "close to" : "far from"} {est}</> });
  at.verdict = sc.snap(near ? `${claim} is close to ${est}. It is about right.` : `${claim} is far from ${est}. It is not about right.`);
  if (o.far) {
    const f = o.far;
    sc.set("sum", { node: <>{f.who} says {n} × {m} = {f.claim}</> });
    at.far = sc.snap(`${f.who} says ${n} × ${m} = ${f.claim}. Is it about right?`, { work: `${n} × ${m} = ${f.claim}?` });
    sc.set("sum", { node: <>{f.claim} is far from {est}</> });
    at.farVerdict = sc.snap(`${f.claim} is far from ${est}. It is not about right. Check the work again.`);
  }
  return { frames: sc.frames, at: at as RoundAt };
}

/** The place-mat frames for each written line (Practice and Check pictures), and what a miss rings. */
export function matPlans(at: MatAt, meta: { kind: string; k: number }[]): PicPlan[] {
  const out: PicPlan[] = [];
  let prev = at.start;
  meta.forEach((x) => {
    let from = at.combine;
    let to = at.combine;
    let ring = idStarts("mv");
    if (x.kind === "ba") [from, to, ring] = [at.ba, at.ba, idStarts("md")];
    else if (x.kind === "mult") [from, to, ring] = [at.mult[x.k], at.mult[x.k], idStarts(`md${x.k}`)];
    else if (x.kind === "add") [from, to, ring] = [at.add[x.k], at.add[x.k], idStarts(`ch${x.k}`, `mv${x.k}`)];
    else if (x.kind === "joined") [from, to, ring] = [at.mult[x.k], at.add[x.k], idStarts(`md${x.k}`, `ch${x.k}`)];
    else if (x.kind === "rewrite") [from, to, ring] = [at.rewrite[x.k], at.rewrite[x.k], idStarts(`mv${x.k}`)];
    out.push({ ask: prev, from, to, ring });
    prev = to;
  });
  return out;
}
