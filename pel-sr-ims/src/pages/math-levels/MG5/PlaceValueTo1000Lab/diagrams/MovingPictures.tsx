import type { ReactNode } from "react";
import { palette } from "../../../shared/lib/palette";
import type { ExplorePlay, Run } from "../../../shared/anim/timing";
import { StepPlay } from "../../../shared/anim/StepFramePlayer";
import { countStepMs } from "../../../shared/anim/countPace";
import { ensureStyle } from "../../../shared/anim/Equation";
import { QA, QB, QC } from "../../../shared/engine/controls";
import { FramePlayer, type Frame, type Piece } from "./FramePlayer";
import { BLUE, BySkip, Digits, GREEN, ORANGE, QH, T3, VIOLET, hundredsW, onesW, pv, tensW } from "./pvColors";
import { digitsOf, numberWords } from "../logic";

/*
 * MG5 Place Value to 1000: the Explore moving pictures (Mr. Lee approved the
 * mockup 2026-12-03, _planning/reviews/MG5_PlaceValueTo1000Lab/mockup/index.html;
 * captions and frames follow it). Each player is one ExploreCarousel example
 * (`playing` / `keepEnd` / `onFinished` / `startAt`), or a CFU show-it / Show me
 * with `run` "once". Hundreds green, tens blue, ones orange; violet only for the
 * pieces that move or bundle (10 ones → a ten, 10 tens → a hundred).
 *
 *   Unit 1: buildFrames (342; 304 "No tens. Write 0."), tenTensFrames.
 *   Unit 2: crossOneFrames (299 → 300), crossTensFrames (280 → 310 by 10s),
 *           hundredsFrames (600 → 1000), hopFrames (by 5s from 47).
 *   Unit 3: threeWaysFrames (253; 403 no tens; 340 no ones).
 *   Unit 4: compareFrames (512 / 498; 347 / 372), signsFrames.
 *
 * Every unit plays step by step (shared StepCarousel / StepPlay, the design
 * Mr. Lee approved for MG5 Extending): every step stays listed under the
 * picture with the written-work line it adds (`work`). Units 3-4 since
 * 2026-12-04; Units 1-2 later that day (Mr. Lee: the old carousel moved both
 * side-by-side pictures at once). A count inside one step ("Count by 100s:
 * 100, 200, 300.") brings its blocks in one at a time, each as its number is
 * said (the shared Piece `delay`, timed by countTimes). Check show-its use ShowPlay
 * (they start with the Check's show line, shared StepFramePlayer). Only Unit 2's Practice "Show me"
 * still plays the old one-caption FramePlayer (CrossOnePlayer, CrossTensPlayer).
 */

/**
 * A Check show-it (step by step): frames `from` … `to`; the steps stay listed,
 * the student can pause or step back. No voice of its own (the Check reads its
 * show line).
 */
export function ShowPlay({ frames, from = 0, to }: { frames: Frame[]; from?: number; to?: number }) {
  return <StepPlay frames={frames} from={from} to={to} voice={false} pace="show" />;
}

/** A written-work line the voice skips (its caption already says it in words). */
const Quiet = ({ children }: { children: ReactNode }) => <span data-tts-say="">{children}</span>;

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

/**
 * A Hundreds | Tens | Ones chart; a digit is null until it is written.
 * `delay` (ms): a digit written in this step waits until its place's count ends
 * (round 1 of the Units 1-2 step player, U12C1-07), then fades and pops in.
 */
