import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { BLUE, GREEN, GREEN_SOFT, ORANGE, PINK, PINK_SOFT, VIOLET } from "../../../shared/anim/placeColors";
import { palette } from "../../../shared/lib/palette";
import { pv } from "../../../shared/components/placeWords";
import type { Frame } from "../../../shared/anim/StepCheck";
import { PLACES, bestParts, digitsOf, fmtN, longDiv, placeW, placeWord, placesOf, shareWork, type Thing } from "../ddLogic";

/*
 * MG8 Dividing Bigger Numbers: the step pictures (approved mockup v2,
 * 2026-12-11). Ones orange, tens blue, hundreds green, thousands pink; what
 * is left over (and pieces that move) violet. Every picture follows the
 * written steps in the same order, biggest place first.
 *
 *   - bagsFrames: things dealt into bags, a round at a time (Unit 1 Watch, Check, stories).
 *   - jumpsFrames: a number line of × jumps, the biggest fact that fits (Unit 1).
 *   - factTensFrames: 7 ÷ 3 helps with 7 tens ÷ 3 (Unit 2 Watch).
 *   - platesFrames: tens rods and ones cubes shared onto plates (Unit 2).
 *   - checkRowsFrames: the plates slide into rows to check with × (Unit 2 Watch tab).
 *   - matFrames: a place mat with one row per group (Unit 3; help in Unit 5).
 *   - boxFrames: the box (area model) with picks of groups you know (Unit 4).
 *   - bracketFrames: the short way, the bracket (Unit 5 Watch).
 */

/** Place colors, ones first. */
export const PC = [ORANGE, BLUE, GREEN, PINK];
export const PSOFT = [palette.bSoft, palette.aSoft, GREEN_SOFT, PINK_SOFT];
const pc = (k: number) => PC[Math.min(k, 3)];
export const Col = ({ k, children }: { k: number; children: ReactNode }) => <span style={{ color: pc(k) }}>{children}</span>;
export const Vi = ({ children }: { children: ReactNode }) => <span style={{ color: VIOLET }}>{children}</span>;
const Red = ({ children }: { children: ReactNode }) => <span style={{ color: palette.bad }}>{children}</span>;
/** "7 R 2", said "7 remainder 2"; just "7" when nothing is left over (Mr. Lee 2026-12-12: never R 0). */
export const rText = (q: number, r: number) => (r ? `${q} R ${r}` : String(q));
/** The spoken form of rText. */
const rSay = (q: number, r: number) => (r ? `${q} remainder ${r}` : String(q));
/** The violet " R 2" after an answer, or nothing at 0. */
const RVi = ({ r }: { r: number }) => (r ? <Vi> R {r}</Vi> : null);

const dot = (c: string, s = 14) => <span style={{ display: "inline-block", width: s, height: s, borderRadius: "50%", background: c, border: "1px solid rgba(0,0,0,.2)" }} />;

// ============================================================================
// Unit 1: things dealt into bags
// ============================================================================

export interface BagsAt {
  start: number;
  rounds: number[];
  left: number;
  answer: number;
  name?: number;
  short?: number;
  check: number;
}

/**
 * n things shared equally into d bags, a round at a time. `teach`: the Watch also names the
 * remainder and writes it with R. Bags in rows of 5; things in a bag in rows of 5. `hideTotal`
 * (Find the start; round 1, C1-05 / E1-05): n is never printed or said; the lines write ☐ for it.
 */
export function bagsFrames(n: number, d: number, o: { thing?: Thing; teach?: boolean; hideTotal?: boolean } = {}): { frames: Frame[]; at: BagsAt } {
  const th = o.thing ?? { one: "sticker", many: "stickers", box: "bag", boxes: "bags", prep: "in" as const };
  const q = Math.floor(n / d);
  const r = n % d;
  const perRow = Math.min(d, 5);
  const BW = 86;
  const BH = q > 5 ? 64 : 46;
  const GAP = 12;
  const pileRows = Math.ceil(n / 10);
  const pileH = pileRows * 18;
  const top = 30 + pileH + 22;
  const W = Math.max(440, perRow * (BW + GAP) + 20);
  const rowsOfBags = Math.ceil(d / 5);
  const H = top + rowsOfBags * (BH + 30) + 44;
  const sc = new Scene(W, H);
  const bagX = (g: number) => 10 + (g % 5) * (BW + GAP) + (W - 20 - perRow * (BW + GAP)) / 2;
  const bagY = (g: number) => top + Math.floor(g / 5) * (BH + 30);
  for (let g = 0; g < d; g++) {
    sc.txt(`bag${g}`, bagX(g) + BW / 2, bagY(g), <div style={{ width: BW, height: BH, border: `3px solid ${BLUE}`, borderTop: `3px dashed ${BLUE}`, borderRadius: "6px 6px 18px 18px", boxSizing: "border-box" }} />, { w: BW });
  }
  // The pile: rows of 10 with a gap after 5.
  const pileX0 = (W - (10 * 16 + 6)) / 2;
  const pileSpot = (i: number) => ({ x: pileX0 + (i % 10) * 16 + (i % 10 >= 5 ? 6 : 0) + 7, y: 30 + Math.floor(i / 10) * 18 });
  for (let i = 0; i < n; i++) {
    const s = pileSpot(i);
    sc.txt(`d${i}`, s.x, s.y, dot(ORANGE), { size: 14, w: 14 });
  }
  if (!o.hideTotal) sc.txt("tot", 30, 4, <b>{n}</b>, { size: 17 });
  sc.txt("run", W - 70, 4, "", { size: 16, w: 130 });
  sc.txt("eq", W / 2, H - 34, "", { size: 20, w: W - 20 });
  const inBag = (g: number, j: number) => ({ x: bagX(g) + 12 + (j % 5) * 15, y: bagY(g) + 8 + Math.floor(j / 5) * 18 });
  const at: Partial<BagsAt> = { rounds: [] };
  const N = o.hideTotal ? "☐" : String(n);
  at.start = sc.snap(o.hideTotal ? `Some ${th.many}. Share them equally ${th.prep === "on" ? "onto" : "into"} ${d} ${th.boxes}.` : `${n} ${th.many}. Share them equally ${th.prep === "on" ? "onto" : "into"} ${d} ${th.boxes}.`, { work: `${N} ÷ ${d}` });
  // The k-th thing dealt comes from the end of the pile.
  for (let rd = 0; rd < q; rd++) {
    for (let g = 0; g < d; g++) {
      const k = n - 1 - (rd * d + g);
      const s = inBag(g, rd);
      sc.set(`d${k}`, { x: s.x + 7, y: s.y, delay: g * 220 });
    }
    sc.set("run", { node: <Vi>{(rd + 1) * d} used</Vi> });
    const cap = rd === 0 ? `Give 1 to each ${th.box}. One round uses ${d}.` : `Round ${rd + 1}. ${(rd + 1) * d} used.`;
    at.rounds!.push(sc.snap(cap, { beats: 1.2 + d * 0.22, work: `${rd + 1} ${rd === 0 ? "round" : "rounds"}: ${(rd + 1) * d} used` }));
  }
  // Round 2, C2-01: Find the start asks for the total, so the running "35 used" counter is printed
  // text: it shows only while the rounds play (Show me), never on the left / answer / check frames.
  if (o.hideTotal) sc.set("run", { node: "" });
  // What is left: violet, ringed.
  for (let i = 0; i < r; i++) sc.set(`d${i}`, { node: dot(VIOLET), ring: true });
  at.left = sc.snap(
    r === 0 ? `Nothing is left. Every ${th.one} is ${th.prep} a ${th.box}.` : `${r} ${r === 1 ? "is" : "are"} left. ${r} is not enough to give every ${th.box} one more.`,
    { beats: 2, work: o.hideTotal ? <Vi>{r} left</Vi> : <>{n} − {q * d} = <Vi>{r} left</Vi></> }
  );
  for (let i = 0; i < r; i++) sc.set(`d${i}`, { node: dot(VIOLET) });
  // Round 4 (Mr. Lee 2026-12-12): at 0 the answer is just "28 ÷ 4 = 7" (never "with 0 left over").
  sc.set("eq", { node: r ? <>{N} ÷ {d} = {q} with <Vi>{r} left over</Vi></> : <>{N} ÷ {d} = {q}</> });
  at.answer = sc.snap(r ? `Each ${th.box} gets ${q}. ${r} ${r === 1 ? "is" : "are"} left over. ${N} ÷ ${d} = ${q} with ${r} left over.` : `Each ${th.box} gets ${q}. Nothing is left over. ${N} ÷ ${d} = ${q}.`, {
    beats: 2,
    work: r ? <>{N} ÷ {d} = {q} with <Vi>{r} left over</Vi></> : <>{N} ÷ {d} = {q}</>,
  });
  if (o.teach) {
    sc.txt("remL", pileSpot(0).x + 50, 30 + pileH, <Vi>the remainder</Vi>, { size: 15, w: 120 });
    at.name = sc.snap(`The number left over is called the remainder. Here the remainder is ${r}.`, { beats: 2, work: <>remainder: <Vi>{r}</Vi></> });
    sc.set("eq", { node: <>{n} ÷ {d} = {q} <Vi>R {r}</Vi></> });
    // Round 1, E1-15: "the short way" is the bracket (Unit 5) only.
    at.short = sc.snap(`We can write it with R: ${n} ÷ ${d} = ${rText(q, r)}. R is for remainder.`, {
      speak: `We can write it with R. ${n} divided by ${d} equals ${q} R ${r}. We say ${q} remainder ${r}. R is for remainder.`,
      beats: 2.4,
      work: <>{n} ÷ {d} = {q} <Vi>R {r}</Vi></>,
    });
  }
  // Round 3, E3-01: at 0 left over there is no "+ 0" (Find the start always has a remainder).
  const zero = r === 0 && !o.hideTotal;
  sc.set("eq", { node: zero ? <>{d} × {q} = {n} ✓</> : <>{d} × {q} + <Vi>{r}</Vi> = {N}{o.hideTotal ? "" : " ✓"}</> });
  at.check = sc.snap(
    zero
      ? `Check: ${d} ${th.boxes} of ${q} is ${n}. Nothing is left over. We get back to ${n}.`
      : o.hideTotal
        ? `Check: ${d} ${th.boxes} of ${q}, and ${r} more. ${d} × ${q} + ${r} = ☐.`
        : `Check: ${d} ${th.boxes} of ${q} is ${d * q}, and ${r} more is ${n}. ${d} × ${q} + ${r} = ${n}.`,
    { beats: 2, work: zero ? <>{d} × {q} = {n}</> : <>{d} × {q} + <Vi>{r}</Vi> = {N}</> }
  );
  return { frames: sc.frames, at: at as BagsAt };
}

