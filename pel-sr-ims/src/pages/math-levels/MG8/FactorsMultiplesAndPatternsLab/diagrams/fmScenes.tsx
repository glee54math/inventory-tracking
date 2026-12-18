import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { BLUE, ORANGE, VIOLET } from "../../../shared/anim/placeColors";
import { HundredChart } from "../../../shared/anim/HundredChart";
import { palette } from "../../../shared/lib/palette";
import type { Frame } from "../../../shared/anim/StepCheck";
import { factorList, listLines, pairCount, qr, stageOf, type ListLine } from "../lib/fmLogic";

/*
 * MG8 Factors, Multiples & Patterns: the step pictures (rebuilt 2026-12-13 from
 * Mr. Lee's mockup answers). Rows blue, in each row orange, a total violet
 * (5A); groups in rows of 5. No factor rainbow (6A).
 *
 *   - chartFrames: skip counting lights the multiples on a hundred chart (Unit 1).
 *   - hopsFrames: hops of k on a number line; n is landed on or "between" (Unit 1).
 *   - groupsFrames: past the times table, 10 groups of k and then more groups (3A).
 *   - arrayFrames / pairsArrays: rows of squares for a factor pair (4B, 5A).
 *   - listFrames: the written list, one line per number, in order (6A, 7A, 9A).
 *   - sieveFrames: cross out multiples of 2, 3, 5 and 7 on the chart (10C).
 *   - dotsFrames / sumFrames: the pairs picture for odd and even (13A).
 *   - tilesFrames: a growing shape with its table (15B).
 */

export const Bl = ({ children }: { children: ReactNode }) => <span style={{ color: BLUE }}>{children}</span>;
export const Or = ({ children }: { children: ReactNode }) => <span style={{ color: ORANGE }}>{children}</span>;
export const Vi = ({ children }: { children: ReactNode }) => <span style={{ color: VIOLET }}>{children}</span>;
const Gd = ({ children }: { children: ReactNode }) => <span style={{ color: palette.good }}>{children}</span>;
const Rd = ({ children }: { children: ReactNode }) => <span style={{ color: palette.bad }}>{children}</span>;

const range = (a: number, b: number) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

// ============================================================================
// The hundred chart
// ============================================================================

const CHART_W = 340;
const chartH = (rows: number) => Math.round((CHART_W * (rows * 30 + 28)) / (10 * 30 + 28));
const Chart = (p: Parameters<typeof HundredChart>[0]) => (
  <div style={{ width: CHART_W }}>
    <HundredChart maxWidth={CHART_W} {...p} />
  </div>
);

export interface ChartAt {
  start: number;
  lit: number[];
  named: number;
  onAndOn: number;
}

/** Skip count by k on a chart up to `max`: each multiple lights up. Then "k × q = n, so n is a multiple of k". */
export function chartFrames(k: number, q: number, max = 50): { frames: Frame[]; at: ChartAt } {
  const rows = Math.ceil(max / 10);
  const sc = new Scene(CHART_W + 20, chartH(rows) + 12);
  const mults = range(1, Math.floor(max / k)).map((i) => i * k);
  const chart = (soft: number[], rings: number[] = []) => <Chart max={max} soft={soft} rings={rings} label={`A number chart from 1 to ${max}`} />;
  sc.txt("chart", (CHART_W + 20) / 2, 6, chart([]), { w: CHART_W });
  const at: Partial<ChartAt> = { lit: [] };
  at.start = sc.snap(`Skip count by ${k}. Each number we land on is a multiple of ${k}.`, { work: `Multiples of ${k}` });
  mults.forEach((m, i) => {
    sc.set("chart", { node: chart(mults.slice(0, i + 1)) });
    at.lit!.push(sc.snap(String(m), { beats: 0.8, work: mults.slice(0, i + 1).join(", ") }));
  });
  sc.set("chart", { node: chart(mults, [k * q]) });
  at.named = sc.snap(`${k} × ${q} = ${k * q}, so ${k * q} is a multiple of ${k}.`, { beats: 2, work: <>{k} × {q} = <Vi>{k * q}</Vi></> });
  sc.set("chart", { node: chart(mults) });
  at.onAndOn = sc.snap(`The multiples of ${k} go on and on: ${mults.slice(-2).join(", ")}, ${mults[mults.length - 1] + k}, and more.`, { beats: 2, work: `${mults.join(", ")}, …` });
  return { frames: sc.frames, at: at as ChartAt };
}

/** The words for a row of numbers: "Odd, even, odd, even" (round 1, C1-01: built from the numbers drawn). */
export const oddEvenWords = (xs: number[]) => xs.map((m) => (m % 2 ? "odd" : "even")).join(", ").replace(/^./, (c) => c.toUpperCase());

/**
 * The first 6 multiples of k, odd ones orange and even ones blue (Sam's claim). Round 1, C1-01: the
 * caption is built from the numbers drawn ("Even, even, even …" for an even k), never hard-coded;
 * C1-03: it names no multiple, so a replay never shows a follow-up's answer in words.
 */
export function oddEvenMultFrames(k: number): { frames: Frame[]; at: { start: number; turns: number } } {
  const mults = range(1, 6).map((i) => i * k);
  const sc = new Scene(CHART_W + 60, 70);
  const row = (n: number) => (
    <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>
      {mults.slice(0, n).map((m, i) => (
        <span key={m}>
          {i ? ", " : ""}
          {m % 2 ? <Or>{m}</Or> : <Bl>{m}</Bl>}
        </span>
      ))}
    </span>
  );
  sc.txt("row", (CHART_W + 60) / 2, 10, row(0), { w: CHART_W + 40 });
  const start = sc.snap(`The multiples of ${k}. Is each one odd or even?`);
  sc.set("row", { node: row(mults.length) });
  const words = oddEvenWords(mults);
  const turns = sc.snap(
    k % 2 ? `${words}. Some multiples of ${k} are odd, and some are even.` : `${words}. ${k} is even. Each group of ${k} makes pairs, so every multiple of ${k} is even.`,
    { beats: 2.6, work: <>odd <Or>●</Or> even <Bl>●</Bl></> }
  );
  return { frames: sc.frames, at: { start, turns } };
}

// ============================================================================
// Hops on a number line
// ============================================================================

export interface HopsAt {
  start: number;
  /** Round 1, C1-03 (not in the Watch): every hop drawn, no numbers; then the decision ("We hop over 45."). */
  blind: number;
  decide: number;
  hops: number[];
  between: number;
  verdict: number;
}

/**
 * A number line from 0 with hops of k: right on n (a multiple) or past it. Round 1, C1-04: only 0 and k
 * are marked until a hop lands; `labels` writes each landed number (off on the decision frames), so
 * the line never shows where the multiples are before the student answers. C1-21: big text.
 */
function HopLine({ k, hops, end, n, labels, ringN }: { k: number; hops: number; end: number; n: number; labels: boolean; ringN?: boolean }) {
  const W = 520;
  const x = (v: number) => 20 + (v / end) * (W - 40);
  const ticks = [...new Set([0, k, ...range(1, hops).map((i) => i * k)])];
  const Y = 80;
  return (
    <svg viewBox={`0 0 ${W} 118`} style={{ width: W, display: "block" }} role="img" aria-label={`A number line with hops of ${k}`}>
      <line x1={10} y1={Y} x2={W - 10} y2={Y} stroke={palette.ink} strokeWidth={2} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={Y - 9} x2={x(t)} y2={Y + 9} stroke={palette.ink} strokeWidth={2} />
          {(t <= k || labels) && (
            <text x={x(t)} y={Y + 32} textAnchor="middle" fontSize={22} fontWeight={700} fill={palette.ink}>
              {t}
            </text>
          )}
        </g>
      ))}
      {range(1, hops).map((i) => (
        <path key={i} d={`M ${x((i - 1) * k)} ${Y - 4} Q ${(x((i - 1) * k) + x(i * k)) / 2} ${30} ${x(i * k)} ${Y - 4}`} fill="none" stroke={BLUE} strokeWidth={2.5} />
      ))}
      <g>
        <line x1={x(n)} y1={Y - 16} x2={x(n)} y2={Y + 12} stroke={VIOLET} strokeWidth={3} />
        <text x={x(n)} y={24} textAnchor="middle" fontSize={22} fontWeight={800} fill={VIOLET}>
          {n}
        </text>
        {ringN && <circle cx={x(n)} cy={Y} r={14} fill="none" stroke={VIOLET} strokeWidth={2.5} />}
      </g>
    </svg>
  );
}

