import type { ReactNode } from "react";
import { DotScene } from "../../../shared/anim/DotFrames";
import type { Frame } from "../../../shared/anim/StepCheck";
import { palette } from "../../../shared/lib/palette";
import { B, G, O, Rd, V } from "../mcWords";

/*
 * MG8 Multiplicative Comparison & Word Problems: every moving picture (rebuilt
 * 2026-12-12 from the approved mockup, Mr. Lee's answers in
 * _planning/reviews/MG8_MultiplicativeComparisonAndWordProblemsLab/mockup/answers.json).
 * Each builder returns frames for the shared step player plus the index of
 * each named step (`at`), so the Watch, the Check show-its and Practice Show me
 * play the same steps (shared/anim/StepCheck.tsx).
 *
 * Pictures (1A): MG7's bags of dots turn into blocks once (Unit 1 Watch), then
 * bars for the rest of the lab. Colors (2A): the one amount (one block) ORANGE,
 * "how many times" BLUE (the blocks' outline and the "4 blocks" tag), the total
 * VIOLET, an added piece GREEN, taken away a RED slash, the unknown a dashed
 * GREY "?" or letter. Remainders (Unit 4): vans fill with kids in rows of 3;
 * bigger numbers write the number in each van.
 *
 * Built on the shared DotScene (SVG marks that slide and fade between steps).
 */

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

const BLUE = palette.a;
const ORANGE = palette.b;
const ORANGE_S = palette.bSoft;
const VIOLET = palette.c;
const PAPER = palette.paper;
const INK = palette.ink;
const MUTED = palette.muted;
const GREEN = "var(--qh, #16a34a)";
const GREEN_S = "var(--qh-soft, #dcfce7)";
const RED = "#dc2626";
const RED_S = "rgba(220,38,38,.14)";
const GREY = "#94a3b8";

/** Block height. */
const BH = 30;
/** Ms between two blocks coming in (a count inside one step). */
const STAG = 380;

type Mk = Parameters<DotScene["mark"]>[2];

/** A DotScene with named groups of marks (a block is a rect + its number; a bracket is 3 lines + a label). */
class Pic {
  sc: DotScene;
  private g = new Map<string, [string, string][]>();
  constructor(w: number, h: number) {
    this.sc = new DotScene(w, h);
    // Layer order: fills, then lines, then text on top.
    for (const l of ["r", "l", "x"]) this.sc.mark(l, "_", { t: "t", x: 0, y: 0, text: "", fill: "none", op: 0 });
  }
  get W() {
    return this.sc.W;
  }
  private reg(ids: string[], layer: string, key: string, m: Mk) {
    this.sc.mark(layer, key, m);
    for (const id of ids) {
      const list = this.g.get(id) ?? [];
      list.push([layer, key]);
      this.g.set(id, list);
    }
  }
  rect(ids: string | string[], x: number, y: number, w: number, h: number, fill: string, stroke: string, o: { dash?: string; op?: number; rx?: number; sw?: number } = {}) {
    const all = ([] as string[]).concat(ids);
    this.reg(all, "r", `${all[0]}~r`, { t: "r", x, y, w, h, rx: o.rx ?? 5, fill, stroke, sw: o.sw ?? 2, dash: o.dash, op: o.op ?? 1 });
    return this;
  }
  text(ids: string | string[], x: number, y: number, s: string, fill: string, o: { size?: number; anchor?: "start" | "middle" | "end"; op?: number; weight?: number; say?: string } = {}) {
    const all = ([] as string[]).concat(ids);
    this.reg(all, "x", `${all[0]}~t`, { t: "t", x, y, text: s, fill, size: o.size ?? 15, anchor: o.anchor ?? "middle", op: o.op ?? 1, weight: o.weight, say: o.say });
    return this;
  }
  line(ids: string | string[], key: string, x1: number, y1: number, x2: number, y2: number, stroke: string, o: { sw?: number; op?: number } = {}) {
    const all = ([] as string[]).concat(ids);
    this.reg(all, "l", `${all[0]}~${key}`, { t: "l", x1, y1, x2, y2, stroke, sw: o.sw ?? 2.5, op: o.op ?? 1 });
    return this;
  }
  circle(ids: string | string[], x: number, y: number, r: number, fill: string, o: { op?: number } = {}) {
    const all = ([] as string[]).concat(ids);
    this.reg(all, "x", `${all[0]}~c`, { t: "c", x, y, r, fill, op: o.op ?? 1 });
    return this;
  }
  /** Change every mark of a group. */
  set(id: string, patch: Record<string, unknown>) {
    for (const [layer, key] of this.g.get(id) ?? []) this.sc.m(layer, key, patch);
    return this;
  }
  op(id: string, v: number, delay = 0) {
    return this.set(id, { op: v, delay });
  }
  /** Change a group's own text (`${id}~t`). */
  say(id: string, s: string, fill?: string, delay = 0) {
    this.sc.m("x", `${id}~t`, { text: s, ...(fill ? { fill } : {}), op: 1, delay });
    return this;
  }
  has(id: string) {
    return this.g.has(id);
  }
  /** A row name at the left (row top y). */
  label(id: string, y: number, s: string, fill: string, op = 1) {
    return this.text(id, 8, y + BH / 2 + 6, s, fill, { anchor: "start", size: 15, op });
  }
  /** One block with its number. `ids`: its own id first, then any groups it belongs to. */
  block(ids: string | string[], x: number, y: number, w: number, s: string, o: { fill?: string; stroke?: string; dash?: string; tf?: string; op?: number; size?: number } = {}) {
    const all = ([] as string[]).concat(ids);
    this.rect(all, x, y, w, BH, o.fill ?? ORANGE_S, o.stroke ?? ORANGE, { dash: o.dash, op: o.op, rx: 4 });
    this.text(all, x + w / 2, y + BH / 2 + 5, s, o.tf ?? INK, { size: o.size ?? 15, op: o.op });
    return this;
  }
  /** A dashed grey "?" (or letter) bar. */
  unknown(ids: string | string[], x: number, y: number, w: number, s = "?", op = 1) {
    return this.block(ids, x, y, w, s, { fill: PAPER, stroke: GREY, dash: "6 4", tf: GREY, op });
  }
  /** A bracket over x1 … x2 (its top at y), the label above it. */
  bracket(id: string, x1: number, x2: number, y: number, s: string, col = VIOLET, op = 1) {
    this.line(id, "a", x1, y + 8, x1, y, col, { op });
    this.line(id, "b", x1, y, x2, y, col, { op });
    this.line(id, "c", x2, y, x2, y + 8, col, { op });
    return this.text(id, (x1 + x2) / 2, y - 6, s, col, { size: 17, op });
  }
  /** A bracket under x1 … x2 (its bottom at y), the label below it. */
  under(id: string, x1: number, x2: number, y: number, s: string, col = VIOLET, op = 1) {
    this.line(id, "a", x1, y - 8, x1, y, col, { op });
    this.line(id, "b", x1, y, x2, y, col, { op });
    this.line(id, "c", x2, y, x2, y - 8, col, { op });
    return this.text(id, (x1 + x2) / 2, y + 19, s, col, { size: 17, op });
  }
  /** A red slash over x … x + w (taken away). */
  slash(id: string, x: number, y: number, w: number, op = 1) {
    this.rect(id, x, y, w, BH, RED_S, RED, { op, rx: 2 });
    let k = 0;
    for (let s = 4; s < w - 2; s += 11) this.line(id, `s${k++}`, x + s, y + BH, x + Math.min(w, s + 9), y, RED, { sw: 2, op });
    return this;
  }
  snap(cap: ReactNode, work?: ReactNode, beats?: number) {
    return this.sc.snap(cap, { work, beats });
  }
  get frames() {
    return this.sc.frames;
  }
}

/** A bag of n dots (MG7's picture: blue bag, orange dots), top-left at x, y. */
function bag(p: Pic, ids: string[], x: number, y: number, n: number, stroke: string, dot: string, op = 1) {
  const w = 66;
  const h = n > 5 ? 44 : 34;
  p.rect(ids, x, y, w, h, PAPER, stroke, { rx: 12, op, sw: 2.5 });
  for (let j = 0; j < n; j++) {
    const per = Math.min(n, 5);
    const cx = x + w / 2 - ((per - 1) * 11) / 2 + (j % 5) * 11;
    const cy = y + (n > 5 ? 14 : h / 2) + Math.floor(j / 5) * 14;
    p.circle([`${ids[0]}d${j}`, ...ids], cx, cy, 4.5, dot, { op });
  }
}

// ===========================================================================
// Unit 1 Watch: from groups to bars (Mia 3, Jo 4 times as many)
// ===========================================================================

export type GroupsAt = "start" | "groups" | "skip" | "blocks" | "eq" | "end";

