import type { ReactNode } from "react";
import type { Piece } from "../../../shared/anim/BlockFramePlayer";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { BLUE, GREEN, ORANGE, VIOLET } from "../../../shared/anim/placeColors";
import { palette } from "../../../shared/lib/palette";
import { reducedMotion } from "../../../shared/anim/timing";
import { Digits, T3, pv, type PvTone } from "../../../shared/components/placeWords";
import { addPlan, digitsOf, hundredsW, oneMore, onesW, takePlan, tensW, thereAre, thereOnly, type Places } from "../logic";
import type { Frame } from "../../../shared/anim/StepCheck";

/*
 * Unit 3: adding and taking away with blocks on a place mat, the written
 * column beside it (approved mockup 2026-12-05, `buildAdd` / `buildTake`).
 * The mat has a hundreds, a tens and a ones column; the first number is the
 * top row, the second number the bottom row. Each step does ONE thing: the
 * ones come together (or are taken away), 10 ones make a new ten, the tens,
 * 10 tens make a new hundred, the hundreds. The written column shows the same
 * step: a small violet "1" over the next place for a new ten / hundred; a
 * broken ten or hundred crosses its digit out (red) and writes the new number
 * above it (violet). Taken pieces get a red slash in BOTH rows (MG5 rule);
 * nothing slides away. Words: make a new ten, break a ten / a hundred (never
 * carry, borrow, regroup).
 */

const DIM = { h: [26, 26], t: [5, 26], o: [8, 8] } as const;
const KIND = { h: "flat", t: "stick", o: "cube" } as const;
const PC: Record<K, string> = { h: GREEN, t: BLUE, o: ORANGE };
const TONE: Record<K, PvTone> = { h: "h", t: "a", o: "b" };
type K = "h" | "t" | "o";

const W = 430;
const yA = 30;
const yB = 138;
const H = 204;
const WX: Record<K, number> = { h: 368, t: 390, o: 412 };
const Y1 = 64;
const Y2 = 94;
const YANS = 130;
const YMARK = 46;

const posH = (i: number, y: number) => [64 + (i % 3) * 30, y + Math.floor(i / 3) * 30];
const posT = (i: number, y: number) => {
  const c = i % 10;
  const r = Math.floor(i / 10);
  return [168 + c * 8 + (c >= 5 ? 6 : 0), y + r * 31];
};
const posO = (i: number, y: number) => {
  const s = Math.floor(i / 5);
  return [272 + s * 11 + (s >= 2 ? 4 : 0), y + (i % 5) * 10];
};
const POS: Record<K, (i: number, y: number) => number[]> = { h: posH, t: posT, o: posO };

function block(sc: Scene, id: string, k: K, x: number, y: number, c = PC[k]) {
  const [w, h] = DIM[k];
  sc.put({ id, k: KIND[k], x, y, w, h, c });
}

/** A digit in the written column (crossed out: a red line through it). */
function Dg({ v, tone, size, crossed }: { v: number | string; tone: PvTone | "ink"; size: number; crossed?: boolean }) {
  const color = tone === "ink" ? palette.ink : tone === "c" ? VIOLET : tone === "h" ? GREEN : tone === "a" ? BLUE : ORANGE;
  return (
    <span style={{ position: "relative", display: "inline-block", fontSize: size, fontWeight: 800, color, lineHeight: 1 }}>
      {v}
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: -4,
          right: -4,
          top: "45%",
          height: 3,
          background: "#dc2626",
          transform: "rotate(-40deg)",
          opacity: crossed ? 1 : 0,
          transition: reducedMotion() ? "none" : "opacity .4s ease",
        }}
      />
    </span>
  );
}

function mat(sc: Scene) {
  (
    [
      ["hundreds", 107, "h"],
      ["tens", 213, "a"],
      ["ones", 294, "b"],
    ] as const
  ).forEach(([t, x, tone], i) => sc.txt(`hd${i}`, x, 4, <T3 tone={tone}>{t}</T3>, { size: 14, w: 80 }));
  [160, 264, 332].forEach((x, i) => sc.txt(`sep${i}`, x, 22, <div style={{ width: 0, height: H - 26, borderLeft: "2px dashed #cbd5e1" }} />, { w: 4 }));
}

