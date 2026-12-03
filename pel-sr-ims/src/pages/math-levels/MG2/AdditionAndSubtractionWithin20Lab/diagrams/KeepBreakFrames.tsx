import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { Big, C, Cells, Equation, RoleBox, SHOW_LEAD, SHOW_SPEED, TONE, TenBadge, list, nums, playMs, rep, roomFor, StepSay, reducedMotion, showWait, useRun, type Cell, type EqTerm, type Run, type ExplorePlay } from "./AnimKit";
import { animVoiceBusy, useVoiceScope } from "../../../shared/anim/voice";
import { PartPartWhole } from "./PartPartWhole";
import { TF, TONE_EDGE, type Tone } from "./TenFrame";

/**
 * Making Ten Explore picture (MG2 U2): which number do I KEEP whole, which do
 * I BREAK apart — readable in one second, before any words.
 *   - KEEP (the bigger number): solid green box, "🔒 Keep" tag, BIG ten frame.
 *     Its empty spots are dashed orange: "this is what we fill."
 *   - BREAK (the smaller number): dashed orange box, "✂️ Break apart" tag,
 *     SMALL ten frame, a dashed cut line between the part that moves (orange)
 *     and the rest (purple).
 *   - On a loop, with no tap needed, each orange counter hops into an empty
 *     spot (~1 s each), "10!" pops, then it resets.
 * Source: MG2 Making Ten review (user design, combined mockup). Scope: K–1 band.
 */

const BIG = { cell: 44, gap: 6 };
const SMALL = { cell: 28, gap: 5 };
const PAD = 8;
const COLS = 5;

const LEAD = 700; // pause before the first hop
const STEP = 1000; // one hop per counter, ~1 s each
const HOP = 800; // flight time inside a step
const HOLD = 1600; // show the full ten
const HOLD_STEPS = 3200; // Unit 5: also show the two steps and the total
const FADE = 500;
/** Explore play: how long the after state holds before onFinished (like useRun's explore endHold). */
const EXPLORE_HOLD = 2200;
/** `smallFirst`: how long the written order shows before the boxes swap, and the swap itself. */
const WRITTEN_HOLD = 1300;
const SWAP_MS = 700;
/** Staged Explore play: how long "Keep 7 whole" and "7 + 3 = 10" hold (plus their speech). */
const KEEP_HOLD = 1800;
const TEN_HOLD = 1500;
/** A staged beat never waits for speech longer than this. */
const VOICE_WAIT_MAX = 8000;

const frameSize = (s: { cell: number; gap: number }) => ({
  w: COLS * s.cell + (COLS - 1) * s.gap + PAD * 2,
  h: 2 * s.cell + s.gap + PAD * 2,
});

const cellAt = (i: number, s: { cell: number; gap: number }) => ({
  x: PAD + (i % COLS) * (s.cell + s.gap),
  y: PAD + Math.floor(i / COLS) * (s.cell + s.gap),
});

const dashed = { stroke: palette.b, strokeWidth: 3, strokeDasharray: "5 3" };

function KeepFrame({ big }: { big: number }) {
  const { w, h } = frameSize(BIG);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Ten frame, ${big} of 10 filled`} style={{ display: "block", width: "100%", maxWidth: w, height: "auto", fontFamily: diagramFont }}>
      <rect x={1.5} y={1.5} width={w - 3} height={h - 3} rx={9} style={{ fill: TF.bg, stroke: TF.frame, strokeWidth: TF.frameW }} />
      {Array.from({ length: 10 }, (_, i) => {
        const { x, y } = cellAt(i, BIG);
        const filled = i < big;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={BIG.cell}
            height={BIG.cell}
            rx={7}
            data-mt-tgt={filled ? undefined : i - big}
            style={filled ? { fill: palette.a, stroke: TONE_EDGE.a, strokeWidth: TF.cellW } : { fill: palette.bSoft, ...dashed }}
          />
        );
      })}
    </svg>
  );
}

function BreakFrame({ small, take }: { small: number; take: number }) {
  const { w, h } = frameSize(SMALL);
  // The cut sits between the moving part and the rest. take ≤ 4 (bigger number ≥ 6), so it is always in the top row.
  const cutX = PAD + take * (SMALL.cell + SMALL.gap) - SMALL.gap / 2;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Ten frame, ${small} of 10 filled`} style={{ display: "block", width: "100%", maxWidth: w, height: "auto", fontFamily: diagramFont, overflow: "visible" }}>
      <rect x={1.5} y={1.5} width={w - 3} height={h - 3} rx={9} style={{ fill: TF.bg, stroke: TF.frame, strokeWidth: TF.frameW }} />
      {Array.from({ length: 10 }, (_, i) => {
        const { x, y } = cellAt(i, SMALL);
        const moves = i < take;
        const rest = i >= take && i < small;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={SMALL.cell}
            height={SMALL.cell}
            rx={6}
            data-mt-src={moves ? i : undefined}
            style={moves ? { fill: "none", ...dashed } : rest ? { fill: palette.c, stroke: TONE_EDGE.c, strokeWidth: TF.cellW } : { fill: TF.empty, stroke: TF.cell, strokeWidth: TF.cellW }}
          />
        );
      })}
      <line x1={cutX} x2={cutX} y1={2} y2={PAD + SMALL.cell + 6} style={{ stroke: palette.b, strokeWidth: 3, strokeDasharray: "4 3", strokeLinecap: "round" }} />
    </svg>
  );
}