/**
 * Is n a multiple of k? Hop by k from 0 until n is landed on or passed. Round 1, C1-04: the line runs
 * `extra` (1–3, random by default) multiples past n, so its end tells nothing. C1-03: a Check or a
 * Practice Yes / No plays `blind` → `decide` (every hop, no numbers, then the decision), so no replay
 * names a number a follow-up asks; the numbered hops come after, for the follow-ups. The Watch
 * (`teach`) has no blind hops.
 */
export function hopsFrames(n: number, k: number, o: { teach?: boolean; extra?: number } = {}): { frames: Frame[]; at: HopsAt } {
  const q = Math.floor(n / k);
  const r = n % k;
  const last = r ? q + 1 : q;
  const end = (last + (o.extra ?? 1 + Math.floor(Math.random() * 3))) * k;
  const sc = new Scene(540, 124);
  const line = (h: number, labels: boolean, ringN = false) => <HopLine k={k} hops={h} end={end} n={n} labels={labels} ringN={ringN} />;
  sc.txt("nl", 270, 4, line(0, false), { w: 520 });
  const at: Partial<HopsAt> = { hops: [] };
  if (o.teach) at.start = sc.snap(`Is ${n} a multiple of ${k}? Hop by ${k} from 0.`, { work: `${n} and ${k}` });
  else {
    at.start = sc.snap(`Is ${n} a multiple of ${k}?`, { work: `${n} and ${k}` });
    sc.set("nl", { node: line(last, false) });
    at.blind = sc.snap(`Hop by ${k} from 0.`, { beats: 1.6 });
    sc.set("nl", { node: line(last, false, true) });
    at.decide = sc.snap(r ? `We hop over ${n}. Something is left over. ${n} is not a multiple of ${k}.` : `We land right on ${n}. ${n} is a multiple of ${k}.`, { beats: 2.4 });
  }
  for (let h = 1; h <= last; h++) {
    sc.set("nl", { node: line(h, true) });
    at.hops!.push(sc.snap(String(h * k), { beats: 0.7 }));
  }
  sc.set("nl", { node: line(last, true, true) });
  if (r) {
    at.between = sc.snap(`${k} × ${q} = ${q * k} and ${k} × ${q + 1} = ${(q + 1) * k}. ${n} is between. We hop over ${n}.`, {
      beats: 2.4,
      work: <>{k} × {q} = {q * k}, {k} × {q + 1} = {(q + 1) * k}. <Vi>{n}</Vi> is between.</>,
    });
    at.verdict = sc.snap(`${n} ÷ ${k} = ${q} R ${r}. ${r} ${r === 1 ? "is" : "are"} left over. ${n} is not a multiple of ${k}.`, {
      speak: `${n} divided by ${k} equals ${q} remainder ${r}. ${r} left over. So ${n} is not a multiple of ${k}.`,
      beats: 2.4,
      work: <>{n} ÷ {k} = {q} <Vi>R {r}</Vi>. Not a multiple.</>,
    });
  } else {
    at.between = sc.snap(`We land on ${n}. ${k} × ${q} = ${n}.`, { beats: 2, work: <>{k} × {q} = <Vi>{n}</Vi></> });
    at.verdict = sc.snap(`Nothing is left over. ${n} is a multiple of ${k}.`, { beats: 2, work: <><Vi>{n}</Vi> is a multiple of {k}.</> });
  }
  if (o.teach) {
    /* The Watch ends on the rule. */
    at.verdict = sc.snap(`A multiple of ${k} has nothing left over when you divide by ${k}.`, { beats: 2 });
  }
  return { frames: sc.frames, at: at as HopsAt };
}

// ============================================================================
// Past the times table: 10 groups, then more groups (3A)
// ============================================================================

export interface GroupsAt {
  start: number;
  ten: number;
  rest: number;
  /** Round 1, C1-03: the decision, with the rest as one block (no count of groups, no left-over number). */
  decide: number;
  more: number;
  sentence: number;
  verdict: number;
}

/** A bar of groups of k: 10 groups as one blue block, then more groups orange, a left over violet. */
function GroupsBar({ k, more, left, tenText, whole }: { k: number; more: number; left: number; tenText: boolean; whole?: boolean }) {
  const unit = 380 / (10 * k + 4 * k);
  const box = (w: number, c: string, txt: ReactNode, key: string) => (
    <div key={key} style={{ width: w, height: 40, background: c, border: "2px solid rgba(0,0,0,.25)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, boxSizing: "border-box" }}>
      {txt}
    </div>
  );
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {box(10 * k * unit, BLUE, tenText ? `10 groups of ${k}` : "", "ten")}
      {whole ? more > 0 && box(more * k * unit, ORANGE, "", "mw") : range(1, more).map((i) => box(k * unit, ORANGE, k, `m${i}`))}
      {left > 0 && box(Math.max(18, left * unit), VIOLET, whole ? "" : left, "left")}
    </div>
  );
}

/** n = 10 groups of k + more groups of k (and maybe a left over). Every k from 7 to 9 fits 520 px. */
export function groupsFrames(n: number, k: number): { frames: Frame[]; at: GroupsAt } {
  const rest = n - 10 * k;
  const more = Math.floor(rest / k);
  const left = rest % k;
  // Round 1, E1-08: "1 group", and with 0 more groups the middle part is left out.
  const grp = (m: number) => (m === 1 ? "group" : "groups");
  const sc = new Scene(540, 110);
  const bar = (m: number, l: number, ten: boolean, whole = false) => <GroupsBar k={k} more={m} left={l} tenText={ten} whole={whole} />;
  sc.txt("bar", 270, 8, bar(0, 0, false), { w: 520 });
  sc.txt("eq", 270, 66, "", { w: 520, size: 18 });
  const at: Partial<GroupsAt> = {};
  at.start = sc.snap(`Is ${n} a multiple of ${k}? ${n} is past the times table. Start with 10 groups of ${k}.`, { work: `${n} and ${k}` });
  sc.set("bar", { node: bar(0, 0, true) });
  sc.set("eq", { node: <><Bl>10 groups of {k}</Bl> = {10 * k}</> });
  at.ten = sc.snap(`10 groups of ${k} is ${10 * k}.`, { beats: 1.8, work: `10 × ${k} = ${10 * k}` });
  sc.set("eq", { node: <>{n} − {10 * k} = {rest} more</> });
  at.rest = sc.snap(`${n} − ${10 * k} = ${rest}. ${rest} more to go.`, { beats: 1.8, work: `${n} − ${10 * k} = ${rest}` });
  sc.set("bar", { node: bar(more, left, true, true) });
  sc.set("eq", { node: left ? <>Something is <Vi>left over</Vi>.</> : <>Nothing is left over.</> });
  at.decide = sc.snap(
    left
      ? // Round 1 brute force: the decision never names the rest (a follow-up may ask for it).
        `${more ? `The rest is not just groups of ${k}.` : `The rest is less than ${k}.`} Something is left over. ${n} is not a multiple of ${k}.`
      : `The rest is groups of ${k} too. Nothing is left over. ${n} is a multiple of ${k}.`,
    { beats: 2.4 }
  );
  sc.set("bar", { node: bar(more, left, true) });
  sc.set("eq", {
    node: left ? (
      more ? (
        <><Or>{more} {grp(more)} of {k}</Or> and <Vi>{left} left over</Vi></>
      ) : (
        <>{rest} is less than {k}. <Vi>{left} left over</Vi></>
      )
    ) : (
      <><Or>{more} {grp(more)} of {k}</Or> = {rest}</>
    ),
  });
  at.more = sc.snap(left ? (more ? `${rest} is ${more} ${grp(more)} of ${k}, and ${left} left over.` : `${rest} is less than ${k}. ${rest} is left over.`) : `${rest} is ${more} ${grp(more)} of ${k}.`, { beats: 2 });
  sc.set("eq", {
    node: left ? (
      more ? (
        <>{n} = <Bl>10 groups</Bl> + <Or>{more} {grp(more)}</Or> + <Vi>{left}</Vi></>
      ) : (
        <>{n} = <Bl>10 groups of {k}</Bl> + <Vi>{left}</Vi></>
      )
    ) : (
      <>{n} = <Bl>10 groups of {k}</Bl> + <Or>{more} {grp(more)} of {k}</Or> = <Vi>{10 + more} groups of {k}</Vi></>
    ),
  });
  at.sentence = sc.snap(
    left
      ? more
        ? `${n} = 10 groups of ${k} + ${more} ${grp(more)} of ${k} + ${left}.`
        : `${n} = 10 groups of ${k} + ${left}.`
      : `${n} = 10 groups of ${k} + ${more} ${grp(more)} of ${k} = ${10 + more} groups of ${k}.`,
    { beats: 2.6 }
  );
  sc.set("eq", { node: left ? <>{n} ÷ {k} = {10 + more} <Vi>R {left}</Vi>. Not a multiple.</> : <>{10 + more} × {k} = <Vi>{n}</Vi>. A multiple of {k}.</> });
  at.verdict = sc.snap(
    left ? `${n} ÷ ${k} = ${10 + more} R ${left}. ${left} ${left === 1 ? "is" : "are"} left over. ${n} is not a multiple of ${k}.` : `${10 + more} × ${k} = ${n}. Nothing is left over. ${n} is a multiple of ${k}.`,
    { beats: 2.4, speak: left ? `${n} divided by ${k} equals ${10 + more} remainder ${left}. So ${n} is not a multiple of ${k}.` : undefined }
  );
  return { frames: sc.frames, at: at as GroupsAt };
}

// ============================================================================
// Arrays (5A): rows blue, in each row orange, the total violet; rows of 5
// ============================================================================

const SQ = 24;
const SQG = 4;
/** An array of squares (gap after every 5 in a row and every 5 rows). Bigger than 48: a labeled box. */
export function Arr({ rows, cols, shown = rows, ring }: { rows: number; cols: number; shown?: number; ring?: boolean }) {
  if (rows * cols > 48)
    return (
      <div style={{ width: 150, height: 90, border: `3px solid ${VIOLET}`, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
        <Bl>{rows}</Bl>&nbsp;×&nbsp;<Or>{cols}</Or>&nbsp;=&nbsp;<Vi>{rows * cols}</Vi>
      </div>
    );
  const gx = (c: number) => c * (SQ + SQG) + Math.floor(c / 5) * 6;
  const gy = (r: number) => r * (SQ + SQG) + Math.floor(r / 5) * 6;
  const w = gx(cols - 1) + SQ;
  const h = gy(rows - 1) + SQ;
  return (
    <div style={{ position: "relative", width: w, height: h, outline: ring ? `3px solid ${VIOLET}` : undefined, outlineOffset: 4 }}>
      {range(0, rows - 1).flatMap((r) =>
        range(0, cols - 1).map((c) => (
          <div key={`${r}-${c}`} style={{ position: "absolute", left: gx(c), top: gy(r), width: SQ, height: SQ, borderRadius: 3, background: r < shown ? palette.aSoft : "transparent", border: `2px ${r < shown ? "solid" : "dashed"} ${r < shown ? BLUE : palette.muted}`, boxSizing: "border-box", opacity: r < shown ? 1 : 0.6 }} />
        ))
      )}
    </div>
  );
}

/**
 * n loose squares, before they are put in equal rows (round 2, C2-10). Round 3, C3-08: a loose heap
 * (a sunflower spiral, each square turned a little), not rows of 5, so 18 squares never look like
 * 4 rows under "18 squares in 3 equal rows". The squares are not counted here (the words give n).
 */
const PILE_C = 18;
const pileSide = (n: number) => Math.ceil(2 * PILE_C * Math.sqrt(Math.max(1, n) - 0.5) + SQ * 1.5);
function Pile({ n }: { n: number }) {
  const side = pileSide(n);
  const mid = side / 2;
  return (
    <div style={{ position: "relative", width: side, height: side }}>
      {range(0, n - 1).map((i) => {
        const r = PILE_C * Math.sqrt(i + 0.5);
        const th = i * 2.39996;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: mid + r * Math.cos(th) - SQ / 2, top: mid + r * Math.sin(th) - SQ / 2, width: SQ, height: SQ, borderRadius: 3, background: palette.aSoft, border: `2px solid ${BLUE}`, boxSizing: "border-box", transform: `rotate(${((i * 37) % 41) - 20}deg)` }}
          />
        );
      })}
    </div>
  );
}

