import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { palette } from "../../../shared/lib/palette";
import { QD, QD_SOFT, TF, TONE_EDGE, type Tone } from "./TenFrame";

/*
 * MG2 animation kit: the pieces every MG2 Explore picture is built from, so
 * Units 2–6 draw the same boxes, frames, equations and hops the same way.
 * Source: MG2 U3 redesign (StoryAnimations), moved here for the U4–U6
 * redesign (cycle "u456", 2026-11-26). Scope: K–1 band (MG2).
 *   - Cells: ten frames drawn as boxes, so counters can carry numbers, ✕s,
 *     dashed empty spots and hops. `slot` names the frame for hops.
 *   - RoleBox: a tagged box (solid = known/kept, dashed = changes/unknown).
 *   - Equation / StoryEquation: the equation above a picture, in the parts'
 *     colors, with a dashed "?" box until the picture finds it.
 *   - useSteps: loop on its own (K–5 core idea) or Play once (carousel).
 *   - useHops: counters fly from one frame to another between two steps.
 *   - useFlip: whole boxes slide to their new places.
 * With prefers-reduced-motion, loops show the after state and hops/slides
 * are skipped.
 */

export const TONE: Record<Tone, string> = { a: palette.a, b: palette.b, c: palette.c, d: QD };
export const SOFT: Record<Tone, string> = { a: palette.aSoft, b: palette.bSoft, c: palette.cSoft, d: QD_SOFT };
export const GREY = "#8a7a5a";

const STYLE_ID = "mg2-atf-anim-style";
const CSS = `
@keyframes atfPop { 0% { transform: scale(.2); } 70% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes atfBreathe { 50% { box-shadow: 0 0 0 7px rgba(138,122,90,.18); } }
@keyframes atfFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes atfDraw { from { stroke-dashoffset: 40; } to { stroke-dashoffset: 0; } }
.atf-pop { animation: atfPop .45s ease-out; }
.atf-missing { animation: atfBreathe 1.4s ease-in-out infinite; }
.atf-fade { animation: atfFade .5s ease-out both; }
.atf-draw { stroke-dasharray: 40; animation: atfDraw .5s ease-out both; }
@media (prefers-reduced-motion: reduce) { .atf-pop, .atf-missing, .atf-fade, .atf-draw { animation: none; } }
`;
export function ensureStyle() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}

export const reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// ---------------------------------------------------------------------------
// Ten frames drawn as boxes
// ---------------------------------------------------------------------------

export interface Cell {
  tone?: Tone;
  /** A number written on the counter (counting on / back). */
  t?: number;
  cross?: boolean;
  ghost?: boolean;
  /** An empty dashed spot (a counter left from here, or will land here). */
  dash?: boolean;
  /** The dashed spot's color (default orange, the Unit 3 "Add" color). */
  dashTone?: Tone;
  vanish?: boolean;
  pop?: boolean;
  /** A dashed ring around the counter (an extra with no partner). */
  ring?: boolean;
}

export const rep = (n: number, c: Cell): Cell[] => Array.from({ length: Math.max(0, n) }, () => ({ ...c }));

/** 10 or 20 spots: one ten frame, or two once the count passes 10. */
export const roomFor = (n: number): 10 | 20 => (n > 10 ? 20 : 10);

