import { useContext, type ReactNode } from "react";
import { useRun, type Run, type ExplorePlay, list } from "./timing";
import { StepSay } from "./voice";
import { FitWidth, ShrinkToFit } from "./FitWidth";
import { Equation, ensureStyle, type EqTerm } from "./Equation";
import { countStepMs } from "./countPace";
import { Toned } from "../components/colorWords";
import { palette, diagramFont } from "../lib/palette";
import { Scene, type SnapOpts } from "./StepFrameKit";
import { GeoPace } from "./GeoNodes";

/*
 * MG5 Even/Odd & Arrays moving pictures (round-0 build, 2026-12-03, from the
 * approved mockup `_planning/reviews/MG5_EvenOddAndArraysLab/mockup/index.html`).
 *
 * One small engine (FramePlayer) plays a list of frames: each frame places
 * every counter or square (by id) and has a caption. Between frames the
 * counters slide (CSS transition), about one step a second, so the picture
 * acts out its caption (before -> action -> after). It works three ways:
 *   - Explore (ExploreCarousel): `playing` / `keepEnd` / `onFinished` / `startAt`.
 *   - Check show-it / Practice Show me: `run="once"` (faster, holds the end).
 *   - A still picture: `run="start"` (first frame) or `run="end"` (last frame).
 * Captions use StepSay (spoken in Explore only; a growing count says only the
 * newest number). Reduced motion: no slides; Play shows the after picture.
 *
 * Colors (lab palette): rows / the first part blue (tone a), columns / the
 * second part orange (tone b), the answer and the left-over counter violet
 * (tone c), counters not sorted yet grey. Groups of 6+ go in rows of 5 (pairs
 * stand in columns with a wider gap after every 5 pairs).
 *
 * Moved to shared 2026-12-06 from MG5/EvenOddAndArraysLab/diagrams/Frames.tsx
 * (unchanged; MG5 Even/Odd imports it from here) for MG7 Multiplication
 * (Mr. Lee 2026-12-06: dots and arrays like Even/Odd, the pairs picture for
 * even/odd) and later MG7 Division. The "eoa-" class names are kept so MG5
 * looks exactly the same. Import it from this file, not shared/anim/index.ts:
 * its Frame / FramePlayer names are the same as BlockFramePlayer.tsx's.
 * New dot pictures (MG7 equal groups in bags, rows of 5) belong in this file
 * too, so Division can import them; never change what an existing builder
 * draws (MG5 must look the same).
 */

export type DotTone = "a" | "b" | "c" | "g";

export interface Dot {
  id: string;
  x: number;
  y: number;
  tone: DotTone;
  /** A violet ring (the counter with no partner). */
  ring?: boolean;
  hide?: boolean;
  /** Draw a square (arrays) instead of a counter. */
  sq?: boolean;
}

export interface Frame {
  dots: Dot[];
  say?: ReactNode;
  /** What the voice says instead of the caption text (e.g. "Skip count by fours. 4."). */
  speak?: string;
  /** The number sentence above the picture. */
  eq?: ReactNode;
  /** How long this step stays, in beats (about 1 s each at normal speed). */
  beats?: number;
  /** SVG drawn under the counters (pair outlines, row bands). */
  under?: ReactNode;
  /** SVG drawn over the counters (labels). */
  over?: ReactNode;
}

const GREY = "#8c9ea8";
const CSS = `.eoa-mv{transition:transform .85s ease, opacity .5s ease}
.eoa-mv circle,.eoa-mv rect{transition:fill .5s ease, stroke .4s ease}
.eoa-fade{transition:opacity .5s ease}
@media (prefers-reduced-motion: reduce){.eoa-mv,.eoa-mv circle,.eoa-mv rect,.eoa-fade{transition:none!important}}`;

export const toneFill = (t: DotTone) => (t === "a" ? palette.a : t === "b" ? palette.b : t === "c" ? palette.c : GREY);
export const toneSoft = (t: DotTone) => (t === "a" ? palette.aSoft : t === "b" ? palette.bSoft : t === "c" ? palette.cSoft : palette.grid);

/** Milliseconds for one step of `beats` at the student's read-aloud speed. */
export const beatMs = (beats = 1.3) => Math.round(countStepMs() * beats);
/** Each frame's wait (ms), for showMeHoldMs (playMs). */
export const frameWaits = (frames: Frame[]) => frames.map((f) => beatMs(f.beats));

export interface FramePlayerProps extends ExplorePlay {
  frames: Frame[];
  width?: number;
  height?: number;
  /** For a CFU / Practice picture: "start", "once", "end" (default "end" when not in Explore). */
  run?: Run;
  /** What a screen reader hears for the picture. */
  label: string;
  /** Leave out the caption line (a still Practice / Test picture). */
  noSay?: boolean;
  /** Leave out the number-sentence line. */
  noEq?: boolean;
}