export function groupsToBarsFrames(one = 3, k = 4, a = "Mia", b = "Jo", thing = "stickers"): Built<GroupsAt> {
  const X = 70;
  const step = 76;
  const yA = 34;
  const yB = 126;
  const W = Math.max(440, X + k * step + 70);
  const p = new Pic(W, 190);
  p.label("la", yA, a, ORANGE);
  bag(p, ["bagA", "bags"], X, yA - 4, one, ORANGE, ORANGE);
  p.label("lb", yB, b, BLUE, 0);
  for (let i = 0; i < k; i++) {
    bag(p, [`bagB${i}`, "bagsB", "bags"], X + i * step, yB - 6, one, BLUE, ORANGE, 0);
    p.text([`run${i}`, "runs"], X + i * step + 33, yB - 14, String(one * (i + 1)), VIOLET, { size: 16, op: 0 });
  }
  const bw = 60;
  p.block(["bA", "barsA"], X, yA, bw, String(one), { op: 0 });
  for (let i = 0; i < k; i++) p.block([`bB${i}`, "barsB"], X + i * bw, yB, bw, String(one), { stroke: BLUE, op: 0 });
  p.text("tagB", X + k * bw + 10, yB + BH / 2 + 6, `${k} blocks`, BLUE, { anchor: "start", op: 0 });
  p.bracket("brk", X, X + k * bw, yB - 12, "n", VIOLET, 0);
  const at = {} as Record<GroupsAt, number>;
  at.start = p.snap(
    <>
      {a} has <O>{one}</O> {thing}.
    </>,
    <O>{one}</O>
  );
  p.op("lb", 1);
  for (let i = 0; i < k; i++) p.op(`bagB${i}`, 1, i * 250);
  at.groups = p.snap(
    <>
      {b} has <B>{k}</B> times as many. That is <B>{k}</B> groups of <O>{one}</O>.
    </>,
    <>
      <B>{k}</B> times as many = <B>{k}</B> groups of <O>{one}</O>
    </>
  );
  for (let i = 0; i < k; i++) p.op(`run${i}`, 1, 300 + i * 650);
  at.skip = p.snap(
    <>
      Skip count by {one}s: <V>{Array.from({ length: k }, (_, i) => one * (i + 1)).join(", ")}</V>.
    </>,
    <V>{Array.from({ length: k }, (_, i) => one * (i + 1)).join(", ")}</V>,
    1.8
  );
  p.op("bags", 0).op("runs", 0);
  p.op("barsA", 1, 400).op("barsB", 1, 500).op("tagB", 1, 700);
  at.blocks = p.snap(
    <>
      Draw each group as a block of <O>{one}</O>. {a} has 1 block. {b} has <B>{k}</B> blocks.
    </>,
    <>
      {a}: 1 block of <O>{one}</O>. {b}: <B>{k}</B> blocks of <O>{one}</O>.
    </>
  );
  p.op("brk", 1);
  at.eq = p.snap(
    <>
      <B>{k}</B> times as many as <O>{one}</O> is <B>{k}</B> × <O>{one}</O>. Call {b}&apos;s {thing} n. <B>{k}</B> × <O>{one}</O> = n.
    </>,
    <>
      <B>{k}</B> × <O>{one}</O> = n
    </>
  );
  p.say("brk", String(k * one), VIOLET);
  at.end = p.snap(
    <>
      <B>{k}</B> × <O>{one}</O> = <V>{k * one}</V>. So n = <V>{k * one}</V>. {b} has <V>{k * one}</V> {thing}.
    </>,
    <>
      <B>{k}</B> × <O>{one}</O> = <V>{k * one}</V>
    </>
  );
  return { frames: p.frames, at };
}

// ===========================================================================
// Unit 1 Watch: read the equation (35 = 5 × 7, both ways)
// ===========================================================================

export type ReadAt = "start" | "one" | "blocks" | "read" | "turn" | "read2";

export function readEqFrames(k = 5, one = 7): Built<ReadAt> {
  const N = k * one;
  const X = 64;
  const u = Math.max(4, Math.min(9, Math.floor(300 / N)));
  const y1 = 44;
  const y2 = 124;
  const p = new Pic(440, 186);
  p.text("big", 220, 105, `${N} = ${k} × ${one}`, INK, { size: 34 });
  p.label("l1", y1, String(one), ORANGE, 0);
  p.block(["o1"], X, y1, one * u, String(one), { op: 0 });
  p.label("l2", y2, String(N), VIOLET, 0);
  for (let i = 0; i < k; i++) p.block([`r${i}`, "rowA"], X + i * one * u, y2, one * u, String(one), { stroke: BLUE, op: 0 });
  p.text("tagA", X + N * u + 8, y2 + BH / 2 + 6, `${k} blocks`, BLUE, { anchor: "start", op: 0 });
  p.label("l1b", y1, String(k), ORANGE, 0);
  p.block(["o2"], X, y1, k * u, String(k), { op: 0 });
  for (let i = 0; i < one; i++) p.block([`s${i}`, "rowB"], X + i * k * u, y2, k * u, String(k), { stroke: BLUE, op: 0 });
  p.text("tagB", X + N * u + 8, y2 + BH / 2 + 6, `${one} blocks`, BLUE, { anchor: "start", op: 0 });
  p.bracket("brk", X, X + N * u, y2 - 12, String(N), VIOLET, 0);
  const at = {} as Record<ReadAt, number>;
  at.start = p.snap(
    <>
      {N} = {k} × {one}. The = means the same as. {N} is the same as {k} × {one}.
    </>,
    <>
      <V>{N}</V> = <B>{k}</B> × <O>{one}</O>
    </>
  );
  p.op("big", 0).op("l1", 1, 300).op("o1", 1, 300);
  at.one = p.snap(
    <>
      Draw <O>{one}</O> as one block.
    </>,
    <>
      <O>{one}</O>: one block
    </>
  );
  p.op("l2", 1);
  for (let i = 0; i < k; i++) p.op(`r${i}`, 1, i * STAG);
  p.op("tagA", 1, k * STAG);
  at.blocks = p.snap(
    <>
      <B>{k}</B> × <O>{one}</O> is <B>{k}</B> blocks of <O>{one}</O>.
    </>,
    <>
      <B>{k}</B> × <O>{one}</O>: <B>{k}</B> blocks of <O>{one}</O>
    </>,
    1.8
  );
  p.op("brk", 1);
  at.read = p.snap(
    <>
      They make <V>{N}</V>. So <V>{N}</V> is <B>{k}</B> times as many as <O>{one}</O>.
    </>,
    <>
      <V>{N}</V> is <B>{k}</B> times as many as <O>{one}</O>
    </>
  );
  p.op("o1", 0).op("l1", 0).op("rowA", 0).op("tagA", 0).op("brk", 0);
  p.op("l1b", 1, 400).op("o2", 1, 400);
  for (let i = 0; i < one; i++) p.op(`s${i}`, 1, 600 + i * 300);
  p.op("tagB", 1, 600 + one * 300);
  at.turn = p.snap(
    <>
      Turn it. {k} × {one} = {one} × {k}. Now draw <O>{k}</O> as one block.
    </>,
    <>
      <B>{k}</B> × <O>{one}</O> = <B>{one}</B> × <O>{k}</O>
    </>,
    2
  );
  p.op("brk", 1);
  at.read2 = p.snap(
    <>
      <B>{one}</B> blocks of <O>{k}</O> also make <V>{N}</V>. So <V>{N}</V> is also <B>{one}</B> times as many as <O>{k}</O>.
    </>,
    <>
      <V>{N}</V> is <B>{one}</B> times as many as <O>{k}</O>
    </>
  );
  return { frames: p.frames, at };
}

// ===========================================================================
// Times as many / more than bars (Units 1–2: Watch, Check, Practice)
// ===========================================================================

/** "plus": one more block (round 2, C2-01; `plusOne`), or one block fewer (round 3, C3-01; `minusOne`); else the same as "end". */
export type BarsAt = "start" | "blocks" | "eq" | "end" | "plus";

export interface BarsOpts {
  /** The person with the one amount, and the one being compared. */
  a: string;
  b: string;
  one: number;
  /** "times": b has k times as many; "more": b has k more. */
  kind: "times" | "more";
  k: number;
  letter?: string;
  thing?: string;
  /** Hide the total in the last frame (a picture choice). */
  noTotal?: boolean;
  /** Caption words. */
  caps?: Partial<Record<BarsAt, ReactNode>>;
  /** Round 2, C2-05: no "4 blocks" / "4 more" tag (a picture choice is told apart by its shape). */
  noTag?: boolean;
  /** Round 2, C2-01: a last frame that draws one more block ((k + 1) times as many). "times" only. */
  plusOne?: boolean;
  /** Round 3, C3-01: a last frame that takes one block away ((k − 1) times as many; for k = 9). "times" only. */
  minusOne?: boolean;
}

/** The block width for k blocks (fits about 300 px). */
const blockW = (k: number) => Math.max(26, Math.min(64, Math.floor(300 / k)));

