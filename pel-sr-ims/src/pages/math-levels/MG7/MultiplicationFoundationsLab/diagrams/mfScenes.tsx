import type { ReactNode } from "react";
import { DotScene, arrayLayout, bagsLayout, bagDotPos, bagSize, type ArrayLayout } from "../../../shared/anim/DotFrames";
import type { Frame } from "../../../shared/anim/StepCheck";
import { palette } from "../../../shared/lib/palette";
import { A, C as Vi, G, O, Pk, Rd } from "../mfWords";
import { evenWord, isEven, plural, rowsW, skipList, type FactPlan } from "../mfLogic";

/*
 * MG7 Multiplication Foundations, Units 1–5: every moving picture (built
 * 2026-12-06 from the approved mockup's scenes, mockup/index.html). Each builder
 * returns a frame list for the shared step player plus the step index of each
 * named step (`at`), so the Watch, the Check show-its and Practice Show me play
 * the same steps (shared/anim/StepCheck.tsx). Pictures are dots (decision 6A):
 * bags of dots with rows of 5 inside (decision 2A: groups first) and arrays of
 * dots with a wider gap after 5 rows / columns. Skip counts run inside one step
 * (Mr. Lee's U3 note: counting by 2s, 3s, 5s and 10s goes fast).
 */

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

const BLUE = palette.a;
const BLUE_S = palette.aSoft;
const ORANGE = palette.b;
const VIOLET = palette.c;
const VIOLET_S = palette.cSoft;
const INK = palette.ink;
const PAPER = palette.paper;
const LINE = palette.line;
const GREEN = "var(--qh, #16a34a)";
const GREEN_S = "var(--qh-soft, #c6ebd5)";
const PINK = "var(--mf-pink, #db2777)";
const PINK_S = "var(--mf-pink-soft, #fbd0e3)";
const RED = "#dc2626";
const RED_S = "#fecaca";
const MUTED = palette.muted;

/** Ms between two groups in a skip count (fast: Mr. Lee's U3 note). */
const SKIP_MS = 520;
const DROP_MS = 320;

const txt = (sc: DotScene, key: string, x: number, y: number, text: string, fill: string, size = 17, op = 0, anchor: "start" | "middle" | "end" = "middle") => sc.mark("t", key, { t: "t", x, y, text, fill, size, op, anchor });

// ===========================================================================
// Equal groups: bags of dots (Units 1–2)
// ===========================================================================

export interface GroupsOpts {
  /** "bag" / "bags" by default; "box", "plate" … in stories. */
  noun?: [string, string];
  /** Watch: the first bag fills one dot at a time ("Put 4 in the first bag: 1, 2, 3, 4"). */
  watch?: boolean;
  /** The bags start full (a Check / Practice picture): the first step shows every dot. */
  full?: boolean;
  /** The story says the size first ("Each box holds 6 eggs. Sam has 3 boxes."): one box fills, then the rest come. */
  sizeFirst?: boolean;
  capBags?: ReactNode;
  /** `full`: the caption of the first frame (no labels yet). */
  capAsk?: ReactNode;
  capFill?: ReactNode;
  capTotal?: ReactNode;
  /** Say "We say 3 times 4." too (the first Watch example). */
  sayTimes?: boolean;
  /** Leave out the "We write" step. */
  noWrite?: boolean;
  minW?: number;
  /** The container's preposition: "in" (default) or "on" (a plate; round 2, E2-30). */
  prep?: string;
}

export type GroupsAt = "bags" | "one" | "fill" | "skip" | "write" | "total";

