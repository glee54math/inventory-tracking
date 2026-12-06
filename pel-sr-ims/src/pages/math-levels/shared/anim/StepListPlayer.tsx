import { useEffect, useRef, useState, type ReactNode } from "react";
import { getState, play as playSpeech } from "../tts/speechEngine";
import { useTtsEnabled } from "../tts/ttsContext";
import { lookHereSpot, useLookHereRequest } from "../lib/lookHere";
import { Segmented } from "../engine/controls";
import { useWatchFirstActive, useWatchFirstResume, useWatchFirstSource } from "./watchFirst";
import { KEEP_VOICE, PLAY_AFTER_SCROLL_MS } from "./player";
import { reducedMotion } from "./timing";
import { HOLD_MS, badgeStyle, itemStyle, listStyle, readStep, whenIdle } from "./StepFramePlayer";

/*
 * Step by step around ANY picture (2026-12-04; first used by MG2 Unit 7
 * "Adding Ones to a Number"). The same design Mr. Lee approved for MG5
 * Extending (StepFramePlayer.tsx, mockup
 * _planning/reviews/MG5_ExtendingAdditionAndSubtractionLab/redesign-2026-12-04/):
 *
 *   - Every step stays on screen in a numbered list under the picture (its
 *     caption, and under it the written-work line the step adds). The current
 *     step is outlined. Nothing is replaced or erased.
 *   - The pace follows the voice: the next step starts after the step is read
 *     aloud AND the picture has finished acting it out, plus a hold (2.5 s
 *     Slow, 1.5 s Normal, 1 s Fast). Sound off: a reading-time estimate.
 *   - Start over, Back, Play / Pause (Pause holds the step), Next, a bar per
 *     step; a tap on a step jumps to it and reads it.
 *
 * StepFramePlayer only draws shared `Frame` lists. Here the picture is the
 * caller's own player, given as `draw(i, mode, show)`: the picture for step
 * `i` ("play": act the step out from the end of step i − 1; "end": the step's
 * end, still; "start": the start of the step (the end of step i − 1), still).
 * The pacing, voice and list look are StepFramePlayer's (imported).
 *
 * One rule for every step, step 1 too (MG2 Unit 7 step round 1, C1-01):
 *   - A step that is PLAYED acts itself out from its start: Play, Play again,
 *     Start over then Play, a tab, the pace moving on, Next (one step on).
 *   - A jump while paused (Back, Start over, a bar or a list tap) shows the
 *     step's end, still, so the picture agrees with the listed caption.
 *   - A "Look here" (`cued`) shows the start of its step, still, through the
 *     scroll and the "Look here" line; the step acts itself out when it is
 *     read (C1-02).
 *   - The still start of step 1 only on first load, before anything plays.
 *
 *   - StepListPlayer: one picture + list, controlled by its parent.
 *   - StepListPlay: one on its own (a Check show-it, a Practice Show me):
 *     steps `from`…`to`, no voice of its own, a quicker "show" pace.
 *   - StepListCarousel: tabs, each with one picture or a side-by-side pair.
 *     Only ONE picture plays at a time (the opening pass: left, then right).
 *     A Check "Look here" jumps to the step that teaches the missed step,
 *     pauses there with the earlier steps on screen, acts it out and reads it.
 */

export interface ListStep {
  /** The caption (read aloud). Keep it short for K–1. */
  cap: ReactNode;
  /** Spoken words when the caption's text isn't what to say. */
  speak?: string;
  /** The written-work line(s) this step adds, under the caption. */
  work?: ReactNode;
  /** How long the picture takes to act this step out at Explore pace (ms). The next step waits for it. */
  animMs?: number;
  /** The same at "show" pace (a Check show-it, a Practice Show me). */
  showMs?: number;
}

export type DrawMode = "play" | "end" | "start";
/** The picture at step `i` (an index into the whole list, also when a slice is shown). */
export type DrawStep = (i: number, mode: DrawMode, show: boolean) => ReactNode;

/** "show" pace (no voice): each step stays at least this long, then this hold. */
const SHOW_STEP_MIN = 1100;
const SHOW_HOLD = 700;

