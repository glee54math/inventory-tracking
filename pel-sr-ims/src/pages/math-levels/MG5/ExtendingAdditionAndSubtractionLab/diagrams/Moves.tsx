import type { CSSProperties, ReactNode } from "react";
import { FramePlayer, SLASH_STYLE, type Frame, type Piece } from "../../../shared/anim/BlockFramePlayer";
import { StepPlay, stepsMs } from "../../../shared/anim/StepFramePlayer";
import { FitWidth } from "../../../shared/anim/FitWidth";
import type { ExplorePlay, Run } from "../../../shared/anim/timing";
import type { CheckMode } from "../../../shared/components/KCheck";
import { pointing, type VisualHelp } from "../../../shared/engine/types";
import { palette } from "../../../shared/lib/palette";
import { BLUE, Digits, GREEN, ORANGE, T3, VIOLET, pv, type PvTone } from "./easColors";
import { closeTo, digitsOf, hundredsW, onesW, placeSums, tensW } from "../logic";

/*
 * MG5 Extending Addition & Subtraction: every moving picture, as frame lists
 * for the shared BlockFramePlayer (Mr. Lee approved the mockup 2026-12-03,
 * _planning/reviews/MG5_ExtendingAdditionAndSubtractionLab/mockup/index.html;
 * frames and captions follow it). Redesigned 2026-12-04 (Mr. Lee: steps were
 * too fast and replaced each other; redesign mockup and answers in
 * _planning/reviews/MG5_ExtendingAdditionAndSubtractionLab/redesign-2026-12-04/):
 * the pictures play step by step in the shared StepFramePlayer (every step
 * stays listed with the work line it adds; Back / Next / Pause). The same
 * frames drive:
 *   - Explore (StepCarousel; a Check "Look here" jumps to the step it names),
 *   - the Check pictures (`StillFrame` at the frame a step starts from, with a
 *     ring after a miss; `ShowPlay` plays the step's frames for "show it"),
 *   - Practice (the same, by step; Show me plays the step's frames),
 *   - Tests (`StillFrame plain` of the first frame: grey, no labels colored).
 * So the picture a student is pointed to and the one they work on are the same.
 *
 * Colors: hundreds green, tens blue, ones orange; violet for pieces that move,
 * are new or are broken apart. Written work grows under the picture, one place
 * per line: "Tens: 30 + 20 = 50" (blue), "Ones: 8 + 5 = 13" (orange),
 * "50 + 13 = 63". No carry / borrow / regroup / column (decision 3).
 *
 * Builders: addFrames (2–4 numbers; find a ten first; Mia's 714), takeFrames
 * (both numbers drawn; taken pieces get a red slash in both rows; break a ten /
 * a hundred), shiftFrames (±10, ±100; take-away slashes as takeFrames),
 * aboutFrames ("close to" a hundred on number lines), tradeFrames (13 ones =
 * 1 ten 3 ones; 10 tens = a hundred; break a ten), swapFrames (26 + 48 = 48 + 26).
 */

export type { Frame, Piece };

const GREY = "#8792a6";

// ---------------------------------------------------------------------------
// Layout: big squares (rows of 5), sticks (gap after 5), cubes (columns of 5)
// ---------------------------------------------------------------------------

const stickW = (F: number) => Math.max(6, Math.round(F * 0.24));
const cubeS = (F: number) => F / 5;

interface RowPos {
  f: { x: number; y: number }[];
  t: { x: number; y: number }[];
  o: { x: number; y: number }[];
  /** Where the sticks start; where the cubes start. */
  sx: number;
  cx: number;
  height: number;
}

function posRow(h: number, t: number, o: number, x: number, y: number, F: number): RowPos {
  const SW = stickW(F);
  const SP = SW + 3;
  const cs = cubeS(F);
  const f = Array.from({ length: h }, (_, i) => ({ x: x + (i % 5) * (F + 4), y: y + Math.floor(i / 5) * (F + 4) }));
  const hc = Math.min(h, 5);
  const sx = x + hc * (F + 4) + (h ? 4 : 0);
  const tt = Array.from({ length: t }, (_, j) => ({ x: sx + j * SP + Math.floor(j / 5) * 5, y }));
  const cx = t ? sx + t * SP + Math.floor((t - 1) / 5) * 5 + 8 : sx + SW + 18;
  const oo = Array.from({ length: o }, (_, k) => ({ x: cx + Math.floor(k / 5) * (cs + 2), y: y + (k % 5) * cs }));
  return { f, t: tt, o: oo, sx, cx, height: h > 5 ? 2 * F + 4 : F };
}

const txt = (id: string, x: number, y: number, node: ReactNode, size = 18, w?: number): Piece => ({ id, k: "txt", x, y, node, size, w });

/** Stage size: just past the right-most and lowest shown piece of any frame. */
export function stageOf(frames: Frame[]): { width: number; height: number } {
  let w = 140;
  let h = 50;
  for (const f of frames)
    for (const p of f.pieces) {
      if (p.y < 0 || p.hide) continue;
      const pw = p.k === "txt" ? (p.w ?? (p.size ?? 18) * 2.2) / 2 : p.k === "dot" ? (p.w ?? 18) : (p.w ?? 2);
      const ph = p.k === "txt" ? (p.size ?? 18) + 8 : p.k === "line" ? 3 : p.k === "dot" ? (p.w ?? 18) : (p.h ?? 14);
      w = Math.max(w, p.x + pw + 10);
      h = Math.max(h, p.y + ph + 8);
    }
  return { width: Math.ceil(w), height: Math.ceil(h) };
}

/** The written work under a picture: one line per place. `rows` keeps its height steady while it grows. */
export function Work({ lines, rows = 0 }: { lines: ReactNode[]; rows?: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 19, fontWeight: 800, lineHeight: 1.3, minHeight: rows * 25 }}>
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
}

/** Work lines for one step (or nothing). */
const workOf = (lines: ReactNode[]): ReactNode =>
  lines.length ? (
    <>
      {lines.map((l, i) => (
        <span key={i} style={{ display: "block" }}>
          {l}
        </span>
      ))}
    </>
  ) : undefined;

/** A line of written work in a place's tone (plain in Tests). */
const wl = (tone: PvTone | null, text: string): ReactNode => (tone ? <T3 tone={tone}>{text}</T3> : text);

/** Builds a frame list: pieces are kept by id so they slide between frames; written work grows. */
class Builder {
  P: Record<string, Piece> = {};
  lines: ReactNode[] = [];
  frames: (Omit<Frame, "line"> & { lines: ReactNode[] })[] = [];
  extra: () => Piece[] = () => [];
  push(cap: ReactNode, o: { speak?: string; beats?: number; pieces?: Piece[] } = {}): number {
    this.frames.push({ pieces: [...Object.values(this.P).map((p) => ({ ...p })), ...this.extra(), ...(o.pieces ?? [])], cap, speak: o.speak, beats: o.beats, lines: [...this.lines] });
    return this.frames.length - 1;
  }
  /** Each frame's `work` is the written-work line it adds (the step list shows it under the caption). */
  done(): Frame[] {
    const rows = Math.max(0, ...this.frames.map((f) => f.lines.length));
    let prev: ReactNode[] = [];
    return this.frames.map(({ lines, ...f }) => {
      const fresh = lines.length > prev.length ? lines.slice(prev.length) : lines.length && lines.length === prev.length && lines[lines.length - 1] !== prev[prev.length - 1] ? [lines[lines.length - 1]] : [];
      prev = lines;
      return { ...f, line: rows ? <Work lines={lines} rows={rows} /> : undefined, work: workOf(fresh) };
    });
  }
}