export function groupsScene(Gn: number, N: number, o: GroupsOpts = {}): Built<GroupsAt> {
  const [one, many] = o.noun ?? ["bag", "bags"];
  const prep = o.prep ?? "in";
  const lay = bagsLayout(Gn, N, { minW: o.minW ?? 320 });
  const sc = new DotScene(lay.W, lay.H);
  const T = Gn * N;
  for (let i = 0; i < Gn; i++) {
    const b = lay.bag(i);
    sc.mark("b", `bag${i}`, { t: "r", x: b.x, y: b.y, w: lay.bw, h: lay.bh, rx: 14, fill: PAPER, stroke: BLUE, sw: 2.5, op: o.sizeFirst && i > 0 ? 0 : 1 });
    lay.dots(i).forEach((p, k) => sc.mark("d", `d${i}_${k}`, { t: "c", x: p.x, y: o.full ? p.y : p.y - 22, r: 6.5, fill: BLUE_S, stroke: BLUE, op: o.full ? 1 : 0 }));
    txt(sc, `in${i}`, b.x + lay.bw / 2, b.y + lay.bh + 20, String(N), ORANGE, 16);
    txt(sc, `run${i}`, b.x + lay.bw / 2, b.y - 8, String(N * (i + 1)), VIOLET, 18);
  }
  const showBag = (i: number, delay = 0) => {
    lay.dots(i).forEach((p, k) => sc.m("d", `d${i}_${k}`, { y: p.y, op: 1, delay: delay + (o.watch && i === 0 ? k * DROP_MS : 0) }));
    sc.m("t", `in${i}`, { op: 1, delay });
  };
  const at: Partial<Record<GroupsAt, number>> = {};
  if (o.full) {
    // Round 1 (C1-06): the bags are asked with no numbers under them; the
    // in-each labels come in on the next frame (the help / show frame).
    at.bags = at.one = sc.snap(
      o.capAsk ?? (
        <>
          <A>{plural(Gn, one, many)}</A>. How many {prep} each {one}?
        </>
      )
    );
    for (let i = 0; i < Gn; i++) sc.m("t", `in${i}`, { op: 1, delay: i * 120 });
    at.fill = sc.snap(
      o.capBags ?? (
        <>
          <A>{plural(Gn, one, many)}</A>. <O>{N}</O> {prep} each {one}.
        </>
      )
    );
  } else if (o.sizeFirst) {
    showBag(0);
    at.bags = at.one = sc.snap(o.capBags ?? <>Each {one} holds <O>{N}</O>.</>);
    for (let i = 1; i < Gn; i++) {
      sc.m("b", `bag${i}`, { op: 1, delay: (i - 1) * 250 });
      showBag(i, (i - 1) * 250);
    }
    at.fill = sc.snap(o.capFill ?? <>There are <A>{plural(Gn, one, many)}</A>.</>);
  } else {
    at.bags = sc.snap(o.capBags ?? <>Here are <A>{plural(Gn, one, many)}</A>.</>);
    if (o.watch) {
      showBag(0);
      at.one = sc.snap(
        <>
          Put <O>{N}</O> in the first {one}: {Array.from({ length: N }, (_, k) => k + 1).join(", ")}.
        </>
      );
      for (let i = 1; i < Gn; i++) showBag(i, (i - 1) * 260);
      at.fill = sc.snap(
        o.capFill ?? (
          <>
            Every {one} gets <O>{N}</O>. They are <A>equal groups</A>.
          </>
        )
      );
    } else {
      for (let i = 0; i < Gn; i++) showBag(i, i * 260);
      at.one = at.fill = sc.snap(o.capFill ?? <>Each {one} gets <O>{N}</O>.</>);
    }
  }
  for (let i = 0; i < Gn; i++) {
    sc.m("t", `run${i}`, { op: 1, delay: 200 + i * SKIP_MS });
    sc.m("b", `bag${i}`, { stroke: VIOLET, sw: 3.5, delay: 200 + i * SKIP_MS });
  }
  at.skip = sc.snap(
    <>
      Skip count by <O>{N}s</O>: {skipList(N, Gn)}.
    </>,
    {
      work: (
        <>
          {skipList(N, Gn - 1)}
          {Gn > 1 ? ", " : ""}
          <Vi>{T}</Vi>
        </>
      ),
    }
  );
  at.write = o.noWrite
    ? at.skip
    : sc.snap(
        <>
          <A>{Gn}</A> groups of <O>{N}</O>. We write <A>{Gn}</A> × <O>{N}</O>.{o.sayTimes ? ` We say ${Gn} times ${N}.` : ""}
        </>,
        {
          work: (
            <>
              <A>{Gn}</A> × <O>{N}</O>
            </>
          ),
          // Round 1 (E1-07): heard aloud, "We write 3 times 4. We say 3 times 4." sound the same.
          speak: o.sayTimes ? `${Gn} groups of ${N}. We write it with the times sign. We say ${Gn} times ${N}.` : `${Gn} groups of ${N}. We write ${Gn} times ${N}.`,
        }
      );
  at.total = sc.snap(
    o.capTotal ?? (
      <>
        <A>{Gn}</A> × <O>{N}</O> = <Vi>{T}</Vi>. There are <Vi>{T}</Vi> in all.
      </>
    ),
    {
      work: (
        <>
          <A>{Gn}</A> × <O>{N}</O> = <Vi>{T}</Vi>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: at as Record<GroupsAt, number> };
}

// ===========================================================================
// Arrays: rows of dots (Unit 1 "Each row is a group")
// ===========================================================================

/** Dot spacing for an array (round 1, C1-04: bigger, so a picture in the side-by-side pair is not tiny at 820 wide). */
const spFor = (R: number, C: number) => Math.max(20, Math.min(32, Math.floor(260 / Math.max(R, C, 1))));

function putArray(sc: DotScene, lay: ArrayLayout, R: number, C: number, o: { shown?: boolean; fill?: string; stroke?: string; layer?: string; pre?: string } = {}) {
  const r0 = lay.sp * 0.3;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      const p = lay.at(r, c);
      sc.mark(o.layer ?? "d", `${o.pre ?? "d"}${r}_${c}`, { t: "c", x: p.x, y: o.shown === false ? p.y - 18 : p.y, r: r0, fill: o.fill ?? BLUE_S, stroke: o.stroke ?? BLUE, op: o.shown === false ? 0 : 1 });
    }
}
const rowKeys = (r: number, c0: number, c1: number, pre = "d") => Array.from({ length: c1 - c0 }, (_, k) => `${pre}${r}_${c0 + k}`);
const blockKeys = (r0: number, r1: number, c0: number, c1: number, pre = "d") => {
  const out: string[] = [];
  for (let r = r0; r < r1; r++) out.push(...rowKeys(r, c0, c1, pre));
  return out;
};

export interface ArrayOpts {
  /** Watch: the rows come in one at a time ("Dots in rows make an array."). */
  intro?: boolean;
  /** A "Count the rows: 1, 2, 3, 4." step (row numbers come in). */
  countRows?: boolean;
  capAsk?: ReactNode;
  capTotal?: ReactNode;
  noWrite?: boolean;
}
export type ArrayAt = "ask" | "count" | "group" | "skip" | "write" | "total";

export function arrayScene(R: number, C: number, o: ArrayOpts = {}): Built<ArrayAt> {
  const sp = spFor(R, C);
  const lay = arrayLayout(R, C, { sp, left: 78, right: 70, top: 46, bottom: 26 });
  const sc = new DotScene(lay.W, lay.H);
  putArray(sc, lay, R, C, { shown: !o.intro });
  const xL = lay.at(0, 0).x - sp / 2 - 6;
  const xR = lay.right(C - 1) + 6;
  for (let r = 0; r < R; r++) {
    const y = lay.at(r, 0).y;
    sc.mark("r", `ring${r}`, { t: "r", x: xL, y: y - sp / 2 + 2, w: xR - xL, h: sp - 4, rx: (sp - 4) / 2, stroke: BLUE, sw: 2.5, op: 0 });
    txt(sc, `run${r}`, xR + 10, y + 6, String(C * (r + 1)), VIOLET, 18, 0, "start");
    txt(sc, `rn${r}`, xL - 8, y + 5, String(r + 1), BLUE, 15, 0, "end");
  }
  txt(sc, "top", (lay.at(0, 0).x + lay.at(0, C - 1).x) / 2, lay.y0 - sp / 2 - 10, `${C} in each row`, ORANGE, 15);
  const at: Partial<Record<ArrayAt, number>> = {};
  if (o.intro) {
    for (let r = 0; r < R; r++) sc.ms("d", rowKeys(r, 0, C), { y: lay.at(r, 0).y, op: 1, delay: r * 380 });
    at.ask = sc.snap(<>Dots in rows make an <A>array</A>.</>);
  } else {
    at.ask = sc.snap(o.capAsk ?? <>An array of dots.</>);
  }
  if (o.countRows) {
    for (let r = 0; r < R; r++) sc.m("t", `rn${r}`, { op: 1, delay: 200 + r * SKIP_MS });
    at.count = sc.snap(
      <>
        Count the <A>rows</A>: {Array.from({ length: R }, (_, k) => k + 1).join(", ")}.
      </>
    );
  } else at.count = at.ask;
  sc.m("r", "ring0", { op: 1 }).m("t", "top", { op: 1 });
  at.group = sc.snap(
    <>
      Each <A>row</A> is a group of <O>{C}</O>.
    </>
  );
  sc.m("r", "ring0", { op: 0 });
  for (let r = 0; r < R; r++) {
    sc.m("r", `ring${r}`, { op: 1, stroke: VIOLET, delay: 200 + r * SKIP_MS });
    sc.m("t", `run${r}`, { op: 1, delay: 200 + r * SKIP_MS });
  }
  at.skip = sc.snap(
    <>
      Skip count by <O>{C}s</O>: {skipList(C, R)}.
    </>,
    {
      work: (
        <>
          {skipList(C, R - 1)}
          {R > 1 ? ", " : ""}
          <Vi>{R * C}</Vi>
        </>
      ),
    }
  );
  at.write = o.noWrite
    ? at.skip
    : sc.snap(
        <>
          <A>{R}</A> rows of <O>{C}</O>. We write <A>{R}</A> × <O>{C}</O>.
        </>,
        { work: <><A>{R}</A> × <O>{C}</O></>, speak: `${R} rows of ${C}. We write ${R} times ${C}.` }
      );
  at.total = sc.snap(
    o.capTotal ?? (
      <>
        <A>{R}</A> × <O>{C}</O> = <Vi>{R * C}</Vi>.
      </>
    ),
    { work: <><A>{R}</A> × <O>{C}</O> = <Vi>{R * C}</Vi></> }
  );
  return { frames: sc.frames, at: at as Record<ArrayAt, number> };
}

// ===========================================================================
// Groups that are not equal (Unit 1 tab, Check Q4, Practice "Equal groups?")
// ===========================================================================

export type UnequalAt = "ask" | "labels" | "add" | "move" | "skip" | "total";

/**
 * Bags holding `counts` dots. Not equal: the labels turn red and the bags are
 * added ("4 + 4 = 8. 8 + 3 = 11."). `move` (the Watch tab, Mr. Lee's U1 note):
 * one dot moves from bag `from` INTO bag `to` (into its picture, at its new
 * spot), so every bag has the same; then skip count. Equal bags: the labels
 * stay orange and the bags are skip counted.
 */
export function unequalScene(counts: number[], o: { move?: [number, number]; capAsk?: ReactNode } = {}): Built<UnequalAt> {
  const Gn = counts.length;
  const maxN = Math.max(...counts);
  const lay = bagsLayout(Gn, maxN, { maxN, minW: 320 });
  const sc = new DotScene(lay.W, lay.H);
  const equal = counts.every((n) => n === counts[0]);
  counts.forEach((n, i) => {
    const b = lay.bag(i);
    sc.mark("b", `bag${i}`, { t: "r", x: b.x, y: b.y, w: lay.bw, h: lay.bh, rx: 14, fill: PAPER, stroke: BLUE, sw: 2.5 });
    bagDotPos(b.x, b.y, lay.bw, lay.bh, n, lay.sp).forEach((p, k) => sc.mark("d", `d${i}_${k}`, { t: "c", x: p.x, y: p.y, r: 6.5, fill: BLUE_S, stroke: BLUE }));
    txt(sc, `in${i}`, b.x + lay.bw / 2, b.y + lay.bh + 20, String(n), ORANGE, 16);
    txt(sc, `run${i}`, b.x + lay.bw / 2, b.y - 8, "", VIOLET, 18);
  });
  const at: Partial<Record<UnequalAt, number>> = {};
  at.ask = sc.snap(o.capAsk ?? <>Are these equal groups?</>);
  if (equal) {
    at.labels = sc.snap(
      <>
        Every bag has <O>{counts[0]}</O>. They are <A>equal groups</A>.
      </>
    );
  } else {
    counts.forEach((_, i) => sc.m("t", `in${i}`, { op: 1, fill: RED }).m("b", `bag${i}`, { stroke: RED }));
    at.labels = sc.snap(
      <>
        <O>{counts.slice(0, -1).join(", ")}</O> and <O>{counts[Gn - 1]}</O>. Not the same. <Rd>Not equal groups.</Rd>
      </>
    );
  }
  let run = 0;
  const sums: string[] = [];
  if (!o.move) {
    counts.forEach((n, i) => {
      run += n;
      sc.m("t", `run${i}`, { text: String(run), op: 1, delay: 200 + i * 700 });
      if (i > 0) sums.push(`${run - n} + ${n} = ${run}`);
    });
    at.add = sc.snap(
      equal ? (
        <>
          Skip count by <O>{counts[0]}s</O>: {skipList(counts[0], Gn)}.
        </>
      ) : (
        <>Add them: {sums.join(". ")}.</>
      ),
      { work: <Vi>{run}</Vi> }
    );
    at.move = at.skip = at.total = at.add;
    return { frames: sc.frames, at: at as Record<UnequalAt, number> };
  }
  // The Watch: one dot moves into the other bag's picture.
  const [from, to] = o.move;
  const next = counts.slice();
  next[from] -= 1;
  next[to] += 1;
  const posOf = (i: number, n: number) => bagDotPos(lay.bag(i).x, lay.bag(i).y, lay.bw, lay.bh, n, lay.sp);
  const fromNew = posOf(from, next[from]);
  const toNew = posOf(to, next[to]);
  for (let k = 0; k < next[from]; k++) sc.m("d", `d${from}_${k}`, { x: fromNew[k].x, y: fromNew[k].y });
  for (let k = 0; k < counts[to]; k++) sc.m("d", `d${to}_${k}`, { x: toNew[k].x, y: toNew[k].y });
  const mover = `d${from}_${counts[from] - 1}`;
  sc.m("d", mover, { x: toNew[counts[to]].x, y: toNew[counts[to]].y, fill: VIOLET_S, stroke: VIOLET });
  next.forEach((n, i) => sc.m("t", `in${i}`, { text: String(n), fill: ORANGE }).m("b", `bag${i}`, { stroke: BLUE }));
  at.move = sc.snap(
    <>
      Move <Vi>1 dot</Vi> into the {to === 1 ? "second" : "next"} bag. Now every bag has <O>{next[0]}</O>.
    </>
  );
  for (let i = 0; i < Gn; i++) sc.m("t", `run${i}`, { text: String(next[0] * (i + 1)), op: 1, delay: 200 + i * SKIP_MS }).m("b", `bag${i}`, { stroke: VIOLET, sw: 3.5, delay: 200 + i * SKIP_MS });
  at.skip = sc.snap(
    <>
      Skip count by <O>{next[0]}s</O>: {skipList(next[0], Gn)}.
    </>,
    { work: <>{skipList(next[0], Gn - 1)}, <Vi>{next[0] * Gn}</Vi></> }
  );
  at.add = at.skip;
  at.total = sc.snap(
    <>
      Now they are equal groups. <A>{Gn}</A> groups of <O>{next[0]}</O>. <A>{Gn}</A> × <O>{next[0]}</O> = <Vi>{next[0] * Gn}</Vi>.
    </>,
    { work: <><A>{Gn}</A> × <O>{next[0]}</O> = <Vi>{next[0] * Gn}</Vi></> }
  );
  return { frames: sc.frames, at: at as Record<UnequalAt, number> };
}

// ===========================================================================
// Unit 2 stories: one group joins another (add), ribbons, "times as many"
// ===========================================================================

export type AddAt = "a" | "b" | "notEq" | "join" | "total";

/** "Ana has 4 apples. Ben gives her 5 more." Not equal groups: the 5 join the 4 (no counting on: 4 + 5 = 9 is known). */
export function addScene(a: number, b: number, o: { capA?: ReactNode; capB?: ReactNode; capTotal?: ReactNode; full?: boolean; labB?: string } = {}): Built<AddAt> {
  const big = bagSize(a + b);
  const small = bagSize(b);
  const W = 30 + big.w + 40 + small.w + 30;
  const H = 40 + big.h + 46;
  const sc = new DotScene(Math.max(W, 320), H);
  const ax = 30;
  const bx = ax + big.w + 40;
  const y = 30;
  sc.mark("b", "A", { t: "r", x: ax, y, w: big.w, h: big.h, rx: 14, fill: PAPER, stroke: BLUE, sw: 2.5 });
  sc.mark("b", "B", { t: "r", x: bx, y, w: small.w, h: small.h, rx: 14, fill: PAPER, stroke: ORANGE, sw: 2.5, op: o.full ? 1 : 0 });
  const inA = bagDotPos(ax, y, big.w, big.h, a + b);
  const inB = bagDotPos(bx, y, small.w, small.h, b);
  for (let k = 0; k < a; k++) sc.mark("d", `a${k}`, { t: "c", x: inA[k].x, y: inA[k].y, r: 6.5, fill: BLUE_S, stroke: BLUE });
  for (let k = 0; k < b; k++) sc.mark("d", `b${k}`, { t: "c", x: inB[k].x, y: inB[k].y, r: 6.5, fill: palette.bSoft, stroke: ORANGE, op: o.full ? 1 : 0 });
  txt(sc, "la", ax + big.w / 2, y + big.h + 22, String(a), BLUE, 16, 1);
  txt(sc, "lb", bx + small.w / 2, y + small.h + 22, o.labB ?? `${b} more`, ORANGE, 16, o.full ? 1 : 0);
  const at: Partial<Record<AddAt, number>> = {};
  at.a = o.full ? -1 : sc.snap(o.capA ?? <>A group of <A>{a}</A>.</>);
  sc.m("b", "B", { op: 1 }).m("t", "lb", { op: 1 });
  for (let k = 0; k < b; k++) sc.m("d", `b${k}`, { op: 1 });
  at.b = sc.snap(o.capB ?? <>Then <O>{b} more</O> come.</>);
  if (at.a < 0) at.a = at.b;
  sc.m("b", "A", { stroke: RED }).m("b", "B", { stroke: RED });
  at.notEq = sc.snap(
    <>
      A group of <A>{a}</A> and a group of <O>{b}</O>. Not the same size. <Rd>Not equal groups.</Rd>
    </>
  );
  sc.m("b", "A", { stroke: BLUE }).m("b", "B", { op: 0 }).m("t", "lb", { op: 0 });
  for (let k = 0; k < b; k++) sc.m("d", `b${k}`, { x: inA[a + k].x, y: inA[a + k].y, delay: k * 120 });
  sc.m("t", "la", { text: String(a + b), fill: VIOLET, delay: 900 });
  // Round 3 (E3-46): two groups side by side (`full`) don't "join"; we put them together.
  at.join = sc.snap(
    o.full ? (
      <>
        Put them together. That is adding: <A>{a}</A> + <O>{b}</O> = <Vi>{a + b}</Vi>.
      </>
    ) : (
      <>
        The <O>{b}</O> join the <A>{a}</A>. That is adding: <A>{a}</A> + <O>{b}</O> = <Vi>{a + b}</Vi>.
      </>
    ),
    { work: <><A>{a}</A> + <O>{b}</O> = <Vi>{a + b}</Vi></> }
  );
  at.total = sc.snap(o.capTotal ?? <>The same numbers, but we add. Not ×.</>);
  return { frames: sc.frames, at: at as Record<AddAt, number> };
}

export type RibbonAt = "one" | "all" | "line" | "skip" | "total";

/** Ribbons laid end to end (decision 9A; Mr. Lee's note: no ruler needed, the story states the facts). */
export function ribbonScene(Gn: number, L: number, o: { thing?: [string, string]; unit?: string; capOne?: ReactNode; capAll?: ReactNode; capTotal?: ReactNode; full?: boolean } = {}): Built<RibbonAt> {
  const [one, many] = o.thing ?? ["ribbon", "ribbons"];
  const unit = o.unit ?? "feet";
  const u = Math.max(9, Math.min(32, Math.floor(330 / (Gn * L))));
  const W = Math.max(340, Gn * L * u + 70);
  const rowGap = 24;
  const yLine = 40;
  const yStack = yLine + 40;
  const H = yStack + Gn * rowGap + 20;
  const sc = new DotScene(W, H);
  const x0 = 30;
  for (let i = 0; i < Gn; i++) {
    sc.mark("b", `rib${i}`, { t: "r", x: x0, y: yStack + i * rowGap, w: L * u, h: 14, rx: 5, fill: i % 2 ? "#f6c37a" : palette.bSoft, stroke: ORANGE, sw: 2, op: o.full || i === 0 ? 1 : 0 });
    txt(sc, `rl${i}`, x0 + L * u + 8, yStack + i * rowGap + 12, `${L} ${unit}`, ORANGE, 13, o.full || i === 0 ? 1 : 0, "start");
    txt(sc, `run${i}`, x0 + (i + 1) * L * u, yLine - 8, String(L * (i + 1)), VIOLET, 16);
    sc.mark("t", `tk${i}`, { t: "l", x1: x0 + (i + 1) * L * u, y1: yLine - 2, x2: x0 + (i + 1) * L * u, y2: yLine + 20, stroke: VIOLET, sw: 2.5, op: 0 });
  }
  const at: Partial<Record<RibbonAt, number>> = {};
  at.one = o.full
    ? -1
    : sc.snap(
        o.capOne ?? (
          <>
            Each {one} is <O>{L} {unit}</O> long.
          </>
        )
      );
  for (let i = 0; i < Gn; i++) sc.m("b", `rib${i}`, { op: 1, delay: i * 200 }).m("t", `rl${i}`, { op: 1, delay: i * 200 });
  at.all = sc.snap(o.capAll ?? <>There are <A>{plural(Gn, one, many)}</A>.</>);
  if (at.one < 0) at.one = at.all;
  for (let i = 0; i < Gn; i++) sc.m("b", `rib${i}`, { x: x0 + i * L * u, y: yLine + 2, delay: i * 250 }).m("t", `rl${i}`, { op: 0 });
  at.line = sc.snap(<>Lay them end to end.</>);
  for (let i = 0; i < Gn; i++) sc.m("t", `run${i}`, { op: 1, delay: 200 + i * SKIP_MS }).m("t", `tk${i}`, { op: 1, delay: 200 + i * SKIP_MS });
  at.skip = sc.snap(
    <>
      Skip count by <O>{L}s</O>: {skipList(L, Gn)}.
    </>,
    { work: <>{skipList(L, Gn - 1)}{Gn > 1 ? ", " : ""}<Vi>{Gn * L}</Vi></> }
  );
  at.total = sc.snap(
    o.capTotal ?? (
      <>
        <A>{Gn}</A> × <O>{L}</O> = <Vi>{Gn * L}</Vi>. That is <Vi>{Gn * L} {unit}</Vi>.
      </>
    ),
    { work: <><A>{Gn}</A> × <O>{L}</O> = <Vi>{Gn * L}</Vi></> }
  );
  return { frames: sc.frames, at: at as Record<RibbonAt, number> };
}

export type TimesAt = "small" | "groups" | "skip" | "total";

/** "Mia has 3 stickers. Jo has 4 times as many." (decision 8B: kept as an informal group): 4 groups of 3. */
export function timesAsManyScene(small: number, k: number, o: { who?: [string, string]; thing?: string; full?: boolean } = {}): Built<TimesAt> {
  const [p1, p2] = o.who ?? ["Mia", "Jo"];
  const thing = o.thing ?? "stickers";
  const sz = bagSize(small);
  const lay = bagsLayout(k, small, { top: 30 + sz.h + 50, minW: 340 });
  const sc = new DotScene(lay.W, lay.H);
  const mx = lay.bag(0).x;
  sc.mark("b", "mia", { t: "r", x: mx, y: 30, w: lay.bw, h: lay.bh, rx: 14, fill: PAPER, stroke: ORANGE, sw: 2.5 });
  bagDotPos(mx, 30, lay.bw, lay.bh, small).forEach((p, j) => sc.mark("d", `m${j}`, { t: "c", x: p.x, y: p.y, r: 6.5, fill: palette.bSoft, stroke: ORANGE }));
  txt(sc, "lm", mx + lay.bw + 10, 30 + lay.bh / 2 + 6, `${p1}: ${small}`, ORANGE, 15, 1, "start");
  for (let i = 0; i < k; i++) {
    const b = lay.bag(i);
    sc.mark("b", `bag${i}`, { t: "r", x: b.x, y: b.y, w: lay.bw, h: lay.bh, rx: 14, fill: PAPER, stroke: BLUE, sw: 2.5, op: o.full ? 1 : 0 });
    lay.dots(i).forEach((p, j) => sc.mark("d", `d${i}_${j}`, { t: "c", x: p.x, y: p.y, r: 6.5, fill: BLUE_S, stroke: BLUE, op: o.full ? 1 : 0 }));
    txt(sc, `run${i}`, b.x + lay.bw / 2, b.y - 8, String(small * (i + 1)), VIOLET, 17);
  }
  txt(sc, "lj", lay.bag(0).x, lay.bag(0).y - 26, `${p2}: ${k} groups of ${small}`, BLUE, 15, o.full ? 1 : 0, "start");
  const at: Partial<Record<TimesAt, number>> = {};
  at.small = o.full ? -1 : sc.snap(<>{p1} has <O>{small} {thing}</O>.</>);
  for (let i = 0; i < k; i++) {
    sc.m("b", `bag${i}`, { op: 1, delay: i * 250 });
    lay.dots(i).forEach((_, j) => sc.m("d", `d${i}_${j}`, { op: 1, delay: i * 250 }));
  }
  sc.m("t", "lj", { op: 1 });
  at.groups = sc.snap(
    <>
      {p2} has <A>{k}</A> times as many. That is <A>{k}</A> groups of <O>{small}</O>.
    </>
  );
  if (at.small < 0) at.small = at.groups;
  for (let i = 0; i < k; i++) sc.m("t", `run${i}`, { op: 1, delay: 200 + i * SKIP_MS }).m("b", `bag${i}`, { stroke: VIOLET, sw: 3.5, delay: 200 + i * SKIP_MS });
  at.skip = sc.snap(
    <>
      Skip count by <O>{small}s</O>: {skipList(small, k)}.
    </>,
    { work: <>{skipList(small, k - 1)}{k > 1 ? ", " : ""}<Vi>{small * k}</Vi></> }
  );
  at.total = sc.snap(
    <>
      <A>{k}</A> × <O>{small}</O> = <Vi>{small * k}</Vi>. {p2} has <Vi>{small * k}</Vi> {thing}.
    </>,
    { work: <><A>{k}</A> × <O>{small}</O> = <Vi>{small * k}</Vi></> }
  );
  return { frames: sc.frames, at: at as Record<TimesAt, number> };
}

// ===========================================================================
// Unit 3: turn it, break it apart, three numbers
// ===========================================================================

export type TurnAt = "ask" | "turn" | "now" | "skip" | "same";

export function turnScene(R: number, C: number, o: { hard?: boolean } = {}): Built<TurnAt> {
  // Round 1 (C1-04): bigger dots and less side margin, so the pair picture fills its column at 820 wide.
  const sp = Math.max(20, Math.min(32, Math.floor(250 / Math.max(R, C))));
  const gap = 8;
  const ext = (n: number) => (n - 1) * sp + Math.floor((n - 1) / 5) * gap;
  const big = Math.max(ext(R), ext(C));
  const W = Math.max(300, big + 190);
  const H = big + 90;
  const cx = W / 2 - 10;
  const cy = 40 + big / 2;
  const sc = new DotScene(W, H);
  const dx = (c: number) => -ext(C) / 2 + c * sp + Math.floor(c / 5) * gap;
  const dy = (r: number) => -ext(R) / 2 + r * sp + Math.floor(r / 5) * gap;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) sc.mark("d", `d${r}_${c}`, { t: "c", x: cx + dx(c), y: cy + dy(r), r: sp * 0.3, fill: BLUE_S, stroke: BLUE });
  sc.tf("d", "rotate(0deg)", [cx, cy]);
  txt(sc, "topA", cx, cy - ext(R) / 2 - 18, `${C} in each row`, ORANGE, 15, 1);
  txt(sc, "leftA", cx - ext(C) / 2 - 16, cy + 5, `${R} rows`, BLUE, 15, 1, "end");
  txt(sc, "topB", cx, cy - ext(C) / 2 - 18, `${R} in each row`, ORANGE, 15);
  txt(sc, "leftB", cx - ext(R) / 2 - 16, cy + 5, `${C} rows`, BLUE, 15, 0, "end");
  // After the turn, new row k is the old column k, at y = cy + dx(k).
  for (let k = 0; k < C; k++) txt(sc, `run${k}`, cx + ext(R) / 2 + 16, cy + dx(k) + 6, String(R * (k + 1)), VIOLET, 16, 0, "start");
  const at: Partial<Record<TurnAt, number>> = {};
  at.ask = sc.snap(
    o.hard ? (
      <>
        <A>{R}</A> rows of <O>{C}</O>. Skip counting by {C}s is hard.
      </>
    ) : (
      <>
        <A>{R}</A> rows of <O>{C}</O>.
      </>
    )
  );
  sc.tf("d", "rotate(90deg)").m("t", "topA", { op: 0 }).m("t", "leftA", { op: 0 });
  at.turn = sc.snap(<>Turn it.</>);
  sc.m("t", "topB", { op: 1 }).m("t", "leftB", { op: 1 });
  at.now = sc.snap(
    <>
      Now it is <A>{C}</A> rows of <O>{R}</O>. Every dot is still here.
    </>
  );
  for (let k = 0; k < C; k++) sc.m("t", `run${k}`, { op: 1, delay: 200 + k * SKIP_MS });
  at.skip = sc.snap(
    <>
      Skip count by <O>{R}s</O>: {skipList(R, C)}.
    </>,
    { work: <>{skipList(R, C - 1)}, <Vi>{R * C}</Vi></> }
  );
  at.same = sc.snap(
    <>
      {R} × {C} = {C} × {R} = <Vi>{R * C}</Vi>. Turning it does not change the total.
    </>,
    { work: <>{R} × {C} = {C} × {R} = <Vi>{R * C}</Vi></> }
  );
  return { frames: sc.frames, at: at as Record<TurnAt, number> };
}