/** How long `steps` take at "show" pace (a Practice Show me's `showMeHoldMs`). */
export function listShowMs(steps: ListStep[]): number {
  return steps.reduce((s, st) => s + Math.max(SHOW_STEP_MIN, st.showMs ?? 0) + SHOW_HOLD, 0);
}

const ID = "step-walk:list";

export interface StepListPlayerProps {
  steps: ListStep[];
  draw: DrawStep;
  /** `steps` is a slice starting at this index of the whole list (draw gets whole-list indices). */
  base?: number;
  step: number;
  playing: boolean;
  /** Move to step `i` (auto: the pace moved on; else a button or a tap). */
  onStep: (i: number, auto: boolean) => void;
  onPlay: () => void;
  onPause: () => void;
  /** The last step has been read and held. */
  onEnd?: () => void;
  /** Read the steps aloud (the student's sound setting still applies). */
  voice?: boolean;
  /** Changes when the current step should be read once, without moving on (a jump, a Look here). */
  sayKey?: number;
  /**
   * A "Look here" sent the player to this step: show the step's start, still, until the next
   * `sayKey` read; then the step acts itself out as it is read, and `onCued` is called.
   */
  cued?: boolean;
  onCued?: () => void;
  /** On first load at step 1 and not playing, show the picture before step 1 (default); false: step 1's end. */
  before?: boolean;
  /** "explore": voice-paced; "show": quicker, no voice (a Check show-it, a Practice Show me). */
  pace?: "explore" | "show";
  controls?: boolean;
  list?: boolean;
  /** Mark the current step as the "Look here" line (yellow when the spot is lit). */
  lookKey?: boolean;
  /** Read the work lines aloud too (default: no; K–1 hears the caption only). */
  readWork?: boolean;
}