/** b's bar: k blocks of `one` (times), or `one` and a green piece of k (more). */
export function barsFrames(o: BarsOpts): Built<BarsAt> {
  const { a, b, one, kind, k } = o;
  const L = o.letter ?? "n";
  const th = o.thing ?? "";
  const X = 70;
  const yA = 34;
  const yB = 112;
  const bw = kind === "times" ? blockW(k) : 64;
  const piece = kind === "more" ? Math.max(28, Math.min(220, Math.round((k / one) * bw))) : 0;
  const total = kind === "times" ? k * one : one + k;
  const right = kind === "times" ? X + k * bw : X + bw + piece;
  const plus = !!o.plusOne && kind === "times";
  const minus = !plus && !!o.minusOne && kind === "times";
  const p = new Pic(Math.max(400, right + (plus ? bw : 0) + 90), 170);
  p.label("la", yA, a, ORANGE);
  p.block("A", X, yA, bw, String(one));
  p.label("lb", yB, b, BLUE);
  p.unknown("q", X, yB, right - X, "?");
  if (kind === "times") for (let i = 0; i < k; i++) p.block([`b${i}`, "bs"], X + i * bw, yB, bw, String(one), { stroke: BLUE, op: 0, size: one >= 10 ? 13 : 15 });
  else {
    p.block(["b0", "bs"], X, yB, bw, String(one), { op: 0 });
    p.block(["g", "bs"], X + bw, yB, piece, String(k), { fill: GREEN_S, stroke: GREEN, op: 0 });
  }
  p.text("tag", right + 8, yB + BH / 2 + 6, kind === "times" ? `${k} blocks` : `${k} more`, kind === "times" ? BLUE : GREEN, { anchor: "start", op: 0 });
  p.bracket("brk", X, right, yB - 12, L, VIOLET, 0);
  if (plus) {
    // Round 3 (English note): the extra block is one more block of the one amount, so it is
    // orange and dashed (green means an added piece, 2A).
    p.block(["bx", "bs"], right, yB, bw, String(one), { fill: ORANGE_S, stroke: ORANGE, dash: "6 4", op: 0, size: one >= 10 ? 13 : 15 });
    p.bracket("brk2", X, right + bw, yB - 12, String((k + 1) * one), VIOLET, 0);
  }
  if (minus) {
    // Taken away: a red slash over the last block (take-away rule), both numbers still showing.
    p.slash("bxs", right - bw, yB, bw, 0);
    p.bracket("brk2", X, right - bw, yB - 12, String((k - 1) * one), VIOLET, 0);
  }
  const at = {} as Record<BarsAt, number>;
  at.start = p.snap(
    o.caps?.start ?? (
      <>
        {a} has <O>{one}</O>{th ? ` ${th}` : ""}. {b} has <B>{k}</B> {kind === "times" ? "times as many" : "more"}.
      </>
    ),
    <O>{one}</O>
  );
  p.op("q", 0);
  if (kind === "times") for (let i = 0; i < k; i++) p.op(`b${i}`, 1, i * STAG);
  else p.op("b0", 1).op("g", 1, 500);
  if (!o.noTag) p.op("tag", 1, kind === "times" ? k * STAG : 700);
  at.blocks = p.snap(
    o.caps?.blocks ??
      (kind === "times" ? (
        <>
          <B>{k}</B> times as many: draw <B>{k}</B> blocks of <O>{one}</O>.
        </>
      ) : (
        <>
          <B>{k}</B> more: draw {a}&apos;s bar and one more piece of <G>{k}</G>.
        </>
      )),
    kind === "times" ? (
      <>
        <B>{k}</B> blocks of <O>{one}</O>
      </>
    ) : (
      <>
        <O>{one}</O> and <G>{k}</G> more
      </>
    ),
    kind === "times" ? 1.4 + k * 0.3 : 1.6
  );
  p.op("brk", 1);
  const eqW =
    kind === "times" ? (
      <>
        <B>{k}</B> × <O>{one}</O> = {L}
      </>
    ) : (
      <>
        <O>{one}</O> + <G>{k}</G> = {L}
      </>
    );
  at.eq = p.snap(
    o.caps?.eq ?? (
      <>
        Call {b}&apos;s {th || "amount"} {L}. {eqW}.
      </>
    ),
    eqW
  );
  if (!o.noTotal) p.say("brk", String(total), VIOLET);
  const endW =
    kind === "times" ? (
      <>
        <B>{k}</B> × <O>{one}</O> = <V>{total}</V>
      </>
    ) : (
      <>
        <O>{one}</O> + <G>{k}</G> = <V>{total}</V>
      </>
    );
  at.end = p.snap(
    o.caps?.end ?? (
      <>
        {endW}. {b} has <V>{total}</V>
        {th ? ` ${th}` : ""}.
      </>
    ),
    endW
  );
  at.plus = at.end;
  if (plus) {
    p.op("tag", 0).op("brk", 0).op("bx", 1, 300).op("brk2", 1, 900);
    at.plus = p.snap(
      <>
        <B>{k + 1}</B> times as many: one more block of <O>{one}</O>. <V>{total}</V> + <O>{one}</O> = <V>{total + one}</V>.
      </>,
      <>
        <B>{k + 1}</B> × <O>{one}</O> = <V>{total + one}</V>
      </>
    );
  }
  if (minus) {
    p.op("tag", 0).op("brk", 0).op("bxs", 1, 300).op("brk2", 1, 900);
    at.plus = p.snap(
      <>
        <B>{k - 1}</B> times as many: take away one block of <O>{one}</O>. <V>{total}</V> − <O>{one}</O> = <V>{total - one}</V>.
      </>,
      <>
        <B>{k - 1}</B> × <O>{one}</O> = <V>{total - one}</V>
      </>
    );
  }
  return { frames: p.frames, at };
}

/** Unit 1 tab: 4 times as many is not 4 more (Mia 3). */
export type NotMoreAt = "start" | "times" | "more" | "end";
/**
 * `hideTimes` (round 1, C1-05a: a Check whose next box asks the product): the
 * times bracket says "?" until the last step.
 */
export function notMoreFrames(one = 3, k = 4, a = "Mia", thing = "stickers", o: { hideTimes?: boolean } = {}): Built<NotMoreAt> {
  const X = 90;
  const bw = 60;
  const yA = 30;
  const yT = 100;
  const yM = 170;
  const piece = Math.round((k / one) * bw);
  const p = new Pic(440, 240);
  // Round 2, E2-50: "Start" (not "one", which can read as the number 1).
  p.label("la", yA, a || "Start", ORANGE);
  p.block("A", X, yA, bw, String(one));
  p.label("lt", yT, `${k} times`, BLUE, 0);
  for (let i = 0; i < k; i++) p.block([`t${i}`, "ts"], X + i * bw, yT, bw, String(one), { stroke: BLUE, op: 0 });
  p.bracket("bt", X, X + k * bw, yT - 12, o.hideTimes ? "?" : String(one * k), VIOLET, 0);
  p.label("lm", yM, `${k} more`, GREEN, 0);
  p.block("m0", X, yM, bw, String(one), { op: 0 });
  p.block("mg", X + bw, yM, piece, String(k), { fill: GREEN_S, stroke: GREEN, op: 0 });
  p.under("bm", X, X + bw + piece, yM + BH + 10, String(one + k), VIOLET, 0);
  const at = {} as Record<NotMoreAt, number>;
  at.start = p.snap(
    a ? (
      <>
        {a} has <O>{one}</O> {thing}.
      </>
    ) : (
      <>
        Start with <O>{one}</O>.
      </>
    ),
    <O>{one}</O>
  );
  p.op("lt", 1);
  for (let i = 0; i < k; i++) p.op(`t${i}`, 1, i * STAG);
  p.op("bt", 1, k * STAG);
  at.times = p.snap(
    o.hideTimes ? (
      <>
        <B>{k}</B> times as many: <B>{k}</B> blocks of <O>{one}</O>. That is <B>{k}</B> × <O>{one}</O>.
      </>
    ) : (
      <>
        <B>{k}</B> times as many: <B>{k}</B> blocks of <O>{one}</O>. <B>{k}</B> × <O>{one}</O> = <V>{k * one}</V>.
      </>
    ),
    o.hideTimes ? (
      <>
        <B>{k}</B> × <O>{one}</O>
      </>
    ) : (
      <>
        <B>{k}</B> × <O>{one}</O> = <V>{k * one}</V>
      </>
    ),
    2
  );
  p.op("lm", 1).op("m0", 1).op("mg", 1, 500).op("bm", 1, 1000);
  at.more = p.snap(
    <>
      <G>{k}</G> more: {a ? <>{a}&apos;s </> : ""}<O>{one}</O> and a piece of <G>{k}</G>. <O>{one}</O> + <G>{k}</G> = <V>{one + k}</V>.
    </>,
    <>
      <O>{one}</O> + <G>{k}</G> = <V>{one + k}</V>
    </>,
    2
  );
  if (o.hideTimes) p.say("bt", String(one * k), VIOLET);
  at.end = p.snap(
    <>
      <B>{k}</B> times as many is <V>{k * one}</V>. <G>{k}</G> more is <V>{one + k}</V>. They are not the same.
    </>,
    <>
      <V>{k * one}</V> is not <V>{one + k}</V>
    </>
  );
  return { frames: p.frames, at };
}

// ===========================================================================
// Unit 2: how many times as long? (lay the short bar along the long one)
// ===========================================================================

export type LayAt = "start" | "lay" | "eq" | "count" | "end" | "diff" | "both";

