import { useState, type ReactNode } from "react";
import type { Pt } from "../../../shared/anim/GeoNodes";
import type { Frame, Piece } from "../../../shared/anim/BlockFramePlayer";
import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { frameStageSize } from "../../../shared/anim/StepFramePlayer";
import { GeoPlay } from "../../../shared/anim/GeoCheck";
import type { PicPlan } from "../../../shared/anim/GeoCheck";
import { pointing, type VisualHelp } from "../../../shared/engine/types";
import { VIOLET, unitv } from "./kit";

/*
 * The corner checker as a TOOL (round 1, C1-01, lead call 2026-12-17): on a
 * Practice ask picture and on every Test picture of an angle, the student can
 * tap a corner to lay the checker card in it (tap again to take it off). The
 * card only shows: no ✓ / ✗, nothing is answered for the student. The other
 * ray lands inside the card (acute), on its edge (right) or outside (obtuse).
 *
 * Round 2 (C2-06): the side strip is a tool too. Tap a side to lay a strip as
 * long as side AB along it; the strip shows, nothing is answered.
 *
 * `picSteps` is this lab's geoSteps: each step may carry `spots` (the ask
 * picture gets the checker tool), `sides` (the strip tool), `toolOnHint` (the
 * tool stays on the hint picture after a miss, round 2, C2-03) and
 * `playOnWrong` (a wrong Yes / No tap plays the step's show-it, the
 * two-button wrong-tap rule, C1-11).
 */

/** One corner the checker can be laid in: vertex V, one card edge along V→along, on the side of V→toward. */
export interface Spot {
  V: Pt;
  along: Pt;
  toward: Pt;
  size: number;
}

/** One side the strip can be laid on: from corner a toward corner b, outside the shape (away from `inside`). */
export interface SideSpot {
  a: Pt;
  b: Pt;
  inside: Pt;
}

/** The card's 4 corners. */
export function cardPoly(V: Pt, along: Pt, toward: Pt, size: number): Pt[] {
  const u = unitv(V, along);
  let n: Pt = [-u[1], u[0]];
  if (n[0] * (toward[0] - V[0]) + n[1] * (toward[1] - V[1]) < 0) n = [-n[0], -n[1]];
  return [V, [V[0] + u[0] * size, V[1] + u[1] * size], [V[0] + (u[0] + n[0]) * size, V[1] + (u[1] + n[1]) * size], [V[0] + n[0] * size, V[1] + n[1] * size]];
}

/** Spots for every corner of a polygon (card size: about half the shorter side, at most `max`). */
export function cornerSpots(pts: Pt[], max = 44): Spot[] {
  return pts.map((V, i) => {
    const a = pts[(i + 1) % pts.length];
    const b = pts[(i - 1 + pts.length) % pts.length];
    const short = Math.min(Math.hypot(a[0] - V[0], a[1] - V[1]), Math.hypot(b[0] - V[0], b[1] - V[1]));
    return { V, along: a, toward: b, size: Math.max(18, Math.min(max, short * 0.55)) };
  });
}

/** Side spots for every side of a polygon (the strip is laid outside the shape). */
export function sideSpots(pts: Pt[]): SideSpot[] {
  const c: Pt = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  return pts.map((a, i) => ({ a, b: pts[(i + 1) % pts.length], inside: c }));
}

/** Round 3 (C3-04): tap circles at least this far apart (center to center), so two 44 px targets never overlap. */
export const TAP_GAP = 44;
/** The smallest distance between two tap circles' centers (corner circles and, when the side strip is on, side circles). */
export function tapGap(spots: Spot[], sides: SideSpot[] = []): number {
  const c = [...tapCircles(spots, sides).map((x) => x.c), ...sides.map(sideTap)];
  let m = Infinity;
  c.forEach((a, i) => c.forEach((b, j) => {
    if (j > i) m = Math.min(m, Math.hypot(a[0] - b[0], a[1] - b[1]));
  }));
  return m;
}
/** The tap targets of a picture: corner spots only, or corner spots and side spots (the side strip tool). */
export type Taps = Spot[] | { spots: Spot[]; sides: SideSpot[] };
/** Draw again until every tap circle on the picture is TAP_GAP apart (round 3, C3-04; C2-15 thin shapes; side circles count too). */
export function fitTaps<T>(make: () => T, taps: (t: T) => Taps, tries = 400): T {
  const gap = (t: T) => {
    const x = taps(t);
    return Array.isArray(x) ? tapGap(x) : tapGap(x.spots, x.sides);
  };
  let t = make();
  for (let k = 0; k < tries && gap(t) < TAP_GAP; k++) t = make();
  return t;
}