export function MiniChart({ h, t, o, delay = {} }: { h: number | null; t: number | null; o: number | null; delay?: { h?: number; t?: number; o?: number } }) {
  // The shared atf-pop / atf-fade keyframes (added once per page).
  ensureStyle();
  const cells: [string, number | null, string, number | undefined][] = [
    ["Hundreds", h, GREEN, delay.h],
    ["Tens", t, BLUE, delay.t],
    ["Ones", o, ORANGE, delay.o],
  ];
  return (
    <div role="img" aria-label={`Hundreds ${h ?? "blank"}, tens ${t ?? "blank"}, ones ${o ?? "blank"}`} style={{ display: "flex", gap: 6 }}>
      {cells.map(([name, d, c, wait]) => (
        <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: c }}>{name}</span>
          <span
            className={d !== null && !wait ? "atf-pop" : undefined}
            style={{ display: "grid", placeItems: "center", width: 54, height: 40, borderRadius: 8, border: `2.5px ${d === null ? "dashed" : "solid"} ${c}`, fontSize: 26, fontWeight: 900, color: c }}
          >
            {d === null ? "" : wait ? (
              <span className="atf-fade" style={{ display: "inline-block", animationDelay: `${wait}ms` }}>
                <span className="atf-pop" style={{ display: "inline-block", animationDelay: `${wait}ms` }}>
                  {d}
                </span>
              </span>
            ) : (
              d
            )}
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
// Unit 1: build a number; 10 tens make 1 hundred (step by step since 2026-12-04)
// ---------------------------------------------------------------------------

/**
 * When each block counted inside ONE step comes in (ms, the shared Piece `delay`),
 * timed by what the voice says (round 1 of the Units 1-2 step player, U12C1-03):
 * after the lead-in words ("Count on from 300 by 10s:"), each number takes about
 * 450 ms per spoken word + 250 ms ("three hundred ten" is 3 words), slower or
 * faster with the read-aloud speed. Block k lands as number k starts to be said.
 */
const PER_WORD = 450;
const GAP = 250;
/** Spoken words in a bit of caption: a 3-digit number is its name ("340" → three hundred forty), "100" two words. */
function spokenWords(text: string): number {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .reduce((sum, w) => {
      const n = Number(w.replace(/[^\d]/g, ""));
      if (/^\d+[.,:]?$/.test(w) && n >= 100 && n <= 999) return sum + numberWords(n).split(/[\s-]+/).length;
      return sum + 1;
    }, 0);
}
const saidMs = (text: string) => PER_WORD * spokenWords(text) + GAP;
/** Arrival times for `values` counted after the lead-in `lead`. */
function countTimes(lead: string, values: number[]): number[] {
  const f = countStepMs() / 1000;
  const out: number[] = [];
  let t = saidMs(lead);
  for (const v of values) {
    out.push(Math.round(t * f));
    t += saidMs(String(v));
  }
  return out;
}
/** When the chart digit for a count fills: as the last number is said (U12C1-07). */
const fillAt = (times: number[]) => (times.length ? times[times.length - 1] + 600 : 0);
/** The trailing number of a piece id ("ah2" → 2, "hl2" → 2). */
const idx = (id: string) => Number(id.replace(/\D/g, ""));
/** The pieces whose id starts with one of `prefixes` come in one at a time (`times`), in id order. */
function arrive(pieces: Piece[], prefixes: string[], times: number[], from = 0): Piece[] {
  return pieces.map((p) => (prefixes.some((x) => p.id.startsWith(x)) && !p.hide ? { ...p, delay: times[idx(p.id) - from] ?? 0 } : p));
}
const countVals = (from: number, by: number, count: number) => Array.from({ length: count }, (_, k) => from + (k + 1) * by);
const countList = (from: number, by: number, count: number) => countVals(from, by, count).join(", ");

/**
 * Build a number, step by step (Mr. Lee 2026-12-04: Units 1-2 move to the step
 * player). Each place is ONE step whose blocks come in one at a time as the
 * voice counts them; the place chart under the picture (`line`, shown with
 * `showLine`) fills as each place is counted, and the step adds how many
 * ("3 hundreds"). The count of tens and ones starts at the known number
 * ("Count on from 300 by 10s: 310, 320 …"). 342: 7 steps; 304: 6 steps.
 * Round 1 (U12E1-01): a count by value says "Count by 100s:" / "Count on from N",
 * never "Count the hundreds:" (in this unit "count the big squares" means 1, 2, 3).
 * Round 1 (U12C1-01): the hundreds step's work line also says "A big square is 10 tens."
 * (no step added, so every Look-here index stays the same).
 *   0 "342. Let's build it."   1 hundreds   2 tens (or "No tens. Write 0.")
 *   3 ones (or "No ones. Write 0.")   4 "3 hundreds, 4 tens, 2 ones. 342."
 *   5 "The 3 is worth 300."   6 "The 4 is worth 40." (only when there are tens)
 */
export function buildFrames(h: number, t: number, o: number): Frame[] {
  const g = geo();
  const n = h * 100 + t * 10 + o;
  const f: Frame[] = [];
  const slot: Piece[] = t === 0 ? [{ id: "slot", k: "slot", x: stickX(g, h, 0) - 3, y: g.y0 - 4, w: g.SW + 12, h: g.F + 8, c: BLUE }] : [];
  // A running total under each big square (100, 200, 300), there once the square is counted.
  const labs = (shown: number): Piece[] => Array.from({ length: h }, (_, i) => ({ ...txt(`hl${i}`, flatX(g, i) + g.F / 2, g.y0 + g.F + 6, <QH>{(i + 1) * 100}</QH>, 15), hide: i >= shown }));
  const P = (sh: number, st: number, so: number, extra: Piece[] = []) => [...blocks("a", g, h, t, o, { h: sh, t: st, o: so }), ...labs(sh), ...extra];
  const chart = (ch: number | null, ct: number | null, co: number | null, delay?: { h?: number; t?: number; o?: number }) => <MiniChart h={ch} t={ct} o={co} delay={delay} />;
  // When each block of a place's count lands (with its spoken number), and the chart digit after the last.
  const leadH = "Count by 100s:";
  const leadT = `Count on from ${h * 100} by 10s:`;
  const leadO = `Count on from ${h * 100 + t * 10}:`;
  const tH = countTimes(leadH, countVals(0, 100, h));
  const tT = countTimes(leadT, countVals(h * 100, 10, t));
  const tO = countTimes(leadO, countVals(h * 100 + t * 10, 1, o));
  f.push({
    pieces: P(0, 0, 0),
    cap: (
      <>
        <Digits n={n} />. Let&apos;s build it.
      </>
    ),
    speak: `${n}. Let's build it.`,
    line: chart(null, null, null),
    beats: 1.6,
  });
  // Round 1 (C1-12) asked the first big square to say what it is; since round 1 of the step player
  // (U12C1-01) the work line says it: "3 hundreds. A big square is 10 tens." (read after the count).
  f.push({
    pieces: arrive(P(h, 0, 0), ["ah", "hl"], tH),
    cap: (
      <>
        Count by{" "}
        <QH>
          <BySkip n={100} />
        </QH>
        : <QH>{countList(0, 100, h)}</QH>.
      </>
    ),
    work: pv(`${hundredsW(h)}. A big square is 10 tens.`),
    line: chart(h, null, null, { h: fillAt(tH) }),
    beats: 2.4,
  });
  if (t === 0) f.push({ pieces: P(h, 0, 0, slot), cap: pv("No tens. Write 0.", { nums: { 0: "a" } }), line: chart(h, 0, null), beats: 2 });
  else
    f.push({
      pieces: arrive(P(h, t, 0), ["at"], tT),
      cap: (
        <>
          Count on from <QH>{h * 100}</QH> by{" "}
          <QA>
            <BySkip n={10} />
          </QA>
          : <QA>{countList(h * 100, 10, t)}</QA>.
        </>
      ),
      work: pv(tensW(t)),
      line: chart(h, t, null, { t: fillAt(tT) }),
      beats: 2.4,
    });
  if (o === 0) f.push({ pieces: P(h, t, 0, slot), cap: pv("No ones. Write 0.", { nums: { 0: "b" } }), line: chart(h, t, 0), beats: 2 });
  else
    f.push({
      pieces: arrive(P(h, t, o, slot), ["ao"], tO),
      cap: (
        <>
          Count on from <Digits n={h * 100 + t * 10} />: <QB>{countList(h * 100 + t * 10, 1, o)}</QB>.
        </>
      ),
      work: pv(onesW(o)),
      line: chart(h, t, o, { o: fillAt(tO) }),
      beats: 2.4,
    });
  // Round 2 (U12E2-14): the start numbers and the built number are in place colors.
  f.push({
    pieces: P(h, t, o, slot),
    cap: (
      <>
        {pv(`${hundredsW(h)}, ${tensW(t)}, ${onesW(o)}.`)} <Digits n={n} />.
      </>
    ),
    line: chart(h, t, o),
    beats: 2.6,
  });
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
      line: chart(h, t, o),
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
      line: chart(h, t, o),
      beats: 2.2,
    });
  return f;
}

/**
 * 10 tens make 1 hundred, step by step: 0 "10 tens." 1 the count by 10s (each
 * stick's number comes in as the voice says it) 2 "Push them together."
 * 3 "10 tens make 1 hundred. 1 hundred is 100." + "10 tens = 1 hundred = 100" (shown,
 * not read: round 1 of the step player, U12E1-02).
 */
export function tenTensFrames(): Frame[] {
  const F = 56;
  const SW = 11;
  const fx = 236;
  const stick = (j: number, c = BLUE): Piece => ({ id: `t${j}`, k: "stick", x: 24 + j * 15 + (j >= 5 ? 8 : 0), y: 20, w: SW, h: F, c });
  const lab = (j: number, show: boolean): Piece => ({ ...txt(`l${j}`, 24 + j * 15 + (j >= 5 ? 8 : 0) + SW / 2, 20 + F + 4, (j + 1) * 10, 11), hide: !show });
  const flat: Piece = { id: "F", k: "flat", x: fx, y: 20, w: F, h: F, c: GREEN };
  const sticks = Array.from({ length: 10 }, (_, j) => stick(j));
  const labs = (show: boolean) => Array.from({ length: 10 }, (_, j) => lab(j, show));
  const pushed = sticks.map((s, j) => ({ ...s, x: fx + (j * F) / 10, w: F / 10, c: VIOLET }));
  return [
    { pieces: [...sticks, ...labs(false), { ...flat, hide: true }], cap: pv("10 tens."), beats: 1.6 },
    {
      pieces: [...sticks, ...arrive(labs(true), ["l"], countTimes("Count by 10s:", countVals(0, 10, 10))), { ...flat, hide: true }],
      cap: (
        <>
          Count by <BySkip n={10} />: <QA>{countList(0, 10, 10)}</QA>.
        </>
      ),
      beats: 2,
    },
    { pieces: [...pushed, { ...flat, hide: true }], cap: <QC>Push them together.</QC>, beats: 2 },
    {
      pieces: [...pushed.map((s) => ({ ...s, hide: true })), flat],
      cap: pv("10 tens make 1 hundred. 1 hundred is 100.", { nums: { 100: "h" } }),
      work: <Quiet>{pv("10 tens = 1 hundred = 100", { nums: { 100: "h" } })}</Quiet>,
      beats: 2.8,
    },
  ];
}

// ---------------------------------------------------------------------------
// Unit 2: crossing a hundred by 1s and by 10s; by 100s; by 5s
// ---------------------------------------------------------------------------
// Step by step since 2026-12-04 (Watch: StepCarousel; Check show-its: ShowPlay).
// crossOneFrames / crossTensFrames also feed the Practice "Show me" (old
// FramePlayer: caption + `line`), so they keep their `line`s.

/** h99 + 1, 5 steps: 0 "299." 1 "1 more." 2 "10 ones make a ten." 3 "10 tens make a new hundred." 4 "300!" (+ "299 + 1 = 300"). */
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
  const plus = (
    <>
      <Digits n={from} /> + <QC>1</QC>
    </>
  );
  const f: Frame[] = [];
  f.push({ pieces: [...base, { ...extra, y: -30, hide: true }], cap: <Digits n={from} />, speak: `${from}.`, line: <MiniChart h={h} t={9} o={9} /> });
  f.push({ pieces: [...base, extra], cap: <QC>1 more.</QC>, work: plus, line: <BigLine>{plus}</BigLine>, beats: 1.6 });
  // 10 ones stack into a ten (violet) where the 10th stick goes.
  const sx = stickX(g, h, 9);
  const stacked = [...cubes, extra].map((c, k) => ({ ...c, x: sx, y: g.y0 + k * unit, w: g.SW, h: unit, c: VIOLET }));
  f.push({ pieces: [...flats, ...sticks, ...stacked], cap: pv("10 ones make a ten."), line: <BigLine>{plus}</BigLine>, beats: 2.2 });
  // 10 tens push together into a hundred (violet) where the next flat goes.
  const pushedSticks = sticks.map((s, j) => ({ ...s, x: fx + j * unit, w: unit, c: VIOLET }));
  const pushedCubes = stacked.map((c) => ({ ...c, x: fx + 9 * unit, w: unit }));
  f.push({ pieces: [...flats, ...pushedSticks, ...pushedCubes], cap: pv("10 tens make a new hundred."), line: <BigLine>{plus}</BigLine>, beats: 2.2 });
  const newFlat: Piece = { id: "nf", k: "flat", x: fx, y: g.y0, w: g.F, h: g.F, c: GREEN };
  const sum = (
    <>
      {plus} = <Digits n={to} />
    </>
  );
  f.push({
    pieces: [...flats, ...pushedSticks.map((s) => ({ ...s, hide: true })), ...pushedCubes.map((c) => ({ ...c, hide: true })), newFlat],
    cap: <QH>{to}!</QH>,
    speak: `${to}!`,
    work: sum,
    line: <BigLine>{sum}</BigLine>,
    beats: 2.6,
  });
  return f;
}
export const CrossOnePlayer = ({ h, ...p }: PlayProps & { h: number }) => <Play frames={crossOneFrames(h)} {...p} />;