interface Rows {
  A: Places;
  B: Places;
  top: Record<K, string[]>;
  bot: Record<K, string[]>;
  /** The column's digits, top first (a crossed digit stays; the new one is written above it). */
  stack: Record<K, { id: string; v: number; big: boolean }[]>;
}

function start(sc: Scene, a: number, b: number, sign: "+" | "−"): Rows {
  const A = digitsOf(a);
  const B = digitsOf(b);
  const top: Record<K, string[]> = { h: [], t: [], o: [] };
  const bot: Record<K, string[]> = { h: [], t: [], o: [] };
  for (const k of ["h", "t", "o"] as K[]) {
    for (let i = 0; i < A[k]; i++) {
      const id = `a${k}${i}`;
      const [x, y] = POS[k](i, yA);
      block(sc, id, k, x, y);
      top[k].push(id);
    }
    for (let i = 0; i < B[k]; i++) {
      const id = `b${k}${i}`;
      const [x, y] = POS[k](i, yB);
      block(sc, id, k, x, y);
      bot[k].push(id);
    }
  }
  sc.txt("la", 30, yA + 4, <Digits n={a} />, { size: 19, w: 58 });
  sc.txt(
    "lb",
    30,
    yB + 4,
    <span>
      {sign} <Digits n={b} />
    </span>,
    { size: 19, w: 58 }
  );
  const stack: Rows["stack"] = { h: [], t: [], o: [] };
  for (const k of ["h", "t", "o"] as K[]) {
    if (k !== "h" || A.h) {
      sc.txt(`w1${k}`, WX[k], Y1, <Dg v={A[k]} tone={TONE[k]} size={22} />, { w: 20 });
      stack[k].push({ id: `w1${k}`, v: A[k], big: true });
    }
    if (k !== "h" || B.h) sc.txt(`w2${k}`, WX[k], Y2, <Dg v={B[k]} tone={TONE[k]} size={22} />, { w: 20 });
    sc.txt(`wA${k}`, WX[k], YANS, <Dg v="" tone={TONE[k]} size={22} />, { w: 20, hide: true });
    sc.txt(`wm${k}`, WX[k], YMARK, <Dg v="1" tone="c" size={15} />, { w: 20, hide: true });
  }
  sc.txt("wsg", 348, Y2, <Dg v={sign} tone="ink" size={22} />, { w: 20 });
  sc.put({ id: "wru", k: "line", x: 338, y: 122, w: 86 });
  return { A, B, top, bot, stack };
}

const lay = (sc: Scene, ids: string[], k: K, y = yA) =>
  ids.forEach((id, i) => {
    const [x, yy] = POS[k](i, y);
    sc.set(id, { x, y: yy });
  });
const ringIds = (sc: Scene, ids: string[]) => ids.forEach((id) => sc.set(id, { ring: true }));
const answer = (sc: Scene, k: K, v: number) => sc.set(`wA${k}`, { hide: false, node: <Dg v={v} tone={TONE[k]} size={22} /> });

/** Cross out the top digit of a column and write `v` above it (violet). */
function restate(sc: Scene, R: Rows, k: K, v: number) {
  const st = R.stack[k];
  const cur = st[st.length - 1];
  if (cur) sc.set(cur.id, { node: <Dg v={cur.v} tone={cur.big ? TONE[k] : "c"} size={cur.big ? 22 : 15} crossed /> });
  const n = st.length;
  const id = `wn${k}${n}`;
  sc.txt(id, WX[k], YMARK - Math.max(0, n - 1) * 17, <Dg v={v} tone="c" size={15} />, { w: 20 });
  st.push({ id, v, big: false });
}

const tl = (tone: PvTone, s: string): ReactNode => <T3 tone={tone}>{s}</T3>;

export interface AddAt {
  start: number;
  ones: number;
  /** "15 ones is 1 ten and 5 ones" (rings 10 ones). */
  tenRing?: number;
  newTen?: number;
  tens: number;
  hRing?: number;
  newHundred?: number;
  hund: number;
  end: number;
}

