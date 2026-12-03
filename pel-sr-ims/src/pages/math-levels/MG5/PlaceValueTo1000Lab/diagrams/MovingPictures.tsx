import type { ReactNode } from "react";
import { palette } from "../../../shared/lib/palette";
import type { ExplorePlay, Run } from "../../../shared/anim/timing";
import { QA, QB, QC } from "../../../shared/engine/controls";
import { FramePlayer, type Frame, type Piece } from "./FramePlayer";
import { BLUE, Digits, GREEN, ORANGE, QH, VIOLET, hundredsW, onesW, pv, tensW } from "./pvColors";
import { digitsOf, numberWords } from "../logic";

/*
 * MG5 Place Value to 1000: the Explore moving pictures (Mr. Lee approved the
 * mockup 2026-12-03, _planning/reviews/MG5_PlaceValueTo1000Lab/mockup/index.html;
 * captions and frames follow it). Each player is one ExploreCarousel example
 * (`playing` / `keepEnd` / `onFinished` / `startAt`), or a CFU show-it / Show me
 * with `run` "once". Hundreds green, tens blue, ones orange; violet only for the
 * pieces that move or bundle (10 ones → a ten, 10 tens → a hundred).
 *
 *   Unit 1: BuildPlayer (342; 304 "No tens. Write 0."), TenTensPlayer.
 *   Unit 2: CrossOnePlayer (299 → 300), CrossTensPlayer (280 → 310 by 10s),
 *           HundredsPlayer (600 → 1000), HopPlayer (by 5s from 47).
 *   Unit 3: ThreeWaysPlayer (253; 403 no tens; 340 no ones).
 *   Unit 4: ComparePlayer (512 / 498; 347 / 372), SignsPlayer.
 */

type PlayProps = ExplorePlay & { run?: Run };

// ---------------------------------------------------------------------------
// Layout: flats, then sticks, then cubes, left to right (like Blocks3).
// ---------------------------------------------------------------------------

interface Geo {
  x0: number;
  y0: number;
  /** Flat side = stick height. */
  F: number;
  /** Stick width and pitch; cube side and pitch. */
  SW: number;
  SP: number;
  C: number;
  CP: number;
}

function geo(o: { x0?: number; y0?: number; F?: number } = {}): Geo {
  const F = o.F ?? 56;
  const SW = Math.round(F * 0.2);
  const C = Math.round(F * 0.2);
  return { x0: o.x0 ?? 8, y0: o.y0 ?? 24, F, SW, SP: SW + 4, C, CP: C + 3 };
}
const flatX = (g: Geo, i: number) => g.x0 + i * (g.F + 4);
/** Sticks in one row with a gap after 5 (chunk by 5, one-row variant). */
const stickX = (g: Geo, h: number, j: number) => g.x0 + h * (g.F + 4) + 6 + j * g.SP + (j >= 5 ? 6 : 0);
/** Cubes in rows of 5 to the right of the sticks (room for the dashed "no tens" spot when t is 0). */
const cubeX0 = (g: Geo, h: number, t: number) => (t === 0 ? stickX(g, h, 0) + g.SW + 16 : stickX(g, h, t - 1) + g.SW + 10);
const cubePos = (g: Geo, h: number, t: number, k: number) => ({ x: cubeX0(g, h, t) + (k % 5) * g.CP, y: g.y0 + Math.floor(k / 5) * g.CP });

/** The blocks of h t o; `show` says how many of each are in place (the rest wait above, hidden). */
function blocks(p: string, g: Geo, h: number, t: number, o: number, show = { h, t, o }, colors: { h?: string; t?: string; o?: string } = {}): Piece[] {
  const out: Piece[] = [];
  for (let i = 0; i < h; i++) out.push({ id: `${p}h${i}`, k: "flat", x: flatX(g, i), y: i < show.h ? g.y0 : -80, w: g.F, h: g.F, c: colors.h ?? GREEN, hide: i >= show.h });
  for (let j = 0; j < t; j++) out.push({ id: `${p}t${j}`, k: "stick", x: stickX(g, h, j), y: j < show.t ? g.y0 : -80, w: g.SW, h: g.F, c: colors.t ?? BLUE, hide: j >= show.t });
  for (let k = 0; k < o; k++) {
    const q = cubePos(g, h, t, k);
    out.push({ id: `${p}o${k}`, k: "cube", x: q.x, y: k < show.o ? q.y : -30, w: g.C, h: g.C, c: colors.o ?? ORANGE, hide: k >= show.o });
  }
  return out;
}
const txt = (id: string, x: number, y: number, node: ReactNode, size = 18): Piece => ({ id, k: "txt", x, y, node, size });

