import { useEffect, useRef, useState, type ReactNode } from "react";
import { countStepMs } from "../../../shared/anim/countPace";
import { list, nums, reducedMotion, useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { Toned } from "../../../shared/components/colorWords";
import { palette } from "../../../shared/lib/palette";
import { BalanceScale, tiltFor, type ScaleObject } from "./BalanceScale";
import { LengthBars } from "./LengthBars";
import type { ItemShape } from "./SortedBins";

/*
 * MK3 Explore moving pictures (Mr. Lee 2026-12-02: the approved mockup,
 * _planning/reviews/AllLabs_ExploreAnimations/mockups/mk3-mk4/, built into the
 * lab). Each is one example of an ExploreCarousel (shared/anim, layout="pair"):
 * it takes `playing` / `keepEnd` / `onFinished` (and `startAt`) and moves
 * before → action → after about one item a second (the read-aloud pace).
 * Captions are spoken (StepSay); a count says only the newest number.
 *
 *   - ScaleDropPlayer (Unit 1): a thing and some blocks float over the pans,
 *     drop on, and the beam tips slowly: "The hammer goes down. The hammer is
 *     heavier." (or "The feather goes up. The feather is lighter.").
 *   - RodsPlayer (Unit 2): two rods start in different places (the shorter one
 *     sticks out further), slide together, the extra blocks are ringed and
 *     counted one at a time, then the longer rod is ringed: "This rod goes
 *     past. It is longer." A rod stays one unbroken row (no gap after 5): a
 *     gap would change its length.
 *   - ScaleAddPlayer (Unit 2): a flat scale; blocks are added to one side one
 *     at a time and the beam tips a little more each time.
 *   - SortPlayer (Unit 3): "Watch me sort." Each thing flies into its group,
 *     each group is counted, then which has more. Groups sit in rows of 5.
 */

export interface PlayProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
  startAt?: number;
}

const beat = (k = 1) => Math.round(countStepMs() * k);