const arrH = (rows: number, cols: number) => (rows * cols > 48 ? 90 : rows * (SQ + SQG) + Math.floor((rows - 1) / 5) * 6);
const arrW = (rows: number, cols: number) => (rows * cols > 48 ? 150 : cols * (SQ + SQG) + Math.floor((cols - 1) / 5) * 6);

export interface ArrayAt {
  start: number;
  rows: number[];
  total: number;
  words?: number[];
}

/**
 * `rows` rows of `cols` squares, built a row at a time. `teach` (4B): the Watch names the factors,
 * the factor pair and the product.
 */
export function arrayFrames(rows: number, cols: number, o: { teach?: boolean } = {}): { frames: Frame[]; at: ArrayAt } {
  const n = rows * cols;
  const big = n > 48;
  // Round 2, C2-10: the start shows the n squares loose (rows of 5), not the empty grid, so the
  // ask picture never shows how many go in each row. The dashed grid comes as the rows are built.
  const pileH = big ? 0 : pileSide(n);
  const W = Math.max(420, arrW(rows, cols) + 40, pileH + 40);
  const H = Math.max(arrH(rows, cols), pileH) + 70;
  const sc = new Scene(W, H);
  sc.txt("arr", W / 2, 6, big ? <Arr rows={rows} cols={cols} shown={0} /> : <Pile n={n} />, { w: big ? arrW(rows, cols) : pileSide(n) });
  sc.txt("eq", W / 2, H - 50, "", { w: W - 20, size: 19 });
  const at: Partial<ArrayAt> = { rows: [] };
  at.start = sc.snap(`${n} squares in ${rows} equal rows.`, { work: `${rows} rows` });
  if (big) {
    sc.set("arr", { node: <Arr rows={rows} cols={cols} /> });
    at.rows!.push(sc.snap(`${rows} rows of ${cols}.`, { beats: 1.6 }));
  } else
    for (let r = 1; r <= rows; r++) {
      sc.set("arr", { node: <Arr rows={rows} cols={cols} shown={r} />, w: arrW(rows, cols) });
      at.rows!.push(sc.snap(r === 1 ? `1 row of ${cols}.` : `${r} rows.`, { beats: 0.8 }));
    }
  sc.set("eq", { node: <><Bl>{rows} {rows === 1 ? "row" : "rows"}</Bl> of <Or>{cols}</Or> = <Vi>{n}</Vi></> });
  at.total = sc.snap(`${rows} ${rows === 1 ? "row" : "rows"} of ${cols} make ${n}. ${rows} × ${cols} = ${n}.`, { beats: 2, work: <><Bl>{rows}</Bl> × <Or>{cols}</Or> = <Vi>{n}</Vi></> });
  if (o.teach) {
    at.words = [];
    sc.set("eq", { node: <><Bl>{rows}</Bl> and <Or>{cols}</Or> are factors of <Vi>{n}</Vi>.</> });
    at.words.push(sc.snap(`${rows} and ${cols} are factors of ${n}. Factors are the numbers we multiply.`, { beats: 2.4, work: <>factors: <Bl>{rows}</Bl>, <Or>{cols}</Or></> }));
    sc.set("eq", { node: <><Vi>{n}</Vi> is the product.</> });
    at.words.push(sc.snap(`${n} is the product. The product is the answer when we multiply.`, { beats: 2.2, work: <>product: <Vi>{n}</Vi></> }));
    sc.set("eq", { node: <><Bl>{rows}</Bl> and <Or>{cols}</Or> are a factor pair of <Vi>{n}</Vi>.</> });
    at.words.push(sc.snap(`${rows} and ${cols} are a factor pair of ${n}. Two factors that make ${n} are a factor pair.`, { beats: 2.4, work: <>factor pair: <Bl>{rows}</Bl> and <Or>{cols}</Or></> }));
  }
  return { frames: sc.frames, at: at as ArrayAt };
}

