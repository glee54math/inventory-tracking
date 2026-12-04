import { useEffect, useRef, useState, type RefObject } from "react";
import { getState } from "../tts/speechEngine";
import { reducedMotion } from "./timing";

/*
 * Play / Stop for a moving Explore picture (2026-12-01; was copied in 4 MG2
 * units). All grades. The picture itself is any player that takes
 * `playing`, `onFinished` and (optionally) `keepEnd`, keyed by `run` so each
 * Play starts from the "before" picture.
 *
 *   const p = usePlayer({ autoplay: true });
 *   <PlayStopButton playing={p.playing} onClick={p.toggle} />
 *   <SomePlayer key={`${id}-${p.run}`} playing={p.playing} keepEnd={p.lookOnce} onFinished={...} />
 *   useLookHereRequest((id) => id === "my-spot" && p.playOnceAfterScroll());
 *   <div ref={p.rootRef}>…the picture and its buttons…</div>   // optional: quiet on taps elsewhere
 */

/** After the scroll, wait (at most this long) for the "Look here" line to finish before playing (round 2, C2-02). */
const LOOK_LINE_WAIT_MAX = 6000;

/** Wait for a "Look here" scroll to land before playing (MG2 C1-14). */
export const PLAY_AFTER_SCROLL_MS = 700;

export interface Player {
  playing: boolean;
  /** Bumps on every Play: use it in the picture's key so it starts over. */
  run: number;
  /** True while a "Look here" plays its example once (hold the end; don't move on). */
  lookOnce: boolean;
  /** Play from the start (a fresh run). */
  play: () => void;
  stop: () => void;
  /**
   * Pause (Mr. Lee 2026-12-04, all labs): hold the picture at the step it is on.
   * The next play() / playOnce() goes on from there instead of starting over.
   */
  pause: () => void;
  /** True after pause(), until it plays again or starts over. */
  paused: boolean;
  /** The ▶️ Play / ⏹️ Stop button. */
  toggle: () => void;
  /** Stop and forget a Look-here play (a tab or number was changed by hand). */
  reset: () => void;
  /**
   * A CFU "Look here": stop now (the picture goes back to its start while the
   * page scrolls), then play once after the scroll and hold the end.
   */
  playOnceAfterScroll: () => void;
  setPlaying: (v: boolean) => void;
  /** Start the picture over (a new run) without playing: e.g. numbers changed, back to the "?". */
  bump: () => void;
  /** Play this example once from the start and hold its end (a tab tapped by hand; MG1 C1-10). */
  playOnce: () => void;
  /**
   * Step captions are read aloud now (2026-12-01): while playing, until
   * `hush()` (call it after one full pass of an autoplaying loop, so it
   * doesn't talk forever). Any Play / Look here / tab play turns it back on.
   * Wrap the picture in <SpeakSteps on={p.speak}>.
   */
  speak: boolean;
  hush: () => void;
  /**
   * Put on the element around the picture and its own buttons (round 2,
   * C2-01): a tap anywhere else on the page (the Check, a stepper, a count
   * button) hushes the captions for the rest of this pass; the pictures keep
   * moving. Play, a tab or a Look here turns the voice back on. Taps on an
   * element marked `data-keep-anim-voice` don't hush, nor do taps on the
   * read-aloud controls ("Turn on sound", Read to me, speed: round 3, C3-01).
   * Only a real tap (`click`) hushes, not the start of a scroll (C3-02).
   * Leave it off: never hushed.
   */
  rootRef: RefObject<HTMLDivElement | null>;
}

/** Taps here never hush or move the picture voice: marked spots and the read-aloud controls (C3-01). */
export const KEEP_VOICE = "[data-keep-anim-voice], .tts-toolbar, .tts-sound-banner";

export function usePlayer({ autoplay = false }: { autoplay?: boolean } = {}): Player {
  // Autoplay (K–5 rule): start on its own; reduced motion waits for Play (then shows the after picture).
  const [playing, setPlaying] = useState(() => autoplay && !reducedMotion());
  const [run, setRun] = useState(0);
  const [lookOnce, setLookOnce] = useState(false);
  const [talk, setTalk] = useState(true);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onTap = (e: MouseEvent) => {
      const root = rootRef.current;
      const t = e.target as Element | null;
      if (!root || !t || root.contains(t) || t.closest?.(KEEP_VOICE)) return;
      // A side-by-side pair counts as one picture: a tap on either side never hushes the other
      // (MK3 anim review round 2, C2-16; all labs using layout="pair").
      const pairEl = root.closest?.("[data-anim-pair]");
      if (pairEl && pairEl.contains(t)) return;
      setTalk(false);
    };
    document.addEventListener("click", onTap, true);
    return () => document.removeEventListener("click", onTap, true);
  }, []);

  const play = () => {
    setTalk(true);
    setLookOnce(false);
    if (paused) {
      // Go on from the paused step (no new run).
      setPaused(false);
      setPlaying(true);
      return;
    }
    setRun((r) => r + 1);
    setPlaying(true);
  };
  const stop = () => {
    window.clearTimeout(timer.current);
    setPaused(false);
    setPlaying(false);
  };
  const pause = () => {
    window.clearTimeout(timer.current);
    setPlaying(false);
    setPaused(true);
  };
  return {
    playing,
    run,
    lookOnce,
    play,
    stop,
    pause,
    paused,
    toggle: () => (playing ? pause() : play()),
    reset: () => {
      stop();
      setLookOnce(false);
    },
    playOnceAfterScroll: () => {
      stop();
      setTalk(true);
      setLookOnce(false);
      setRun((r) => r + 1);
      // After the scroll, and after the "Look here" line has been read (C2-02), so the
      // example's first captions are heard, not skipped under that line.
      const started = Date.now();
      const go = () => {
        const reading = getState().playingId;
        if (reading !== null && !reading.startsWith("anim-step") && Date.now() - started < LOOK_LINE_WAIT_MAX) {
          timer.current = window.setTimeout(go, 150);
          return;
        }
        setLookOnce(true);
        setRun((r) => r + 1);
        setPlaying(true);
      };
      timer.current = window.setTimeout(go, PLAY_AFTER_SCROLL_MS);
    },
    setPlaying,
    bump: () => {
      setPaused(false);
      setRun((r) => r + 1);
    },
    playOnce: () => {
      window.clearTimeout(timer.current);
      setTalk(true);
      if (paused) {
        // Go on from the paused step (and hold the end, like any play-once).
        setPaused(false);
        setLookOnce(true);
        setPlaying(true);
        return;
      }
      setLookOnce(true);
      setRun((r) => r + 1);
      setPlaying(true);
    },
    speak: playing && talk,
    hush: () => setTalk(false),
    rootRef,
  };
}

/** The shared ▶️ Play / ⏸️ Pause button (shared button look: primary to play, ghost to pause). Pause holds the picture (2026-12-04). */
export function PlayStopButton({ playing, onClick, playLabel = "▶️ Play", stopLabel = "⏸️ Pause" }: { playing: boolean; onClick: () => void; playLabel?: string; stopLabel?: string }) {
  return (
    <button type="button" className={playing ? "btn ghost" : "btn primary"} onClick={onClick}>
      {playing ? stopLabel : playLabel}
    </button>
  );
}