// ============================================================================
// Unit 1: a number line of × jumps (the biggest fact that fits)
// ============================================================================

export interface JumpsAt {
  start: number;
  /** A smaller fact that fits (round 1, C1-04: always there, the Step 1 hint frame). */
  small: number;
  fits: number;
  tooMany: number;
  left: number;
  answer: number;
  short?: number;
  check: number;
}

/** A jump arc d wide (px) labeled "+d". */
const arc = (w: number, label: ReactNode, color: string, dashed = false) => (
  <svg width={w} height={34} viewBox={`0 0 ${w} 34`} style={{ display: "block", overflow: "visible" }}>
    <path d={`M 2 32 Q ${w / 2} -4 ${w - 2} 32`} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray={dashed ? "5 4" : undefined} />
    <text x={w / 2} y={12} textAnchor="middle" fontSize={12} fontWeight={800} fill={color}>
      {label}
    </text>
  </svg>
);

/**
 * n ÷ d on a number line from 0 to n: each jump is one round (d, one for each group). Try a
 * smaller fact, the biggest that fits, one too many; what is left is violet. `teach`: the Watch
 * names the remainder and writes it with R. `groups` (round 1, C1-06 / E1-04): a "how many groups"
 * story ("Kai puts 6 in each bag"): each jump is one container of d, and the captions say so.
 */
