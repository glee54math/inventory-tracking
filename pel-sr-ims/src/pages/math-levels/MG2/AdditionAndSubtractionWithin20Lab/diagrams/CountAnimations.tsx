import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { Big, C, Cells, Equation, RoleBox, Sign, TONE, TenBadge, cellSel, ensureStyle, list, nums, playMs, reducedMotion, rep, roomFor, StepSay, useFlip, useHops, useRun, type Cell, type EqTerm, type Hop, type Run, type ExplorePlay } from "./AnimKit";
import { partCells } from "./JoinAnimations";
import type { Tone } from "./TenFrame";

/*
 * MG2 Unit 1 "Counting On and Counting Back" pictures (cycle "all6", round 1,
 * curriculum report §4a). Scope: K–1 band. Built from the Units 2–6 kit
 * (AnimKit) so Unit 1 looks and moves like the rest of the lab.
 *   - HopLine: a big 0–20 number line for K (tick numbers 18–20 px, hop
 *     numbers above the arcs, tags below the line). A frog sits on the
 *     number you are on and hops one arc at a time; the numbers it lands on
 *     light up orange.
 *   - CountOnBackPlayer: the equation above, then 🔒 Start and "+ Count on"
 *     (or "− Take away") role boxes, then the hop line. Count on: the bigger
 *     number becomes the Start (the boxes slide when the smaller one is
 *     written first), and each orange counter hops into the Start frame,
 *     numbered with the number you say, as the frog hops. Count back: each
 *     counter gets an ✕ and flies into the Take away box, numbered 1, 2, 3
 *     (how many taken), as the frog hops back. Then the Start box becomes
 *     the End.
 * Colors: before the numbers get their jobs ("ask"), the first number is
 * green and the second orange (as written); from then on Start green,
 * counted-on / taken-away orange, End purple.
 */

// ---------------------------------------------------------------------------
// HopLine
// ---------------------------------------------------------------------------

const LINE_Y = 70;

// A hop arc draws itself (longer than AnimKit's .atf-draw dash, so the whole arc shows).
const STYLE_ID = "mg2-cob-style";
const CSS = `
@keyframes cobDraw { from { stroke-dashoffset: 140; } to { stroke-dashoffset: 0; } }
.cob-draw { stroke-dasharray: 140; animation: cobDraw .5s ease-out both; }
@media (prefers-reduced-motion: reduce) { .cob-draw { animation: none; } }
`;
function ensureCobStyle() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}
const LINE_H = LINE_Y + 64;

