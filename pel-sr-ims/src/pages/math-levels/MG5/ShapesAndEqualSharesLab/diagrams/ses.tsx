import { useContext, type ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { QA, QB, QC, Frac } from "../../../shared/engine/controls";
import { QH } from "../../../shared/components/colorWords";
import { StepPlay, stepsMs } from "../../../shared/anim/StepFramePlayer";
import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { GeoPace, insideAngles, polyArea, type Pt } from "../../../shared/anim/GeoNodes";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { pointing, type VisualHelp } from "../../../shared/engine/types";
import { RightReplay, useReplayEnd, type CheckMode } from "../../../shared/components/KCheck";
import { reducedMotion } from "../../../shared/anim/timing";
import { shuffle } from "../../../shared/lib/math";

/*
 * MG5 Shapes & Equal Shares: colors, words and picture helpers (built
 * 2026-12-04 from the approved mockup + decisions-2026-12-04.md).
 *
 * Colors (decision 5; words match the picture in Explore, Check and Practice,
 * never in Tests):
 *   - Unit 1: sides ORANGE (tone b), angles VIOLET (tone c), cube faces BLUE
 *     (tone a). Shape names stay plain.
 *   - Unit 2: rows BLUE, columns ORANGE, the total VIOLET.
 *   - Unit 3: each share its own color (blue, orange, green, pink); "a half",
 *     "a third", "a fourth" take the color of the share they name.
 * Pictures are StepFrameKit / GeoNodes frames, so the Watch, the Check
 * show-its and Practice Show me all play the same steps.
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const GREEN = "var(--qh, #16a34a)";
export const PINK = "var(--seas-pink, #db2777)";
export const INK = palette.ink;
export const BLUE_SOFT = palette.aSoft;
export const ORANGE_SOFT = palette.bSoft;
export const VIOLET_SOFT = palette.cSoft;
export const PAPER = "var(--seas-shape, #eef2f7)";
export const RED = "#dc2626";

/** Colored words (Explore / Check / Practice only). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const B = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
export const Pk = ({ children }: { children: ReactNode }) => <span className="seas-pink-text">{children}</span>;

/** A share color and its word component, by share number (0 blue, 1 orange, 2 green, 3 pink). */
export const SHARE_COLORS = [BLUE, ORANGE, GREEN, PINK];
export const ShareWord = ({ k, children }: { k: number; children: ReactNode }) =>
  k === 0 ? <A>{children}</A> : k === 1 ? <B>{children}</B> : k === 2 ? <G>{children}</G> : <Pk>{children}</Pk>;
export const SHARE_COLOR_NAMES = ["blue", "orange", "green", "pink"];

/** Text on the stage. */
export const Say = ({ children, size = 18, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.2 }}>{children}</span>
);

/** The small stacked 1 over 3 beside "a third" (decision 4: the Thirds Watch only; not read aloud). */
export const OneThird = () => (
  <span data-tts-skip aria-hidden style={{ fontSize: 15, marginLeft: 4, verticalAlign: "middle" }}>
    <Frac n={1} d={3} />
  </span>
);

// ---------------------------------------------------------------------------
// Shape names and counts
// ---------------------------------------------------------------------------

export type ShapeName = "triangle" | "quadrilateral" | "pentagon" | "hexagon";
export const SHAPE_NAMES: ShapeName[] = ["triangle", "quadrilateral", "pentagon", "hexagon"];
export const COUNT: Record<ShapeName, number> = { triangle: 3, quadrilateral: 4, pentagon: 5, hexagon: 6 };
export const NAME_OF: Record<number, ShapeName> = { 3: "triangle", 4: "quadrilateral", 5: "pentagon", 6: "hexagon" };

// ---------------------------------------------------------------------------
// Geometry
// ---------------------------------------------------------------------------

/** Scale and move points so the shape fits a size × size box centered on (cx, cy). */
export function fitPts(raw: Pt[], cx: number, cy: number, size: number): Pt[] {
  const xs = raw.map((p) => p[0]);
  const ys = raw.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs);
  const h = Math.max(...ys) - Math.min(...ys);
  const k = size / Math.max(w, h, 1e-6);
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const my = (Math.max(...ys) + Math.min(...ys)) / 2;
  return raw.map((p) => [Math.round((cx + (p[0] - mx) * k) * 10) / 10, Math.round((cy + (p[1] - my) * k) * 10) / 10] as Pt);
}