function colors(plain?: boolean) {
  return { h: plain ? GREY : GREEN, t: plain ? GREY : BLUE, o: plain ? GREY : ORANGE };
}

/** Hundreds / tens / ones pieces for one number (ids `${p}h0`, `${p}t0`, `${p}o0`). */
function numberPieces(B: Builder, p: string, n: number, x: number, y: number, F: number, plain?: boolean) {
  const { h, t, o } = digitsOf(n);
  const q = posRow(h, t, o, x, y, F);
  const c = colors(plain);
  const SW = stickW(F);
  const cs = cubeS(F);
  const ids = { h: [] as string[], t: [] as string[], o: [] as string[] };
  q.f.forEach((pt, i) => {
    const id = `${p}h${i}`;
    B.P[id] = { id, k: "flat", x: pt.x, y: pt.y, w: F, h: F, c: c.h };
    ids.h.push(id);
  });
  q.t.forEach((pt, j) => {
    const id = `${p}t${j}`;
    B.P[id] = { id, k: "stick", x: pt.x, y: pt.y, w: SW, h: F, c: c.t };
    ids.t.push(id);
  });
  q.o.forEach((pt, k) => {
    const id = `${p}o${k}`;
    B.P[id] = { id, k: "cube", x: pt.x, y: pt.y, w: cs - 1, h: cs - 1, c: c.o };
    ids.o.push(id);
  });
  return { ids, height: q.height };
}

/** "3 hundreds, 8 tens, 3 ones. 383." (or "8 tens, 4 ones. 84."). */
function endWords(n: number): string {
  const { h, t, o } = digitsOf(n);
  const parts = [...(n >= 100 ? [hundredsW(h)] : []), tensW(t), onesW(o)];
  return `${parts.join(", ")}. ${n}.`;
}

/** A number's digits in place colors (plain in Tests). */
const num = (n: number, plain?: boolean): ReactNode => (plain ? n : <Digits n={n} />);

// ---------------------------------------------------------------------------
// Adding 2–4 numbers: numbers in rows, then each place slides together
// ---------------------------------------------------------------------------

export interface AddAt {
  start: number;
  hundreds?: number;
  tens: number;
  /** All the ones together (or, with `pairs`, the last ones moved in). */
  ones: number;
  /** Mia's frame ("Mia writes 714"), with `mia`. */
  mia?: number;
  /** After every new ten is made (= ones when there are fewer than 10 ones). */
  newTens: number;
  /** After every new hundred is made (= newTens when there is none). */
  newHundreds: number;
  end: number;
}

export interface AddOpts {
  F?: number;
  start?: ReactNode;
  startSpeak?: string;
  end?: ReactNode;
  plain?: boolean;
  /** "Find a ten first": the index pairs whose ones make 10, bundled before the rest. */
  pairs?: [number, number][];
  /** Mia's wrong answer (714): a frame shows it before the ones are made into a ten. */
  mia?: number;
}

export function addFrames(nums: number[], o: AddOpts = {}): { frames: Frame[]; at: AddAt } {
  const F = o.F ?? 30;
  const SW = stickW(F);
  const x0 = 74;
  const B = new Builder();
  const s = placeSums(nums);
  const c = colors(o.plain);
  const rowTop: number[] = [];
  const rows = nums.map((n, r) => {
    const top = rowTop.length ? rowTop[r - 1] + (digitsOf(nums[r - 1]).h > 5 ? 2 * F + 4 : F) + 12 : 6;
    rowTop.push(top);
    return numberPieces(B, `r${r}`, n, x0, top, F, o.plain);
  });
  const ybot = rowTop[rowTop.length - 1] + rows[rows.length - 1].height + 22;
  const labels = nums.map((n, r) => txt(`L${r}`, 34, rowTop[r] + F / 2 - 12, num(n, o.plain), 20, 44));
  B.extra = () => labels;
  // The new pile, at the bottom.
  const H: string[] = [];
  const T: string[] = [];
  const O: string[] = [];
  const place = () => {
    const q = posRow(H.length, T.length, O.length, 20, ybot, F);
    H.forEach((id, i) => Object.assign(B.P[id], q.f[i]));
    T.forEach((id, j) => Object.assign(B.P[id], q.t[j]));
    O.forEach((id, k) => Object.assign(B.P[id], q.o[k]));
  };
  const tone = (t: PvTone) => (o.plain ? null : t);
  const at: Partial<AddAt> = {};
  at.start = B.push(o.start ?? `${nums.join(" + ")}.`, { speak: o.startSpeak, beats: 1.6 });

  if (s.hSum) {
    rows.forEach((r) => H.push(...r.ids.h));
    place();
    B.lines.push(wl(tone("h"), `Hundreds: ${s.hv.filter((v) => v > 0).join(" + ")} = ${s.hSum}`));
    at.hundreds = B.push(pv(`Put the hundreds together. ${hundredsW(s.hSum / 100)}.`), { beats: 2 });
  }
  rows.forEach((r) => T.push(...r.ids.t));
  place();
  B.lines.push(wl(tone("a"), `Tens: ${s.tv.join(" + ")} = ${s.tSum}`));
  at.tens = B.push(pv(`Put the tens together. ${tensW(s.tSum / 10)}.`), { beats: 2 });

  let newT = 0;
  const bundle = (ids: string[], cap1: ReactNode, cap2: ReactNode) => {
    const slot = posRow(H.length, T.length + 1, 0, 20, ybot, F).t[T.length];
    ids.forEach((id, k) => Object.assign(B.P[id], { x: slot.x, y: ybot + k * (F / 10), w: SW, h: F / 10, c: VIOLET }));
    B.push(cap1, { beats: 2 });
    ids.forEach((id) => (B.P[id].hide = true));
    const nid = `nt${newT++}`;
    B.P[nid] = { id: nid, k: "stick", x: slot.x, y: slot.y, w: SW, h: F, c: VIOLET };
    T.push(nid);
    place();
    return B.push(cap2, { beats: 1.6 });
  };

  if (o.pairs) {
    // Find a ten first: each pair's ones go straight into a new ten.
    const used = new Set<number>();
    const parts: string[] = [];
    o.pairs.forEach(([i, j], n) => {
      used.add(i);
      used.add(j);
      const a = s.ov[i];
      const b = s.ov[j];
      parts.push(`${a} + ${b} = 10`);
      bundle([...rows[i].ids.o, ...rows[j].ids.o], pv(`${a} and ${b} make 10.`), n ? "Another new ten." : "A new ten.");
    });
    const rest = rows.flatMap((r, k) => (used.has(k) ? [] : r.ids.o));
    const restVals = s.ov.filter((_, k) => !used.has(k));
    const restSum = restVals.reduce((a, b) => a + b, 0);
    if (rest.length) {
      O.push(...rest);
      place();
    }
    const tensMade = o.pairs.length * 10;
    B.lines.push(wl(tone("b"), `Ones: ${parts.join(". ")}.${restVals.length ? ` ${[tensMade, ...restVals].join(" + ")} = ${s.oSum}` : ""}`));
    at.ones = B.push(rest.length ? pv(`${onesW(restSum)} left.`) : pv(`${onesW(s.oSum)}. All in new tens.`), { beats: 2 });
    at.newTens = at.ones;
  } else {
    rows.forEach((r) => O.push(...r.ids.o));
    place();
    B.lines.push(wl(tone("b"), `Ones: ${s.ov.join(" + ")} = ${s.oSum}`));
    at.ones = B.push(pv(`Put the ones together. ${onesW(s.oSum)}.`), { beats: 2 });
    if (o.mia !== undefined) {
      const t = s.tSum / 10;
      B.lines.push(
        <span key="mia">
          Mia writes {tensW(t)} and {onesW(s.oSum)}: <span style={{ color: palette.bad }}>{o.mia}</span>
        </span>
      );
      // Round 1 (E1-27): say what Mia wrote.
      at.mia = B.push(`Mia writes ${nums.join(" + ")} = ${o.mia}. Is she right?`, { beats: 2.6 });
      B.lines.pop();
      B.push(pv(`${onesW(s.oSum)} is 1 ten and ${onesW(s.oSum - 10)}.`), { beats: 2.4 });
    }
    let n = 0;
    while (O.length >= 10) {
      bundle(O.splice(0, 10), pv(n ? "10 more ones make another new ten." : "10 ones make a new ten."), n ? "Another new ten." : "A new ten.");
      n++;
    }
    at.newTens = B.frames.length - 1;
  }

  // 10 tens make a new hundred.
  let newH = 0;
  while (T.length >= 10) {
    const ids = T.splice(0, 10);
    const slot = posRow(H.length + 1, 0, 0, 20, ybot, F).f[H.length];
    ids.forEach((id, j) => Object.assign(B.P[id], { x: slot.x + (j * F) / 10, y: slot.y, w: F / 10, h: F, c: VIOLET }));
    B.push(pv("10 tens make a new hundred."), { beats: 2.2 });
    ids.forEach((id) => (B.P[id].hide = true));
    const nid = `nh${newH++}`;
    B.P[nid] = { id: nid, k: "flat", x: slot.x, y: slot.y, w: F, h: F, c: VIOLET };
    H.push(nid);
    place();
    B.push("A new hundred.", { beats: 1.6 });
  }
  at.newHundreds = B.frames.length - 1;

  // Back to place colors.
  for (const p of Object.values(B.P)) {
    if (p.hide) continue;
    if (p.k === "flat") p.c = c.h;
    if (p.k === "stick") p.c = c.t;
    if (p.k === "cube") p.c = c.o;
  }
  const last = [s.hSum, s.tSum, s.oSum].filter((v) => v > 0);
  B.lines.push(`${last.join(" + ")} = ${s.total}`);
  at.end = B.push(o.end ?? pv(endWords(s.total)), { beats: 2.8 });
  return { frames: B.done(), at: at as AddAt };
}