export function layAlongFrames(short: number, k: number, sName = "Rope", lName = "Hose", unit = "feet", letter = "k", money = false): Built<LayAt> {
  const sn = sName.toLowerCase();
  const ln = lName.toLowerCase();
  const long = short * k;
  const X = 74;
  const u = Math.max(2, Math.min(10, Math.floor(300 / long)));
  const sw = short * u;
  const yS = 30;
  const yL = 100;
  const yC = yL + BH + 10;
  const p = new Pic(Math.max(420, X + long * u + 60), 230);
  p.label("ls", yS, sName, ORANGE);
  p.block("S", X, yS, sw, String(short));
  p.label("ll", yL, lName, VIOLET);
  p.rect("L", X, yL, long * u, BH, PAPER, VIOLET, { rx: 4, sw: 2.5 });
  p.text("Lt", X + (long * u) / 2, yL + BH / 2 + 5, String(long), VIOLET);
  for (let i = 0; i < k; i++) {
    p.block([`c${i}`, "cs"], X + i * sw, yC, sw, sw >= 24 ? String(short) : "", { stroke: BLUE, op: 0, size: 13 });
    p.text([`cr${i}`, "crs"], X + (i + 1) * sw, yC + BH + 18, String(short * (i + 1)), VIOLET, { size: 13, op: 0 });
  }
  p.text("kk", X + long * u + 10, yC + BH / 2 + 6, `${k}`, BLUE, { anchor: "start", size: 18, op: 0 });
  // Round 1, C1-03: the part of the long bar past one short bar (the difference), green.
  const d = long - short;
  p.rect("dg", X + sw, yL, long * u - sw, BH, GREEN_S, GREEN, { rx: 4, op: 0 });
  p.text("dT", X + sw + (long * u - sw) / 2, yL - 8, money ? `$${d} more` : `${d} ${unit} longer`, GREEN, { size: 15, op: 0 });
  // Round 1 fixes: lay at most k − 2 (and up to 3) before the equation, and do
  // not label the middle copies, so "how much longer" ((k − 1) × short) is not
  // on a frame before its own step.
  const half = Math.max(1, Math.min(3, k - 2));
  const at = {} as Record<LayAt, number>;
  at.start = p.snap(
    <>
      {money ? (
        <>
          The {sn} costs <O>${short}</O>. The {ln} costs <V>${long}</V>. How many times as much does the {ln} cost?
        </>
      ) : (
        <>
          The {sn} is <O>{short}</O> {unit} long. The {ln} is <V>{long}</V> {unit} long. How many times as long is the {ln}?
        </>
      )}
    </>,
    <>
      <O>{short}</O> and <V>{long}</V>
    </>
  );
  for (let i = 0; i < half; i++) p.op(`c${i}`, 1, i * 600).op(`cr${i}`, 1, i * 600 + 200);
  at.lay = p.snap(
    <>
      {money ? `Count by ${short}s` : `Lay ${sn}s along the ${ln}`}: <V>{Array.from({ length: half }, (_, i) => short * (i + 1)).join(", ")}</V>.
    </>,
    <V>{Array.from({ length: half }, (_, i) => short * (i + 1)).join(", ")}</V>,
    1.6
  );
  // Round 1, C1-01: the equation comes before k is counted (the k step's ask frame has no k on it).
  at.eq = p.snap(
    <>
      Call it {letter}. {letter} × <O>{short}</O> = <V>{long}</V>. What times <O>{short}</O> is <V>{long}</V>?
    </>,
    <>
      {letter} × <O>{short}</O> = <V>{long}</V>
    </>
  );
  for (let i = half; i < k; i++) p.op(`c${i}`, 1, (i - half) * 600);
  p.op(`cr${k - 1}`, 1, (k - half) * 600);
  p.op("kk", 1, (k - half) * 600);
  at.count = p.snap(
    <>
      Keep going to <V>{long}</V>. <B>{k}</B> {sn}s {money ? `cost as much as the ${ln}` : `fit along the ${ln}`}. {letter} = <B>{k}</B>.
    </>,
    <>
      <B>{k}</B> × <O>{short}</O> = <V>{long}</V>, {letter} = <B>{k}</B>
    </>,
    1.8
  );
  p.op("crs", 0);
  at.end = p.snap(
    <>
      The {ln} {money ? "costs" : "is"} <B>{k}</B> times as {money ? "much" : "long"} as the {sn}.
    </>,
    <>
      <V>{long}</V> ÷ <O>{short}</O> = <B>{k}</B>
    </>
  );
  // How much more / longer: the green part past one short bar (round 1, C1-03).
  p.set("cs", { op: 0.25 }).op("crs", 0).op("kk", 0);
  p.op("dg", 1, 300).op("dT", 1, 700);
  at.diff = p.snap(
    <>
      How much {money ? "more" : "longer"}? Take away: <V>{long}</V> − <O>{short}</O> = <G>{d}</G>. The {ln} {money ? <>costs <G>${d}</G> more</> : <>is <G>{d}</G> {unit} longer</>}.
    </>,
    <>
      <V>{long}</V> − <O>{short}</O> = <G>{d}</G>
    </>
  );
  at.both = p.snap(
    <>
      The {ln} {money ? "costs" : "is"} <B>{k}</B> times as {money ? "much" : "long"} as the {sn}. It {money ? <>costs <G>${d}</G> more</> : <>is <G>{d}</G> {unit} longer</>}.
    </>,
    <>
      <B>{k}</B> times as {money ? "much" : "long"}, {money ? <><G>${d}</G> more</> : <><G>{d}</G> {unit} longer</>}
    </>
  );
  return { frames: p.frames, at };
}

// ===========================================================================
// Unit 2: find the smaller amount (cut the bigger bar into k equal parts)
// ===========================================================================

export type CutAt = "start" | "cut" | "eq" | "parts" | "end";

export function cutFrames(big: number, k: number, bigName = "Bike", smallName = "Helmet", letter = "p", money = true, unit = "pounds", smallPlural?: string): Built<CutAt> {
  // Round 1, E1-07: a stored plural ("puppies", "bags of rice"), never + "s".
  const smalls = (smallPlural ?? `${smallName}s`).toLowerCase();
  const one = big / k;
  const $ = (n: number) => (money ? `$${n}` : String(n));
  const verb = money ? "costs" : "weighs";
  const amount = (n: number) => (money ? `$${n}` : `${n} ${unit}`);
  const ask = money ? "cost" : "weigh";
  const X = 84;
  const pw = Math.max(26, Math.min(64, Math.floor(320 / k)));
  const yB = 48;
  const yS = 140;
  const p = new Pic(Math.max(420, X + k * pw + 30), 190);
  p.label("lb", yB, bigName, VIOLET);
  p.rect("Bg", X, yB, k * pw, BH, PAPER, VIOLET, { rx: 4, sw: 2.5 });
  p.text("Bt", X + (k * pw) / 2, yB - 8, $(big), VIOLET, { size: 17 });
  for (let i = 1; i < k; i++) p.line("cuts", `k${i}`, X + i * pw, yB, X + i * pw, yB + BH, BLUE, { sw: 2.5, op: 0 });
  for (let i = 0; i < k; i++) p.text([`pt${i}`, "pts"], X + i * pw + pw / 2, yB + BH / 2 + 5, "?", GREY, { op: 0, size: 14 });
  p.text("kTag", X + k * pw + 8, yB + BH / 2 + 6, `${k} parts`, BLUE, { anchor: "start", op: 0 });
  p.label("ls", yS, smallName, ORANGE);
  p.unknown("S", X, yS, pw, letter);
  const at = {} as Record<CutAt, number>;
  at.start = p.snap(
    <>
      The {bigName.toLowerCase()} {verb} <V>{amount(big)}</V>. That is <B>{k}</B> times as much as the {smallName.toLowerCase()}. How much does the {smallName.toLowerCase()} {ask}? Call it {letter}.
    </>,
    <>
      <V>{$(big)}</V> is <B>{k}</B> times as much as {letter}
    </>
  );
  p.op("cuts", 1).op("pts", 1, 500).op("kTag", 1, 500);
  at.cut = p.snap(
    <>
      <B>{k}</B> times as much: the {bigName.toLowerCase()} {money ? "costs" : "weighs"} as much as <B>{k}</B> {smalls}. Cut its bar into <B>{k}</B> equal parts.
    </>,
    <>
      <B>{k}</B> equal parts
    </>
  );
  at.eq = p.snap(
    <>
      <B>{k}</B> × {letter} = <V>{big}</V>.
    </>,
    <>
      <B>{k}</B> × {letter} = <V>{big}</V>
    </>
  );
  for (let i = 0; i < k; i++) p.say(`pt${i}`, String(one), INK, i * 200);
  at.parts = p.snap(
    <>
      What times <B>{k}</B> is <V>{big}</V>? <V>{big}</V> ÷ <B>{k}</B> = <O>{one}</O>. Each part is <O>{one}</O>.
    </>,
    <>
      <V>{big}</V> ÷ <B>{k}</B> = <O>{one}</O>
    </>
  );
  p.set("S", { fill: ORANGE_S, stroke: ORANGE, dash: undefined });
  p.say("S", $(one), INK);
  at.end = p.snap(
    <>
      The {smallName.toLowerCase()} {verb} <O>{amount(one)}</O>. {letter} = <O>{one}</O>.
    </>,
    <>
      {letter} = <O>{one}</O>
    </>
  );
  return { frames: p.frames, at };
}

// ===========================================================================
// Unit 3: multistep stories on bars
// ===========================================================================

export type MultiAt = "start" | "packs" | "total" | "change" | "eq" | "end";

/**
 * "k packs of `each`, then + or − `chg`" (× first): k blocks with a skip count,
 * the total, then a green piece (+) or a red slash (−) at the end, the letter
 * under what is left. Watch "one equation" and Unit 3 Check / Practice help.
 */