/** a + b on the mat. `endLead` goes before "So …", `endTail` after it (check by adding). */
export function addFrames(a: number, b: number, o: { endLead?: string; endTail?: string } = {}): { frames: Frame[]; at: AddAt } {
  const p = addPlan(a, b);
  const sc = new Scene(W, H);
  mat(sc);
  const R = start(sc, a, b, "+");
  const { A, B, top, bot } = R;
  const at: Partial<AddAt> = {};
  at.start = sc.snap(
    <>
      <Digits n={a} /> + <Digits n={b} />. The bottom row shows <Digits n={b} />.
    </>,
    { speak: `${a} + ${b}. The bottom row shows ${b}.` }
  );
  // Ones
  top.o.push(...bot.o);
  lay(sc, top.o, "o");
  if (!p.newTen) answer(sc, "o", p.onesSum);
  const onesLine = `Ones: ${A.o} + ${B.o} = ${p.onesSum}`;
  at.ones = sc.snap(pv("Start with the ones."), { speak: `Start with the ones. ${onesLine}.`, work: tl("b", onesLine) });
  if (p.newTen) {
    const ten = top.o.slice(0, 10);
    ringIds(sc, ten);
    at.tenRing = sc.snap(pv(oneMore(p.onesSum, onesW, "ones", "ten")));
    const [sx, sy] = posT(top.t.length, yA);
    ten.forEach((id, k) => sc.set(id, { x: sx - 1.5, y: sy + k * 1.8 }));
    block(sc, "nt", "t", sx, sy, VIOLET);
    sc.set("nt", { delay: 900 });
    top.t.push("nt");
    top.o = top.o.slice(10);
    lay(sc, top.o, "o");
    sc.set("wmt", { hide: false });
    answer(sc, "o", p.onesSum - 10);
    at.newTen = sc.snap(pv("10 ones make a new ten.", { tens: "c" }), { work: pv(p.onesSum === 10 ? "1 new ten" : `${onesW(p.onesSum - 10)} and 1 new ten`, { tens: "c" }) });
    ten.forEach((id) => sc.drop(id));
  }
  // Tens
  top.t.push(...bot.t);
  lay(sc, top.t, "t");
  if (!p.newHundred) answer(sc, "t", p.tensSum);
  const tensLine = `Tens: ${A.t} + ${B.t}${p.newTen ? " + 1" : ""} = ${p.tensSum}`;
  at.tens = sc.snap(pv("Add the tens."), { speak: `Add the tens. ${tensLine} ${p.tensSum === 1 ? "ten" : "tens"}.`, work: tl("a", tensLine) });
  if (p.newHundred) {
    const ten = top.t.slice(0, 10);
    ringIds(sc, ten);
    at.hRing = sc.snap(pv(oneMore(p.tensSum, tensW, "tens", "hundred")));
    const [fx, fy] = posH(top.h.length, yA);
    ten.forEach((id, k) => sc.set(id, { x: fx + k * 2.3, y: fy }));
    block(sc, "nh", "h", fx, fy, VIOLET);
    sc.set("nh", { delay: 900 });
    top.h.push("nh");
    top.t = top.t.slice(10);
    lay(sc, top.t, "t");
    sc.set("wmh", { hide: false });
    answer(sc, "t", p.tensSum - 10);
    at.newHundred = sc.snap(pv("10 tens make a new hundred.", { hundreds: "c" }), { work: pv(p.tensSum === 10 ? "1 new hundred" : `${tensW(p.tensSum - 10)} and 1 new hundred`, { hundreds: "c" }) });
    ten.forEach((id) => sc.drop(id));
  }
  // Hundreds
  top.h.push(...bot.h);
  lay(sc, top.h, "h");
  // Round 2 (C2-02): both row labels go once the blocks show the sum (a label never sits beside
  // blocks that show a different number).
  sc.set("lb", { hide: true });
  sc.set("la", { hide: true });
  if (p.hundSum) answer(sc, "h", p.hundSum);
  const hundLine = `Hundreds: ${A.h} + ${B.h}${p.newHundred ? " + 1" : ""} = ${p.hundSum}`;
  at.hund = sc.snap(pv("Add the hundreds."), { speak: `Add the hundreds. ${hundLine}.`, work: tl("h", hundLine) });
  at.end = sc.snap(
    <>
      {o.endLead ?? ""}So {a} + {b} = <Digits n={a + b} />.{o.endTail ?? ""}
    </>,
    { speak: `${o.endLead ?? ""}So ${a} + ${b} = ${a + b}.${o.endTail ?? ""}`, work: `${a} + ${b} = ${a + b}` }
  );
  return { frames: sc.frames, at: at as AddAt };
}