const R_MAX = 29;
/** Smallest tap circle: a 44 px target (round 2, C2-15). */
const R_MIN = 22;

/**
 * Round 2 (C2-15): where each tap circle sits (just inside the angle, away
 * from the corner letters) and how big it is. Circles shrink, down to a 44 px
 * target, so neighbouring corners on a thin or small shape do not overlap.
 */
export function tapCircles(spots: Spot[], sides: SideSpot[] = []): { c: Pt; r: number }[] {
  const at = spots.map((s) => {
    const poly = cardPoly(s.V, s.along, s.toward, s.size);
    return [(poly[2][0] - s.V[0]) * 0.28 + s.V[0], (poly[2][1] - s.V[1]) * 0.28 + s.V[1]] as Pt;
  });
  return at.map((c, i) => {
    let near = Infinity;
    at.forEach((d, j) => {
      if (j !== i) near = Math.min(near, Math.hypot(d[0] - c[0], d[1] - c[1]));
    });
    // A side circle (R_MIN) is a neighbour too (round 3, C3-04): leave it its room.
    let nearSide = Infinity;
    sides.forEach((sd) => {
      const t = sideTap(sd);
      nearSide = Math.min(nearSide, Math.hypot(t[0] - c[0], t[1] - c[1]));
    });
    return { c, r: Math.max(R_MIN, Math.min(R_MAX, near / 2 - 1, nearSide - R_MIN - 1)) };
  });
}

/** The strip on one side: from a (pushed 12 px outside) along a→b, `len` long. */
export function stripLine(s: SideSpot, len: number): [Pt, Pt] {
  const u = unitv(s.a, s.b);
  let n: Pt = [-u[1], u[0]];
  const m: Pt = [(s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2];
  if (n[0] * (s.inside[0] - m[0]) + n[1] * (s.inside[1] - m[1]) > 0) n = [-n[0], -n[1]];
  const a: Pt = [s.a[0] + n[0] * 12, s.a[1] + n[1] * 12];
  return [a, [a[0] + u[0] * len, a[1] + u[1] * len]];
}

/** The tap target for a side: its middle, a little outside the shape. */
function sideTap(s: SideSpot): Pt {
  const u = unitv(s.a, s.b);
  let n: Pt = [-u[1], u[0]];
  const m: Pt = [(s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2];
  if (n[0] * (s.inside[0] - m[0]) + n[1] * (s.inside[1] - m[1]) > 0) n = [-n[0], -n[1]];
  return [m[0] + n[0] * 10, m[1] + n[1] * 10];
}

const tapStyle = (on: boolean) => ({ fill: "rgba(0,0,0,0.001)", stroke: VIOLET, strokeWidth: on ? 0 : 2, strokeDasharray: "4 4", strokeOpacity: 0.7, pointerEvents: "auto" as const, cursor: "pointer" });

function Layer({ w, h, spots, sides, len, on, flip }: { w: number; h: number; spots: Spot[]; sides: SideSpot[]; len: number; on: boolean[]; flip: (i: number) => void }) {
  const circles = tapCircles(spots, sides);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible", pointerEvents: "none", width: w, height: h, minWidth: w, maxWidth: "none" }} aria-hidden>
      {spots.map((s, i) => {
        const poly = cardPoly(s.V, s.along, s.toward, s.size);
        return (
          <g key={`c${i}`}>
            {on[i] && <polygon points={poly.map((q) => q.map((x) => x.toFixed(1)).join(",")).join(" ")} style={{ fill: VIOLET, fillOpacity: 0.28, stroke: VIOLET, strokeWidth: 2.5, strokeLinejoin: "round" }} />}
            <circle cx={circles[i].c[0]} cy={circles[i].c[1]} r={circles[i].r} data-lasc-spot={i} onClick={() => flip(i)} style={tapStyle(on[i])} />
          </g>
        );
      })}
      {sides.map((s, k) => {
        const i = spots.length + k;
        const [a, b] = stripLine(s, len);
        const t = sideTap(s);
        return (
          <g key={`s${k}`}>
            {on[i] && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: VIOLET, strokeWidth: 8, strokeOpacity: 0.75, strokeLinecap: "butt" }} />}
            <circle cx={t[0]} cy={t[1]} r={R_MIN} data-lasc-side={k} onClick={() => flip(i)} style={tapStyle(on[i])} />
          </g>
        );
      })}
    </svg>
  );
}