/** Plays `frames` (see the top of this file). */
export function FramePlayer({ frames, width = 320, height = 170, run = "end", label, noSay, noEq, playing, keepEnd, onFinished, startAt }: FramePlayerProps) {
  const i = useRun({
    count: frames.length,
    waitOf: (k) => beatMs(frames[k]?.beats),
    run,
    playing,
    onFinished,
    keepEnd,
    startAt,
  });
  ensureStyle();
  const f = frames[Math.min(Math.max(0, i), frames.length - 1)];
  const hasEq = !noEq && frames.some((fr) => fr.eq);
  return (
    <div data-tts-skip style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
      <style>{CSS}</style>
      {hasEq && <div style={{ minHeight: 44, display: "flex", alignItems: "center" }}>{f.eq ? <ShrinkToFit>{f.eq}</ShrinkToFit> : null}</div>}
      <FitWidth width={width} height={height}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} style={{ display: "block", fontFamily: diagramFont, overflow: "visible" }}>
          {f.under}
          {f.dots.map((d) => (
            <g key={d.id} className="eoa-mv" style={{ transform: `translate(${d.x}px, ${d.y}px)`, opacity: d.hide ? 0 : 1 }}>
              {d.sq ? (
                <rect x={-12} y={-12} width={24} height={24} rx={5} style={{ fill: toneFill(d.tone), stroke: palette.paper, strokeWidth: 1.5 }} />
              ) : (
                <circle r={11} style={{ fill: toneFill(d.tone), stroke: palette.paper, strokeWidth: 2 }} />
              )}
              {d.ring && <circle r={d.sq ? 19 : 17} style={{ fill: "none", stroke: palette.c, strokeWidth: 3.5 }} />}
            </g>
          ))}
          {f.over}
        </svg>
      </FitWidth>
      {!noSay && <StepSay speak={f.speak}>{f.say}</StepSay>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

const W = 320;
const H = 170;
/** Pairs stand in columns: the top and bottom counter of each pair. */
const TOP = 62;
const BOT = 94;
const MID = (TOP + BOT) / 2;
const PSP = 26;

/** x of pair column k when there are `cols` columns (a wider gap after every 5). */
export function pairX(k: number, cols: number, w = W): number {
  const width = (cols - 1) * PSP + Math.floor(Math.max(0, cols - 1) / 5) * 10;
  return (w - width) / 2 + k * PSP + Math.floor(k / 5) * 10;
}

function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Mixed-up spots for n counters (n ≤ 28), the same every time for a seed. */
export function scatterPos(n: number, seed: number): { x: number; y: number }[] {
  const r = rng(seed * 7919 + n);
  const cells: [number, number][] = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) cells.push([x, y]);
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  return cells.slice(0, n).map(([x, y]) => ({ x: 26 + x * 45 + r() * 10, y: 24 + y * 38 + r() * 10 }));
}

/** Rows of 5 (a group of 6+ in rows of 5), centered. */
export function rowsOf5Pos(n: number): { x: number; y: number }[] {
  const rows = Math.ceil(n / 5);
  const y0 = H / 2 - ((rows - 1) * 32) / 2;
  return Array.from({ length: n }, (_, i) => ({ x: W / 2 - 2 * 32 + (i % 5) * 32, y: y0 + Math.floor(i / 5) * 32 }));
}

/**
 * Two lined-up rows (round 1, C1-01): counter i in column floor(i / 2), top
 * row for even i, bottom row for odd i, so each column is a pair waiting to be
 * outlined. An odd group's last counter sits in the top row with nothing under
 * it (it sticks out). A wider gap after every 5 columns.
 */
export function linesPos(n: number): { x: number; y: number }[] {
  const cols = Math.ceil(n / 2);
  return Array.from({ length: n }, (_, i) => ({ x: pairX(Math.floor(i / 2), cols), y: i % 2 === 0 ? TOP : BOT }));
}

/** Where a group starts: mixed up, rows of 5, or two lined-up rows. */
export type From = "scatter" | "rows" | "lines";
const startPos = (n: number, seed: number, from: From) => (from === "scatter" ? scatterPos(n, seed) : from === "lines" ? linesPos(n) : rowsOf5Pos(n));

/** Where counter i sits once paired (leftover: the next column, between the rows). */
function pairedPos(i: number, n: number): { x: number; y: number } {
  const P = Math.floor(n / 2);
  const cols = Math.ceil(n / 2);
  if (n % 2 === 1 && i === n - 1) return { x: pairX(P, cols), y: MID };
  return { x: pairX(Math.floor(i / 2), cols), y: i % 2 === 0 ? TOP : BOT };
}

/** Soft outlines around the first k pairs (`top` / `bot`: the pair rows' y; Make a pair uses its own strip). */
function pairOutlines(k: number, n: number, tone: DotTone = "a", top = TOP, bot = BOT): ReactNode {
  const cols = Math.ceil(n / 2);
  return (
    <>
      {Array.from({ length: k }, (_, j) => (
        <rect key={`po${j}`} x={pairX(j, cols) - 14} y={top - 15} width={28} height={bot - top + 30} rx={14} className="eoa-fade" style={{ fill: toneSoft(tone), stroke: toneFill(tone), strokeOpacity: 0.35, strokeWidth: 1.5 }} />
      ))}
    </>
  );
}

const counter = (i: number, p: { x: number; y: number }, tone: DotTone, extra?: Partial<Dot>): Dot => ({ id: `c${i}`, x: p.x, y: p.y, tone, ...extra });

const evenWord = (n: number) => (n % 2 === 0 ? "even" : "odd");
/** "1 pair" / "3 pairs" (round 1, C1-13: never "1 pairs"). */
export const nWord = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const big = (children: ReactNode) => <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.1 }}>{children}</div>;

// ---------------------------------------------------------------------------
// Unit 1: pair them up
// ---------------------------------------------------------------------------

/**
 * n counters (mixed up, or in rows of 5) pair up one pair a step
 * ("Pairs: 1, 2, 3" — only the new number is spoken); a counter with no
 * partner is ringed violet. Ends "n is even." / "n is odd."
 */
/** The counters with the first k pairs made (`leftMoved`: an odd group's last counter has moved beside them, ringed). */
function pairDots(n: number, start: { x: number; y: number }[], k: number, leftMoved: boolean, tone: DotTone): Dot[] {
  const P = Math.floor(n / 2);
  const odd = n % 2 === 1;
  return Array.from({ length: n }, (_, i) => {
    if (Math.floor(i / 2) < Math.min(k, P) && !(odd && i === n - 1)) return counter(i, pairedPos(i, n), tone);
    if (odd && i === n - 1 && leftMoved) return counter(i, pairedPos(i, n), tone, { ring: true });
    return counter(i, start[i], tone);
  });
}

/** Make a pair picture height (round 2, C2-01): a pairs strip on top, the loose counters below. */
export const MADE_H = 220;
const MP_TOP = 30;
const MP_BOT = 62;
const MP_MID = (MP_TOP + MP_BOT) / 2;

/**
 * Mixed-up spots in the lower area only (y 108-200, a 7 x 3 grid with a
 * little jitter): never closer than 26 px to each other, never near the pairs
 * strip (round 2, C2-01). n <= 21.
 */
export function looseScatterPos(n: number, seed: number): { x: number; y: number }[] {
  const r = rng(seed * 7919 + n);
  const cells: [number, number][] = [];
  for (let y = 0; y < 3; y++) for (let x = 0; x < 7; x++) cells.push([x, y]);
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  return cells.slice(0, n).map(([x, y]) => ({ x: 26 + x * 45 + r() * 10, y: 108 + y * 36 + r() * 10 }));
}

/**
 * Explore "Make a pair" (round 1, C1-01; round 2, C2-01): n mixed-up counters
 * with k pairs made by the student. Made pairs stand in their own strip at the
 * top (outlined); the loose counters stay mixed up in the lower area, so no
 * loose counter ever sits on or inside a pair. Once every pair is made, an odd
 * group's last counter slides up beside the pairs with the violet ring.
 */
export function madePairsFrame(n: number, seed: number, k: number, tone: DotTone = "a"): Frame {
  const P = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const cols = Math.ceil(n / 2);
  const made = Math.min(k, P);
  const loose = looseScatterPos(n, seed);
  const dots = Array.from({ length: n }, (_, i) => {
    if (odd && i === n - 1) return k >= P ? counter(i, { x: pairX(P, cols), y: MP_MID }, tone, { ring: true }) : counter(i, loose[i], tone);
    if (Math.floor(i / 2) < made) return counter(i, { x: pairX(Math.floor(i / 2), cols), y: i % 2 === 0 ? MP_TOP : MP_BOT }, tone);
    return counter(i, loose[i], tone);
  });
  return { dots, under: pairOutlines(made, n, tone, MP_TOP, MP_BOT) };
}

export function pairUpFrames(n: number, seed: number, from: From = "scatter", tone: DotTone = "a"): Frame[] {
  const start = startPos(n, seed, from);
  const P = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const dots = (k: number, leftMoved = false): Dot[] => pairDots(n, start, k, leftMoved, tone);
  // E1-16: say what a pair is.
  const frames: Frame[] = [{ dots: dots(0), say: `${nWord(n, "counter")}. A pair is 2. Pair them up.`, beats: 2 }];
  for (let k = 1; k <= P; k++) frames.push({ dots: dots(k), under: pairOutlines(k, n, tone), say: `Pairs: ${list(Array.from({ length: k }, (_, j) => j + 1))}`, beats: 1 });
  const end = dots(P, true);
  const pairsWord = nWord(P, "pair");
  if (odd) frames.push({ dots: end, under: pairOutlines(P, n, tone), say: <>{pairsWord}. <Toned tone="c">1 is left over.</Toned></>, beats: 1.8 });
  else frames.push({ dots: end, under: pairOutlines(P, n, tone), say: `${pairsWord}. None left over.`, beats: 1.8 });
  frames.push({
    dots: end,
    under: pairOutlines(P, n, tone),
    say: (
      <>
        {n} is <Toned tone="c">{evenWord(n)}</Toned>.
      </>
    ),
    eq: big(
      <>
        {n} is <Toned tone="c">{evenWord(n)}</Toned>
      </>
    ),
    beats: 2,
  });
  return frames;
}