export interface TakeAt {
  start: number;
  /** "Take away 8 ones. There are only 3 ones. Not enough." (rings both rows' ones). */
  notEnough?: number;
  /** "There are no tens. Break a hundred first." */
  noTens?: number;
  /** The hundred breaks into 10 tens (zero tens). */
  breakH?: number;
  /** The ten breaks into 10 ones; then they are laid out. */
  breakT?: number;
  ones: number;
  /** "Take away 6 tens. Not enough. Break a hundred." */
  tensShort?: number;
  breakH2?: number;
  tens: number;
  hund: number;
  end: number;
}

/** a − b on the mat (both numbers drawn; taken pieces slashed in both rows). */
export function takeFrames(a: number, b: number): { frames: Frame[]; at: TakeAt } {
  const p = takePlan(a, b);
  const sc = new Scene(W, H);
  mat(sc);
  const R = start(sc, a, b, "−");
  const { A, B, top, bot } = R;
  const cnt = { h: A.h, t: A.t, o: A.o };
  const at: Partial<TakeAt> = {};
  let nb = 0;
  if (A.t === 0) {
    const [x, y] = posT(0, yA);
    sc.put({ id: "slot", k: "slot", x: x - 2, y, w: 26, h: 26, c: BLUE });
  }
  at.start = sc.snap(
    <>
      <Digits n={a} /> − <Digits n={b} />. The bottom row shows <Digits n={b} />.
    </>,
    { speak: `${a} − ${b}. The bottom row shows ${b}.` }
  );
  const breakHundred = (): number => {
    const fid = top.h.pop()!;
    const [fx, fy] = posH(top.h.length, yA);
    sc.drop(fid);
    if (sc.has("slot")) sc.drop("slot");
    const news: string[] = [];
    for (let k = 0; k < 10; k++) {
      const id = `xt${nb++}`;
      block(sc, id, "t", fx + k * 2.3, fy, VIOLET);
      news.push(id);
    }
    sc.snap(pv("Break a hundred. 1 hundred is 10 tens.", { tens: "c" }));
    top.t.push(...news);
    lay(sc, top.t, "t");
    restate(sc, R, "h", --cnt.h);
    cnt.t += 10;
    restate(sc, R, "t", cnt.t);
    return sc.snap(pv(`Now there are ${tensW(top.t.length)}.`), { work: pv(`${hundredsW(cnt.h)}, ${tensW(cnt.t)}`) });
  };
  const breakTen = (): number => {
    const tid = top.t.pop()!;
    const [tx, ty] = posT(top.t.length, yA);
    sc.drop(tid);
    const news: string[] = [];
    for (let k = 0; k < 10; k++) {
      const id = `xo${nb++}`;
      block(sc, id, "o", tx - 1.5, ty + k * 1.8, VIOLET);
      news.push(id);
    }
    sc.snap(pv("Break a ten. 1 ten is 10 ones.", { ones: "c" }));
    top.o.push(...news);
    lay(sc, top.o, "o");
    restate(sc, R, "t", --cnt.t);
    cnt.o += 10;
    restate(sc, R, "o", cnt.o);
    return sc.snap(pv(`Now there are ${onesW(top.o.length)}.`), { work: pv(`${cnt.h ? `${hundredsW(cnt.h)}, ` : ""}${tensW(cnt.t)}, ${onesW(cnt.o)}`) });
  };
  const take = (k: K, n: number) => {
    const picked = top[k].slice(top[k].length - n);
    picked.forEach((id) => sc.set(id, { slash: true }));
    bot[k].forEach((id) => sc.set(id, { slash: true }));
    top[k] = top[k].slice(0, top[k].length - n);
  };
  if (p.breakTen) {
    ringIds(sc, [...top.o, ...bot.o]);
    const only = thereOnly(A.o, "one", "ones");
    at.notEnough = sc.snap(pv(`Start with the ones. Take away ${onesW(B.o)}. ${only} Not enough.`));
    if (top.t.length === 0) {
      ringIds(sc, [top.h[top.h.length - 1]]);
      at.noTens = sc.snap(pv("Break a ten? There are no tens. Break a hundred first."));
      at.breakH = breakHundred();
    }
    at.breakT = breakTen();
  } else if (B.o > 0) {
    ringIds(sc, [...top.o, ...bot.o]);
    at.notEnough = sc.snap(pv(`Start with the ones. Take away ${onesW(B.o)}. ${thereAre(A.o, "one", "ones")} That is enough.`));
  }
  const o0 = top.o.length;
  take("o", B.o);
  answer(sc, "o", o0 - B.o);
  const onesLine = `Ones: ${o0} − ${B.o} = ${o0 - B.o}`;
  at.ones = sc.snap(pv(`Take away ${onesW(B.o)}.`), { speak: `Take away ${onesW(B.o)}. ${onesLine}.`, work: tl("b", onesLine) });
  if (top.t.length < B.t) {
    ringIds(sc, top.t);
    // Round 1 (E1-04): "There are no tens.", never "There are only 0 tens."
    at.tensShort = sc.snap(pv(`Take away ${tensW(B.t)}. ${thereOnly(top.t.length, "ten", "tens")} Not enough. Break a hundred.`));
    at.breakH2 = breakHundred();
  }
  const t0 = top.t.length;
  take("t", B.t);
  answer(sc, "t", t0 - B.t);
  const tensLine = `Tens: ${t0} − ${B.t} = ${t0 - B.t}`;
  const takeT = B.t ? `Take away ${tensW(B.t)}.` : "No tens to take away.";
  at.tens = sc.snap(pv(takeT), { speak: `${takeT} ${tensLine}.`, work: tl("a", tensLine) });
  const h0 = top.h.length;
  take("h", B.h);
  if (h0 - B.h) answer(sc, "h", h0 - B.h);
  const hundLine = `Hundreds: ${h0} − ${B.h} = ${h0 - B.h}`;
  const takeH = B.h ? `Take away ${hundredsW(B.h)}.` : "No hundreds to take away.";
  at.hund = sc.snap(pv(takeH), { speak: `${takeH} ${hundLine}.`, work: tl("h", hundLine) });
  at.end = sc.snap(
    <>
      What is left? So {a} − {b} = <Digits n={a - b} />.
    </>,
    { speak: `What is left? So ${a} − ${b} = ${a - b}.`, work: `${a} − ${b} = ${a - b}` }
  );
  return { frames: sc.frames, at: at as TakeAt };
}