export function jumpsFrames(n: number, d: number, o: { teach?: boolean; groups?: Thing } = {}): { frames: Frame[]; at: JumpsAt } {
  const q = Math.floor(n / d);
  const r = n % d;
  const over = (q + 1) * d;
  const end = Math.max(n, over);
  const W = 460;
  const X0 = 24;
  const scale = (W - 60) / end;
  const x = (v: number) => X0 + v * scale;
  const LY = 96;
  const sc = new Scene(W, 196);
  sc.put({ id: "axis", k: "line", x: X0, y: LY, w: x(end) - X0 + 6 });
  sc.put({ id: "t0", k: "tick", x: x(0) - 1, y: LY - 6, h: 14 });
  sc.txt("l0", x(0), LY + 12, "0", { size: 13 });
  sc.put({ id: "tn", k: "tick", x: x(n) - 1, y: LY - 10, h: 22 });
  sc.txt("ln", x(n), LY + 14, <b>{n}</b>, { size: 16 });
  for (let j = 1; j <= q + 1; j++) {
    const v = j * d;
    sc.put({ id: `tk${j}`, k: "tick", x: x(v) - 1, y: LY - 6, h: 14, hide: true });
    // Round 3, C3-05: at 0 left over the last jump ends at n, which is already labeled; no second label.
    sc.txt(`tl${j}`, x(v), LY + 30, v === n ? "" : String(v), { size: 12, hide: true });
    const w = d * scale;
    const isOver = j === q + 1;
    sc.txt(`j${j}`, x(v - d) + w / 2, LY - 34, arc(w, `+${d}`, isOver ? palette.bad : BLUE, isOver), { size: 12, w, hide: true });
  }
  sc.txt("cap", W / 2, 150, "", { size: 18, w: W - 20 });
  sc.put({ id: "leftBar", k: "cube", x: x(q * d), y: LY - 3, w: Math.max(2, r * scale), h: 9, c: VIOLET, hide: true });
  sc.txt("leftL", x(q * d) + (r * scale) / 2, LY + 46, "", { size: 14, w: 120 });
  const show = (j: number, delay = 0) => {
    sc.set(`j${j}`, { hide: false, delay });
    sc.set(`tk${j}`, { hide: false, delay });
    sc.set(`tl${j}`, { hide: false, delay });
  };
  const hideJ = (j: number) => {
    sc.set(`j${j}`, { hide: true });
    sc.set(`tk${j}`, { hide: true });
    sc.set(`tl${j}`, { hide: true });
  };
  const at: Partial<JumpsAt> = {};
  const g = o.groups;
  // Round 2, L11 (13A: the first number is the groups): in a "how many groups" story the jumps are the
  // groups, so a fact is written jumps first ("7 × 6 = 42": 7 bags of 6) and said "7 jumps of 6".
  const fx = (k: number) => (g ? `${k} × ${d}` : `${d} × ${k}`);
  const fs = (k: number) => (g ? `${k} ${k === 1 ? "jump" : "jumps"} of ${d}: ${k} × ${d}` : `${d} × ${k}`);
  at.start = sc.snap(
    // Round 2, E2-07: the groups tab names its things ("47 stickers. Put 6 in each bag.").
    g ? `${n} ${g.many}. Put ${d} ${g.prep} each ${g.box}. Each jump is one ${g.box} of ${d}.` : `${n} ÷ ${d}. Share ${n} into ${d} equal groups. Each jump is one round: 1 for each of the ${d} groups.`,
    { beats: 2.4, work: `${n} ÷ ${d}` }
  );
  // Round 1, C1-04: there is always a smaller fact first (1 jump when the answer is 2 or 3).
  const small = q >= 4 ? Math.max(2, q - 2) : 1;
  for (let j = 1; j <= small; j++) show(j, (j - 1) * 260);
  sc.set("cap", { node: <>{fx(small)} = {small * d} fits</> });
  at.small = sc.snap(`Use a fact you know. ${fs(small)} = ${small * d}. That fits.`, { beats: 1.4 + small * 0.26, work: `${fx(small)} = ${small * d} fits` });
  for (let j = small + 1; j <= q; j++) show(j, (j - small - 1) * 260);
  sc.set("cap", { node: <>{fx(q)} = {q * d} fits</> });
  at.fits = sc.snap(`Try a bigger fact. ${fs(q)} = ${q * d}. That fits too.`, { beats: 1.6 + (q - small) * 0.26, work: `${fx(q)} = ${q * d} fits` });
  show(q + 1);
  sc.set("cap", { node: <Red>{fx(q + 1)} = {over} is too many</Red> });
  at.tooMany = sc.snap(`${fs(q + 1)} = ${over}. That is too many. ${over} is past ${n}.`, { beats: 2.2, work: <Red>{fx(q + 1)} = {over} is too many</Red> });
  hideJ(q + 1);
  sc.set("leftBar", { hide: r === 0, ring: r > 0 });
  // Round 3, C3-05: at 0 left over the caption says it; no second label on the line.
  sc.set("leftL", { node: r === 0 ? "" : <Vi>{r} left</Vi> });
  sc.set("cap", { node: <>{n} − {q * d} = <Vi>{r}</Vi></> });
  at.left = sc.snap(g ? `So ${q} jumps: ${q} ${q === 1 ? g.box : g.boxes}. ${n} − ${q * d} = ${r} left.` : `So ${q} jumps: ${q} in each group. ${n} − ${q * d} = ${r} left.`, { beats: 2, work: <>{n} − {q * d} = <Vi>{r} left</Vi></> });
  sc.set("leftL", { node: r === 0 ? "" : <Vi>{r} left over</Vi> });
  // Round 4 (Mr. Lee 2026-12-12): at 0 the answer is just "45 ÷ 5 = 9".
  sc.set("cap", { node: r ? <>{n} ÷ {d} = {q} with <Vi>{r} left over</Vi></> : <>{n} ÷ {d} = {q}</> });
  at.answer = sc.snap(
    r === 0
      ? `Nothing is left over. ${n} ÷ ${d} = ${q}.`
      : g
        ? `${r} is less than ${d}. That is not enough for another ${g.box}. ${n} ÷ ${d} = ${q} with ${r} left over.`
        : `${r} is less than ${d}. There is not enough to give every group one more. ${n} ÷ ${d} = ${q} with ${r} left over.`,
    { beats: 2.4, work: r ? <>{n} ÷ {d} = {q} with <Vi>{r} left over</Vi></> : <>{n} ÷ {d} = {q}</> }
  );
  if (o.teach) {
    sc.set("leftL", { node: <Vi>the remainder</Vi> });
    sc.set("cap", { node: <>{n} ÷ {d} = {q} <Vi>R {r}</Vi></> });
    at.short = sc.snap(`The number left over is the remainder. Write it with R: ${n} ÷ ${d} = ${rText(q, r)}.`, {
      speak: `The number left over is the remainder. Write it with R: ${n} divided by ${d} equals ${q} remainder ${r}.`,
      beats: 2.2,
      work: <>{n} ÷ {d} = {q} <Vi>R {r}</Vi></>,
    });
  }
  // Round 3, E3-01: no "+ 0" at 0 left over.
  sc.set("cap", { node: <span style={{ color: palette.good }}>Check: {fx(q)}{r ? ` + ${r}` : ""} = {n}</span> });
  at.check = sc.snap(r ? `Check: ${fx(q)} + ${r} = ${n}. We get back to ${n}.` : `Check: ${fx(q)} = ${n}. Nothing is left over. We get back to ${n}.`, { beats: 2, work: r ? <>{fx(q)} + <Vi>{r}</Vi> = {n}</> : <>{fx(q)} = {n}</> });
  return { frames: sc.frames, at: at as JumpsAt };
}

// ============================================================================
// Unit 2: tens rods and ones cubes on plates
// ============================================================================

const plate = (w: number, h: number) => <div style={{ width: w, height: h, borderRadius: 14, background: palette.grid, border: `2px solid ${palette.line}`, boxSizing: "border-box" }} />;

export interface PlatesAt {
  start: number;
  ba: number;
  shareT: number;
  leftT: number;
  breakT: number;
  shareO: number;
  leftO: number;
  combine: number;
}