// ---------------------------------------------------------------------------
// Taking away: both numbers drawn (Mr. Lee 2026-12-04, redesign answers 1B + 4A)
// ---------------------------------------------------------------------------

/*
 * The first number on top, the number taken away under it ("− 127"), in the
 * same columns. Each place in turn: the pieces taken get a red slash in BOTH
 * rows (nothing slides away, nothing is dashed). Not enough? Break a ten (or a
 * hundred) in three steps: ring it, it splits, the pieces move to their place.
 * The columns are fixed for the whole picture, so nothing jumps sideways.
 */

export interface TakeAt {
  start: number;
  /** "Start with the ones. Take away 7 ones. There are only 2 ones. Not enough." */
  onesShort?: number;
  /** "Now there are 10 tens." (no tens: a hundred was broken first). The next frame rings a ten. */
  zeroTensBroken?: number;
  /** "Move them to the ones. Now there are 12 ones." */
  tenBroken?: number;
  /** Ones slashed. */
  ones: number;
  /** "Take away 3 tens. There is only 1 ten. Not enough. Break a hundred." (a hundred ringed) */
  tensShort?: number;
  /** "Now there are 12 tens." */
  hundredBroken?: number;
  tens: number;
  hundreds: number;
  end: number;
}

const thereOnly = (n: number, one: string, many: string) => (n === 0 ? `There are no ${many}.` : n === 1 ? `There is only 1 ${one}.` : `There are only ${n} ${many}.`);

