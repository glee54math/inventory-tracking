import type { CSSProperties, ReactNode } from "react";
import { FitWidth } from "./FitWidth";
import { SLASH_STYLE, type Frame, type Piece } from "./BlockFramePlayer";
import { StepPlay, frameStageSize, stepsMs } from "./StepFramePlayer";
import { VIOLET } from "./placeColors";
import { palette } from "../lib/palette";
import { pointing, type VisualHelp } from "../engine/types";
import type { CheckMode } from "../components/KCheck";

/*
 * A small kit for step-by-step pictures that are NOT base-ten blocks (MG5
 * Measurement, Money and Data, built 2026-12-04 from the approved mockup
 * _planning/reviews/MG5_MeasurementMoneyAndDataLab/mockup/). New file, additive:
 * nothing in StepFramePlayer / BlockFramePlayer changes.
 *
 *   - Scene: builds a Frame list the way the mockup did. Pieces are put on a
 *     stage, moved with `set`, and every `snap` records one step (caption +
 *     written work). A ring or a delay lasts one step only.
 *   - Rulers, clocks, coins and number lines are `txt` pieces whose `node`
 *     draws them (StepCarousel's existing extension point: a txt piece takes
 *     any node and slides). A node that animates itself (a clock hand that
 *     turns) keeps its React state between frames, because FrameStage keeps
 *     every piece mounted by id.
 *   - Bars that grow are `cube` pieces whose `w` changes (FrameStage already
 *     slides width). A cut piece uses `slash` (the red take-away slash).
 *   - StillFrame / ShowPlay / checkPic / planVisual / wordFirst: the Check and
 *     Practice pictures, same shape as MG5 Extending's Moves.tsx helpers (that
 *     lab keeps its own copy for now; it can move to this file later).
 */

export const bounds = (w: number, h: number): Piece => ({ id: "__bounds", k: "slot", x: 0, y: 0, w, h, c: "transparent" });

export interface SnapOpts {
  work?: ReactNode;
  speak?: string;
  line?: ReactNode;
  beats?: number;
}

/** Builds a Frame list step by step (see above). */
export class Scene {
  private P = new Map<string, Piece>();
  frames: Frame[] = [];
  constructor(width: number, height: number) {
    this.put(bounds(width, height));
  }
  put(p: Piece): this {
    this.P.set(p.id, { ...p });
    return this;
  }
  /** A text / picture piece centered on x. */
  txt(id: string, x: number, y: number, node: ReactNode, o: Partial<Piece> = {}): this {
    return this.put({ id, k: "txt", x, y, node, ...o });
  }
  set(id: string, patch: Partial<Piece>): this {
    const p = this.P.get(id);
    if (p) this.P.set(id, { ...p, ...patch });
    return this;
  }
  get(id: string): Piece | undefined {
    return this.P.get(id);
  }
  has(id: string): boolean {
    return this.P.has(id);
  }
  /** Take a piece off the stage (it fades out). */
  drop(id: string): this {
    this.P.delete(id);
    return this;
  }
  /** Record one step; returns its index. A ring or a delay lasts this step only. */
  snap(cap: ReactNode, o: SnapOpts = {}): number {
    // A txt piece with a width gets a box that wide (text centered in it): an
    // absolutely placed box near the stage's right edge would otherwise shrink
    // to the space left, and a wide drawing (a ruler, a number line) with it.
    const fixed = (p: Piece): Piece => (p.k === "txt" && p.w ? { ...p, node: <div style={{ width: p.w, minWidth: p.w, textAlign: "center" }}>{p.node}</div> } : { ...p });
    this.frames.push({ pieces: [...this.P.values()].map(fixed), cap, ...o });
    for (const [id, p] of this.P) if (p.ring || p.delay) this.P.set(id, { ...p, ring: false, delay: undefined });
    return this.frames.length - 1;
  }
}