/** Every factor pair of n as arrays, one after another (Unit 2 Watch: the rectangles for 12). */
export function pairsArrays(n: number, pairs: [number, number][], o: { end?: string } = {}): { frames: Frame[]; at: { start: number; pair: number[]; end: number } } {
  const W = 520;
  // Round 2 screenshots: the first step shows the n squares as a pile (rows of 5), not an empty box.
  const pile = n <= 48;
  const maxH = Math.max(...pairs.map(([a, b]) => arrH(a, b)), pile ? pileSide(n) : 0);
  const sc = new Scene(W, maxH + 76);
  if (pile) sc.txt("pile", W / 2, 6, <Pile n={n} />, { w: pileSide(n) });
  sc.txt("eq", W / 2, maxH + 30, "", { w: W - 20, size: 19 });
  let x = 10;
  pairs.forEach(([a, b], i) => {
    const w = arrW(a, b);
    sc.txt(`a${i}`, x + w / 2, 6, <Arr rows={a} cols={b} shown={0} />, { w, hide: true });
    x += w + 26;
  });
  const start = sc.snap(`${n} squares. How many ways can we make equal rows?`, { work: `${n} squares` });
  const pair: number[] = [];
  pairs.forEach(([a, b], i) => {
    if (i === 0 && pile) sc.set("pile", { hide: true });
    sc.set(`a${i}`, { hide: false, node: <Arr rows={a} cols={b} /> });
    sc.set("eq", { node: <><Bl>{a} {a === 1 ? "row" : "rows"}</Bl> of <Or>{b}</Or> = <Vi>{n}</Vi></> });
    pair.push(sc.snap(`${a} ${a === 1 ? "row" : "rows"} of ${b}. ${a} × ${b} = ${n}.`, { beats: 1.8, work: <><Bl>{a}</Bl> × <Or>{b}</Or> = <Vi>{n}</Vi></> }));
  });
  sc.set("eq", { node: o.end ?? `${n} has ${pairs.length} factor ${pairs.length === 1 ? "pair" : "pairs"}.` });
  const end = sc.snap(o.end ?? `${n} has ${pairs.length} factor ${pairs.length === 1 ? "pair" : "pairs"}: ${pairs.map(([a, b]) => `${a} and ${b}`).join(", ")}.`, { beats: 2.6 });
  return { frames: sc.frames, at: { start, pair, end } };
}

// ============================================================================
// The written list (6A, 7A, 9A)
// ============================================================================

/**
 * The text of one list line (the same words as the board, listBoard.tsx). Stop redesign (Mr. Lee
 * 2026-12-17): only ✓ and ✗; a ✗ line shows the division ("60 ÷ 7 = 8 R 4", as the board shows it
 * after Check); the last line says why the list is done ("7 was already tried"), with no 🛑 sign.
 * Round 5, E5-02: the last line's text is only the math; its reason is said once, in the note.
 */
export function listLineText(n: number, l: ListLine, mode: "pairs" | "prime" = "pairs"): { text: string; node: ReactNode; note?: string } {
  const { d, q, r } = l;
  // Round 5, E5-14: "We found no factor besides 1." (was "No factor before this.", with no clear noun).
  // Round 6, E6-04: "We can stop." links the reason to the end (the board says "You can stop.").
  const done = mode === "prime" ? "We can stop. We found no factor besides 1." : "We have every pair.";
  switch (l.form) {
    case "pair":
      // Past the times table (3A): the groups sentence says how (51 = 10 groups of 3 + 7 groups of 3).
      // A square's middle pair is the last line ("The other factor is 7 itself.").
      return {
        text: `${d} × ${q} = ${n}. ✓`,
        node: <><Gd>✓</Gd> <Bl>{d}</Bl> × <Or>{q}</Or> = {n}</>,
        // A square in the prime list (49) is its first factor besides 1, so no "done" line there.
        note: l.sq ? (mode === "prime" ? undefined : `The other factor is ${d} itself. ${done}`) : d >= 3 && q > 10 ? `${n} = 10 groups of ${d} + ${q - 10} ${q - 10 === 1 ? "group" : "groups"} of ${d} = ${q} groups of ${d}.` : undefined,
      };
    case "between":
    case "R":
      return { text: `${n} ÷ ${d} = ${q} R ${r}. ✗`, node: <><Rd>✗</Rd> {n} ÷ {d} = {q} <Vi>R {r}</Vi></> };
    case "stop":
      // The other number was already tried, so the list is done. With nothing left over it is a pair
      // turned around (72: 9 × 8 is 8 × 9), so the line is ✓.
      return {
        text: r ? `${n} ÷ ${d} = ${qr(q, r)}.` : `${d} × ${q} = ${n}.`,
        node: r ? (
          <>
            <Rd>✗</Rd> {n} ÷ {d} = <Or>{q}</Or> <Vi>R {r}</Vi>
          </>
        ) : (
          <>
            <Gd>✓</Gd> {d} × <Or>{q}</Or> = {n}
          </>
        ),
        note: r ? `${q} was already tried. ${done}` : `${d} × ${q} is ${q} × ${d} turned around. ${q} was already tried. ${done}`,
      };
  }
}

export interface ListAt {
  start: number;
  lines: number[];
  count: number;
  /** Round 4, item 6 (`countUp`): one frame per factor pair, counted one by one ("1 and 36. That is 1."). */
  countUp?: number[];
  all?: number;
  /**
   * Round 2, C2-12 (prime list, `decide`): the decision before the last line is written ("3 is a
   * factor. 57 is composite." / "We found no factor besides 1. 47 is prime."), so a wrong-tap replay
   * that ends here shows no number a follow-up asks (the other factor, the last line's division).
   */
  decide?: number;
  /** Round 5, C5-03 (prime list, `knowTip`; round 6, E6-06): "Sometimes you already know a number is prime. Then you can stop after Try 1." */
  tip?: number;
}

/** About how many characters of an 18 px note fit on one row of a list picture (round 4, item 3: notes wrap, never clip). */
const NOTE_CHARS = 40;
const noteRows = (note?: string) => (note ? Math.ceil(note.length / NOTE_CHARS) : 0);

