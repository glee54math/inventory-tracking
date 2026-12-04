import { useEffect, useRef, useState } from "react";
import { animVoiceBusy, useVoiceOn, useVoiceScope } from "./voice";
import { useWatchFirstLoop } from "./watchFirst";

/*
 * Shared animation timing (moved from MG2's AnimKit, 2026-12-01, so every
 * lab's Explore pictures move at the same pace). All grades.
 *   - useSteps: loop on its own (K–5 core idea) or play once (carousel).
 *   - useRun + Run: how a picture plays (loop / once / end / start).
 *   - SHOW_SPEED, showWait, playMs: Show me / CFU show-it play faster.
 * With prefers-reduced-motion, loops and plays show the after state.
 */

/** True when the device asks for less motion: show the after picture, skip slides. */
export const reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** [from+1, from+2, …] n numbers (dir −1 counts back). */
export const nums = (from: number, n: number, dir = 1) => Array.from({ length: Math.max(0, n) }, (_, i) => from + dir * (i + 1));
export const list = (a: number[]) => a.join(", ");

/**
 * Runs `fn` after `ms`, then waits (polling) while this picture's own step
 * caption is still being read aloud (Mr. Lee 2026-12-01: spoken captions; a
 * step lasts its time or its speech, whichever is longer). Only the
 * picture's own SpeakSteps scope counts (round 2, C2-07: a CFU show-it never
 * waits for an Explore caption); `animVoiceBusy` caps the wait at the
 * caption's estimated length and drops a caption that never started (C2-08).
 * VOICE_WAIT_MAX is a last safety cap. Returns a cancel function.
 */
const VOICE_WAIT_MAX = 8000;
function afterVoice(ms: number, fn: () => void, scope: string | null): () => void {
  let t = 0;
  const started = Date.now();
  const check = () => {
    if (scope !== null && animVoiceBusy(scope) && Date.now() - started < ms + VOICE_WAIT_MAX) t = window.setTimeout(check, 120);
    else fn();
  };
  t = window.setTimeout(check, ms);
  return () => window.clearTimeout(t);
}

// ---------------------------------------------------------------------------
// Playback
// ---------------------------------------------------------------------------

/**
 * The step a picture is on.
 *   - loop: starts at 0, moves on after waitOf(i) ms, and goes back to 0 after
 *     the last step. Reduced motion: stays on the last step (the after state).
 *   - play: -1 (the "before" picture) until `playing`; then 0, 1, … after a
 *     short lead-in; the last step holds `endHold` more ms, then onFinished().
 *     Stopping goes back to -1, unless `keepEnd` and the steps have finished.
 *     `reduceJump`: with reduced motion, Play goes straight to the last step.
 */
export function useSteps({
  count,
  waitOf,
  loop,
  playing = true,
  onFinished,
  keepEnd,
  reduceJump,
  lead = 900,
  endHold = 1800,
  initial,
  startAt,
}: {
  count: number;
  waitOf: (i: number) => number;
  loop?: boolean;
  playing?: boolean;
  onFinished?: () => void;
  keepEnd?: boolean;
  reduceJump?: boolean;
  lead?: number;
  endHold?: number;
  /** loop: the step to start on (e.g. the last one, to hold the after state first). */
  initial?: number;
  /**
   * Not loop: the step the play jumps to after the lead-in, skipping the ones
   * before it (a "Look here" play that starts where its line points; MK2 anim
   * C1-10). Omit to start at step 0, as before.
   */
  startAt?: number;
}): number {
  const reduce = reducedMotion();
  const last = count - 1;
  const [i, setI] = useState(loop ? (reduce ? last : (initial ?? 0)) : -1);
  const finished = useRef(onFinished);
  finished.current = onFinished;
  const waitRef = useRef(waitOf);
  waitRef.current = waitOf;
  const finishedOnce = useRef(false);
  const scope = useVoiceScope();
  // "Watch first" for looping Explore pictures (MG2 Units 1–6, Mr. Lee 2026-12-01). Only
  // Explore's loops count (a CFU picture sits in an always-off SpeakSteps).
  const voiceOn = useVoiceOn();
  const cycled = useWatchFirstLoop(!!loop && !reduce && voiceOn);
  const cycledRef = useRef(cycled);
  cycledRef.current = cycled;

  useEffect(() => {
    if (loop) {
      if (reduce) return;
      return afterVoice(
        waitRef.current(i),
        () => {
          if (i >= last) cycledRef.current();
          setI(i >= last ? 0 : i + 1);
        },
        scope
      );
    }
    // Not playing: hold the step it is on (Pause, Mr. Lee 2026-12-04, all labs: Stop used to
    // jump back to the before picture). A fresh Play remounts the picture (a new `run`), so it
    // still starts from the before picture; only a Pause → Play goes on from here.
    if (!playing) return;
    if (keepEnd && i === last && finishedOnce.current) return;
    const isLast = i === last;
    const wait = i < 0 ? lead : waitRef.current(i) + (isLast ? endHold : 0);
    return afterVoice(
      wait,
      () => {
        if (isLast) {
          finishedOnce.current = true;
          finished.current?.();
        } else setI(reduce && reduceJump ? last : i < 0 && startAt !== undefined ? Math.min(Math.max(0, startAt), last) : i + 1);
      },
      scope
    );
  }, [loop, playing, i, last, reduce, keepEnd, reduceJump, lead, endHold, scope, startAt]);

  return i;
}