export function takeFrames(a: number, b: number, o: { plain?: boolean; F?: number } = {}): { frames: Frame[]; at: TakeAt } {
  const F = o.F ?? 40;
  const SW = stickW(F);
  const SP = SW + 3;
  const cs = cubeS(F);
  const B = new Builder();
  const c = colors(o.plain);
  const A = digitsOf(a);
  const Bd = digitsOf(b);
  const tone = (t: PvTone) => (o.plain ? null : t);
  // What will happen, so the columns can be fixed from the start.
  const onesShortNow = A.o < Bd.o;
  const zeroTens = onesShortNow && A.t === 0;
  const tensAfterOnes = A.t + (zeroTens ? 10 : 0) - (onesShortNow ? 1 : 0);
  const tensShortNow = tensAfterOnes < Bd.t;
  const hMax = Math.max(A.h, Bd.h);
  const tMax = Math.max(A.t + (zeroTens || tensShortNow ? 10 : 0), Bd.t, 1);
  const oMax = Math.max(A.o + (onesShortNow ? 10 : 0), Bd.o, 1);
  const rowH = hMax > 5 ? 2 * F + 4 : F;
  const x0 = 86;
  const yA = 8;
  const yB = yA + rowH + 30;
  const sx = x0 + Math.min(hMax, 5) * (F + 4) + (hMax ? 6 : 0);
  const cx = sx + tMax * SP + Math.floor((tMax - 1) / 5) * 5 + 10;
  const endX = cx + Math.ceil(oMax / 5) * (cs + 2) + 14;
  const posH = (i: number, y: number) => ({ x: x0 + (i % 5) * (F + 4), y: y + Math.floor(i / 5) * (F + 4), w: F, h: F });
  const posT = (j: number, y: number) => ({ x: sx + j * SP + Math.floor(j / 5) * 5, y, w: SW, h: F });
  const posO = (k: number, y: number) => ({ x: cx + Math.floor(k / 5) * (cs + 2), y: y + (k % 5) * cs, w: cs - 1, h: cs - 1 });

  const H: string[] = [];
  const T: string[] = [];
  const O: string[] = [];
  const SH: string[] = [];
  const ST: string[] = [];
  const SO: string[] = [];
  const row = (p: string, d: { h: number; t: number; o: number }, y: number, h: string[], t: string[], ones: string[]) => {
    for (let i = 0; i < d.h; i++) {
      const id = `${p}h${i}`;
      B.P[id] = { id, k: "flat", ...posH(i, y), c: c.h };
      h.push(id);
    }
    for (let j = 0; j < d.t; j++) {
      const id = `${p}t${j}`;
      B.P[id] = { id, k: "stick", ...posT(j, y), c: c.t };
      t.push(id);
    }
    for (let k = 0; k < d.o; k++) {
      const id = `${p}o${k}`;
      B.P[id] = { id, k: "cube", ...posO(k, y), c: c.o };
      ones.push(id);
    }
  };
  row("a", A, yA, H, T, O);
  row("s", Bd, yB, SH, ST, SO);
  const place = () => {
    H.forEach((id, i) => Object.assign(B.P[id], posH(i, yA)));
    T.forEach((id, j) => Object.assign(B.P[id], posT(j, yA)));
    O.forEach((id, k) => Object.assign(B.P[id], posO(k, yA)));
    B.P.slot = { id: "slot", k: "slot", x: sx - 3, y: yA - 4, w: SW + 10, h: F + 8, c: o.plain ? GREY : BLUE, hide: T.length > 0 };
  };
  place();
  const labA = txt("la", 42, yA + rowH / 2 - 12, num(a, o.plain), 20, 70);
  const labB = txt("lb", 42, yB + rowH / 2 - 12, <>− {num(b, o.plain)}</>, 20, 80);
  let left: ReactNode = null;
  B.extra = () => [labA, labB, ...(left ? [txt("res", endX + 52, yA + rowH / 2 - 14, left, 22, 110)] : [])];
  const normal = () => {
    for (const id of [...H, ...T, ...O]) {
      const p = B.P[id];
      p.c = p.k === "flat" ? c.h : p.k === "stick" ? c.t : c.o;
    }
  };
  /** A frame with these pieces ringed ("look here"). */
  const flash = (ids: string[], cap: ReactNode, beats: number) => {
    ids.forEach((id) => (B.P[id].ring = true));
    const k = B.push(cap, { beats });
    ids.forEach((id) => (B.P[id].ring = false));
    return k;
  };
  const slash = (ids: string[]) => ids.forEach((id) => (B.P[id].slash = true));
  let nn = 0;
  /** Ring the hundred (with `why`), split it into 10 tens, move them to the tens. Returns [ring frame, last frame]. */
  const breakHundred = (why: ReactNode, ringAlso: string[]) => {
    const hid = H[H.length - 1];
    B.P[hid].c = VIOLET;
    const k1 = flash([hid, ...ringAlso], why, 2.6);
    H.pop();
    const from = B.P[hid];
    for (let j = 0; j < 10; j++) {
      const id = `bt${nn++}`;
      B.P[id] = { id, k: "stick", x: from.x + (j * F) / 10, y: from.y, w: F / 10, h: F, c: VIOLET };
      T.push(id);
    }
    from.hide = true;
    B.push(pv("Break a hundred. 1 hundred is 10 tens."), { beats: 2.2 });
    place();
    const k3 = B.push(pv(`Move them to the tens. Now there are ${tensW(T.length)}.`), { beats: 2.2 });
    normal();
    return [k1, k3];
  };
  /** Ring a ten, split it into 10 ones, move them to the ones. Returns the last frame. */
  const breakTen = () => {
    const tid = T[T.length - 1];
    B.P[tid].c = VIOLET;
    flash([tid], pv("Break a ten."), 1.8);
    T.pop();
    const from = B.P[tid];
    for (let k = 0; k < 10; k++) {
      const id = `bo${nn++}`;
      B.P[id] = { id, k: "cube", x: from.x, y: from.y + (k * F) / 10, w: SW, h: F / 10, c: VIOLET };
      O.push(id);
    }
    from.hide = true;
    B.push(pv("1 ten is 10 ones."), { beats: 2 });
    place();
    const k = B.push(pv(`Move them to the ones. Now there are ${onesW(O.length)}.`), { beats: 2.2 });
    normal();
    return k;
  };

  const at: Partial<TakeAt> = {};
  at.start = B.push(`${a}. Take away ${b}. The bottom row shows ${b}.`, { beats: 2.4 });

  // Ones.
  if (Bd.o > 0) {
    if (onesShortNow) {
      // Round 2 (C2-11): "There are no ones.", not "only 0 ones".
      at.onesShort = flash([...O, ...SO], pv(`Start with the ones. Take away ${onesW(Bd.o)}. ${thereOnly(O.length, "one", "ones")} Not enough.`), 2.8);
      if (T.length === 0) at.zeroTensBroken = breakHundred(pv("Break a ten? There are no tens. Break a hundred first."), ["slot"])[1];
      at.tenBroken = breakTen();
    } else flash([...O, ...SO], pv(`Start with the ones. Take away ${onesW(Bd.o)}. There are ${onesW(O.length)}. That is enough.`), 2.6);
    const o1 = O.length;
    slash([...O.slice(o1 - Bd.o), ...SO]);
    B.lines.push(wl(tone("b"), `Ones: ${o1} − ${Bd.o} = ${o1 - Bd.o}`));
    at.ones = B.push(pv(`Take away ${onesW(Bd.o)}. ${onesW(o1 - Bd.o)} left.`), { beats: 2.2 });
  } else at.ones = B.frames.length - 1;

  // Tens.
  if (Bd.t > 0) {
    if (T.length < Bd.t) {
      const [k1, k3] = breakHundred(
        pv(`Take away ${tensW(Bd.t)}. ${thereOnly(T.length, "ten", "tens")} Not enough. Break a hundred.`),
        [...T, ...ST, ...(T.length ? [] : ["slot"])]
      );
      at.tensShort = k1;
      at.hundredBroken = k3;
    }
    const t1 = T.length;
    slash([...T.slice(t1 - Bd.t), ...ST]);
    B.lines.push(wl(tone("a"), `Tens: ${t1 * 10} − ${Bd.t * 10} = ${(t1 - Bd.t) * 10}`));
    at.tens = B.push(pv(`Take away ${tensW(Bd.t)}. ${tensW(t1 - Bd.t)} left.`), { beats: 2.2 });
  } else at.tens = B.frames.length - 1;

  // Hundreds.
  if (Bd.h > 0) {
    const h1 = H.length;
    slash([...H.slice(h1 - Bd.h), ...SH]);
    B.lines.push(wl(tone("h"), `Hundreds: ${h1 * 100} − ${Bd.h * 100} = ${(h1 - Bd.h) * 100}`));
    at.hundreds = B.push(pv(`Take away ${hundredsW(Bd.h)}. ${hundredsW(h1 - Bd.h)} left.`), { beats: 2.2 });
  } else at.hundreds = B.frames.length - 1;

  const L = digitsOf(a - b);
  const parts = [L.h * 100, L.t * 10, L.o].filter((v) => v > 0);
  left = <>{num(a - b, o.plain)} left</>;
  B.lines.push(`${a} − ${b} = ${a - b}`);
  at.end = B.push(pv(`What is left? ${parts.length > 1 ? `${parts.join(" + ")} = ${a - b}. ` : ""}So ${a} − ${b} = ${a - b}.`), { beats: 3 });
  return { frames: B.done(), at: at as TakeAt };
}

