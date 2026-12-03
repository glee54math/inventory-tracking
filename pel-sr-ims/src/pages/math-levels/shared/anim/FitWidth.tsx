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
 */
export function FitWidth({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const w = box.clientWidth;
      if (w > 0) setScale(Math.min(1, w / width));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={boxRef} style={{ width: "100%", maxWidth: width, height: Math.ceil(height * scale), overflow: "hidden" }}>
      <div style={{ width, height, transform: scale < 1 ? `scale(${scale})` : undefined, transformOrigin: "left top" }}>{children}</div>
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