/**
 * How a picture plays (MG2 u456 C1-03):
 *   - "loop": Explore's core idea, on its own, over and over.
 *   - "once": CFU show-it and Practice Show me — before → action → after,
 *     played one time, then the after state stays.
 *   - "end": the after state at once (a CFU answered, a finished step).
 *   - "start": the before state only (a hint picture: what to start from).
 * With reduced motion, "once" shows the after state.
 */
export type Run = "loop" | "once" | "end" | "start";

/**
 * Show me / CFU show-it ("once") plays faster than Explore's loop (user request
 * 2026-11-28: long Show me animations). Every beat is scaled by SHOW_SPEED,
 * never below SHOW_MIN_MS, so counters still land one at a time. playMs uses
 * the same scaling, so showMeHoldMs ("Got it" stays gray) matches the picture.
 */
export const SHOW_SPEED = 0.6;
const SHOW_MIN_MS = 380;
export const showWait = (w: number) => Math.max(SHOW_MIN_MS, Math.round(w * SHOW_SPEED));
export const SHOW_LEAD = Math.round(900 * SHOW_SPEED);

/**
 * The props an ExploreCarousel render passes to a player (MG2 Watch plan,
 * 2026-12-03; all labs). `playing` given: play once at Explore pace, hold the
 * after picture, call onFinished; not playing: the before picture. `compact`:
 * a side of a side-by-side pair (about 300 px wide).
 */
export interface ExplorePlay {
  playing?: boolean;
  keepEnd?: boolean;
  onFinished?: () => void;
  startAt?: number;
  compact?: boolean;
}

export function useRun({
  count,
  waitOf,
  run,
  initial,
  playing,
  onFinished,
  keepEnd,
  startAt,
  endHold = 2200,
}: {
  count: number;
  waitOf: (i: number) => number;
  run: Run;
  initial?: number;
  /**
   * Explore play mode (ExploreCarousel / a "Now you try" replay; MG2 Watch
   * plan 2026-12-03, all grades). When given (true or false) it overrides
   * `run`: false shows the before picture (-1), true plays once at the normal
   * Explore pace (not SHOW_SPEED), holds the after picture `endHold` ms, then
   * calls onFinished() once. `keepEnd` keeps the after picture when stopped;
   * `startAt` skips to that step after the lead-in (a "Look here" play).
   * Omit `playing` and `run` works exactly as before.
   */
  playing?: boolean;
  onFinished?: () => void;
  keepEnd?: boolean;
  startAt?: number;
  endHold?: number;
}): number {
  const reduce = reducedMotion();
  const explore = playing !== undefined;
  const once = !explore && run === "once";
  const i = useSteps({
    count,
    waitOf: once ? (k) => showWait(waitOf(k)) : waitOf,
    loop: !explore && run === "loop",
    playing: explore ? playing : once,
    onFinished: explore ? onFinished : undefined,
    keepEnd: explore ? !!keepEnd : true,
    reduceJump: true,
    endHold: explore ? endHold : 0,
    initial,
    startAt: explore ? startAt : undefined,
    lead: once ? SHOW_LEAD : undefined,
  });
  if (explore) return i;
  if (run === "end" || (run === "once" && reduce)) return count - 1;
  if (run === "start") return 0;
  return i;
}

/** How long a "once" picture takes to reach its after state (the lead-in, every step but the last, and a beat). Show me's showMeHoldMs. */
export const playMs = (waits: number[], lead = 900) => Math.round(lead * SHOW_SPEED) + waits.slice(0, -1).reduce((s, w) => s + showWait(w), 0) + 600;

