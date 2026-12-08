import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ReadAloud } from "../tts/ReadAloud";
import { getState, isTtsSupported, sayText, subscribe } from "../tts/speechEngine";
import { useTtsEnabled } from "../tts/ttsContext";
import { reducedMotion } from "./timing";

/*
 * "Watch first" (Mr. Lee 2026-12-01, MG1 animation review; K–5): on a unit's
 * first visit, the Check for Understanding waits (greyed, "Watch the picture
 * first.") until the Explore animation has played once (about 15–20 s):
 *   - a carousel / Play picture: its FIRST example has played through;
 *   - no carousel, but pictures that loop on their own (MG2 Units 1–6, round
 *     2 decision): the unit's first looping picture has gone round once.
 * No wait on later visits (remembered per student + lab + unit: the shell
 * puts the student id in the key, round 2 C2-06), with reduced motion, or in
 * a unit with no moving Explore picture.
 *
 *   Shell:   <ExploreArea resetKey={unit.id} watchFirst={`MG1:${studentId}:${unit.id}`}>
 *   Source:  ExploreCarousel reports itself; a hand-built Play/Stop picture
 *            calls `const seen = useWatchFirstSource();` and `seen()` when its
 *            first example has played through. Looping pictures (useSteps
 *            loop) report themselves.
 *            A step player may also call `useWatchFirstActive()` (while the
 *            Check is locked, a tap outside the picture must not stop it) and
 *            `useWatchFirstResume(fn)` (a tap on the locked Check starts the
 *            paused picture again). StepListCarousel and StepCarousel do both
 *            (MG2 Unit 7 step rounds 2–3).
 *   Gate:    CheckSequence (KCheck) wraps itself in <WatchFirstGate>. Tapping
 *            the greyed Check says "Watch the picture first." and scrolls up
 *            to the picture (round 2, C2-09 / E2-11), and calls the resume
 *            a step player registered, if any.
 * Without `watchFirst` on ExploreArea nothing waits (other labs unchanged).
 *
 * 2026-12-08 (Mr. Lee, rule page B4 "A: adopt for all K–5" + "Lock until it plays"): the Check is
 * NO LONGER greyed at the start. A student who knows it may skip the Watch and answer. But a
 * MISS before the Watch's first example has played (skipped + missed) greys the Check, scrolls to
 * that question's Look here spot and plays it; the Check opens again once that part has been
 * read (the voice stops for a moment; about 6 s with the sound off; at most 25 s). Once per
 * question part. Students who watched first keep the usual help (hint + Look here). Each
 * "skipped + missed" is counted in localStorage (mathlab.skipMiss.<key>) for a teacher report.
 * `active` (and useWatchFirstActive) now means "the Check is locked for a miss".
 */

interface Ctx {
  /** The Check is greyed now (a miss after skipping; see above). */
  active: boolean;
  /** The Watch's first example has not played yet (a miss now is "skipped + missed"). */
  unseen: boolean;
  /** Grey the Check until the Look here part has played. False if the Watch was seen. */
  lockForMiss: () => boolean;
  register: () => () => void;
  markSeen: () => void;
  registerLoop: (token: object) => () => void;
  loopCycled: (token: object) => void;
  /**
   * The source's "start the picture to watch again" (a tap on the locked Check; step round 2
   * C2-01). It returns the element of the exact picture the student must watch, if it knows it
   * (Mr. Lee 2026-12-05: "Show me the picture", all labs).
   */
  registerResume: (fn: () => Element | null | void) => () => void;
  resume: () => Element | null;
}

const WatchFirstContext = createContext<Ctx | null>(null);

const STORE = "mathlab.watchFirst.";
const SKIP_MISS = "mathlab.skipMiss.";
/** The miss lock opens this long after the voice stops (it may pause between steps). */
const MISS_QUIET_MS = 1200;
/** …but never before this. */
const MISS_MIN_MS = 2500;
/** With the sound off: a reading-time guess for one step. */
const MISS_SILENT_MS = 6000;
/** Never locked longer than this. */
const MISS_MAX_MS = 25000;

function loadSeen(key: string): boolean {
  try {
    return localStorage.getItem(STORE + key) === "1";
  } catch {
    return false;
  }
}