export type BreakAt = "ask" | "cut" | "short" | "keep" | "green" | "pink" | "whole";

/**
 * R rows of C, cut after `cut` (MG6 Area's cut, as dots): the green part is
 * R rows of cut, the pink part R rows of (C − cut); both keep all R rows.
 * `named`: the cut was someone's ("Leo cuts after 4"), so the ask frame already shows it.
 */
export function breakScene(R: number, C: number, cut: number, o: { hard?: boolean; named?: boolean; capCut?: ReactNode; short?: "green" | "pink" } = {}): Built<BreakAt> {
  const sp = Math.max(20, Math.min(32, Math.floor(250 / Math.max(R, C))));
  const lay = arrayLayout(R, C, { sp, left: 92, right: 70, top: 44, bottom: 30 });
  const sc = new DotScene(lay.W, lay.H);
  putArray(sc, lay, R, C);
  const xCut = (lay.at(0, cut - 1).x + lay.at(0, cut).x) / 2;
  const yTop = lay.y0 - sp / 2 - 4;
  const yBot = lay.bottom(R - 1) + 4;
  sc.mark("l", "cut", { t: "l", x1: xCut, y1: yTop - 8, x2: xCut, y2: yBot + 8, stroke: INK, sw: 4, drawn: !!o.named });
  const xL = lay.at(0, 0).x - sp / 2;
  const xR = lay.right(C - 1);
  sc.mark("l", "kg", { t: "r", x: xL - 3, y: yTop, w: xCut - xL - 2, h: yBot - yTop, rx: 8, stroke: BLUE, sw: 2.5, op: 0 } as never);
  sc.mark("l", "kp", { t: "r", x: xCut + 5, y: yTop, w: xR - xCut - 2, h: yBot - yTop, rx: 8, stroke: BLUE, sw: 2.5, op: 0 } as never);
  txt(sc, "top", (lay.at(0, 0).x + lay.at(0, C - 1).x) / 2, yTop - 12, `${C} in each row`, ORANGE, 15, o.named ? 0 : 1);
  txt(sc, "tg", (lay.at(0, 0).x + lay.at(0, cut - 1).x) / 2, yTop - 12, String(cut), GREEN, 17, o.named ? 1 : 0);
  txt(sc, "tp", (lay.at(0, cut).x + lay.at(0, C - 1).x) / 2, yTop - 12, String(C - cut), PINK, 17, o.named ? 1 : 0);
  txt(sc, "rows", xL - 12, (yTop + yBot) / 2 + 5, `${R} rows`, BLUE, 15, 1, "end");
  for (let r = 0; r < R; r++) {
    const y = lay.at(r, 0).y + 5;
    txt(sc, `gr${r}`, xL - 12, y, String(cut * (r + 1)), GREEN, 14, 0, "end");
    txt(sc, `pr${r}`, xR + 10, y, String((C - cut) * (r + 1)), PINK, 14, 0, "start");
  }
  const color = () => sc.ms("d", blockKeys(0, R, 0, cut), { fill: GREEN_S, stroke: GREEN }).ms("d", blockKeys(0, R, cut, C), { fill: PINK_S, stroke: PINK });
  if (o.named) color();
  // Round 1 (C1-16): a claimed break that loses a row of one part. Round 2 (C2-05):
  // the asked picture is the plain cut (no grey row, so the picture never says "No");
  // the help frame `short` greys that part's last row (left out), and "keep" colors it back.
  const lost = o.short === "green" ? rowKeys(R - 1, 0, cut) : o.short === "pink" ? rowKeys(R - 1, cut, C) : [];
  const at: Partial<Record<BreakAt, number>> = {};
  at.ask = sc.snap(
    o.hard ? (
      <>
        <A>{R}</A> rows of <O>{C}</O>. Skip counting by {C}s is hard.
      </>
    ) : (
      <>
        <A>{R}</A> rows of <O>{C}</O>.
      </>
    )
  );
  if (!o.named) {
    sc.m("l", "cut", { drawn: true }).m("t", "top", { op: 0 }).m("t", "tg", { op: 1 }).m("t", "tp", { op: 1 });
    color();
    at.cut = sc.snap(
      o.capCut ?? (
        <>
          Break the {C} apart: <G>{cut}</G> and <Pk>{C - cut}</Pk>. Cut after {cut}.
        </>
      )
    );
  } else at.cut = at.ask;
  if (o.named && lost.length) {
    sc.ms("d", lost, { fill: PAPER, stroke: MUTED });
    const Part = o.short === "green" ? G : Pk;
    at.short = sc.snap(
      <>
        <Part>{o.short === "green" ? "Green" : "Pink"}</Part>: only {rowsW(R - 1)}. The last row is missing.
      </>
    );
  } else at.short = at.cut;
  sc.m("l", "kg", { op: 1 }).m("l", "kp", { op: 1 }).m("t", "rows", { op: 0 });
  if (lost.length) color();
  at.keep = sc.snap(
    <>
      {R === 2 ? (
        <>
          Both parts keep both rows.
        </>
      ) : (
        <>
          Both parts keep all <A>{R}</A> rows.
        </>
      )}
    </>
  );
  sc.m("l", "kg", { op: 0 }).m("l", "kp", { op: 0 }).m("t", "rows", { op: 1 });
  for (let r = 0; r < R; r++) {
    sc.ms("d", rowKeys(r, 0, cut), { fill: GREEN, delay: 200 + r * SKIP_MS }).m("t", `gr${r}`, { op: 1, delay: 200 + r * SKIP_MS });
  }
  sc.m("t", "rows", { op: 0 });
  at.green = sc.snap(
    <>
      <G>Green</G>: {R} rows of {cut}. Skip count by {cut}s: {skipList(cut, R)}.
    </>,
    { work: <G>{R * cut}</G> }
  );
  for (let r = 0; r < R; r++) sc.ms("d", rowKeys(r, cut, C), { fill: PINK, delay: 200 + r * SKIP_MS }).m("t", `pr${r}`, { op: 1, delay: 200 + r * SKIP_MS });
  at.pink = sc.snap(
    <>
      <Pk>Pink</Pk>: {R} rows of {C - cut}. Skip count by {C - cut}s: {skipList(C - cut, R)}.
    </>,
    { work: <Pk>{R * (C - cut)}</Pk> }
  );
  at.whole = sc.snap(
    <>
      Add the parts: <G>{R * cut}</G> + <Pk>{R * (C - cut)}</Pk> = <Vi>{R * C}</Vi>. So {R} × {C} = <Vi>{R * C}</Vi>.
    </>,
    { work: <><A>{R}</A> × <O>{C}</O> = <G>{R * cut}</G> + <Pk>{R * (C - cut)}</Pk> = <Vi>{R * C}</Vi></> }
  );
  return { frames: sc.frames, at: at as Record<BreakAt, number> };
}