/** One picture with its step list, controlled by its parent (StepListCarousel / StepListPlay). */
export function StepListPlayer({
  steps,
  draw,
  base = 0,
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
  before = true,
  pace = "explore",
  controls = true,
  list = true,
  lookKey,
  readWork = false,
}: StepListPlayerProps) {
  const ttsOn = useTtsEnabled();
  const last = steps.length - 1;
  const k = Math.max(0, Math.min(last, step));
  const show = pace === "show";
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const id = useRef(`${ID}:${Math.random().toString(36).slice(2, 8)}`).current;
  const cbs = useRef({ onStep, onEnd, onCued });
  cbs.current = { onStep, onEnd, onCued };
  const cuedRef = useRef(cued);
  cuedRef.current = cued;
  // Read at the time of the read, so a voice change mid-wait (a tap outside quiets it) doesn't
  // cancel a waiting Look here (step round 2, C2-03).
  const speakRef = useRef(voice && ttsOn);
  speakRef.current = voice && ttsOn;

  // How the picture is drawn (the rule at the top of this file). `bump` changes when a cued
  // step is read (it acts out with its read). Each change of the drawing gets a new `seq`, so
  // the picture starts again; a re-render, or a Pause, keeps the drawing as it is.
  const [bump, setBump] = useState(0);
  const [track, setTrack] = useState(() => ({
    k,
    playing,
    cued,
    bump,
    seq: 0,
    mode: (playing ? "play" : cued || (k === 0 && before) ? "start" : "end") as DrawMode,
  }));
  let view = track;
  if (track.k !== k || track.playing !== playing || track.cued !== cued || track.bump !== bump) {
    let mode = track.mode;
    let seq = track.seq;
    if (bump !== track.bump) [mode, seq] = ["play", seq + 1];
    else if (cued && !track.cued) [mode, seq] = ["start", seq + 1];
    else if (playing && !track.playing) [mode, seq] = ["play", seq + 1];
    else if (k !== track.k) [mode, seq] = [playing || k === track.k + 1 ? "play" : "end", seq + 1];
    view = { k, playing, cued, bump, seq, mode };
    setTrack(view);
  }
  const mode = view.mode;
  const drawKey = `${k}:${view.seq}`;

  // Playing: read this step (Explore) and let the picture act it out, hold, then the next step.
  useEffect(() => {
    if (!playing) return;
    const hold = show ? SHOW_HOLD : HOLD_MS[getState().speed];
    const st = steps[k];
    const anim = (show ? st?.showMs : st?.animMs) ?? 0;
    let readDone = false;
    let animDone = false;
    let over = false;
    let tNext = 0;
    const maybe = () => {
      if (over || !readDone || !animDone) return;
      over = true;
      tNext = window.setTimeout(() => {
        if (k >= last) cbs.current.onEnd?.();
        else cbs.current.onStep(k + 1, true);
      }, hold);
    };
    const tAnim = window.setTimeout(() => {
      animDone = true;
      maybe();
    }, anim);
    let cancelIdle = () => {};
    let cancelRead = () => {};
    let tRead = 0;
    if (show) {
      // A show-it has no voice of its own (the Check reads its "Watch" line meanwhile): just a short look.
      tRead = window.setTimeout(() => {
        readDone = true;
        maybe();
      }, SHOW_STEP_MIN);
    } else {
      cancelIdle = whenIdle(() => {
        cancelRead = readStep(
          id,
          itemRefs.current[k],
          voice && ttsOn,
          () => {
            readDone = true;
            maybe();
          },
          0
        );
      });
    }
    return () => {
      window.clearTimeout(tAnim);
      window.clearTimeout(tRead);
      window.clearTimeout(tNext);
      cancelIdle();
      cancelRead();
    };
    // `steps` is rebuilt on each render by most callers; its timing for step k is what matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, k, last, voice, ttsOn, id, show]);

  // A jump or a Look here while paused: read the step once. A Look here (cued) also acts the
  // step out now, with its read, after the "Look here" line (whenIdle waits for it). The voice
  // setting is read from a ref, so quieting it mid-wait doesn't cancel the wait (C2-03): the
  // cued step still acts itself out, read aloud only if the voice is still on.
  const lastSay = useRef(sayKey);
  useEffect(() => {
    if (sayKey === undefined || sayKey === lastSay.current) return;
    lastSay.current = sayKey;
    if (playing || (!speakRef.current && !cuedRef.current)) return;
    let cancelRead = () => {};
    const cancelIdle = whenIdle(() => {
      if (cuedRef.current) {
        setBump((b) => b + 1);
        cbs.current.onCued?.();
      }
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
    // minWidth 0 (here, the picture box and the example box): a wide picture shrinks to a narrow column.
    <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 0, maxWidth: "100%" }}>
      <div key={drawKey} data-tts-skip style={{ minWidth: 0 }}>
        {draw(base + k, mode, show)}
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
            {playing ? "⏸️ Pause" : k >= last && (k > 0 || mode !== "start") ? "▶️ Play again" : "▶️ Play"}
          </button>
          <button type="button" className="btn ghost" onClick={() => jump(k + 1)} disabled={k >= last}>
            Next ▶
          </button>
          <span className="muted small" aria-live="polite">
            Step {k + 1} of {steps.length}
          </span>
        </div>
      )}
      {controls && (
        <div aria-hidden="true" style={{ display: "flex", gap: 4 }}>
          {steps.map((_, i) => (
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
          {steps.slice(0, k + 1).map((st, i) => (
            <li key={i} style={itemStyle(i === k)} onClick={() => jump(i)} {...(lookKey && i === k ? { "data-look-here-key": "" } : {})}>
              <span style={badgeStyle(i === k)}>{i + 1}</span>
              <span ref={(el) => void (itemRefs.current[i] = el)} style={{ flex: 1 }}>
                {st.speak ? <span data-tts-say={st.speak}>{st.cap}</span> : st.cap}
                {st.work && (
                  <span style={{ display: "block", fontWeight: 800 }} {...(readWork ? {} : { "data-tts-skip": "" })}>
                    {st.work}
                  </span>
                )}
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
 * One picture on its own: steps `from` … `to` of `steps` (a Check show-it, a
 * Practice Show me). Plays on its own when `autoplay`; by default with no
 * voice of its own and the quicker "show" pace.
 */
export function StepListPlay({
  steps,
  draw,
  from = 0,
  to,
  autoplay = true,
  voice = false,
  pace = "show",
  controls = true,
  list = true,
}: {
  steps: ListStep[];
  draw: DrawStep;
  from?: number;
  to?: number;
  autoplay?: boolean;
  voice?: boolean;
  pace?: "explore" | "show";
  controls?: boolean;
  list?: boolean;
}) {
  const slice = steps.slice(from, (to ?? steps.length - 1) + 1);
  const reduce = reducedMotion();
  const [step, setStep] = useState(reduce && autoplay ? slice.length - 1 : 0);
  const [playing, setPlaying] = useState(autoplay && !reduce);
  if (slice.length === 0) return null;
  return (
    <StepListPlayer
      steps={slice}
      base={from}
      draw={draw}
      step={step}
      playing={playing}
      onStep={(i) => setStep(i)}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnd={() => setPlaying(false)}
      // Reduced motion starts still on the last step: show that step's end, also for a one-step slice (C1-06).
      before={false}
      voice={voice}
      pace={pace}
      controls={controls}
      list={list}
    />
  );
}

export interface ListExample {
  /** Unique across all tabs (change it when the example's numbers change, so it starts over). */
  id: string;
  /** The heading over the picture (a way's icon and name). */
  head?: ReactNode;
  /** A short line under the heading (read aloud by Read all). */
  note?: ReactNode;
  steps: ListStep[];
  draw: DrawStep;
  /** "Look here" spot id for this example. */
  spot?: string;
  /** The step a "Look here" on `spot` jumps to (omit: it plays the example from step 1). */
  lookFrom?: number;
  /** More "Look here" ids on this example, each jumping to its own step. */
  moreSpots?: { spot: string; lookFrom?: number }[];
}

export interface ListTab {
  id: string;
  label: string;
  /** One picture, or a pair side by side (left, right; they stack on a narrow screen). */
  examples: ListExample[];
  /** Left out of the opening pass (e.g. a "Your numbers" tab). */
  noPass?: boolean;
}

interface Walk {
  step: number;
  playing: boolean;
  sayKey: number;
  /** A "Look here" sent it to its step: it holds that step's start until the step is read. */
  cued: boolean;
}
const fresh = (): Walk => ({ step: 0, playing: false, sayKey: 0, cued: false });

/**
 * A unit's Watch tabs, step by step (see the top of this file). The opening
 * pass (first visit): the first tab's left picture, then its right one; with
 * `passTabs`, then each next tab the same way (not `noPass` tabs). Once the
 * Check is open, a tap anywhere else ends the pass and pauses the picture that
 * is playing on its step (and quiets its voice). While "Watch first" still
 * locks the Check, taps outside the pictures leave them alone (no pause, no
 * quiet, the pass goes on), and a tap on the locked Check starts the open
 * tab's first picture again if nothing is playing (step round 2, C2-01). A tab
 * tap plays that tab: left, then right. `request` (its `key` changes): open tab
 * `tab` and play it from step 1 (e.g. "Your numbers" after a number changes).
 */
export function StepListCarousel({
  tabs,
  label = "Watch",
  autoplay = true,
  passTabs = false,
  request,
}: {
  tabs: ListTab[];
  label?: string;
  autoplay?: boolean;
  passTabs?: boolean;
  request?: { tab: string; key: number };
}) {
  const [view, setView] = useState<string>(tabs[0].id);
  const [walks, setWalks] = useState<Record<string, Walk>>({});
  const [lookId, setLookId] = useState<string | null>(null);
  const [quiet, setQuiet] = useState(false);
  /** What plays after the current picture ends: "all" (the opening pass), "tab" (the rest of this tab), or nothing. */
  const chain = useRef<"all" | "tab" | null>(autoplay && !reducedMotion() ? (passTabs ? "all" : "tab") : null);
  /** The student (or a request) already started something: the first-visit play must not take over. */
  const touched = useRef(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const watched = useWatchFirstSource();
  // While the Check is locked, nothing outside the picture may stop it (C2-01).
  const lockedRef = useRef(false);
  lockedRef.current = useWatchFirstActive();
  const all = tabs.flatMap((t) => t.examples.map((e) => ({ tab: t, e })));
  const walk = (id: string): Walk => walks[id] ?? fresh();
  /** Change example `id`; `only`: pause every other example (one plays at a time). */
  const patch = (id: string, p: Partial<Walk>, only = false) =>
    setWalks((w) => {
      const next: Record<string, Walk> = { ...w };
      for (const { e } of all) {
        const cur = w[e.id] ?? fresh();
        next[e.id] = e.id === id ? { ...cur, ...p } : only ? { ...cur, playing: false } : cur;
      }
      return next;
    });
  /** Open tab `tabId` and play its first picture from step 1 (the others pause). */
  const playTab = (tabId: string) => {
    touched.current = true;
    const t = tabs.find((x) => x.id === tabId) ?? tabs[0];
    setView(t.id);
    setLookId(null);
    if (reducedMotion()) return;
    patch(t.examples[0].id, { step: 0, playing: true, cued: false }, true);
  };

  // First visit: the first tab's left picture plays on its own (with its voice).
  useEffect(() => {
    if (!chain.current) return;
    const t = window.setTimeout(() => {
      if (chain.current && !touched.current) patch(tabs[0].examples[0].id, { playing: true }, true);
    }, 600);
    return () => window.clearTimeout(t);
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A tab request from outside (its key changes).
  const lastReq = useRef(request?.key);
  useEffect(() => {
    if (!request || request.key === lastReq.current) return;
    lastReq.current = request.key;
    chain.current = "tab";
    setQuiet(false);
    playTab(request.tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request?.key]);

  // A tap outside the carousel once the Check is open (the student is working in the Check): the
  // voice goes quiet and every picture pauses where it is (it keeps its step), so only one picture
  // moves on the page (Mr. Lee 2026-12-04, answer 5A; MG2 Unit 7 step round 1, C1-03). The step
  // that is moving finishes its motion; no next step or picture starts. Play, a tab or a Look
  // here start it again. While Watch first still locks the Check, a tap outside does nothing here:
  // a 🔊, "Read all" or the page must not pause the first example, end the opening pass, or stop
  // it before it starts in the first 0.6 s (step round 2, C2-01).
  useEffect(() => {
    const onTap = (ev: MouseEvent) => {
      if (lockedRef.current) return;
      const root = rootRef.current;
      const t = ev.target as Element | null;
      if (!root || !t || root.contains(t) || t.closest?.(KEEP_VOICE)) return;
      chain.current = null;
      setQuiet(true);
      setWalks((w) => {
        if (!Object.values(w).some((x) => x.playing)) return w;
        const next: Record<string, Walk> = {};
        for (const [id, x] of Object.entries(w)) next[id] = x.playing ? { ...x, playing: false } : x;
        return next;
      });
    };
    document.addEventListener("click", onTap, true);
    return () => document.removeEventListener("click", onTap, true);
  }, []);

  // The picture that last played, so a restart goes on with the one the student paused
  // (step round 3, C3-02).
  const lastPlayed = useRef<string | null>(null);
  useEffect(() => {
    const on = Object.entries(walks).find(([, x]) => x.playing);
    if (on) lastPlayed.current = on[0];
  }, [walks]);

  // A tap on the locked Check ("Watch the picture first.") with nothing playing: the picture the
  // student paused in the open tab (else its first picture) plays on from its step (from step 1
  // if it never started) and the pass goes on, so its end opens the Check (C2-01, C3-02). Its
  // read waits for the reminder line (whenIdle).
  // It returns the exact picture to watch ("Show me the picture", Mr. Lee 2026-12-05, all labs).
  const exEl = (id: string) => rootRef.current?.querySelector(`[data-watch-ex="${CSS.escape(id)}"]`) ?? null;
  useWatchFirstResume(() => {
    const on = Object.entries(walks).find(([, x]) => x.playing);
    if (on) return exEl(on[0]);
    const t = tabs.find((x) => x.id === view) ?? tabs[0];
    const e = t.examples.find((x) => x.id === lastPlayed.current) ?? t.examples[0];
    if (reducedMotion()) return exEl(e.id);
    touched.current = true;
    chain.current = passTabs && !t.noPass ? "all" : "tab";
    setQuiet(false);
    setLookId(null);
    patch(e.id, { playing: true, cued: false, ...(walk(e.id).step >= e.steps.length - 1 ? { step: 0 } : {}) }, true);
    return exEl(e.id);
  });

  useLookHereRequest((spot) => {
    let hit = all.find(({ e }) => e.spot === spot);
    let start = hit?.e.lookFrom;
    if (!hit) {
      hit = all.find(({ e }) => e.moreSpots?.some((m) => m.spot === spot));
      if (!hit) return;
      start = hit.e.moreSpots!.find((m) => m.spot === spot)!.lookFrom;
    }
    const { tab, e: target } = hit;
    chain.current = null;
    setQuiet(false);
    setView(tab.id);
    setLookId(target.id);
    // Pause everything; jump to the step that teaches it and hold that step's START still
    // (cued) through the scroll and the "Look here" line. Once they are done (the read waits for
    // other reading to finish), the step acts itself out as it is read (C1-01 / C1-02).
    setWalks((w) => {
      const next: Record<string, Walk> = { ...w };
      for (const { e } of all) {
        const cur = w[e.id] ?? fresh();
        next[e.id] = e.id === target.id ? { ...cur, step: Math.max(0, Math.min(target.steps.length - 1, start ?? 0)), playing: false, cued: true } : { ...cur, playing: false };
      }
      return next;
    });
    // No step named: play the example from step 1 (it waits for the "Look here" line).
    window.setTimeout(() => patch(target.id, start === undefined ? { playing: true, cued: false } : { sayKey: Date.now() }), PLAY_AFTER_SCROLL_MS);
    watched();
  });

  const tab = tabs.find((t) => t.id === view) ?? tabs[0];
  const pair = tab.examples.length > 1;

  const renderOne = (e: ListExample, tabNow: ListTab) => {
    const w = walk(e.id);
    const inner = (
      <StepListPlayer
        steps={e.steps}
        draw={e.draw}
        step={w.step}
        playing={w.playing}
        voice={!quiet}
        sayKey={w.sayKey}
        cued={w.cued}
        onCued={() => patch(e.id, { cued: false })}
        lookKey={lookId === e.id}
        onStep={(i, auto) => {
          if (!auto) {
            chain.current = null;
            setQuiet(false);
          }
          // Reaching the last step by a button or a tap counts as watched too (Next, a bar; C1-07).
          if (!auto && i >= e.steps.length - 1) watched();
          patch(e.id, { step: i, cued: false, ...(auto ? {} : { sayKey: Date.now() }) });
        }}
        onPlay={() => {
          chain.current = null;
          setQuiet(false);
          setLookId(null);
          patch(e.id, { playing: true, cued: false }, true);
        }}
        onPause={() => {
          chain.current = null;
          patch(e.id, { playing: false });
        }}
        onEnd={() => {
          watched();
          patch(e.id, { playing: false });
          // Only one picture at a time: the next one in this tab (left, then right), then (the
          // opening pass) the next tab.
          const idx = tabNow.examples.indexOf(e);
          if (chain.current && idx >= 0 && idx < tabNow.examples.length - 1) {
            patch(tabNow.examples[idx + 1].id, { step: 0, playing: true, cued: false }, true);
            return;
          }
          if (chain.current === "all") {
            const order = tabs.filter((t) => !t.noPass);
            const nextTab = order[order.indexOf(tabNow) + 1];
            if (nextTab) {
              playTab(nextTab.id);
              return;
            }
          }
          chain.current = null;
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
        {e.head && (
          <div style={{ fontWeight: 800, fontSize: 18 }} data-readaloud-part>
            {e.head}
          </div>
        )}
        {e.note}
        <div style={{ minWidth: 0 }}>{wrapped}</div>
      </div>
    );
  };

  return (
    // minWidth 0: a long tab row must not widen the pictures past a narrow screen (it scrolls instead).
    <div ref={rootRef} data-anim-carousel="" style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0, maxWidth: "100%" }}>
      {tabs.length > 1 && (
        <div className="control-row" data-readaloud-part style={{ maxWidth: "100%", overflowX: "auto" }}>
          <Segmented
            label={label}
            value={view}
            onChange={(id) => {
              chain.current = "tab";
              setQuiet(false);
              playTab(id);
            }}
            options={tabs.map((t) => ({ id: t.id, label: t.label }))}
          />
        </div>
      )}
      <div data-anim-pair={pair ? "" : undefined} style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
        {tab.examples.map((e) => renderOne(e, tab))}
      </div>
    </div>
  );
}