/** Ring pickers for the mat. */
export const matRing = {
  ones: (p: Piece) => /^(ao|bo|xo)\d/.test(p.id),
  tens: (p: Piece) => /^(at|bt|xt)\d/.test(p.id) || p.id === "nt",
  hundreds: (p: Piece) => /^(ah|bh)\d/.test(p.id) || p.id === "nh",
  column: (k: K) => (p: Piece) => p.id === `w1${k}` || p.id === `w2${k}` || p.id === `wA${k}`,
};

export interface TakeBackAt {
  take: TakeAt;
  /** The add-back part, in the joined frame list. */
  back: AddAt;
}

/**
 * Take away, then check by adding back the part you took away (Unit 3 Watch
 * tab, round 1 C1-08: 524 − 251 needs a hundred broken because the TENS are
 * short, then 273 + 251 = 524). The two scenes are joined; the add-back
 * pieces get their own ids, so the take-away blocks fade out and the new
 * blocks fade in (the mat stays).
 */
export function takeBackFrames(a: number, b: number): { frames: Frame[]; at: TakeBackAt } {
  const t = takeFrames(a, b);
  const diff = a - b;
  // Round 2 (E2-36): the Watch says what the check shows, in the words the Check then uses.
  const add = addFrames(diff, b, { endTail: ` That is the start number again. So ${diff} is right.` });
  const keep = (id: string) => /^(hd|sep)\d$/.test(id);
  const re = (f: Frame): Frame => ({ ...f, pieces: f.pieces.map((p) => (keep(p.id) ? p : { ...p, id: `k${p.id}` })) });
  const backFrames = add.frames.map(re);
  backFrames[0] = {
    ...backFrames[0],
    cap: (
      <>
        Check by adding. Add back <Digits n={b} />: <Digits n={diff} /> + <Digits n={b} />.
      </>
    ),
    speak: `Check by adding. Add back ${b}: ${diff} + ${b}.`,
  };
  const off = t.frames.length;
  const back = Object.fromEntries(Object.entries(add.at).map(([k, v]) => [k, typeof v === "number" ? v + off : v])) as unknown as AddAt;
  return { frames: [...t.frames, ...backFrames], at: { take: t.at, back } };
}