/** The same counters, still (rows of 5 or mixed up), for Practice and Test. */
export function countersFrame(n: number, seed: number, from: From, tone: DotTone = "a"): Frame[] {
  const start = startPos(n, seed, from);
  return [{ dots: start.map((p, i) => counter(i, p, tone)) }];
}

/** The counters paired (no ring unless `ring`), for Practice help. */
export function pairedFrame(n: number, ring: boolean, tone: DotTone = "a"): Frame[] {
  const P = Math.floor(n / 2);
  return [{ dots: Array.from({ length: n }, (_, i) => counter(i, pairedPos(i, n), tone, { ring: ring && n % 2 === 1 && i === n - 1 })), under: pairOutlines(P, n, tone) }];
}

/**
 * The counters still in rows of 5, with each pair (2k, 2k+1) outlined in
 * place (round 3, C3-03, for the rows-of-5 Practice hint "The last one in a
 * row can pair with the next row."). A pair inside a row gets one soft
 * outline; a pair across a row break gets a soft circle on each counter and a
 * line from the end of the row, between the rows, to the start of the next
 * row. A counter with no partner gets nothing (no ring).
 */
export function rowsPairedFrame(n: number, tone: DotTone = "a"): Frame[] {
  const pos = rowsOf5Pos(n);
  const P = Math.floor(n / 2);
  const soft = { fill: toneSoft(tone), stroke: toneFill(tone), strokeOpacity: 0.35, strokeWidth: 1.5 };
  const shapes: ReactNode[] = [];
  const links: ReactNode[] = [];
  for (let k = 0; k < P; k++) {
    const a = pos[2 * k];
    const b = pos[2 * k + 1];
    if (a.y === b.y) {
      shapes.push(<rect key={`rp${k}`} x={a.x - 15} y={a.y - 15} width={b.x - a.x + 30} height={30} rx={15} style={soft} />);
    } else {
      const midY = (a.y + b.y) / 2;
      shapes.push(<circle key={`rpa${k}`} cx={a.x} cy={a.y} r={15} style={soft} />, <circle key={`rpb${k}`} cx={b.x} cy={b.y} r={15} style={soft} />);
      links.push(
        <path key={`rpl${k}`} d={`M ${a.x + 15} ${a.y} C ${a.x + 26} ${a.y} ${a.x + 26} ${midY} ${a.x + 13} ${midY} L ${b.x - 13} ${midY} C ${b.x - 26} ${midY} ${b.x - 26} ${b.y} ${b.x - 15} ${b.y}`} style={{ fill: "none", stroke: toneFill(tone), strokeOpacity: 0.6, strokeWidth: 3, strokeLinecap: "round" }} />
      );
    }
  }
  return [
    {
      dots: pos.map((p, i) => counter(i, p, tone)),
      under: (
        <>
          {shapes}
          {links}
        </>
      ),
    },
  ];
}

/**
 * n in pairs, mixed up, paired again (in a new order): still n, still even (or
 * odd). `ringStart` false: the first picture has no ring on the counter with
 * no partner (round 1: the U1 Check 3 twin asks "odd or even now?" next).
 */
export function mixUpFrames(n = 12, seed = 77, ringStart = true): Frame[] {
  const P = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const paired = Array.from({ length: n }, (_, i) => counter(i, pairedPos(i, n), "a", { ring: ringStart && odd && i === n - 1 }));
  const sc = scatterPos(n, seed);
  const mixed = Array.from({ length: n }, (_, i) => counter(i, sc[i], "a"));
  // Paired again, but counters find new partners: a shuffled order.
  const order = [5, 0, 9, 3, 11, 7, 1, 10, 2, 8, 4, 6, 13, 12, 15, 14, 17, 16, 19, 18].filter((k) => k < n);
  const again = Array.from({ length: n }, (_, i) => {
    const slot = order.indexOf(i);
    return counter(i, pairedPos(slot, n), "a", { ring: odd && slot === n - 1 });
  });
  const word = evenWord(n);
  return [
    { dots: paired, under: pairOutlines(P, n), say: `${n} in pairs. ${n} is ${word}.`, beats: 2 },
    { dots: mixed, say: "Mix them up.", beats: 1.8 },
    { dots: mixed, say: "Pair them again.", beats: 1.4 },
    { dots: again, under: pairOutlines(P, n), say: odd ? `${nWord(P, "pair")}. 1 is left over.` : `${nWord(P, "pair")}. None left over.`, beats: 1.8 },
    {
      dots: again,
      under: pairOutlines(P, n),
      say: (
        <>
          Still {n}. Still <Toned tone="c">{word}</Toned>.
        </>
      ),
      eq: big(
        <>
          {n} is <Toned tone="c">{word}</Toned>
        </>
      ),
      beats: 2.2,
    },
  ];
}

const COUNT_WORDS: Record<number, string> = { 1: "ones", 2: "twos", 3: "threes", 4: "fours", 5: "fives", 6: "sixes", 7: "sevens", 8: "eights", 9: "nines" };

/**
 * "4s" on screen, "fours" to the voice (round 1, E1-01: the shared voice reads
 * "4s" as "four s"; until mathSpeech.ts maps 1s-9s, every lab line that shows
 * "2s" … "5s" uses this span, read through data-tts-say).
 */
/** "fours" for 4: the word, for plain-text lines (a diagnose string) where no span can go. */
export const countWord = (n: number) => COUNT_WORDS[n] ?? `${n}s`;

export function Ns({ n }: { n: number }) {
  return <span data-tts-say={COUNT_WORDS[n] ?? `${n}s`}>{n}s</span>;
}

/**
 * Count by 2s (Mr. Lee 2026-12-03, decision 2): pairs come in one at a time,
 * the count under each pair (2, 4, 6 … 20), then the ones digits light up:
 * "Even numbers end in 0, 2, 4, 6 or 8." The pattern is something we NOTICE
 * from the pairs; the last line sends the student back to pairing.
 */