function WatchFirstInner({ storageKey, children }: { storageKey: string; children: ReactNode }) {
  const [seen, setSeen] = useState(() => reducedMotion() || loadSeen(storageKey));
  const [sources, setSources] = useState(0);
  const [loops, setLoops] = useState(0);
  // Looping pictures in mount order: the first one is "the unit's first looping picture".
  const loopTokens = useRef<object[]>([]);
  const register = useCallback(() => {
    setSources((n) => n + 1);
    return () => setSources((n) => n - 1);
  }, []);
  const markSeen = useCallback(() => {
    setSeen(true);
    try {
      localStorage.setItem(STORE + storageKey, "1");
    } catch {
      /* storage blocked: it still opens for this visit */
    }
  }, [storageKey]);
  const registerLoop = useCallback((token: object) => {
    loopTokens.current.push(token);
    setLoops((n) => n + 1);
    return () => {
      loopTokens.current = loopTokens.current.filter((t) => t !== token);
      setLoops((n) => n - 1);
    };
  }, []);
  // A carousel / Play picture is the source when there is one; loops count only without it.
  const sourcesRef = useRef(sources);
  sourcesRef.current = sources;
  const loopCycled = useCallback(
    (token: object) => {
      if (sourcesRef.current === 0 && loopTokens.current[0] === token) markSeen();
    },
    [markSeen]
  );
  const resumeRef = useRef<(() => Element | null | void) | null>(null);
  const registerResume = useCallback((fn: () => Element | null | void) => {
    resumeRef.current = fn;
    return () => {
      if (resumeRef.current === fn) resumeRef.current = null;
    };
  }, []);
  const resume = useCallback(() => resumeRef.current?.() ?? null, []);
  const unseen = sources + loops > 0 && !seen;
  const unseenRef = useRef(unseen);
  unseenRef.current = unseen;
  const [locked, setLocked] = useState(false);
  const stopWatch = useRef<() => void>(() => {});
  const lockForMiss = useCallback(() => {
    if (!unseenRef.current) return false;
    try {
      const k = SKIP_MISS + storageKey;
      localStorage.setItem(k, String(Number(localStorage.getItem(k) ?? 0) + 1));
    } catch {
      /* storage blocked */
    }
    stopWatch.current();
    setLocked(true);
    const t0 = Date.now();
    const voice = isTtsSupported() && getState().autoRead === true;
    let heard = false;
    let quiet = 0;
    // The miss's own feedback line starts first; only the picture's voice after it counts.
    let feedbackId: string | null = getState().playingId;
    const open = () => {
      stopWatch.current();
      setLocked(false);
    };
    const onSpeech = () => {
      const id = getState().playingId;
      if (id !== null && feedbackId === null && Date.now() - t0 < 700) feedbackId = id;
      if (id !== null && id !== feedbackId) {
        heard = true;
        window.clearTimeout(quiet);
      } else if (heard) {
        window.clearTimeout(quiet);
        quiet = window.setTimeout(open, Math.max(MISS_QUIET_MS, MISS_MIN_MS - (Date.now() - t0)));
      }
    };
    const unsub = voice ? subscribe(onSpeech) : () => {};
    const fallback = window.setTimeout(open, voice ? MISS_MAX_MS : MISS_SILENT_MS);
    stopWatch.current = () => {
      unsub();
      window.clearTimeout(quiet);
      window.clearTimeout(fallback);
      stopWatch.current = () => {};
    };
    return true;
  }, [storageKey]);
  useEffect(() => () => stopWatch.current(), []);
  const value = useMemo(
    () => ({ active: locked, unseen, lockForMiss, register, markSeen, registerLoop, loopCycled, registerResume, resume }),
    [locked, unseen, lockForMiss, register, markSeen, registerLoop, loopCycled, registerResume, resume]
  );
  return <WatchFirstContext.Provider value={value}>{children}</WatchFirstContext.Provider>;
}

/** Turns "Watch first" on for one unit's Explore (keyed, so a new unit starts fresh). */
export function WatchFirstProvider({ storageKey, children }: { storageKey: string; children: ReactNode }) {
  return (
    <WatchFirstInner key={storageKey} storageKey={storageKey}>
      {children}
    </WatchFirstInner>
  );
}

/**
 * A moving Explore picture that the Check should wait for. Registers while
 * mounted; call the returned function once its first example has played.
 * Outside a WatchFirstProvider it does nothing.
 */
export function useWatchFirstSource(): () => void {
  const ctx = useContext(WatchFirstContext);
  const register = ctx?.register;
  useEffect(() => register?.(), [register]);
  const markRef = useRef(ctx?.markSeen);
  markRef.current = ctx?.markSeen;
  return useCallback(() => markRef.current?.(), []);
}

/**
 * A picture that loops on its own (useSteps loop). Registers while `on`;
 * call the returned function each time it goes round. Only the first
 * looping picture, in a unit without a carousel, opens the Check.
 */
export function useWatchFirstLoop(on: boolean): () => void {
  const ctx = useContext(WatchFirstContext);
  const token = useRef({});
  const registerLoop = ctx?.registerLoop;
  useEffect(() => (on && registerLoop ? registerLoop(token.current) : undefined), [on, registerLoop]);
  const cycledRef = useRef(ctx?.loopCycled);
  cycledRef.current = ctx?.loopCycled;
  return useCallback(() => cycledRef.current?.(token.current), []);
}

/**
 * A miss in the Check: if the Watch was skipped, grey the Check until the Look here part has
 * played and return true (the caller then scrolls to and plays its Look here spot).
 * Outside a WatchFirstProvider, or once the Watch has played, it returns false.
 */