function ToolInner({ frames, k, spots, sides, label }: { frames: Frame[]; k: number; spots: Spot[]; sides: SideSpot[]; label: string }) {
  const [on, setOn] = useState<boolean[]>(() => [...spots, ...sides].map(() => false));
  const { width, height } = frameStageSize(frames);
  const f = frames[Math.max(0, Math.min(frames.length - 1, k))];
  const len = sides.length ? Math.hypot(sides[0].b[0] - sides[0].a[0], sides[0].b[1] - sides[0].a[1]) : 0;
  const layer: Piece = {
    id: "__checkerTool",
    k: "txt",
    x: width / 2,
    y: 0,
    w: width,
    node: <Layer w={width} h={height} spots={spots} sides={sides} len={len} on={on} flip={(i) => setOn((o) => o.map((x, j) => (j === i ? !x : x)))} />,
  };
  // Round 3 (C3-05): a picture with both tools says both.
  const tip = sides.length && spots.length ? "Tap a corner for the corner checker. Tap a side for the side strip." : sides.length ? "Tap a side to lay the side strip on it." : "Tap a corner to lay the corner checker in it.";
  return (
    <div className="lasc-tool">
      <StillFrame frames={frames} k={k} pieces={[...(f.pieces as Piece[]), layer]} label={label} />
      <p className="lasc-tool-tip">{tip}</p>
    </div>
  );
}

/** A still picture with the corner checker tool on its corners (or the side strip tool on its sides). */
export function ToolPic({ frames, k, spots = [], sides = [], label = "Picture" }: { frames: Frame[]; k: number; spots?: Spot[]; sides?: SideSpot[]; label?: string }) {
  const sig = [...spots.map((s) => s.V), ...sides.map((s) => s.a)].map((p) => `${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(";") + `#${k}`;
  return <ToolInner key={sig} frames={frames} k={k} spots={spots} sides={sides} label={label} />;
}

export const toolPic = (frames: Frame[], k: number, spots: Spot[], label = "Picture") => <ToolPic frames={frames} k={k} spots={spots} label={label} />;
export const stripPic = (frames: Frame[], k: number, sides: SideSpot[], label = "Picture") => <ToolPic frames={frames} k={k} sides={sides} label={label} />;

export interface PicStep {
  frames: Frame[];
  plan: PicPlan;
  label?: string;
  spots?: Spot[];
  sides?: SideSpot[];
  /** Round 2 (C2-03): after a miss the hint picture keeps the tool (a hint that says "lay the checker" needs it). */
  toolOnHint?: boolean;
  playOnWrong?: boolean;
  wordFirst?: boolean;
}

/**
 * Practice `visual` (this lab's geoSteps). Per step: its frames and plan;
 * `spots` / `sides`: the ask picture carries the checker / strip tool;
 * `toolOnHint`: the hint picture keeps it; `playOnWrong`: a wrong tap on this
 * (Yes / No) step plays the show-it from … to; `wordFirst`: no picture until
 * help.
 */
export function picSteps(list: PicStep[]) {
  let shown = -1;
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, list.length - 1);
    const s = list[i];
    const label = s.label ?? "Picture";
    if (help?.showMe && help.step === i) return <GeoPlay key={`s${i}`} frames={s.frames} from={s.plan.from} to={s.plan.to} />;
    if (done > i || done >= list.length) return <StillFrame frames={s.frames} k={s.plan.done ?? s.plan.to} label={label} />;
    if (s.playOnWrong && help && help.step === i && help.wrong > 0) return <GeoPlay key={`w${i}_${help.wrong}`} frames={s.frames} from={s.plan.from} to={s.plan.to} />;
    const point = pointing(help, i);
    if (point) shown = Math.max(shown, i);
    if (s.wordFirst && shown < i) return null;
    const hasTool = !!(s.spots?.length || s.sides?.length);
    if (hasTool && (!point || s.toolOnHint)) return <ToolPic frames={s.frames} k={point ? (s.plan.hint ?? s.plan.ask) : s.plan.ask} spots={s.spots} sides={s.sides} label={label} />;
    return <StillFrame frames={s.frames} k={point ? (s.plan.hint ?? s.plan.ask) : s.plan.ask} label={label} />;
  };
}