/**
 * Count by 10s from h hundreds and t0 tens: a stick comes in for each 10 (one
 * step each); the 10th makes 10 tens, which push together into a new hundred
 * (its own steps); then `after` more tens. 280 → 290 → 300 → 310:
 *   0 "280." 1 "290." 2 "1 more ten. Now there are 10 tens." 3 "10 tens make a new hundred."
 *   4 "300." (+ "290 + 10 = 300") 5 "310."
 * The new-hundred steps are at `crossTensAt(t0)` … +2.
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
  // Round 1 (U12C1-12): each number in its place colors, like "299 to 300" beside it.
  const num = (v: number) => (
    <>
      <Digits n={v} />.
    </>
  );
  f.push({ pieces: [...flats, ...Array.from({ length: 10 }, (_, j) => st(j, j < t0)), newFlat(false), ...laterAll(0)], cap: num(start), speak: `${start}.`, line: listLine() });
  for (let j = t0; j < 9; j++) {
    const v = h * 100 + (j + 1) * 10;
    seq.push(v);
    f.push({ pieces: [...flats, ...Array.from({ length: 10 }, (_, k) => st(k, k <= j)), newFlat(false), ...laterAll(0)], cap: num(v), speak: `${v}.`, line: listLine() });
  }
  // The 10th ten arrives (violet): 10 tens.
  const ten = Array.from({ length: 10 }, (_, k) => st(k, true, k === 9 ? VIOLET : BLUE));
  f.push({ pieces: [...flats, ...ten, newFlat(false), ...laterAll(0)], cap: (
      <>
        <QC>1 more ten.</QC> {pv("Now there are 10 tens.")}
      </>
    ),
    line: listLine(),
    beats: 2,
  });
  const pushed = ten.map((s, k) => ({ ...s, x: fx + k * unit, w: unit, c: VIOLET }));
  f.push({ pieces: [...flats, ...pushed, newFlat(false), ...laterAll(0)], cap: pv("10 tens make a new hundred."), line: listLine(), beats: 2.2 });
  seq.push((h + 1) * 100);
  f.push({
    pieces: [...flats, ...pushed.map((s) => ({ ...s, hide: true })), newFlat(true), ...laterAll(0)],
    cap: <QH>{(h + 1) * 100}.</QH>,
    work: (
      <>
        <Digits n={(h + 1) * 100 - 10} /> + <QC>10</QC> = <QH>{(h + 1) * 100}</QH>
      </>
    ),
    line: listLine(),
    beats: 1.8,
  });
  for (let m = 1; m <= after; m++) {
    const v = (h + 1) * 100 + m * 10;
    seq.push(v);
    f.push({ pieces: [...flats, ...pushed.map((s) => ({ ...s, hide: true })), newFlat(true), ...laterAll(m)], cap: num(v), speak: `${v}.`, line: listLine(), beats: m === after ? 2.4 : 1.4 });
  }
  return f;
}
/** The step of crossTensFrames(h, t0, …) with "1 more ten. Now there are 10 tens." (then the push, then the new hundred). */
export const crossTensAt = (t0: number) => 10 - t0;
export const CrossTensPlayer = ({ h, t0, after = 0, ...p }: PlayProps & { h: number; t0: number; after?: number }) => <Play frames={crossTensFrames(h, t0, after)} {...p} />;