export function packsFrames(k: number, each: number, op: "+" | "−", chg: number, letter = "s", noun = "stickers"): Built<MultiAt> {
  const X = 18;
  const bw = Math.max(34, Math.min(66, Math.floor(330 / k)));
  const y = 62;
  const T = k * each;
  const u = bw / each;
  const cw = Math.max(22, Math.min(op === "−" ? k * bw - 20 : 140, Math.round(chg * u)));
  const p = new Pic(Math.max(420, X + k * bw + (op === "+" ? cw : 0) + 20), 170);
  // Round 2, C2-03: no printed computation ("4 × 48, take away 17") on the ask picture.
  for (let i = 0; i < k; i++) {
    p.block([`b${i}`, "bs"], X + i * bw, y, bw, String(each), { stroke: BLUE, op: 0, size: 14 });
    p.text([`r${i}`, "rs"], X + (i + 1) * bw, y - 8, String(each * (i + 1)), VIOLET, { size: 13, op: 0 });
  }
  p.bracket("tot", X, X + k * bw, y - 24, String(T), VIOLET, 0);
  if (op === "−") {
    p.slash("cut", X + k * bw - cw, y, cw, 0);
    p.text("cutT", X + k * bw - cw / 2, y + BH + 18, String(chg), RED, { size: 15, op: 0 });
    p.under("left", X, X + k * bw - cw, y + BH + 40, letter, VIOLET, 0);
  } else {
    p.block("add", X + k * bw, y, cw, String(chg), { fill: GREEN_S, stroke: GREEN, op: 0 });
    p.under("left", X, X + k * bw + cw, y + BH + 22, letter, VIOLET, 0);
  }
  const at = {} as Record<MultiAt, number>;
  at.start = p.snap(<>Read the story. Find the groups, and what changes.</>, <>{noun}</>);
  // Round 1, C1-01: the blocks, the change and the equation come first; the
  // product (Step 1's answer) is worked out after them, so no ask frame before
  // Step 1 prints it.
  for (let i = 0; i < k; i++) p.op(`b${i}`, 1, i * 300);
  at.packs = p.snap(
    <>
      <B>{k}</B> groups of <O>{each}</O> is <B>{k}</B> blocks of <O>{each}</O>.
    </>,
    <>
      <B>{k}</B> × <O>{each}</O>
    </>,
    1.2 + k * 0.3
  );
  if (op === "−") p.op("cut", 1).op("cutT", 1);
  else p.op("add", 1);
  at.change = p.snap(
    op === "−" ? (
      <>
        Take away <Rd>{chg}</Rd>. Cross them out at the end.
      </>
    ) : (
      <>
        Add <G>{chg}</G> more at the end.
      </>
    ),
    op === "−" ? (
      <>
        take away <Rd>{chg}</Rd>
      </>
    ) : (
      <>
        add <G>{chg}</G>
      </>
    )
  );
  p.op("left", 1);
  const eqW = (
    <>
      <B>{k}</B> × <O>{each}</O> {op} {op === "−" ? <Rd>{chg}</Rd> : <G>{chg}</G>} = {letter}
    </>
  );
  at.eq = p.snap(<>One equation for the whole story: {eqW}. Multiply first.</>, eqW);
  for (let i = 0; i < k; i++) p.op(`r${i}`, 1, i * 300);
  p.op("tot", 1, k * 300 + 200);
  at.total = p.snap(
    <>
      Skip count: <V>{Array.from({ length: k }, (_, i) => each * (i + 1)).join(", ")}</V>. <B>{k}</B> × <O>{each}</O> = <V>{T}</V> {noun}.
    </>,
    <>
      <B>{k}</B> × <O>{each}</O> = <V>{T}</V>
    </>,
    1.4 + k * 0.35
  );
  p.op("rs", 0);
  const ans = op === "−" ? T - chg : T + chg;
  p.say("left", String(ans), VIOLET);
  at.end = p.snap(
    <>
      Then <V>{T}</V> {op} {op === "−" ? <Rd>{chg}</Rd> : <G>{chg}</G>} = <V>{ans}</V>. {letter} = <V>{ans}</V>.
    </>,
    <>
      <V>{T}</V> {op} {op === "−" ? <Rd>{chg}</Rd> : <G>{chg}</G>} = <V>{ans}</V>
    </>
  );
  return { frames: p.frames, at };
}

/**
 * ÷ first: a bar of `total` cut into k equal parts, then one part gets + chg
 * (or − chg). The letter is that one part after the change.
 */
export type ShareAt = "start" | "cut" | "part" | "change" | "solve" | "end";
export function shareChangeFrames(total: number, k: number, op: "+" | "−", chg: number, letter = "n"): Built<ShareAt> {
  const one = total / k;
  const X = 20;
  const pw = Math.max(30, Math.min(60, Math.floor(330 / k)));
  const y = 40;
  const y2 = 120;
  const u = pw / one;
  const cw = Math.max(22, Math.min(op === "−" ? pw - 6 : 120, Math.round(chg * u)));
  const p = new Pic(Math.max(420, X + k * pw + 20), 190);
  p.rect("T", X, y, k * pw, BH, PAPER, VIOLET, { rx: 4, sw: 2.5 });
  p.text("Tt", X + (k * pw) / 2, y - 8, String(total), VIOLET, { size: 17 });
  for (let i = 1; i < k; i++) p.line("cuts", `k${i}`, X + i * pw, y, X + i * pw, y + BH, BLUE, { op: 0 });
  // Round 1, C1-01: the parts say "?" until the share is worked out (after the equation).
  for (let i = 0; i < k; i++) p.text([`pt${i}`, "pts"], X + i * pw + pw / 2, y + BH / 2 + 5, "?", GREY, { op: 0, size: 14 });
  // Round 2, C2-13: with a take-away the number sits above the block, so the red slash never covers it.
  if (op === "+") p.block("one", X, y2, pw, "?", { op: 0 });
  else {
    p.rect("one", X, y2, pw, BH, ORANGE_S, ORANGE, { op: 0, rx: 4 });
    p.text("one", X + pw / 2, y2 - 8, "?", INK, { op: 0 });
  }
  if (op === "+") p.block("chg", X + pw, y2, cw, String(chg), { fill: GREEN_S, stroke: GREEN, op: 0 });
  else p.slash("chg", X + pw - cw, y2, cw, 0);
  p.under("res", X, X + pw + (op === "+" ? cw : -cw), y2 + BH + 14, letter, VIOLET, 0);
  const at = {} as Record<ShareAt, number>;
  at.start = p.snap(
    <>
      Share <V>{total}</V> equally into <B>{k}</B> parts.
    </>,
    <V>{total}</V>
  );
  p.op("cuts", 1).op("pts", 1, 600);
  at.cut = p.snap(
    <>
      Cut it into <B>{k}</B> equal parts. Each part is <V>{total}</V> ÷ <B>{k}</B>.
    </>,
    <>
      <V>{total}</V> ÷ <B>{k}</B>
    </>
  );
  p.op("one", 1);
  at.part = p.snap(<>Take one part.</>, <>one part</>);
  p.op("chg", 1).op("res", 1, 500);
  const eqW = (
    <>
      <V>{total}</V> ÷ <B>{k}</B> {op} {op === "+" ? <G>{chg}</G> : <Rd>{chg}</Rd>} = {letter}
    </>
  );
  at.change = p.snap(
    op === "+" ? (
      <>
        Add <G>{chg}</G>. One equation: {eqW}.
      </>
    ) : (
      <>
        Take away <Rd>{chg}</Rd>. One equation: {eqW}.
      </>
    ),
    eqW
  );
  for (let i = 0; i < k; i++) p.say(`pt${i}`, String(one), INK, i * 120);
  p.say("one", String(one), INK, k * 120);
  at.solve = p.snap(
    <>
      Share first: <V>{total}</V> ÷ <B>{k}</B> = <O>{one}</O>. Each part is <O>{one}</O>.
    </>,
    <>
      <V>{total}</V> ÷ <B>{k}</B> = <O>{one}</O>
    </>
  );
  const ans = op === "+" ? one + chg : one - chg;
  p.say("res", String(ans), VIOLET);
  at.end = p.snap(
    <>
      <O>{one}</O> {op} {op === "+" ? <G>{chg}</G> : <Rd>{chg}</Rd>} = <V>{ans}</V>. {letter} = <V>{ans}</V>.
    </>,
    <>
      {letter} = <V>{ans}</V>
    </>
  );
  return { frames: p.frames, at };
}

/**
 * Take away first, then share (96 − 16 = 80, 80 ÷ 8 = s): the bar, a red slash
 * on what is kept or taken, the rest cut into k parts.
 */