export function useWatchMissLock(): () => boolean {
  const ctx = useContext(WatchFirstContext);
  const ref = useRef(ctx?.lockForMiss);
  ref.current = ctx?.lockForMiss;
  return useCallback(() => ref.current?.() ?? false, []);
}

/**
 * True while the Check is locked (since 2026-12-08: only after a miss when the Watch was skipped). A picture
 * uses it so that nothing outside it pauses or quiets its first example while
 * the student waits (MG2 Unit 7 step round 2, C2-01). False outside a provider.
 */
export function useWatchFirstActive(): boolean {
  return !!useContext(WatchFirstContext)?.active;
}

/**
 * A source's way to get its first example moving again: called when the
 * student taps the locked Check and nothing is playing (step round 2, C2-01).
 * The latest `fn` is used. Outside a WatchFirstProvider it does nothing.
 */
export function useWatchFirstResume(fn: () => Element | null | void): void {
  const ctx = useContext(WatchFirstContext);
  const fnRef = useRef(fn);
  fnRef.current = fn;
  const registerResume = ctx?.registerResume;
  useEffect(() => registerResume?.(() => fnRef.current()), [registerResume]);
}

const NOTE = "👀 Watch this part first. Then try again.";
const SAY = "Watch this part first. Then try again.";

/*
 * "Show me the picture" (Mr. Lee 2026-12-05, all labs): the student could not tell WHICH picture
 * to watch. A button under the note (and a tap on the greyed Check) scrolls to the exact picture
 * that opens the Check, starts it again if it is not moving, and outlines it ("Watch this")
 * until the Check opens.
 */
const MARK = "data-watch-here";
const CSS = `
[${MARK}] { position: relative; outline: 4px solid #7c3aed; outline-offset: 6px; border-radius: 12px; box-shadow: 0 0 0 12px rgba(124,58,237,.12); scroll-margin-top: 150px; }
[${MARK}]::before { content: "👀 Watch this"; position: absolute; top: -20px; left: 8px; z-index: 3; background: #7c3aed; color: #fff; font-weight: 800; font-size: 15px; padding: 2px 12px; border-radius: 999px; pointer-events: none; }
`;
let cssAdded = false;
function addCss() {
  if (cssAdded || typeof document === "undefined") return;
  cssAdded = true;
  const el = document.createElement("style");
  el.setAttribute("data-watch-first-css", "");
  el.textContent = CSS;
  document.head.appendChild(el);
}
function clearMarks() {
  document.querySelectorAll(`[${MARK}]`).forEach((n) => n.removeAttribute(MARK));
}

/** Greys its children ("Watch this part first.") while a miss after skipping plays its Look here part. */
export function WatchFirstGate({ children }: { children: ReactNode }) {
  const ctx = useContext(WatchFirstContext);
  const active = !!ctx?.active;
  const tts = useTtsEnabled();
  // A tap on the greyed Check says the note and scrolls up to the moving picture (C2-09).
  // If the picture is not moving (paused), it starts again (step round 2, C2-01).
  const remind = (speak: boolean) => {
    if (tts && speak) sayText("watch-first", SAY);
    // The part being played for the miss (its Look here spot), else the first example.
    const lit = document.querySelector(".look-here-on");
    const exact = lit ?? ctx?.resume() ?? null;
    const target = exact ?? document.querySelector("[data-anim-carousel], [data-step-say]");
    if (!target) return;
    addCss();
    clearMarks();
    target.setAttribute(MARK, "");
    target.scrollIntoView({ behavior: "smooth", block: exact ? "start" : "center" });
  };
  // The outline stays on the picture until the Check opens.
  useEffect(() => {
    if (!active) clearMarks();
  }, [active]);
  useEffect(() => () => clearMarks(), []);
  // Same tree either way, so nothing under it remounts when it opens.
  return (
    <div data-no-anim-voice="">
      {active && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 12px", margin: "0 0 8px" }}>
          <ReadAloud as="p" className="watch-first-note" style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>
            {NOTE}
          </ReadAloud>
          <button type="button" className="btn" data-no-tryme="" data-keep-anim-voice="" data-watch-show="" onClick={() => remind(false)}>
            👀 Show me the picture
          </button>
        </div>
      )}
      <div style={{ position: "relative" }}>
        <div
          inert={active}
          aria-disabled={active || undefined}
          style={active ? { opacity: 0.4, filter: "grayscale(0.6)", pointerEvents: "none", userSelect: "none" } : undefined}
        >
          {children}
        </div>
        {active && (
          <button
            type="button"
            aria-label="Watch the picture first"
            data-no-tryme=""
            data-keep-anim-voice=""
            onClick={() => remind(true)}
            style={{ position: "absolute", inset: 0, background: "transparent", border: "none", cursor: "pointer" }}
          />
        )}
      </div>
    </div>
  );
}