/** n ÷ d (2-digit n, d ≤ tens): share the tens onto d plates, break the tens left, share the ones. */
export function platesFrames(n: number, d: number): { frames: Frame[]; at: PlatesAt } {
  const T = Math.floor(n / 10);
  const O = n % 10;
  const qT = Math.floor(T / d);
  const lT = T - qT * d;
  const ones = lT * 10 + O;
  const qO = Math.floor(ones / d);
  const lO = ones - qO * d;
  // Round 1, C1-12: a plate is wide enough for its rods and a row of 5 ones.
  const PW = Math.max(108, 8 + qT * 11 + 6 + 5 * 12 + 6);
  const PH = 72;
  const perRow = Math.min(d, 5);
  const W = Math.max(440, perRow * (PW + 10) + 20);
  const top = 112;
  const rowsP = Math.ceil(d / 5);
  const H = top + rowsP * (PH + 14) + 40;
  const sc = new Scene(W, H);
  const pX = (g: number) => 10 + (g % 5) * (PW + 10) + (W - 20 - perRow * (PW + 10)) / 2;
  const pY = (g: number) => top + Math.floor(g / 5) * (PH + 14);
  for (let g = 0; g < d; g++) sc.txt(`pl${g}`, pX(g) + PW / 2, pY(g), plate(PW, PH), { w: PW });
  // The pile: tens rods (blue) then ones cubes (orange), rows of 5.
  const pileX = 20;
  for (let j = 0; j < T; j++) sc.put({ id: `t${j}`, k: "stick", x: pileX + j * 11 + (j >= 5 ? 6 : 0), y: 34, w: 7, h: 50, c: BLUE });
  const oX = pileX + T * 11 + 30;
  // Round 1, C1-12: every ones cube in the pile (the ones, then the broken tens) has one spot: blocks
  // of 10 (2 rows of 5), 3 blocks to a row, so nothing overlaps and the pile stays above the plates.
  const oneSpot = (idx: number) => {
    const b = Math.floor(idx / 10);
    const i = idx % 10;
    return { x: oX + (b % 3) * 68 + (i % 5) * 12, y: 36 + Math.floor(b / 3) * 30 + Math.floor(i / 5) * 12 };
  };
  for (let j = 0; j < O; j++) sc.put({ id: `o${j}`, k: "cube", ...oneSpot(j), w: 10, h: 10, c: ORANGE });
  sc.txt("tot", 30, 6, <b>{n}</b>, { size: 17 });
  sc.txt("eq", W / 2, H - 30, "", { size: 19, w: W - 20 });
  const at: Partial<PlatesAt> = {};
  at.start = sc.snap(`${n} ÷ ${d}. Share ${n} blocks equally onto ${d} plates.`, { work: `${n} ÷ ${d}` });
  for (let j = 0; j < T; j++) sc.set(`t${j}`, { ring: true });
  for (let j = 0; j < O; j++) sc.set(`o${j}`, { ring: true });
  at.ba = sc.snap(pv(`Break apart. ${n} = ${placeW(1, T)} + ${placeW(0, O)}.`), { work: pv(`${n} = ${placeW(1, T)} + ${placeW(0, O)}`) });
  // Share the tens: rod k goes to plate k % d.
  for (let j = 0; j < qT * d; j++) {
    const g = j % d;
    const i = Math.floor(j / d);
    sc.set(`t${j}`, { x: pX(g) + 8 + i * 11, y: pY(g) + 10, delay: j * 160 });
  }
  at.shareT = sc.snap(pv(`Step 1. Share the tens. ${placeW(1, T)} ÷ ${d}. Use the fact ${T} ÷ ${d}: each plate gets ${placeW(1, qT)}.`), { beats: 2 + qT * d * 0.16, work: pv(`${placeW(1, T)} ÷ ${d} = ${placeW(1, qT)}`) });
  for (let j = qT * d; j < T; j++) sc.set(`t${j}`, { ring: true, c: VIOLET });
  at.leftT = sc.snap(pv(`${lT === 0 ? "0 tens are" : lT === 1 ? "1 ten is" : `${lT} tens are`} left over. ${placeW(1, T)} ÷ ${d} = ${placeW(1, qT)} with ${placeW(1, lT)} left over.`, { tens: "a" }), {
    beats: 1.8,
    work: pv(`${placeW(1, T)} ÷ ${d} = ${placeW(1, qT)} with ${placeW(1, lT)} left over`),
  });
  // Break the tens left: each rod becomes 10 violet cubes next to the ones.
  const extra: string[] = [];
  for (let j = qT * d; j < T; j++) {
    sc.set(`t${j}`, { hide: true });
    for (let c = 0; c < 10; c++) {
      const id = `b${j}_${c}`;
      const idx = O + extra.length;
      sc.put({ id, k: "cube", ...oneSpot(idx), w: 10, h: 10, c: VIOLET, delay: 300 });
      extra.push(id);
    }
  }
  at.breakT = sc.snap(
    lT === 0 ? pv(`Step 2. Break the tens left over. 0 tens + ${placeW(0, O)} = ${placeW(0, ones)}. Nothing to break.`) : pv(`Step 2. Break the ${placeWord(1, lT)} left over. ${placeW(1, 1)} = 10 ones. ${placeW(1, lT)} + ${placeW(0, O)} = ${placeW(0, ones)}.`, { tens: "c" }),
    { beats: 2.4, work: pv(`${placeW(1, lT)} + ${placeW(0, O)} = ${placeW(0, ones)}`) }
  );
  const allOnes = [...Array.from({ length: O }, (_, j) => `o${j}`), ...extra];
  for (let j = 0; j < qO * d; j++) {
    const g = j % d;
    const i = Math.floor(j / d);
    sc.set(allOnes[j], { x: pX(g) + 8 + qT * 11 + 6 + (i % 5) * 12, y: pY(g) + 14 + Math.floor(i / 5) * 12, delay: j * 110 });
  }
  at.shareO = sc.snap(pv(`Step 3. Share the ones. ${placeW(0, ones)} ÷ ${d}. ${d} × ${qO} = ${qO * d}, so each plate gets ${placeW(0, qO)}.`), { beats: 2 + qO * d * 0.11, work: pv(`${placeW(0, ones)} ÷ ${d} = ${placeW(0, qO)}`) });
  for (let j = qO * d; j < allOnes.length; j++) sc.set(allOnes[j], { ring: true, c: VIOLET });
  sc.txt("remL", oX + 30, 12, lO ? <Vi>left over</Vi> : "", { size: 14, w: 90 });
  at.leftO = sc.snap(pv(`${lO === 1 ? "1 one is" : `${lO} ones are`} left over. ${placeW(0, ones)} ÷ ${d} = ${placeW(0, qO)} with ${placeW(0, lO)} left over.`), { beats: 1.8, work: pv(`${placeW(0, ones)} ÷ ${d} = ${placeW(0, qO)} with ${placeW(0, lO)} left over`) });
  const q = qT * 10 + qO;
  // Round 4 (Mr. Lee 2026-12-12; reverses round 1's E1-20): never "R 0". At 0: "72 ÷ 3 = 24".
  const leftW = lO ? `, ${lO} left over` : ". Nothing is left over";
  sc.set("eq", { node: <>{n} ÷ {d} = {q}<RVi r={lO} /></> });
  at.combine = sc.snap(pv(`Step 4. Combine. ${placeW(1, qT)} + ${placeW(0, qO)} = ${q} in each group${leftW}. ${n} ÷ ${d} = ${rText(q, lO)}.`), {
    speak: `Step 4. Combine. ${placeW(1, qT)} + ${placeW(0, qO)} = ${q} in each group${leftW}. ${n} divided by ${d} equals ${rSay(q, lO)}.`,
    beats: 2.4,
    work: pv(`${placeW(1, qT)} + ${placeW(0, qO)} = ${q} in each group${lO ? `, ${lO} left over` : ""}`),
  });
  return { frames: sc.frames, at: at as PlatesAt };
}

