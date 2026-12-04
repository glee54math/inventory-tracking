import { isValidElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FrameStage, type Frame, type Piece } from "./BlockFramePlayer";
import { getState, play as playSpeech, speechStarted, stop as stopSpeech, subscribe } from "../tts/speechEngine";
import { useTtsEnabled } from "../tts/ttsContext";
import { lookHereSpot, useLookHereRequest } from "../lib/lookHere";
import { Segmented } from "../engine/controls";
import { useWatchFirstSource } from "./watchFirst";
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
  const hold = pace === "show" ? 900 : HOLD_MS[getState().speed];
  return frames.reduce((s, f) => s + Math.max(1600, estimateMs(`${f.speak ?? nodeText(f.cap)} ${nodeText(f.work)}`)) + hold, 0);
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
function readStep(id: string, el: Element | null, voice: boolean, done: () => void, hold: number): () => void {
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
  } else t = window.setTimeout(finish, Math.max(1600, estimateMs(text)));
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
  /** Pause after each step: "explore" (2.5 s on Slow) or "show" (shorter, a Check show-it). */
  pace?: "explore" | "show";
  /** Hide the buttons (a still Check picture that moves only when a step is answered). */
  controls?: boolean;
  /** Hide the step list. */
  list?: boolean;
  /** Mark the current step as the "Look here" line (yellow when the spot is lit). */
  lookKey?: boolean;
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
  pace = "explore",
  controls = true,
  list = true,
  lookKey,
}: StepFramePlayerProps) {
  const ttsOn = useTtsEnabled();
  const last = frames.length - 1;
  const k = Math.max(0, Math.min(last, step));
  const { width, height } = size ?? frameStageSize(frames);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const id = useRef(`${ID}:${Math.random().toString(36).slice(2, 8)}`).current;
  const prevStep = useRef(k);
  const fast = k < prevStep.current;
  useEffect(() => {
    prevStep.current = k;
  }, [k]);
  const cbs = useRef({ onStep, onEnd });
  cbs.current = { onStep, onEnd };
  const hold = pace === "show" ? 900 : HOLD_MS[getState().speed];

  // Playing: read this step, hold, then the next step (or the end).
  useEffect(() => {
    if (!playing) return;
    let cancelRead = () => {};
    const cancelIdle = whenIdle(() => {
      cancelRead = readStep(id, itemRefs.current[k], voice && ttsOn, () => {
        if (k >= last) cbs.current.onEnd?.();
        else cbs.current.onStep(k + 1, true);
      }, hold);
    });
    return () => {
      cancelIdle();
      cancelRead();
    };
  }, [playing, k, last, voice, ttsOn, id, hold]);

  // A jump or a Look here while paused: read the step once.
  const lastSay = useRef(sayKey);
  useEffect(() => {
    if (sayKey === undefined || sayKey === lastSay.current) return;
    lastSay.current = sayKey;
    if (playing || !voice || !ttsOn) return;
    let cancelRead = () => {};
    const cancelIdle = whenIdle(() => {
      cancelRead = readStep(id, itemRefs.current[k], true, () => {}, 0);
    });
    return () => {
      cancelIdle();
      cancelRead();
    };
  }, [sayKey, playing, voice, ttsOn, id, k]);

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
        <FrameStage frames={frames} f={k} width={width} height={height} fast={fast} />
      </div>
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
}: {
  frames: Frame[];
  from?: number;
  to?: number;
  autoplay?: boolean;
  voice?: boolean;
  pace?: "explore" | "show";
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
      onEnd={() => setPlaying(false)}
      voice={voice}
      pace={pace}
      controls={controls}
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
}

interface Walk {
  step: number;
  playing: boolean;
  sayKey: number;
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
}: {
  examples: StepExample[];
  label?: string;
  layout?: "pair" | "tabs";
  pairLabel?: string;
  autoplay?: boolean;
}) {
  const pair = layout === "pair" && examples.length >= 2;
  const [view, setView] = useState<string>(pair ? "__pair" : examples[0].id);
  const [walks, setWalks] = useState<Record<string, Walk>>({});
  const [lookId, setLookId] = useState<string | null>(null);
  const [quiet, setQuiet] = useState(false);
  const chain = useRef(autoplay && !reducedMotion());
  const rootRef = useRef<HTMLDivElement | null>(null);
  const watched = useWatchFirstSource();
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
  useEffect(() => {
    const onTap = (e: MouseEvent) => {
      const root = rootRef.current;
      const t = e.target as Element | null;
      if (!root || !t || root.contains(t) || t.closest?.(KEEP_VOICE)) return;
      chain.current = false;
      setQuiet(true);
    };
    document.addEventListener("click", onTap, true);
    return () => document.removeEventListener("click", onTap, true);
  }, []);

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
    // Pause everything; jump to the step that teaches it; read it once the scroll and the
    // "Look here" line are done (it waits for other reading to finish).
    setWalks((w) => {
      const next: Record<string, Walk> = {};
      for (const e of examples) {
        const cur = w[e.id] ?? { step: 0, playing: false, sayKey: 0 };
        next[e.id] = e.id === target.id ? { ...cur, step: Math.max(0, Math.min(target.frames.length - 1, start ?? 0)), playing: false } : { ...cur, playing: false };
      }
      return next;
    });
    // No step named: play the example from the start (it waits for the "Look here" line).
    window.setTimeout(() => patch(target.id, start === undefined ? { playing: true } : { sayKey: Date.now() }), PLAY_AFTER_SCROLL_MS);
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
        lookKey={lookId === e.id}
        onStep={(i, auto) => {
          if (!auto) {
            chain.current = false;
            setQuiet(false);
          }
          patch(e.id, { step: i, ...(auto ? {} : { sayKey: Date.now() }) });
        }}
        onPlay={() => {
          chain.current = false;
          setQuiet(false);
          setLookId(null);
          patch(e.id, { playing: true }, true);
        }}
        onPause={() => {
          chain.current = false;
          patch(e.id, { playing: false });
        }}
        onEnd={() => {
          watched();
          patch(e.id, { playing: false });
          // The opening pass: the left one is done, the right one plays (only one at a time).
          if (chain.current && pair && e.id === examples[0].id) patch(examples[1].id, { playing: true }, true);
          else chain.current = false;
        }}
      />
    );
    const wrapped = (e.moreSpots ?? []).reduce<ReactNode>((acc, m) => <div {...lookHereSpot(m.spot)}>{acc}</div>, inner);
    return (
      <div
        key={e.id}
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
                  next[e.id] = e.id === first && !reducedMotion() ? { ...cur, step: 0, playing: true } : { ...cur, playing: false };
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