export type RestAt = "start" | "take" | "rest" | "cut" | "end";
export function restShareFrames(total: number, out: number, k: number, letter = "s"): Built<RestAt> {
  const rest = total - out;
  const one = rest / k;
  const X = 20;
  const W = 340;
  const u = W / total;
  const ow = Math.max(24, Math.round(out * u));
  const rw = W - ow;
  const pw = rw / k;
  const y = 54;
  const p = new Pic(420, 170);
  p.rect("T", X, y, W, BH, PAPER, VIOLET, { rx: 4, sw: 2.5 });
  p.text("Tt", X + W / 2, y - 10, String(total), VIOLET, { size: 17 });
  p.slash("out", X + rw, y, ow, 0);
  p.text("outT", X + rw + ow / 2, y + BH + 18, String(out), RED, { op: 0 });
  p.under("restB", X, X + rw, y + BH + 14, String(rest), VIOLET, 0);
  for (let i = 1; i < k; i++) p.line("cuts", `k${i}`, X + i * pw, y, X + i * pw, y + BH, BLUE, { op: 0 });
  p.text("each", X + pw / 2, y + BH / 2 + 5, letter, VIOLET, { op: 0, size: 14 });
  const at = {} as Record<RestAt, number>;
  at.start = p.snap(
    <>
      Start with <V>{total}</V>.
    </>,
    <V>{total}</V>
  );
  p.op("out", 1).op("outT", 1);
  at.take = p.snap(
    <>
      Take away <Rd>{out}</Rd> first.
    </>,
    <>
      take away <Rd>{out}</Rd>
    </>
  );
  p.op("restB", 1);
  at.rest = p.snap(
    <>
      <V>{total}</V> − <Rd>{out}</Rd> = <V>{rest}</V>. That is the rest.
    </>,
    <>
      <V>{total}</V> − <Rd>{out}</Rd> = <V>{rest}</V>
    </>
  );
  p.op("cuts", 1).op("each", 1, 500);
  at.cut = p.snap(
    <>
      Share the rest equally: <V>{rest}</V> ÷ <B>{k}</B> = {letter}.
    </>,
    <>
      <V>{rest}</V> ÷ <B>{k}</B> = {letter}
    </>
  );
  p.say("each", String(one), INK);
  at.end = p.snap(
    <>
      <V>{rest}</V> ÷ <B>{k}</B> = <O>{one}</O>. {letter} = <O>{one}</O>.
    </>,
    <>
      {letter} = <O>{one}</O>
    </>
  );
  return { frames: p.frames, at };
}

/**
 * k boxes, each with `a` of one kind (orange) and `b` of another (green): Way 1
 * one box first (a bracket over box 1, empty brackets over the rest until
 * "k × (a + b)" is found; Mr. Lee's note u3), Way 2 each kind first.
 */
export type BoxesAt = "start" | "oneBox" | "brackets" | "boxEq" | "allBoxes" | "boxSums" | "kindA" | "kindB" | "both";
export function boxesFrames(k: number, a: number, b: number, kindA = "pencils", kindB = "pens", letter = "n"): Built<BoxesAt> {
  const X = 18;
  // Round 2, C2-07: the boxes shrink with k, so 7 or 8 boxes fit about 620 px (the picture box does not scale it).
  const box = Math.min(102, Math.floor(590 / k));
  const wa = Math.round(((box - 10) * 52) / 92);
  const wb = box - 10 - wa;
  const y = 70;
  const p = new Pic(Math.max(420, X + k * box + 10), 190);
  for (let i = 0; i < k; i++) {
    const x = X + i * box;
    p.rect([`fr${i}`, "frs"], x - 3, y - 4, wa + wb + 6, BH + 8, PAPER, BLUE, { rx: 7, sw: 2.5 });
    p.block([`a${i}`, "as"], x, y, wa, String(a));
    p.block([`g${i}`, "gs"], x + wa, y, wb, String(b), { fill: GREEN_S, stroke: GREEN });
    p.bracket(`bk${i}`, x, x + wa + wb, y - 12, "", VIOLET, 0);
  }
  p.under("all", X, X + k * box - 10, y + BH + 18, "", VIOLET, 0);
  p.text("sumA", X + (k * box) / 2, 26, "", ORANGE, { size: 16, op: 0 });
  p.text("sumB", X + (k * box) / 2, 172, "", GREEN, { size: 16, op: 0 });
  const at = {} as Record<BoxesAt, number>;
  at.start = p.snap(
    <>
      There are <B>{k}</B> boxes. Each box has <O>{a}</O> {kindA} and <G>{b}</G> {kindB}. How many things? Call it {letter}.
    </>,
    <>
      <B>{k}</B> boxes of <O>{a}</O> {kindA} and <G>{b}</G> {kindB}
    </>
  );
  p.op("bk0", 1).say("bk0", String(a + b), VIOLET);
  at.oneBox = p.snap(
    <>
      One way: one box first. <O>{a}</O> + <G>{b}</G> = <V>{a + b}</V> in one box.
    </>,
    <>
      <O>{a}</O> + <G>{b}</G> = <V>{a + b}</V>
    </>
  );
  for (let i = 1; i < k; i++) p.op(`bk${i}`, 1, i * 250);
  at.brackets = p.snap(
    <>
      Every box is the same: <B>{k}</B> boxes of <V>{a + b}</V>.
    </>,
    <>
      <B>{k}</B> boxes of <V>{a + b}</V>
    </>
  );
  // Round 1, C1-01: the equation, with no total yet (the Answer line's ask frame).
  at.boxEq = p.snap(
    <>
      <B>{k}</B> boxes of <V>{a + b}</V>: <B>{k}</B> × <V>{a + b}</V> = {letter}.
    </>,
    <>
      <B>{k}</B> × <V>{a + b}</V> = {letter}
    </>
  );
  for (let i = 1; i < k; i++) p.say(`bk${i}`, String(a + b), VIOLET, i * 200);
  p.op("all", 1).say("all", String(k * (a + b)), VIOLET);
  at.allBoxes = p.snap(
    <>
      <B>{k}</B> × <V>{a + b}</V> = <V>{k * (a + b)}</V>. So {letter} = <V>{k * (a + b)}</V>.
    </>,
    <>
      <B>{k}</B> × <V>{a + b}</V> = {letter}
    </>
  );
  // Round 2, C2-02: Way 2 starts here. Every box shows its sum; the total (Way 1's answer) is hidden.
  p.op("all", 0);
  at.boxSums = p.snap(
    <>
      Another way: each kind first. Each box has <O>{a}</O> {kindA} and <G>{b}</G> {kindB}.
    </>,
    <>
      <B>{k}</B> boxes of <O>{a}</O> and <G>{b}</G>
    </>
  );
  for (let i = 0; i < k; i++) p.op(`bk${i}`, 0);
  p.set("gs", { op: 0.35 });
  p.op("sumA", 1).say("sumA", `${k} × ${a} = ${k * a} ${kindA}`, ORANGE);
  at.kindA = p.snap(
    <>
      All the {kindA}: <B>{k}</B> × <O>{a}</O> = <O>{k * a}</O> {kindA}.
    </>,
    <>
      <B>{k}</B> × <O>{a}</O> = <O>{k * a}</O>
    </>
  );
  p.set("gs", { op: 1 }).set("as", { op: 0.35 });
  p.op("sumB", 1).say("sumB", `${k} × ${b} = ${k * b} ${kindB}`, GREEN);
  at.kindB = p.snap(
    <>
      <B>{k}</B> × <G>{b}</G> = <G>{k * b}</G> {kindB}.
    </>,
    <>
      <B>{k}</B> × <G>{b}</G> = <G>{k * b}</G>
    </>
  );
  p.set("as", { op: 1 });
  p.op("all", 1).say("all", String(k * (a + b)), VIOLET);
  at.both = p.snap(
    <>
      <O>{k * a}</O> + <G>{k * b}</G> = <V>{k * (a + b)}</V>. The same answer.
    </>,
    <>
      <O>{k * a}</O> + <G>{k * b}</G> = <V>{k * (a + b)}</V>
    </>
  );
  return { frames: p.frames, at };
}

/** Three steps: k1 packs of e1 (orange) and k2 packs of e2 (green), then the sum. */
export type ThreeAt = "start" | "first" | "second" | "eq3" | "sum";
export function threeStepFrames(k1: number, e1: number, k2: number, e2: number, n1 = "pencils", n2 = "erasers", letter = "k"): Built<ThreeAt> {
  const X = 96;
  const w1 = Math.max(34, Math.min(56, Math.floor(240 / k1)));
  const w2 = Math.max(34, Math.min(56, Math.floor(240 / k2)));
  const y1 = 36;
  const y2 = 104;
  const p = new Pic(430, 190);
  p.label("l1", y1, n1, ORANGE);
  p.label("l2", y2, n2, GREEN);
  for (let i = 0; i < k1; i++) p.block([`p${i}`, "ps"], X + i * w1, y1, w1, String(e1), { stroke: BLUE, size: 14 });
  for (let i = 0; i < k2; i++) p.block([`q${i}`, "qs"], X + i * w2, y2, w2, String(e2), { fill: GREEN_S, stroke: BLUE, size: 14 });
  p.text("s1", X + k1 * w1 + 12, y1 + 21, "", VIOLET, { anchor: "start", size: 18, op: 0 });
  p.text("s2", X + k2 * w2 + 12, y2 + 21, "", VIOLET, { anchor: "start", size: 18, op: 0 });
  p.text("sum", 215, 172, "", VIOLET, { size: 20, op: 0 });
  const at = {} as Record<ThreeAt, number>;
  at.start = p.snap(
    <>
      <B>{k1}</B> packs of <O>{e1}</O> {n1} and <B>{k2}</B> packs of <G>{e2}</G> {n2}. How many things? Call it {letter}.
    </>,
    <>
      <B>{k1}</B> × <O>{e1}</O> and <B>{k2}</B> × <G>{e2}</G>
    </>
  );
  p.op("s1", 1).say("s1", String(k1 * e1), VIOLET);
  at.first = p.snap(
    <>
      Step 1. <B>{k1}</B> × <O>{e1}</O> = <V>{k1 * e1}</V> {n1}.
    </>,
    <>
      <B>{k1}</B> × <O>{e1}</O> = <V>{k1 * e1}</V>
    </>
  );
  p.op("s2", 1).say("s2", String(k2 * e2), VIOLET);
  at.second = p.snap(
    <>
      Step 2. <B>{k2}</B> × <G>{e2}</G> = <V>{k2 * e2}</V> {n2}.
    </>,
    <>
      <B>{k2}</B> × <G>{e2}</G> = <V>{k2 * e2}</V>
    </>
  );
  // Round 1, C1-01: Step 3's equation with no sum (the Answer line's ask frame).
  at.eq3 = p.snap(
    <>
      Step 3. Add them: <V>{k1 * e1}</V> + <V>{k2 * e2}</V> = {letter}.
    </>,
    <>
      <V>{k1 * e1}</V> + <V>{k2 * e2}</V> = {letter}
    </>
  );
  p.op("sum", 1).say("sum", `${letter} = ${k1 * e1 + k2 * e2}`, VIOLET);
  at.sum = p.snap(
    <>
      Step 3. <V>{k1 * e1}</V> + <V>{k2 * e2}</V> = {letter}. {letter} = <V>{k1 * e1 + k2 * e2}</V>.
    </>,
    <>
      <V>{k1 * e1}</V> + <V>{k2 * e2}</V> = <V>{k1 * e1 + k2 * e2}</V>
    </>
  );
  return { frames: p.frames, at };
}