export function Cells({ cells, total, size, column, slot }: { cells: Cell[]; total: 10 | 20; size: number; column?: boolean; slot?: string }) {
  const gap = Math.round(size * 0.14);
  return (
    <div data-slot={slot} style={{ display: "flex", flexDirection: column ? "column" : "row", flexWrap: "wrap", gap: 8, justifyContent: "center", alignItems: "center" }}>
      {Array.from({ length: total / 10 }, (_, f) => (
        <div key={f} style={{ display: "grid", gridTemplateColumns: `repeat(5, ${size}px)`, gap, padding: 6, background: TF.bg, border: `${TF.frameW}px solid ${TF.frame}`, borderRadius: 10 }}>
          {Array.from({ length: 10 }, (_, j) => {
            const i = f * 10 + j;
            const c = cells[i] ?? {};
            const filled = !!c.tone && !c.dash;
            const dt = c.dashTone ?? "b";
            return (
              <div
                key={i}
                data-i={i}
                className={c.pop ? "atf-pop" : undefined}
                style={{
                  width: size,
                  height: size,
                  boxSizing: "border-box",
                  borderRadius: Math.round(size * 0.2),
                  border: c.dash ? `3px dashed ${TONE[dt]}` : `${TF.cellW}px solid ${filled ? TONE_EDGE[c.tone!] : TF.cell}`,
                  background: c.dash ? SOFT[dt] : filled ? TONE[c.tone!] : TF.empty,
                  opacity: c.vanish ? 0 : c.ghost ? 0.28 : 1,
                  filter: c.cross ? "saturate(.5) brightness(1.15)" : undefined,
                  transition: "opacity .45s",
                  position: "relative",
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: size * 0.46,
                  lineHeight: 1,
                  ...(c.ring ? { outline: `3px dashed ${palette.ink}`, outlineOffset: 2 } : null),
                }}
              >
                {c.t}
                {c.cross && (
                  <span aria-hidden="true" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: palette.ink, fontSize: size * 0.85, fontWeight: 900, opacity: 0.85 }}>
                    ✕
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** "Look at a counter in a named frame": the selector useHops flies between. */
export const cellSel = (slot: string, i: number) => `[data-slot="${slot}"] [data-i="${i}"]`;

// ---------------------------------------------------------------------------
// Role boxes, signs and the equation
// ---------------------------------------------------------------------------

/**
 * A role box: solid colored border + tag (known or kept), `dashed` (its
 * counters move or change), or dashed grey while it is the missing part.
 * `badge` sits on the top right corner (the "10!" pop).
 */
export function RoleBox({
  tone,
  tag,
  missing,
  solved,
  dashed,
  badge,
  children,
  minWidth,
}: {
  tone: Tone;
  tag: ReactNode;
  missing?: boolean;
  solved?: boolean;
  dashed?: boolean;
  badge?: ReactNode;
  children: ReactNode;
  minWidth?: number;
}) {
  ensureStyle();
  return (
    <div
      className={missing ? "atf-missing" : undefined}
      style={{
        position: "relative",
        borderRadius: 16,
        padding: "26px 10px 8px",
        textAlign: "center",
        minWidth,
        border: missing ? `4px dashed ${GREY}` : `4px ${dashed ? "dashed" : "solid"} ${TONE[tone]}`,
        background: missing ? "#fffdf7" : SOFT[tone],
        boxShadow: solved ? "0 0 0 6px rgba(47,143,106,.25)" : undefined,
      }}
    >
      {/* No tag (null): a plain box, before the numbers get their jobs (MG2 all6 Unit 1). */}
      {tag !== null && (
        <span style={{ position: "absolute", top: -15, left: 12, color: "#fff", fontWeight: 800, fontSize: 15, padding: "3px 12px", borderRadius: 999, whiteSpace: "nowrap", background: missing ? GREY : TONE[tone] }}>
          {tag}
        </span>
      )}
      {badge}
      {children}
    </div>
  );
}

/** The "10!" that pops on a box's corner when its frame fills to ten (same look as Making Ten). */
export const TenBadge = ({ tone = "a" }: { tone?: Tone }) => (
  <span className="atf-pop" aria-hidden="true" style={{ position: "absolute", top: -16, right: -12, background: TONE[tone], color: "#fff", fontWeight: 900, fontSize: "1.2rem", padding: "2px 12px", borderRadius: 999, zIndex: 3 }}>
    10!
  </span>
);

export const Big = ({ color, children }: { color: string; children: ReactNode }) => <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.15, color }}>{children}</div>;
export const Sign = ({ children }: { children: string }) => (
  <span aria-hidden="true" style={{ fontSize: 34, fontWeight: 800, color: palette.muted }}>
    {children}
  </span>
);
export const C = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span style={{ color: TONE[tone] }}>{children}</span>;
export const sayStyle = { fontSize: 21, fontWeight: 800, minHeight: 30, margin: 0 } as const;

/** One term of an Equation: a sign ("+", "=", …) or a number in its part's color. */
export type EqTerm =
  | string
  | {
      n: number;
      tone: Tone;
      /** Still unknown: a dashed "?" box. */
      unknown?: boolean;
      /** Just found: the number pops in. */
      found?: boolean;
      /** Highlighted (a soft band under it), e.g. the pair that makes 10. */
      hi?: boolean;
    }
  /** A sign drawn in its own color (= turning green, ≠); `unknown` draws a dashed "?" box in its place. */
  | { sign: string; color?: string; unknown?: boolean; found?: boolean };

const SAY_SIGN: Record<string, string> = { "+": "plus", "−": "minus", "=": "equals", "≠": "is not the same as" };

/**
 * An equation written above a picture in the parts' colors. An unknown is a
 * dashed "?" box until the picture finds it, then its number pops in.
 */
export function Equation({ terms, label, size = 34 }: { terms: EqTerm[]; label?: string; size?: number }) {
  ensureStyle();
  const said = terms.map((t) => (typeof t === "string" ? (SAY_SIGN[t] ?? t) : "sign" in t ? (t.unknown ? "what" : (SAY_SIGN[t.sign] ?? t.sign)) : t.unknown ? "what number" : String(t.n))).join(" ");
  const box = Math.round(size * 1.35);
  const draw = (t: EqTerm, i: number) => {
    if (typeof t === "string") {
      return (
        <span key={i} style={{ color: palette.muted }}>
          {t}
        </span>
      );
    }
    if (t.unknown) {
      return (
        <span key={i} style={{ display: "inline-grid", placeItems: "center", minWidth: box, height: box, border: `3px dashed ${GREY}`, borderRadius: 10, color: GREY, background: "#fffdf7" }}>
          ?
        </span>
      );
    }
    if ("sign" in t) {
      return (
        <span key={i} className={t.found ? "atf-pop" : undefined} style={{ color: t.color ?? palette.muted, display: "inline-block" }}>
          {t.sign}
        </span>
      );
    }
    return (
      <span
        key={i}
        className={t.found ? "atf-pop" : undefined}
        style={{ color: TONE[t.tone], display: "inline-block", ...(t.hi ? { background: SOFT[t.tone], borderRadius: 10, padding: "2px 8px", boxShadow: `inset 0 -5px 0 ${TONE[t.tone]}` } : null) }}
      >
        {t.n}
      </span>
    );
  };
  return (
    <div role="img" aria-label={label ?? said} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: size, fontWeight: 900, lineHeight: 1, margin: "4px 0 2px", flexWrap: "wrap" }}>
      {terms.map(draw)}
    </div>
  );
}

export type StoryPart = "start" | "change" | "end";

/**
 * A story's equation (start green, change orange, end purple). An unknown
 * part is a dashed "?" box until the picture finds it, then its number pops in.
 */
export function StoryEquation({ start, change, end, action, unknown, found }: { start: number; change: number; end: number; action: "add" | "take"; unknown?: StoryPart | null; found?: StoryPart | null }) {
  const term = (part: StoryPart, n: number, tone: Tone): EqTerm => ({ n, tone, unknown: part === unknown, found: part === found });
  const said = (part: StoryPart, n: number) => (part === unknown ? "what number" : String(n));
  return (
    <Equation
      label={`${said("start", start)} ${action === "add" ? "plus" : "minus"} ${said("change", change)} equals ${said("end", end)}`}
      terms={[term("start", start, "a"), action === "add" ? "+" : "−", term("change", change, "b"), "=", term("end", end, "c")]}
    />
  );
}

/** [from+1, from+2, …] n numbers (dir −1 counts back). */
export const nums = (from: number, n: number, dir = 1) => Array.from({ length: Math.max(0, n) }, (_, i) => from + dir * (i + 1));
export const list = (a: number[]) => a.join(", ");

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
}): number {
  const reduce = reducedMotion();
  const last = count - 1;
  const [i, setI] = useState(loop ? (reduce ? last : (initial ?? 0)) : -1);
  const finished = useRef(onFinished);
  finished.current = onFinished;
  const waitRef = useRef(waitOf);
  waitRef.current = waitOf;
  const finishedOnce = useRef(false);

  useEffect(() => {
    if (loop) {
      if (reduce) return;
      const t = window.setTimeout(() => setI(i >= last ? 0 : i + 1), waitRef.current(i));
      return () => window.clearTimeout(t);
    }
    if (!playing) {
      if (!(keepEnd && i === last)) setI(-1);
      return;
    }
    if (keepEnd && i === last && finishedOnce.current) return;
    const isLast = i === last;
    const wait = i < 0 ? lead : waitRef.current(i) + (isLast ? endHold : 0);
    const t = window.setTimeout(() => {
      if (isLast) {
        finishedOnce.current = true;
        finished.current?.();
      } else setI(reduce && reduceJump ? last : i + 1);
    }, wait);
    return () => window.clearTimeout(t);
  }, [loop, playing, i, last, reduce, keepEnd, reduceJump, lead, endHold]);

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

export function useRun({ count, waitOf, run, initial }: { count: number; waitOf: (i: number) => number; run: Run; initial?: number }): number {
  const reduce = reducedMotion();
  const once = run === "once";
  const i = useSteps({
    count,
    waitOf: once ? (k) => showWait(waitOf(k)) : waitOf,
    loop: run === "loop",
    playing: once,
    keepEnd: true,
    reduceJump: true,
    endHold: 0,
    initial,
    lead: once ? SHOW_LEAD : undefined,
  });
  if (run === "end" || (run === "once" && reduce)) return count - 1;
  if (run === "start") return 0;
  return i;
}

/** How long a "once" picture takes to reach its after state (the lead-in, every step but the last, and a beat). Show me's showMeHoldMs. */
export const playMs = (waits: number[], lead = 900) => Math.round(lead * SHOW_SPEED) + waits.slice(0, -1).reduce((s, w) => s + showWait(w), 0) + 600;

/** A counter flight: the element at `to` starts at `from` and flies home. */
export interface Hop {
  from: string;
  to: string;
  delay?: number;
  /** The color it has while it flies (it takes its own color as it lands): a counter that joins another group. */
  tint?: string;
}

/** A palette value ("var(--qa, #3157D5)") as a real color, read from `el`'s styles. */
function resolveColor(el: HTMLElement, value: string): string {
  const m = /var\((--[\w-]+),\s*([^)]+)\)/.exec(value);
  if (!m) return value;
  return getComputedStyle(el).getPropertyValue(m[1]).trim() || m[2].trim();
}

/**
 * Fly counters between frames: whenever `key` changes, every hop's target
 * (a selector inside the stage) is drawn starting at its source and flies
 * to its own place in an arc (~0.65 s). Skipped with reduced motion.
 */
export function useHops(stageRef: RefObject<HTMLElement | null>, hops: Hop[] | undefined, key: unknown) {
  const hopsRef = useRef(hops);
  hopsRef.current = hops;
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const list = hopsRef.current;
    if (!stage || !list?.length || reducedMotion()) return;
    const anims: Animation[] = [];
    for (const h of list) {
      const tgt = stage.querySelector<HTMLElement>(h.to);
      const src = stage.querySelector<HTMLElement>(h.from);
      if (!tgt || !src || typeof tgt.animate !== "function") continue;
      const a = src.getBoundingClientRect();
      const b = tgt.getBoundingClientRect();
      const dx = a.left + a.width / 2 - (b.left + b.width / 2);
      const dy = a.top + a.height / 2 - (b.top + b.height / 2);
      const k = b.width ? a.width / b.width : 1;
      const lift = Math.max(40, Math.abs(dy) / 2 + 30);
      const tint = h.tint ? resolveColor(tgt, h.tint) : null;
      const own = tint ? getComputedStyle(tgt).backgroundColor : null;
      const bg = (c: string | null) => (c ? { backgroundColor: c } : null);
      anims.push(
        tgt.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(${k})`, zIndex: 4, ...bg(tint) },
            { transform: `translate(${dx / 2}px, ${dy / 2 - lift}px) scale(${(1 + k) / 2})`, zIndex: 4, ...bg(tint) },
            { transform: "translate(0, 0) scale(1)", zIndex: 4, ...bg(own) },
          ],
          { duration: 650, delay: h.delay ?? 0, easing: "ease-in-out", fill: "backwards" },
        ),
      );
    }
    return () => anims.forEach((x) => x.cancel());
  }, [stageRef, key]);
}

/**
 * Slide boxes to their new places: every element inside `rootRef` with a
 * `data-flip="<id>"` that moved since the last change of `key` glides from
 * its old spot to its new one (~0.7 s). Skipped with reduced motion.
 */
export function useFlip(rootRef: RefObject<HTMLElement | null>, key: unknown, duration = 700) {
  const last = useRef(new Map<string, { x: number; y: number }>());
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const base = root.getBoundingClientRect();
    const next = new Map<string, { x: number; y: number }>();
    const reduce = reducedMotion();
    root.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
      const r = el.getBoundingClientRect();
      const pos = { x: r.left - base.left, y: r.top - base.top };
      const id = el.dataset.flip!;
      next.set(id, pos);
      const prev = last.current.get(id);
      if (!prev || reduce || typeof el.animate !== "function") return;
      const dx = prev.x - pos.x;
      const dy = prev.y - pos.y;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px)`, zIndex: 4 },
          { transform: `translate(${dx / 2}px, ${dy / 2 - 30}px)`, zIndex: 4 },
          { transform: "translate(0, 0)", zIndex: 4 },
        ],
        { duration, easing: "ease-in-out" },
      );
    });
    last.current = next;
  }, [rootRef, key, duration]);
}

