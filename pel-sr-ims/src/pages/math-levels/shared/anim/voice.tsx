import { createContext, useContext, useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { getState, sayText, speechStarted, stop as stopSpeech } from "../tts/speechEngine";
import { useTtsEnabled } from "../tts/ttsContext";
import { sayStyle } from "./Equation";

/*
 * Spoken step captions (Mr. Lee 2026-12-01, MG1 animation review C1-01 +
 * E1-03; all labs). A moving picture's caption ("Next row.", "Go up one
 * row.") is read aloud as it appears, so a non-reader hears the idea, not
 * just sees motion.
 *
 *   - <StepSay> draws the caption (the old `<p aria-hidden style={sayStyle}>`)
 *     and speaks it when its text changes, if a <SpeakSteps on> is around it.
 *   - Only when the student has sound on (the read-aloud "auto read" choice),
 *     so mute and "sound off" are respected. Never interrupts other reading
 *     (a question, feedback, a tapped speaker) or another picture's caption:
 *     that caption is skipped (round 2, C2-03).
 *   - Say only what is new (round 2, E2-16): a caption that grows by one
 *     number ("8 … 9, 10" → "8 … 9, 10, 11") speaks only the new number
 *     ("11."); the first number after "…" is spoken alone ("8 … 9" → "9.");
 *     "Count them: 1" is spoken "Count them. 1." The whole list stays on
 *     screen. A `speak` prop overrides the spoken text.
 *   - Reduced motion: Play jumps to the after picture, so only its caption is said.
 *   - A picture waits for ITS OWN caption only (round 2, C2-07): useSteps
 *     asks `useVoiceScope()` + `animVoiceBusy(scope)`, so a CFU show-it never
 *     pauses for an Explore caption. The wait is capped at an estimate of the
 *     caption's length, and dropped if the voice never started (iPad
 *     blocking timer-started speech, C2-08).
 *   - <SpeakSteps on={false}> (or leaving it) stops a caption mid-sentence:
 *     Stop, a tab change and unmounting cancel the speech.
 *   - mode "once": each caption text is said once per <SpeakSteps> (for
 *     Explore pictures that loop on their own, so the loop doesn't talk
 *     forever). The default "always" says it every time it appears (a
 *     carousel or Play button the student is watching).
 *   - `owner` (ExploreArea, round 2 C2-03): only the picture the student is
 *     using talks; the others in the same area stay quiet.
 *   - The CFU (CheckSequence) turns it off: its show-it already has its own
 *     spoken line.
 */

const ID_PREFIX = "anim-step";

interface SpeakCtx {
  on: boolean;
  mode: "always" | "once";
  spoken: Set<string>;
  /** This SpeakSteps' id: its pictures wait only for its own captions. */
  scope: string | null;
  /** Optional: may this caption element talk now (only the picture in use talks)? */
  owner?: (el: Element | null) => boolean;
}

const SpeakContext = createContext<SpeakCtx>({ on: false, mode: "always", spoken: new Set(), scope: null });

/** When the current caption started and how long it may hold a step (estimate). */
let captionStartedAt = 0;
let captionHoldMs = 0;

/**
 * True while a step caption is being read (useSteps waits for it). With
 * `scope`, only that SpeakSteps' captions count. A caption that never
 * started (blocked) after 1.5 s, or that runs past its estimated length,
 * no longer counts.
 */
export function animVoiceBusy(scope?: string | null): boolean {
  const id = getState().playingId;
  if (!id?.startsWith(ID_PREFIX)) return false;
  if (scope !== undefined && (scope === null || !id.startsWith(`${ID_PREFIX}:${scope}:`))) return false;
  const elapsed = Date.now() - captionStartedAt;
  if (!speechStarted() && elapsed > 1500) return false;
  return elapsed < captionHoldMs;
}

/** The SpeakSteps scope around a picture (null = none: it never waits for speech). */
export function useVoiceScope(): string | null {
  return useContext(SpeakContext).scope;
}

/** True inside a SpeakSteps that is on (Explore), false in a CFU (always off) or outside any. */
export function useVoiceOn(): boolean {
  return useContext(SpeakContext).on;
}

/** A rough length for a caption at the current reading speed (words, numbers), plus room. */
function holdFor(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  const rate = { slow: 0.7, normal: 0.9, fast: 1.1 }[getState().speed] ?? 0.9;
  return Math.round((words * 450) / rate) + 1500;
}

/**
 * What the voice says for a caption (round 2, E2-16: say only what is new).
 * `prev`: the caption this picture showed just before.
 */
export function spokenCaption(text: string, prev: string | null): string {
  const t = text.trim();
  if (prev) {
    const base = prev.trim().replace(/[.\s]+$/, "");
    if (base && t.startsWith(base)) {
      const m = t.slice(base.length).match(/^,\s*(\d+)\.?$/);
      if (m) return `${m[1]}.`;
    }
  }
  const first = t.match(/…\s*(\d+)\.?$/);
  if (first) return `${first[1]}.`;
  return t.replace(/:\s*(\d+)\.?$/, ". $1.");
}

/** Turns spoken captions on for the pictures inside (`on`), e.g. while a carousel plays. */
export function SpeakSteps({
  on,
  mode = "always",
  resetKey,
  owner,
  children,
}: {
  on: boolean;
  mode?: "always" | "once";
  resetKey?: unknown;
  owner?: (el: Element | null) => boolean;
  children: ReactNode;
}) {
  const scope = useId().replace(/:/g, "");
  const spoken = useRef(new Set<string>());
  const lastReset = useRef(resetKey);
  if (lastReset.current !== resetKey) {
    lastReset.current = resetKey;
    spoken.current = new Set();
  }
  // Stop / leaving: cut off a caption that is still being read, only if THIS one was
  // talking (a CFU's always-off SpeakSteps must not cut off the carousel above it).
  const wasOn = useRef(on);
  useEffect(() => {
    if (wasOn.current && !on && animVoiceBusy(scope)) stopSpeech();
    wasOn.current = on;
  }, [on, scope]);
  useEffect(
    () => () => {
      if (wasOn.current && animVoiceBusy(scope)) stopSpeech();
    },
    [scope]
  );
  return <SpeakContext.Provider value={{ on, mode, spoken: spoken.current, scope, owner }}>{children}</SpeakContext.Provider>;
}

/** Forget which captions were said (e.g. a "Look here" replays a looping picture: say them again). */
export function useResetSpoken(): () => void {
  const ctx = useContext(SpeakContext);
  return () => ctx.spoken.clear();
}

/** A moving picture's caption: drawn like before, and read aloud as it changes (see above). */
export function StepSay({ children, style, speak }: { children: ReactNode; style?: CSSProperties; speak?: string }) {
  const ctx = useContext(SpeakContext);
  const enabled = useTtsEnabled();
  const ref = useRef<HTMLParagraphElement>(null);
  const last = useRef<string | null>(null);
  const prevShown = useRef<string | null>(null);
  const shownNow = useRef<string | null>(null);
  const id = `${ID_PREFIX}:${ctx.scope ?? "none"}:${useId()}`;
  useEffect(() => {
    const text = ref.current?.textContent?.trim() ?? "";
    if (text !== shownNow.current) {
      prevShown.current = shownNow.current;
      shownNow.current = text;
    }
    if (!text || text === last.current) return;
    if (!ctx.on || !enabled) {
      last.current = null;
      return;
    }
    if (ctx.mode === "once" && ctx.spoken.has(text)) return;
    if (ctx.owner && !ctx.owner(ref.current)) return;
    const s = getState();
    if (!s.autoRead) return;
    // Don't talk over other reading (a question, feedback, a tapped speaker), or over
    // another picture's caption (round 2, C2-03). Our own earlier caption may be cut.
    if (s.playingId !== null) {
      if (!s.playingId.startsWith(ID_PREFIX)) return;
      const mine = s.playingId.startsWith(`${ID_PREFIX}:${ctx.scope ?? "none"}:`);
      if (!mine && animVoiceBusy()) return;
    }
    last.current = text;
    ctx.spoken.add(text);
    const say = speak ?? spokenCaption(text, prevShown.current);
    captionStartedAt = Date.now();
    captionHoldMs = holdFor(say);
    sayText(id, say);
  });
  return (
    <p ref={ref} aria-hidden="true" data-step-say="" style={{ ...sayStyle, ...style }}>
      {children}
    </p>
  );
}