// ===========================================================================
// Unit 3: is it about right? (a number line; close = within a quarter)
// ===========================================================================

export type AboutAt = "round" | "est" | "band" | "ours" | "claim";

export interface AboutOpts {
  /** The rounding sentence ("22 is about 20. 31 is about 30."). */
  roundCap: ReactNode;
  roundWork: ReactNode;
  /** The estimate's equation, e.g. "6 × 20 − 30" (words) and its value. */
  estCap: ReactNode;
  est: number;
  /** Our exact answer (drawn green), or null (a Check that has not found it). */
  ours: number | null;
  claim?: { who: string; value: number; why?: ReactNode };
  /** Round 2, C2-11: the exact answer (sets the line's end with the claim, not the estimate). Default `ours`, else `est`. */
  exact?: number;
}

export function aboutFrames(o: AboutOpts): Built<AboutAt> {
  // Round 2, C2-11: the end comes from the exact answer and the claim (the band must still fit).
  const exact = o.exact ?? o.ours ?? o.est;
  const top = Math.max(exact * 1.5, (o.claim?.value ?? 0) * 1.1, (o.ours ?? 0) * 1.1, o.est * 1.3);
  const stepN = top > 600 ? 200 : top > 300 ? 100 : 50;
  const max = Math.ceil(top / stepN) * stepN;
  const X = 26;
  const Wl = 370;
  const px = (n: number) => X + (n / max) * Wl;
  const yl = 96;
  const p = new Pic(430, 160);
  p.line("axis", "a", px(0), yl, px(max), yl, INK, { sw: 2 });
  for (let n = 0; n <= max; n += stepN) {
    p.line("ticks", `t${n}`, px(n), yl - 6, px(n), yl + 6, INK, { sw: 1.5 });
    // Round 2, C2-11: only 0 is labeled while the student rounds; the tick numbers come in with the estimate.
    p.text([`tn${n}`, ...(n > 0 ? ["tns"] : [])], px(n), yl + 24, String(n), MUTED, { size: 13, weight: 600, op: n > 0 ? 0 : 1 });
  }
  const lo = o.est * 0.75;
  const hi = o.est * 1.25;
  p.rect("band", px(lo), yl - 14, px(hi) - px(lo), 28, GREEN_S, GREEN, { op: 0, rx: 4, sw: 1 });
  p.text("bandT", px(o.est), yl + 46, `close to ${o.est}`, GREEN, { size: 13, op: 0 });
  p.line("estL", "a", px(o.est), yl - 30, px(o.est), yl, VIOLET, { sw: 3, op: 0 });
  p.text("estT", px(o.est), yl - 36, `about ${o.est}`, VIOLET, { size: 15, op: 0 });
  if (o.ours !== null) {
    p.circle("ours", px(o.ours), yl, 7, GREEN, { op: 0 });
    p.text("oursT", px(o.ours) + 9, yl - 14, String(o.ours), GREEN, { anchor: "start", size: 14, op: 0 });
  }
  if (o.claim) {
    p.circle("cl", px(o.claim.value), yl, 7, RED, { op: 0 });
    p.text("clT", px(o.claim.value), yl - 14, `${o.claim.who}: ${o.claim.value}`, RED, { size: 14, op: 0 });
  }
  const at = {} as Record<AboutAt, number>;
  at.round = p.snap(o.roundCap, o.roundWork);
  p.op("tns", 1).op("estL", 1).op("estT", 1);
  at.est = p.snap(o.estCap, <V>about {o.est}</V>);
  p.op("band", 1).op("bandT", 1);
  at.band = p.snap(
    <>
      About right means close to <V>{o.est}</V>.
    </>,
    <>
      close to <V>{o.est}</V>
    </>
  );
  if (o.ours !== null) {
    p.op("ours", 1).op("oursT", 1);
    at.ours = p.snap(
      <>
        Our <G>{o.ours}</G> is close to <V>{o.est}</V>. It is about right.
      </>,
      <>
        <G>{o.ours}</G> is close to <V>{o.est}</V>
      </>
    );
  } else at.ours = at.band;
  if (o.claim) {
    p.op("cl", 1).op("clT", 1);
    const near = Math.abs(o.claim.value - o.est) <= o.est * 0.25;
    at.claim = p.snap(
      <>
        {o.claim.who} says <Rd>{o.claim.value}</Rd>. {o.claim.value} is {near ? "close to" : "far from"} <V>{o.est}</V>. {near ? "It is about right." : "It is not about right."} {o.claim.why}
      </>,
      <>
        <Rd>{o.claim.value}</Rd> is {near ? "close to" : "far from"} <V>{o.est}</V>
      </>
    );
  } else at.claim = at.ours;
  return { frames: p.frames, at };
}

// ===========================================================================
// Unit 4: fill the vans (dots under 100; bigger numbers write the number)
// ===========================================================================

export type VansAt = "start" | "fill1" | "fill" | "full" | "left" | "sentence" | "remainder";

