import { useRef, useState } from "react";
import type React from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { useCountAlong } from "./SortedBins";

export type Tone = "a" | "b" | "c";

const toneColor = (tone?: Tone) => (tone === "b" ? palette.b : tone === "c" ? palette.c : palette.a);

const BLOCK = 28;
const BLOCK_GAP = 3;
const BAR_H = 34;
const ROW_GAP = 62; // room for each rod's name, clear of the rod above it
const PAD = 24;

export interface LengthBarSpec {
  blocks: number;
  tone?: Tone;
  label: string;
  /**
   * How many block-widths this bar's LEFT edge is shifted right of the
   * shared baseline (the dashed line at x=0) — 0 (the default) means every
   * bar starts flush together, the "aligned" case this standard assumes a
   * student can judge at a glance. A nonzero offset is what makes "which
   * one is actually longer" require mentally re-aligning the starts instead
   * of just comparing right edges (Unit 2's "misaligned" bucket).
   */
  startOffset?: number;
  /** Write 1, 2, 3, ... on this bar's blocks ("Show me" for counting blocks). */
  numbered?: boolean;
  /** Ring and number (1, 2, ...) this bar's blocks from index `extraFrom`
   *  on — the extra blocks past the other rod ("Show me" for "how many longer"). */
  extraFrom?: number;
  /** Ring the extras without numbers, when the question asks how many. Default true. */
  extraNumbered?: boolean;
  /** Explore moving pictures (2026-12-02): number only the first k extras (counted one at a time). */
  extraShown?: number;
  /** Outline the whole rod: "look at this one". */
  ring?: boolean;
  /** "Show me": number this rod's blocks one at a time. */
  countAlong?: boolean;
}

export interface LengthBarsProps {
  bars: LengthBarSpec[];
  min?: number;
  max?: number;
  /**
   * When set, bar `i`'s right-edge handle becomes drag-adjustable
   * (Explore's sandbox only) — Practice/Test visuals omit this and render a
   * plain static bar, same convention as every other diagram in this app
   * (e.g. CounterGroup's countedOrder/onToggle, MK1/CountingAndCardinalityLab).
   */
  onBlocksChange?: (index: number, blocks: number) => void;
  /** "Show me" for misaligned rods: slide every bar left to the shared start
   *  line (animated, about 0.9s). The picture's size stays the same. */
  alignStarts?: boolean;
}

/** Two or more rods built from equal-size unit blocks, optionally not
 * starting at the same point — the concrete, non-numeric (no ruler, no
 * inches) stand-in this lab uses for K.MD.1/K.MD.2's length comparisons.
 * Counting the blocks is itself the "describe the difference" skill
 * (Unit 2's describeDifference bucket), never a measurement in a standard
 * unit. */