/** The list for n, one line per frame. `mode` "prime" tries 1, 2, 3, … (as the board) and ends on a factor besides 1 or the stop. */
export function listFrames(n: number, mode: "pairs" | "prime" = "pairs", o: { all?: boolean; decide?: boolean; countUp?: boolean; knowTip?: boolean } = {}): { frames: Frame[]; at: ListAt } {
  const { lines, kind } = listLines(n, mode);
  // Round 1, C1-21: bigger text; a note gets its own row(s) under its line (round 4: it wraps).
  const ROW = 34;
  const NOTE = 24;
  const tops: number[] = [];
  let y = 10;
  lines.forEach((l) => {
    tops.push(y);
    y += ROW + noteRows(listLineText(n, l, mode).note) * NOTE;
  });
  // Round 5 (C5-03): the "already know it is prime?" frame needs 3 rows under the list (round 6, E6-06).
  const H = y + 80 + (o.knowTip && kind === "prime" ? 56 : 0);
  const sc = new Scene(540, H);
  const lineNode = (i: number, badge?: number) => {
    const l = lines[i];
    const t = listLineText(n, l, mode);
    return (
      <div style={{ width: 520, textAlign: "left", fontSize: 20, whiteSpace: "normal" }}>
        <span style={{ display: "inline-block", minWidth: 80, marginRight: 6, color: palette.muted }}>Try {l.d}.</span>
        {t.node}
        {badge !== undefined && (
          <span style={{ marginLeft: 10, display: "inline-block", minWidth: 26, padding: "0 6px", borderRadius: 999, background: VIOLET, color: "#fff", fontWeight: 800, textAlign: "center" }}>{badge}</span>
        )}
        {t.note && <div style={{ color: VIOLET, fontSize: 18, paddingLeft: 86, whiteSpace: "normal", lineHeight: `${NOTE}px` }}>{t.note}</div>}
      </div>
    );
  };
  lines.forEach((_, i) => sc.txt(`l${i}`, 270, tops[i], lineNode(i), { w: 520, hide: true }));
  sc.txt("end", 270, y + 6, "", { w: 520, size: 20 });
  // Round 2 screenshots: the start frame shows how to start, where the first line will go, so an ask
  // picture (Practice, the Watch's first step) is not an empty box. It hides when the first line shows.
  sc.txt("q", 270, tops[0], <div style={{ width: 520, textAlign: "left", fontSize: 20, color: palette.muted }}>{/* Round 5, C5-03 + C5-11: one start for the unit (Try 1, as the board), and a caption that fits. */}{"Try 1, 2, 3 and so on, in order."}</div>, { w: 520 });
  const at: Partial<ListAt> = { lines: [] };
  at.start = sc.snap(mode === "prime" ? `Is ${n} prime? Try 1, 2, 3 and so on. Look for a factor besides 1 and ${n}.` : `Find every factor pair of ${n}. Try 1, 2, 3 and so on, in order.`, { work: mode === "prime" ? `Is ${n} prime?` : `Factor pairs of ${n}` });
  const speak = (t: string) => t.replace(/÷/g, "divided by").replace(/ R (\d)/g, " remainder $1");
  lines.forEach((l, i) => {
    if (o.decide && mode === "prime" && i === lines.length - 1) {
      sc.set("end", { node: kind === "prime" ? <>We found no factor besides 1. {n} is <Gd>prime</Gd>.</> : <>{l.d} is a factor. {n} is <Vi>composite</Vi>.</> });
      at.decide = sc.snap(kind === "prime" ? `We found no factor besides 1. ${n} is prime.` : `${l.d} is a factor. ${n} is composite.`, { beats: 2.4 });
      sc.set("end", { node: "" });
    }
    sc.set(`l${i}`, { hide: false });
    if (i === 0) sc.set("q", { hide: true });
    const t = listLineText(n, l, mode);
    const say = `Try ${l.d}. ` + t.text.replace(/ [✓✗]$/, "") + (t.note ? ` ${t.note}` : "");
    at.lines!.push(sc.snap(say, { beats: 2 + (t.note ? 1.4 : 0), speak: speak(say) }));
  });
  if (mode === "pairs") {
    const c = pairCount(n);
    if (o.countUp) {
      // Round 4, item 6 (rule D4): count the pairs one by one, each ✓ line gets its number.
      at.countUp = [];
      let k = 0;
      lines.forEach((l, i) => {
        if (l.form !== "pair") return;
        k += 1;
        sc.set(`l${i}`, { node: lineNode(i, k) });
        sc.set("end", { node: <>{k} factor {k === 1 ? "pair" : "pairs"} so far.</> });
        at.countUp!.push(sc.snap(`${l.d} and ${l.q}. That is ${k}.`, { beats: 1.4 }));
      });
    }
    sc.set("end", { node: <>{n} has <Vi>{c}</Vi> factor {c === 1 ? "pair" : "pairs"}.</> });
    at.count = sc.snap(o.countUp ? `${factorPairsText(n)}. That is ${c} factor ${c === 1 ? "pair" : "pairs"}.` : `${n} has ${c} factor ${c === 1 ? "pair" : "pairs"}.`, { beats: 1.8 });
    if (o.all) {
      sc.set("end", { node: <>All the factors: {factorList(n).join(", ")}</> });
      at.all = sc.snap(`All the factors, smallest to biggest: ${factorList(n).join(", ")}.`, { beats: 2.6 });
    }
  } else {
    const last = lines[lines.length - 1];
    sc.set("end", { node: kind === "prime" ? <>1 × {n} is the only factor pair. {n} is <Gd>prime</Gd>.</> : <>{n} is <Vi>composite</Vi>.</> });
    at.count = sc.snap(
      kind === "prime" ? `1 × ${n} is the only factor pair. ${n} is prime.` : `${last.d} is a factor. ${n} has more than one factor pair. ${n} is composite.`,
      { beats: 2.6 }
    );
    if (o.knowTip && kind === "prime") {
      // Round 5, C5-03 (Mr. Lee 2026-12-17: "incentivize students recognizing prime whenever possible").
      // Round 6, E6-06: about any number, next time (not the one just proved), and the button is "on the board".
      sc.set("end", {
        node: (
          <div style={{ width: 520, whiteSpace: "normal", fontSize: 19, lineHeight: "26px", textAlign: "left" }}>
            Sometimes you already know a number is prime. Then you can stop after Try 1. On the board, tap the hand button: I found them all ✋.
          </div>
        ),
      });
      at.tip = sc.snap("Sometimes you already know a number is prime. Then you can stop after Try 1. On the board, tap the hand button: I found them all.", { beats: 3.4 });
    }
  }
  return { frames: sc.frames, at: at as ListAt };
}

/** "1 and 36, 2 and 18, 3 and 12" (the pairs said in order). */
const factorPairsText = (n: number) => listLines(n, "pairs").lines.filter((l) => l.form === "pair").map((l) => `${l.d} and ${l.q}`).join(", ");

/** "24 is a multiple of each factor": each pair, then the list of factors (Unit 2 Watch tab). */
export function multEachFrames(n: number): { frames: Frame[]; at: { start: number; lines: number[]; end: number } } {
  const pairs = listLines(n, "pairs").lines.filter((l) => l.form === "pair");
  const sc = new Scene(520, 40 + pairs.length * 30 + 60);
  pairs.forEach((l, i) =>
    sc.txt(
      `p${i}`,
      260,
      10 + i * 30,
      <div style={{ width: 500, textAlign: "left", fontSize: 17 }}>
        <Vi>{n}</Vi> = <Bl>{l.d}</Bl> × <Or>{l.q}</Or>, so {n} is a multiple of <Bl>{l.d}</Bl> and of <Or>{l.q}</Or>.
      </div>,
      { w: 500, hide: true }
    )
  );
  sc.txt("end", 260, 20 + pairs.length * 30, "", { w: 500, size: 18 });
  const start = sc.snap(`${n} is a multiple of each of its factors.`);
  const lines: number[] = [];
  pairs.forEach((l, i) => {
    sc.set(`p${i}`, { hide: false });
    lines.push(sc.snap(`${n} = ${l.d} × ${l.q}, so ${n} is a multiple of ${l.d} and of ${l.q}.`, { beats: 2 }));
  });
  sc.set("end", { node: <>{l6(n)}</> });
  const end = sc.snap(`6 is a factor of ${n}, and ${n} is a multiple of 6. They say the same thing.`, { beats: 2.6 });
  return { frames: sc.frames, at: { start, lines, end } };
}
const l6 = (n: number) => (
  <>
    <Bl>6</Bl> is a factor of <Vi>{n}</Vi>. <Vi>{n}</Vi> is a multiple of <Bl>6</Bl>.
  </>
);

/**
 * Why the list stops (round 1, C1-08; decision 6A "shown with the square array"). Round 4 (D1): no
 * "middle" and no "past n". s rows of s is the pair that meets itself (the other factor is s itself);
 * every pair after it turns around (36 ÷ 9 = 4, and 4 was already tried). Never called "the square"
 * (E1-07: the arrays are made of squares).
 */
export function middleFrames(s: number): { frames: Frame[]; at: { start: number; middle: number; turn: number } } {
  const n = s * s;
  // The biggest pair below s, to turn around (36: 4 × 9 → 9 × 4).
  let a = s - 1;
  while (a > 1 && n % a) a--;
  const b = n / a;
  const W = 520;
  const H = arrH(s, s) + 80;
  const sc = new Scene(W, H);
  sc.txt("arr", W / 2, 6, <Arr rows={s} cols={s} shown={0} />, { w: arrW(s, s) });
  sc.txt("eq", W / 2, H - 50, "", { w: W - 20, size: 20 });
  const start = sc.snap(`Why does the list stop at ${s}? Look at ${s} rows of ${s}.`);
  sc.set("arr", { node: <Arr rows={s} cols={s} ring /> });
  sc.set("eq", { node: <><Bl>{s}</Bl> × <Or>{s}</Or> = <Vi>{n}</Vi>. The other factor is {s} itself.</> });
  const middle = sc.snap(`${s} × ${s} = ${n}. The other factor is ${s} itself, so we stop.`, { beats: 2.4 });
  sc.set("arr", { node: <Arr rows={s} cols={s} /> });
  sc.set("eq", { node: <>{n} ÷ {b} = {a}. {a} was already tried.</> });
  const turn = sc.snap(`If we went on to ${b}: ${n} ÷ ${b} = ${a}, and ${a} was already tried. ${b} × ${a} is ${a} × ${b}. We found it already.`, { beats: 3.4 });
  return { frames: sc.frames, at: { start, middle, turn } };
}

// ============================================================================
// The sieve (10C)
// ============================================================================

export interface SieveAt {
  start: number;
  one: number;
  primes: number[];
  left: number;
}

/** Cross out 1, then the multiples of 2, 3, 5 and 7 (not the prime itself) up to `max`. What is left is prime. */
export function sieveFrames(max = 50): { frames: Frame[]; at: SieveAt } {
  const rows = Math.ceil(max / 10);
  const sc = new Scene(CHART_W + 20, chartH(rows) + 12);
  const chart = (crossed: number[], circled: number[]) => <Chart max={max} crossed={crossed} circled={circled} label={`A number chart from 1 to ${max}`} />;
  sc.txt("chart", (CHART_W + 20) / 2, 6, chart([], []), { w: CHART_W });
  const at: Partial<SieveAt> = { primes: [] };
  // Round 1, E1-17: the Watch names the sieve (the Practice type's title).
  at.start = sc.snap(`This is a sieve. It keeps the primes. Cross out every number up to ${max} that is not prime.`);
  let crossed = [1];
  let circled: number[] = [];
  sc.set("chart", { node: chart(crossed, circled) });
  at.one = sc.snap("Cross out 1. 1 is not prime.", { beats: 1.6, work: "1 ✗" });
  for (const p of [2, 3, 5, 7]) {
    circled = [...circled, p];
    const m = range(2, Math.floor(max / p)).map((i) => i * p);
    crossed = [...new Set([...crossed, ...m])];
    sc.set("chart", { node: chart(crossed, circled) });
    at.primes!.push(sc.snap(`Circle ${p}. Cross out the other multiples of ${p}.`, { beats: 2, work: `${p} ○, multiples of ${p} ✗` }));
  }
  const left = range(2, max).filter((v) => !crossed.includes(v));
  sc.set("chart", { node: chart(crossed, left) });
  at.left = sc.snap(`The numbers that are not crossed out are prime: ${left.join(", ")}.`, { beats: 3.4 });
  return { frames: sc.frames, at: at as SieveAt };
}