/** 7 ÷ 3 helps with 7 tens ÷ 3: cubes onto plates, then rods onto plates (Unit 2 Watch, left side). */
export function factTensFrames(t: number, d: number): { frames: Frame[]; at: { ones: number; onesLeft: number; tens: number; tensLeft: number; same: number } } {
  const q = Math.floor(t / d);
  const l = t - q * d;
  const PW = 100;
  const W = Math.max(420, d * (PW + 10) + 20);
  const sc = new Scene(W, 236);
  const pX = (g: number) => 10 + g * (PW + 10) + (W - 20 - d * (PW + 10)) / 2;
  for (let g = 0; g < d; g++) sc.txt(`pl${g}`, pX(g) + PW / 2, 100, plate(PW, 70), { w: PW });
  for (let j = 0; j < t; j++) sc.put({ id: `o${j}`, k: "cube", x: 30 + j * 16, y: 40, w: 12, h: 12, c: ORANGE });
  sc.txt("eq", W / 2, 196, "", { size: 19, w: W - 20 });
  const at = { ones: 0, onesLeft: 0, tens: 0, tensLeft: 0, same: 0 };
  sc.snap(`A fact you know: ${t} ÷ ${d}. Share ${t} ones onto ${d} plates.`, { work: `${t} ÷ ${d}` });
  for (let j = 0; j < q * d; j++) sc.set(`o${j}`, { x: pX(j % d) + 20 + Math.floor(j / d) * 16, y: 128, delay: j * 160 });
  at.ones = sc.snap(`Each plate gets ${q}.`, { beats: 1.6 + q * d * 0.16, work: `${d} × ${q} = ${q * d} used` });
  for (let j = q * d; j < t; j++) sc.set(`o${j}`, { c: VIOLET, ring: true });
  sc.set("eq", { node: <>{t} ÷ {d} = {q} with <Vi>{l} left over</Vi></> });
  at.onesLeft = sc.snap(`${l} ${l === 1 ? "is" : "are"} left over. ${t} ÷ ${d} = ${q} with ${l} left over.`, { beats: 2, work: <>{t} ÷ {d} = {q} with <Vi>{l} left over</Vi></> });
  for (let j = 0; j < t; j++) sc.drop(`o${j}`);
  for (let j = 0; j < t; j++) sc.put({ id: `t${j}`, k: "stick", x: 30 + j * 12 + (j >= 5 ? 6 : 0), y: 30, w: 7, h: 50, c: BLUE });
  sc.set("eq", { node: pv(`${placeW(1, t)} ÷ ${d}`) });
  sc.snap(pv(`Now ${placeW(1, t)}. Share ${placeW(1, t)} onto ${d} plates.`), { work: pv(`${placeW(1, t)} ÷ ${d}`) });
  for (let j = 0; j < q * d; j++) sc.set(`t${j}`, { x: pX(j % d) + 20 + Math.floor(j / d) * 12, y: 110, delay: j * 160 });
  at.tens = sc.snap(pv(`The same fact. Each plate gets ${placeW(1, q)}.`), { beats: 1.8 + q * d * 0.16, work: pv(`${d} × ${placeW(1, q)} = ${placeW(1, q * d)} used`) });
  for (let j = q * d; j < t; j++) sc.set(`t${j}`, { c: VIOLET, ring: true });
  sc.set("eq", { node: pv(`${placeW(1, t)} ÷ ${d} = ${placeW(1, q)} with ${placeW(1, l)} left over`) });
  at.tensLeft = sc.snap(pv(`${l === 1 ? "1 ten is" : `${l} tens are`} left over. ${placeW(1, t)} ÷ ${d} = ${placeW(1, q)} with ${placeW(1, l)} left over.`), { beats: 2, work: pv(`${placeW(1, t)} ÷ ${d} = ${placeW(1, q)} with ${placeW(1, l)} left over`) });
  at.same = sc.snap(pv(`So the fact ${t} ÷ ${d} helps with ${placeW(1, t)} ÷ ${d}. The same numbers, but tens.`), { beats: 2.2, work: pv(`${t} ÷ ${d} and ${placeW(1, t)} ÷ ${d}: the same fact`) });
  return { frames: sc.frames, at };
}

/**
 * Check by multiplying: the d plates of q become d rows (Unit 2 Watch tab; round 2, C2-06: the right
 * claims of Units 2 and 3 are checked over it; round 3, C3-01 / C3-07: Unit 1 stories and Zoe's right
 * claims too). A 1- or 2-digit row is drawn as rods and cubes; a 3-digit row (Units 3 and 5) as its
 * number, multiplied place by place. `tens` / `ones`: the first and last multiply frame.
 * `groupsFirst` (Unit 1 "how many groups" stories, L11): the q groups of d are the rows ("3 × 6": 3 bags
 * of 6); otherwise d rows of q. At R 0 the last frame has no add step (round 3, E3-01).
 */
export function checkRowsFrames(n: number, dv: number, o: { groupsFirst?: boolean } = {}): { frames: Frame[]; at: { rows: number; tens: number; ones: number; sum: number; same: number } } {
  const qq = Math.floor(n / dv);
  const r = n % dv;
  /** G rows of E. */
  const [G, E] = o.groupsFirst ? [qq, dv] : [dv, qq];
  const P = G * E;
  const ROW = 30;
  const sc = new Scene(440, 40 + G * ROW + 80);
  const big = E >= 100;
  const ed = digitsOf(E);
  for (let g = 0; g < G; g++) {
    if (big) {
      sc.txt(`lb${g}`, 120, 34 + g * ROW, <span>{[...ed].reverse().map((v, j) => <Col key={j} k={ed.length - 1 - j}>{v}</Col>)}</span>, { size: 18 });
      continue;
    }
    const eT = Math.floor(E / 10);
    const eO = E % 10;
    for (let j = 0; j < eT; j++) sc.put({ id: `t${g}_${j}`, k: "stick", x: 60 + j * 11, y: 30 + g * ROW, w: 7, h: 24, c: BLUE });
    for (let j = 0; j < eO; j++) sc.put({ id: `o${g}_${j}`, k: "cube", x: 60 + eT * 11 + 14 + j * 12 + (j >= 5 ? 4 : 0), y: 37 + g * ROW, w: 10, h: 10, c: ORANGE });
    sc.txt(`lb${g}`, 28, 34 + g * ROW, String(E), { size: 15 });
  }
  const yS = 40 + G * ROW + 10;
  sc.txt("sum", 220, yS, "", { size: 19, w: 420 });
  const at = { rows: 0, tens: 0, ones: 0, sum: 0, same: 0 };
  sc.set("sum", { node: `${G} groups of ${E} = ${G} × ${E}` });
  at.rows = sc.snap(`Check by multiplying. The ${G} groups of ${E} make ${G} rows of ${E}. ${G} groups of ${E} is ${G} × ${E}.`, { beats: 2.2, work: `${G} groups of ${E} = ${G} × ${E}` });
  // Multiply each place (biggest first; a 0 digit is skipped), then add the parts.
  // Round 3, C3-01: a one-digit row (Unit 1) is one times fact, not a place.
  const fact = ed.length === 1;
  const parts: number[] = [];
  const steps: number[] = [];
  for (let k = ed.length - 1; k >= 0; k--) {
    const v = ed[k];
    if (v === 0) continue;
    if (!big) for (let g = 0; g < G; g++) for (let j = 0; j < (k === 1 ? Math.floor(E / 10) : E % 10); j++) sc.set(k === 1 ? `t${g}_${j}` : `o${g}_${j}`, { ring: true });
    else for (let g = 0; g < G; g++) sc.set(`lb${g}`, { ring: true });
    parts.push(G * v * 10 ** k);
    if (fact) {
      sc.set("sum", { node: `${G} × ${E} = ${P}` });
      steps.push(sc.snap(`Use the times fact. ${G} × ${E} = ${P}.`, { work: `${G} × ${E} = ${P}` }));
    } else {
      sc.set("sum", { node: pv(`${G} × ${placeW(k, v)} = ${placeW(k, G * v)}`) });
      steps.push(sc.snap(pv(`Multiply the ${placesOf(k)}. ${G} × ${placeW(k, v)} = ${placeW(k, G * v)}.`), { work: pv(`${G} × ${placeW(k, v)} = ${placeW(k, G * v)}`) }));
    }
  }
  at.tens = steps[0];
  at.ones = steps[steps.length - 1];
  const addUp = parts.length > 1 ? `${parts.join(" + ")} = ${P}. ` : "";
  sc.set("sum", { node: parts.length > 1 ? <>{parts.join(" + ")} = {P}</> : <>{G} × {E} = {P}</> });
  at.sum = sc.snap(`${addUp}So ${G} × ${E} = ${P}.`, { work: `${G} × ${E} = ${P}` });
  // Round 1, E1-19: no equation as the subject of a sentence. Round 3, E3-01: at R 0, "Nothing is left over."
  if (r === 0) {
    sc.set("sum", { node: <>{G} × {E} = {n} ✓</> });
    at.same = sc.snap(`Nothing is left over. We get back to ${n}. So ${n} ÷ ${dv} = ${qq}. It is right.`, {
      speak: `Nothing is left over. We get back to ${n}. So ${n} divided by ${dv} equals ${qq}. It is right.`,
      beats: 2.4,
      work: <>{G} × {E} = {n}</>,
    });
  } else {
    sc.set("sum", { node: <>{G} × {E} + <Vi>{r}</Vi> = {n} ✓</> });
    at.same = sc.snap(`Add the remainder: ${G} × ${E} + ${r} = ${n}. We get back to ${n}. So ${n} ÷ ${dv} = ${rText(qq, r)}. It is right.`, {
      speak: `Add the remainder. ${G} times ${E} plus ${r} equals ${n}. We get back to ${n}. So ${n} divided by ${dv} equals ${qq} remainder ${r}. It is right.`,
      beats: 2.4,
      work: <>{G} × {E} + <Vi>{r}</Vi> = {n}</>,
    });
  }
  return { frames: sc.frames, at };
}