export function LengthBars({ bars, min = 1, max = 12, onBlocksChange, alignStarts }: LengthBarsProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const countIdx = bars.findIndex((b) => b.countAlong);
  const shown = useCountAlong(countIdx >= 0, countIdx >= 0 ? bars[countIdx].blocks : 0);
  const maxOffset = Math.max(0, ...bars.map((b) => b.startOffset ?? 0));
  const width = PAD * 2 + (max + maxOffset) * (BLOCK + BLOCK_GAP);
  const height = PAD * 2 + bars.length * ROW_GAP;

  const clientXToBlocks = (clientX: number, startOffset: number) => {
    const svg = svgRef.current;
    if (!svg) return min;
    const rect = svg.getBoundingClientRect();
    const scale = width / rect.width;
    const localX = (clientX - rect.left) * scale - PAD - startOffset * (BLOCK + BLOCK_GAP);
    const n = Math.round(localX / (BLOCK + BLOCK_GAP));
    return Math.min(max, Math.max(min, n));
  };

  const startDrag = (i: number) => (e: React.PointerEvent) => {
    if (!onBlocksChange) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setDragIndex(i);
  };
  const onMove = (e: React.PointerEvent) => {
    if (dragIndex === null || !onBlocksChange) return;
    // Once the rods have slid together, every rod starts at the shared line.
    const startOffset = alignStarts ? 0 : bars[dragIndex].startOffset ?? 0;
    onBlocksChange(dragIndex, clientXToBlocks(e.clientX, startOffset));
  };
  const endDrag = () => setDragIndex(null);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={bars.map((b) => `${b.label}: ${b.blocks} blocks long`).join(", ")}
      style={{ display: "block", width: "100%", maxWidth: width, height: "auto", fontFamily: diagramFont }}
      onPointerMove={onMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      {/* Shared start line: when every bar's startOffset is 0, this makes
          "they're aligned" visually obvious without needing a ruler. */}
      <line x1={PAD} y1={PAD - 6} x2={PAD} y2={height - PAD + 6} stroke={palette.line} strokeWidth={2} strokeDasharray="4 4" />
      {bars.map((bar, i) => {
        const color = toneColor(bar.tone);
        const startOffset = bar.startOffset ?? 0;
        const x0 = PAD + startOffset * (BLOCK + BLOCK_GAP);
        const y = PAD + i * ROW_GAP;
        const handleX = x0 + bar.blocks * (BLOCK + BLOCK_GAP) - BLOCK_GAP;
        const slide = alignStarts ? -startOffset * (BLOCK + BLOCK_GAP) : 0;
        return (
          <g key={i} style={{ transform: `translateX(${slide}px)`, transition: "transform 0.9s ease-in-out" }}>
            <text x={x0} y={y - 8} fontSize={13} fontWeight={700} fill={color}>
              {bar.label}
            </text>
            {Array.from({ length: bar.blocks }, (_, k) => {
              const bx = x0 + k * (BLOCK + BLOCK_GAP);
              const isExtra = bar.extraFrom !== undefined && k >= bar.extraFrom;
              const counted = i === countIdx && k < shown;
              const extraNum = isExtra ? k - bar.extraFrom! + 1 : 0;
              const extraOn = isExtra && bar.extraNumbered !== false && (bar.extraShown === undefined || extraNum <= bar.extraShown);
              const num = counted || (bar.numbered && !isExtra) ? k + 1 : extraOn ? extraNum : 0;
              return (
                <g key={k}>
                  <rect x={bx} y={y} width={BLOCK} height={BAR_H} rx={4} fill={color} stroke={palette.paper} strokeWidth={2} />
                  {isExtra && <rect x={bx - 1} y={y - 1} width={BLOCK + 2} height={BAR_H + 2} rx={5} fill="none" stroke={palette.ink} strokeWidth={2.5} strokeDasharray="4 3" />}
                  {num > 0 && (
                    <text x={bx + BLOCK / 2} y={y + BAR_H / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">
                      {num}
                    </text>
                  )}
                </g>
              );
            })}
            {bar.ring && <rect x={x0 - 4} y={y - 4} width={bar.blocks * (BLOCK + BLOCK_GAP) - BLOCK_GAP + 8} height={BAR_H + 8} rx={7} fill="none" stroke={palette.ink} strokeWidth={2.5} />}
            {onBlocksChange && (
              <circle cx={handleX} cy={y + BAR_H / 2} r={24} fill="transparent" style={{ cursor: "ew-resize", touchAction: "none" }} onPointerDown={startDrag(i)} />
            )}
            {onBlocksChange && (
              <circle
                pointerEvents="none"
                cx={handleX}
                cy={y + BAR_H / 2}
                r={10}
                fill={palette.paper}
                stroke={color}
                strokeWidth={3}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** A rod standing up: "Tall is long, standing up." */
export function StandingRod({ blocks, tone = "a", ring, countAlong }: { blocks: number; tone?: Tone; ring?: boolean; countAlong?: boolean }) {
  const color = toneColor(tone);
  const size = 24;
  const gap = 3;
  const total = blocks * (size + gap) - gap;
  const height = total + 24;
  const shown = useCountAlong(!!countAlong, blocks);
  return (
    <svg viewBox={`0 0 120 ${height}`} role="img" aria-label="A rod standing up" style={{ display: "block", width: 120, maxWidth: "100%", height: "auto", fontFamily: diagramFont }}>
      <line x1={20} y1={height - 8} x2={100} y2={height - 8} stroke={palette.line} strokeWidth={3} />
      {Array.from({ length: blocks }, (_, k) => {
        const y = height - 10 - (k + 1) * (size + gap) + gap;
        return (
          <g key={k}>
            <rect x={48} y={y} width={size} height={size} rx={3} fill={color} stroke={palette.paper} strokeWidth={1.5} />
            {k < shown && (
              <text x={60} y={y + 17} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff">
                {k + 1}
              </text>
            )}
          </g>
        );
      })}
      {ring && <rect x={44} y={height - 14 - total} width={size + 8} height={total + 8} rx={6} fill="none" stroke={palette.ink} strokeWidth={2.5} />}
    </svg>
  );
}