// ---------------------------------------------------------------------------
// MissingBoxesPlayer — role boxes in a row, one missing, Play acts it out
// ---------------------------------------------------------------------------

/** One step of finding the missing box: what its frame and number show. */
export interface MissingStep {
  cells: Cell[];
  num: number | "?";
  say: ReactNode;
  wait?: number;
  solved?: boolean;
  /** With `actIn` (u456): the counters in the missing box itself (it fills from the acting frame's leftovers). */
  fill?: Cell[];
  /** With `actIn`: counters that fly into the missing box at this step. */
  hops?: Hop[];
}

export interface MissingBox {
  key: string;
  tone: Tone;
  tag: string;
  value: number;
  /** Written before the number (MG2 all6 E1-16: the Change box shows "+ 3" / "− 3"). */
  prefix?: string;
}

/**
 * Tagged boxes joined by signs, the missing one dashed and breathing. While
 * `playing`, the missing box acts out the steps, then onFinished() (the
 * Explore moves its carousel on). Key it by the missing box and the numbers.
 * Optional (MG2 u456; unset = Unit 3 as before):
 *   - `actIn`: the steps act in THAT box's frame (the Total: one object), and
 *     the missing box fills from its leftovers (`fill`, `hops`).
 *   - `keepEnd`: after playing once, the after state stays (Play once, replay).
 */