// ============================================================================
// Unit 3: a place mat with one row per group
// ============================================================================

export interface MatAt {
  start: number;
  /** "Are there enough hundreds to put 1 in each group?" (3 digits). */
  enough?: number;
  ba: number;
  share: number[];
  brk: number[];
  combine: number;
}

/** The place mat for n ÷ d: a column per place, a row per group; each Share fills a column, each Break moves what is left to the next place. */
export function matFrames(n: number, d: number, o: { enough?: boolean } = {}): { frames: Frame[]; at: MatAt } {
  const { places, quo, rem } = shareWork(n, d);
  const N = places.length;
  const CW = 104;
  const X0 = 74;
  const colX = (k: number) => X0 + (N - 1 - k) * CW;
  const RY = 26;
  const top = 74;
  const H = top + d * RY + 70;
  const W = Math.max(440, X0 + N * CW + 10);
  const sc = new Scene(W, H);
  for (let k = N - 1; k >= 0; k--) {
    sc.txt(`bg${k}`, colX(k) + (CW - 8) / 2, 22, <div style={{ width: CW - 8, height: top - 22 + d * RY + 26, border: `2px solid ${pc(k)}`, borderRadius: 10, boxSizing: "border-box" }} />, { w: CW - 8 });
    sc.txt(`hd${k}`, colX(k) + (CW - 8) / 2, 2, <Col k={k}>{PLACES[k][1]}</Col>, { size: 14 });
    sc.txt(`sh${k}`, colX(k) + (CW - 8) / 2, 34, "", { size: 24, hide: true });
    for (let g = 0; g < d; g++) sc.txt(`e${k}_${g}`, colX(k) + (CW - 8) / 2, top + g * RY, "", { size: 18, hide: true });
    sc.txt(`lf${k}`, colX(k) + (CW - 8) / 2, top + d * RY + 2, "", { size: 13, w: CW - 10, hide: true });
  }
  sc.txt("toshare", 36, 40, <span style={{ color: palette.muted }}>to share</span>, { size: 12 });
  for (let g = 0; g < d; g++) sc.txt(`gl${g}`, 36, top + g * RY + 2, <span style={{ color: palette.muted }}>group {g + 1}</span>, { size: 12 });
  sc.txt("eq", W / 2, H - 30, "", { size: 20, w: W - 20 });
  const at: Partial<MatAt> = { share: [], brk: [] };
  at.start = sc.snap(`${n} ÷ ${d}. Share ${fmtN(n)} into ${d} equal groups, one place at a time.`, { work: `${fmtN(n)} ÷ ${d}` });
  const ds = digitsOf(n);
  for (let k = N - 1; k >= 0; k--) sc.set(`sh${k}`, { hide: false, node: <Col k={k}>{ds[k]}</Col>, delay: (N - 1 - k) * 400 });
  const terms = ds.map((v, k) => placeW(k, v)).reverse();
  at.ba = sc.snap(pv(`Break apart. ${fmtN(n)} = ${terms.join(" + ")}.`), { beats: 1.4 + N * 0.4, work: pv(`${fmtN(n)} = ${terms.join(" + ")}`) });
  let s = 1;
  if (o.enough && N >= 3) {
    const top0 = places[0];
    sc.set(`sh${top0.k}`, { ring: true });
    const yes = top0.cur >= d;
    at.enough = sc.snap(
      pv(`Are there enough ${placesOf(top0.k)} to put 1 in each of the ${d} groups? ${placeW(top0.k, top0.cur)}, ${d} groups. ${yes ? "Yes." : "No."}`),
      { beats: 2.4, work: pv(`${placeW(top0.k, top0.cur)} for ${d} groups: ${yes ? "yes, enough" : "no, not enough"}`) }
    );
  }
  places.forEach((p, i) => {
    const pl = placesOf(p.k);
    for (let g = 0; g < d; g++) sc.set(`e${p.k}_${g}`, { hide: false, node: <Col k={p.k}>{p.q}</Col>, delay: 200 + g * 140 });
    sc.set(`lf${p.k}`, { hide: false, node: <Vi>{p.left} left over</Vi>, delay: 400 + d * 140 });
    // Round 2, E2-02: one wording for a place that doesn't share ("1 ten is not enough for 4 groups.").
    const wont = p.q === 0 ? (p.cur === 0 ? ` There are 0 ${pl}.` : ` ${placeW(p.k, p.cur)} ${p.cur === 1 ? "is" : "are"} not enough for ${d} groups.`) : "";
    at.share!.push(
      sc.snap(pv(`Step ${s++}. Share the ${pl}.${wont} ${placeW(p.k, p.cur)} ÷ ${d} = ${placeW(p.k, p.q)} with ${placeW(p.k, p.left)} left over.${p.q === 0 && i > 0 ? " Keep the 0." : ""}`), {
        beats: 2.4 + d * 0.14,
        work: pv(`${placeW(p.k, p.cur)} ÷ ${d} = ${placeW(p.k, p.q)} with ${placeW(p.k, p.left)} left over`),
      })
    );
    if (p.next !== undefined) {
      const k2 = p.k - 1;
      sc.set(`lf${p.k}`, { hide: true });
      sc.set(`sh${k2}`, { node: <Col k={k2}>{p.next}</Col>, ring: true, delay: 500 });
      // What was here moved on: crossed out.
      sc.set(`sh${p.k}`, { ring: false, node: <span style={{ color: palette.muted, textDecoration: "line-through" }}>{p.cur}</span> });
      at.brk!.push(
        sc.snap(pv(`Step ${s++}. Break the ${placeWord(p.k, p.left)} left over. ${placeW(p.k, 1)} = 10 ${PLACES[k2][1]}. ${placeW(p.k, p.left)} + ${placeW(k2, p.nextDigit!)} = ${placeW(k2, p.next)}.`, { [p.k === 1 ? "tens" : p.k === 2 ? "hundreds" : "thousands"]: "c" } as Record<string, "c">), {
          beats: 2.4,
          work: pv(`${placeW(p.k, p.left)} + ${placeW(k2, p.nextDigit!)} = ${placeW(k2, p.next)}`),
        })
      );
    }
  });
  const cterms = places.map((p) => placeW(p.k, p.q)).join(" + ");
  // Round 4 (Mr. Lee 2026-12-12): never "R 0".
  sc.set("eq", { node: <>{fmtN(n)} ÷ {d} = {quo}<RVi r={rem} /></> });
  at.combine = sc.snap(pv(`Step ${s}. Combine. ${cterms} = ${quo} in each group${rem ? `, ${rem} left over` : ". Nothing is left over"}.`), { beats: 2.4, work: pv(`${cterms} = ${quo} in each group${rem ? `, ${rem} left over` : ""}`) });
  return { frames: sc.frames, at: at as MatAt };
}


// ============================================================================
// Unit 4: the box (groups you know)
// ============================================================================