export function countBy2Frames(): Frame[] {
  const n = 20;
  const cols = 10;
  const LBL = 136;
  const dots = (k: number): Dot[] => Array.from({ length: n }, (_, i) => counter(i, { x: pairX(Math.floor(i / 2), cols), y: i % 2 === 0 ? TOP : BOT }, "a", { hide: Math.floor(i / 2) >= k }));
  const labels = (k: number, lit: boolean): ReactNode => (
    <>
      {Array.from({ length: k }, (_, j) => {
        const v = 2 * (j + 1);
        const tens = v >= 10 ? String(Math.floor(v / 10)) : "";
        return (
          <text key={`l${j}`} x={pairX(j, cols)} y={LBL} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: palette.ink }}>
            {tens}
            <tspan style={{ fill: lit ? palette.c : palette.ink }}>{v % 10}</tspan>
          </text>
        );
      })}
      {lit && <rect x={pairX(0, cols) - 14} y={LBL - 18} width={pairX(9, cols) - pairX(0, cols) + 28} height={26} rx={8} style={{ fill: "none", stroke: palette.c, strokeWidth: 2.5 }} />}
    </>
  );
  // E1-04: one name for the idea, "Skip count" (as in Units 3-4); E1-01: spoken "twos".
  const frames: Frame[] = [{ dots: dots(0), say: "Skip count by 2s. Add a pair each time.", speak: "Skip count by twos. Add a pair each time.", beats: 1.6 }];
  for (let k = 1; k <= 10; k++) {
    const seq = Array.from({ length: k }, (_, j) => 2 * (j + 1));
    frames.push({ dots: dots(k), under: pairOutlines(k, n), over: labels(k, false), say: `Skip count by 2s: ${list(seq)}`, speak: k === 1 ? "Skip count by twos. 2." : undefined, beats: 1 });
  }
  frames.push({ dots: dots(10), under: pairOutlines(10, n), over: labels(10, false), say: "All in pairs. Every number here is even.", beats: 2 });
  frames.push({ dots: dots(10), under: pairOutlines(10, n), over: labels(10, true), say: "Look at the last digits: 2, 4, 6, 8, 0.", speak: "Look at the last digits. 2, 4, 6, 8, 0.", beats: 2.4 });
  frames.push({
    dots: dots(10),
    under: pairOutlines(10, n),
    over: labels(10, true),
    say: (
      <>
        <Toned tone="c">Even</Toned> numbers end in 0, 2, 4, 6 or 8.
      </>
    ),
    beats: 2.2,
  });
  frames.push({ dots: dots(10), under: pairOutlines(10, n), over: labels(10, true), say: "Not sure? Pair them up.", beats: 2.2 });
  return frames;
}

// ---------------------------------------------------------------------------
// Unit 2: split the pairs (equal addends)
// ---------------------------------------------------------------------------

const UP = 40;
const DOWN = 122;

/** Where counter i sits once the pairs are split: top (blue) row up, bottom (orange) row down; a leftover joins the top. */
function splitPos(i: number, n: number): { x: number; y: number; tone: DotTone } {
  const P = Math.floor(n / 2);
  const cols = Math.ceil(n / 2);
  if (n % 2 === 1 && i === n - 1) return { x: pairX(P, cols), y: UP, tone: "a" };
  return { x: pairX(Math.floor(i / 2), cols), y: i % 2 === 0 ? UP : DOWN, tone: i % 2 === 0 ? "a" : "b" };
}

/**
 * n counters, paired, then each pair split: n = top + bottom. Equal addends
 * only when nobody is left over. `teach` (Explore; round 1 E1-21, C1-15): an
 * even group also says what an addend is and that h + h is a double.
 */
export function splitFrames(n: number, seed: number, teach = false): Frame[] {
  const P = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const top = Math.ceil(n / 2);
  const bot = P;
  const sc = scatterPos(n, seed);
  const mixed = Array.from({ length: n }, (_, i) => counter(i, sc[i], "g"));
  const paired = Array.from({ length: n }, (_, i) => counter(i, pairedPos(i, n), "g", { ring: odd && i === n - 1 }));
  const split = Array.from({ length: n }, (_, i) => {
    const p = splitPos(i, n);
    return counter(i, p, p.tone, { ring: odd && i === n - 1 });
  });
  const eq = (found: boolean): ReactNode => {
    const terms: EqTerm[] = [{ n, tone: "c" }, "=", { n: top, tone: "a", unknown: !found, found }, "+", { n: bot, tone: "b", unknown: !found, found }];
    return <Equation terms={terms} size={26} />;
  };
  const frames: Frame[] = [
    { dots: mixed, say: `${n} counters.`, beats: 1.4 },
    { dots: paired, under: pairOutlines(P, n, "g"), say: odd ? "Pair them up. 1 is left over." : `Pair them up. ${nWord(P, "pair")}.`, beats: 1.8 },
    { dots: split, say: "Split each pair.", eq: eq(false), beats: 1.8 },
  ];
  if (odd) {
    frames.push({
      dots: split,
      say: (
        <>
          <Toned tone="a">{top}</Toned> and <Toned tone="b">{bot}</Toned>. Not the same.
        </>
      ),
      eq: eq(true),
      beats: 2,
    });
    frames.push({
      dots: split,
      say: (
        <>
          {n} is <Toned tone="c">odd</Toned>. No equal addends.
        </>
      ),
      eq: eq(true),
      beats: 2.4,
    });
  } else {
    frames.push({
      dots: split,
      say: (
        <>
          <Toned tone="a">{top}</Toned> and <Toned tone="b">{bot}</Toned>. The same!
        </>
      ),
      eq: eq(true),
      beats: 2,
    });
    if (teach) frames.push({ dots: split, say: `${top} and ${bot} are the numbers we add. They are addends.`, eq: eq(true), beats: 2.6 });
    frames.push({ dots: split, say: "They are equal addends.", eq: eq(true), beats: 2.4 });
    if (teach) frames.push({ dots: split, say: `${top} + ${bot} is a double.`, eq: eq(true), beats: 2.2 });
  }
  return frames;
}

/** Counters already split into a top row (blue) and a bottom row (orange), still: `a` on top, `b` below, lined up. */
export function twoRowsFrame(a: number, b: number, opts: { ringExtra?: boolean; grey?: boolean } = {}): Frame[] {
  const cols = Math.max(a, b);
  const dots: Dot[] = [];
  for (let k = 0; k < a; k++) dots.push(counter(k, { x: pairX(k, cols), y: 55 }, opts.grey ? "g" : "a"));
  for (let k = 0; k < b; k++) dots.push(counter(100 + k, { x: pairX(k, cols), y: 105 }, opts.grey ? "g" : "b", { ring: !!opts.ringExtra && k >= a }));
  // Extra top counters past b get the ring too (a > b).
  if (opts.ringExtra) for (const d of dots) if (d.id.startsWith("c") && Number(d.id.slice(1)) < 100 && Number(d.id.slice(1)) >= b) d.ring = true;
  return [{ dots }];
}

/**
 * a + b (a < b, both the same kind: the sum is even): line them up, the extra
 * ones ringed, move half the extra up: (a + m) + (b - m), the same! (Unit 2's
 * third tab is 6 + 8 -> 7 + 7; Practice "fix it" uses other numbers.)
 */
export function fixFrames(a = 6, b = 8): Frame[] {
  const n = a + b;
  const h = n / 2;
  const m = (b - a) / 2;
  const cols = b;
  const row = (moved: boolean, ring: boolean): Dot[] => {
    const d: Dot[] = [];
    for (let k = 0; k < a; k++) d.push(counter(k, { x: pairX(k, cols), y: 55 }, "a"));
    for (let k = 0; k < b; k++) {
      const j = k - (b - m); // 0.. m-1 for the counters that move
      const isMoved = moved && j >= 0;
      d.push(counter(100 + k, isMoved ? { x: pairX(a + j, cols), y: 55 } : { x: pairX(k, cols), y: 105 }, isMoved ? "a" : "b", { ring: ring && k >= a && !moved }));
    }
    return d;
  };
  const e = (x: number, y: number, total: boolean): ReactNode => (
    <Equation size={26} terms={total ? [{ n, tone: "c" }, "=", { n: x, tone: "a", found: true }, "+", { n: y, tone: "b", found: true }] : [{ n: x, tone: "a" }, "+", { n: y, tone: "b" }, "=", { n, tone: "c" }]} />
  );
  return [
    { dots: row(false, false), say: `${a} + ${b} = ${n}.`, eq: e(a, b, false), beats: 1.8 },
    {
      dots: row(false, true),
      say: (
        <>
          Not the same. The <Toned tone="b">bottom row</Toned> has {b - a} more.
        </>
      ),
      eq: e(a, b, false),
      beats: 2,
    },
    { dots: row(true, false), say: `Move ${m} up.`, eq: e(a + m, b - m, false), beats: 1.8 },
    {
      dots: row(true, false),
      say: (
        <>
          <Toned tone="a">{h}</Toned> and <Toned tone="b">{h}</Toned>. The same!
        </>
      ),
      eq: e(h, h, true),
      beats: 2,
    },
    { dots: row(true, false), say: "They are equal addends.", eq: e(h, h, true), beats: 2.4 },
  ];
}