/** A number that moves smoothly to its new value (about 0.9 s); jumps with reduced motion. */
function useTween(target: number, ms = 900): number {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (reducedMotion()) {
      cur.current = target;
      setV(target);
      return;
    }
    const a = cur.current;
    if (a === target) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      cur.current = a + (target - a) * e;
      setV(cur.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

// ---------------------------------------------------------------------------
// Unit 1: ScaleDropPlayer
// ---------------------------------------------------------------------------

/** A thing (left pan) and some blocks (right pan) drop on; the beam tips toward the heavy side. */
export function ScaleDropPlayer({ thing, blocks, heavy, playing, keepEnd, onFinished, startAt }: PlayProps & { thing: ScaleObject; blocks: number; heavy: boolean }) {
  // 0: both float over the pans.  1: "Put them on." (drop)  2: the beam tips.  3: the word.
  const i = useSteps({ count: 4, waitOf: (k) => (k === 0 ? beat(1.8) : k === 1 ? beat(1.6) : k === 2 ? beat(2) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const dropped = !before && i >= 1;
  const tipped = !before && i >= 2;
  const lift = useTween(dropped ? 0 : 56, 700);
  const tilt = useTween(tipped ? (heavy ? 12 : -12) : 0, 1100);
  const name = thing.name;
  const T = (t: ReactNode) => <Toned tone="c">{t}</Toned>;
  const say: ReactNode =
    before || i === 0 ? (
      <>
        A {T(name)} and some <Toned tone="b">blocks</Toned>.
      </>
    ) : i === 1 ? (
      "Put them on."
    ) : i === 2 ? (
      <>
        The {T(name)} goes {heavy ? "down" : "up"}.
      </>
    ) : (
      <>
        The {T(name)} is {heavy ? "heavier" : "lighter"}.
      </>
    );
  return (
    <div data-tts-skip>
      <div style={{ maxWidth: 320 }}>
        <BalanceScale left={0} right={blocks} leftObject={thing} leftLabel={name} rightLabel="blocks" tilt={tilt} lift={{ left: lift, right: lift }} point={i >= 3 ? "left" : undefined} />
      </div>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: ScaleAddPlayer
// ---------------------------------------------------------------------------

/** A flat scale; blocks are added to the orange side one at a time and it tips a little more each time. */
export function ScaleAddPlayer({ start, add, playing, keepEnd, onFinished, startAt }: PlayProps & { start: number; add: number }) {
  // 0: flat.  1..add: one more orange block.  add+1: "goes down"  add+2: "is heavier".
  const count = add + 3;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(2.4) : k <= add ? beat(1.6) : k === add + 1 ? beat(1.8) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const added = before ? 0 : Math.min(add, Math.max(0, i));
  const right = start + added;
  const tilt = useTween(tiltFor(start - right), 900);
  const blue = (t: ReactNode) => <Toned tone="c">{t}</Toned>;
  const orange = (t: ReactNode) => <Toned tone="b">{t}</Toned>;
  const say: ReactNode =
    before || i === 0 ? (
      <>
        {blue(`${start} blue blocks`)}. {orange(`${start} orange blocks`)}. The scale is flat.
      </>
    ) : i <= add ? (
      i === 1 ? <>Add 1 {orange("orange block")}.</> : "Add 1 more."
    ) : i === add + 1 ? (
      // No side name at the end (MK3 anim C1-01): a Look-here must not voice a CFU choice.
      "This side goes down."
    ) : (
      "It is heavier."
    );
  return (
    <div data-tts-skip>
      <div style={{ maxWidth: 320 }}>
        <BalanceScale left={start} right={right} leftLabel="Blue" rightLabel="Orange" tilt={tilt} point={i >= add + 1 ? "right" : undefined} />
      </div>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: RodsPlayer
// ---------------------------------------------------------------------------

/**
 * Two rods: slide them together, ring and count the extra blocks, then ring the
 * longer rod: "This rod goes past. It is longer." (no rod name: MK3 anim C1-01).
 * Give the SHORTER rod the later start (`offB`) so it sticks out past the longer
 * one before the slide: lining up changes the answer (the CFU Q3 trap, C1-02).
 */
export function RodsPlayer({ a, b, offA = 0, offB = 0, playing, keepEnd, onFinished, startAt }: PlayProps & { a: number; b: number; offA?: number; offB?: number }) {
  const extras = Math.abs(a - b);
  // 0: different starts.  1: slide.  2: "Look at the extras."  3..2+extras: count.  last: "This rod goes past. It is longer."
  const count = extras + 4;
  const i = useSteps({
    count,
    waitOf: (k) => (k === 0 ? beat(2) : k === 1 ? beat(2) : k === 2 ? beat(1.6) : k < count - 1 ? beat() : beat(2.6)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const aligned = !before && i >= 1;
  const ringed = !before && i >= 2;
  const shown = before ? 0 : Math.max(0, Math.min(extras, i - 2));
  const from = Math.min(a, b);
  const rod = (r: "A" | "B") => <Toned tone={r === "A" ? "a" : "b"}>Rod {r}</Toned>;
  const say: ReactNode =
    before || i === 0 ? (
      <>
        {rod("A")} and {rod("B")}.
      </>
    ) : i === 1 ? (
      "Slide them together."
    ) : i === 2 ? (
      "Look at the extras."
    ) : i < count - 1 ? (
      <>Count the extras: {list(nums(0, shown))}</>
    ) : (
      "This rod goes past. It is longer."
    );
  const last = !before && i >= count - 1;
  return (
    <div data-tts-skip>
      <div style={{ maxWidth: 360 }}>
        <LengthBars
          max={Math.max(a, b)}
          alignStarts={aligned}
          bars={[
            { blocks: a, tone: "a", label: "Rod A", startOffset: offA, extraFrom: ringed && a > b ? from : undefined, extraShown: shown, ring: last && a > b },
            { blocks: b, tone: "b", label: "Rod B", startOffset: offB, extraFrom: ringed && b > a ? from : undefined, extraShown: shown, ring: last && b > a },
          ]}
        />
      </div>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 3: SortPlayer
// ---------------------------------------------------------------------------

export interface SortThing {
  shape: ItemShape;
  /** The fill color (itemColors.*.main). */
  color: string;
  /** Which group it goes in (index into `groups`). */
  group: number;
  /** What the voice says as it lands, e.g. "Red." or "Circle." */
  word: string;
}

export interface SortGroup {
  /** The group's name on its box, e.g. "Red", "Circles". */
  label: string;
  /** How the count line names it, e.g. "the red ones", "the circles". */
  countName: string;
  /** The color its name is drawn in (the count line). */
  color: string;
  /** A shape group's picture beside its name (MK3 vocabulary rule: a shape name always has its picture). */
  icon?: ItemShape;
}

// Drawn like the unit's own bins (SortedBins, MK3 anim C1-10): grey box, "Red (3)" once counted,
// a shape icon on shape groups, numbers outlined in ink so they read on yellow. An SVG with a
// viewBox, so it scales to its column on an iPad (C1-11).
const ICON = 22;
const CELL = 30;
const BIN_W = 5 * CELL + 16;
const GAP = 12;
const TOP_H = 64;
const BIN_H = 2 * CELL + 38;

function ShapeMark({ shape, color }: { shape: ItemShape; color: string }) {
  if (shape === "circle") return <circle r={ICON / 2} fill={color} />;
  if (shape === "square") return <rect x={-ICON / 2} y={-ICON / 2} width={ICON} height={ICON} rx={3} fill={color} />;
  const h = ICON * 0.95;
  return <polygon points={`0,${-h / 1.7} ${ICON / 1.9},${h / 2.4} ${-ICON / 1.9},${h / 2.4}`} fill={color} />;
}

const MOTION_CSS = `.mk3-mv{transition:transform .8s ease}
@media (prefers-reduced-motion: reduce){.mk3-mv{transition:none!important}}`;

/** "Watch me sort": each thing flies into its group, each group is counted, then which has more. */
export function SortPlayer({ rule, things, groups, more, playing, keepEnd, onFinished, startAt }: PlayProps & { rule: "color" | "shape"; things: SortThing[]; groups: SortGroup[]; more: ReactNode }) {
  const n = things.length;
  const sizes = groups.map((_, g) => things.filter((t) => t.group === g).length);
  // 0: "Watch me sort."  1..n: one thing lands each step.  then each group counted.  last: which has more.
  const countStart = n + 1;
  const countSteps = sizes.reduce((s, k) => s + k, 0);
  const total = countStart + countSteps + 1;
  const i = useSteps({
    count: total,
    waitOf: (k) => (k === 0 ? beat(1.8) : k <= n ? beat(0.9) : k < total - 1 ? beat(0.8) : beat(2.6)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const landed = before ? 0 : Math.min(n, Math.max(0, i));
  // Which group is being counted now (cur), and how many of each group are counted.
  let cur = -1;
  const groupCounted = sizes.map(() => 0);
  if (!before && i > n) {
    let idx = i === total - 1 ? countSteps : i - n;
    for (let g = 0; g < sizes.length; g++) {
      if (idx <= sizes[g]) {
        groupCounted[g] = idx;
        if (i < total - 1) cur = g;
        for (let h = 0; h < g; h++) groupCounted[h] = sizes[h];
        break;
      }
      idx -= sizes[g];
    }
  }
  const slot = (t: number) => things.slice(0, t).filter((x) => x.group === things[t].group).length;
  const binX = (g: number) => 4 + g * (BIN_W + GAP);
  const width = groups.length * (BIN_W + GAP) - GAP + 8;
  const height = TOP_H + BIN_H + 4;
  const landing = !before && i >= 1 && i <= n;
  const say: ReactNode =
    before || i === 0 ? (
      `Watch me sort. We sort by ${rule}.`
    ) : landing ? (
      <span style={{ color: groups[things[i - 1].group].color }}>{things[i - 1].word}</span>
    ) : i < total - 1 && cur >= 0 ? (
      <>
        Count <span style={{ color: groups[cur].color }}>{groups[cur].countName}</span>: {list(nums(0, groupCounted[cur]))}
      </>
    ) : (
      more
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Sorting by ${rule}`} style={{ display: "block", width: "100%", maxWidth: width, height: "auto" }}>
        {groups.map((g, gi) => {
          const done = groupCounted[gi] === sizes[gi] && i > n;
          const bx = binX(gi);
          return (
            <g key={g.label}>
              <rect x={bx} y={TOP_H} width={BIN_W} height={BIN_H} rx={10} fill={palette.grid} stroke={cur === gi ? palette.ink : palette.line} strokeWidth={cur === gi ? 3 : 2} />
              {g.icon && (
                <g transform={`translate(${bx + 18}, ${TOP_H + 15}) scale(0.62)`}>
                  <ShapeMark shape={g.icon} color={palette.muted} />
                </g>
              )}
              <text x={bx + BIN_W / 2} y={TOP_H + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={palette.ink}>
                {done ? `${g.label} (${sizes[gi]})` : g.label}
              </text>
            </g>
          );
        })}
        {things.map((t, k) => {
          const inBin = k < landed;
          const j = slot(k);
          const x = inBin ? binX(t.group) + 8 + (j % 5) * CELL + CELL / 2 : 18 + k * ((width - 36) / Math.max(1, n - 1));
          const y = inBin ? TOP_H + 30 + Math.floor(j / 5) * CELL + CELL / 2 : 18 + (k % 2) * 26;
          const num = inBin && i > n && j < groupCounted[t.group] ? j + 1 : undefined;
          const newest = num !== undefined && t.group === cur && j === groupCounted[t.group] - 1;
          return (
            <g key={k} className="mk3-mv" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <ShapeMark shape={t.shape} color={t.color} />
              {newest && <circle r={ICON / 2 + 5} fill="none" stroke={palette.ink} strokeWidth={2.5} />}
              {num !== undefined && (
                <text y={5.5} textAnchor="middle" fontSize={16} fontWeight={800} fill="#fff" stroke={palette.ink} strokeWidth={3} paintOrder="stroke">
                  {num}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {/* Keyed per landing, so every landing word is said, even "Yellow." twice in a row (MK3 anim E1-04). */}
      <StepSay key={landing ? `land-${i}` : "rest"} style={{ marginTop: 6 }}>
        {say}
      </StepSay>
    </div>
  );
}