/**
 * By 100s to 1000, 4 steps: 0 "Start at 600." 1 "Count by 100s: 700, 800, 900."
 * (one big square comes in per number) 2 "1000!" 3 "10 hundreds make 1000."
 */
export function hundredsFrames(): Frame[] {
  const F = 26;
  const X = (i: number) => 6 + i * 30 + (i >= 5 ? 8 : 0);
  const fl = (i: number, show: boolean): Piece => ({ id: `h${i}`, k: "flat", x: X(i), y: show ? 30 : -60, w: F, h: F, c: GREEN, hide: !show });
  // The count under the big squares from the start (600) on.
  const lab = (i: number, show: boolean): Piece => ({ ...txt(`l${i}`, X(i) + F / 2, 30 + F + 6, i === 9 ? <QC>1000</QC> : <QH>{(i + 1) * 100}</QH>, 13), hide: !show });
  const at = (n: number) => [...Array.from({ length: 10 }, (_, i) => fl(i, i < n)), ...Array.from({ length: 5 }, (_, k) => lab(k + 5, k + 5 < n))];
  const ten = at(10);
  return [
    { pieces: at(6), cap: <QH>Start at 600.</QH>, beats: 1.6 },
    {
      pieces: arrive(at(9), ["h6", "h7", "h8", "l6", "l7", "l8"], countTimes("Count by 100s:", [700, 800, 900]), 6),
      cap: (
        <>
          Count by <BySkip n={100} />: <QH>700, 800, 900</QH>.
        </>
      ),
      beats: 2,
    },
    { pieces: ten, cap: <QC>1000!</QC>, speak: "1000!", beats: 2 },
    // Round 1 (U12E1-02): the work line only repeats the caption, so the voice skips it.
    { pieces: ten, cap: pv("10 hundreds make 1000."), work: <Quiet>{pv("10 hundreds = 1000", { nums: { 1000: "c" } })}</Quiet>, beats: 2.6 },
  ];
}

