import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { BLUE, GREEN, GREEN_SOFT, ORANGE, VIOLET } from "../../../shared/anim/placeColors";
import { palette } from "../../../shared/lib/palette";
import { reducedMotion } from "../../../shared/anim/timing";
import { pv, type PvTone } from "../../../shared/components/placeWords";
import { roundPlan, type RoundPlan } from "../logic";
import type { Frame } from "../../../shared/anim/StepCheck";

/*
 * Units 1-2: rounding on a number line, step by step (approved mockup
 * 2026-12-05, `rLine` / `rSteps`). Evenly spaced ticks, every tick labeled
 * (decision 13; strand note "scales stay even": no gaps after 5). The two tens
 * (or hundreds) start as dashed "?" boxes and fill in when the picture finds
 * them. Steps: find the number, the two tens, the middle, which side of the
 * middle, the two distances (arcs that draw themselves), decide, and the dot
 * slides to the answer and turns violet (one object transforms).
 *
 * Colors (decision 9, as MG5 Place Value / MG5 Extending): to the nearest ten
 * the tens are blue and the distances (ones) orange; to the nearest hundred the
 * hundreds are green and the distances (tens) blue; the answer violet.
 */

const GREY = "#94a3b8";
/** Reduced motion: colors and the arcs change at once (no fades). */
const tr = (t: string) => (reducedMotion() ? "none" : t);
const W = 440;
const X0 = 44;
const X1 = 404;

/** Where each step lands (a Check / Practice / Look here slices by these). */
export interface RoundAt {
  intro: number;
  find: number;
  between: number;
  middle: number;
  side: number;
  arcs: number;
  decide: number;
  slide: number;
  /** "Look at the hundreds digit." (with `digits`): the digit row is drawn; "Did it change?" is asked here. */
  digitsLook?: number;
  /** "The hundreds digit changed too" / "did not change" (with `digits`). */
  digits?: number;
}