// ---------------------------------------------------------------------------
// Units 3 and 4: arrays
// ---------------------------------------------------------------------------

const ASP = 30;
export const ARRAY_W = 320;
export const ARRAY_H = 190;
export const TWO_W = 340;

/** Center of square (r, c) in a rows × cols array centered at (cx, cy). */
function cellAt(r: number, c: number, rows: number, cols: number, cx: number, cy: number) {
  return { x: cx - ((cols - 1) * ASP) / 2 + c * ASP, y: cy - ((rows - 1) * ASP) / 2 + r * ASP };
}

const sq = (id: string, p: { x: number; y: number }, tone: DotTone, extra?: Partial<Dot>): Dot => ({ id, x: p.x, y: p.y, tone, sq: true, ...extra });

export type ArrayBy = "row" | "col";

/** A still array, optionally with some rows (or columns) lit and labels beside them. */
export function arrayFrame(rows: number, cols: number, opts: { lit?: { by: ArrayBy; upTo: number }; labels?: { by: ArrayBy; values: number[] }; tone?: DotTone; band?: ArrayBy } = {}): Frame[] {
  const shiftX = opts.labels?.by === "row" ? -16 : 0;
  const cx = ARRAY_W / 2 + shiftX;
  const cy = ARRAY_H / 2 - (opts.labels?.by === "col" ? 12 : 0);
  const dots: Dot[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const lit = opts.lit && (opts.lit.by === "row" ? r : c) < opts.lit.upTo;
      dots.push(sq(`s${r}-${c}`, cellAt(r, c, rows, cols, cx, cy), lit ? (opts.lit!.by === "row" ? "a" : "b") : (opts.tone ?? "g")));
    }
  return [{ dots, over: arrayLabels(rows, cols, cx, cy, opts.labels), under: opts.band ? bands(rows, cols, cx, cy, opts.band) : undefined }];
}

function bands(rows: number, cols: number, cx: number, cy: number, by: ArrayBy): ReactNode {
  const n = by === "row" ? rows : cols;
  return (
    <>
      {Array.from({ length: n }, (_, k) => {
        const a = by === "row" ? cellAt(k, 0, rows, cols, cx, cy) : cellAt(0, k, rows, cols, cx, cy);
        const w = by === "row" ? (cols - 1) * ASP + 30 : 30;
        const h = by === "row" ? 30 : (rows - 1) * ASP + 30;
        return <rect key={`b${k}`} x={a.x - 15} y={a.y - 15} width={w} height={h} rx={9} className="eoa-fade" style={{ fill: "none", stroke: by === "row" ? palette.a : palette.b, strokeWidth: 2, strokeOpacity: 0.55 }} />;
      })}
    </>
  );
}

function arrayLabels(rows: number, cols: number, cx: number, cy: number, labels?: { by: ArrayBy; values: number[] }): ReactNode {
  if (!labels) return null;
  return (
    <>
      {labels.values.map((v, k) => {
        if (labels.by === "row") {
          const p = cellAt(k, cols - 1, rows, cols, cx, cy);
          return (
            <text key={`rl${k}`} x={p.x + 32} y={p.y + 6} textAnchor="middle" className="atf-pop" style={{ fontSize: 18, fontWeight: 800, fill: palette.a }}>
              {v}
            </text>
          );
        }
        const p = cellAt(rows - 1, k, rows, cols, cx, cy);
        return (
          <text key={`cl${k}`} x={p.x} y={p.y + 36} textAnchor="middle" className="atf-pop" style={{ fontSize: 18, fontWeight: 800, fill: palette.b }}>
            {v}
          </text>
        );
      })}
    </>
  );
}

/** "5 + 5 + 5" as colored terms; with `total`, " = total" in violet. `lit` = how many addends are colored. */
export function addendsEq(each: number, n: number, tone: "a" | "b", lit = n, total?: number, unknownTotal = false): ReactNode {
  const terms: EqTerm[] = [];
  for (let k = 0; k < n; k++) {
    if (k > 0) terms.push("+");
    terms.push(k < lit ? { n: each, tone } : String(each));
  }
  if (total !== undefined || unknownTotal) {
    terms.push("=");
    terms.push({ n: total ?? 0, tone: "c", unknown: unknownTotal, found: !unknownTotal });
  }
  return <Equation terms={terms} size={26} />;
}

/**
 * Add an array row by row (blue) or column by column (orange).
 * mode "total" (Unit 3): a running total beside each group, captions "Skip
 * count by 4s: 4, 8, 12"; mode "eq" (Unit 4): the number sentence grows one
 * addend a step ("Row 2: 3 more."), then "= 12".
 */
export function arrayAddFrames(rows: number, cols: number, by: ArrayBy, mode: "total" | "eq", opts: { intro?: boolean; eqWord?: boolean } = {}): Frame[] {
  const n = by === "row" ? rows : cols;
  const each = by === "row" ? cols : rows;
  const tone = by === "row" ? "a" : "b";
  const word = by === "row" ? "row" : "column";
  const Word = by === "row" ? "Row" : "Column";
  const total = rows * cols;
  const lbl = (k: number) => ({ by, values: Array.from({ length: k }, (_, j) => (mode === "total" ? (j + 1) * each : each)) });
  const tw = (t: ReactNode) => <Toned tone={tone}>{t}</Toned>;
  const frames: Frame[] = [
    {
      ...arrayFrame(rows, cols)[0],
      say: (
        <>
          {opts.intro ? "This is an array. " : ""}
          {n} {tw(n === 1 ? word : `${word}s`)}. {each} in each {tw(word)}.
        </>
      ),
      eq: mode === "eq" ? addendsEq(each, n, tone, 0) : undefined,
      beats: 2,
    },
  ];
  for (let k = 1; k <= n; k++) {
    const base = arrayFrame(rows, cols, { lit: { by, upTo: k }, labels: lbl(k) })[0];
    if (mode === "total") {
      const seq = Array.from({ length: k }, (_, j) => (j + 1) * each);
      frames.push({
        ...base,
        say: `Skip count by ${each}s: ${list(seq)}`,
        speak: k === 1 ? `Skip count by ${COUNT_WORDS[each] ?? each}. ${each}.` : undefined,
        eq: k === 1 ? addendsEq(each, 1, tone) : addendsEq(each, k, tone, k, k * each),
        beats: 1.3,
      });
    } else {
      frames.push({ ...base, say: k === 1 ? `${Word} 1: ${each}.` : `${Word} ${k}: ${each} more.`, eq: addendsEq(each, n, tone, k), beats: 1.3 });
    }
  }
  const last = arrayFrame(rows, cols, { lit: { by, upTo: n }, labels: lbl(n) })[0];
  frames.push({
    ...last,
    say: (
      <>
        {n} {tw(n === 1 ? word : `${word}s`)} of {each}. <Toned tone="c">{total}</Toned> in all.
      </>
    ),
    eq: addendsEq(each, n, tone, n, total),
    beats: 2.6,
  });
  // E1-33: name the word "equation" on the sentence the student just watched grow.
  if (opts.eqWord)
    frames.push({
      ...last,
      // Round 2 (E2-43): the equation in its own sentence, so the voice does not run "= 12" into "is".
      say: `This is an equation. ${Array(n).fill(each).join(" + ")} = ${total}. It is a number sentence.`,
      eq: addendsEq(each, n, tone, n, total),
      beats: 3,
    });
  return frames;
}