/**
 * Hops on a number line: `seq` (by `step`), the first `known` already landed;
 * the dot hops to each of the rest, one step per hop. The first hop says what
 * it does ("47 and 5 more is 52."), the rest only the new number ("57.").
 * Grey marks on the multiples of `step` show where the "round" numbers are.
 * `endCap` adds a last step.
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
  f.push({ pieces: [...marks, ...ticks, ...labels(first), ...hops(first), dot(seq[first])], cap: known === 1 ? `Start at ${seq[0]}.` : `${seq.slice(0, known).join(", ")}.`, beats: 1.6 });
  for (let k = known; k < seq.length; k++) {
    f.push({
      pieces: [...marks, ...ticks, ...labels(k), ...hops(k), dot(seq[k])],
      cap:
        k === known ? (
          <>
            {seq[k - 1]} and {step} more is <QC>{seq[k]}</QC>.
          </>
        ) : (
          <QC>{seq[k]}.</QC>
        ),
      speak: k === known ? `${seq[k - 1]} and ${step} more is ${seq[k]}.` : `${seq[k]}.`,
      beats: 1.6,
    });
  }
  if (endCap) f.push({ pieces: f[f.length - 1].pieces, cap: endCap, beats: 2.8 });
  return f;
}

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

/**
 * One number three ways, step by step (2026-12-04): digits → each part's worth
 * (the expanded form grows in the work line) → the parts together → the words.
 * The step "No tens. Nothing to add." adds no work line.
 */