export function HopLine({
  start,
  at,
  dir,
  hops,
  ringStart,
  startTag,
  endTone,
  compact,
  reach,
}: {
  /** Where the hops start. */
  start: number;
  /** Where the frog is now (undefined: no frog yet). */
  at?: number;
  dir: 1 | -1;
  /** How many hop arcs are drawn (numbered 1, 2, 3 … above each). */
  hops: number;
  /** A dashed ring on the start tick, with `startTag` below the line. */
  ringStart?: boolean;
  startTag?: string;
  /** The last landing number is the answer: draw it purple (the End). */
  endTone?: boolean;
  compact?: boolean;
  /** Where the last hop lands. On a narrow screen the line shows only the part around start → reach. */
  reach?: number;
}) {
  ensureStyle();
  ensureCobStyle();
  const wrapRef = useRef<HTMLDivElement>(null);
  const frogRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(compact ? 470 : 640);
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    // The measured width (C1-14: no 280 floor, which ran past a narrow pair column); 200 is a safety floor.
    const measure = () => setW(Math.max(200, Math.round(el.getBoundingClientRect().width)));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pad = 16;
  // 0–20 when every number gets at least 24 px; otherwise a window around the hops,
  // so the numbers stay big enough to read (never squeezed below ~24 px apart).
  const fits = Math.max(8, Math.floor((w - 2 * pad) / 24));
  let lo = 0;
  let hi = 20;
  if (fits < 20) {
    const a0 = Math.min(start, reach ?? start);
    const a1 = Math.max(start, reach ?? start);
    const len = Math.max(a1 - a0 + 2, fits);
    lo = Math.max(0, a0 - 1 - Math.floor((len - (a1 - a0 + 2)) / 2));
    hi = Math.min(20, lo + len);
    lo = Math.max(0, hi - len);
  }
  const unit = (w - 2 * pad) / (hi - lo);
  const x = (n: number) => pad + (n - lo) * unit;
  const tickFont = compact ? 18 : 20;
  const last = start + dir * hops;
  const landed = (n: number) => hops > 0 && (dir > 0 ? n > start && n <= last : n < start && n >= last);

  // The frog hops from where it was to where it is now (an arc, ~0.6 s).
  const prev = useRef<{ x: number; w: number } | null>(null);
  useLayoutEffect(() => {
    const f = frogRef.current;
    if (!f || at === undefined) return;
    const fx = x(at) - 16;
    const fy = LINE_Y - 30;
    const to = `translate(${fx}px, ${fy}px)`;
    const p = prev.current;
    f.getAnimations?.().forEach((a) => a.cancel());
    f.style.transform = to;
    if (p && p.w === w && Math.abs(p.x - fx) > 1 && !reducedMotion() && typeof f.animate === "function") {
      f.animate([{ transform: `translate(${p.x}px, ${fy}px)` }, { transform: `translate(${(p.x + fx) / 2}px, ${fy - 38}px)` }, { transform: to }], { duration: 620, easing: "ease-in-out" });
    }
    prev.current = { x: fx, w };
    // x() only depends on w, lo and hi.
  }, [at, w, lo, hi]);

  const tagX = Math.min(Math.max(x(start), 64), w - 64);
  return (
    <div ref={wrapRef} style={{ position: "relative", width: "100%", maxWidth: compact ? 500 : 760, marginTop: 6 }}>
      <svg width={w} height={LINE_H} viewBox={`0 0 ${w} ${LINE_H}`} role="img" aria-label={`Number line from ${lo} to ${hi}.${at !== undefined ? ` The frog is on ${at}.` : ""}`} style={{ display: "block", overflow: "visible", fontFamily: diagramFont }}>
        <line x1={x(lo) - (lo > 0 ? 14 : 6)} x2={x(hi) + (hi < 20 ? 14 : 6)} y1={LINE_Y} y2={LINE_Y} style={{ stroke: palette.ink, strokeWidth: 3, strokeLinecap: "round" }} />
        {Array.from({ length: hi - lo + 1 }, (_, k) => {
          const n = lo + k;
          const big = n % 5 === 0;
          const isStart = ringStart && n === start;
          const isEnd = endTone && hops > 0 && n === last;
          const color = isEnd ? palette.c : landed(n) ? palette.b : isStart ? palette.a : palette.ink;
          const bold = isEnd || landed(n) || isStart || n === 10;
          return (
            <g key={n}>
              <line x1={x(n)} x2={x(n)} y1={LINE_Y - (big ? 9 : 6)} y2={LINE_Y + (big ? 9 : 6)} style={{ stroke: palette.ink, strokeWidth: big ? 3 : 2 }} />
              <text x={x(n)} y={LINE_Y + 30} textAnchor="middle" style={{ fontSize: tickFont, fontWeight: bold ? 900 : 600, fill: color }}>
                {n}
              </text>
            </g>
          );
        })}
        {Array.from({ length: hops }, (_, k) => {
          const x1 = x(start + dir * k);
          const x2 = x(start + dir * (k + 1));
          const mid = (x1 + x2) / 2;
          return (
            <g key={`${start}-${dir}-${k}`}>
              <path className="cob-draw" d={`M ${x1} ${LINE_Y - 2} Q ${mid} ${LINE_Y - 58} ${x2} ${LINE_Y - 2}`} style={{ fill: "none", stroke: palette.b, strokeWidth: 3, strokeLinecap: "round" }} />
              <text x={mid} y={LINE_Y - 36} textAnchor="middle" style={{ fontSize: 17, fontWeight: 900, fill: palette.b }}>
                {k + 1}
              </text>
            </g>
          );
        })}
        {ringStart && (
          <>
            <circle cx={x(start)} cy={LINE_Y + 23} r={Math.min(16, unit * 0.6)} style={{ fill: "none", stroke: palette.a, strokeWidth: 2.5, strokeDasharray: "5 3" }} />
            {startTag && (
              <text x={tagX} y={LINE_Y + 58} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: palette.a }}>
                {startTag}
              </text>
            )}
          </>
        )}
      </svg>
      <div
        ref={frogRef}
        aria-hidden="true"
        style={{ position: "absolute", left: 0, top: 0, fontSize: 30, lineHeight: 1, pointerEvents: "none", zIndex: 5, opacity: at === undefined ? 0 : 1, transition: "opacity .4s", filter: "drop-shadow(0 2px 2px rgba(0,0,0,.25))" }}
      >
        🐸
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CountOnBackPlayer
// ---------------------------------------------------------------------------