export interface BoxAt {
  start: number;
  /** Round 2, C2-05: "4 × 40 = 160 is too many." alone (Lee's pick that does not fit). */
  over?: number;
  /** "4 × 30 = 120 fits. 4 × 40 = 160 is too many." */
  tryIt?: number;
  part: number[];
  left: number[];
  sum: number;
}

/**
 * The box for n ÷ d: d tall, n inside, the top unknown. Each pick of groups (`parts`, default the
 * biggest tens number that fits each time) fills a part; what is left stays dashed. `tryIt`: show the
 * first pick being found ("4 × 30 fits … 4 × 40 is too many").
 */
export function boxFrames(n: number, d: number, o: { parts?: number[]; tryIt?: boolean; small?: boolean; over?: number } = {}): { frames: Frame[]; at: BoxAt } {
  const parts = o.parts ?? bestParts(n, d);
  const q = Math.floor(n / d);
  const r = n % d;
  const W = 460;
  const X0 = 56;
  const Y0 = 52;
  const BH = 96;
  const full = W - X0 - 24;
  const sc = new Scene(W, Y0 + BH + 96);
  sc.txt("side", X0 - 22, Y0 + BH / 2 - 12, <b>{d}</b>, { size: 22 });
  sc.txt("inside", W / 2, 6, <span style={{ color: palette.muted }}>{n} inside. How long is the top?</span>, { size: 14, w: 300 });
  // Part widths: each part at least 46 px, the rest in proportion to its value.
  const minW = 46;
  const free = full - minW * (parts.length + (r ? 1 : 0));
  const wOf = (p: number) => minW + Math.max(0, (free * p) / Math.max(q, 1));
  let x = X0;
  const xs: number[] = [];
  parts.forEach((p, i) => {
    xs.push(x);
    const w = wOf(p);
    const tone = p >= 10 ? (p >= 100 ? 2 : 1) : 0;
    sc.put({ id: `bx${i}`, k: "cube", x, y: Y0, w, h: BH, c: PSOFT[tone], hide: true });
    sc.txt(`bt${i}`, x + w / 2, Y0 - 22, <Col k={tone}>{p}</Col>, { size: 17, hide: true });
    sc.txt(`bv${i}`, x + w / 2, Y0 + BH / 2 - 10, <span>{d * p}</span>, { size: w < 60 ? 14 : 17, hide: true });
    x += w;
  });
  // What is left: one dashed part that shrinks as parts fill in.
  sc.put({ id: "lft", k: "slot", x: X0, y: Y0, w: full, h: BH, c: palette.muted });
  sc.txt("lftT", X0 + full / 2, Y0 + BH / 2 - 10, <span style={{ color: palette.muted }}>{n} left</span>, { size: 15, w: 120 });
  sc.txt("sum", W / 2, Y0 + BH + 30, "", { size: 19, w: W - 20 });
  const at: Partial<BoxAt> = { part: [], left: [] };
  at.start = sc.snap(`${n} ÷ ${d}. A box ${d} tall with ${n} inside. How long is the top?`, { work: `${d} × ☐ = ${n}` });
  if (o.over !== undefined) {
    // Round 2, C2-05: only the pick that is too many (no pick that fits is shown).
    sc.set("lft", { ring: true });
    sc.set("sum", { node: <Red>{d} × {o.over} = {d * o.over} is too many.</Red> });
    at.over = sc.snap(`${d} × ${o.over} = ${d * o.over}. ${d * o.over} is more than ${n}. That is too many.`, { beats: 2.4, work: <Red>{d} × {o.over} = {d * o.over} is too many</Red> });
    sc.set("sum", { node: "" });
  }
  if (o.tryIt) {
    // Round 1, E1-30: say the pick that fits, then the next tens number ("too many", as in Units 1 and 5).
    const p0 = parts[0];
    const unit = p0 >= 100 ? 100 : p0 >= 10 ? 10 : 1;
    const big = p0 + unit;
    sc.set("sum", { node: <>{d} × {p0} = {d * p0} fits. <Red>{d} × {big} = {d * big} is too many.</Red></> });
    at.tryIt = sc.snap(`Use a fact you know. ${d} × ${p0} = ${d * p0} fits. ${d} × ${big} = ${d * big} is too many.`, { beats: 2.6, work: <>{d} × {big} = {d * big} is too many</> });
  }
  let left = n;
  parts.forEach((p, i) => {
    sc.set(`bx${i}`, { hide: false, ring: true });
    sc.set(`bt${i}`, { hide: false, delay: 200 });
    sc.set(`bv${i}`, { hide: false, delay: 300 });
    const rest = full - (xs[i] + wOf(p) - X0);
    sc.set("lft", { x: xs[i] + wOf(p), w: Math.max(0, rest), hide: rest < 4 });
    sc.set("lftT", { x: xs[i] + wOf(p) + Math.max(0, rest) / 2, hide: true });
    sc.set("sum", { node: <Col k={p >= 10 ? 1 : 0}>{d} × {p} = {d * p}</Col> });
    at.part!.push(sc.snap(`${i === 0 ? "Pick" : "Next, pick"} ${d} × ${p} = ${d * p}.`, { beats: 1.8, work: <Col k={p >= 10 ? 1 : 0}>{d} × {p} = {d * p}</Col> }));
    const was = left;
    left -= d * p;
    sc.set("lftT", { hide: rest < 4, node: <span style={{ color: palette.muted }}>{left} left</span> });
    sc.set("sum", { node: <>{was} − {d * p} = <Vi>{left} left</Vi></> });
    at.left!.push(
      sc.snap(left < d ? (left === 0 ? `${was} − ${d * p} = 0. Nothing left.` : `${was} − ${d * p} = ${left} left. ${left} is less than ${d}, so it is left over.`) : `${was} − ${d * p} = ${left} left.`, {
        beats: 1.8,
        work: <>{was} − {d * p} = <Vi>{left} left</Vi></>,
      })
    );
  });
  sc.set("sum", { node: <>{parts.join(" + ")} = {q}<RVi r={r} /></> });
  at.sum = sc.snap(`Add the parts on top. ${parts.join(" + ")} = ${q}. So ${n} ÷ ${d} = ${rText(q, r)}.${o.small ? " Same answer. The biggest tens number that fits makes fewer parts." : ""}`, {
    speak: `Add the parts on top. ${parts.join(" plus ")} equals ${q}. So ${n} divided by ${d} equals ${rSay(q, r)}.${o.small ? " Same answer. The biggest tens number that fits makes fewer parts." : ""}`,
    beats: 2.6,
    work: <>{parts.join(" + ")} = {q}</>,
  });
  return { frames: sc.frames, at: at as BoxAt };
}

// ============================================================================
// Unit 5: the bracket (the short way)
// ============================================================================

export interface BracketAt {
  start: number;
  q: number[];
  p: number[];
  r: number[];
  answer: number;
  /** Round 3, C3-03: a caption-only frame that checks a claim by multiplying (with `check`). */
  claim?: number;
  /**
   * Round 4 review, C4-06: with `hints`, a frame before each digit on top that asks "31 tens ÷ 7 = ?"
   * (the first-miss picture of a top box; the Watch has no such frames).
   */
  hint?: number[];
  /** The ids of the number being shared in each cycle (the dividend digits, then the row brought down). */
  curIds: string[][];
}

