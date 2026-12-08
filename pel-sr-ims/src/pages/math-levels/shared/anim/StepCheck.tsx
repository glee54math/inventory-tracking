import { useContext, type ReactNode } from "react";
import { FrameStage, type Frame, type Piece } from "./BlockFramePlayer";
import { StepPlay, frameStageSize, stepsMs } from "./StepFramePlayer";
import { reducedMotion } from "./timing";
import { RightReplay, useReplayEnd, type CheckMode } from "../components/KCheck";
import { pointing, type VisualHelp } from "../engine/types";

/*
 * Check and Practice pictures for step-player frames (BlockFramePlayer Frame:
 * number lines, blocks with the written column, groups of tens, Scene pieces).
 * Moved to shared 2026-12-06 from MG6 Place Value's diagrams/pics.tsx; MG7
 * Multiplication Unit 6 had an exact copy (diagrams/TensPics.tsx), now removed.
 * Both import it from here, unchanged. Beyond StepFrameKit's checkPic /
 * planVisual it has the right-answer quick replay (RightReplay), the
 * two-button `playOnMiss`, words-first (`words`), `caption` and `extra`: the
 * MG7 builds use this one. Import from this file (its checkPic, planVisual,
 * showMs, ofIds and idStarts share names with StepFrameKit.tsx's). The same shape as MG5
 * Extending's Moves.tsx helpers and shared/anim/GeoCheck.tsx, with one change:
 * a still picture is the shared FrameStage held still, so flats, sticks, cubes,
 * red slashes and the rings a frame sets all look exactly as in the Watch.
 */

export type { Frame, Piece };

/** One frame, still. `ring` outlines the pieces it picks (help after a miss). */
export function Still({ frames, k, ring, label = "Picture" }: { frames: Frame[]; k: number; ring?: (p: Piece) => boolean; label?: string }) {
  const { width, height } = frameStageSize(frames);
  const f = Math.max(0, Math.min(frames.length - 1, k));
  const shown = ring ? frames.map((fr, i) => (i === f ? { ...fr, pieces: fr.pieces.map((p) => (ring(p) ? { ...p, ring: true } : p)) } : fr)) : frames;
  return (
    <div role="img" aria-label={label}>
      <FrameStage frames={shown} f={f} width={width} height={height} instant />
    </div>
  );
}

/**
 * A Check show-it: frames `from` … `to`, step by step, no voice of its own (the
 * Check reads its line). After a RIGHT answer it plays a little faster
 * (decision 8, KCheck's RightReplay) and tells the Check when it has ended.
 */
export function Show({ frames, from, to }: { frames: Frame[]; from: number; to: number }) {
  const quick = useContext(RightReplay);
  const ended = useReplayEnd(quick && !reducedMotion());
  return <StepPlay key={quick ? "q" : "s"} frames={frames} from={from} to={to} voice={false} pace={quick ? "quick" : "show"} onEnd={quick ? ended : undefined} />;
}

/** A Practice Show me (plain pace). */
export const ShowMe = ({ frames, from, to }: { frames: Frame[]; from: number; to: number }) => <StepPlay frames={frames} from={from} to={to} voice={false} pace="show" />;

/** How long a show-it takes (Practice `showMeHoldMs`). */
export const showMs = (frames: Frame[], from: number, to: number) => stepsMs(frames.slice(from, to + 1));

/** Ring pickers. */
export const ofIds = (ids: string[]) => (p: Piece) => ids.includes(p.id);
export const idStarts = (...prefixes: string[]) => (p: Piece) => prefixes.some((x) => p.id.startsWith(x));

export interface PicPlan {
  /** The frame while asked. */
  ask: number;
  /** Show-it / Show me plays from … to. */
  from: number;
  to: number;
  /** The frame once answered. Default `to`. */
  done?: number;
  /** What a miss rings. */
  ring?: (p: Piece) => boolean;
  /**
   * Optional (2026-12-06, MG7 Multiplication; additive): the frame shown after a
   * miss instead of `ask` (help that points, for whole-stage dot pictures a ring
   * can't outline). Default `ask`.
   */
  hint?: number;
  /** Its own frames (a step that moves to another picture, e.g. check by adding). */
  frames?: Frame[];
  /**
   * A two-button step (Yes / No): a wrong tap plays this step's show-it at once
   * (from … to), then the student answers the same question again (two-button
   * rule, Mr. Lee 2026-12-05; round 1, C1-04).
   */
  playOnMiss?: boolean;
}

/**
 * A Check question's picture by mode. `words`: a words-only question (as on
 * the Tests): no picture while asked; the picture comes in after a miss.
 * `caption`: a visible line over the picture (round 2, C2-06: a follow-up
 * whose picture shows a different operation than the question's heading).
 */
export const checkPic =
  (frames: Frame[], p: PicPlan, o: { words?: boolean; label?: string; caption?: string } = {}) =>
  (m: CheckMode): ReactNode => {
    const fr = p.frames ?? frames;
    let pic: ReactNode;
    if (m === "show") pic = <Show frames={fr} from={p.from} to={p.to} />;
    else if (m === "done") pic = <Still frames={fr} k={p.done ?? p.to} label={o.label} />;
    else if (m === "ask" && o.words) return null;
    else pic = <Still frames={fr} k={m === "wrong" ? (p.hint ?? p.ask) : p.ask} ring={m === "wrong" ? p.ring : undefined} label={o.label} />;
    if (!o.caption) return pic;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <p className="small" style={{ margin: 0, fontWeight: 700 }}>
          {o.caption}
        </p>
        {pic}
      </div>
    );
  };

/**
 * Practice `visual`: each step is asked at its `ask` frame (ringed after a miss
 * or the hint); Show me plays only this step's frames (never the next step's
 * answer); finished steps leave the picture at their `done` frame. `words`: a
 * no-picture draw (as on the Test) until the student needs help on a step;
 * then the picture comes in and stays for the rest of the problem.
 */
export function planVisual(frames: Frame[], plan: PicPlan[], o: { words?: boolean; label?: string; extra?: (i: number, help?: VisualHelp) => ReactNode } = {}) {
  let shown = !o.words;
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, plan.length - 1);
    const s = plan[i];
    const fr = s.frames ?? frames;
    const point = pointing(help, i);
    if (point) shown = true;
    const extra = o.extra?.(i, help);
    let pic: ReactNode = null;
    if (help?.showMe && help.step === i) pic = <ShowMe key={`s${i}`} frames={fr} from={s.from} to={s.to} />;
    else if (s.playOnMiss && help?.step === i && help.wrong > 0 && help.lastTry) pic = <ShowMe key={`m${i}-${help.wrong}`} frames={fr} from={s.from} to={s.to} />;
    else if (done >= plan.length) {
      const last = plan[plan.length - 1];
      pic = <Still frames={last.frames ?? frames} k={last.done ?? last.to} label={o.label} />;
    } else if (shown) pic = <Still frames={fr} k={point ? (s.hint ?? s.ask) : s.ask} ring={point ? s.ring : undefined} label={o.label} />;
    if (!pic && !extra) return null;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {pic}
        {extra}
      </div>
    );
  };
}