/**
 * The sieve's count (round 4, items 11–12): the window's chart with every cross-out, then each number
 * that is not crossed out circled one at a time and counted ("1", "2", …), then the total.
 */
export function sieveCountFrames(lo: number, hi: number, crossed: number[]): { frames: Frame[]; at: { start: number; counts: number[]; end: number } } {
  const sc = new Scene(CHART_W + 20, chartH(2) + 40);
  const left = range(lo, hi).filter((v) => !crossed.includes(v));
  const chart = (circled: number[], rings: number[] = []) => <Chart min={lo} max={hi} crossed={crossed} circled={circled} rings={rings} label={`A number chart from ${lo} to ${hi}`} />;
  sc.txt("chart", (CHART_W + 20) / 2, 6, chart([]), { w: CHART_W });
  sc.txt("eq", (CHART_W + 20) / 2, chartH(2) + 14, "", { w: CHART_W, size: 18 });
  const start = sc.snap("Count the numbers that are not crossed out.");
  const counts: number[] = [];
  left.forEach((v, i) => {
    sc.set("chart", { node: chart(left.slice(0, i + 1), [v]) });
    sc.set("eq", { node: <>{i + 1}</> });
    counts.push(sc.snap(`${v}. That is ${i + 1}.`, { beats: 1 }));
  });
  sc.set("chart", { node: chart(left) });
  sc.set("eq", { node: <>{left.length} {left.length === 1 ? "prime" : "primes"}</> });
  const end = sc.snap(`${left.join(", ")}. That is ${left.length}.`, { beats: 2.2 });
  return { frames: sc.frames, at: { start, counts, end } };
}

// ============================================================================
// The pairs picture (13A): odd and even
// ============================================================================

/** n dots in pairs (two rows). An odd number has one dot with no partner (orange). */
export function Pairs({ n, ring, small }: { n: number; ring?: boolean; small?: boolean }) {
  const cols = Math.ceil(n / 2);
  const D = small ? 10 : 14;
  const G = small ? 3 : 4;
  const x = (c: number) => c * (D + G) + Math.floor(c / 5) * 6;
  return (
    <div style={{ position: "relative", width: x(Math.max(0, cols - 1)) + D, height: 2 * D + G, outline: ring ? `3px solid ${VIOLET}` : undefined, outlineOffset: 3 }}>
      {range(0, n - 1).map((i) => {
        const c = Math.floor(i / 2);
        const alone = n % 2 === 1 && i === n - 1;
        return <div key={i} style={{ position: "absolute", left: x(c), top: (i % 2) * (D + G), width: D, height: D, borderRadius: "50%", background: alone ? ORANGE : BLUE }} />;
      })}
    </div>
  );
}
const pairsW = (n: number) => (n <= 0 ? 14 : Math.ceil(n / 2) * 18 + Math.floor((Math.ceil(n / 2) - 1) / 5) * 6);

/** The dots a term shows (round 1, C1-13): the number itself up to 9; from 10, tens sticks and its ones (the tens are all pairs). */
const onesOf = (t: number) => (t < 10 ? t : t % 10);
const tensOf = (t: number) => (t < 10 ? 0 : Math.floor(t / 10) % 10);
/** "1st", "2nd", "3rd", "12th". */
export const ordinal = (i: number) => `${i}${i % 100 >= 11 && i % 100 <= 13 ? "th" : i % 10 === 1 ? "st" : i % 10 === 2 ? "nd" : i % 10 === 3 ? "rd" : "th"}`;
const tensOnes = (t: number) => `${tensOf(t)} ${tensOf(t) === 1 ? "ten" : "tens"}, ${onesOf(t)} ${onesOf(t) === 1 ? "one" : "ones"}`;
const termSay = (t: number) => {
  const odd = t % 2 === 1;
  if (t < 10) return odd ? `${t} is odd. One dot has no partner.` : `${t} is even. Every dot has a partner.`;
  const o = t % 10;
  // Round 4, item 22: "1 ten, 0 ones", not "no ones".
  const ones = o === 0 ? "There are 0 ones. Each ten makes 5 pairs." : odd ? `Look at the ones: ${o} has one dot with no partner.` : `Look at the ones: every dot has a partner.`;
  return `${t} is ${tensOnes(t)}. ${t} is ${odd ? "odd" : "even"}. The tens are all pairs. ${ones}`;
};

/** Round 4, item 22: one tens stick (blue, the tens color from the place-value labs) for each ten. */
// Narrow, so 5 terms up to 99 fit an iPad picture (Still has no scaling): 9 sticks are 43 px.
const STICK = 3;
const STICK_GAP = 2;
/** The ones of a term from 10, as smaller pairs (10 px dots). */
const smallPairsW = (n: number) => (n <= 0 ? 0 : (Math.ceil(n / 2) - 1) * 13 + 10);
const sticksW = (k: number) => (k <= 0 ? 0 : k * (STICK + STICK_GAP) - STICK_GAP);
function TensSticks({ k }: { k: number }) {
  return (
    <div style={{ display: "flex", gap: STICK_GAP }}>
      {range(1, k).map((i) => (
        <div key={i} style={{ width: STICK, height: 32, background: BLUE, borderRadius: 2 }} />
      ))}
    </div>
  );
}
/** A term's picture: its tens sticks, then its ones as pairs. */
const termW = (t: number) => (t < 10 ? pairsW(t) : sticksW(tensOf(t)) + (onesOf(t) ? 6 + smallPairsW(onesOf(t)) : 0));
function TermDots({ t }: { t: number }) {
  if (t < 10) return <Pairs n={t} />;
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", height: 32 }}>
      <TensSticks k={tensOf(t)} />
      {onesOf(t) > 0 && <Pairs n={onesOf(t)} small />}
    </div>
  );
}

/**
 * A list of terms, each with its pairs picture, then "odd" / "even" under it. Round 1, C1-13: a term
 * past 9 shows its ONES as pairs (the tens are all pairs), so a column is at most about 96 px and the
 * picture stays readable. `teach` (E1-06): first name the rule and the terms ("Each number we get is a
 * term. 1 is the 1st term."). `end`: the last caption (default: "The rule never said odd or even.").
 */
export function dotsFrames(terms: number[], o: { rule?: string; teach?: boolean; end?: string } = {}): { frames: Frame[]; at: { start: number; named?: number; terms: number[]; never: number } } {
  // Round 4, item 22: a term from 10 shows its tens sticks and its ones ("1 ten, 0 ones"); item 15:
  // each term's place ("1st", "2nd", …) small and grey under it.
  const colW = Math.max(72, ...terms.map((t) => Math.max(termW(t) + 8, t >= 10 ? 100 : 0)));
  const W = Math.max(420, terms.length * colW + 20);
  const sc = new Scene(W, 142);
  terms.forEach((t, i) => {
    const cx = 10 + colW * i + colW / 2;
    sc.txt(`t${i}`, cx, 4, <b style={{ fontSize: 22 }}>{t}</b>, { w: colW, hide: true });
    sc.txt(`d${i}`, cx, 36, <TermDots t={t} />, { w: Math.max(14, termW(t)), hide: true });
    if (t >= 10) sc.txt(`u${i}`, cx, 70, <span style={{ color: palette.muted }}>{tensOnes(t)}</span>, { w: colW, hide: true, size: 13 });
    sc.txt(`o${i}`, cx, 90, t % 2 ? <Or>odd</Or> : <Bl>even</Bl>, { w: colW, hide: true, size: 17 });
    sc.txt(`p${i}`, cx, 118, <span style={{ color: palette.muted }}>{ordinal(i + 1)}</span>, { w: colW, hide: true, size: 13 });
  });
  let start: number;
  let named: number | undefined;
  if (o.teach && o.rule) {
    terms.forEach((_, i) => sc.set(`t${i}`, { hide: false }).set(`p${i}`, { hide: false }));
    start = sc.snap(`${o.rule} This is the rule. Each number we get is a term.`, { beats: 2.6 });
    named = sc.snap(`${terms[0]} is the 1st term. ${terms[1]} is the 2nd term. The terms make a pattern.`, { beats: 2.6 });
  } else start = sc.snap(o.rule ? `${o.rule} Show each number as pairs.` : "Show each number as pairs.");
  const at: number[] = [];
  terms.forEach((t, i) => {
    sc.set(`t${i}`, { hide: false }).set(`d${i}`, { hide: false }).set(`o${i}`, { hide: false }).set(`p${i}`, { hide: false });
    if (sc.has(`u${i}`)) sc.set(`u${i}`, { hide: false });
    at.push(sc.snap(termSay(t), { beats: 1.8 }));
  });
  const never = sc.snap(o.end ?? `The terms go ${terms.map((t) => (t % 2 ? "odd" : "even")).join(", ")}. The rule never said odd or even.`, { beats: 2.6 });
  return { frames: sc.frames, at: { start, named, terms: at, never } };
}