/** A regular n-gon (unit radius), first corner at `rot` degrees (−90 = top). */
export const regular = (n: number, rot = -90): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = ((rot + (360 / n) * i) * Math.PI) / 180;
    return [Math.cos(a), Math.sin(a)] as Pt;
  });

/** Every side between `lo` and 1 of the longest (sides can be seen and counted). */
function sidesOk(p: Pt[], lo: number): boolean {
  const L = p.map((a, i) => Math.hypot(p[(i + 1) % p.length][0] - a[0], p[(i + 1) % p.length][1] - a[1]));
  return Math.min(...L) >= lo * Math.max(...L);
}

/** Corners that are clearly corners: 35°–150° (or 205°–320° for one that points in). */
function anglesOk(p: Pt[], reflexAllowed: number): boolean {
  const a = insideAngles(p);
  let reflex = 0;
  for (const d of a) {
    if (d > 180) {
      reflex++;
      if (d < 205 || d > 320) return false;
    } else if (d < 35 || d > 150) return false;
  }
  return reflex <= reflexAllowed && (reflexAllowed === 0 || reflex === reflexAllowed);
}

export type Look = "regular" | "lopsided" | "dented";

/**
 * A shape with n corners (unit size, then `fitPts`). "regular": all sides the
 * same; "lopsided": corners at uneven places (no two sides the same look);
 * "dented": one corner pushed in, so its angle points in (n ≥ 4). Built
 * around a center with corners in turn, so it never crosses itself.
 */
export function makeShape(n: number, look: Look, rnd: () => number = Math.random): Pt[] {
  const rot = -90 + rnd() * 360;
  if (look === "regular") return regular(n, rot);
  for (let t = 0; t < 600; t++) {
    const gaps = Array.from({ length: n }, () => 0.6 + rnd() * 0.8);
    const sum = gaps.reduce((a, b) => a + b, 0);
    const dent = look === "dented" ? Math.floor(rnd() * n) : -1;
    const pts: Pt[] = [];
    let ang = rot;
    for (let i = 0; i < n; i++) {
      const r = i === dent ? 0.3 + rnd() * 0.14 : 0.72 + rnd() * 0.5;
      const a = (ang * Math.PI) / 180;
      pts.push([r * Math.cos(a), r * Math.sin(a)]);
      ang += (gaps[i] / sum) * 360;
    }
    if (Math.abs(polyArea(pts)) < 0.6) continue;
    if (!sidesOk(pts, look === "dented" ? 0.3 : 0.38)) continue;
    if (!anglesOk(pts, look === "dented" ? 1 : 0)) continue;
    if (look === "lopsided" && sidesOk(pts, 0.8)) continue; // it must look lopsided
    return pts;
  }
  return regular(n, rot);
}

/** The corner that points in (its inside angle is over 180°), for the hint ring; undefined if none. */
export function dentAt(p: Pt[]): number | undefined {
  const k = insideAngles(p).findIndex((d) => d > 180);
  return k >= 0 ? k : undefined;
}

