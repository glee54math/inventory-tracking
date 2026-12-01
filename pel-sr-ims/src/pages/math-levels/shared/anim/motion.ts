import { useLayoutEffect, useRef, type RefObject } from "react";
import { reducedMotion } from "./timing";

/*
 * Shared slides and hops (moved from MG2's AnimKit, 2026-12-01). All grades.
 *   - useHops: counters fly from one place to another between two steps.
 *   - useFlip: whole boxes (data-flip="id") slide to their new places.
 * Both are skipped with prefers-reduced-motion.
 */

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

