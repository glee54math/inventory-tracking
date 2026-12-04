import { useRef, useState } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";

export interface LengthItem {
  id: string;
  /** Short label shown to the left of the bar, e.g. "A" or "🖍️ Crayon". */
  label: string;
  /** True length in abstract whole units — never fractional, per this unit's scope. */
  length: number;
  /** Left offset (in the same whole units) from the shared x=0 origin every
   *  bar in one LengthBars call shares. Default 0 — baseline-aligned. Set
   *  this to something nonzero (and different per item) for the
   *  misaligned-start bucket, so "which bar's far end sticks out furthest"
   *  and "which bar is actually longest" can disagree on purpose. */
  start?: number;
  tone?: "a" | "b" | "c";
}

export interface LengthBarsProps {
  items: LengthItem[];
  /**
   * Pixels per whole unit. Every bar passed to ONE LengthBars call always
   * shares this same scale, so within a single call, comparing bar pixel
   * widths by eye is always a valid stand-in for comparing their true
   * lengths. Pass a deliberately different `unitPx` across two SEPARATE
   * LengthBars calls (e.g. the indirect-comparison "counter to first
   * glance" bucket's two pairwise rows) to make a naive cross-picture pixel
   * comparison unreliable — the whole point of that bucket is that it can't
   * be eyeballed, only reasoned through from the two stated facts.
   */
  unitPx?: number;
  /** Shared x-axis span (in units) every bar's track is drawn against, so
   *  two LengthBars calls meant to look "the same size" line up visually.
   *  Defaults to the furthest right edge among `items`. */
  maxUnits?: number;
  /** Enables reordering (Explore only) — never set this for a Practice
   *  or Test visual, where the display order itself is part of the question.
   *  Drag works with a mouse; on an iPad (round 1 C1-17, 2026-12-03) tap a
   *  row, then tap the row whose place it should take. */
  draggableReorder?: boolean;
  onReorder?: (order: string[]) => void;
  /** Explore (round 1 C1-20): tapping a bar that starts late calls this (slide it to the line). */
  onBarTap?: (id: string) => void;
  /** Help picture (round 1 C1-09): ring each bar's end and draw a dashed line down from the furthest end. */
  markEnds?: boolean;
}

const toneFill = (tone?: "a" | "b" | "c") => (tone === "b" ? palette.b : tone === "c" ? palette.c : palette.a);

/**
 * Stacks each item as a horizontal bar on its own row, top to bottom, all
 * sharing one coordinate space (same unit->px scale, same x=0 origin) so
 * comparing bar lengths or start offsets by eye is always meaningful within
 * one call — see `unitPx`'s doc comment for the one case where that's
 * deliberately broken across two separate calls.
 */
export function LengthBars({ items, unitPx = 24, maxUnits, draggableReorder, onReorder, onBarTap, markEnds }: LengthBarsProps) {
  const span = maxUnits ?? Math.max(...items.map((it) => (it.start ?? 0) + it.length), 1);
  const trackWidth = span * unitPx;
  const dragId = useRef<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const furthest = Math.max(...items.map((it) => (it.start ?? 0) + it.length));

  const moveTo = (from: string, to: string) => {
    if (!onReorder || from === to) return;
    const order = items.map((x) => x.id);
    const fromIdx = order.indexOf(from);
    const toIdx = order.indexOf(to);
    if (fromIdx < 0 || toIdx < 0) return;
    order.splice(toIdx, 0, order.splice(fromIdx, 1)[0]);
    onReorder(order);
  };

  return (
    <div className="length-bars" role="img" aria-label={items.map((it) => `${it.label}: ${it.length} long`).join(", ")} style={{ fontFamily: diagramFont }}>
      {items.map((it) => {
        const start = it.start ?? 0;
        const tapBar = onBarTap && start > 0;
        return (
          <div
            key={it.id}
            className={`length-row${draggableReorder ? " draggable" : ""}${picked === it.id ? " picked" : ""}`}
            draggable={!!draggableReorder}
            onDragStart={() => (dragId.current = it.id)}
            onDragOver={(e) => draggableReorder && e.preventDefault()}
            onDrop={() => {
              if (!draggableReorder) return;
              const from = dragId.current;
              dragId.current = null;
              if (from) moveTo(from, it.id);
            }}
            onClick={
              draggableReorder
                ? () => {
                    if (picked === null) setPicked(it.id);
                    else {
                      if (picked !== it.id) moveTo(picked, it.id);
                      setPicked(null);
                    }
                  }
                : undefined
            }
          >
            <span className="length-label">{it.label}</span>
            <div className="length-track" style={{ width: trackWidth + 4 }}>
              <div
                className="length-bar"
                style={{
                  left: start * unitPx,
                  width: Math.max(it.length * unitPx, 10),
                  background: toneFill(it.tone),
                  transition: "left 0.9s ease",
                  cursor: tapBar ? "pointer" : undefined,
                }}
                onClick={
                  tapBar
                    ? (e) => {
                        e.stopPropagation();
                        onBarTap(it.id);
                      }
                    : undefined
                }
              >
                {draggableReorder && (
                  <span className="length-handle" aria-hidden>
                    ⠿
                  </span>
                )}
              </div>
              {markEnds && (
                <>
                  <span
                    aria-hidden
                    style={{ position: "absolute", left: (start + it.length) * unitPx - 9, top: 2, width: 18, height: 30, borderRadius: 9, border: `3px solid ${palette.ink}`, boxSizing: "border-box" }}
                  />
                  <span aria-hidden style={{ position: "absolute", left: furthest * unitPx, top: -8, bottom: -8, borderLeft: `2px dashed ${palette.ink}` }} />
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