export function threeWaysFrames(n: number): Frame[] {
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
  const f: Frame[] = [];
  const extra = [...(t === 0 ? [slotT] : []), ...(o === 0 ? [slotO] : [])];
  f.push({ pieces: [...d], cap: <Digits n={n} />, speak: `${n}.`, beats: 1.6 });
  // The first part only repeats the caption ("2 hundreds. 200."), so the voice skips it.
  f.push({ pieces: [...d, lh], cap: pv(`${hundredsW(h)}. ${h * 100}.`, { nums: { [h * 100]: "h" } }), work: <Quiet>{parts("h")}</Quiet>, beats: 1.8 });
  if (t) f.push({ pieces: [...d, lh, lt], cap: pv(`${tensW(t)}. ${t * 10}.`, { nums: { [t * 10]: "a" } }), work: <>{parts("t")}</>, beats: 1.8 });
  else f.push({ pieces: [...d, lh, slotT], cap: pv("No tens. Nothing to add."), beats: 2.2 });
  const shownT = t ? [lt] : [slotT];
  if (o) f.push({ pieces: [...d, lh, ...shownT, lo], cap: pv(`${onesW(o)}. ${o}.`, { nums: { [o]: "b" } }), work: <>{parts("o")}</>, beats: 1.8 });
  else f.push({ pieces: [...d, lh, ...shownT, slotO], cap: pv("No ones. Nothing to add."), beats: 2.2 });
  const all = [...d, lh, ...(t ? [lt] : []), ...(o ? [lo] : []), ...extra];
  // Step round 1 (SE1-04): "Expanded form" tied to the word the Check uses ("parts"); the parts
  // are said once, in the work line ("253 equals 200 plus 50 plus 3"), not three times in a row.
  // Step round 2 (SE2-01): not "put the parts together" (Practice's words for "write the number").
  f.push({
    pieces: all,
    cap: "Expanded form shows the parts.",
    work: (
      <>
        <Digits n={n} /> = {parts("o")}
      </>
    ),
    beats: 2.2,
  });
  f.push({ pieces: all, cap: "We say:", work: <WordsColored n={n} />, beats: 3 });
  return f;
}

