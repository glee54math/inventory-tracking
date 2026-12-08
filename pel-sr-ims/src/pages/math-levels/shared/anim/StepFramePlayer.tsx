import { isValidElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FrameStage, type Frame, type Piece } from "./BlockFramePlayer";
import { getState, play as playSpeech, speechStarted, stop as stopSpeech, subscribe } from "../tts/speechEngine";
import { useTtsEnabled } from "../tts/ttsContext";
import { lookHereSpot, useLookHereRequest } from "../lib/lookHere";
import { Segmented } from "../engine/controls";
import { useWatchFirstActive, useWatchFirstResume, useWatchFirstSource } from "./watchFirst";
import { KEEP_VOICE, PLAY_AFTER_SCROLL_MS } from "./player";
import { reducedMotion } from "./timing";
import { VIOLET } from "./placeColors";

/*
 * Step-by-step pictures (Mr. Lee 2026-12-04, MG5 Extending Add & Subtract
 * redesign; approved mockup
 * _planning/reviews/MG5_ExtendingAdditionAndSubtractionLab/redesign-2026-12-04/,
 * answers in answers.json there). For pictures with many steps (grade 2+):
 *
 *   - Every step stays on screen: a numbered list under the picture grows by one
 *     line per step (the caption, plus the written-work line the step adds). The
 *     current step is outlined. Nothing is replaced or disappears.
 *   - The pace follows the voice: the next step starts after the step has been
 *     read aloud, plus a pause (2.5 s Slow, 1.5 s Normal, 1 s Fast). With the
 *     sound off, it waits for an estimate of the reading time instead.
 *   - Pause holds the picture where it is. Back / Next move one step, Start over
 *     goes to step 1, and a tap on a step (or a bar) jumps to it.
 *   - StepCarousel: the examples of a unit (a side-by-side pair, then tabs).
 *     Only ONE example plays at a time (answer 5A): Play on one pauses the others.
 *     A "Look here" jumps to the example's step that teaches the missed step
 *     (`lookFrom`, or a `moreSpots` entry), pauses there with the earlier steps on
 *     screen and reads that step (answer 6A).
 *   - StepPlay: one picture on its own (a "Now you try" replay, a Check show-it,
 *     a Practice Show me), from frame `from` to frame `to`.
 *
 * Frames are the shared BlockFramePlayer frames (pieces + `cap` + `work`); a
 * piece's `slash` draws the red take-away slash.
 */

const HOLD_MS = { slow: 2500, normal: 1500, fast: 1000 } as const;
/**
 * A silent show-it (a Check show-it, a Practice Show me: `pace="show"`, no voice of its own):
 * each step stays for its reading-time estimate (at least SHOW_MIN_MS), then SHOW_HOLD_MS, so
 * the picture keeps up with the show line that is read over it (Mr. Lee 2026-12-04, "Faster
 * picture", MG5 Place Value Units 1-2 round 2, U12C2-01; was 1600 / 900). stepsMs uses the same.
 */
const SHOW_HOLD_MS = 300;
const SHOW_MIN_MS = 1000;
/**
 * `pace="quick"` (added 2026-12-04, MG5 Shapes & Equal Shares decision 9; additive): the show-it
 * a RIGHT Check answer still plays once is "a little faster" than the one after misses: shorter
 * holds and about 70% of the reading-time estimate. Nothing else uses it.
 */
const QUICK_HOLD_MS = 150;
const QUICK_MIN_MS = 700;
const QUICK_SCALE = 0.7;
const RATE = { slow: 0.7, normal: 0.9, fast: 1.1 } as const;
/** Wait (at most this long) for other reading (a question, a "Look here" line) to finish first. */
const IDLE_WAIT_MAX = 6000;
const ID = "step-walk";