export function MissingBoxesPlayer({
  boxes,
  signs,
  missing,
  steps,
  room,
  equation,
  playing,
  onFinished,
  groupLabel,
  actIn,
  keepEnd,
  at,
  boxWidth = 150,
  missingWidth,
  cellSize = 20,
  gap = 12,
  fast = false,
}: {
  boxes: MissingBox[];
  /** The sign after each box but the last. */
  signs: string[];
  missing: string;
  steps: MissingStep[];
  /** 10 or 20 spots in the acting frame while it is being found. */
  room: 10 | 20;
  /** The equation above, given whether the missing part is found yet. */
  equation: (solved: boolean) => ReactNode;
  playing: boolean;
  onFinished: () => void;
  groupLabel: string;
  actIn?: string;
  keepEnd?: boolean;
  /** Show this step and hold it (a CFU answered: the after state). */
  at?: number;
  /** Each box's least width (default 150; a CFU card uses less, so the row fits). */
  boxWidth?: number;
  /** The missing box's least width, if it differs (MG2 U3 Show me: "− Take away — missing!" is a long tag). Unset: boxWidth. */
  missingWidth?: number;
  /** Counter size (default 20) and space between boxes (default 12); a CFU card uses less (u456 C2-04). */
  cellSize?: number;
  gap?: number;
  /** Show me / CFU show-it speed (SHOW_SPEED), so it matches playMs. Explore's Play stays at full length. */
  fast?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const i = useSteps({
    count: steps.length,
    waitOf: (k) => (fast ? showWait(steps[k].wait ?? 1000) : (steps[k].wait ?? 1000)),
    playing,
    onFinished,
    keepEnd,
    lead: fast ? SHOW_LEAD : undefined,
  });
  const step = at !== undefined ? steps[at] : (playing || keepEnd) && i >= 0 ? steps[i] : null;
  useHops(stageRef, actIn && at === undefined ? step?.hops : undefined, i);

  const box = (b: MissingBox) => {
    if (actIn && b.key === actIn) {
      return (
        <RoleBox tone={b.tone} tag={b.tag} minWidth={boxWidth}>
          <Cells slot="act" cells={step ? step.cells : rep(b.value, { tone: b.tone })} total={room} size={cellSize} column />
          <Big color={TONE[b.tone]}>{b.value}</Big>
        </RoleBox>
      );
    }
    if (b.key !== missing) {
      return (
        <RoleBox tone={b.tone} tag={b.tag} minWidth={boxWidth}>
          <Cells cells={rep(b.value, { tone: b.tone })} total={roomFor(b.value)} size={cellSize} column />
          <Big color={TONE[b.tone]}>
            {b.prefix}
            {b.value}
          </Big>
        </RoleBox>
      );
    }
    if (!step || (actIn && !step.fill?.length && !step.solved)) {
      return (
        <RoleBox tone={b.tone} tag={`${b.tag} — missing!`} missing minWidth={missingWidth ?? boxWidth}>
          <div role="img" aria-label={`${b.tag}: missing`} style={{ fontSize: 52, fontWeight: 900, color: GREY, minHeight: 70, display: "grid", placeItems: "center" }}>
            ?
          </div>
          <Big color={GREY}>?</Big>
        </RoleBox>
      );
    }
    return (
      <RoleBox tone={b.tone} tag={step.solved ? b.tag : `${b.tag} — missing!`} missing={!step.solved} solved={step.solved} minWidth={missingWidth ?? boxWidth}>
        <Cells slot={actIn ? "miss" : undefined} cells={actIn ? (step.fill ?? []) : step.cells} total={actIn ? roomFor(b.value) : room} size={cellSize} column />
        <Big color={step.solved ? TONE[b.tone] : GREY}>
          {step.solved && b.prefix}
          {step.num}
        </Big>
      </RoleBox>
    );
  };

  return (
    <div>
      {equation(!!step?.solved)}
      <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap, flexWrap: "wrap", paddingTop: 20 }} role="group" aria-label={groupLabel}>
        {boxes.map((b, k) => (
          <FragmentWithSign key={b.key} sign={k < signs.length ? signs[k] : undefined}>
            {box(b)}
          </FragmentWithSign>
        ))}
      </div>
      <p aria-hidden="true" style={{ ...sayStyle, marginTop: 10 }}>
        {step?.say}
      </p>
    </div>
  );
}

const FragmentWithSign = ({ sign, children }: { sign?: string; children: ReactNode }) => (
  <>
    {children}
    {sign && <Sign>{sign}</Sign>}
  </>
);