// ---------------------------------------------------------------------------
// Unit 4: compare (hundreds first, then tens); which way the sign points
// ---------------------------------------------------------------------------

const SIGN_WORD = { ">": "is greater than", "<": "is less than", "=": "is equal to" } as const;

/** A sign in violet; the voice says it in words ("is greater than"; "=" is "is equal to", lab decision 6). */
const Sign = ({ s }: { s: ">" | "<" | "=" }) => (
  <span data-tts-say={SIGN_WORD[s]} style={{ color: VIOLET }}>
    {s}
  </span>
);
const signOf = (x: number, y: number): ">" | "<" | "=" => (x > y ? ">" : x < y ? "<" : "=");
const PLACE_TONE = { Hundreds: "h", Tens: "a", Ones: "b" } as const;
/** The work line a place step adds: "Hundreds: 5 > 4" (hundreds green, tens blue, ones orange). */
const placeWork = (place: keyof typeof PLACE_TONE, x: number, y: number) => (
  <T3 tone={PLACE_TONE[place]}>
    {place}: {x} <Sign s={signOf(x, y)} /> {y}
  </T3>
);

/**
 * Compare two numbers, step by step (2026-12-04): hundreds first → if the same,
 * the tens → if the same, the ones → the sign. Each place step adds its work
 * line ("Hundreds: 5 > 4"); the first step writes the problem with a box
 * ("512 ☐ 498") and the sign step fills it ("512 > 498"). Those two lines only
 * repeat the caption, so the voice skips them.
 * Step round 1 (SE1-01 / SC1-05): "the same" and its work line sit on the step of
 * the place they are about ("3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3");
 * the next place's step starts "Look at the tens." The step count is unchanged
 * when only the hundreds match (347/372 keep their Look-here steps); when the tens
 * match too there is one step fewer than before.
 * `meaning`: "Greater means bigger." goes on the first place step whose work line
 * uses ">" (step round 1, SE1-02 option A), so it comes before the voice first says
 * *greater* (round 2, E2-35 order kept).
 * `endCap`: a Check show-it that must not say the "Read it" words: the sign step
 * says this instead of "421 is greater than 412" and still fills the box (SC1-10).
 * `openSide` (Watch only, step round 2, SC2-01): the sign step adds "The open side faces 512."
 * so a student who stops the tour before the "Which way it points" tab still hears it. No step
 * is added, so every Look-here index stays the same.
 */