/** Stage size: just past the right-most and lowest shown piece of any frame. */
export function frameStageSize(frames: Frame[]): { width: number; height: number } {
  let w = 140;
  let h = 50;
  for (const f of frames)
    for (const p of f.pieces as Piece[]) {
      if (p.y < 0 || p.hide) continue;
      const pw = p.k === "txt" ? ((p.w ?? (p.size ?? 18) * 2.2) / 2) : p.k === "dot" ? (p.w ?? 18) : (p.w ?? 2);
      const ph = p.k === "txt" ? (p.size ?? 18) + 8 : p.k === "line" ? 3 : p.k === "dot" ? (p.w ?? 18) : (p.h ?? 14);
      w = Math.max(w, p.x + pw + 10);
      h = Math.max(h, p.y + ph + 8);
    }
  return { width: Math.ceil(w), height: Math.ceil(h) };
}

/** A reading-time estimate for a step's words at the current speed. */
function estimateMs(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.round((words * 430) / RATE[getState().speed]) + 400;
}

/** The words in a caption (for a time estimate). */
function nodeText(n: ReactNode): string {
  if (n == null || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(nodeText).join("");
  if (isValidElement(n)) return nodeText((n.props as { children?: ReactNode }).children);
  return "";
}

/** About how long `frames` take to play with the voice off (a Practice Show me waits this long). */
export function stepsMs(frames: Frame[], pace: "explore" | "show" = "show"): number {
  const hold = pace === "show" ? SHOW_HOLD_MS : HOLD_MS[getState().speed];
  const min = pace === "show" ? SHOW_MIN_MS : 1600;
  return frames.reduce((s, f) => s + Math.max(min, estimateMs(`${f.speak ?? nodeText(f.cap)} ${nodeText(f.work)}`)) + hold, 0);
}

/**
 * Does going from frame `a` to frame `b` move, add, remove or recolor a piece? (A step that only
 * moves the violet rings, or changes a label's text, does not.) A Look here cues the step before
 * only when the step moves pieces; otherwise it reads the step in place (MG5 Place Value Units 1-2
 * round 2, U12C2-03).
 */
function hasMotion(a: Frame | undefined, b: Frame | undefined): boolean {
  if (!a || !b) return false;
  const on = (p: Piece | undefined) => !!p && !p.hide;
  const pa = new Map(a.pieces.map((p) => [p.id, p]));
  const pb = new Map(b.pieces.map((p) => [p.id, p]));
  for (const id of new Set([...pa.keys(), ...pb.keys()])) {
    const p = pa.get(id);
    const q = pb.get(id);
    if (on(p) !== on(q)) return true;
    if (!on(p) || !p || !q) continue;
    if (p.x !== q.x || p.y !== q.y || p.w !== q.w || p.h !== q.h || p.c !== q.c || !!p.slash !== !!q.slash) return true;
  }
  return false;
}

const ours = (id: string | null) => id === null || id.startsWith(ID);

/** Calls `fn` once nothing else is being read (or after IDLE_WAIT_MAX). Returns a cancel. */
function whenIdle(fn: () => void): () => void {
  const started = Date.now();
  let t = 0;
  const check = () => {
    if (!ours(getState().playingId) && Date.now() - started < IDLE_WAIT_MAX) t = window.setTimeout(check, 150);
    else fn();
  };
  check();
  return () => window.clearTimeout(t);
}

/**
 * Read one step aloud (if `voice` and the student has sound on), then call
 * `done` after the hold. Without sound, `done` comes after a reading-time
 * estimate plus the hold. Returns a cancel (stops our own speech).
 */
function readStep(id: string, el: Element | null, voice: boolean, done: () => void, hold: number, minMs = 1600, scale = 1): () => void {
  let t = 0;
  let over = false;
  let unsub: () => void = () => {};
  const text = el?.textContent ?? "";
  const finish = () => {
    if (over) return;
    over = true;
    unsub();
    window.clearTimeout(t);
    t = window.setTimeout(done, hold);
  };
  const s = getState();
  if (voice && s.autoRead && el) {
    playSpeech(id, [el]);
    unsub = subscribe(() => {
      if (getState().playingId !== id) finish();
    });
    if (getState().playingId !== id) finish();
    // Speech that never starts (iPad blocks speech not started by a tap) or runs very long.
    t = window.setTimeout(() => {
      if (!speechStarted()) finish();
      else t = window.setTimeout(finish, estimateMs(text) + 4000);
    }, 1600);
  } else t = window.setTimeout(finish, Math.max(minMs, Math.round(estimateMs(text) * scale)));
  return () => {
    over = true;
    unsub();
    window.clearTimeout(t);
    if (getState().playingId === id) stopSpeech();
  };
}

const listStyle: CSSProperties = { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 };
const itemStyle = (cur: boolean): CSSProperties => ({
  display: "flex",
  gap: 8,
  alignItems: "flex-start",
  padding: "7px 10px",
  borderRadius: 10,
  background: cur ? "#f5f3ff" : "var(--card, #fff)",
  border: cur ? `2px solid ${VIOLET}` : "1px solid #dbe1ec",
  cursor: "pointer",
  fontSize: 17,
  lineHeight: 1.4,
});
const badgeStyle = (cur: boolean): CSSProperties => ({
  flex: "none",
  width: 24,
  height: 24,
  borderRadius: "50%",
  background: cur ? VIOLET : "#94a3b8",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  display: "grid",
  placeItems: "center",
  marginTop: 1,
});

export interface StepFramePlayerProps {
  frames: Frame[];
  /** The stage size (default: fits every frame). Pass the whole list's size when `frames` is a slice. */
  size?: { width: number; height: number };
  step: number;
  playing: boolean;
  /** Move to step `i` (auto: the pace moved on; else a button or a tap). */
  onStep: (i: number, auto: boolean) => void;
  onPlay: () => void;
  onPause: () => void;
  /** The last step has been read (and held). */
  onEnd?: () => void;
  /** Read the steps aloud (the student's sound setting still applies). */
  voice?: boolean;
  /** Changes when the current step should be read once, without moving on (a jump, a Look here). */
  sayKey?: number;
  /**
   * A "Look here" sent the player to this step (2026-12-04, MG5 Place Value Units 1-2 round 1,
   * U12C1-04; the rule MG2's StepListPlayer uses): the picture shows the step BEFORE it, still,
   * until the next `sayKey` read; then it moves forward into the step as the step is read, and
   * `onCued` is called. So a Look-here never shows a step's motion in reverse, and a count
   * inside the step comes in with the voice, not under the "Look here" line.
   */
  cued?: boolean;
  onCued?: () => void;
  /** Pause after each step: "explore" (2.5 s on Slow) or "show" (shorter, a Check show-it), or "quick" (a show-it after a right answer). */
  pace?: "explore" | "show" | "quick";
  /** Hide the buttons (a still Check picture that moves only when a step is answered). */
  controls?: boolean;
  /** Hide the step list. */
  list?: boolean;
  /** Mark the current step as the "Look here" line (yellow when the spot is lit). */
  lookKey?: boolean;
  /**
   * Show the current frame's `line` under the picture (a place chart, a number line:
   * something that belongs with the picture, not a step). Off where `line` is the
   * written work the step list already shows (MG5 Extending).
   */
  showLine?: boolean;
}

/** One step-by-step picture, controlled by its parent (StepCarousel / StepPlay). */
export function StepFramePlayer({
  frames,
  size,
  step,
  playing,
  onStep,
  onPlay,
  onPause,
  onEnd,
  voice = true,
  sayKey,
  cued = false,
  onCued,
  pace = "explore",
  controls = true,
  list = true,
  lookKey,
  showLine = false,
}: StepFramePlayerProps) {
  const ttsOn = useTtsEnabled();
  const last = frames.length - 1;
  const k = Math.max(0, Math.min(last, step));
  // The frame the picture shows: the step itself, or (cued by a Look here) the step before it.
  const shownF = cued ? Math.max(0, k - 1) : k;
  const { width, height } = size ?? frameStageSize(frames);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const id = useRef(`${ID}:${Math.random().toString(36).slice(2, 8)}`).current;
  const prevStep = useRef(shownF);
  const fast = shownF < prevStep.current;
  useEffect(() => {
    prevStep.current = shownF;
  }, [shownF]);
  const cbs = useRef({ onStep, onEnd, onCued });
  cbs.current = { onStep, onEnd, onCued };
  const cuedRef = useRef(cued);
  cuedRef.current = cued;
  // Read at the time of the read, so a voice change mid-wait doesn't cancel a waiting Look here.
  const speakRef = useRef(voice && ttsOn);
  speakRef.current = voice && ttsOn;
  // A Check show-it has no voice of its own: it starts with the Check's show line, not after it
  // (2026-12-04, MG5 Place Value Units 1-2 round 1, U12C1-05), and keeps up with it (shorter
  // pauses, round 2, U12C2-01). Everything else waits for other reading.
  const quick = pace === "quick";
  const silentShow = (pace === "show" || quick) && !voice;
  const hold = quick ? QUICK_HOLD_MS : silentShow ? SHOW_HOLD_MS : pace === "show" ? 900 : HOLD_MS[getState().speed];

  // Playing: read this step, hold, then the next step (or the end).
  useEffect(() => {
    if (!playing) return;
    let cancelRead = () => {};
    const go = () => {
      cancelRead = readStep(id, itemRefs.current[k], voice && ttsOn, () => {
        if (k >= last) cbs.current.onEnd?.();
        else cbs.current.onStep(k + 1, true);
      }, hold, quick ? QUICK_MIN_MS : silentShow ? SHOW_MIN_MS : 1600, quick ? QUICK_SCALE : 1);
    };
    let cancelIdle = () => {};
    if (silentShow) go();
    else cancelIdle = whenIdle(go);
    return () => {
      cancelIdle();
      cancelRead();
    };
  }, [playing, k, last, voice, ttsOn, id, hold, silentShow, quick]);

  // A jump or a Look here while paused: read the step once. A Look here (cued) also moves the
  // picture forward into the step now, with its read, after the "Look here" line (whenIdle waits
  // for it), as MG2's StepListPlayer does.
  const lastSay = useRef(sayKey);
  useEffect(() => {
    if (sayKey === undefined || sayKey === lastSay.current) return;
    lastSay.current = sayKey;
    if (playing || (!speakRef.current && !cuedRef.current)) return;
    let cancelRead = () => {};
    const cancelIdle = whenIdle(() => {
      if (cuedRef.current) cbs.current.onCued?.();
      if (speakRef.current) cancelRead = readStep(id, itemRefs.current[k], true, () => {}, 0);
    });
    return () => {
      cancelIdle();
      cancelRead();
    };
  }, [sayKey, playing, id, k]);

  const say = (i: number) => {
    const el = itemRefs.current[i];
    if (el) playSpeech(`${id}:tap`, [el]);
  };
  const jump = (i: number) => {
    onPause();
    onStep(Math.max(0, Math.min(last, i)), false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div data-tts-skip>
        <FrameStage frames={frames} f={shownF} width={width} height={height} fast={fast} instant={cued} />
      </div>
      {showLine && frames[shownF].line && <div data-tts-skip>{frames[shownF].line}</div>}
      {controls && (
        <div className="control-row" data-keep-anim-voice style={{ flexWrap: "wrap", alignItems: "center" }}>
          <button type="button" className="btn ghost" onClick={() => jump(0)} disabled={k === 0}>
            ⏮ Start over
          </button>
          <button type="button" className="btn ghost" onClick={() => jump(k - 1)} disabled={k === 0}>
            ◀ Back
          </button>
          <button
            type="button"
            className={playing ? "btn ghost" : "btn primary"}
            onClick={() => {
              if (playing) onPause();
              else {
                if (k >= last) onStep(0, false);
                onPlay();
              }
            }}
          >
            {playing ? "⏸️ Pause" : k >= last ? "▶️ Play again" : "▶️ Play"}
          </button>
          <button type="button" className="btn ghost" onClick={() => jump(k + 1)} disabled={k >= last}>
            Next ▶
          </button>
          <span className="muted small" aria-live="polite">
            Step {k + 1} of {frames.length}
          </span>
        </div>
      )}
      {controls && (
        <div aria-hidden="true" style={{ display: "flex", gap: 4 }}>
          {frames.map((_, i) => (
            <span
              key={i}
              onClick={() => jump(i)}
              style={{ flex: 1, height: 8, borderRadius: 4, cursor: "pointer", background: i === k ? "#2f6fd0" : i < k ? "#93b4ea" : "#dfe4ee" }}
            />
          ))}
        </div>
      )}
      {list && (
        <ol style={listStyle} data-tts-skip>
          {frames.slice(0, k + 1).map((fr, i) => (
            <li key={i} style={itemStyle(i === k)} onClick={() => jump(i)} {...(lookKey && i === k ? { "data-look-here-key": "" } : {})}>
              <span style={badgeStyle(i === k)}>{i + 1}</span>
              <span ref={(el) => void (itemRefs.current[i] = el)} style={{ flex: 1 }}>
                {fr.speak ? <span data-tts-say={fr.speak}>{fr.cap}</span> : fr.cap}
                {fr.work && <span style={{ display: "block", fontWeight: 800 }}>{fr.work}</span>}
              </span>
              <button
                type="button"
                className="btn ghost"
                aria-label="Read this step"
                onClick={(e) => {
                  e.stopPropagation();
                  say(i);
                }}
                style={{ flex: "none", padding: "2px 8px", minHeight: 0, fontSize: 14 }}
              >
                🔊
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/**
 * One step-by-step picture on its own (a "Now you try" replay, a Check show-it,
 * a Practice Show me): frames `from` … `to` of `frames`, on the stage of the
 * whole list (so nothing jumps). Plays on its own when `autoplay`.
 */
export function StepPlay({
  frames,
  from = 0,
  to,
  autoplay = true,
  voice = true,
  pace = "explore",
  controls = true,
  showLine,
  onEnd,
}: {
  frames: Frame[];
  showLine?: boolean;
  /** Optional: called when the last step has been shown (additive, 2026-12-04, MG5 Shapes round 3 SHC3-04: a right-answer replay tells the Check it has ended). */
  onEnd?: () => void;
  from?: number;
  to?: number;
  autoplay?: boolean;
  voice?: boolean;
  pace?: "explore" | "show" | "quick";
  controls?: boolean;
}) {
  const slice = frames.slice(from, (to ?? frames.length - 1) + 1);
  const reduce = reducedMotion();
  const [step, setStep] = useState(reduce && autoplay ? slice.length - 1 : 0);
  const [playing, setPlaying] = useState(autoplay && !reduce);
  return (
    <StepFramePlayer
      frames={slice}
      size={frameStageSize(frames)}
      step={step}
      playing={playing}
      onStep={(i) => setStep(i)}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnd={() => {
        setPlaying(false);
        onEnd?.();
      }}
      voice={voice}
      pace={pace}
      controls={controls}
      showLine={showLine}
    />
  );
}

export interface StepExample {
  id: string;
  /** The tab's text. */
  label: string;
  frames: Frame[];
  /** "Look here" spot id for this example. */
  spot?: string;
  /** The step a "Look here" jumps to, pauses at and reads. Without it, a "Look here" plays the example from step 1. */
  lookFrom?: number;
  /** More "Look here" ids on this example, each jumping to its own step. */
  moreSpots?: { spot: string; lookFrom?: number }[];
  /** Show each frame's `line` under the picture (see StepFramePlayerProps.showLine). */
  showLine?: boolean;
}

interface Walk {
  step: number;
  playing: boolean;
  sayKey: number;
  /** A "Look here" sent it to its step: it shows the step before, still, until the step is read (U12C1-04). */
  cued?: boolean;
}

/**
 * A unit's Watch examples, step by step (see the top of this file).
 * `layout="pair"`: the first two side by side (wrapping under on a narrow
 * screen), the rest as tabs next to a tab for the pair (`pairLabel`).
 * On the first visit the left example plays on its own, then the right one
 * (unless the student has started working elsewhere); then everything waits.
 */
export function StepCarousel({
  examples,
  label = "Watch",
  layout = "pair",
  pairLabel,
  autoplay = true,
  onExampleEnd,
}: {
  examples: StepExample[];
  label?: string;
  layout?: "pair" | "tabs";
  pairLabel?: string;
  autoplay?: boolean;
  /**
   * Optional (2026-12-07, MG7 Time round 6, L6-02; additive): called with an
   * example's id each time it reaches its last step (played to the end, or
   * stepped there by Next / a bar). E.g. a "Compare ways" box under a pair
   * opens only after both sides have played. Carousels without it are unchanged.
   */
  onExampleEnd?: (id: string) => void;
}) {
  const pair = layout === "pair" && examples.length >= 2;
  const [view, setView] = useState<string>(pair ? "__pair" : examples[0].id);
  const [walks, setWalks] = useState<Record<string, Walk>>({});
  const [lookId, setLookId] = useState<string | null>(null);
  const [quiet, setQuiet] = useState(false);
  const chain = useRef(autoplay && !reducedMotion());
  const rootRef = useRef<HTMLDivElement | null>(null);
  const watched = useWatchFirstSource();
  const lockedRef = useRef(false);
  lockedRef.current = useWatchFirstActive();
  const walk = (id: string): Walk => walks[id] ?? { step: 0, playing: false, sayKey: 0 };
  const patch = (id: string, p: Partial<Walk>, pauseOthers = false) =>
    setWalks((w) => {
      const next: Record<string, Walk> = {};
      for (const e of examples) {
        const cur = w[e.id] ?? { step: 0, playing: false, sayKey: 0 };
        next[e.id] = e.id === id ? { ...cur, ...p } : pauseOthers ? { ...cur, playing: false } : cur;
      }
      return next;
    });

  // First visit: the left example plays on its own (with its voice).
  useEffect(() => {
    if (!chain.current) return;
    const t = window.setTimeout(() => {
      if (chain.current) patch(examples[0].id, { playing: true }, true);
    }, 600);
    return () => window.clearTimeout(t);
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A tap outside the carousel (the student is working in the Check): the voice goes quiet
  // and the opening pass stops after the example that is playing. Play / Look here turn it back on.
  // Not while Watch first still locks the Check: then a tap outside (a 🔊, the page) leaves the
  // opening play alone, also in its first 0.6 s (MG2 Unit 7 step round 2, C2-01).
  useEffect(() => {
    const onTap = (e: MouseEvent) => {
      if (lockedRef.current) return;
      const root = rootRef.current;
      const t = e.target as Element | null;
      if (!root || !t || root.contains(t) || t.closest?.(KEEP_VOICE)) return;
      chain.current = false;
      setQuiet(true);
    };
    document.addEventListener("click", onTap, true);
    return () => document.removeEventListener("click", onTap, true);
  }, []);

  // The picture that last played, so a restart goes on with the one the student paused
  // (MG2 Unit 7 step round 3, C3-02).
  const lastPlayed = useRef<string | null>(null);
  useEffect(() => {
    const on = Object.entries(walks).find(([, w]) => w.playing);
    if (on) lastPlayed.current = on[0];
  }, [walks]);

  // A tap on the locked Check ("Watch the picture first.") with nothing playing: the picture
  // the student paused (else the open view's first one) plays on from its step and the opening
  // pass goes on, so its end opens the Check (as StepListCarousel; step round 3, C3-01).
  // It returns the exact picture to watch, so "Show me the picture" can scroll to it and outline
  // it (Mr. Lee 2026-12-05, all labs).
  const exEl = (id: string) => rootRef.current?.querySelector(`[data-watch-ex="${CSS.escape(id)}"]`) ?? null;
  useWatchFirstResume(() => {
    const on = Object.entries(walks).find(([, w]) => w.playing);
    if (on) return exEl(on[0]);
    const open = pair && view === "__pair" ? examples.slice(0, 2) : examples.filter((e) => e.id === view);
    const e = open.find((x) => x.id === lastPlayed.current) ?? open[0] ?? examples[0];
    if (reducedMotion()) return exEl(e.id);
    chain.current = true;
    setQuiet(false);
    setLookId(null);
    // A picture left on its last step starts over (its end is what opens the Check).
    const atEnd = walk(e.id).step >= e.frames.length - 1;
    patch(e.id, { playing: true, cued: false, ...(atEnd ? { step: 0 } : {}) }, true);
    return exEl(e.id);
  });

  useLookHereRequest((spot) => {
    let ex = examples.find((e) => e.spot === spot);
    let start = ex?.lookFrom;
    if (!ex) {
      ex = examples.find((e) => e.moreSpots?.some((m) => m.spot === spot));
      if (!ex) return;
      start = ex.moreSpots!.find((m) => m.spot === spot)!.lookFrom;
    }
    const target = ex;
    chain.current = false;
    setQuiet(false);
    const idx = examples.indexOf(target);
    setView(pair && idx < 2 ? "__pair" : target.id);
    setLookId(target.id);
    // Pause everything; jump to the step that teaches it, showing the step BEFORE it still (cued);
    // once the scroll and the "Look here" line are done (it waits for other reading to finish),
    // the picture moves forward into the step as it is read (U12C1-04, MG2 StepListPlayer's rule).
    // A step that moves no pieces (only rings) is shown and read in place (U12C2-03).
    const at = Math.max(0, Math.min(target.frames.length - 1, start ?? 0));
    const cue = start !== undefined && at > 0 && hasMotion(target.frames[at - 1], target.frames[at]);
    setWalks((w) => {
      const next: Record<string, Walk> = {};
      for (const e of examples) {
        const cur = w[e.id] ?? { step: 0, playing: false, sayKey: 0 };
        next[e.id] =
          e.id === target.id
            ? { ...cur, step: at, playing: false, cued: cue }
            : { ...cur, playing: false, cued: false };
      }
      return next;
    });
    // No step named: play the example from the start (it waits for the "Look here" line).
    window.setTimeout(() => patch(target.id, start === undefined ? { playing: true, cued: false } : { sayKey: Date.now() }), PLAY_AFTER_SCROLL_MS);
    watched();
  });

  const shown = pair && view === "__pair" ? examples.slice(0, 2) : [examples.find((e) => e.id === view) ?? examples[0]];

  const renderOne = (e: StepExample) => {
    const w = walk(e.id);
    const inner = (
      <StepFramePlayer
        frames={e.frames}
        step={w.step}
        playing={w.playing}
        voice={!quiet}
        sayKey={w.sayKey}
        cued={!!w.cued}
        onCued={() => patch(e.id, { cued: false })}
        lookKey={lookId === e.id}
        showLine={e.showLine}
        onStep={(i, auto) => {
          if (!auto) {
            chain.current = false;
            setQuiet(false);
          }
          // Reaching the last step by Next, a bar or a tap on a step counts as watched too, so a
          // student who steps ahead is not held for the whole autoplay (Mr. Lee 2026-12-05, all
          // labs; StepListCarousel already did this, MG2 C1-07).
          if (!auto && i >= e.frames.length - 1) watched();
          if (i >= e.frames.length - 1) onExampleEnd?.(e.id);
          patch(e.id, { step: i, cued: false, ...(auto ? {} : { sayKey: Date.now() }) });
        }}
        onPlay={() => {
          chain.current = false;
          setQuiet(false);
          setLookId(null);
          patch(e.id, { playing: true, cued: false }, true);
        }}
        onPause={() => {
          chain.current = false;
          patch(e.id, { playing: false });
        }}
        onEnd={() => {
          watched();
          onExampleEnd?.(e.id);
          patch(e.id, { playing: false });
          // The opening pass: the left one is done, the right one plays (only one at a time);
          // then each extra tab plays once and the carousel goes back to the pair (as the
          // Explore carousel: Mr. Lee 2026-12-03, C1-03; MG5 Place Value step round 1, SC1-01).
          // A tap outside (the student is in the Check) ends the pass, so nothing switches on its own then.
          const i = examples.indexOf(e);
          if (chain.current && i + 1 < examples.length) {
            const next = examples[i + 1];
            if (!(pair && i + 1 < 2)) setView(next.id);
            patch(next.id, { step: 0, playing: true, cued: false }, true);
          } else {
            if (chain.current && pair && examples.length > 2) setView("__pair");
            chain.current = false;
          }
        }}
      />
    );
    const wrapped = (e.moreSpots ?? []).reduce<ReactNode>((acc, m) => <div {...lookHereSpot(m.spot)}>{acc}</div>, inner);
    return (
      <div
        key={e.id}
        data-watch-ex={e.id}
        {...(e.spot ? lookHereSpot(e.spot) : {})}
        style={{
          flex: "1 1 320px",
          minWidth: 0,
          padding: 8,
          borderRadius: 14,
          border: `2px solid ${w.playing ? "rgba(124, 58, 237, 0.45)" : "transparent"}`,
          transition: "border-color .3s ease",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {pair && view === "__pair" && <div style={{ fontWeight: 800, fontSize: 18 }}>{e.label}</div>}
        {wrapped}
      </div>
    );
  };

  const tabs = pair
    ? examples.length > 2
      ? [{ id: "__pair", label: pairLabel ?? `${examples[0].label} and ${examples[1].label}` }, ...examples.slice(2).map((e) => ({ id: e.id, label: e.label }))]
      : null
    : examples.length > 1
      ? examples.map((e) => ({ id: e.id, label: e.label }))
      : null;

  return (
    <div ref={rootRef} data-anim-carousel="" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {tabs && (
        <div className="control-row" data-readaloud-part>
          <Segmented
            label={label}
            value={view}
            onChange={(id) => {
              chain.current = false;
              setQuiet(false);
              setLookId(null);
              setView(id);
              // Only one example plays at a time: a new tab starts at step 1 and plays.
              const first = id === "__pair" ? examples[0].id : id;
              setWalks((w) => {
                const next: Record<string, Walk> = {};
                for (const e of examples) {
                  const cur = w[e.id] ?? { step: 0, playing: false, sayKey: 0 };
                  next[e.id] = e.id === first && !reducedMotion() ? { ...cur, step: 0, playing: true, cued: false } : { ...cur, playing: false, cued: false };
                }
                return next;
              });
            }}
            options={tabs}
          />
        </div>
      )}
      <div data-anim-pair="" style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
        {shown.map(renderOne)}
      </div>
    </div>
  );
}

/*
 * The pacing, voice and list look above, shared with StepListPlayer.tsx (a step
 * list around any picture that can draw "step i": MG2 Unit 7, 2026-12-04).
 * Exports only; nothing above changes.
 */
export { HOLD_MS, estimateMs, nodeText, whenIdle, readStep, listStyle, itemStyle, badgeStyle };