// ---------------------------------------------------------------------------
// ±10 and ±100
// ---------------------------------------------------------------------------

export interface ShiftAt {
  start: number;
  /** The frame where the new or taken piece has moved. */
  moved: number;
  /** Crossing: the frame where 10 tens became a new hundred (+10) or a hundred became 10 tens (−10). Else = moved. */
  regrouped: number;
  end: number;
}

export function shiftFrames(n: number, d: 10 | -10 | 100 | -100, o: { plain?: boolean } = {}): { frames: Frame[]; at: ShiftAt } {
  const F = 40;
  const SW = stickW(F);
  const x0 = 20;
  const y = 10;
  const B = new Builder();
  const c = colors(o.plain);
  const first = numberPieces(B, "a", n, x0, y, F, o.plain);
  const H = [...first.ids.h];
  const T = [...first.ids.t];
  const O = [...first.ids.o];
  const m = n + d;
  const hMax = Math.max(Math.floor(n / 100), Math.floor(m / 100));
  // Take away (2026-12-04): the ten / hundred taken is drawn in a row under the number ("− 10"),
  // and both get a red slash (as takeFrames). Nothing slides away.
  const yB = y + (hMax > 5 ? 2 * F + 4 : F) + 22;
  const bigY = (d < 0 ? yB + F : y + (hMax > 5 ? 2 * F + 4 : F)) + 18;
  if (d < 0) {
    // Under the piece that gets slashed (after a broken hundred, where its last ten ends up).
    const q = T.length === 0 && d === -10 ? posRow(H.length - 1, 10, O.length, x0, y, F) : posRow(H.length, T.length, O.length, x0, y, F);
    B.P.sb =
      d === -10
        ? { id: "sb", k: "stick", x: q.t[q.t.length - 1].x, y: yB, w: SW, h: F, c: o.plain ? GREY : BLUE }
        : { id: "sb", k: "flat", x: q.f[q.f.length - 1].x, y: yB, w: F, h: F, c: o.plain ? GREY : GREEN };
  }
  const sbLabel = d < 0 ? [txt("lb", (B.P.sb?.x ?? 0) + (d === -10 ? SW : F) + 40, yB + F / 2 - 12, d === -10 ? "− 10" : "− 100", 20, 70)] : [];
  let shown = n;
  B.extra = () => [txt("num", 150, bigY, num(shown, o.plain), 30, 100), ...sbLabel];
  let nn = 0;
  const place = () => {
    const q = posRow(H.length, T.length, O.length, x0, y, F);
    H.forEach((id, i) => Object.assign(B.P[id], q.f[i]));
    T.forEach((id, j) => Object.assign(B.P[id], q.t[j]));
    O.forEach((id, k) => Object.assign(B.P[id], q.o[k]));
    B.P.slot = { id: "slot", k: "slot", x: q.sx - 3, y: y - 4, w: SW + 10, h: F + 8, c: o.plain ? GREY : BLUE, hide: T.length > 0 };
  };
  const normal = () => {
    for (const p of Object.values(B.P)) {
      if (p.hide) continue;
      if (p.k === "flat") p.c = c.h;
      if (p.k === "stick") p.c = c.t;
    }
  };
  const sign = d > 0 ? "+" : "−";
  const abs = Math.abs(d);
  const startLine = `${n} ${sign} ${abs}`;
  B.lines = [startLine];
  place();
  const at: Partial<ShiftAt> = {};
  const startCap = `${n}. ${d > 0 ? "Add" : "Take away"} ${abs === 10 ? "1 ten" : "1 hundred"}.`;
  const tenHundreds = () => H.length === 10;
  if (d === 10) {
    const q = posRow(H.length, T.length + 1, O.length, x0, y, F).t[T.length];
    B.P.nt = { id: "nt", k: "stick", x: q.x, y: -70, w: SW, h: F, c: VIOLET, hide: true };
    at.start = B.push(pv(startCap), { beats: 1.8 });
    T.push("nt");
    B.P.nt.hide = false;
    place();
    at.moved = B.push(<T3 tone="c">1 more ten.</T3>, { beats: 1.6 });
    if (T.length === 10) {
      B.push(pv("10 tens."), { beats: 1.4 });
      const fx = posRow(H.length + 1, 0, 0, x0, y, F).f[H.length];
      T.forEach((id, j) => Object.assign(B.P[id], { x: fx.x + (j * F) / 10, y: fx.y, w: F / 10, c: VIOLET }));
      B.push(<T3 tone="c">Push them together.</T3>, { beats: 1.8 });
      T.forEach((id) => (B.P[id].hide = true));
      T.length = 0;
      B.P.nf = { id: "nf", k: "flat", x: fx.x, y: fx.y, w: F, h: F, c: VIOLET };
      H.push("nf");
      place();
      at.regrouped = B.push(pv(tenHundreds() ? "10 tens make a new hundred. 10 hundreds make 1000." : "10 tens make a new hundred. No tens."), { beats: 2.6 });
      normal();
      shown = m;
      B.lines = [`${startLine} = ${m}`];
      at.end = B.push(`${m}.`, { beats: 2.4 });
    } else {
      normal();
      shown = m;
      B.lines = [`${startLine} = ${m}`];
      at.end = B.push(pv(`${tensW(T.length)}. ${m}. Only the tens change.`), { beats: 2.8 });
    }
  } else if (d === 100) {
    const q = posRow(H.length + 1, T.length, O.length, x0, y, F).f[H.length];
    B.P.nh = { id: "nh", k: "flat", x: q.x, y: -70, w: F, h: F, c: VIOLET, hide: true };
    at.start = B.push(pv(startCap), { beats: 1.8 });
    H.push("nh");
    B.P.nh.hide = false;
    place();
    at.moved = B.push(<T3 tone="c">1 more hundred.</T3>, { beats: 1.6 });
    normal();
    shown = m;
    B.lines = [`${startLine} = ${m}`];
    at.end = B.push(pv(tenHundreds() ? "10 hundreds make 1000." : `${hundredsW(H.length)}. ${m}. Only the hundreds change.`), { beats: 2.8 });
  } else if (d === -10) {
    at.start = B.push(pv(startCap), { beats: 1.8 });
    if (T.length === 0) {
      B.P[H[H.length - 1]].c = VIOLET;
      B.push(pv("No tens! Break a hundred."), { beats: 2 });
      const hid = H.pop()!;
      const from = B.P[hid];
      for (let j = 0; j < 10; j++) {
        const id = `bt${nn++}`;
        B.P[id] = { id, k: "stick", x: from.x + j * 3, y: from.y, w: SW, h: F, c: VIOLET };
        T.push(id);
      }
      from.hide = true;
      place();
      at.regrouped = B.push(pv("1 hundred is 10 tens."), { beats: 2 });
      normal();
    }
    B.P[T[T.length - 1]].slash = true;
    B.P.sb.slash = true;
    at.moved = B.push(pv(`Take away 1 ten. ${tensW(T.length - 1)} left.`), { beats: 2.2 });
    shown = m;
    B.lines = [`${startLine} = ${m}`];
    at.end = B.push(`${m}.`, { beats: 2.4 });
  } else {
    at.start = B.push(pv(startCap), { beats: 1.8 });
    B.P[H[H.length - 1]].slash = true;
    B.P.sb.slash = true;
    const hLeft = H.length - 1;
    at.moved = B.push(pv(hLeft ? `Take away 1 hundred. ${hundredsW(hLeft)} left.` : "Take away 1 hundred. No hundreds left."), { beats: 2.2 });
    shown = m;
    B.lines = [`${startLine} = ${m}`];
    at.end = B.push(hLeft ? pv(`${m}. Only the hundreds change.`) : `${m}.`, { beats: 2.6 });
  }
  if (at.regrouped === undefined) at.regrouped = at.moved;
  return { frames: B.done(), at: at as ShiftAt };
}