/**
 * Round 4, item 16 (rule D4, a step-up before a far jump): the terms up to the `known`th, a blurred
 * next term, then a "?" box at the asked place, with a curved "+step" arrow over each jump. The
 * frames then fill in the blurred term and the asked one (help only).
 */
export function farFrames(terms: number[], known: number, ask: number, step: number): { frames: Frame[]; at: { start: number; fill: number[] } } {
  const colW = 84;
  const W = Math.max(420, ask * colW + 20);
  const sc = new Scene(W, 120);
  const sign = step > 0 ? `+${step}` : `−${-step}`;
  for (let i = 0; i < ask; i++) {
    const cx = 10 + colW * i + colW / 2;
    const known_ = i < known;
    const last = i === ask - 1;
    const box = last ? (
      <div style={{ width: 52, height: 36, border: `2px solid ${VIOLET}`, borderRadius: 8, color: VIOLET, fontWeight: 800, fontSize: 22, lineHeight: "32px" }}>?</div>
    ) : known_ ? (
      <b style={{ fontSize: 22 }}>{terms[i]}</b>
    ) : (
      <b style={{ fontSize: 22, filter: "blur(5px)", color: palette.muted }} aria-label="a hidden term">{terms[i]}</b>
    );
    sc.txt(`t${i}`, cx, 40, box, { w: colW });
    sc.txt(`p${i}`, cx, 92, <span style={{ color: palette.muted }}>{ordinal(i + 1)}</span>, { w: colW, size: 13 });
    if (i >= known) {
      sc.txt(
        `a${i}`,
        cx - colW / 2,
        2,
        <svg width={colW} height={34} aria-hidden="true" style={{ display: "block" }}>
          <path d={`M 10 30 Q ${colW / 2} -6 ${colW - 10} 30`} fill="none" stroke={ORANGE} strokeWidth={2.5} />
          <path d={`M ${colW - 16} 24 L ${colW - 10} 30 L ${colW - 8} 22`} fill="none" stroke={ORANGE} strokeWidth={2.5} />
          <text x={colW / 2} y={14} textAnchor="middle" fontSize={14} fontWeight={800} fill={ORANGE}>{sign}</text>
        </svg>,
        { w: colW }
      );
    }
  }
  const start = sc.snap(`The ${ordinal(known)} term is ${terms[known - 1]}. ${step > 0 ? "Add" : "Subtract"} ${Math.abs(step)} for each jump to the ${ordinal(ask)} term.`, { beats: 2.4 });
  const fill: number[] = [];
  for (let i = known; i < ask; i++) {
    sc.set(`t${i}`, { node: <b style={{ fontSize: 22, color: i === ask - 1 ? VIOLET : undefined }}>{terms[i]}</b> });
    fill.push(sc.snap(`${terms[i - 1]} ${step > 0 ? "+" : "−"} ${Math.abs(step)} = ${terms[i]}. The ${ordinal(i + 1)} term is ${terms[i]}.`, { beats: 2 }));
  }
  return { frames: sc.frames, at: { start, fill } };
}

/** a + b with the pairs picture: the dots with no partner join up (odd + odd = even). */
/**
 * a + b with the pairs picture: the dots with no partner join up (odd + odd = even). Round 1, C1-03:
 * the join frame writes "a + b = ?" (the sum comes on the next frame), so a replay never shows it.
 * `ones` (C1-27): a and b are the ones digits of bigger numbers, labeled "The ones: 2 is even."
 */
export function sumFrames(a: number, b: number, o: { ones?: boolean; full?: [number, number] } = {}): { frames: Frame[]; at: { start: number; join: number; rule: number } } {
  const W = Math.max(440, pairsW(a + b) + 60);
  const sc = new Scene(W, 132);
  const kind = (v: number) => (v % 2 ? "odd" : "even");
  const lw = o.ones ? 200 : 160;
  sc.txt("a", W / 4, 8, <Pairs n={a} />, { w: pairsW(a) });
  sc.txt("b", (3 * W) / 4, 8, <Pairs n={b} />, { w: pairsW(b) });
  sc.txt("la", W / 4, 46, <>{o.ones ? "The ones: " : ""}{a} is {kind(a)}</>, { w: lw, size: 16 });
  sc.txt("lb", (3 * W) / 4, 46, <>{o.ones ? "The ones: " : ""}{b} is {kind(b)}</>, { w: lw, size: 16 });
  sc.txt("sum", W / 2, 76, <Pairs n={a + b} />, { w: pairsW(a + b), hide: true });
  sc.txt("eq", W / 2, 108, "", { w: W - 20, size: 17 });
  // Round 2, E2-09: in `ones` mode the captions say "the ones" and end on the real sum's kind.
  const start = sc.snap(o.ones ? `Look at the ones: ${a} and ${b}. Is the sum odd or even?` : `${a} + ${b}. Is the sum odd or even?`);
  sc.set("sum", { hide: false });
  sc.set("eq", { node: o.ones ? <>The ones: {a} and {b}</> : <>{a} + {b} = ?</> });
  const lone = a % 2 + (b % 2);
  const join = sc.snap(lone === 2 ? "Put them together. The two dots with no partner make a pair." : lone === 1 ? "Put them together. One dot still has no partner." : "Put them together. Every dot still has a partner.", { beats: 2.2 });
  sc.set("eq", { node: <>{kind(a)} + {kind(b)} = <Vi>{kind(a + b)}</Vi></> });
  const rule = sc.snap(o.ones && o.full ? `${kind(a)} + ${kind(b)} = ${kind(a + b)}. So ${o.full[0]} + ${o.full[1]} is ${kind(a + b)}.` : `${kind(a)} + ${kind(b)} = ${kind(a + b)}. ${a} + ${b} = ${a + b}.`, { beats: 2.2 });
  return { frames: sc.frames, at: { start, join, rule } };
}

// ============================================================================
// A growing shape and its table (15B)
// ============================================================================

/** Stage s of a shape: a column of `a` tiles (blue), then one column of `b` new tiles (orange) per stage. */
function Tiles({ a, b, s }: { a: number; b: number; s: number }) {
  const T = 14;
  const cols = [a, ...range(2, s).map(() => b)];
  return (
    <div style={{ display: "flex", gap: 2, alignItems: "flex-end" }}>
      {cols.map((h, c) => (
        <div key={c} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {range(1, h).map((i) => (
            <div key={i} style={{ width: T, height: T, background: c === 0 ? BLUE : ORANGE, borderRadius: 2 }} />
          ))}
        </div>
      ))}
    </div>
  );
}

export interface TilesAt {
  start: number;
  stages: number[];
  /** The table to the last stage drawn (no Stage 10 column; round 4, item 17). */
  table: number;
  /** The next stage added to the table (the step-up, round 4, item 18). */
  next: number;
  /** The Stage 10 column with "?" (it appears with its own question). */
  askFar: number;
  /** "Stage 10 is Stage 1 plus 9 more stages." (start = step: "10 groups of b"). */
  more: number;
  far: number;
}

/**
 * Stages 1 to `show` of a growing shape, then the table, the next stage, the Stage 10 column, and
 * Stage 10 = a + 9 × b (round 4, item 20: when a = b, Stage 10 = 10 × b).
 */