/** n ÷ d written the short way, a row at a time (each row says its written line). */
export function bracketFrames(n: number, d: number, o: { intro?: string; zeroSay?: Record<number, ReactNode>; check?: { said: number; r: number }; hints?: boolean } = {}): { frames: Frame[]; at: BracketAt } {
  const { ds, cycles, quo, rem } = longDiv(n, d);
  const N = ds.length;
  const CW = 30;
  const X0 = 70;
  const Y0 = 62;
  const RH = 30;
  const cx = (i: number) => X0 + i * CW + CW / 2;
  const H = Y0 + 20 + cycles.length * 2 * RH + 60;
  const W = 460;
  const sc = new Scene(W, H);
  sc.txt("dv", X0 - 22, Y0, <b>{d}</b>, { size: 24 });
  sc.put({ id: "bar", k: "line", x: X0 - 4, y: Y0 - 6, w: N * CW + 10 });
  sc.put({ id: "side", k: "tick", x: X0 - 4, y: Y0 - 6, h: 34 });
  ds.forEach((v, i) => sc.txt(`n${i}`, cx(i), Y0, <Col k={N - 1 - i}>{v}</Col>, { size: 24 }));
  const yP = (c: number) => Y0 + 34 + c * 2 * RH;
  const yR = (c: number) => yP(c) + RH;
  sc.txt("cap", W / 2, H - 34, "", { size: 18, w: W - 20 });
  const at: BracketAt = { start: 0, q: [], p: [], r: [], answer: 0, curIds: [], hint: o.hints ? [] : undefined };
  at.start = sc.snap(o.intro ?? `${fmtN(n)} ÷ ${d} on the bracket.`, { work: `${fmtN(n)} ÷ ${d}` });
  if (o.check) {
    // Round 3, C3-03: why a claim is right or wrong, as a caption only (the bracket stays empty). It never
    // prints d × q alone (a right claim's last box asks it) and never prints a follow-up box's answer.
    const { said, r } = o.check;
    const got = d * said + r;
    const lhs = r === 0 ? `${d} × ${said}` : `${d} × ${said} + ${r}`;
    const verdict = got === n ? `We get back to ${fmtN(n)}.` : `${fmtN(got)} is not ${fmtN(n)}.`;
    sc.set("cap", { node: <span style={{ color: got === n ? palette.good : palette.bad }}>Check: {lhs} = {fmtN(got)}</span> });
    at.claim = sc.snap(`Check by multiplying: ${lhs} = ${fmtN(got)}. ${verdict}`, { beats: 2.6, work: <>Check: {lhs} = {fmtN(got)}</> });
    sc.set("cap", { node: "" });
  }
  cycles.forEach((c, i) => {
    const P = PLACES[c.k][1];
    const curLen0 = String(c.cur).length;
    at.curIds.push(i === 0 ? Array.from({ length: curLen0 }, (_, j) => `n${c.at - curLen0 + 1 + j}`) : String(cycles[i - 1].next).split("").map((_, j) => `r${i - 1}_${j}`));
    if (at.hint) {
      // Round 4 review, C4-06 (a): the number being shared, ringed by the plan; the digit on top is not drawn yet.
      sc.set("cap", { node: pv(`${placeW(c.k, c.cur)} ÷ ${d} = ?`) });
      at.hint.push(sc.snap(pv(`Share ${placeW(c.k, c.cur)} into ${d} groups.`), { work: pv(`${placeW(c.k, c.cur)} ÷ ${d} = ?`) }));
    }
    sc.txt(`q${i}`, cx(c.at), Y0 - 34, <Col k={c.k}>{c.q}</Col>, { size: 24, delay: 200 });
    sc.set("cap", { node: pv(`${placeW(c.k, c.cur)} ÷ ${d} = ${placeW(c.k, c.q)}`) });
    at.q.push(
      sc.snap(o.zeroSay?.[i] ?? pv(`Share ${placeW(c.k, c.cur)} into ${d} groups: ${c.q} each. Write ${c.q} above the ${ds[c.at]}.`), { beats: 2.2, work: pv(`Share the ${P}: ${placeW(c.k, c.cur)} ÷ ${d} = ${placeW(c.k, c.q)}`) })
    );
    const pd = String(c.prod);
    const curLen = String(c.cur).length;
    const startCol = c.at - pd.length + 1;
    sc.txt(`m${i}`, cx(c.at - curLen + 1) - 20, yP(i) - 2, "−", { size: 22, delay: 100 });
    pd.split("").forEach((v, j) => sc.txt(`p${i}_${j}`, cx(startCol + j), yP(i), v, { size: 22, delay: 200 }));
    sc.put({ id: `u${i}`, k: "line", x: cx(c.at - curLen + 1) - 14, y: yP(i) + 28, w: curLen * CW + 4, delay: 300 });
    sc.set("cap", { node: <>{d} × {c.q} = {c.prod}</> });
    at.p.push(sc.snap(`${d} × ${c.q} = ${c.prod}. Write it under ${c.cur}. That is what is used.`, { beats: 2, work: <>{d} × {c.q} = {c.prod} used</> }));
    const t = c.last ? String(c.rem) : String(c.next);
    const endCol = c.last ? c.at : c.at + 1;
    t.split("").forEach((v, j) => {
      const brought = !c.last && j === t.length - 1;
      sc.txt(`r${i}_${j}`, cx(endCol - t.length + 1 + j), yR(i), brought ? <Vi>{v}</Vi> : v, { size: 22, delay: brought ? 700 : 200 });
    });
    if (c.last) {
      // Round 4 review (English, "outside"): this frame is the R box's first-miss picture, so it shows the
      // subtraction, not the answer (the answer frame comes next).
      sc.set("cap", { node: <>{c.cur} − {c.prod} = <Vi>{c.rem}</Vi></> });
      at.r.push(
        sc.snap(c.rem ? `${c.cur} − ${c.prod} = ${c.rem}. ${c.rem} left over.` : `${c.cur} − ${c.prod} = 0. Nothing is left over.`, { beats: 2, work: <>{c.cur} − {c.prod} = <Vi>{c.rem}</Vi></> })
      );
    } else {
      const k2 = c.k - 1;
      sc.set("cap", { node: pv(`${c.cur} − ${c.prod} = ${placeW(c.k, c.rem)}. Bring down: ${placeW(k2, c.next)}`) });
      at.r.push(
        // Round 1, E1-29: say what the tens left are worth, then bring down.
        // Round 2, E2-01: at 0, "Nothing is left." (never "The 0 hundreds are 0 tens.").
        sc.snap(pv(c.rem === 0 ? `${c.cur} − ${c.prod} = 0. Nothing is left. Bring down the ${ds[c.at + 1]}: ${placeW(k2, c.next)}.` : `${c.cur} − ${c.prod} = ${placeW(c.k, c.rem)} left. ${c.rem === 1 ? `The 1 ${PLACES[c.k][0]} is` : `The ${placeW(c.k, c.rem)} are`} ${c.rem * 10} ${PLACES[k2][1]}. Bring down the ${ds[c.at + 1]}: ${placeW(k2, c.next)}.`), {
          beats: 2.6,
          work: pv(`${c.cur} − ${c.prod} = ${c.rem}. Bring down the ${ds[c.at + 1]}: ${placeW(k2, c.next)}`),
        })
      );
    }
  });
  // Round 4 (Mr. Lee 2026-12-12): never "R 0"; with something left over, R goes after the top.
  sc.set("cap", { node: <>{fmtN(n)} ÷ {d} = {quo}<RVi r={rem} /></> });
  at.answer = sc.snap(`The answer is on top. ${fmtN(n)} ÷ ${d} = ${rText(quo, rem)}.`, { speak: `The answer is on top. ${n} divided by ${d} equals ${rSay(quo, rem)}.`, beats: 2.2, work: <>{fmtN(n)} ÷ {d} = {rText(quo, rem)}</> });
  return { frames: sc.frames, at };
}