interface CobStep {
  kind: "ask" | "start" | "hop" | "fade" | "after";
  /** Hops done so far. */
  h: number;
  wait: number;
}

/** Every beat of a count on (a + b) or count back (a − b): ask, start, one hop per number said, (fade,) after. */
export function cobSteps(a: number, b: number, action: "add" | "take"): CobStep[] {
  const n = action === "add" ? Math.min(a, b) : b;
  const steps: CobStep[] = [
    { kind: "ask", h: 0, wait: 1200 },
    { kind: "start", h: 0, wait: 1500 },
  ];
  for (let j = 1; j <= n; j++) steps.push({ kind: "hop", h: j, wait: 1000 });
  if (action === "take") steps.push({ kind: "fade", h: n, wait: 500 });
  steps.push({ kind: "after", h: n, wait: 2800 });
  return steps;
}

/** Beat numbers to hold a picture on (`at`) or to play up to (`through`). */
export const COB = { ask: 0, start: 1, hop1: 2 } as const;
/** The beat after `h` hops (the after state once every hop is done). */
export const cobAt = (a: number, b: number, action: "add" | "take", h: number) => {
  const steps = cobSteps(a, b, action);
  const n = action === "add" ? Math.min(a, b) : b;
  return h >= n ? steps.length - 1 : COB.start + h;
};
/** The beat with every hop done, before the End shows. */
export const cobLastHop = (a: number, b: number, action: "add" | "take") => COB.start + (action === "add" ? Math.min(a, b) : b);

/** Show me hold time: the player played once (up to beat `through`). */
export const countOnBackMs = (a: number, b: number, action: "add" | "take", through?: number) =>
  playMs(
    cobSteps(a, b, action)
      .slice(0, through === undefined ? undefined : through + 1)
      .map((s) => s.wait),
  );
/** Show me hold time for a picture that jumps to its after state. */
export const cobEndMs = playMs([2800]);

/**
 * a + b by counting on from the bigger number, or a − b by counting back
 * (take away 2–5 in Unit 1).
 * `run`: "loop" (Explore), "once" (CFU show-it / Practice Show me, faster),
 * "end" (the after state), "start" (the ask beat).
 * `at`: hold this beat instead (Explore's "🐸 One hop", a hint picture).
 * `through`: stop at this beat (CFU Q1 shows only "Start at 8").
 * `playing` (+ keepEnd, onFinished, startAt): Explore carousel play mode
 * (see ExplorePlay); overrides `run`. `compact`: the ~300 px pair column.
 * `bare` (Tests): the equation and the boxes only — no number line or
 * caption, so the question fits on one iPad screen (the ask beat has no hops).
 */