export type ThreeAt = "ask" | "pair" | "skip" | "ten" | "other" | "same";

/**
 * a × 2 × 5: a trays, each 2 rows of 5. Multiply two numbers first (Mr. Lee's
 * U2 note: either way works). `otherFirst`: a × 2 first (rows of 5). Round 1
 * (C1-14): `fivesFirst`: a × 5 first (the top row of each tray), then double.
 */
export function threeScene(a: number, o: { otherFirst?: boolean; fivesFirst?: boolean; watch?: boolean; noun?: [string, string] } = {}): Built<ThreeAt> {
  const [one, many] = o.noun ?? ["tray", "trays"];
  const lay = bagsLayout(a, 10, { minW: 340 });
  const sc = new DotScene(lay.W, lay.H);
  for (let i = 0; i < a; i++) {
    const b = lay.bag(i);
    sc.mark("b", `bag${i}`, { t: "r", x: b.x, y: b.y, w: lay.bw, h: lay.bh, rx: 12, fill: PAPER, stroke: BLUE, sw: 2.5 });
    lay.dots(i).forEach((p, k) => sc.mark("d", `d${i}_${k}`, { t: "c", x: p.x, y: p.y, r: 6.5, fill: BLUE_S, stroke: BLUE }));
    txt(sc, `ten${i}`, b.x + lay.bw / 2, b.y + lay.bh + 20, "10", ORANGE, 16);
    txt(sc, `rw${i}`, b.x + lay.bw / 2, b.y + lay.bh + 20, `rows ${2 * i + 1}, ${2 * i + 2}`, BLUE, 13);
    txt(sc, `run${i}`, b.x + lay.bw / 2, b.y - 8, String(10 * (i + 1)), VIOLET, 17);
  }
  const at: Partial<Record<ThreeAt, number>> = {};
  at.ask = sc.snap(
    <>
      <A>{plural(a, one, many)}</A>. Each {one} has 2 rows of 5.
    </>,
    { work: <>{a} × 2 × 5</> }
  );
  const tenPath = () => {
    for (let i = 0; i < a; i++) sc.m("t", `ten${i}`, { op: 1 });
    at.pair = sc.snap(
      <>
        Multiply two numbers first. Pick two that are easy: 2 × 5 = <O>10</O> in each {one}.
      </>,
      { work: <>{a} × <O>10</O></> }
    );
    for (let i = 0; i < a; i++) sc.m("t", `run${i}`, { op: 1, delay: 200 + i * SKIP_MS }).m("b", `bag${i}`, { stroke: VIOLET, sw: 3.5, delay: 200 + i * SKIP_MS });
    at.skip = sc.snap(<>Skip count by 10s: {skipList(10, a)}.</>);
    at.ten = sc.snap(
      <>
        {a} × 10 = <Vi>{10 * a}</Vi>.
      </>,
      { work: <>{a} × 10 = <Vi>{10 * a}</Vi></> }
    );
  };
  const otherPath = (first: boolean) => {
    for (let i = 0; i < a; i++) sc.m("t", `ten${i}`, { op: 0 }).m("t", `run${i}`, { op: 0 }).m("t", `rw${i}`, { op: 1 }).m("b", `bag${i}`, { stroke: BLUE, sw: 2.5 });
    if (first) {
      // Round 1 (C1-14): a × 2 first is its own step (the rows), then the rows of 5.
      at.pair = at.skip = sc.snap(
        <>
          {a} × 2 = <A>{2 * a}</A> rows.
        </>,
        { work: <>{a} × 2 = <A>{2 * a}</A></> }
      );
      for (let i = 0; i < a; i++) sc.m("b", `bag${i}`, { stroke: VIOLET, sw: 3.5, delay: 200 + i * SKIP_MS });
    }
    const k = sc.snap(
      first && 2 * a > 10 ? (
        // Round 3 (C3-08): past 10 rows, 10 rows of 5 first.
        <>
          <A>{2 * a}</A> rows of 5. 10 rows of 5 is 50. {2 * a - 10} more rows: 50 + {5 * (2 * a - 10)} = <Vi>{10 * a}</Vi>.
        </>
      ) : first ? (
        <>
          <A>{2 * a}</A> rows of 5. Skip count by 5s, {2 * a} times: <Vi>{10 * a}</Vi>.
        </>
      ) : (
        <>
          Or do {a} × 2 first: <A>{2 * a}</A> rows. <A>{2 * a}</A> rows of 5 is <Vi>{10 * a}</Vi> too.
        </>
      ),
      { work: <><A>{2 * a}</A> × 5 = <Vi>{10 * a}</Vi></> }
    );
    return k;
  };
  if (o.fivesFirst) {
    // a × 5 first: the top row of every tray is a rows of 5; the bottom rows are the same, so double.
    const top = (i: number) => Array.from({ length: 5 }, (_, k) => `d${i}_${k}`);
    const bot = (i: number) => Array.from({ length: 5 }, (_, k) => `d${i}_${k + 5}`);
    for (let i = 0; i < a; i++) sc.ms("d", top(i), { fill: GREEN_S, stroke: GREEN, delay: 200 + i * SKIP_MS });
    at.pair = at.skip = sc.snap(
      <>
        The top rows: {a} × 5 = <G>{5 * a}</G>.
      </>,
      { work: <>{a} × 5 = <G>{5 * a}</G></> }
    );
    for (let i = 0; i < a; i++) sc.ms("d", bot(i), { fill: PINK_S, stroke: PINK, delay: 200 + i * 150 });
    at.ten = at.other = sc.snap(
      <>
        The bottom rows are the same. Double it: <G>{5 * a}</G> + <Pk>{5 * a}</Pk> = <Vi>{10 * a}</Vi>.
      </>,
      { work: <><G>{5 * a}</G> + <Pk>{5 * a}</Pk> = <Vi>{10 * a}</Vi></> }
    );
  } else if (o.otherFirst) {
    at.other = at.ten = otherPath(true);
  } else {
    tenPath();
    at.other = o.watch ? otherPath(false) : at.ten;
  }
  at.same = o.watch ? sc.snap(<>The same total either way. Pick the two that are easy.</>, { work: <>{a} × 2 × 5 = <Vi>{10 * a}</Vi></> }) : at.ten;
  return { frames: sc.frames, at: at as Record<ThreeAt, number> };
}