// ---------------------------------------------------------------------------
// About how much? "close to" a hundred on two number lines (decision 4)
// ---------------------------------------------------------------------------

/** The step list's work line for frames built by hand: the line that changed (as Builder.done). */
function withWork(frames: Frame[]): Frame[] {
  let prev = "";
  return frames.map((f) => {
    const lines = ((f.line as { props?: { lines?: ReactNode[] } } | undefined)?.props?.lines ?? []) as ReactNode[];
    const last = lines.length ? lines[lines.length - 1] : null;
    const key = String(last);
    const work = last !== null && key !== prev ? last : undefined;
    prev = key;
    return { ...f, work };
  });
}

/** Two number lines, one per number; `ring` lights the hundred each number is close to. */
export function aboutPieces(a: number, b: number, o: { showB?: boolean; ringA?: boolean; ringB?: boolean; plain?: boolean } = {}): Piece[] {
  const line = (id: string, y: number, v: number, show: boolean, ring: boolean): Piece[] => {
    const lo = Math.floor(v / 100) * 100;
    const X = (u: number) => 40 + ((u - lo) / 100) * 300;
    const near = closeTo(v);
    const lab = (u: number) => {
      const on = ring && u === near;
      return (
        <span style={on ? { background: o.plain ? undefined : "var(--qc-soft)", color: o.plain ? undefined : VIOLET, borderRadius: 8, padding: "0 6px", outline: `3px solid ${VIOLET}` } : undefined}>{u}</span>
      );
    };
    return [
      { id: `${id}ln`, k: "line", x: 40, y, w: 300, hide: !show },
      { id: `${id}t0`, k: "tick", x: 40, y: y - 7, h: 16, hide: !show },
      { id: `${id}tm`, k: "tick", x: 190, y: y - 4, h: 10, hide: !show },
      { id: `${id}t1`, k: "tick", x: 340, y: y - 7, h: 16, hide: !show },
      { ...txt(`${id}a`, 41, y + 14, lab(lo), 18, 50), hide: !show },
      { ...txt(`${id}b`, 341, y + 14, lab(lo + 100), 18, 50), hide: !show },
      { id: `${id}d`, k: "dot", x: X(v) - 8, y: y - 7, w: 16, hide: !show },
      { ...txt(`${id}v`, X(v), y - 34, <span style={{ color: o.plain ? undefined : VIOLET }}>{v}</span>, 18, 50), hide: !show },
    ];
  };
  return [...line("a", 56, a, true, !!o.ringA), ...line("b", 140, b, o.showB !== false, !!o.ringB)];
}

/**
 * `claim` (round 1, C1-11b): someone's answer that is NOT close ("Ben adds
 * 178 + 409. Ben gets 887. Is 887 close to 600? No. It is too big."), judged
 * before the real sum is shown. Round 2 (E2-05): the claim is set up ("adds …
 * gets"), one tense. Round 2 (C2-12): `also` adds a second claim on the other
 * side ("Sam gets 287 … too small"), so Explore shows both kinds of No.
 */
export function aboutFrames(
  a: number,
  b: number,
  claim?: { name: string; said: number; also?: { name: string; said: number } }
): { frames: Frame[]; at: { start: number; a: number; b: number; sum: number; end: number } } {
  const ca = closeTo(a);
  const cb = closeTo(b);
  const f: Frame[] = [];
  const work = (lines: ReactNode[]) => <Work lines={lines} rows={claim ? (claim.also ? 4 : 3) : 2} />;
  f.push({ pieces: aboutPieces(a, b, { showB: false }), cap: `${a} + ${b}. About how much?`, line: work([`${a} + ${b}`]), beats: 2 });
  f.push({ pieces: aboutPieces(a, b, { showB: false, ringA: true }), cap: `${a} is close to ${ca}.`, line: work([`${a} + ${b}`]), beats: 2.2 });
  f.push({ pieces: aboutPieces(a, b, { ringA: true, ringB: true }), cap: `${b} is close to ${cb}.`, line: work([`${a} + ${b}`]), beats: 2.2 });
  f.push({ pieces: aboutPieces(a, b, { ringA: true, ringB: true }), cap: `${ca} + ${cb} = ${ca + cb}. About ${ca + cb}.`, line: work([`About ${ca} + ${cb} = ${ca + cb}`]), beats: 2.6 });
  if (claim) {
    const est = ca + cb;
    const lines: string[] = [`About ${ca} + ${cb} = ${est}`];
    for (const c of [claim, ...(claim.also ? [claim.also] : [])]) {
      const big = c.said > est;
      lines.push(`${c.name} gets ${c.said}`);
      f.push({
        pieces: aboutPieces(a, b, { ringA: true, ringB: true }),
        cap: `${c.name} adds ${a} + ${b}. ${c.name} gets ${c.said}. Is ${c.said} close to ${est}?`,
        line: work([...lines]),
        beats: 3.2,
      });
      f.push({
        pieces: aboutPieces(a, b, { ringA: true, ringB: true }),
        cap: `No. ${c.said} is not close to ${est}. It is too ${big ? "big" : "small"}.`,
        line: work([...lines]),
        beats: 3,
      });
    }
    f.push({
      pieces: aboutPieces(a, b, { ringA: true, ringB: true }),
      cap: `${a} + ${b} = ${a + b}. That is close to ${est}.`,
      line: work([...lines, `${a} + ${b} = ${a + b}`]),
      beats: 3,
    });
    return { frames: withWork(f), at: { start: 0, a: 1, b: 2, sum: 3, end: f.length - 1 } };
  }
  f.push({
    pieces: aboutPieces(a, b, { ringA: true, ringB: true }),
    cap: `${a} + ${b} = ${a + b}. It is close to ${ca + cb}. It makes sense.`,
    line: work([`About ${ca} + ${cb} = ${ca + cb}`, `${a} + ${b} = ${a + b}`]),
    beats: 3.2,
  });
  return { frames: withWork(f), at: { start: 0, a: 1, b: 2, sum: 3, end: 4 } };
}

// ---------------------------------------------------------------------------
// Unit 5: the same amount (make a new ten / a new hundred / break a ten); order
// ---------------------------------------------------------------------------

export type TradeKind = "onesToTen" | "tensToHundred" | "tenToOnes";