function stillStyle(p: Piece, ring: boolean): CSSProperties {
  // Only the `ring` picker rings a still picture (a frame's own rings belong to the moving player's step).
  const base: CSSProperties = { position: "absolute", left: p.x, top: p.y, boxSizing: "border-box", boxShadow: ring ? `0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "none" };
  const w = p.w ?? 0;
  const h = p.h ?? 0;
  switch (p.k) {
    case "cube":
      return { ...base, width: w, height: h, backgroundColor: p.c, border: "1px solid rgba(0,0,0,.25)", borderRadius: 2 };
    case "slot":
      return { ...base, width: w, height: h, border: `3px dashed ${p.c ?? palette.muted}`, borderRadius: 6 };
    case "txt":
      return { ...base, transform: "translateX(-50%)", whiteSpace: "nowrap", fontWeight: 800, fontSize: p.size ?? 18, lineHeight: 1.1, color: palette.ink };
    case "line":
      return { ...base, width: w, height: 3, backgroundColor: palette.ink };
    case "tick":
      return { ...base, width: 2, height: h || 14, backgroundColor: palette.ink };
    case "dot":
      return { ...base, width: w || 18, height: w || 18, borderRadius: "50%", backgroundColor: VIOLET };
    default:
      return { ...base, width: w, height: h, backgroundColor: p.c };
  }
}

/**
 * One frame, still (a Check "ask" / "wrong" / "done" picture, Practice, Tests).
 * `ring` outlines the pieces it picks (help after a miss). `pieces` draws a
 * custom piece list on the same stage. `hide` leaves pieces out (a Test that
 * must not print a count).
 */
export function StillFrame({
  frames,
  k,
  ring,
  pieces,
  hide,
  label = "Picture",
}: {
  frames: Frame[];
  k: number;
  ring?: (p: Piece) => boolean;
  pieces?: Piece[];
  hide?: (p: Piece) => boolean;
  label?: string;
}) {
  const { width, height } = frameStageSize(frames);
  const f = frames[Math.max(0, Math.min(frames.length - 1, k))];
  const list = (pieces ?? f.pieces).filter((p) => !p.hide && p.y >= 0 && !hide?.(p));
  return (
    <div role="img" aria-label={label}>
      <FitWidth width={width} height={height}>
        <div style={{ position: "relative", width, height }} data-tts-skip>
          {list.map((p) => (
            <div key={p.id} style={stillStyle(p, !!ring?.(p))}>
              {p.k === "txt" ? p.node : p.slash ? <div style={SLASH_STYLE} /> : null}
            </div>
          ))}
        </div>
      </FitWidth>
    </div>
  );
}

/** A show-it / Show me: frames `from` … `to`, step by step, no voice of its own (the Check reads its line). */
export function ShowPlay({ frames, from, to }: { frames: Frame[]; from: number; to: number }) {
  return <StepPlay frames={frames} from={from} to={to} voice={false} pace="show" />;
}

/** How long a ShowPlay takes (Practice `showMeHoldMs`). */
export const showMs = (frames: Frame[], from: number, to: number) => stepsMs(frames.slice(from, to + 1));

/** Ring pickers. */
export const ofIds = (ids: string[]) => (p: Piece) => ids.includes(p.id);
export const idStarts = (prefix: string) => (p: Piece) => p.id.startsWith(prefix);

/**
 * A Check question's picture: frame `from` while asked (ringed after a miss),
 * frames from → to on "show", frame `to` once right.
 */
export const checkPic =
  (frames: Frame[], from: number, to: number, ring?: (p: Piece) => boolean) =>
  (m: CheckMode) =>
    m === "show" ? <ShowPlay frames={frames} from={from} to={to} /> : m === "done" ? <StillFrame frames={frames} k={to} /> : <StillFrame frames={frames} k={from} ring={m === "wrong" ? ring : undefined} />;

/** One Practice step: asked at frame `from` (ring after a miss / hint), Show me plays from → to. */
export interface StepPlan {
  from: number;
  to: number;
  ring?: (p: Piece) => boolean;
}

/**
 * Practice `visual`: the picture stays at the frame the current step starts
 * from, rings what to look at after a miss, and Show me plays only this step's
 * frames (never the next step's answer). Once every step is done, the last frame.
 */
export function planVisual(frames: Frame[], plan: StepPlan[]) {
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    if (help?.showMe && help.step === i && plan[i]) return <ShowPlay key={`s${i}`} frames={frames} from={plan[i].from} to={plan[i].to} />;
    if (done >= plan.length) return <StillFrame frames={frames} k={plan[plan.length - 1].to} />;
    const cur = plan[Math.min(i, plan.length - 1)];
    return <StillFrame frames={frames} k={cur.from} ring={pointing(help, i) ? cur.ring : undefined} />;
  };
}

/**
 * A word-only first look, as in the Tests: no picture until the student needs
 * help on the step they are on (a wrong try, the hint or Show me); then the
 * picture comes in and stays for the rest of the problem. Once every step is
 * done the finished picture shows. (MG5 Extending's wordFirst, same rule.)
 */
export function wordFirst(visual: (done: number, help?: VisualHelp) => ReactNode, steps: number) {
  let shown = false;
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = help?.step ?? done;
    if (pointing(help, i)) shown = true;
    if (shown || done >= steps) return visual(done, help);
    return null;
  };
}