// ===========================================================================
// Unit 4: a fact's strategy on one array of dots (decision 10B)
// ===========================================================================

export type FactAt = "ask" | "add" | "known" | "extra" | "total";

/** The strategy for a × b (mfLogic.factPlan), on a rows of b. */
export function factScene(p: FactPlan, o: { hint?: boolean; tail?: ReactNode } = {}): Built<FactAt> {
  const { a, b, total } = p;
  const at: Partial<Record<FactAt, number>> = {};
  if (p.kind === "zero" || a === 0) {
    const sc = new DotScene(320, 120);
    sc.mark("b", "none", { t: "r", x: 70, y: 30, w: 180, h: 50, rx: 12, stroke: MUTED, sw: 2.5, dash: "7 6" });
    txt(sc, "no", 160, 62, "no rows", MUTED, 16, 1);
    at.ask = at.add = sc.snap(<><A>0</A> rows of <O>{b}</O>.</>);
    at.known = at.extra = sc.snap(<>There are no rows, so there are no dots.</>);
    at.total = sc.snap(<>0 × {b} = <Vi>0</Vi>.</>, { work: <>0 × {b} = <Vi>0</Vi></> });
    return { frames: sc.frames, at: at as Record<FactAt, number> };
  }
  const rows = p.kind === "nine" ? 10 : a;
  const sp = Math.max(16, Math.min(28, Math.floor(210 / Math.max(rows, b))));
  const lay = arrayLayout(rows, b, { sp, left: 100, right: 128, top: 40, bottom: 34 });
  const sc = new DotScene(lay.W, lay.H);
  putArray(sc, lay, rows, b);
  const xL = lay.at(0, 0).x - sp / 2 - 4;
  const xR = lay.right(b - 1) + 4;
  const yOf = (r: number) => lay.at(r, 0).y;
  const box = (key: string, r0: number, r1: number, color: string, c0 = 0, c1 = b) =>
    sc.mark("r", key, { t: "r", x: lay.at(0, c0).x - sp / 2 - 3, y: yOf(r0) - sp / 2 - 2, w: lay.at(0, c1 - 1).x - lay.at(0, c0).x + sp + 6, h: yOf(r1 - 1) - yOf(r0) + sp + 4, rx: 8, stroke: color, sw: 3, op: 0 });
  const side = (key: string, y: number, text: string, color: string) => txt(sc, key, xR + 12, y, text, color, 16, 0, "start");
  txt(sc, "rows", xL - 8, (yOf(0) + yOf(a - 1)) / 2 + 5, rowsW(a), BLUE, 14, 1, "end");
  const ask = (cap: ReactNode) => sc.snap(cap, { work: <><A>{a}</A> × <O>{b}</O></> });
  const colCount = (step: number, word: string) => {
    for (let c = 0; c < b; c++) {
      sc.mark("r", `col${c}`, { t: "r", x: lay.at(0, c).x - sp * 0.42, y: yOf(0) - sp * 0.45, w: sp * 0.84, h: yOf(step - 1) - yOf(0) + sp * 0.9, rx: 6, stroke: VIOLET, sw: 2.2, op: 0 });
      txt(sc, `cn${c}`, lay.at(0, c).x, lay.bottom(step - 1) + 16, String(step * (c + 1)), VIOLET, 12);
    }
    for (let c = 0; c < b; c++) sc.m("r", `col${c}`, { op: 1, delay: 200 + c * SKIP_MS }).m("t", `cn${c}`, { op: 1, delay: 200 + c * SKIP_MS });
    return (
      <>
        Each column {word}. Skip count by {step}s: {skipList(step, b)}.
      </>
    );
  };
  if (p.kind === "one") {
    at.ask = at.add = ask(
      <>
        <A>{rowsW(a)}</A> of <O>{b}</O>.
      </>
    );
    at.known = at.extra = sc.snap(a === 1 ? <>1 row of <O>{b}</O> is just <O>{b}</O>.</> : <>Each row has 1. {a} rows of 1 is {a}.</>);
    at.total = sc.snap(<>{a} × {b} = <Vi>{total}</Vi>.</>, { work: <><A>{a}</A> × <O>{b}</O> = <Vi>{total}</Vi></> });
    return { frames: sc.frames, at: at as Record<FactAt, number> };
  }
  if (p.kind === "fives" || p.kind === "tens") {
    at.ask = at.add = ask(
      <>
        <A>{a}</A> rows of <O>{b}</O>.
      </>
    );
    at.known = at.extra = sc.snap(colCount(a, a === 10 ? "is a ten" : "has 5"), { work: skipList(a, b) });
    at.total = sc.snap(
      a === 10 ? (
        <>
          10 rows of {b} is {b} tens: <Vi>{total}</Vi>. So 10 × {b} = <Vi>{total}</Vi>.
        </>
      ) : (
        <>
          So 5 × {b} = <Vi>{total}</Vi>.
        </>
      ),
      { work: <><A>{a}</A> × <O>{b}</O> = <Vi>{total}</Vi></> }
    );
    return { frames: sc.frames, at: at as Record<FactAt, number> };
  }
  if (p.kind === "nine") {
    sc.ms("d", rowKeys(9, 0, b), { op: 0, fill: VIOLET_S, stroke: VIOLET });
    at.ask = ask(
      <>
        <A>9</A> rows of <O>{b}</O>. 10 rows would be easier.
      </>
    );
    sc.ms("d", rowKeys(9, 0, b), { op: 1 });
    side("plus1", yOf(9) + 5, "+ 1 row", VIOLET);
    sc.m("t", "plus1", { op: 1 });
    at.add = sc.snap(
      <>
        Add <Vi>1 more row</Vi>. Now it is 10 rows of <O>{b}</O>.
      </>
    );
    const cap = colCount(10, "is a ten");
    at.known = sc.snap(
      <>
        {cap} 10 rows of {b} is {b} tens: {10 * b}.
      </>,
      { work: <>10 × {b} = {10 * b}</> }
    );
    for (let c = 0; c < b; c++) sc.m("r", `col${c}`, { op: 0 }).m("t", `cn${c}`, { op: 0 });
    sc.mark("l", "slash", { t: "l", x1: xL - 6, y1: yOf(9) + 8, x2: xR + 6, y2: yOf(9) - 8, stroke: RED, sw: 4, drawn: false });
    sc.m("l", "slash", { drawn: true }).ms("d", rowKeys(9, 0, b), { fill: RED_S, stroke: RED }).m("t", "plus1", { text: `− ${b}`, fill: RED });
    at.extra = sc.snap(
      <>
        9 rows is 10 rows take away 1 row. Take away <Rd>1 row of {b}</Rd>.
      </>,
      { work: <>9 × {b} = 10 × {b} − {b}</> }
    );
    side("res", (yOf(0) + yOf(8)) / 2, `= ${total}`, VIOLET);
    sc.m("t", "res", { op: 1 });
    at.total = sc.snap(
      <>
        {10 * b} − {b} = <Vi>{total}</Vi>. So 9 × {b} = <Vi>{total}</Vi>.
      </>,
      { work: <>{10 * b} − <Rd>{b}</Rd> = <Vi>{total}</Vi></> }
    );
    return { frames: sc.frames, at: at as Record<FactAt, number> };
  }
  if (p.kind === "neighbor") {
    at.ask = at.add = ask(
      <>
        <A>{a}</A> rows of <O>{b}</O>. Start from {a} × {a}.
      </>
    );
    box("sq", 0, a, VIOLET, 0, a);
    side("lsq", (yOf(0) + yOf(a - 1)) / 2, `${a} × ${a} = ${a * a}`, VIOLET);
    sc.m("r", "sq", { op: 1 }).m("t", "lsq", { op: 1 });
    sc.ms("d", rowKeys(0, a, a), { op: 1 });
    for (let r = 0; r < a; r++) sc.m("d", `d${r}_${a}`, { op: 0.25 });
    at.known = sc.snap(
      <>
        {a} rows of {a} is a square: <Vi>{a * a}</Vi>.
      </>,
      { work: <>{a} × {a} = {a * a}</> }
    );
    for (let r = 0; r < a; r++) sc.m("d", `d${r}_${a}`, { op: 1, fill: PINK_S, stroke: PINK, delay: 150 + r * 260 });
    side("lx", yOf(a - 1) + 26, `+ ${a}`, PINK);
    sc.m("t", "lx", { op: 1 });
    at.extra = sc.snap(
      <>
        <Pk>One more</Pk> in each row: <Pk>{a}</Pk> more.
      </>,
      { work: <Pk>+ {a}</Pk> }
    );
    sc.m("t", "lx", { text: `+ ${a} = ${total}`, fill: VIOLET });
    at.total = sc.snap(
      <>
        {a * a} + <Pk>{a}</Pk> = <Vi>{total}</Vi>. So {a} × {b} = <Vi>{total}</Vi>.
      </>,
      { work: <>{a * a} + <Pk>{a}</Pk> = <Vi>{total}</Vi></> }
    );
    return { frames: sc.frames, at: at as Record<FactAt, number> };
  }
  // plus / double: a base block of rows (green) and the extra rows (pink).
  const base = p.base!;
  const extra = p.extra!;
  at.ask = at.add = ask(
    <>
      <A>{a}</A> rows of <O>{b}</O>. Start from a fact you know.
    </>
  );
  box("rg", 0, base.rows, GREEN);
  box("rp", base.rows, a, PINK);
  side("lg", (yOf(0) + yOf(base.rows - 1)) / 2 + 5, `${base.rows} × ${b} = ${base.value}`, GREEN);
  side("lp", (yOf(base.rows) + yOf(a - 1)) / 2 + 5, `+ ${extra.value}`, PINK);
  sc.ms("d", blockKeys(0, base.rows, 0, b), { fill: GREEN_S, stroke: GREEN }).m("r", "rg", { op: 1 }).m("t", "lg", { op: 1 });
  const baseWords = base.rows === 1 ? <>The top row: <G>{b}</G>.</> : <>The top <G>{rowsW(base.rows)}</G>: <G>{base.rows} × {b} = {base.value}</G>.</>;
  at.known = sc.snap(baseWords, { work: <G>{base.rows} × {b} = {base.value}</G> });
  sc.ms("d", blockKeys(base.rows, a, 0, b), { fill: PINK_S, stroke: PINK }).m("r", "rp", { op: 1 }).m("t", "lp", { op: 1 });
  at.extra = sc.snap(
    p.kind === "double" ? (
      <>
        Double it: <Pk>{extra.rows} more {extra.rows === 1 ? "row" : "rows"}</Pk>, <Pk>{extra.value}</Pk> more.
      </>
    ) : extra.rows === 1 ? (
      <>
        <Pk>One more row</Pk>: <Pk>{b}</Pk> more.
      </>
    ) : (
      <>
        <Pk>{extra.rows} more rows</Pk>: <Pk>{extra.rows} × {b} = {extra.value}</Pk> more.
      </>
    ),
    { work: <Pk>+ {extra.value}</Pk> }
  );
  side("lt", yOf(a - 1) + 28, `= ${total}`, VIOLET);
  sc.m("t", "lt", { op: 1 });
  at.total = sc.snap(
    <>
      <G>{base.value}</G> + <Pk>{extra.value}</Pk> = <Vi>{total}</Vi>. So {a} × {b} = <Vi>{total}</Vi>.
    </>,
    { work: <><A>{a}</A> × <O>{b}</O> = <G>{base.value}</G> + <Pk>{extra.value}</Pk> = <Vi>{total}</Vi></> }
  );
  // Round 1 (C1-20): a closing line for the Watch (e.g. the 3s work the same way).
  if (o.tail) sc.snap(o.tail);
  return { frames: sc.frames, at: at as Record<FactAt, number> };
}