const tagStyle = (bg: string) =>
  ({
    position: "absolute",
    top: -16,
    left: 12,
    background: bg,
    color: "#fff",
    fontWeight: 800,
    fontSize: "1rem",
    padding: "4px 12px",
    borderRadius: 999,
    whiteSpace: "nowrap",
    display: "flex",
    gap: 6,
    alignItems: "center",
  }) as const;

/** The timeline of one pass: Explore's loop, or the faster "once" (Show me / CFU show-it, SHOW_SPEED). */
function timing(take: number, extras: boolean, once: boolean, fast = once) {
  const lead = fast ? SHOW_LEAD : LEAD;
  const step = fast ? showWait(STEP) : STEP;
  const hop = fast ? Math.round(HOP * SHOW_SPEED) : HOP;
  const gap2 = fast ? showWait(1100) : 1100; // the second strip and the total come this long after "10!"
  const landed = lead + (take - 1) * step + hop;
  // once: ends as the last thing lands (then holds). loop: holds, fades, starts again.
  const T = once ? landed + (extras ? gap2 : 0) + 350 : lead + take * STEP + (extras ? HOLD_STEPS : HOLD) + FADE;
  return { lead, step, hop, gap2, landed, T };
}

/** Show me hold time for KeepBreakFrames played once (with `sum`/`strips`: until the total shows). */
export const keepBreakMs = (big: number, extras = false) => timing(10 - big, extras, true).T + 600;

/**
 * `sum` (MG2 Unit 5 "Past 10", u456): the equation "8 + 5 = ?" sits above the
 * boxes, and its "?" becomes the total once the ten is made. `strips` (the
 * two steps, "8 + 2 = 10" and "10 + 3 = 13") appear under the boxes in turn:
 * the first when "10!" pops, the second with the total. Unset (Unit 2), the
 * picture is unchanged.
 * `run` (MG2 U2/U3 moving help, 2026-11-28): "loop" (default, Explore),
 * "once" (CFU show-it / Practice Show me: the counters hop in one time,
 * faster, then the after state stays), "end" (the after state), "start" (the
 * before state). Reduced motion: the after state.
 */
/** `restHidden` (CFU, 2026-12-01): the rest under the break-apart frame shows "?" — a later step asks for it. */
/**
 * `playing` (+ keepEnd, onFinished; ExploreCarousel, MG2 Watch plan
 * 2026-12-03): overrides `run`. Not playing: the before state (or the after
 * state with keepEnd once it has played). Playing: the hops play one time at
 * Explore pace, the after state holds EXPLORE_HOLD ms, then onFinished().
 * `startAt` is ignored (one beat). `compact`: smaller frames for a pair column.
 *
 * `smallFirst` (MG2 Watch round 1, C1-02, Mr. Lee 2026-12-03): the sum is
 * written smaller number first ("4 + 7 = ?") and, in Explore play, the boxes
 * start in that order (Break apart left, Keep right), then swap: "7 is closer
 * to 10. Keep 7 whole." (round 2, E2-01). Only Explore play swaps; other runs
 * draw Keep first.
 * `captions` (C1-01 / E1-01): spoken step captions under the picture, timed
 * to its beats and waiting for their speech ("7 + 4. Keep 7 whole." → "Break
 * apart 4. Fill the ten first." → "7 + 3 = 10." → "10 + 1 = 11."). Explore
 * play only; off by default (Unit 5 adds its own StepSay). In this staged
 * play, "10!", the strips and the total appear on the beat whose caption says
 * them, not on the hop clock (round 2, C2-02).
 */