/**
 * onesToTen: t tens and o ones (o ≥ 10) → 10 ones make a new ten.
 * tensToHundred: h hundreds and t tens (t ≥ 10) → 10 tens make a new hundred.
 * tenToOnes: break a ten into 10 ones.
 */
export function tradeFrames(kind: TradeKind, h: number, t: number, o: number): { frames: Frame[]; at: { start: number; moved: number; end: number } } {
  const F = 50;
  const SW = stickW(F);
  const cs = cubeS(F);
  const x0 = 16;
  const y = 10;
  const B = new Builder();
  const H: string[] = [];
  const T: string[] = [];
  const O: string[] = [];
  for (let i = 0; i < h; i++) {
    B.P[`h${i}`] = { id: `h${i}`, k: "flat", x: 0, y, w: F, h: F, c: GREEN };
    H.push(`h${i}`);
  }
  for (let j = 0; j < t; j++) {
    B.P[`t${j}`] = { id: `t${j}`, k: "stick", x: 0, y, w: SW, h: F, c: BLUE };
    T.push(`t${j}`);
  }
  for (let k = 0; k < o; k++) {
    B.P[`o${k}`] = { id: `o${k}`, k: "cube", x: 0, y, w: cs - 1, h: cs - 1, c: ORANGE };
    O.push(`o${k}`);
  }
  const place = () => {
    const q = posRow(H.length, T.length, O.length, x0, y, F);
    H.forEach((id, i) => Object.assign(B.P[id], q.f[i]));
    T.forEach((id, j) => Object.assign(B.P[id], q.t[j]));
    O.forEach((id, k) => Object.assign(B.P[id], q.o[k]));
  };
  place();
  const n = h * 100 + t * 10 + o;
  const say = (hh: number, tt: number, oo: number) => [...(hh ? [hundredsW(hh)] : []), ...(tt ? [tensW(tt)] : []), onesW(oo)].join(", ");
  const before = say(h, t, o);
  B.lines = [wl(null, `${before} = ${n}`)];
  const at = { start: 0, moved: 0, end: 0 };
  if (kind === "onesToTen") {
    at.start = B.push(pv(`${before}.`), { beats: 2 });
    const ids = O.splice(0, 10);
    const slot = posRow(H.length, T.length + 1, 0, x0, y, F).t[T.length];
    ids.forEach((id, k) => Object.assign(B.P[id], { x: slot.x, y: y + k * (F / 10), w: SW, h: F / 10, c: VIOLET }));
    place();
    B.push(pv("10 ones make a new ten."), { beats: 2.2 });
    ids.forEach((id) => (B.P[id].hide = true));
    B.P.nt = { id: "nt", k: "stick", x: slot.x, y: slot.y, w: SW, h: F, c: VIOLET };
    T.push("nt");
    place();
    at.moved = B.push(<T3 tone="c">A new ten.</T3>, { beats: 1.6 });
    B.P.nt.c = BLUE;
    B.lines.push(wl(null, `${say(h, T.length, O.length)} = ${n}`));
    at.end = B.push(pv(`${say(h, T.length, O.length)}. Still ${n}. The same amount.`), { beats: 3 });
  } else if (kind === "tensToHundred") {
    at.start = B.push(pv(`${before}.`), { beats: 2 });
    const ids = T.splice(0, 10);
    const slot = posRow(H.length + 1, 0, 0, x0, y, F).f[H.length];
    ids.forEach((id, j) => Object.assign(B.P[id], { x: slot.x + (j * F) / 10, y: slot.y, w: F / 10, c: VIOLET }));
    place();
    B.push(pv("10 tens make a new hundred."), { beats: 2.2 });
    ids.forEach((id) => (B.P[id].hide = true));
    B.P.nh = { id: "nh", k: "flat", x: slot.x, y: slot.y, w: F, h: F, c: VIOLET };
    H.push("nh");
    place();
    at.moved = B.push(<T3 tone="c">A new hundred.</T3>, { beats: 1.6 });
    B.P.nh.c = GREEN;
    B.lines.push(wl(null, `${say(H.length, T.length, O.length)} = ${n}`));
    at.end = B.push(pv(`${say(H.length, T.length, O.length)}. Still ${n}. The same amount.`), { beats: 3 });
  } else {
    at.start = B.push(pv(`${before}.`), { beats: 2 });
    const tid = T[T.length - 1];
    B.P[tid].c = VIOLET;
    B.push(pv("Break a ten."), { beats: 1.6 });
    T.pop();
    const from = B.P[tid];
    for (let k = 0; k < 10; k++) {
      B.P[`bo${k}`] = { id: `bo${k}`, k: "cube", x: from.x, y: from.y + k * (F / 10), w: cs - 1, h: cs - 1, c: VIOLET };
      O.push(`bo${k}`);
    }
    from.hide = true;
    place();
    at.moved = B.push(pv("1 ten is 10 ones."), { beats: 2 });
    for (let k = 0; k < 10; k++) B.P[`bo${k}`].c = ORANGE;
    B.lines.push(wl(null, `${say(h, T.length, O.length)} = ${n}`));
    at.end = B.push(pv(`${say(h, T.length, O.length)}. Still ${n}. The same amount.`), { beats: 3 });
  }
  return { frames: B.done(), at };
}

/** a + b, then the two rows swap places: the same sticks and cubes, the same total. */
export function swapFrames(a: number, b: number): { frames: Frame[]; at: { start: number; swapped: number; end: number } } {
  const F = 36;
  const x0 = 74;
  const rowH = F + 12;
  const B = new Builder();
  const ra = numberPieces(B, "a", a, x0, 6, F);
  const rb = numberPieces(B, "b", b, x0, 6 + rowH, F);
  const move = (ids: { h: string[]; t: string[]; o: string[] }, n: number, y: number) => {
    const { h, t, o } = digitsOf(n);
    const q = posRow(h, t, o, x0, y, F);
    ids.h.forEach((id, i) => Object.assign(B.P[id], q.f[i]));
    ids.t.forEach((id, j) => Object.assign(B.P[id], q.t[j]));
    ids.o.forEach((id, k) => Object.assign(B.P[id], q.o[k]));
  };
  let ya = 6;
  let yb = 6 + rowH;
  B.extra = () => [txt("la", 34, ya + F / 2 - 12, <Digits n={a} />, 20, 44), txt("lb", 34, yb + F / 2 - 12, <Digits n={b} />, 20, 44)];
  const s = placeSums([a, b]);
  B.lines = [`${a} + ${b}`];
  const start = B.push(`${a} + ${b}.`, { beats: 1.8 });
  ya = 6 + rowH;
  yb = 6;
  move(ra.ids, a, ya);
  move(rb.ids, b, yb);
  B.lines = [`${a} + ${b}`, `${b} + ${a}`];
  const swapped = B.push(`Swap them. ${b} + ${a}.`, { beats: 2.2 });
  B.push(pv(`The same sticks and cubes. ${tensW(s.tSum / 10)} and ${onesW(s.oSum)}.`), { beats: 2.8 });
  B.lines = [`${a} + ${b} = ${s.total}`, `${b} + ${a} = ${s.total}`];
  const end = B.push(`${a} + ${b} = ${s.total}. ${b} + ${a} = ${s.total}. The same total.`, { beats: 3.2 });
  return { frames: B.done(), at: { start, swapped, end } };
}