/**
 * Round 3 (C3-04): big squares in rows of 5 (the 6th wraps under the 1st), as in
 * the still Blocks3 picture, for the Unit 4 show-it. Sticks stay in one row with
 * a gap after 5 and cubes in rows of 5, so the Explore pairs (at most 5 big
 * squares) look the same as before.
 */
function blocks5(p: string, g: Geo, h: number, t: number, o: number): Piece[] {
  const P = g.F + 4;
  const hc = Math.min(h, 5);
  return blocks(p, g, hc, t, o).concat(
    Array.from({ length: h - hc }, (_, i): Piece => ({ id: `${p}h${i + 5}`, k: "flat", x: g.x0 + i * P, y: g.y0 + P, w: g.F, h: g.F, c: GREEN }))
  );
}
/** Rows the blocks5 big squares use. */
const rows5 = (h: number) => (h > 5 ? 2 : 1);

/** A Hundreds | Tens | Ones chart; a digit is null until it is written. */
export function MiniChart({ h, t, o }: { h: number | null; t: number | null; o: number | null }) {
  const cells: [string, number | null, string][] = [
    ["Hundreds", h, GREEN],
    ["Tens", t, BLUE],
    ["Ones", o, ORANGE],
  ];
  return (
    <div role="img" aria-label={`Hundreds ${h ?? "blank"}, tens ${t ?? "blank"}, ones ${o ?? "blank"}`} style={{ display: "flex", gap: 6 }}>
      {cells.map(([name, d, c]) => (
        <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: c }}>{name}</span>
          <span
            className={d !== null ? "atf-pop" : undefined}
            style={{ display: "grid", placeItems: "center", width: 54, height: 40, borderRadius: 8, border: `2.5px ${d === null ? "dashed" : "solid"} ${c}`, fontSize: 26, fontWeight: 900, color: c }}
          >
            {d ?? ""}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A big number sentence in parts' colors. */
export function BigLine({ children }: { children: ReactNode }) {
  return <div style={{ fontSize: 24, fontWeight: 900, lineHeight: 1.2, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>{children}</div>;
}

/** Stage size: just past the right-most and lowest piece. */
function stageOf(frames: Frame[]): { width: number; height: number } {
  let w = 120;
  let h = 60;
  for (const f of frames)
    for (const p of f.pieces) {
      if (p.y < 0 || p.hide) continue;
      const pw = p.k === "txt" ? 34 : p.k === "dot" ? (p.w ?? 18) : (p.w ?? 2);
      const ph = p.k === "txt" ? (p.size ?? 18) + 6 : p.k === "line" ? 3 : p.k === "dot" ? (p.w ?? 18) : (p.h ?? 14);
      w = Math.max(w, p.x + pw + 10);
      h = Math.max(h, p.y + ph + 8);
    }
  return { width: Math.ceil(w), height: Math.ceil(h) };
}

function Play({ frames, ...p }: PlayProps & { frames: Frame[] }) {
  const { width, height } = stageOf(frames);
  return <FramePlayer frames={frames} width={width} height={height} {...p} />;
}

// ---------------------------------------------------------------------------
// Unit 1: build a number; 10 tens make 1 hundred
// ---------------------------------------------------------------------------

export function buildFrames(h: number, t: number, o: number): Frame[] {
  const g = geo();
  const n = h * 100 + t * 10 + o;
  const f: Frame[] = [];
  const slot: Piece[] = t === 0 ? [{ id: "slot", k: "slot", x: stickX(g, h, 0) - 3, y: g.y0 - 4, w: g.SW + 12, h: g.F + 8, c: BLUE }] : [];
  const P = (sh: number, st: number, so: number, extra: Piece[] = []) => [...blocks("a", g, h, t, o, { h: sh, t: st, o: so }), ...extra];
  f.push({ pieces: P(0, 0, 0), cap: `${n}. Let's build it.`, line: <MiniChart h={null} t={null} o={null} />, beats: 1.6 });
  // Round 1 (C1-12): the first big square says what it is before the count goes on.
  for (let i = 1; i <= h; i++)
    f.push({
      pieces: P(i, 0, 0),
      cap: i === 1 ? pv("A big square is 10 tens. 100.", { nums: { 100: "h" } }) : <QH>{i * 100}.</QH>,
      line: <MiniChart h={i} t={null} o={null} />,
      beats: i === 1 ? 2.4 : undefined,
    });
  if (t === 0) f.push({ pieces: P(h, 0, 0, slot), cap: pv("No tens. Write 0.", { nums: { 0: "a" } }), line: <MiniChart h={h} t={0} o={null} />, beats: 2 });
  for (let j = 1; j <= t; j++) f.push({ pieces: P(h, j, 0), cap: <QA>{h * 100 + j * 10}.</QA>, line: <MiniChart h={h} t={j} o={null} /> });
  for (let k = 1; k <= o; k++) f.push({ pieces: P(h, t, k, slot), cap: <QB>{h * 100 + t * 10 + k}.</QB>, line: <MiniChart h={h} t={t} o={k} /> });
  if (o === 0) f.push({ pieces: P(h, t, 0, slot), cap: pv("No ones. Write 0.", { nums: { 0: "b" } }), line: <MiniChart h={h} t={t} o={0} />, beats: 2 });
  f.push({ pieces: P(h, t, o, slot), cap: pv(`${hundredsW(h)}, ${tensW(t)}, ${onesW(o)}. ${n}.`), line: <MiniChart h={h} t={t} o={o} />, beats: 2.6 });
  // Round 1 (E1-04): teach "worth" where the Check's "Look here" points: "The 3 is worth 300. The 4 is worth 40."
  // Round 2 (C2-27): the blocks each line talks about are ringed.
  const all = P(h, t, o, slot);
  const ringed = (kind: Piece["k"]) => all.map((x) => (x.k === kind ? { ...x, ring: true } : x));
  if (h > 0)
    f.push({
      pieces: ringed("flat"),
      cap: (
        <>
          The <QH>{h}</QH> is worth <QH>{h * 100}</QH>.
        </>
      ),
      speak: `The ${h} is worth ${h * 100}.`,
      line: <BigLine><Digits n={n} /></BigLine>,
      beats: 2.2,
    });
  if (t > 0)
    f.push({
      pieces: ringed("stick"),
      cap: (
        <>
          The <QA>{t}</QA> is worth <QA>{t * 10}</QA>.
        </>
      ),
      speak: `The ${t} is worth ${t * 10}.`,
      line: <BigLine><Digits n={n} /></BigLine>,
      beats: 2.2,
    });
  return f;
}
export const BuildPlayer = ({ n, ...p }: PlayProps & { n: number }) => {
  const d = digitsOf(n);
  return <Play frames={buildFrames(d.h, d.t, d.o)} {...p} />;
};

export function tenTensFrames(): Frame[] {
  const F = 56;
  const SW = 11;
  const fx = 236;
  const stick = (j: number, c = BLUE): Piece => ({ id: `t${j}`, k: "stick", x: 24 + j * 15 + (j >= 5 ? 8 : 0), y: 20, w: SW, h: F, c });
  const lab = (j: number, show: boolean): Piece => ({ ...txt(`l${j}`, 24 + j * 15 + (j >= 5 ? 8 : 0) + SW / 2, 20 + F + 4, (j + 1) * 10, 11), hide: !show });
  const flat: Piece = { id: "F", k: "flat", x: fx, y: 20, w: F, h: F, c: GREEN };
  const sticks = Array.from({ length: 10 }, (_, j) => stick(j));
  const f: Frame[] = [{ pieces: [...sticks, { ...flat, hide: true }], cap: pv("10 tens."), line: <BigLine>{pv("10 tens")}</BigLine> }];
  for (let k = 1; k <= 10; k++) {
    const list = Array.from({ length: k }, (_, j) => (j + 1) * 10).join(", ");
    f.push({
      pieces: [...sticks, ...Array.from({ length: 10 }, (_, j) => lab(j, j < k)), { ...flat, hide: true }],
      cap: <QA>{list}.</QA>,
      line: <BigLine>{pv("10 tens")}</BigLine>,
      beats: 1,
    });
  }
  const pushed = sticks.map((s, j) => ({ ...s, x: fx + (j * F) / 10, w: F / 10, c: VIOLET }));
  f.push({ pieces: [...pushed, { ...flat, hide: true }], cap: <QC>Push them together.</QC>, line: <BigLine>{pv("10 tens = 100", { nums: { 100: "h" } })}</BigLine>, beats: 2 });
  f.push({
    pieces: [...pushed.map((s) => ({ ...s, hide: true })), flat],
    cap: pv("10 tens make 1 hundred."),
    line: <BigLine>{pv("10 tens = 1 hundred = 100", { nums: { 100: "h" } })}</BigLine>,
    beats: 2.8,
  });
  return f;
}
export const TenTensPlayer = (p: PlayProps) => <Play frames={tenTensFrames()} {...p} />;

// ---------------------------------------------------------------------------
// Unit 2: crossing a hundred by 1s and by 10s; by 100s; by 5s
// ---------------------------------------------------------------------------

/** h99 + 1: 1 more cube, the 10 ones make a ten, the 10 tens make a hundred, (h+1)00. */
export function crossOneFrames(h: number): Frame[] {
  const g = geo();
  const from = h * 100 + 99;
  const to = from + 1;
  const base = blocks("a", g, h, 9, 9);
  const flats = base.filter((p) => p.k === "flat");
  const sticks = base.filter((p) => p.k === "stick");
  const cubes = base.filter((p) => p.k === "cube");
  const q = cubePos(g, h, 9, 9);
  const extra: Piece = { id: "ox", k: "cube", x: q.x, y: q.y, w: g.C, h: g.C, c: VIOLET };
  const fx = flatX(g, h);
  const unit = g.F / 10;
  const f: Frame[] = [];
  f.push({ pieces: [...base, { ...extra, y: -30, hide: true }], cap: <Digits n={from} />, speak: `${from}.`, line: <MiniChart h={h} t={9} o={9} /> });
  f.push({ pieces: [...base, extra], cap: <QC>1 more.</QC>, line: <BigLine><Digits n={from} /> + <QC>1</QC></BigLine>, beats: 1.6 });
  // 10 ones stack into a ten (violet) where the 10th stick goes.
  const sx = stickX(g, h, 9);
  const stacked = [...cubes, extra].map((c, k) => ({ ...c, x: sx, y: g.y0 + k * unit, w: g.SW, h: unit, c: VIOLET }));
  f.push({ pieces: [...flats, ...sticks, ...stacked], cap: pv("10 ones make a ten."), line: <BigLine><Digits n={from} /> + <QC>1</QC></BigLine>, beats: 2.2 });
  // 10 tens push together into a hundred (violet) where the next flat goes.
  const pushedSticks = sticks.map((s, j) => ({ ...s, x: fx + j * unit, w: unit, c: VIOLET }));
  const pushedCubes = stacked.map((c) => ({ ...c, x: fx + 9 * unit, w: unit }));
  f.push({ pieces: [...flats, ...pushedSticks, ...pushedCubes], cap: pv("10 tens make a hundred."), line: <BigLine><Digits n={from} /> + <QC>1</QC></BigLine>, beats: 2.2 });
  const newFlat: Piece = { id: "nf", k: "flat", x: fx, y: g.y0, w: g.F, h: g.F, c: GREEN };
  f.push({
    pieces: [...flats, ...pushedSticks.map((s) => ({ ...s, hide: true })), ...pushedCubes.map((c) => ({ ...c, hide: true })), newFlat],
    cap: <QH>{to}!</QH>,
    speak: `${to}!`,
    line: (
      <BigLine>
        <Digits n={from} /> + <QC>1</QC> = <Digits n={to} />
      </BigLine>
    ),
    beats: 2.6,
  });
  return f;
}
export const CrossOnePlayer = ({ h, ...p }: PlayProps & { h: number }) => <Play frames={crossOneFrames(h)} {...p} />;

/**
 * Count by 10s from h hundreds and t0 tens: a stick comes in for each 10; the
 * 10th makes 10 tens, which push together into a new hundred; then `after`
 * more tens. 280 → 290 → 300 → 310.
 */
export function crossTensFrames(h: number, t0: number, after: number): Frame[] {
  const g = geo();
  const f: Frame[] = [];
  const flats: Piece[] = Array.from({ length: h }, (_, i) => ({ id: `h${i}`, k: "flat", x: flatX(g, i), y: g.y0, w: g.F, h: g.F, c: GREEN }));
  const st = (j: number, inPlace: boolean, c: string = BLUE): Piece => ({ id: `t${j}`, k: "stick", x: stickX(g, h, j), y: inPlace ? g.y0 : -80, w: g.SW, h: g.F, c, hide: !inPlace });
  const fx = flatX(g, h);
  const unit = g.F / 10;
  const newFlat = (show: boolean): Piece => ({ id: "nf", k: "flat", x: fx, y: g.y0, w: g.F, h: g.F, c: GREEN, hide: !show });
  const later = (m: number, show: boolean): Piece => ({ id: `n${m}`, k: "stick", x: stickX(g, h + 1, m), y: show ? g.y0 : -80, w: g.SW, h: g.F, c: BLUE, hide: !show });
  const laterAll = (k: number) => Array.from({ length: after }, (_, m) => later(m, m < k));
  const seq: number[] = [];
  const listLine = (extra?: number) => {
    const vals = extra === undefined ? seq : [...seq, extra];
    return <BigLine>{pv(vals.join(", "), { nums: Object.fromEntries(vals.filter((v) => v % 100 === 0).map((v) => [v, "h"])) })}</BigLine>;
  };
  const start = h * 100 + t0 * 10;
  seq.push(start);
  f.push({ pieces: [...flats, ...Array.from({ length: 10 }, (_, j) => st(j, j < t0)), newFlat(false), ...laterAll(0)], cap: `${start}.`, line: listLine() });
  for (let j = t0; j < 9; j++) {
    const v = h * 100 + (j + 1) * 10;
    seq.push(v);
    f.push({ pieces: [...flats, ...Array.from({ length: 10 }, (_, k) => st(k, k <= j)), newFlat(false), ...laterAll(0)], cap: `${v}.`, line: listLine() });
  }
  // The 10th ten arrives (violet): 10 tens.
  const ten = Array.from({ length: 10 }, (_, k) => st(k, true, k === 9 ? VIOLET : BLUE));
  f.push({ pieces: [...flats, ...ten, newFlat(false), ...laterAll(0)], cap: pv("10 tens."), line: listLine(), beats: 1.8 });
  const pushed = ten.map((s, k) => ({ ...s, x: fx + k * unit, w: unit, c: VIOLET }));
  f.push({ pieces: [...flats, ...pushed, newFlat(false), ...laterAll(0)], cap: pv("10 tens make a new hundred."), line: listLine(), beats: 2.2 });
  seq.push((h + 1) * 100);
  f.push({ pieces: [...flats, ...pushed.map((s) => ({ ...s, hide: true })), newFlat(true), ...laterAll(0)], cap: <QH>{(h + 1) * 100}.</QH>, line: listLine(), beats: 1.8 });
  for (let m = 1; m <= after; m++) {
    const v = (h + 1) * 100 + m * 10;
    seq.push(v);
    f.push({ pieces: [...flats, ...pushed.map((s) => ({ ...s, hide: true })), newFlat(true), ...laterAll(m)], cap: `${v}.`, line: listLine(), beats: m === after ? 2.4 : 1.4 });
  }
  return f;
}
export const CrossTensPlayer = ({ h, t0, after = 0, ...p }: PlayProps & { h: number; t0: number; after?: number }) => <Play frames={crossTensFrames(h, t0, after)} {...p} />;

/** By 100s: 600, 700, 800, 900, 1000 (10 hundreds make 1000). */
export function hundredsFrames(): Frame[] {
  const F = 26;
  const fl = (i: number, show: boolean): Piece => ({ id: `h${i}`, k: "flat", x: 6 + i * 30 + (i >= 5 ? 8 : 0), y: show ? 30 : -60, w: F, h: F, c: GREEN, hide: !show });
  const f: Frame[] = [];
  const vals: number[] = [];
  for (let n = 6; n <= 10; n++) {
    vals.push(n * 100);
    f.push({
      pieces: Array.from({ length: 10 }, (_, i) => fl(i, i < n)),
      cap: n === 10 ? <QC>1000!</QC> : <QH>{n * 100}.</QH>,
      speak: n === 10 ? "1000!" : `${n * 100}.`,
      line: <BigLine>{vals.join(", ")}</BigLine>,
      beats: n === 10 ? 2 : 1.4,
    });
  }
  f.push({ pieces: f[f.length - 1].pieces, cap: pv("10 hundreds make 1000."), line: <BigLine>{pv("10 hundreds = 1000")}</BigLine>, beats: 2.6 });
  return f;
}
export const HundredsPlayer = (p: PlayProps) => <Play frames={hundredsFrames()} {...p} />;

/**
 * Hops on a number line: `seq` (by `step`), the first `known` already landed;
 * the dot hops to each of the rest ("52."). Grey marks on the multiples of
 * `step` show where the "round" numbers are. `endCap` adds a last line.
 */
export function hopFrames(seq: number[], step: number, known: number, endCap?: ReactNode): Frame[] {
  const lo = Math.floor(seq[0] / step) * step;
  const hi = Math.ceil(seq[seq.length - 1] / step) * step;
  const W = 300;
  const X = (v: number) => 20 + ((v - lo) / Math.max(1, hi - lo)) * W;
  const Y = 92;
  const marks: Piece[] = [{ id: "ln", k: "line", x: 10, y: Y, w: W + 20 }];
  for (let v = lo; v <= hi; v += step) {
    if (seq.includes(v)) continue;
    marks.push({ id: `m${v}`, k: "tick", x: X(v), y: Y - 5, h: 12 });
    marks.push(txt(`ml${v}`, X(v) + 1, Y - 30, <span style={{ color: palette.muted }}>{v}</span>, 14));
  }
  const ticks = seq.map((v): Piece => ({ id: `tk${v}`, k: "tick", x: X(v), y: Y - 7, h: 16 }));
  const labels = (k: number) => seq.map((v, j) => ({ ...txt(`lb${v}`, X(v) + 1, Y + 16, <span style={{ color: VIOLET }}>{v}</span>, 18), hide: j > k }));
  const hops = (k: number) => seq.slice(1).map((v, j) => ({ ...txt(`hp${v}`, (X(v) + X(seq[j])) / 2 + 1, Y - 58, <span style={{ color: VIOLET, fontSize: 13 }}>+{step}</span>, 13), hide: j + 1 > k }));
  const dot = (v: number): Piece => ({ id: "dot", k: "dot", x: X(v) - 8, y: Y - 8, w: 18 });
  const f: Frame[] = [];
  const first = known - 1;
  f.push({ pieces: [...marks, ...ticks, ...labels(first), ...hops(first), dot(seq[first])], cap: known === 1 ? `Start at ${seq[0]}.` : `${seq.slice(0, known).join(", ")}.`, line: <BigLine>{seq.slice(0, known).join(", ")}</BigLine>, beats: 1.6 });
  for (let k = known; k < seq.length; k++) {
    f.push({
      pieces: [...marks, ...ticks, ...labels(k), ...hops(k), dot(seq[k])],
      cap: <QC>{seq[k]}.</QC>,
      speak: `${seq[k]}.`,
      line: <BigLine>{seq.slice(0, k + 1).join(", ")}</BigLine>,
      beats: 1.6,
    });
  }
  if (endCap) f.push({ pieces: f[f.length - 1].pieces, cap: endCap, line: f[f.length - 1].line, beats: 2.8 });
  return f;
}
export const HopPlayer = ({ seq, step, known = 1, endCap, ...p }: PlayProps & { seq: number[]; step: number; known?: number; endCap?: ReactNode }) => (
  <Play frames={hopFrames(seq, step, known, endCap)} {...p} />
);

// ---------------------------------------------------------------------------
// Unit 3: one number three ways
// ---------------------------------------------------------------------------

const ONES_W = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const TEENS_W = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS_W = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/**
 * The number's words with each part in its color: "two hundred" green, "fifty"
 * blue, "three" orange (a teen word stays plain). Round 1 (E1-02): the voice
 * reads the whole name in one piece ("forty-two"), not "forty, two".
 */
export function WordsColored({ n }: { n: number }) {
  return <span data-tts-say={numberWords(n)}>{wordsParts(n)}</span>;
}
function wordsParts(n: number): ReactNode {
  const { h, t, o } = digitsOf(n);
  const head = <QH>{ONES_W[h]} hundred</QH>;
  if (t === 0 && o === 0) return head;
  if (t === 1)
    return (
      <>
        {head} {TEENS_W[o]}
      </>
    );
  if (t === 0)
    return (
      <>
        {head} <QB>{ONES_W[o]}</QB>
      </>
    );
  if (o === 0)
    return (
      <>
        {head} <QA>{TENS_W[t]}</QA>
      </>
    );
  return (
    <>
      {head} <QA>{TENS_W[t]}</QA>-<QB>{ONES_W[o]}</QB>
    </>
  );
}

/** The parts of n with 0 parts left out, colored: 200 + 50 + 3; 400 + 3. */
export function PartsColored({ n }: { n: number }) {
  const { h, t, o } = digitsOf(n);
  const parts: ReactNode[] = [];
  if (h) parts.push(<QH key="h">{h * 100}</QH>);
  if (t) parts.push(<QA key="t">{t * 10}</QA>);
  if (o) parts.push(<QB key="o">{o}</QB>);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && " + "}
          {p}
        </span>
      ))}
    </>
  );
}