/**
 * Turn it (Mr. Lee 2026-12-03, decision 4): 3 rows of 4 turns into 4 rows of
 * 3, then the two stand side by side as pictures A and B. Round 1 (C1-07):
 * the adding is shown, not told: 4 + 4 + 4 = 12 under A, then
 * 3 + 3 + 3 + 3 = 12 under B; "Picture A has 3 rows. Picture B has 4 rows."
 * names what is different; "Same total. Different picture."
 */
export function turnFrames(rows = 3, cols = 4): Frame[] {
  const total = rows * cols;
  const cx = ARRAY_W / 2;
  const cy = ARRAY_H / 2 - 12;
  // Side by side: A (rows × cols) on the left, the turned one (cols × rows) on the right.
  const LX = 84;
  const RX = 240;
  const ids: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) ids.push([r, c]);
  // Turning 90° to the right: square (r, c) goes to row c, column rows-1-r.
  const startDots = ids.map(([r, c]) => sq(`s${r}-${c}`, cellAt(r, c, rows, cols, cx, cy), "a"));
  const turned = (x: number) => ids.map(([r, c]) => sq(`s${r}-${c}`, cellAt(c, rows - 1 - r, cols, rows, x, cy), "a"));
  const copy = (show: boolean) => ids.map(([r, c]) => sq(`a${r}-${c}`, cellAt(r, c, rows, cols, LX, cy), "a", { hide: !show }));
  const text = (x: number, y: number, size: number, body: ReactNode, key: string): ReactNode => (
    <text key={key} x={x} y={y} textAnchor="middle" className="eoa-fade" style={{ fontSize: size, fontWeight: 800, fill: palette.ink }}>
      {body}
    </text>
  );
  // "4 + 4 + 4 = 12": addends blue (the rows), total violet.
  const sumText = (x: number, each: number, k: number, key: string) =>
    text(
      x,
      ARRAY_H - 26,
      15,
      <>
        {Array.from({ length: k }, (_, j) => (
          <tspan key={j}>
            {j > 0 ? " + " : ""}
            <tspan style={{ fill: palette.a }}>{each}</tspan>
          </tspan>
        ))}
        {" = "}
        <tspan style={{ fill: palette.c }}>{total}</tspan>
      </>,
      key
    );
  const rowsA = (x: number) => bands(rows, cols, x, cy, "row");
  const rowsB = (x: number) => bands(cols, rows, x, cy, "row");
  const side = (sumA: boolean, sumB: boolean): ReactNode => (
    <>
      {text(LX, 14, 18, "A", "la")}
      {text(RX, 14, 18, "B", "lb")}
      {text(LX, ARRAY_H - 4, 15, `${rows} rows of ${cols}`, "ta")}
      {text(RX, ARRAY_H - 4, 15, `${cols} rows of ${rows}`, "tb")}
      {sumA && sumText(LX, cols, rows, "sa")}
      {sumB && sumText(RX, rows, cols, "sb")}
    </>
  );
  const both = { dots: [...copy(true), ...turned(RX)], under: <>{rowsA(LX)}{rowsB(RX)}</> };
  const plus = (each: number, k: number) => Array(k).fill(each).join(" + ");
  return [
    { dots: [...copy(false), ...startDots], under: rowsA(cx), say: `${rows} rows of ${cols}.`, beats: 2 },
    { dots: [...copy(false), ...turned(cx)], say: "Turn it.", beats: 1.8 },
    { dots: [...copy(false), ...turned(cx)], under: rowsB(cx), say: `${cols} rows of ${rows}.`, beats: 2 },
    { ...both, over: side(false, false), say: "Put them side by side. Picture A and picture B.", beats: 2.2 },
    { ...both, over: side(true, false), say: `Add the rows of picture A. ${plus(cols, rows)} = ${total}.`, beats: 2.6 },
    { ...both, over: side(true, true), say: `Add the rows of picture B. ${plus(rows, cols)} = ${total}.`, beats: 2.8 },
    { ...both, over: side(true, true), say: `Picture A has ${rows} rows. Picture B has ${cols} rows.`, beats: 2.6 },
    {
      ...both,
      over: side(true, true),
      say: (
        <>
          Same total: <Toned tone="c">{total}</Toned>. Different picture.
        </>
      ),
      beats: 2.6,
    },
  ];
}

/** Build it: an equal-addend sentence builds its array one row at a time. */
export function buildFrames(each = 4, n = 5): Frame[] {
  const total = each * n;
  const cx = ARRAY_W / 2;
  const cy = ARRAY_H / 2;
  const dots = (k: number) => {
    const d: Dot[] = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < each; c++) d.push(sq(`s${r}-${c}`, r < k ? cellAt(r, c, n, each, cx, cy) : { x: cellAt(r, c, n, each, cx, cy).x, y: -30 }, "a", { hide: r >= k }));
    return d;
  };
  const frames: Frame[] = [{ dots: dots(0), say: `Build it. Each ${each} is a row.`, eq: addendsEq(each, n, "a", 0), beats: 2 }];
  for (let k = 1; k <= n; k++) frames.push({ dots: dots(k), say: k === 1 ? `Row 1: ${each}.` : `Row ${k}: ${each} more.`, eq: addendsEq(each, n, "a", k), beats: 1.3 });
  frames.push({
    dots: dots(n),
    say: (
      <>
        {n} <Toned tone="a">rows</Toned> of {each}. <Toned tone="c">{total}</Toned> in all.
      </>
    ),
    eq: addendsEq(each, n, "a", n, total),
    beats: 2.6,
  });
  return frames;
}

/**
 * Picture B for "same total? / look the same?" (round 2, C2-03), given picture
 * A = r rows of c (r and c different, 2-5). About half the time B is A turned
 * (c rows of r: same total, looks different); a quarter of the time a
 * different array (different total, looks different); a quarter of the time
 * the same array again (same total, looks the same). So "Yes" and "No" are
 * each right in some draws. `cuts`: where turned ends and different ends
 * (round 3, C3-02: the Test passes [1/3, 2/3], about a third each; Practice
 * keeps the default, since the turn is the idea being taught).
 * Round 3 (C3-04): half of the "different" pictures keep A's number of rows
 * (r rows of x, x not c; `sameRows`), so "look the same?" is not always
 * decided by counting rows.
 */
export function pictureB(r: number, c: number, cuts: [number, number] = [0.5, 0.75]): { kind: "turned" | "different" | "same"; rows: number; cols: number; sameRows: boolean } {
  const roll = Math.random();
  if (roll < cuts[0]) return { kind: "turned", rows: c, cols: r, sameRows: false };
  if (roll < cuts[1]) {
    if (Math.random() < 0.5) {
      const others = [2, 3, 4, 5].filter((x) => x !== c);
      return { kind: "different", rows: r, cols: others[Math.floor(Math.random() * others.length)], sameRows: true };
    }
    const others = [2, 3, 4, 5].filter((x) => x !== r);
    return { kind: "different", rows: c, cols: others[Math.floor(Math.random() * others.length)], sameRows: false };
  }
  return { kind: "same", rows: r, cols: c, sameRows: true };
}