export function tilesFrames(a: number, b: number, show = 4, far = 10): { frames: Frame[]; at: TilesAt } {
  const colW = Math.max(84, (show + 1) * 16 + 20);
  const W = Math.max(480, show * colW + 40);
  const tallest = Math.max(a, b) * 16;
  const H = tallest + 140;
  const sc = new Scene(W, H);
  for (let s = 1; s <= show; s++) {
    const cx = 20 + colW * (s - 1) + colW / 2;
    sc.txt(`s${s}`, cx, 6 + tallest - Math.max(a, b) * 16, <Tiles a={a} b={b} s={s} />, { w: colW - 10, hide: true });
    sc.txt(`n${s}`, cx, tallest + 14, <>Stage {s}</>, { w: colW, size: 14, hide: true });
  }
  const same = a === b;
  const table = (k: number, ask?: boolean) => (
    <table style={{ borderCollapse: "collapse", fontSize: 16 }}>
      <tbody>
        <tr>
          <th style={{ padding: "2px 8px", textAlign: "left" }}>Stage</th>
          {range(1, k).map((s) => (
            <td key={s} style={{ padding: "2px 10px", border: `1px solid ${palette.muted}` }}>{s}</td>
          ))}
          {ask && <td style={{ padding: "2px 10px", border: `1px solid ${palette.muted}` }}>{far}</td>}
        </tr>
        <tr>
          <th style={{ padding: "2px 8px", textAlign: "left" }}>Tiles</th>
          {range(1, k).map((s) => (
            <td key={s} style={{ padding: "2px 10px", border: `1px solid ${palette.muted}`, fontWeight: 800 }}>{stageOf(a, b, s)}</td>
          ))}
          {ask && <td style={{ padding: "2px 10px", border: `2px solid ${VIOLET}`, fontWeight: 800, color: VIOLET }}>?</td>}
        </tr>
      </tbody>
    </table>
  );
  sc.txt("tab", W / 2, tallest + 40, "", { w: W - 20 });
  sc.txt("eq", W / 2, H - 34, "", { w: W - 20, size: 18 });
  const at: Partial<TilesAt> = { stages: [] };
  at.start = sc.snap(`A shape grows. Stage 1 has ${a} tiles. Each stage adds ${b} tiles.`);
  for (let s = 1; s <= show; s++) {
    sc.set(`s${s}`, { hide: false }).set(`n${s}`, { hide: false });
    sc.set("tab", { node: table(s) });
    at.stages!.push(sc.snap(s === 1 ? `Stage 1: ${a} tiles.` : `Stage ${s}: ${b} more. ${stageOf(a, b, s)} tiles.`, { beats: 1.6 }));
  }
  sc.set("tab", { node: table(show) });
  at.table = sc.snap(`The table goes ${range(1, show).map((s) => stageOf(a, b, s)).join(", ")}. Add ${b} each time.`, { beats: 2.2 });
  sc.set("tab", { node: table(show + 1) });
  at.next = sc.snap(`Stage ${show + 1}: ${stageOf(a, b, show)} + ${b} = ${stageOf(a, b, show + 1)} tiles.`, { beats: 2 });
  sc.set("tab", { node: table(show + 1, true) });
  at.askFar = sc.snap(`How many tiles are in Stage ${far}?`, { beats: 1.6 });
  if (same) {
    sc.set("eq", { node: <>Stage {far} is {far} groups of <Or>{b}</Or>.</> });
    at.more = sc.snap(`Stage 1 is ${b} tiles, and each stage adds ${b}. So Stage ${far} is ${far} groups of ${b}.`, { beats: 3 });
    sc.set("eq", { node: <>Stage {far} = <Or>{far} × {b}</Or> = <Vi>{stageOf(a, b, far)}</Vi></> });
    at.far = sc.snap(`Stage ${far} = ${far} × ${b} = ${stageOf(a, b, far)}.`, { beats: 2.6 });
  } else {
    sc.set("eq", { node: <>Stage {far} is Stage 1 plus <Or>{far - 1}</Or> more stages.</> });
    at.more = sc.snap(`Stage ${far} is Stage 1 plus ${far - 1} more stages.`, { beats: 2.4 });
    sc.set("eq", { node: <>Stage {far} = <Bl>{a}</Bl> + <Or>{far - 1} × {b}</Or> = <Vi>{stageOf(a, b, far)}</Vi></> });
    // Round 1, E1-16: no "adds" as a noun.
    at.far = sc.snap(`Stage ${far} is Stage 1, then ${far - 1} more groups of ${b}. ${a} + ${far - 1} × ${b} = ${stageOf(a, b, far)}.`, { beats: 3 });
  }
  return { frames: sc.frames, at: at as TilesAt };
}

/**
 * Round 4, item 19 ("Want to see how 3 + 9 × 2 works?"): the table built row by row. Stage 1: 3 =
 * 3 + 0 × 2; Stage 2: 3 + 2 = 3 + 1 × 2; … The added numbers are orange and turn into "× 2".
 */
export function buildFrames(a: number, b: number, far = 10): { frames: Frame[]; at: { start: number; rows: number[]; end: number } } {
  const ROWS = 4;
  const sc = new Scene(560, 40 + (ROWS + 2) * 34);
  const adds = (k: number) => range(1, k).map((i) => <Or key={i}> + {b}</Or>);
  const row = (s: number) => (
    <div style={{ width: 540, textAlign: "left", fontSize: 19 }}>
      <span style={{ display: "inline-block", minWidth: 96, color: palette.muted }}>Stage {s}:</span>
      <Bl>{a}</Bl>
      {adds(s - 1)} = <Bl>{a}</Bl> + <Or>{s - 1} × {b}</Or>
    </div>
  );
  for (let s = 1; s <= ROWS; s++) sc.txt(`r${s}`, 280, 8 + (s - 1) * 34, row(s), { w: 540, hide: true });
  sc.txt("dots", 280, 8 + ROWS * 34, <div style={{ width: 540, textAlign: "left", fontSize: 19, color: palette.muted }}>and so on</div>, { w: 540, hide: true });
  sc.txt(
    "far",
    280,
    8 + (ROWS + 1) * 34,
    <div style={{ width: 540, textAlign: "left", fontSize: 19, fontWeight: 700 }}>
      <span style={{ display: "inline-block", minWidth: 96 }}>Stage {far}:</span>
      <Bl>{a}</Bl> + <Or>{far - 1} × {b}</Or> = <Vi>{stageOf(a, b, far)}</Vi>
    </div>,
    { w: 540, hide: true }
  );
  const start = sc.snap(`Build the table one row at a time. Each stage adds ${b} more.`);
  const rows: number[] = [];
  for (let s = 1; s <= ROWS; s++) {
    sc.set(`r${s}`, { hide: false });
    rows.push(sc.snap(s === 1 ? `Stage 1: ${a}. That is ${a} plus 0 groups of ${b}.` : `Stage ${s}: ${a}, then ${s - 1} more ${b}s. That is ${a} + ${s - 1} × ${b}.`, { beats: 2.2 }));
  }
  sc.set("dots", { hide: false }).set("far", { hide: false });
  const end = sc.snap(`Stage ${far}: ${a}, then ${far - 1} more ${b}s. That is ${a} + ${far - 1} × ${b} = ${stageOf(a, b, far)}.`, { beats: 3 });
  return { frames: sc.frames, at: { start, rows, end } };
}

// ============================================================================
// A few written lines, one per step (Unit 3 Watch: 1 and 2)
// ============================================================================

/** Lines of text that come in one at a time, each read aloud. */
export function textFrames(title: string, lines: { node: ReactNode; say: string }[], o: { lead?: ReactNode } = {}): { frames: Frame[]; at: { start: number; lines: number[] } } {
  // Round 3, C3-09: an optional `lead` line shows from the first frame ("1 = 1 × ?   2 = 1 × ?"), so the
  // ask picture is not empty under its title.
  const top = o.lead ? 40 : 0;
  const sc = new Scene(520, 30 + top + lines.length * 34);
  if (o.lead) sc.txt("lead", 260, 8, <div style={{ width: 500, textAlign: "left", fontSize: 20, fontWeight: 700 }}>{o.lead}</div>, { w: 500 });
  lines.forEach((l, i) => sc.txt(`t${i}`, 260, 8 + top + i * 34, <div style={{ width: 500, textAlign: "left", fontSize: 18 }}>{l.node}</div>, { w: 500, hide: true }));
  const start = sc.snap(title);
  const at: number[] = [];
  lines.forEach((l, i) => {
    sc.set(`t${i}`, { hide: false });
    at.push(sc.snap(l.say, { beats: 2.2 }));
  });
  return { frames: sc.frames, at: { start, lines: at } };
}
