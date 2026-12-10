import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/*
 * FitWidth (2026-12-02, side-by-side retrofit review C1-01/C1-02; Claude while
 * Mr. Lee was away — pending his OK): a picture drawn on a fixed-size stage
 * (absolute-positioned dots, trays) shrinks to fit its column instead of
 * running off the edge. A side of a side-by-side pair is only about 300 px
 * wide, and a Kindergartner won't scroll a picture sideways.
 *
 *   <FitWidth width={stageW} height={150}>
 *     <div style={{ position: "relative", width: stageW, height: 150 }}>…</div>
 *   </FitWidth>
 *
 * - Never grows a picture (scale ≤ 1); at full width nothing changes.
 * - The box keeps the scaled height, so nothing below jumps.
 * - Only the stage goes inside, not the caption or the number sentence:
 *   text stays full size.
 * - Opt-in height cap (MG7 Division round 6, C6-03): a stylesheet may give the
 *   box (class `fit-width`) a `max-height`; the stage then also shrinks to
 *   that height, centered. With no max-height set (every other lab), nothing
 *   changes.
 */
export function FitWidth({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; left: number }>({ scale: 1, left: 0 });
  const scale = fit.scale;

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const w = box.clientWidth;
      if (w <= 0) return;
      const byWidth = Math.min(1, w / width);
      const mh = parseFloat(getComputedStyle(box).maxHeight);
      const byHeight = Number.isFinite(mh) && mh > 0 ? Math.min(1, mh / height) : 1;
      const s = Math.min(byWidth, byHeight);
      const left = byHeight < byWidth ? Math.max(0, Math.floor((Math.min(w, width) - width * s) / 2)) : 0;
      setFit((f) => (f.scale === s && f.left === left ? f : { scale: s, left }));
    };
    measure();
    window.addEventListener("resize", measure);
    if (typeof ResizeObserver === "undefined") return () => window.removeEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [width, height]);

  return (
    <div ref={boxRef} className="fit-width" style={{ width: "100%", maxWidth: width, height: Math.ceil(height * scale), overflow: "hidden" }}>
      <div style={{ width, height, marginLeft: fit.left || undefined, transform: scale < 1 ? `scale(${scale})` : undefined, transformOrigin: "left top" }}>{children}</div>
    </div>
  );
}

/**
 * ShrinkToFit (MG2 Watch round 1, C1-14; all labs): like FitWidth, for a
 * picture whose size isn't fixed (a row of boxes that grows as counters land).
 * The row stays on one line at its natural size and shrinks (scale ≤ 1) to
 * the column, so "First side = Other side" or "Part + Part = Total" never
 * wraps apart in a side-by-side pair column (~300 px). The kept height
 * follows the row as it changes. Hops measured on screen still land home.
 *
 *   <ShrinkToFit><div style={{ display: "flex", flexWrap: "nowrap" }}>…</div></ShrinkToFit>
 */
export function ShrinkToFit({ children }: { children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; height?: number }>({ scale: 1 });

  useLayoutEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;
    const measure = () => {
      const natural = inner.offsetWidth;
      const avail = box.clientWidth;
      const scale = natural > 0 && avail > 0 ? Math.min(1, avail / natural) : 1;
      const height = scale < 1 ? Math.ceil(inner.offsetHeight * scale) : undefined;
      setFit((f) => (f.scale === scale && f.height === height ? f : { scale, height }));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} style={{ width: "100%", height: fit.height }}>
      <div ref={innerRef} style={{ width: "max-content", transform: fit.scale < 1 ? `scale(${fit.scale})` : undefined, transformOrigin: "left top" }}>
        {children}
      </div>
    </div>
  );
}
