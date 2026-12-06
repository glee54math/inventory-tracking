import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ReadAloud } from "../tts/ReadAloud";
import { sayText } from "../tts/speechEngine";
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
 */

interface Ctx {
  active: boolean;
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
  const value = useMemo(
    () => ({ active: sources + loops > 0 && !seen, register, markSeen, registerLoop, loopCycled, registerResume, resume }),
    [sources, loops, seen, register, markSeen, registerLoop, loopCycled, registerResume, resume]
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
 * True while the Check is still locked ("Watch the picture first."). A picture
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

const NOTE = "👀 Watch the picture first. Then show what you know.";
const SAY = "Watch the picture first. Then show what you know.";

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

/** Greys its children ("Watch the picture first.") until the Explore picture has played once. */
export function WatchFirstGate({ children }: { children: ReactNode }) {
  const ctx = useContext(WatchFirstContext);
  const active = !!ctx?.active;
  const tts = useTtsEnabled();
  // A tap on the greyed Check says the note and scrolls up to the moving picture (C2-09).
  // If the picture is not moving (paused), it starts again (step round 2, C2-01).
  const remind = (speak: boolean) => {
    if (tts && speak) sayText("watch-first", SAY);
    const exact = ctx?.resume() ?? null;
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