export function CountOnBackPlayer({
  a,
  b,
  action,
  run = "loop",
  at,
  through,
  compact,
  bare,
  playing,
  keepEnd,
  onFinished,
  startAt,
}: {
  a: number;
  b: number;
  action: "add" | "take";
  run?: Run;
  at?: number;
  through?: number;
  compact?: boolean;
  bare?: boolean;
} & ExplorePlay) {
  const add = action === "add";
  const all = cobSteps(a, b, action);
  const steps = through !== undefined ? all.slice(0, through + 1) : all;
  const ri = useRun({ count: steps.length, run: at !== undefined ? "start" : run, waitOf: (k) => steps[k].wait, playing: at !== undefined ? undefined : playing, keepEnd, onFinished, startAt });
  const i = at !== undefined ? Math.min(at, steps.length - 1) : Math.max(0, ri);
  const step = steps[i];
  const roles = step.kind !== "ask";
  const after = step.kind === "after";
  const h = step.h;

  const big = add ? Math.max(a, b) : a;
  const n = add ? Math.min(a, b) : b;
  // Count on: written index of the bigger number (the first one if they tie).
  const bigIdx = add && b > a ? 1 : 0;
  const order = roles && bigIdx === 1 ? [1, 0] : [0, 1];

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useFlip(rootRef, order.join(""));
  let hops: Hop[] | undefined;
  if (step.kind === "hop" && h > 0) {
    hops = add
      ? [{ from: cellSel("cob-n", n - h), to: cellSel("cob-s", big + h - 1) }]
      : [{ from: cellSel("cob-s", a - h), to: cellSel("cob-n", h - 1), tint: TONE.a }];
  }
  useHops(stageRef, run === "end" ? undefined : hops, i);

  const sCell = compact ? 22 : 36;
  const pCell = compact ? 14 : 22;
  const askCell = compact ? 18 : 26;
  const boxW = compact ? 84 : 120;

  // ---- the two boxes, by written index (0 = a, 1 = b) ----
  const box = (k: number): ReactNode => {
    const v = k === 0 ? a : b;
    if (add) {
      if (!roles) {
        const tone: Tone = k === 0 ? "a" : "b";
        return (
          <RoleBox tone={tone} tag={null} minWidth={boxW}>
            <Cells cells={rep(v, { tone })} total={roomFor(v)} size={askCell} column />
            <Big color={TONE[tone]}>{v}</Big>
          </RoleBox>
        );
      }
      if (k === bigIdx) {
        const cells: Cell[] = [...Array.from({ length: big }, (_, j) => ({ tone: "a" as Tone, t: j === big - 1 ? big : undefined })), ...nums(big, h).map((t, j) => ({ tone: "b" as Tone, t, pop: j === h - 1 }))];
        const ten = big < 10 && big + h >= 10;
        return (
          <RoleBox tone={after ? "c" : "a"} tag={after ? "End" : "🔒 Start"} solved={after} badge={ten ? <TenBadge tone={after ? "c" : "a"} /> : null} minWidth={boxW + 30}>
            <Cells slot="cob-s" cells={cells} total={roomFor(big + n)} size={sCell} column />
            <Big color={after ? TONE.c : TONE.a}>{big + h}</Big>
          </RoleBox>
        );
      }
      return (
        <RoleBox tone="b" tag="+ Count on" dashed minWidth={boxW}>
          <Cells slot="cob-n" cells={partCells(n, n - h, "b")} total={roomFor(n)} size={pCell} column />
          <Big color={TONE.b}>{n}</Big>
        </RoleBox>
      );
    }
    // Count back.
    if (k === 0) {
      const holes = (vanish: boolean): Cell[] => rep(h, { dash: true, dashTone: "a", vanish });
      const cells: Cell[] = after ? rep(a - n, { tone: "a" }) : [...rep(a - h, { tone: "a" }), ...holes(step.kind === "fade")];
      return (
        <RoleBox tone={after ? "c" : "a"} tag={after ? "End" : roles ? "🔒 Start" : "Start"} solved={after} minWidth={boxW + 30}>
          <Cells slot="cob-s" cells={cells} total={roomFor(a)} size={sCell} column />
          <Big color={after ? TONE.c : TONE.a}>{a - h}</Big>
        </RoleBox>
      );
    }
    // Numbered 1, 2, 3 (how many taken), with no ✕ over the number; the dashed hole it left stays in the Start frame.
    const taken: Cell[] = Array.from({ length: n }, (_, j) => (j < h ? { tone: "b" as Tone, t: j + 1, pop: j === h - 1 } : { dash: true, dashTone: "b" as Tone }));
    return (
      <RoleBox tone="b" tag="− Take away" dashed minWidth={boxW}>
        <Cells slot="cob-n" cells={taken} total={roomFor(n)} size={pCell} column />
        <Big color={TONE.b}>{n}</Big>
      </RoleBox>
    );
  };

  // ---- the equation above, in the parts' colors ----
  const result = add ? a + b : a - b;
  const toneOf = (k: number): Tone => (!roles || !add ? (k === 0 ? "a" : "b") : k === bigIdx ? "a" : "b");
  const terms: EqTerm[] = [
    // When the boxes swap, the bigger (second) number is the Start: highlighted.
    { n: a, tone: toneOf(0) },
    add ? "+" : "−",
    { n: b, tone: toneOf(1), hi: add && roles && bigIdx === 1 },
    "=",
    { n: result, tone: "c", unknown: !after, found: after },
  ];

  // ---- what the picture says (the read-aloud line under it says what to do) ----
  const swap = add && bigIdx === 1;
  let say: ReactNode;
  if (step.kind === "ask") {
    say = (
      <>
        <C tone="a">{a}</C> {add ? "+" : "−"} <C tone="b">{b}</C>
      </>
    );
  } else if (step.kind === "start") {
    say = add ? (
      swap ? (
        <>
          Start at the bigger number: <C tone="a">{big}</C>.
        </>
      ) : (
        <>
          Start at <C tone="a">{big}</C>.
        </>
      )
    ) : (
      <>
        Start at <C tone="a">{a}</C>. Take away <C tone="b">{b}</C>.
      </>
    );
  } else if (step.kind === "hop" || step.kind === "fade") {
    say = (
      <>
        <C tone="a">{big}</C> … <C tone="b">{list(nums(big, h, add ? 1 : -1))}</C>
      </>
    );
  } else {
    say = (
      <>
        <C tone="b">{n}</C> {n === 1 ? "hop" : "hops"}
        {add ? "" : " back"}. <C tone={toneOf(0)}>{a}</C> {add ? "+" : "−"} <C tone={toneOf(1)}>{b}</C> = <C tone="c">{result}</C>.
      </>
    );
  }

  return (
    <div ref={rootRef}>
      <Equation terms={terms} />
      <div ref={stageRef} role="group" aria-label={add ? "The start and the numbers you count on" : "The start and the ones you take away"} style={{ display: "flex", alignItems: "center", gap: compact ? 8 : 12, flexWrap: compact ? "nowrap" : "wrap", paddingTop: 20 }}>
        <div data-flip={`w${order[0]}`}>{box(order[0])}</div>
        <Sign>{add ? "+" : "−"}</Sign>
        <div data-flip={`w${order[1]}`}>{box(order[1])}</div>
      </div>
      {!bare && (
        <HopLine start={big} reach={add ? big + n : a - n} at={roles ? (add ? big + h : a - h) : undefined} dir={add ? 1 : -1} hops={roles ? h : 0} ringStart={roles} startTag={roles ? (add ? "start" : `don't count ${a}`) : undefined} endTone={after} compact={compact} />
      )}
      {!bare && (
        <StepSay style={{ marginTop: 4 }}>
          {say}
        </StepSay>
      )}
    </div>
  );
}