/** Two arrays side by side, A and B (Unit 3's "same total, different picture"). Rows can be banded (help). */
export function twoArraysFrame(r1: number, c1: number, r2: number, c2: number, opts: { bands?: boolean; tone?: DotTone } = {}): Frame[] {
  const w = TWO_W;
  const cy = ARRAY_H / 2 + 8;
  const LX = w / 4 + 4;
  const RX = (3 * w) / 4 - 4;
  const t = opts.tone ?? "g";
  const dots: Dot[] = [];
  for (let r = 0; r < r1; r++) for (let c = 0; c < c1; c++) dots.push(sq(`a${r}-${c}`, cellAt(r, c, r1, c1, LX, cy), t));
  for (let r = 0; r < r2; r++) for (let c = 0; c < c2; c++) dots.push(sq(`b${r}-${c}`, cellAt(r, c, r2, c2, RX, cy), t));
  const letter = (x: number, s: string) => (
    <text x={x} y={16} textAnchor="middle" style={{ fontSize: 18, fontWeight: 900, fill: palette.ink }}>
      {s}
    </text>
  );
  return [
    {
      dots,
      under: opts.bands ? (
        <>
          {bands(r1, c1, LX, cy, "row")}
          {bands(r2, c2, RX, cy, "row")}
        </>
      ) : undefined,
      over: (
        <>
          {letter(LX, "A")}
          {letter(RX, "B")}
        </>
      ),
    },
  ];
}

/** A small array for a picture button: plain squares, one row or column optionally lit. */
export function MiniArray({ rows, cols, lit, label, color }: { rows: number; cols: number; lit?: { by: ArrayBy; index: number } | { cell: [number, number] }; label: string; color?: DotTone }) {
  const s = 18;
  const g = 4;
  const w = cols * (s + g) + 8;
  const h = rows * (s + g) + 8;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ display: "block" }}>
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const on = !!lit && ("cell" in lit ? lit.cell[0] === r && lit.cell[1] === c : (lit.by === "row" ? r : c) === lit.index);
        const litTone: DotTone = color ?? (lit && "by" in lit && lit.by === "col" ? "b" : "a");
        return <rect key={i} x={4 + c * (s + g)} y={4 + r * (s + g)} width={s} height={s} rx={4} style={{ fill: on ? toneFill(litTone) : GREY }} />;
      })}
    </svg>
  );
}

// ===========================================================================
// Step-player dot scenes (MG7 Multiplication Foundations, 2026-12-06; additive).
// Mr. Lee 2026-12-06 (MG7 mockup decisions 2A + 6A): equal groups are bags of
// dots (rows of 5 inside a bag), then rows of dots (an array, "each row is a
// group"); pairs for even / odd. These pictures are frame lists for the shared
// step player (StepFramePlayer / StepCheck), not the FramePlayer above, so the
// Watch, the Check show-its and Practice Show me all play the same steps.
// Division (MG7) can import them from here. Nothing above this line changed.
// ===========================================================================

/** One drawn mark in a DotScene layer. Positions are in stage units. */
export type DotMark =
  | { t: "c"; x: number; y: number; r?: number; fill: string; stroke?: string; sw?: number; op?: number; delay?: number }
  | { t: "r"; x: number; y: number; w: number; h: number; rx?: number; fill?: string; stroke?: string; sw?: number; op?: number; dash?: string; delay?: number }
  | { t: "l"; x1: number; y1: number; x2: number; y2: number; stroke: string; sw?: number; drawn?: boolean; op?: number; delay?: number }
  | { t: "t"; x: number; y: number; text: string; fill: string; size?: number; op?: number; anchor?: "start" | "middle" | "end"; delay?: number; weight?: number; say?: string };

type MarkPatch = { [K in keyof DotMark]?: unknown } & Record<string, unknown>;

interface DotLayerSpec {
  marks: Map<string, DotMark>;
  tf?: string;
  origin?: [number, number];
}