export function threeWaysFrames(n: number, words: string): Frame[] {
  const { h, t, o } = digitsOf(n);
  const g = geo({ y0: 12 });
  const d = blocks("a", g, h, t, o);
  const labY = g.y0 + g.F + 8;
  const hx = g.x0 + (h * (g.F + 4) - 4) / 2;
  const tx = stickX(g, h, 0) + (t > 0 ? ((t - 1) * g.SP + g.SW + (t > 5 ? 6 : 0)) / 2 : g.SW / 2 + 3);
  const ox = cubeX0(g, h, t) + ((Math.min(Math.max(o, 2), 5) - 1) * g.CP + g.C) / 2;
  const lh = txt("lh", hx, labY, <QH>{h * 100}</QH>, 20);
  const lt = txt("lt", tx, labY, <QA>{t * 10}</QA>, 20);
  const lo = txt("lo", ox, labY, <QB>{o}</QB>, 20);
  const slotT: Piece = { id: "st", k: "slot", x: stickX(g, h, 0) - 3, y: g.y0 - 4, w: g.SW + 12, h: g.F + 8, c: BLUE };
  const slotO: Piece = { id: "so", k: "slot", x: cubeX0(g, h, t) - 4, y: g.y0 - 4, w: g.C * 2 + 8, h: g.C + 8, c: ORANGE };
  const parts = (upTo: "h" | "t" | "o") => {
    const list: ReactNode[] = [<QH key="h">{h * 100}</QH>];
    if ((upTo === "t" || upTo === "o") && t) list.push(<QA key="t">{t * 10}</QA>);
    if (upTo === "o" && o) list.push(<QB key="o">{o}</QB>);
    return list.map((p, i) => (
      <span key={i}>
        {i > 0 && " + "}
        {p}
      </span>
    ));
  };
  const plainParts = [h * 100, t * 10, o].filter((v) => v > 0).join(" + ");
  const f: Frame[] = [];
  const extra = [...(t === 0 ? [slotT] : []), ...(o === 0 ? [slotO] : [])];
  f.push({ pieces: [...d], cap: <Digits n={n} />, speak: `${n}.`, line: <BigLine><Digits n={n} /></BigLine>, beats: 1.6 });
  f.push({ pieces: [...d, lh], cap: pv(`${hundredsW(h)}. ${h * 100}.`, { nums: { [h * 100]: "h" } }), line: <BigLine>{parts("h")}</BigLine>, beats: 1.8 });
  if (t) f.push({ pieces: [...d, lh, lt], cap: pv(`${tensW(t)}. ${t * 10}.`, { nums: { [t * 10]: "a" } }), line: <BigLine>{parts("t")}</BigLine>, beats: 1.8 });
  else f.push({ pieces: [...d, lh, slotT], cap: pv("No tens. Nothing to add."), line: <BigLine>{parts("t")}</BigLine>, beats: 2.2 });
  const shownT = t ? [lt] : [slotT];
  if (o) f.push({ pieces: [...d, lh, ...shownT, lo], cap: pv(`${onesW(o)}. ${o}.`, { nums: { [o]: "b" } }), line: <BigLine>{parts("o")}</BigLine>, beats: 1.8 });
  else f.push({ pieces: [...d, lh, ...shownT, slotO], cap: pv("No ones. Nothing to add."), line: <BigLine>{parts("o")}</BigLine>, beats: 2.2 });
  const all = [...d, lh, ...(t ? [lt] : []), ...(o ? [lo] : []), ...extra];
  f.push({
    pieces: all,
    cap: (
      <>
        {parts("o")} = <Digits n={n} />.
      </>
    ),
    speak: `${plainParts} = ${n}.`,
    line: (
      <BigLine>
        {parts("o")} = <Digits n={n} />
      </BigLine>
    ),
    beats: 2.2,
  });
  f.push({
    pieces: all,
    cap: (
      <>
        We say: <WordsColored n={n} />.
      </>
    ),
    speak: `We say: ${words}.`,
    line: (
      <BigLine>
        <WordsColored n={n} />
      </BigLine>
    ),
    beats: 3,
  });
  return f;
}
export const ThreeWaysPlayer = ({ n, words, ...p }: PlayProps & { n: number; words: string }) => <Play frames={threeWaysFrames(n, words)} {...p} />;