export function KeepBreakFrames({
  big,
  small,
  sum,
  strips,
  run: runProp = "loop",
  restHidden,
  playing,
  keepEnd,
  onFinished,
  compact,
  smallFirst,
  captions,
}: { big: number; small: number; sum?: boolean; strips?: [ReactNode, ReactNode]; run?: Run; restHidden?: boolean; smallFirst?: boolean; captions?: boolean } & ExplorePlay) {
  const explore = playing !== undefined;
  const [played, setPlayed] = useState(false);
  const finished = useRef(onFinished);
  finished.current = onFinished;
  // Staged Explore play (smallFirst / captions): 0 written order, 1 keep (the swap), 2 hops,
  // 3 "10!", 4 the rest, 5 done. Each beat holds its time, then waits for its caption's speech.
  const staged = explore && (!!smallFirst || !!captions);
  const [phase, setPhase] = useState(0);
  const scope = useVoiceScope();
  const mode: Run = explore ? (playing ? (staged && phase < 2 ? "start" : "once") : keepEnd && played ? "end" : "start") : runProp;
  // Explore play: normal pace (not SHOW_SPEED), then hold the after state and tell the carousel.
  const slowOnce = explore && !!playing;
  const hasExtras = !!sum || !!strips;
  useEffect(() => {
    if (!slowOnce || staged) return;
    const reduce = reducedMotion();
    const ms = reduce ? EXPLORE_HOLD : timing(10 - big, hasExtras, true, false).T + EXPLORE_HOLD;
    const t = window.setTimeout(() => {
      setPlayed(true);
      finished.current?.();
    }, ms);
    return () => window.clearTimeout(t);
  }, [slowOnce, staged, big, hasExtras]);
  useEffect(() => {
    if (!slowOnce || !staged || phase >= 5) return;
    const reduce = reducedMotion();
    if (reduce && phase < 4) {
      setPhase(4);
      return;
    }
    const wait = [smallFirst ? WRITTEN_HOLD : 0, KEEP_HOLD, timing(10 - big, hasExtras, true, false).landed, TEN_HOLD, EXPLORE_HOLD][phase];
    const started = Date.now();
    let t = 0;
    const check = () => {
      if (!reduce && scope !== null && animVoiceBusy(scope) && Date.now() - started < wait + VOICE_WAIT_MAX) {
        t = window.setTimeout(check, 120);
        return;
      }
      if (phase === 4) {
        setPhase(5);
        setPlayed(true);
        finished.current?.();
      } else setPhase(phase + 1);
    };
    t = window.setTimeout(check, wait);
    return () => window.clearTimeout(t);
  }, [slowOnce, staged, phase, smallFirst, big, hasExtras, scope]);
  const take = 10 - big; // how many hop over to fill the ten
  const rest = small - take;
  // smallFirst: the boxes are in written order (Break apart first) until the Keep beat.
  const swapped = !smallFirst || !explore || (playing ? phase >= 1 : keepEnd && played);
  const stageRef = useRef<HTMLDivElement>(null);
  const keepBoxRef = useRef<HTMLDivElement>(null);
  const breakBoxRef = useRef<HTMLDivElement>(null);
  const lastRects = useRef<{ keep: DOMRect; brk: DOMRect } | null>(null);
  const lastSwapped = useRef(swapped);
  // Re-measure the hoppers after the swap has slid the boxes into place.
  const [hopTick, setHopTick] = useState(0);
  const hopperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popRef = useRef<HTMLSpanElement>(null);
  // Unit 5 extras, timed on the same loop: [first strip, second strip, the total, the "?"].
  const laterRefs = useRef<(HTMLElement | null)[]>([]);
  const extras = !!sum || !!strips;
  // Staged play past the hops: "10!" and strip 1 show on beat 3 ("7 + 3 = 10."), strip 2 and the
  // total on beat 4 ("10 + 1 = 11."), each when its caption is said (C2-02).
  const stagedOnce = staged && mode === "once";

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const once = mode === "once";
    // A still picture: the after state ("end", or reduced motion) or the before state ("start").
    const still: "end" | "start" | null = reduce || mode === "end" ? "end" : mode === "start" ? "start" : null;
    const { lead, step, hop, gap2, landed, T } = timing(take, extras, once, once && !slowOnce);
    // "once" keeps its place if the layout changes size mid-play (a resize re-measures, it doesn't replay).
    const began = performance.now();
    let anims: Animation[] = [];

    const run = () => {
      anims.forEach((a) => a.cancel());
      anims = [];
      const st = stage.getBoundingClientRect();
      const at = (ms: number) => Math.min(1, Math.max(0, ms / T));
      const timingOpts: KeyframeAnimationOptions = once ? { duration: T, iterations: 1, fill: "forwards" } : { duration: T, iterations: Infinity };
      for (let i = 0; i < take; i++) {
        const el = hopperRefs.current[i];
        const src = stage.querySelector(`[data-mt-src="${i}"]`);
        const tgt = stage.querySelector(`[data-mt-tgt="${i}"]`);
        if (!el || !src || !tgt) continue;
        const s = src.getBoundingClientRect();
        const t = tgt.getBoundingClientRect();
        el.style.left = `${s.left - st.left}px`;
        el.style.top = `${s.top - st.top}px`;
        el.style.width = `${s.width}px`;
        el.style.height = `${s.height}px`;
        el.style.opacity = "1";
        const dx = t.left - s.left;
        const dy = t.top - s.top;
        const k = t.width / s.width;
        const home = "translate(0px, 0px) scale(1)";
        const there = `translate(${dx}px, ${dy}px) scale(${k})`;
        if (still || typeof el.animate !== "function") {
          el.style.transform = still === "start" ? home : there;
          continue;
        }
        el.style.transform = "";
        const t0 = lead + i * step;
        const lift = Math.max(40, Math.abs(dy) / 2 + 40);
        const fly: Keyframe[] = [
          { offset: 0, transform: home, opacity: 1 },
          { offset: at(t0), transform: home, opacity: 1 },
          { offset: at(t0 + hop / 2), transform: `translate(${dx / 2}px, ${dy / 2 - lift}px) scale(${(1 + k) / 2})`, opacity: 1 },
          { offset: at(t0 + hop), transform: there, opacity: 1 },
        ];
        anims.push(
          el.animate(
            once
              ? [...fly, { offset: 1, transform: there, opacity: 1 }]
              : [
                  ...fly,
                  { offset: at(T - FADE), transform: there, opacity: 1 },
                  { offset: at(T - 100), transform: there, opacity: 0 },
                  { offset: at(T - 90), transform: home, opacity: 0 },
                  { offset: 1, transform: home, opacity: 1 },
                ],
            { ...timingOpts, easing: "ease-in-out" },
          ),
        );
      }
      // Staged (talking) play: "10!", the strips and the total come on their caption's beat
      // (the effect below), not on this clock (MG2 Watch round 2, C2-02).
      if (stagedOnce) {
        if (once) {
          const elapsed = performance.now() - began;
          if (elapsed > 50) anims.forEach((a) => (a.currentTime = Math.min(elapsed, T)));
        }
        return;
      }
      const pop = popRef.current;
      if (pop) {
        if (still || typeof pop.animate !== "function") {
          pop.style.opacity = still === "start" ? "0" : "1";
        } else {
          pop.style.opacity = "0";
          const show: Keyframe[] = [
            { offset: 0, opacity: 0, transform: "scale(0.6)" },
            { offset: at(landed), opacity: 0, transform: "scale(0.6)" },
            { offset: at(landed + 200), opacity: 1, transform: "scale(1.15)" },
            { offset: at(landed + 350), opacity: 1, transform: "scale(1)" },
          ];
          anims.push(
            pop.animate(
              once
                ? [...show, { offset: 1, opacity: 1, transform: "scale(1)" }]
                : [...show, { offset: at(T - FADE), opacity: 1, transform: "scale(1)" }, { offset: at(T - 100), opacity: 0, transform: "scale(1)" }, { offset: 1, opacity: 0, transform: "scale(0.6)" }],
              timingOpts,
            ),
          );
        }
      }
      // Unit 5: the first strip with "10!", then the second strip and the total; the "?" goes away.
      laterRefs.current.forEach((el, k) => {
        if (!el) return;
        const isQ = k === 3;
        if (still || typeof el.animate !== "function") {
          el.style.opacity = (still === "start") === isQ ? "1" : "0";
          return;
        }
        el.style.opacity = isQ ? "1" : "0";
        const t0 = landed + (k === 0 ? 200 : gap2);
        const keys: Keyframe[] = isQ
          ? [
              { offset: 0, opacity: 1 },
              { offset: at(t0), opacity: 1 },
              { offset: at(t0 + 150), opacity: 0 },
              ...(once ? [{ offset: 1, opacity: 0 }] : [{ offset: at(T - 100), opacity: 0 }, { offset: 1, opacity: 1 }]),
            ]
          : [
              { offset: 0, opacity: 0, transform: "scale(0.6)" },
              { offset: at(t0), opacity: 0, transform: "scale(0.6)" },
              { offset: at(t0 + 200), opacity: 1, transform: "scale(1.12)" },
              { offset: at(t0 + 350), opacity: 1, transform: "scale(1)" },
              ...(once
                ? [{ offset: 1, opacity: 1, transform: "scale(1)" }]
                : [
                    { offset: at(T - FADE), opacity: 1, transform: "scale(1)" },
                    { offset: at(T - 100), opacity: 0, transform: "scale(1)" },
                    { offset: 1, opacity: 0, transform: "scale(0.6)" },
                  ]),
            ];
        anims.push(el.animate(keys, timingOpts));
      });
      if (once) {
        const elapsed = performance.now() - began;
        if (elapsed > 50) anims.forEach((a) => (a.currentTime = Math.min(elapsed, T)));
      }
    };

    run();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(run) : null;
    ro?.observe(stage);
    return () => {
      ro?.disconnect();
      anims.forEach((a) => a.cancel());
    };
  }, [big, small, take, extras, mode, slowOnce, hopTick, stagedOnce]);

  // C2-02: in staged play, show "10!" / the strips / the total on their beats (a small pop as each comes in).
  const shownRef = useRef<boolean[]>([]);
  useLayoutEffect(() => {
    if (!stagedOnce) {
      shownRef.current = [];
      return;
    }
    const reduce = reducedMotion();
    // [first strip, second strip, the total, the "?", "10!"]
    const els = [...[0, 1, 2, 3].map((k) => laterRefs.current[k] ?? null), popRef.current];
    const on = [phase >= 3, phase >= 4, phase >= 4, phase < 4, phase >= 3];
    els.forEach((el, k) => {
      if (!el) return;
      const was = shownRef.current[k] ?? k === 3;
      el.style.opacity = on[k] ? "1" : "0";
      el.style.transform = "";
      if (on[k] && !was && k !== 3 && !reduce && typeof el.animate === "function") {
        el.animate(
          [
            { opacity: 0, transform: "scale(0.6)" },
            { opacity: 1, transform: "scale(1.12)", offset: 0.6 },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 350, easing: "ease-out" },
        );
      }
      shownRef.current[k] = on[k];
    });
  }, [stagedOnce, phase, hopTick]);

  // smallFirst: slide the two boxes into their new places (FLIP), then put the hoppers back on them.
  useLayoutEffect(() => {
    const was = lastSwapped.current;
    lastSwapped.current = swapped;
    const prev = lastRects.current;
    if (!smallFirst || was === swapped || !prev) return;
    const pairs: [HTMLDivElement | null, DOMRect][] = [
      [keepBoxRef.current, prev.keep],
      [breakBoxRef.current, prev.brk],
    ];
    hopperRefs.current.forEach((el) => el && (el.style.opacity = "0"));
    if (reducedMotion()) {
      setHopTick((n) => n + 1);
      return;
    }
    pairs.forEach(([el, r]) => {
      if (!el || typeof el.animate !== "function") return;
      const now = el.getBoundingClientRect();
      el.animate([{ transform: `translate(${r.left - now.left}px, ${r.top - now.top}px)` }, { transform: "none" }], { duration: SWAP_MS, easing: "ease-in-out" });
    });
    const t = window.setTimeout(() => setHopTick((n) => n + 1), SWAP_MS + 30);
    return () => window.clearTimeout(t);
  }, [swapped, smallFirst]);
  // Remember where the boxes are (the swap above slides from here).
  useLayoutEffect(() => {
    const k = keepBoxRef.current;
    const b = breakBoxRef.current;
    if (k && b) lastRects.current = { keep: k.getBoundingClientRect(), brk: b.getBoundingClientRect() };
  });

  // Captions (staged play): what this beat says (phase 5 keeps the last one).
  const first = smallFirst ? small : big;
  const second = smallFirst ? big : small;
  const beat = Math.min(phase, 4);
  const caption =
    beat === 0
      ? smallFirst
        ? `${first} + ${second}.`
        : `${big} + ${small}. Keep ${big} whole.`
      : beat === 1
        ? smallFirst
          ? `${big} is closer to 10. Keep ${big} whole.`
          : `${big} + ${small}. Keep ${big} whole.`
        : beat === 2
          ? `Break apart ${small}. Fill the ten first.`
          : beat === 3
            ? `${big} + ${take} = 10.`
            : `10 + ${rest} = ${big + small}.`;

  const later = (k: number) => (el: HTMLElement | null) => {
    laterRefs.current[k] = el;
  };
  return (
    <div ref={stageRef} style={{ position: "relative" }}>
      {sum && (
        <div
          role="img"
          aria-label={`${first} plus ${second} equals what number`}
          style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 34, fontWeight: 900, lineHeight: 1, margin: "4px 0 2px" }}
        >
          <span style={{ color: smallFirst ? palette.b : palette.a }}>{first}</span>
          <span style={{ color: palette.muted }}>+</span>
          <span style={{ color: smallFirst ? palette.a : palette.b }}>{second}</span>
          <span style={{ color: palette.muted }}>=</span>
          <span style={{ position: "relative", display: "inline-grid", placeItems: "center", minWidth: 46, height: 46 }}>
            <span ref={later(3)} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", border: "3px dashed #8a7a5a", borderRadius: 10, color: "#8a7a5a", background: "#fffdf7" }}>
              ?
            </span>
            <span ref={later(2)} style={{ color: palette.c, opacity: 0 }}>
              {big + small}
            </span>
          </span>
        </div>
      )}
      <div className="control-row" style={{ gap: compact ? 8 : 20, alignItems: "center", paddingTop: 18, flexWrap: compact ? "nowrap" : undefined }} data-readaloud-part>
        {/* KEEP: solid line, bigger frame */}
        <div ref={keepBoxRef} style={{ position: "relative", border: `5px solid ${palette.a}`, background: palette.aSoft, borderRadius: 16, padding: compact ? "24px 6px 6px" : "26px 12px 8px", minWidth: 0, flex: compact ? "1.45 1 0" : undefined, order: swapped ? 0 : 2 }}>
          <span style={compact ? { ...tagStyle(palette.a), fontSize: "0.85rem", padding: "3px 9px", left: 8 } : tagStyle(palette.a)}>
            <span aria-hidden="true">🔒</span> Keep
          </span>
          <span
            ref={popRef}
            aria-hidden="true"
            style={{ position: "absolute", top: -16, right: -12, background: palette.a, color: "#fff", fontWeight: 900, fontSize: "1.2rem", padding: "2px 12px", borderRadius: 999, opacity: 0 }}
          >
            10!
          </span>
          <KeepFrame big={big} />
          <ReadAloud as="p" style={{ textAlign: "center", fontSize: compact ? "1.8rem" : "2.4rem", fontWeight: 900, margin: "2px 0 0", color: palette.a, lineHeight: 1.1 }}>
            {big}
          </ReadAloud>
        </div>

        <span style={{ fontSize: compact ? "1.5rem" : "1.9rem", fontWeight: 700, order: 1 }}>+</span>

        {/* BREAK: dashed line, smaller frame */}
        <div ref={breakBoxRef} style={{ position: "relative", border: `4px dashed ${palette.b}`, background: palette.bSoft, borderRadius: 16, padding: compact ? "24px 6px 6px" : "26px 12px 8px", minWidth: 0, flex: compact ? "1 1 0" : undefined, order: swapped ? 2 : 0 }}>
          <span style={compact ? { ...tagStyle(palette.b), fontSize: "0.85rem", padding: "3px 9px", left: 4 } : tagStyle(palette.b)}>
            <span aria-hidden="true">✂️</span> Break apart
          </span>
          <BreakFrame small={small} take={take} />
          <ReadAloud as="p" style={{ textAlign: "center", fontSize: compact ? "1.15rem" : "1.5rem", fontWeight: 800, margin: "4px 0 0", lineHeight: 1.1 }}>
            <span style={{ color: palette.b }}>{small}</span> = <span style={{ color: palette.b }}>{take}</span> + <span style={{ color: palette.c }}>{restHidden ? "?" : rest}</span>
          </ReadAloud>
        </div>
      </div>

      {strips && (
        // Not a read-aloud part (u456 E1-10): "Read all" would speak the strips while they are still hidden.
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }} aria-hidden="true">
          <div ref={later(0)} style={{ opacity: 0 }}>
            {strips[0]}
          </div>
          <div ref={later(1)} style={{ opacity: 0 }}>
            {strips[1]}
          </div>
        </div>
      )}
      {staged && captions && <StepSay style={{ marginTop: 10 }}>{caption}</StepSay>}
      {/* The counters that hop over to fill the ten (positioned from the frames above). */}
      {Array.from({ length: take }, (_, i) => (
        <div
          key={`${big}-${small}-${i}`}
          ref={(el) => {
            hopperRefs.current[i] = el;
          }}
          aria-hidden="true"
          style={{
            position: "absolute",
            opacity: 0,
            boxSizing: "border-box",
            background: palette.b,
            border: "2px solid rgba(0,0,0,0.25)",
            borderRadius: 6,
            transformOrigin: "0 0",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// GetToTenPlayer — Unit 2 "Get to 10 first", acted out in one frame
// ---------------------------------------------------------------------------

interface TenStep {
  cells: Cell[];
  num: number;
  say: ReactNode;
  wait: number;
  ten?: boolean;
  solved?: boolean;
}

/**
 * start − take, getting to 10 first (MG2 U2 moving help, 2026-11-28): the
 * ones past 10 are crossed out at once in orange ("10!"), then the rest of
 * `take` is crossed out of the ten one at a time in green, counting back.
 * Colors match the Explore frame and bond (start purple, to-ten orange, the
 * rest green). `toTen`: stop when the frame gets to 10. `restAtOnce`
 * (MG2 Unit 5, Mr. Lee 2026-12-01: no counting): the rest of `take` goes
 * from the ten in one beat, said as a fact ("10 − 5 = 5").
 */
function getToTenSteps(start: number, take: number, toTen: boolean, restAtOnce = false): TenStep[] {
  const ones = start - 10;
  const rest = take - ones;
  const r = start - take;
  const onesX = (popAll: boolean): Cell[] => rep(ones, { tone: "b", cross: true, pop: popAll });
  const steps: TenStep[] = [{ cells: rep(start, { tone: "c" }), num: start, say: <>Start at <C tone="c">{start}</C>.</>, wait: 1300 }];
  steps.push({
    cells: [...rep(10, { tone: "c" }), ...onesX(true)],
    num: 10,
    say: (
      <>
        Take away <C tone="b">{ones}</C>. 10!
      </>
    ),
    wait: 1300,
    ten: true,
  });
  if (toTen) {
    steps.push({
      cells: [...rep(10, { tone: "c" }), ...onesX(false)],
      num: 10,
      say: (
        <>
          {start} − <C tone="b">{ones}</C> = 10.
        </>
      ),
      wait: 2500,
      ten: true,
      solved: true,
    });
    return steps;
  }
  if (restAtOnce) {
    steps.push({
      cells: [...rep(r, { tone: "c" }), ...Array.from({ length: rest }, () => ({ tone: "a" as Tone, cross: true, pop: true })), ...onesX(false)],
      num: r,
      say: (
        <>
          10 − <C tone="a">{rest}</C> = {r}.
        </>
      ),
      wait: 1600,
    });
  }
  for (let j = 1; !restAtOnce && j <= rest; j++) {
    steps.push({
      cells: [...rep(10 - j, { tone: "c" }), ...Array.from({ length: j }, (_, k) => ({ tone: "a" as Tone, cross: true, pop: k === 0 })), ...onesX(false)],
      num: 10 - j,
      say: <>10 … {list(nums(10, j, -1))}</>,
      wait: 1000,
    });
  }
  steps.push({
    cells: [...rep(r, { tone: "c" }), ...rep(rest, { tone: "a", cross: true }), ...onesX(false)],
    num: r,
    say: (
      <>
        {start} − {take} = <C tone="c">{r}</C>.
      </>
    ),
    wait: 3000,
    solved: true,
  });
  return steps;
}

/** Show me hold time for GetToTenPlayer. */
export const getToTenMs = (start: number, take: number, toTen = false, restAtOnce = false) => playMs(getToTenSteps(start, take, toTen, restAtOnce).map((s) => s.wait));

/** `playing` (+ keepEnd, onFinished, startAt): Explore carousel play mode (ExplorePlay); overrides `run`. `compact`: smaller counters. */
export function GetToTenPlayer({
  start,
  take,
  run = "loop",
  toTen = false,
  restAtOnce = false,
  playing,
  keepEnd,
  onFinished,
  startAt,
  compact,
}: { start: number; take: number; run?: Run; toTen?: boolean; restAtOnce?: boolean } & ExplorePlay) {
  const steps = getToTenSteps(start, take, toTen, restAtOnce);
  const i = useRun({ count: steps.length, run, waitOf: (k) => steps[k].wait, playing, keepEnd, onFinished, startAt });
  const step = steps[Math.max(0, i)];
  const ones = start - 10;
  const terms: EqTerm[] = toTen
    ? [{ n: start, tone: "c" }, "−", { n: ones, tone: "b", unknown: !step.solved, found: step.solved }, "=", { n: 10, tone: "c" }]
    : [{ n: start, tone: "c" }, "−", { n: take, tone: "b" }, "=", { n: start - take, tone: "c", unknown: !step.solved, found: step.solved }];
  return (
    <div>
      <Equation terms={terms} />
      <div style={{ display: "flex", paddingTop: 20 }}>
        <RoleBox tone="c" tag="Start" minWidth={compact ? 120 : 150} badge={step.ten && i >= 0 ? <TenBadge tone="c" /> : null}>
          <Cells cells={step.cells} total={roomFor(start)} size={compact ? 22 : 26} column />
          <Big color={TONE.c}>{step.num}</Big>
        </RoleBox>
      </div>
      <StepSay style={{ marginTop: 10 }}>
        {step.say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SameTotalPlayer — Unit 2 "Same total": move one over, again and again
// ---------------------------------------------------------------------------

const sameTotalWaits = (d: number) => [1300, ...Array.from({ length: d - 1 }, () => 1000), 2500];

/** Show me hold time for SameTotalPlayer. */
export const sameTotalMs = (a1: number, a3: number) => playMs(sameTotalWaits(Math.abs(a3 - a1)));

/**
 * The Explore's "Move one over" on a number bond, played (MG2 U2 moving help):
 * from a1 + b1, one moves over each beat until the first part is a3. The
 * whole never changes.
 */
/** `playing` (+ keepEnd, onFinished, startAt): Explore carousel play mode (ExplorePlay); overrides `run`. Already fits a pair column (240 px). */
export function SameTotalPlayer({ a1, b1, a3, run = "loop", playing, keepEnd, onFinished, startAt }: { a1: number; b1: number; a3: number; run?: Run } & ExplorePlay) {
  const total = a1 + b1;
  const d = Math.abs(a3 - a1);
  const dir = a3 > a1 ? 1 : -1;
  const waits = sameTotalWaits(d);
  const i = useRun({ count: d + 1, run, waitOf: (k) => waits[k], playing, keepEnd, onFinished, startAt });
  const j = Math.max(0, i);
  const a = a1 + dir * j;
  const b = total - a;
  const moved = j > 0;
  return (
    <div>
      <Equation key={j} terms={[{ n: a, tone: "a", found: moved }, "+", { n: b, tone: "b", found: moved }, "=", { n: total, tone: "c" }]} />
      <div style={{ width: 240, maxWidth: "100%" }}>
        <PartPartWhole whole={total} parts={[{ value: a, tone: "a" }, { value: b, tone: "b" }]} />
      </div>
      <StepSay style={{ marginTop: 6 }}>
        {j === 0 ? (
          <>
            Start: <C tone="a">{a1}</C> + <C tone="b">{b1}</C>.
          </>
        ) : j < d ? (
          <>
            Move one over: <C tone="a">{a}</C> + <C tone="b">{b}</C>.
          </>
        ) : (
          <>
            <C tone="a">{a}</C> + <C tone="b">{b}</C> = {total}. The total stays {total}.
          </>
        )}
      </StepSay>
    </div>
  );
}