// ===========================================================================
// Unit 5: a column of the table, pairs (even / odd), twins, the 9s
// ===========================================================================

export type ColumnAt = "ask" | "group" | "even";

/**
 * The k column: rows "1 ×" … "n ×"; the first `shown` cells are filled, the
 * rest are "?" (the table hides every product a question asks). Each stop
 * fills the cells up to it, adding k each time. Returns `stops[i]` frames.
 */
export function columnScene(k: number, n: number, o: { shown: number; stops: number[]; watch?: boolean }): Built<ColumnAt> & { stops: number[] } {
  const cw = 64;
  const ch = 24;
  const x = 150;
  const y0 = 34;
  const sc = new DotScene(340, y0 + n * ch + 14);
  sc.mark("b", "hdr", { t: "r", x, y: y0 - ch, w: cw, h: ch, rx: 0, fill: palette.bSoft, stroke: LINE, sw: 1 });
  txt(sc, "hdt", x + cw / 2, y0 - 7, `${k}s`, ORANGE, 15, 1);
  for (let i = 0; i < n; i++) {
    sc.mark("b", `c${i}`, { t: "r", x, y: y0 + i * ch, w: cw, h: ch, rx: 0, fill: PAPER, stroke: LINE, sw: 1 });
    sc.mark("b", `ev${i}`, { t: "r", x: x + 3, y: y0 + i * ch + 3, w: cw - 6, h: ch - 6, rx: 5, stroke: GREEN, sw: 2.5, op: 0 });
    txt(sc, `rn${i}`, x - 10, y0 + i * ch + 17, `${i + 1} ×`, BLUE, 14, 1, "end");
    txt(sc, `q${i}`, x + cw / 2, y0 + i * ch + 17, "?", VIOLET, 15, i < o.shown ? 0 : 1);
    txt(sc, `v${i}`, x + cw / 2, y0 + i * ch + 17, String(k * (i + 1)), INK, 15, i < o.shown ? 1 : 0);
    if (i) txt(sc, `p${i}`, x + cw + 10, y0 + i * ch + 6, `+${k}`, ORANGE, 12, 0, "start");
  }
  const at: Partial<Record<ColumnAt, number>> = {};
  at.ask = sc.snap(
    o.watch ? (
      <>
        The <O>{k}s</O> column. Each answer is some groups of <O>{k}</O>.
      </>
    ) : (
      <>
        The <O>{k}s</O> column.
      </>
    )
  );
  const stops: number[] = [];
  let filled = o.shown;
  for (const s of o.stops) {
    for (let i = filled; i < s; i++) {
      const d = 200 + (i - filled) * 450;
      sc.m("t", `q${i}`, { op: 0, delay: d }).m("t", `v${i}`, { op: 1, delay: d });
      if (i) sc.m("t", `p${i}`, { op: 1, delay: d });
    }
    stops.push(
      sc.snap(
        <>
          Add <O>{k}</O> each time: {skipList(k, s)}.
        </>,
        { work: <>{skipList(k, s - 1)}{s > 1 ? ", " : ""}<Vi>{k * s}</Vi></> }
      )
    );
    filled = s;
  }
  if (o.watch) {
    at.group = sc.snap(
      <>
        Each step down is <A>one more group</A> of <O>{k}</O>.
      </>
    );
    if (isEven(k)) {
      for (let i = 0; i < n; i++) sc.m("b", `ev${i}`, { op: 1, delay: i * 120 });
      at.even = sc.snap(
        <>
          Every answer is <G>even</G>. Groups of {k} always pair up.
        </>
      );
    } else at.even = at.group;
  } else at.group = at.even = stops[stops.length - 1] ?? at.ask;
  return { frames: sc.frames, at: at as Record<ColumnAt, number>, stops };
}