export interface VanOpts {
  n: number;
  d: number;
  /** Things and holders, singular and plural ("kid" / "kids", "van" / "vans"). */
  one: string;
  many: string;
  box: string;
  boxes: string;
  /** Draw the number in each van instead of dots (bigger numbers). */
  numbers?: boolean;
  /** Draw one more dashed box for the ones left over (groups needed). */
  extra?: boolean;
  /** The story's own words ("fit", "in each carton"; round 1, E1-23). Default "Each van holds 6 kids." */
  verb?: string;
  inEach?: string;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Where the q vans go: rows of up to 6 (numbers) or 5 (dots). */
function vanSpots(q: number, cols: number, x0: number, y0: number, w: number, h: number, gap = 10) {
  return Array.from({ length: q }, (_, i) => ({ x: x0 + (i % cols) * (w + gap), y: y0 + Math.floor(i / cols) * (h + gap) }));
}

export function vansFrames(o: VanOpts): Built<VansAt> {
  const { n, d } = o;
  const q = Math.floor(n / d);
  const r = n % d;
  const dotsMode = !o.numbers;
  const vw = dotsMode ? 58 : 46;
  const vh = dotsMode ? Math.ceil(d / 3) * 14 + 14 : 34;
  const cols = dotsMode ? 5 : 8;
  const slots = q + 1;
  const rows = Math.ceil(slots / cols);
  const pileH = dotsMode ? Math.ceil(n / 10) * 13 + 6 : 30;
  const top = 34 + pileH + 26;
  const H = top + rows * (vh + 10) + 34;
  const W = Math.max(420, 20 + cols * (vw + 10) + 10);
  const p = new Pic(W, H);
  const spots = vanSpots(slots, cols, 20, top, vw, vh);
  // The pile (dots in rows of 10, a gap after 5) or a number.
  const pileX = 22;
  const dotAt = (j: number) => ({ x: pileX + (j % 10) * 13 + (j % 10 >= 5 ? 8 : 0), y: 40 + Math.floor(j / 10) * 13 });
  if (dotsMode) {
    for (let j = 0; j < n; j++) {
      const pos = dotAt(j);
      p.circle([`k${j}`, "pile"], pos.x, pos.y, 4.5, ORANGE);
    }
  } else p.text("pileN", pileX, 50, `${plural(n, o.one, o.many)}`, ORANGE, { anchor: "start", size: 17 });
  for (let i = 0; i < slots; i++) {
    const s = spots[i];
    const isExtra = i === q;
    p.rect([`v${i}`, isExtra ? "extraV" : "vans"], s.x, s.y, vw, vh, isExtra ? GREEN_S : PAPER, isExtra ? GREEN : BLUE, { rx: 9, sw: 2.5, op: isExtra ? 0 : 1, dash: isExtra ? "6 4" : undefined });
    if (!isExtra && !dotsMode) p.text([`vn${i}`, "vns"], s.x + vw / 2, s.y + vh / 2 + 6, String(d), INK, { size: 15, op: 0 });
    if (!isExtra) p.text([`run${i}`, "runs"], s.x + vw / 2, s.y - 4, String(d * (i + 1)), VIOLET, { size: 12, op: 0 });
  }
  // Dot j goes to van floor(j / d) (rows of 3 inside a van).
  const seat = (j: number) => {
    const v = Math.floor(j / d);
    const k = j % d;
    const s = spots[v];
    return { x: s.x + 12 + (k % 3) * 17, y: s.y + 12 + Math.floor(k / 3) * 14 };
  };
  const leftRing = { x: pileX - 9, y: 30, w: Math.max(36, r * 13 + 8), h: 22 };
  p.rect("ring", leftRing.x, leftRing.y, leftRing.w, leftRing.h, "none", VIOLET, { op: 0, rx: 8 });
  p.text("remT", leftRing.x + leftRing.w + 8, 46, "", VIOLET, { anchor: "start", size: 14, op: 0 });
  const at = {} as Record<VansAt, number>;
  at.start = p.snap(
    <>
      <O>{plural(n, o.one, o.many)}</O>.{" "}
      {o.verb && o.inEach ? (
        <>
          <B>{d}</B> {o.many} {o.verb} {o.inEach}.
        </>
      ) : (
        <>
          Each {o.box} holds <B>{d}</B> {o.many}.
        </>
      )}
    </>,
    <>
      <O>{n}</O> {o.many}, <B>{d}</B> in each {o.box}
    </>
  );
  const fillVan = (v: number, delay: number) => {
    if (dotsMode) for (let k = 0; k < d; k++) p.set(`k${v * d + k}`, { ...seat(v * d + k), delay: delay + k * 60 });
    else p.op(`vn${v}`, 1, delay);
    p.op(`run${v}`, 1, delay + 200);
  };
  // Remaining pile dots slide to the left (what is left is easy to see).
  const restPile = (from: number) => {
    if (!dotsMode) return;
    for (let j = from; j < n; j++) p.set(`k${j}`, { ...dotAt(j - from) });
  };
  fillVan(0, 0);
  restPile(d);
  at.fill1 = p.snap(
    <>
      Fill a {o.box}: <V>{d}</V>.
    </>,
    <V>{d}</V>
  );
  for (let v = 1; v < q; v++) fillVan(v, (v - 1) * 500);
  restPile(q * d);
  at.fill = p.snap(<V>{Array.from({ length: q - 1 }, (_, i) => d * (i + 2)).join(", ")}.</V>, <V>{Array.from({ length: q }, (_, i) => d * (i + 1)).join(", ")}</V>, 1 + q * 0.4);
  at.full = p.snap(
    <>
      <B>{plural(q, `full ${o.box}`, `full ${o.boxes}`)}</B>.
    </>,
    <>
      <B>{q}</B> full {q === 1 ? o.box : o.boxes}
    </>
  );
  if (r > 0) p.op("ring", 1);
  at.left = p.snap(
    r > 0 ? (
      <>
        <V>{plural(r, o.one, o.many)}</V> {r === 1 ? "is" : "are"} left. That is not enough for a full {o.box}.
      </>
    ) : (
      <>No {o.many} are left.</>
    ),
    r > 0 ? (
      <>
        <V>{r}</V> left
      </>
    ) : (
      <>0 left</>
    )
  );
  at.sentence = p.snap(
    r > 0 ? (
      <>
        {n} = <B>{q}</B> groups of <O>{d}</O> + <V>{r}</V> left over.
      </>
    ) : (
      <>
        {n} = <B>{q}</B> groups of <O>{d}</O>. Nothing is left over.
      </>
    ),
    r > 0 ? (
      <>
        {n} = <B>{q}</B> groups of <O>{d}</O> + <V>{r}</V> left over
      </>
    ) : (
      <>
        {n} = <B>{q}</B> groups of <O>{d}</O>
      </>
    )
  );
  if (r > 0) p.op("remT", 1).say("remT", "the remainder", VIOLET);
  at.remainder = p.snap(
    r > 0 ? (
      <>
        The <V>{r}</V> left over is the remainder.
      </>
    ) : (
      <>
        We need <B>{plural(q, o.box, o.boxes)}</B>, not {q + 1}.
      </>
    ),
    r > 0 ? (
      <>
        the remainder: <V>{r}</V>
      </>
    ) : (
      <>
        <B>{q}</B> {q === 1 ? o.box : o.boxes}
      </>
    )
  );
  return { frames: p.frames, at };
}

/** Unit 4 Watch right side: three questions, three answers (same numbers). */
export type ThreeQAt = "full" | "needed" | "left" | "end";
export function threeQuestionsFrames(n: number, d: number, one = "kid", many = "kids", box = "van", boxes = "vans"): Built<ThreeQAt> {
  const q = Math.floor(n / d);
  const r = n % d;
  const vw = 56;
  const vh = Math.ceil(d / 3) * 14 + 14;
  const p = new Pic(430, vh + 110);
  const y = 40;
  for (let i = 0; i < q; i++) {
    p.rect([`v${i}`, "vans"], 16 + i * (vw + 8), y, vw, vh, PAPER, BLUE, { rx: 9, sw: 2.5 });
    for (let k = 0; k < d; k++) p.circle([`v${i}d${k}`], 16 + i * (vw + 8) + 12 + (k % 3) * 16, y + 12 + Math.floor(k / 3) * 14, 4.5, ORANGE);
  }
  const ex = 16 + q * (vw + 8);
  p.rect("extra", ex, y, vw, vh, GREEN_S, GREEN, { rx: 9, sw: 2.5, dash: "6 4", op: 0 });
  for (let k = 0; k < r; k++) p.circle([`l${k}`, "left"], ex + vw + 24 + k * 14, y + vh / 2, 5, ORANGE);
  p.rect("leftRing", ex + vw + 14, y + vh / 2 - 12, Math.max(30, r * 14 + 6), 24, "none", VIOLET, { op: 0, rx: 8 });
  p.text("ans", 215, y + vh + 46, "", INK, { size: 18, op: 0 });
  const at = {} as Record<ThreeQAt, number>;
  p.set("vans", { fill: GREEN_S });
  p.op("ans", 1).say("ans", `full ${boxes}: ${q}`, BLUE);
  at.full = p.snap(
    <>
      How many {boxes} are full? <B>{q}</B> {q === 1 ? box : boxes}.
    </>,
    <>
      full {boxes}: <B>{q}</B>
    </>
  );
  p.set("vans", { fill: PAPER });
  p.op("extra", 1);
  for (let k = 0; k < r; k++) p.set(`l${k}`, { x: ex + 12 + (k % 3) * 16, y: y + 12 + Math.floor(k / 3) * 14, delay: 400 });
  p.say("ans", `${boxes} needed: ${q} + 1 = ${q + 1}`, VIOLET);
  at.needed = p.snap(
    <>
      How many {boxes} do we need? The <V>{r}</V> {r === 1 ? one : many} need a {box} too. <B>{q}</B> + 1 = <V>{q + 1}</V> {boxes}.
    </>,
    <>
      {boxes} needed: <B>{q}</B> + 1 = <V>{q + 1}</V>
    </>
  );
  p.op("extra", 0);
  for (let k = 0; k < r; k++) p.set(`l${k}`, { x: ex + vw + 24 + k * 14, y: y + vh / 2 });
  p.op("leftRing", 1).say("ans", `${many} left over: ${r}`, VIOLET);
  at.left = p.snap(
    <>
      How many {many} are left over? <V>{plural(r, one, many)}</V>.
    </>,
    <>
      {many} left over: <V>{r}</V>
    </>
  );
  p.op("leftRing", 0).say("ans", `${q}, ${q + 1} or ${r}`, INK);
  at.end = p.snap(<>Same numbers. The question decides the answer.</>, <>{`${q}, ${q + 1} or ${r}`}</>);
  return { frames: p.frames, at };
}

/** Unit 4 tab: we write it with R (27 ÷ 6 = 4 R 3; 24 ÷ 6 = 4). */
export type RAt = "groups" | "write" | "say" | "none";
export function writeRFrames(n = 27, d = 6, even = 24): Built<RAt> {
  const q = Math.floor(n / d);
  const r = n % d;
  const p = new Pic(430, 150);
  p.text("g", 215, 40, `${n} = ${q} groups of ${d} + ${r} left over`, INK, { size: 18 });
  p.text("w", 215, 84, `${n} ÷ ${d} = ${q} R ${r}`, VIOLET, { size: 28, op: 0, say: `${n} divided by ${d} equals ${q} remainder ${r}` });
  p.text("e", 215, 130, `${even} ÷ ${d} = ${even / d}`, VIOLET, { size: 24, op: 0 });
  const at = {} as Record<RAt, number>;
  at.groups = p.snap(
    <>
      {n} = <B>{q}</B> groups of <O>{d}</O> + <V>{r}</V> left over.
    </>,
    <>
      {n} = <B>{q}</B> groups of <O>{d}</O> + <V>{r}</V> left over
    </>
  );
  p.op("w", 1);
  at.write = p.snap(
    <>
      We can write it with the division sign: {n} ÷ {d} = {q} R {r}. R is for the remainder.
    </>,
    <>
      {n} ÷ {d} = <B>{q}</B> R <V>{r}</V>
    </>
  );
  at.say = p.snap(
    <span data-tts-say={`We say ${q} remainder ${r}.`}>
      We say {q} remainder {r}.
    </span>,
    <>
      {q} R {r}
    </>
  );
  p.op("e", 1);
  at.none = p.snap(
    <>
      {even} ÷ {d} = {even / d}. Nothing is left over, so we write no R.
    </>,
    <>
      {even} ÷ {d} = {even / d}
    </>
  );
  return { frames: p.frames, at };
}
