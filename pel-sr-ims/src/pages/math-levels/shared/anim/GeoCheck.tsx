import { useContext, type ReactNode } from "react";
import { StepPlay, stepsMs } from "./StepFramePlayer";
import { StillFrame } from "./StepFrameKit";
import { GeoPace } from "./GeoNodes";
import type { Frame } from "./BlockFramePlayer";
import { pointing, type VisualHelp } from "../engine/types";
import { RightReplay, useReplayEnd, type CheckMode } from "../components/KCheck";
import { reducedMotion } from "./timing";
import { shuffle } from "../lib/math";

/*
 * Check and Practice pictures for step-by-step GeoScene frames (new file
 * 2026-12-05, MG6 Area & Perimeter build; additive). The same helpers as MG5
 * Shapes & Equal Shares' local `diagrams/ses.tsx` (built 2026-12-04), moved
 * here for a 2nd lab ("promote on the 2nd consumer"). MG5 Shapes still uses
 * its own copy and is unchanged; it can import these later.
 *
 *   - GeoShow: a Check show-it (no voice of its own), a little faster when it
 *     replays after a RIGHT answer (KCheck's RightReplay), and it tells the
 *     Check when it has ended (useReplayEnd).
 *   - GeoPlay: a plain show-it (Practice Show me).
 *   - geoPic: a Check question's picture by mode (ask / wrong / show / done).
 *   - geoPlan / geoSteps: Practice `visual`s (Show me plays only this step).
 *   - still, playMs, yesNoSlots.
 */

/** A Check show-it: frames `from` … `to`, step by step, no voice of its own. */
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
      <StillFrame frames={frames} k={m === "wrong" ? (p.hint ?? p.ask) : p.ask} label={label} />
    );

/**
 * Practice `visual`: each step is asked at its `ask` frame; after a miss (or a
 * hint) the `hint` frame; Show me plays only this step's frames; finished
 * steps leave the picture at their `done` frame.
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
    return <StillFrame frames={frames} k={pointing(help, i) ? (cur.hint ?? cur.ask) : cur.ask} label={label} />;
  };
}

/** A still picture (pictures in choices, Tests). */
export const still = (frames: Frame[], k: number, label = "Picture") => <StillFrame frames={frames} k={k} label={label} />;

/**
 * Practice `visual` when each step has its own plan (and maybe its own
 * frames). `wordFirst`: no picture for that step until the student needs
 * help on it (a no-picture Practice draw); then it stays.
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
    return <StillFrame frames={s.frames} k={point ? (s.plan.hint ?? s.plan.ask) : s.plan.ask} label={s.label ?? "Picture"} />;
  };
}

/**
 * Yes / No (or two-way) Test slots: which slots hold "yes" is drawn again for
 * each sitting, half each. Slot 0 must be the first of them asked.
 */
export function yesNoSlots(count: number): (i: number) => boolean {
  let order: boolean[] = [];
  return (i: number) => {
    if (i === 0 || order.length !== count) order = shuffle(Array.from({ length: count }, (_, k) => k < count / 2));
    return order[i];
  };
}