// ---------------------------------------------------------------------------
// Unit 4: compare (hundreds first, then tens); which way the sign points
// ---------------------------------------------------------------------------

const SIGN_WORD = { ">": "is greater than", "<": "is less than", "=": "is equal to" } as const;

/** `meaning`: the sign frame also says "Greater means bigger." (round 2, E2-35: on the first use of *greater*). */
export function compareFrames(a: number, b: number, trap?: ReactNode, meaning = false): Frame[] {
  const A = digitsOf(a);
  const B = digitsOf(b);
  // Round 3 (C3-04): rows of 5, like the still picture; the second number moves down when the first wraps.
  const gA = geo({ F: 30, y0: 10, x0: 62 });
  const gB = geo({ F: 30, y0: 10 + rows5(A.h) * 34 + 30, x0: 62 });
  const dA = blocks5("a", gA, A.h, A.t, A.o);
  const dB = blocks5("b", gB, B.h, B.t, B.o);
  const ring = (d: Piece[], kind: Piece["k"]) => d.map((x) => (x.k === kind ? { ...x, ring: true } : x));
  const la = txt("la", 30, gA.y0 + 2, <Digits n={a} />, 24);
  const lb = txt("lb", 30, gB.y0 + 2, <Digits n={b} />, 24);
  const sign = a > b ? ">" : a < b ? "<" : "=";
  const box = (
    <span style={{ display: "inline-grid", placeItems: "center", minWidth: 40, height: 40, border: `3px dashed ${palette.muted}`, borderRadius: 9, color: palette.muted, fontSize: 24 }}>?</span>
  );
  const line = (done: boolean) => (
    <BigLine>
      <Digits n={a} /> {done ? <span className="atf-pop" style={{ color: VIOLET, display: "inline-block" }}>{sign}</span> : box} <Digits n={b} />
    </BigLine>
  );
  const f: Frame[] = [{ pieces: [...dA, ...dB, la, lb], cap: `${a} and ${b}.`, line: line(false), beats: 1.6 }];
  f.push({ pieces: [...ring(dA, "flat"), ...ring(dB, "flat"), la, lb], cap: pv("Look at the hundreds first."), line: line(false), beats: 2 });
  if (A.h !== B.h) {
    f.push({ pieces: [...ring(dA, "flat"), ...ring(dB, "flat"), la, lb], cap: pv(`${hundredsW(A.h)}. ${hundredsW(B.h)}.`), line: line(false), beats: 2 });
  } else {
    f.push({ pieces: [...ring(dA, "flat"), ...ring(dB, "flat"), la, lb], cap: pv("The same. Look at the tens."), line: line(false), beats: 2 });
    f.push({ pieces: [...ring(dA, "stick"), ...ring(dB, "stick"), la, lb], cap: pv(`${tensW(A.t)}. ${tensW(B.t)}.`), line: line(false), beats: 2 });
    // Round 1 (C1-16): same tens too → the ones decide; every place the same → equal.
    if (A.t === B.t) {
      f.push({ pieces: [...ring(dA, "cube"), ...ring(dB, "cube"), la, lb], cap: pv("The same. Look at the ones."), line: line(false), beats: 2 });
      f.push({ pieces: [...ring(dA, "cube"), ...ring(dB, "cube"), la, lb], cap: A.o === B.o ? pv(`${onesW(A.o)}. ${onesW(B.o)}. Every place is the same.`) : pv(`${onesW(A.o)}. ${onesW(B.o)}.`), line: line(false), beats: 2 });
    }
  }
  const last = f[f.length - 1].pieces;
  f.push({ pieces: last, cap: `${a} ${SIGN_WORD[sign]} ${b}.${meaning && sign === ">" ? " Greater means bigger." : ""}`, line: line(true), beats: meaning ? 3 : 2.4 });
  if (trap) f.push({ pieces: last, cap: trap, line: line(true), beats: 2.8 });
  return f;
}
export const ComparePlayer = ({ a, b, trap, meaning, ...p }: PlayProps & { a: number; b: number; trap?: ReactNode; meaning?: boolean }) => <Play frames={compareFrames(a, b, trap, meaning)} {...p} />;