// ---------------------------------------------------------------------------
// Players and still pictures
// ---------------------------------------------------------------------------

type PlayProps = ExplorePlay & { run?: Run };

/** One Explore moving picture (or a show-it with `run` "once"). */
export function Play({ frames, size, ...p }: PlayProps & { frames: Frame[]; size?: { width: number; height: number } }) {
  const { width, height } = size ?? stageOf(frames);
  return <FramePlayer frames={frames} width={width} height={height} {...p} />;
}

/**
 * A show-it / Show me: frames `from` … `to`, step by step (2026-12-04): the
 * steps stay listed, the student can pause or step back. No voice of its own
 * (the Check / Practice reads its "Watch: …" line).
 */
export function ShowPlay({ frames, from, to }: { frames: Frame[]; from: number; to: number }) {
  return <StepPlay frames={frames} from={from} to={to} voice={false} pace="show" />;
}

/** How long a ShowPlay takes (Practice `showMeHoldMs`). */
export const showMs = (frames: Frame[], from: number, to: number) => stepsMs(frames.slice(from, to + 1));

function stillStyle(p: Piece, ring: boolean, plain?: boolean): CSSProperties {
  const base: CSSProperties = { position: "absolute", left: p.x, top: p.y, boxSizing: "border-box", boxShadow: ring ? `0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "none" };
  const w = p.w ?? 0;
  const h = p.h ?? 0;
  const fill = plain && p.c ? GREY : p.c;
  switch (p.k) {
    case "flat":
      return {
        ...base,
        width: w,
        height: h,
        backgroundColor: fill,
        border: "1px solid rgba(0,0,0,.25)",
        borderRadius: 3,
        backgroundImage: "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",
        backgroundSize: "10% 10%",
      };
    case "stick":
      return { ...base, width: w, height: h, backgroundColor: fill, border: "1px solid rgba(0,0,0,.25)", borderRadius: 2, backgroundImage: "linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px)", backgroundSize: "100% 10%" };
    case "cube":
      return { ...base, width: w, height: h, backgroundColor: fill, border: "1px solid rgba(0,0,0,.25)", borderRadius: 2 };
    case "slot":
      return { ...base, width: w, height: h, border: `3px dashed ${plain ? GREY : (p.c ?? palette.muted)}`, borderRadius: 6 };
    case "txt":
      return { ...base, transform: "translateX(-50%)", whiteSpace: "nowrap", fontWeight: 800, fontSize: p.size ?? 18, lineHeight: 1.1, color: palette.ink };
    case "line":
      return { ...base, width: w, height: 3, backgroundColor: palette.ink };
    case "tick":
      return { ...base, width: 2, height: h || 14, backgroundColor: palette.ink };
    case "dot":
      return { ...base, width: w || 18, height: w || 18, borderRadius: "50%", backgroundColor: plain ? palette.ink : VIOLET };
  }
}

/**
 * One frame, still (Check "ask" / "wrong" / "done", Practice, Tests). `ring`
 * outlines the pieces it picks (help after a miss). `work` shows the written
 * work under it (off in Tests, and wherever it would print an answer).
 * `pieces` draws a custom piece list on the same stage instead of frame k.
 */
export function StillFrame({
  frames,
  k,
  ring,
  work = true,
  plain,
  pieces,
  label,
}: {
  frames: Frame[];
  k: number;
  ring?: (p: Piece) => boolean;
  work?: boolean;
  plain?: boolean;
  pieces?: Piece[];
  label?: string;
}) {
  const { width, height } = stageOf(frames);
  const f = frames[Math.max(0, Math.min(frames.length - 1, k))];
  const list = pieces ?? f.pieces;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }} role="img" aria-label={label ?? "Base-ten blocks"}>
      <FitWidth width={width} height={height}>
        <div style={{ position: "relative", width, height }} data-tts-skip>
          {list
            .filter((p) => !p.hide && p.y >= 0)
            .map((p) => (
              <div key={p.id} style={stillStyle(p, !!ring?.(p), plain)}>
                {p.k === "txt" ? p.node : p.slash ? <div style={SLASH_STYLE} /> : null}
              </div>
            ))}
        </div>
      </FitWidth>
      {work && f.line && <div data-tts-skip>{f.line}</div>}
    </div>
  );
}

/**
 * Round 1 (C1-02): a word-only first look, as in the Tests. The picture stays
 * off until the student asks for help on the step they are on (a wrong try,
 * the hint or Show me), then the usual picture comes in as help. Once every
 * step is done the finished picture shows. (Same pattern as MG5 Place Value's
 * place-frame problems.)
 * Round 2 (C2-03): once help has brought the picture in, it stays for the rest
 * of the problem (each problem gets its own wordFirst, so the latch is per problem).
 */
export function wordFirst(visual: (done: number, help?: VisualHelp) => ReactNode, steps: number) {
  let shown = false;
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = help?.step ?? done;
    if (pointing(help, i)) shown = true;
    if (shown || done >= steps) return visual(done, help);
    return null;
  };
}

/** Ring pickers. */
export const inRows = (kind: Piece["k"]) => (p: Piece) => p.k === kind && /^r\d/.test(p.id);
export const ofKind = (kind: Piece["k"]) => (p: Piece) => p.k === kind;
export const ofIds = (ids: string[]) => (p: Piece) => ids.includes(p.id);

// ---------------------------------------------------------------------------
// Pictures by step (Check and Practice share the shape)
// ---------------------------------------------------------------------------

/**
 * A Check question's picture: frame `from` while asked (ringed after a miss),
 * frames from → to on "show", frame `to` once right (with the written work).
 */
export const checkPic =
  (frames: Frame[], from: number, to: number, ring?: (p: Piece) => boolean) =>
  (m: CheckMode) =>
    m === "show" ? <ShowPlay frames={frames} from={from} to={to} /> : m === "done" ? <StillFrame frames={frames} k={to} /> : <StillFrame frames={frames} k={from} ring={m === "wrong" ? ring : undefined} />;

/** One Practice step: asked at frame `from` (ring after a miss / hint), Show me plays from → to. */
export interface StepPlan {
  from: number;
  to: number;
  ring?: (p: Piece) => boolean;
}

/**
 * Practice `visual`: the picture stays at the frame the current step starts
 * from (the written work under it shows only finished steps), rings what to
 * look at after a miss, and Show me plays only this step's frames (never the
 * next step's answer). Once every step is done, the last frame.
 */
export function planVisual(frames: Frame[], plan: StepPlan[]) {
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    if (help?.showMe && help.step === i && plan[i]) return <ShowPlay key={`s${i}`} frames={frames} from={plan[i].from} to={plan[i].to} />;
    if (done >= plan.length) return <StillFrame frames={frames} k={plan[plan.length - 1].to} />;
    const cur = plan[Math.min(i, plan.length - 1)];
    return <StillFrame frames={frames} k={cur.from} ring={pointing(help, i) ? cur.ring : undefined} />;
  };
}