/** Bags in one row of the pairs picture: up to 5; more than 5 go in rows of 4, so two left-overs that pair up are side by side (round 1, C1-01). */
const pairsPerRow = (Gn: number) => (Gn > 5 ? 4 : Gn);
const PAIR_ROW_H = 2 * 17 + 22 + 18;

/** Bags whose dots stand in pairs (one above the other), like MG5 Even/Odd partners. Returns each bag's left-over dot spot. */
function pairBags(sc: DotScene, pre: string, Gn: number, N: number, y0: number, W: number, shown: boolean): { x: number; y: number }[] {
  const sp = 17;
  const cols = Math.ceil(N / 2);
  const bw = cols * sp + 24;
  const bh = 2 * sp + 22;
  const per = pairsPerRow(Gn);
  const gap = Math.max(12, Math.min(30, (W - per * bw) / (per + 1)));
  const x0 = (W - (per * bw + (per - 1) * gap)) / 2;
  const lefts: { x: number; y: number }[] = [];
  for (let i = 0; i < Gn; i++) {
    const bx = x0 + (i % per) * (bw + gap);
    const y = y0 + Math.floor(i / per) * PAIR_ROW_H;
    sc.mark("b", `${pre}bag${i}`, { t: "r", x: bx, y, w: bw, h: bh, rx: 12, fill: PAPER, stroke: BLUE, sw: 2.5, op: shown ? 1 : 0 });
    const cx0 = bx + 12 + sp / 2;
    const yA = y + bh / 2 - sp / 2;
    const yB = y + bh / 2 + sp / 2;
    for (let k = 0; k < N; k++) {
      const col = Math.floor(k / 2);
      sc.mark("d", `${pre}${i}_${k}`, { t: "c", x: cx0 + col * sp, y: k % 2 === 0 ? yA : yB, r: 6, fill: BLUE_S, stroke: BLUE, op: shown ? 1 : 0 });
    }
    for (let p = 0; p < Math.floor(N / 2); p++) sc.mark("l", `${pre}pl${i}_${p}`, { t: "l", x1: cx0 + p * sp, y1: yA + 6, x2: cx0 + p * sp, y2: yB - 6, stroke: GREEN, sw: 3, op: 0 });
    const left = { x: cx0 + Math.floor(N / 2) * sp, y: yA };
    if (N % 2) sc.mark("l", `${pre}left${i}`, { t: "c", x: left.x, y: left.y, r: 10.5, fill: "none", stroke: RED, sw: 2.5, op: 0 } as never);
    lefts.push(left);
  }
  return lefts;
}

export type PairsAt = "ask" | "pairs" | "join" | "result" | "rule";

/** G groups of N: can every dot find a partner? (decision 12A: the pairs picture first, then the rule in words). */
export function pairsScene(Gn: number, N: number, o: { rule?: boolean; capAsk?: ReactNode } = {}): Built<PairsAt> {
  const per = pairsPerRow(Gn);
  const W = Math.max(360, per * (Math.ceil(N / 2) * 17 + 24) + (per + 1) * 16);
  const sc = new DotScene(W, 150 + (Math.ceil(Gn / per) - 1) * PAIR_ROW_H);
  const lefts = pairBags(sc, "p", Gn, N, 40, W, true);
  const T = Gn * N;
  const at: Partial<Record<PairsAt, number>> = {};
  at.ask = sc.snap(
    o.capAsk ?? (
      <>
        <A>{Gn}</A> groups of <O>{N}</O>. Can every dot find a partner?
      </>
    )
  );
  for (let i = 0; i < Gn; i++) for (let p = 0; p < Math.floor(N / 2); p++) sc.m("l", `ppl${i}_${p}`, { op: 1, delay: i * 250 });
  if (N % 2 === 0) {
    at.pairs = sc.snap(
      <>
        Each group of <O>{N}</O> makes {plural(N / 2, "pair")}. Nothing is left over.
      </>
    );
    at.join = at.pairs;
  } else {
    for (let i = 0; i < Gn; i++) sc.m("l", `pleft${i}`, { op: 1, delay: 300 + i * 250 });
    at.pairs = sc.snap(
      <>
        Each group of <O>{N}</O> has <Rd>1 left over</Rd>.
      </>
    );
    const P = Math.floor(Gn / 2);
    for (let q = 0; q < P; q++) {
      const a = lefts[2 * q];
      const b = lefts[2 * q + 1];
      sc.mark("l", `lk${q}`, { t: "l", x1: a.x + 8, y1: a.y - 12, x2: b.x - 8, y2: b.y - 12, stroke: GREEN, sw: 3, drawn: false });
      sc.m("l", `lk${q}`, { drawn: true, delay: q * 300 }).m("l", `pleft${2 * q}`, { op: 0 }).m("l", `pleft${2 * q + 1}`, { op: 0 });
    }
    at.join = sc.snap(
      Gn % 2 === 0 ? (
        <>
          The left-overs pair up too. Nothing is alone.
        </>
      ) : (
        <>
          Two left-overs make a pair. <Rd>One</Rd> is still alone.
        </>
      )
    );
  }
  at.result = sc.snap(
    <>
      {Gn} × {N} = {T}. So {T} is <Vi>{evenWord(T)}</Vi>.
    </>,
    { work: <>{Gn} × {N} = {T}: {evenWord(T)}</> }
  );
  if (o.rule) {
    at.rule = sc.snap(
      N % 2 === 0 ? (
        <>
          A group of <O>{N}</O> always pairs up. Even × any number is <G>even</G>.
        </>
      ) : (
        <>
          {Gn} groups. {N} in each. Both are odd. One dot is left alone. Odd × odd is <Rd>odd</Rd>.
        </>
      )
    );
  } else at.rule = at.result;
  return { frames: sc.frames, at: at as Record<PairsAt, number> };
}