const LAYER_CSS = (ms = 800) => (reducedMotionNow() ? "none" : `transform ${ms}ms ease, opacity .5s ease, fill .5s ease, stroke .4s ease, stroke-width .3s ease, stroke-dashoffset .7s ease`);
function reducedMotionNow() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** One layer of a DotScene: a stage-sized SVG whose marks slide, fade and recolor between frames. */
export function DotLayer({ w, h, marks, tf, origin }: { w: number; h: number; marks: [string, DotMark][]; tf?: string; origin?: [number, number] }) {
  const pace = useContext(GeoPace);
  const rm = reducedMotionNow();
  const dl = (ms?: number) => (ms && !rm ? `${Math.round(ms * pace)}ms` : undefined);
  const tr = LAYER_CSS();
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible", pointerEvents: "none", fontFamily: diagramFont }} aria-hidden>
      <g style={{ transform: tf ?? "none", transformOrigin: origin ? `${origin[0]}px ${origin[1]}px` : undefined, transformBox: "view-box", transition: LAYER_CSS(1100) }}>
        {marks.map(([key, m]) => {
          const base = { opacity: m.op ?? 1, transition: tr, transitionDelay: dl(m.delay) };
          if (m.t === "c") return <circle key={key} r={m.r ?? 7} style={{ ...base, transform: `translate(${m.x}px, ${m.y}px)`, fill: m.fill, stroke: m.stroke ?? "none", strokeWidth: m.sw ?? 1.5 }} />;
          if (m.t === "r")
            return <rect key={key} width={m.w} height={m.h} rx={m.rx ?? 10} strokeDasharray={m.dash} style={{ ...base, transform: `translate(${m.x}px, ${m.y}px)`, fill: m.fill ?? "none", stroke: m.stroke ?? "none", strokeWidth: m.sw ?? 2.5 }} />;
          if (m.t === "l")
            return <line key={key} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} pathLength={1} style={{ ...base, stroke: m.stroke, strokeWidth: m.sw ?? 4, strokeLinecap: "round", strokeDasharray: "1 1", strokeDashoffset: m.drawn === false ? 1 : 0 }} />;
          return (
            <text key={key} textAnchor={m.anchor ?? "middle"} style={{ ...base, transform: `translate(${m.x}px, ${m.y}px)`, fill: m.fill, fontSize: m.size ?? 18, fontWeight: m.weight ?? 800 }}>
              {m.text}
            </text>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * A StepFrameKit Scene of dot layers (see above). `mark(layer, key, m)` adds a
 * mark, `set(layer, key, patch)` changes it for the next snap, `tf(layer, …)`
 * turns or slides a whole layer. Each snap is one step; a mark's `delay` lasts
 * that step only (a count inside one step: "Skip count by 4s: 4, 8, 12").
 */
export class DotScene extends Scene {
  readonly W: number;
  readonly H: number;
  private layers = new Map<string, DotLayerSpec>();
  private sigs = new Map<string, string>();
  private vers = new Map<string, number>();
  constructor(width: number, height: number) {
    super(width, height);
    this.W = width;
    this.H = height;
  }
  private L(id: string): DotLayerSpec {
    let l = this.layers.get(id);
    if (!l) {
      l = { marks: new Map() };
      this.layers.set(id, l);
    }
    return l;
  }
  mark(layer: string, key: string, m: DotMark): this {
    this.L(layer).marks.set(key, { ...m });
    return this;
  }
  /** Change a mark (for the next snap). */
  m(layer: string, key: string, patch: MarkPatch): this {
    const l = this.L(layer);
    const cur = l.marks.get(key);
    if (cur) l.marks.set(key, { ...cur, ...patch } as DotMark);
    return this;
  }
  /** Change many marks: `patch` may be a function of the key and its place in the list. */
  ms(layer: string, keys: string[], patch: MarkPatch | ((key: string, i: number) => MarkPatch)): this {
    keys.forEach((k, i) => this.m(layer, k, typeof patch === "function" ? patch(k, i) : patch));
    return this;
  }
  /** Read a mark. */
  at(layer: string, key: string): DotMark | undefined {
    return this.layers.get(layer)?.marks.get(key);
  }
  /** A whole-layer transform (turn it: "rotate(90deg)"), around `origin`. */
  tf(layer: string, tf: string | undefined, origin?: [number, number]): this {
    const l = this.L(layer);
    l.tf = tf;
    if (origin) l.origin = origin;
    return this;
  }
  private flush() {
    for (const [id, l] of this.layers) {
      const marks = [...l.marks.entries()];
      const sig = JSON.stringify([l.tf ?? "", marks.map(([k, m]) => [k, { ...m, delay: 0 }])]);
      const v = (this.vers.get(id) ?? 0) + (this.sigs.get(id) === sig ? 0 : 1);
      this.sigs.set(id, sig);
      this.vers.set(id, v);
      this.put({ id: `L_${id}`, k: "txt", x: this.W / 2, y: 0, w: this.W, c: `v${v}`, node: <DotLayer w={this.W} h={this.H} marks={marks} tf={l.tf} origin={l.origin} /> });
    }
  }
  snap(cap: ReactNode, o: SnapOpts = {}): number {
    this.flush();
    const k = super.snap(cap, o);
    for (const l of this.layers.values()) for (const [key, m] of l.marks) if (m.delay) l.marks.set(key, { ...m, delay: undefined });
    return k;
  }
}

/** Spots for n dots in rows of 5, centered in a box (x, y, w, h). */
export function bagDotPos(x: number, y: number, w: number, h: number, n: number, sp = 17): { x: number; y: number }[] {
  const rows = Math.max(1, Math.ceil(n / 5));
  const cols = Math.max(1, Math.min(5, n));
  const x0 = x + w / 2 - ((cols - 1) * sp) / 2;
  const y0 = y + h / 2 - ((rows - 1) * sp) / 2;
  return Array.from({ length: n }, (_, i) => ({ x: x0 + (i % 5) * sp, y: y0 + Math.floor(i / 5) * sp }));
}

/** The size of a bag that holds n dots in rows of 5. */
export const bagSize = (n: number, sp = 17) => ({ w: Math.max(3, Math.min(5, Math.max(n, 1))) * sp + 18, h: Math.max(1, Math.ceil(Math.max(n, 1) / 5)) * sp + 20 });

export interface BagsLayout {
  W: number;
  H: number;
  /** Top-left of bag i. */
  bag: (i: number) => { x: number; y: number };
  bw: number;
  bh: number;
  /** Dot spots in bag i. */
  dots: (i: number, n?: number) => { x: number; y: number }[];
  sp: number;
}

/**
 * Where G bags of N dots go (bags of dots, rows of 5 inside; Mr. Lee 2026-12-06):
 * up to 5 bags in a row, a second row for 6–10 bags, with room above each bag
 * for its running count and below it for its label. `minW` keeps narrow
 * pictures from growing huge when the step player fits them to the column.
 */
export function bagsLayout(G: number, N: number, o: { maxN?: number; top?: number; minW?: number; gap?: number } = {}): BagsLayout {
  const sp = 17;
  const { w: bw, h: bh } = bagSize(o.maxN ?? N, sp);
  const per = Math.min(5, Math.max(1, G));
  const rows = Math.ceil(Math.max(1, G) / 5);
  const gap = o.gap ?? 16;
  const top = o.top ?? 30;
  const rowH = bh + 44;
  const W = Math.max(o.minW ?? 300, per * bw + (per + 1) * gap);
  const x0 = (W - (per * bw + (per - 1) * gap)) / 2;
  const H = top + rows * rowH;
  const bag = (i: number) => ({ x: x0 + (i % 5) * (bw + gap), y: top + Math.floor(i / 5) * rowH });
  return { W, H, bag, bw, bh, sp, dots: (i, n = N) => bagDotPos(bag(i).x, bag(i).y, bw, bh, n, sp) };
}

export interface ArrayLayout {
  W: number;
  H: number;
  /** Center of dot (r, c). A wider gap after the 5th row and the 5th column. */
  at: (r: number, c: number) => { x: number; y: number };
  sp: number;
  x0: number;
  y0: number;
  /** Right edge x of column c (center + half a step). */
  right: (c: number) => number;
  bottom: (r: number) => number;
}

/** An array of R rows × C dots, a wider gap after every 5 rows / columns (chunk by 5). */
export function arrayLayout(R: number, C: number, o: { sp?: number; left?: number; top?: number; right?: number; bottom?: number; minW?: number } = {}): ArrayLayout {
  const sp = o.sp ?? 22;
  const gap = 8;
  const left = o.left ?? 70;
  const top = o.top ?? 34;
  const wArr = (C - 1) * sp + Math.floor((C - 1) / 5) * gap;
  const hArr = (R - 1) * sp + Math.floor((R - 1) / 5) * gap;
  const W = Math.max(o.minW ?? 300, left + wArr + (o.right ?? 90));
  const x0 = left + Math.max(0, (W - (o.right ?? 90) - left - wArr) / 2);
  const y0 = top;
  const H = top + hArr + (o.bottom ?? 40);
  const at = (r: number, c: number) => ({ x: x0 + c * sp + Math.floor(c / 5) * gap, y: y0 + r * sp + Math.floor(r / 5) * gap });
  return { W, H, at, sp, x0, y0, right: (c) => at(0, c).x + sp / 2, bottom: (r) => at(r, 0).y + sp / 2 };
}

/** "4, 8, 12" */
export const skipList = (n: number, k: number, start = 0) => Array.from({ length: k }, (_, i) => start + n * (i + 1)).join(", ");

// ===========================================================================
// Division pictures (MG7 Division & Word Problems, 2026-12-06; additive).
// "Share them out": the dots start in a loose pile and are dealt one to each
// bag in rounds (or a bag is filled, then the next). Nothing above changed.
// ===========================================================================

/** Spots for a loose pile of n dots: rows of 10 with a wider gap after 5 (chunk by 5), top-left at (x, y). */
export function pilePos(n: number, x: number, y: number, sp = 17): { x: number; y: number }[] {
  return Array.from({ length: n }, (_, i) => ({ x: x + (i % 10) * sp + (i % 10 >= 5 ? 8 : 0), y: y + Math.floor(i / 10) * sp }));
}

/** Width and height of a pile of n dots (pilePos). */
export const pileSize = (n: number, sp = 17) => ({ w: Math.min(10, Math.max(1, n)) * sp + (n > 5 ? 8 : 0), h: Math.max(1, Math.ceil(n / 10)) * sp });

/** Dealing in rounds to G bags: the k-th dot dealt goes to bag k % G, spot floor(k / G). */
export const dealSpot = (k: number, G: number) => ({ bag: k % G, spot: Math.floor(k / G) });