/** A rectangle as points. */
export const rectPts = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** Several rectangles as one path (a row of squares). */
export const rectsPath = (rs: [number, number, number, number][]) => rs.map(([x, y, w, h]) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`).join(" ");

/** A small circle as a path (a start dot). */
export const dotPath = (x: number, y: number, r = 7) => `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;

// ---------------------------------------------------------------------------
// Check and Practice pictures (same rules as StepFrameKit's checkPic / planVisual,
// but a shape picture marks its hint frame instead of a ring)
// ---------------------------------------------------------------------------

/**
 * A show-it: frames `from` … `to`, step by step, no voice of its own. When it
 * plays after a RIGHT answer (decision 9: the right answer still plays its
 * show-it once), it plays a little faster ("quick"). KCheck says so with its
 * `RightReplay` context (round 1, SHC1-21; it used to read the page).
 * The Check waits for the replay's last frame before the next question
 * (`useReplayEnd`, round 3, SHC3-04); with reduced motion the picture is
 * already on its last frame, so there is nothing to wait for.
 */
export function GeoShow({ frames, from, to }: { frames: Frame[]; from: number; to: number }) {
  const quick = useContext(RightReplay);
  const ended = useReplayEnd(quick && !reducedMotion());
  return (
    <div>
      <GeoPace.Provider value={quick ? 0.6 : 1}>
        <StepPlay key={quick ? "q" : "s"} frames={frames} from={from} to={to} voice={false} pace={quick ? "quick" : "show"} onEnd={quick ? ended : undefined} />
      </GeoPace.Provider>
    </div>
  );
}

/** A plain show-it (Practice Show me). */
export function GeoPlay({ frames, from, to }: { frames: Frame[]; from: number; to: number }) {
  return <StepPlay frames={frames} from={from} to={to} voice={false} pace="show" />;
}

/** How long a show-it takes (Practice `showMeHoldMs`). */
export const playMs = (frames: Frame[], from: number, to: number) => stepsMs(frames.slice(from, to + 1));

export interface PicPlan {
  /** The frame while asked. */
  ask: number;
  /** The frame after a miss (help points at what to look at). Default: `ask`. */
  hint?: number;
  /** Show-it plays from … to. */
  from: number;
  to: number;
  /** The frame once answered. Default: `to`. */
  done?: number;
}

/** A Check question's picture by mode. */
export const geoPic =
  (frames: Frame[], p: PicPlan, label = "Picture") =>
  (m: CheckMode) =>
    m === "show" ? (
      <GeoShow frames={frames} from={p.from} to={p.to} />
    ) : m === "done" ? (
      <StillFrame frames={frames} k={p.done ?? p.to} label={label} />
    ) : (
      <StillFrame frames={frames} k={m === "wrong" ? p.hint ?? p.ask : p.ask} label={label} />
    );

/**
 * Practice `visual`: each step is asked at its `ask` frame; after a miss (or a
 * hint) the `hint` frame; Show me plays only this step's frames; finished
 * steps leave the picture at their `done` frame. `hidden`: steps asked with no
 * picture until the student needs help on them (no-picture Practice draws).
 */
export function geoPlan(frames: Frame[], plan: PicPlan[], label = "Picture") {
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, plan.length - 1);
    if (help?.showMe && help.step === i && plan[i]) return <GeoPlay key={`s${i}`} frames={frames} from={plan[i].from} to={plan[i].to} />;
    if (done >= plan.length) {
      const last = plan[plan.length - 1];
      return <StillFrame frames={frames} k={last.done ?? last.to} label={label} />;
    }
    const cur = plan[i];
    return <StillFrame frames={frames} k={pointing(help, i) ? cur.hint ?? cur.ask : cur.ask} label={label} />;
  };
}

/** Practice still picture with nothing moving (pictures in choices, Tests). */
export const still = (frames: Frame[], k: number, label = "Picture") => <StillFrame frames={frames} k={k} label={label} />;

/**
 * Practice `visual` when each step has its own picture (a cube count, then a
 * pair of faces): step i is drawn from `list[i]`. `null` frames: no picture
 * for that step until the student needs help (a no-picture step), when its
 * plan's frames show.
 */
export function geoSteps(list: { frames: Frame[]; plan: PicPlan; label?: string; wordFirst?: boolean }[]) {
  let shown = -1;
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, list.length - 1);
    const s = list[i];
    if (help?.showMe && help.step === i) return <GeoPlay key={`s${i}`} frames={s.frames} from={s.plan.from} to={s.plan.to} />;
    if (done > i || done >= list.length) return <StillFrame frames={s.frames} k={s.plan.done ?? s.plan.to} label={s.label ?? "Picture"} />;
    const point = pointing(help, i);
    if (point) shown = Math.max(shown, i);
    if (s.wordFirst && shown < i) return null;
    return <StillFrame frames={s.frames} k={point ? s.plan.hint ?? s.plan.ask : s.plan.ask} label={s.label ?? "Picture"} />;
  };
}

/**
 * Yes / No Test slots (round 1, SHC1-22): which slots hold Yes and which hold
 * No is drawn again for each sitting, half each. Slot 0 must be the first of
 * them asked (UnitTest makes the questions in order at the start of a sitting).
 */
export function yesNoSlots(count: number): (i: number) => boolean {
  let order: boolean[] = [];
  return (i: number) => {
    if (i === 0 || order.length !== count) order = shuffle(Array.from({ length: count }, (_, k) => k < count / 2));
    return order[i];
  };
}