export function compareFrames(a: number, b: number, trap?: ReactNode, meaning = false, endCap?: ReactNode, openSide = false): Frame[] {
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
  const sign = signOf(a, b);
  const box = (
    <span style={{ display: "inline-grid", placeItems: "center", minWidth: 30, height: 26, border: `2.5px dashed ${palette.muted}`, borderRadius: 7, color: palette.muted, fontSize: 18, verticalAlign: "middle" }}>?</span>
  );
  const problem = (
    <Quiet>
      <Digits n={a} /> {box} <Digits n={b} />
    </Quiet>
  );
  const f: Frame[] = [{ pieces: [...dA, ...dB, la, lb], cap: `${a} and ${b}.`, work: problem, beats: 1.6 }];
  f.push({ pieces: [...ring(dA, "flat"), ...ring(dB, "flat"), la, lb], cap: pv("Look at the hundreds first."), beats: 2 });
  let meant = !meaning;
  /** One place step: "[Look at the tens.] 4 tens. 7 tens. [The same.]" + "Tens: 4 < 7". */
  const place = (name: "Hundreds" | "Tens" | "Ones", kind: Piece["k"], x: number, y: number, say: (v: number) => string, lead: string) => {
    const same = x === y;
    const end = same ? (name === "Ones" ? " Every place is the same." : " The same.") : "";
    const mean = !meant && x > y;
    if (mean) meant = true;
    f.push({
      pieces: [...ring(dA, kind), ...ring(dB, kind), la, lb],
      cap: pv(`${lead}${say(x)}. ${say(y)}.${end}${mean ? " Greater means bigger." : ""}`),
      work: placeWork(name, x, y),
      beats: mean ? 2.8 : 2,
    });
    return same;
  };
  // Round 1 (C1-16): same hundreds → the tens decide; same tens too → the ones; every place the same → equal.
  if (place("Hundreds", "flat", A.h, B.h, hundredsW, "") && place("Tens", "stick", A.t, B.t, tensW, "Look at the tens. "))
    place("Ones", "cube", A.o, B.o, onesW, "Look at the ones. ");
  const last = f[f.length - 1].pieces;
  f.push({
    pieces: last,
    cap: endCap ?? `${a} ${SIGN_WORD[sign]} ${b}.${openSide && sign !== "=" ? ` The open side faces ${Math.max(a, b)}.` : ""}`,
    work: (
      <Quiet>
        <Digits n={a} /> <span className="atf-pop" style={{ color: VIOLET, display: "inline-block" }}>{sign}</span> <Digits n={b} />
      </Quiet>
    ),
    beats: openSide ? 3 : 2.4,
  });
  if (trap) f.push({ pieces: last, cap: trap, beats: 2.8 });
  return f;
}

/** Which way the sign points. The "Read from left to right" step adds the sentence it reads (for Check 4's "Read it"). */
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
    {
      pieces: [...two, under("u1", 70, "smaller", false), under("u2", 270, "greater", true)],
      cap: "Read from left to right.",
      work: (
        <>
          347 <Sign s="<" /> 372
        </>
      ),
      beats: 2.6,
    },
  ];
}