export function signsFrames(): Frame[] {
  const big = (id: string, x: number, node: ReactNode) => txt(id, x, 30, node, 46);
  const under = (id: string, x: number, word: string, on: boolean) => txt(id, x, 96, <span style={{ color: on ? VIOLET : palette.muted }}>{word}</span>, 18);
  const sign = (s: string) => <span style={{ color: VIOLET }}>{s}</span>;
  const one = [big("n1", 70, "512"), big("s", 170, sign(">")), big("n2", 270, "498")];
  const two = [big("n1", 70, "347"), big("s", 170, sign("<")), big("n2", 270, "372")];
  return [
    // Round 1 (E1-21): link *greater* to MG1's *bigger*.
    { pieces: one, cap: "512 is greater than 498. Greater means bigger.", beats: 2.8 },
    { pieces: [...one, under("u1", 70, "greater", true)], cap: <QC>The open side faces the greater number.</QC>, speak: "The open side faces the greater number.", beats: 2.6 },
    { pieces: [...one, under("u1", 70, "greater", true), under("u2", 270, "smaller", false)], cap: "The point faces the smaller number.", beats: 2.6 },
    { pieces: two, cap: "347 is less than 372.", beats: 2.2 },
    { pieces: [...two, under("u1", 70, "smaller", false), under("u2", 270, "greater", true)], cap: "The open side faces 372. It is greater.", beats: 2.6 },
    { pieces: [...two, under("u1", 70, "smaller", false), under("u2", 270, "greater", true)], cap: "Read from left to right.", beats: 2.6 },
  ];
}
export const SignsPlayer = (p: PlayProps) => <Play frames={signsFrames()} {...p} />;