export type TwinsAt = "ask" | "one" | "two" | "line" | "half" | "value";

/**
 * A small times table (1 to `size`). `hideTwin`: the twin's product is a "?".
 * Lights r × c, then its twin c × r across the line. Round 1 (C1-22):
 * `hideAll` (Practice "Twins") prints no product at all: the two lit cells
 * show "?", and only the last frame (`value`, the help) shows their product.
 */
export function twinsScene(r: number, c: number, o: { size?: number; watch?: boolean; hideTwin?: boolean; hideAll?: boolean } = {}): Built<TwinsAt> {
  const n = o.size ?? Math.max(5, r, c);
  const cs = n > 6 ? 26 : 32;
  const x0 = 60;
  const y0 = 16;
  const sc = new DotScene(x0 + (n + 1) * cs + 30, y0 + (n + 1) * cs + 12);
  for (let k = 1; k <= n; k++) {
    sc.mark("b", `hc${k}`, { t: "r", x: x0 + k * cs, y: y0, w: cs, h: cs, rx: 0, fill: palette.bSoft, stroke: LINE, sw: 1 });
    txt(sc, `htc${k}`, x0 + k * cs + cs / 2, y0 + cs * 0.68, String(k), ORANGE, 13, 1);
    sc.mark("b", `hr${k}`, { t: "r", x: x0, y: y0 + k * cs, w: cs, h: cs, rx: 0, fill: BLUE_S, stroke: LINE, sw: 1 });
    txt(sc, `htr${k}`, x0 + cs / 2, y0 + k * cs + cs * 0.68, String(k), BLUE, 13, 1);
  }
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= n; j++) {
      const twin = i === c && j === r;
      const lit = (i === r && j === c) || twin;
      sc.mark("b", `cl${i}_${j}`, { t: "r", x: x0 + j * cs, y: y0 + i * cs, w: cs, h: cs, rx: 0, fill: PAPER, stroke: LINE, sw: 1 });
      const text = o.hideAll ? (lit ? "?" : "") : twin && o.hideTwin ? "?" : String(i * j);
      txt(sc, `ct${i}_${j}`, x0 + j * cs + cs / 2, y0 + i * cs + cs * 0.68, text, text === "?" ? VIOLET : MUTED, 12, 1);
    }
  sc.mark("l", "diag", { t: "l", x1: x0 + cs, y1: y0 + cs, x2: x0 + (n + 1) * cs, y2: y0 + (n + 1) * cs, stroke: "#c4b5fd", sw: 3, drawn: false });
  const at: Partial<Record<TwinsAt, number>> = {};
  // Round 1 (E1-15, E1-14): name the table first; say which number goes where.
  if (o.watch) sc.snap(<>This is a times table. Each spot shows a times fact.</>);
  at.ask = sc.snap(<>The first number is down the side. The second number is across the top.</>);
  sc.m("b", `cl${r}_${c}`, { fill: VIOLET_S, stroke: VIOLET, sw: 2.5 }).m("t", `ct${r}_${c}`, { fill: VIOLET });
  at.one = sc.snap(
    o.hideAll ? (
      <>
        <A>{r}</A> × <O>{c}</O>. {rowsW(r)} of {c}.
      </>
    ) : (
      <>
        <A>{r}</A> × <O>{c}</O> = <Vi>{r * c}</Vi>. {rowsW(r)} of {c}.
      </>
    )
  );
  sc.m("b", `cl${c}_${r}`, { fill: VIOLET_S, stroke: VIOLET, sw: 2.5 }).m("t", `ct${c}_${r}`, o.hideAll ? { fill: VIOLET } : { fill: VIOLET, text: String(r * c) });
  at.two = sc.snap(
    o.hideAll ? (
      <>
        Its twin is <A>{c}</A> × <O>{r}</O>. Turn {rowsW(r)} of {c}. You get {rowsW(c)} of {r}.
      </>
    ) : (
      <>
        <A>{c}</A> × <O>{r}</O> = <Vi>{r * c}</Vi>. Turn {rowsW(r)} of {c}. You get {rowsW(c)} of {r}.
      </>
    )
  );
  sc.m("l", "diag", { drawn: true });
  at.line = sc.snap(<>They are twins across the line.</>);
  // Round 1 (E1-13): the diagonal answers have no twin; no "half as many".
  at.half = o.watch ? sc.snap(<>Most answers have a twin. So there are fewer facts to learn.</>) : at.line;
  if (o.hideAll) {
    sc.m("t", `ct${r}_${c}`, { text: String(r * c) }).m("t", `ct${c}_${r}`, { text: String(r * c) });
    at.value = sc.snap(
      <>
        Twins have the same total: {r} × {c} = {c} × {r} = <Vi>{r * c}</Vi>.
      </>
    );
  } else at.value = at.half;
  return { frames: sc.frames, at: at as Record<TwinsAt, number> };
}

export type NinesAt = "ask" | "end" | "tens" | "sum";

/** The 9s column: add 10, take away 1. Cells 1 … `shown` filled; each next cell is one step (stops). */
export function ninesScene(shown: number, upTo: number, o: { watch?: boolean; digits?: boolean } = {}): Built<NinesAt> & { stops: number[]; adds: number[]; digitsAt: number } {
  const cw = 70;
  const ch = 28;
  const x = 140;
  const y0 = 36;
  const sc = new DotScene(340, y0 + upTo * ch + 14);
  sc.mark("b", "hdr", { t: "r", x, y: y0 - 26, w: cw, h: 26, rx: 0, fill: palette.bSoft, stroke: LINE, sw: 1 });
  txt(sc, "hdt", x + cw / 2, y0 - 8, "9s", ORANGE, 15, 1);
  for (let i = 0; i < upTo; i++) {
    const v = 9 * (i + 1);
    sc.mark("b", `c${i}`, { t: "r", x, y: y0 + i * ch, w: cw, h: ch, rx: 0, fill: PAPER, stroke: LINE, sw: 1 });
    txt(sc, `rn${i}`, x - 10, y0 + i * ch + 19, `${i + 1} ×`, BLUE, 14, 1, "end");
    const on = i < shown;
    txt(sc, `tn${i}`, x + cw / 2 - 1, y0 + i * ch + 20, v >= 10 ? String(Math.floor(v / 10)) : "", BLUE, 17, on ? 1 : 0, "end");
    txt(sc, `on${i}`, x + cw / 2 - 1, y0 + i * ch + 20, String(v % 10), ORANGE, 17, on ? 1 : 0, "start");
    txt(sc, `q${i}`, x + cw / 2, y0 + i * ch + 20, "?", VIOLET, 16, on ? 0 : 1);
    if (i) txt(sc, `pm${i}`, x + cw + 12, y0 + i * ch + 19, "+10 −1", VIOLET, 13, on ? 1 : 0, "start");
    // Round 3 (C3-09, `digits`): a ring around each answer's two digits, lit by the last frame.
    if (o.digits && i) sc.mark("b", `dg${i}`, { t: "r", x: x + 8, y: y0 + i * ch + 3, w: cw - 16, h: ch - 6, rx: 8, stroke: VIOLET, sw: 2.5, op: 0 });
  }
  const at: Partial<Record<NinesAt, number>> = {};
  at.ask = sc.snap(
    o.watch ? (
      <>
        The <O>9s</O> start at 9. Adding 9 is hard. Add 10, take away 1.
      </>
    ) : (
      <>
        The <O>9s</O> column.
      </>
    )
  );
  const stops: number[] = [];
  const adds: number[] = [];
  for (let i = shown; i < upTo; i++) {
    const prev = 9 * i;
    sc.m("t", `pm${i}`, { op: 1, text: "+10" });
    adds.push(
      sc.snap(
        <>
          Add 10: {prev} + 10 = {prev + 10}.
        </>,
        { work: <>{prev} + 10 = {prev + 10}</> }
      )
    );
    sc.m("t", `q${i}`, { op: 0 }).m("t", `tn${i}`, { op: 1 }).m("t", `on${i}`, { op: 1 }).m("t", `pm${i}`, { text: "+10 −1" });
    stops.push(
      sc.snap(
        <>
          Take away 1: {prev + 10} − 1 = <Vi>{prev + 9}</Vi>.
        </>,
        { work: <>{prev + 10} − 1 = <Vi>{prev + 9}</Vi></> }
      )
    );
  }
  at.end = stops[stops.length - 1] ?? at.ask;
  if (o.watch) {
    at.tens = sc.snap(
      <>
        So the <A>tens</A> go up 1. The <O>ones</O> go down 1.
      </>
    );
    at.sum = sc.snap(<>And the digits add to 9: 1 + 8, 2 + 7, 3 + 6.</>);
  } else at.tens = at.sum = at.end;
  let digitsAt = at.end;
  if (o.digits && !o.watch) {
    for (let i = 1; i < upTo; i++) sc.m("b", `dg${i}`, { op: 1, delay: (i - 1) * 150 });
    digitsAt = sc.snap(<>The digits add to 9.</>);
  }
  return { frames: sc.frames, at: at as Record<NinesAt, number>, stops, adds, digitsAt };
}