function EndBox({ v, known, color, soft, ringed }: { v: number; known: boolean; color: string; soft: string; ringed: boolean }) {
  return (
    <div
      style={{
        minWidth: 48,
        padding: "1px 6px",
        borderRadius: 8,
        border: known ? `3px solid ${color}` : `3px dashed ${GREY}`,
        background: known ? soft : "var(--card, #fff)",
        color: known ? palette.ink : GREY,
        fontSize: 19,
        fontWeight: 800,
        textAlign: "center",
        boxShadow: ringed ? `0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "none",
        transition: tr("border-color .5s ease, background-color .5s ease, box-shadow .4s ease"),
      }}
    >
      {known ? v : "?"}
    </div>
  );
}

function Dot({ n, color }: { n: number; color: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 44 }}>
      <div style={{ height: 22, fontSize: 19, fontWeight: 800, color, lineHeight: "22px", transition: tr("color .5s ease") }}>{n}</div>
      <div style={{ width: 2, height: 21, background: GREY }} />
      <div style={{ width: 18, height: 18, borderRadius: "50%", background: color, transition: tr("background-color .5s ease") }} />
    </div>
  );
}

function MidMark() {
  return <div style={{ width: 0, height: 46, borderLeft: `3px dashed ${palette.muted}` }} />;
}

/** A distance arc that draws itself (its path's dash moves when `drawn` turns on). */
function Arc({ w, h, color, label, drawn, wait = 0 }: { w: number; h: number; color: string; label: number; drawn: boolean; wait?: number }) {
  const H = h + 22;
  return (
    <svg width={w} height={H} style={{ display: "block", overflow: "visible" }} aria-hidden>
      <path
        d={`M 1 ${H} Q ${w / 2} ${22 - h} ${w - 1} ${H}`}
        fill="none"
        pathLength={1}
        strokeDasharray="1 1"
        style={{ stroke: color, strokeWidth: 3, strokeLinecap: "round", strokeDashoffset: drawn ? 0 : 1, transition: tr(`stroke-dashoffset .9s ease ${wait}ms`) }}
      />
      <text x={w / 2} y={16} textAnchor="middle" style={{ fill: color, fontSize: 16, fontWeight: 800, opacity: drawn ? 1 : 0, transition: tr(`opacity .5s ease ${wait + 500}ms`) }}>
        {label}
      </text>
    </svg>
  );
}

interface LineIds {
  pre: string;
  p: RoundPlan;
  X: (v: number) => number;
  Y: number;
  end: { c: string; soft: string; tone: PvTone; word: string };
  dist: { c: string; tone: PvTone };
}

/** Put one number line on the scene (dot hidden, ends "?"). */
function putLine(sc: Scene, pre: string, n: number, unit: 10 | 100, Y: number): LineIds {
  const p = roundPlan(n, unit);
  const X = (v: number) => X0 + ((v - p.lo) / unit) * (X1 - X0);
  const end = unit === 10 ? { c: BLUE, soft: "var(--qa-soft, #dbe5fd)", tone: "a" as PvTone, word: "ten" } : { c: GREEN, soft: GREEN_SOFT, tone: "h" as PvTone, word: "hundred" };
  const dist = unit === 10 ? { c: ORANGE, tone: "b" as PvTone } : { c: BLUE, tone: "a" as PvTone };
  sc.put({ id: `${pre}ax`, k: "line", x: X0 - 18, y: Y, w: X1 - X0 + 36 });
  const st = unit / 10;
  for (let v = p.lo; v <= p.hi; v += st) {
    const isEnd = v === p.lo || v === p.hi;
    sc.put({ id: `${pre}t${v}`, k: "tick", x: X(v) - 1, y: isEnd ? Y - 12 : Y - 7, h: isEnd ? 52 : 17 });
    if (!isEnd) sc.txt(`${pre}l${v}`, X(v), Y + 16, <span style={{ color: palette.muted }}>{v}</span>, { size: unit === 10 && v < 100 ? 15 : 13, w: 34 });
  }
  for (const v of [p.lo, p.hi]) sc.txt(`${pre}e${v}`, X(v), Y + 40, <EndBox v={v} known={false} color={end.c} soft={end.soft} ringed={false} />, { w: 64 });
  sc.txt(`${pre}m`, X(p.mid), Y - 34, <MidMark />, { hide: true, w: 6 });
  sc.txt(`${pre}mt`, X(p.mid), Y + 44, <i style={{ color: palette.muted, fontWeight: 600 }}>middle</i>, { size: 14, hide: true, w: 60 });
  for (const v of [p.lo, p.hi]) {
    const d = Math.abs(v - n);
    const h = 12 + (28 * d) / unit;
    const w = Math.abs(X(v) - X(n));
    sc.txt(`${pre}a${v}`, (X(v) + X(n)) / 2, Y - 2 - (h + 22), <Arc w={w} h={h} color={dist.c} label={d} drawn={false} />, { w, hide: true });
  }
  sc.txt(`${pre}d`, X(n), Y - 80, <Dot n={n} color={palette.ink} />, { hide: true, w: 44 });
  return { pre, p, X, Y, end, dist };
}

const fill = (sc: Scene, L: LineIds, ringed?: number) => {
  for (const v of [L.p.lo, L.p.hi]) sc.set(`${L.pre}e${v}`, { node: <EndBox v={v} known color={L.end.c} soft={L.end.soft} ringed={v === ringed} /> });
};

const nums = (map: Record<number, PvTone>) => map;

export interface RoundOpts {
  /** A Check / Practice picture: the dot is already on the line in the first frame. */
  check?: boolean;
  /** Add the "hundreds digit changed" step (Across a hundred). */
  digits?: boolean;
  /** Extra words after "n rounds to R." */
  slideMore?: string;
  /** Words before "n is between …" (two-line scene). */
  lead?: string;
}

/** The steps on one line; returns where each lands. */
function roundSteps(sc: Scene, L: LineIds, o: RoundOpts & { skipIntro?: boolean; noArcs?: boolean }): RoundAt {
  const { p, pre } = L;
  const { n, lo, hi, mid, R } = p;
  const at: Partial<RoundAt> = {};
  const w = L.end.word;
  const endT = L.end.tone;
  const dT = L.dist.tone;
  if (!o.skipIntro) {
    if (o.check) sc.set(`${pre}d`, { hide: false, y: L.Y - 50 });
    at.intro = sc.snap(o.check ? `Round ${n} to the nearest ${w}.` : `Round ${n} to the nearest ${w}. Which ${w} is closer to ${n}?`, { beats: 2 });
    sc.set(`${pre}d`, { hide: false, y: L.Y - 50 });
    at.find = sc.snap(`Find ${n} on the number line.`);
  } else {
    at.intro = at.find = sc.frames.length - 1;
  }
  fill(sc, L);
  at.between = sc.snap(pv(`${o.lead ?? ""}${n} is between ${lo} and ${hi}.`, { nums: nums({ [lo]: endT, [hi]: endT }) }), { work: pv(`between ${lo} and ${hi}`, { nums: { [lo]: endT, [hi]: endT } }) });
  sc.set(`${pre}m`, { hide: false }).set(`${pre}mt`, { hide: false });
  at.middle = sc.snap(`The middle is ${mid}.`);
  const sideLine =
    p.side === "past" ? `${n} is past the middle.` : p.side === "middle" ? `${n} is right in the middle.` : p.justBefore ? `${n} is just before the middle. It is not past it.` : `${n} is before the middle.`;
  at.side = sc.snap(sideLine);
  if (!o.noArcs) {
    const near = n >= mid ? hi : lo;
    const far = near === hi ? lo : hi;
    const dn = Math.abs(near - n);
    const df = Math.abs(far - n);
    sc.set(`${pre}a${near}`, { hide: false, node: <Arc w={Math.abs(L.X(near) - L.X(n))} h={12 + (28 * dn) / p.unit} color={L.dist.c} label={dn} drawn /> });
    sc.set(`${pre}a${far}`, { hide: false, node: <Arc w={Math.abs(L.X(far) - L.X(n))} h={12 + (28 * df) / p.unit} color={L.dist.c} label={df} drawn wait={1400} /> });
    at.arcs = sc.snap(pv(`${n} is ${dn} away from ${near}. It is ${df} away from ${far}.`, { nums: { [dn]: dT, [df]: dT, [near]: endT, [far]: endT } }), {
      speak: `${n} is ${dn} away from ${near}. It is ${df} away from ${far}.`,
    });
    fill(sc, L, R);
    at.decide = sc.snap(
      n === mid
        ? "Same distance. In the middle, we round up."
        : pv(`${Math.min(dn, df)} is less than ${Math.max(dn, df)}. ${n} is closer to ${R}.`, { nums: { [Math.min(dn, df)]: dT, [Math.max(dn, df)]: dT, [R]: "c" } })
    );
    sc.set(`${pre}a${lo}`, { hide: true }).set(`${pre}a${hi}`, { hide: true });
  } else {
    fill(sc, L, R);
    at.arcs = at.decide = sc.frames.length - 1;
  }
  sc.set(`${pre}d`, { x: L.X(R), node: <Dot n={n} color={VIOLET} /> });
  at.slide = sc.snap(pv(`${o.lead ?? ""}${n} rounds to ${R}.${o.slideMore ?? ""}`, { nums: { [R]: "c" } }), { work: pv(`${n} rounds to ${R}`, { nums: { [R]: "c" } }) });
  return at as RoundAt;
}

/** The number with its hundreds digit boxed (Across a hundred). */
function DigitRow({ n, R, ring }: { n: number; R: number; ring: boolean }) {
  const box = (s: string): ReactNode => (
    <span style={{ display: "inline-flex", alignItems: "baseline" }}>
      <span style={{ color: GREEN, padding: "0 3px", borderRadius: 6, boxShadow: ring ? `0 0 0 3px ${VIOLET}` : "none", transition: tr("box-shadow .4s ease") }}>{s[0]}</span>
      <span style={{ color: BLUE }}>{s[1]}</span>
      <span style={{ color: ORANGE }}>{s[2]}</span>
    </span>
  );
  const sn = String(n).padStart(3, "0");
  const sr = String(R).padStart(3, "0");
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "baseline", fontSize: 26, fontWeight: 800 }}>
      {box(sn)}
      <span style={{ fontSize: 16, color: palette.muted }}>rounds to</span>
      {box(sr)}
    </div>
  );
}

/** One number rounded on one line (the Watch examples, the Check pictures, Practice). */
export function roundFrames(n: number, unit: 10 | 100, o: RoundOpts = {}): { frames: Frame[]; at: RoundAt; p: RoundPlan } {
  const Y = 92;
  const sc = new Scene(W, o.digits ? 214 : 176);
  const L = putLine(sc, "", n, unit, Y);
  const at = roundSteps(sc, L, o);
  if (o.digits) {
    const R = L.p.R;
    const h0 = Math.floor(n / 100);
    const h1 = Math.floor(R / 100);
    sc.txt("dg", W / 2, Y + 82, <DigitRow n={n} R={R} ring={false} />, { w: 260 });
    at.digitsLook = sc.snap(pv("Look at the hundreds digit.", { hundreds: "h" }));
    sc.set("dg", { node: <DigitRow n={n} R={R} ring /> });
    // Round 1 (C1-04): the No case (392 → 390) says so, never "changed too: 3 to 3".
    at.digits =
      h0 !== h1
        ? sc.snap(pv(`The hundreds digit changed too: ${h0} to ${h1}.`, { nums: { [h0]: "h", [h1]: "h" } }), { work: pv(`hundreds digit ${h0} to ${h1}`, { nums: { [h0]: "h", [h1]: "h" } }) })
        : sc.snap(pv(`The hundreds digit did not change. It is ${h0} in both.`, { nums: { [h0]: "h" } }), { work: pv(`hundreds digit stays ${h0}`, { nums: { [h0]: "h" } }) });
  }
  return { frames: sc.frames, at, p: L.p };
}

export interface TwoWayAt {
  find: number;
  ten: RoundAt;
  hundred: RoundAt;
  end: number;
}

/** The same number rounded two ways: nearest ten (top line), then nearest hundred (bottom line). */
export function twoWayFrames(n: number, first: "ten" | "hundred" = "ten"): { frames: Frame[]; at: TwoWayAt } {
  const sc = new Scene(W, 360);
  sc.txt("tt1", 110, 6, <span style={{ color: BLUE }}>To the nearest ten</span>, { size: 17, w: 200 });
  sc.txt("tt2", 124, 186, <span style={{ color: GREEN }}>To the nearest hundred</span>, { size: 17, w: 230 });
  const A = putLine(sc, "p", n, 10, 92);
  const B = putLine(sc, "q", n, 100, 272);
  sc.snap(`Round ${n} two ways.`, { beats: 2 });
  sc.set("pd", { hide: false, y: 92 - 50 }).set("qd", { hide: false, y: 272 - 50 });
  const find = sc.snap(`Find ${n} on both lines.`);
  // Practice asks the two roundings in a random order; the frames follow that order (a Show me never shows the next answer).
  const doTen = () => roundSteps(sc, A, { skipIntro: true, noArcs: true, lead: "To the nearest ten: " });
  const doHundred = () => roundSteps(sc, B, { skipIntro: true, noArcs: true, lead: "To the nearest hundred: " });
  let ten: RoundAt;
  let hundred: RoundAt;
  if (first === "ten") {
    ten = doTen();
    hundred = doHundred();
  } else {
    hundred = doHundred();
    ten = doTen();
  }
  const end = sc.snap(pv(`Same number, two answers: ${A.p.R} and ${B.p.R}. Read the question: ten or hundred?`, { nums: { [A.p.R]: "c", [B.p.R]: "c" } }));
  return { frames: sc.frames, at: { find, ten, hundred, end } };
}
