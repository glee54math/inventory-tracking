import { useState } from "react";
import { BLUE, GREEN, GREEN_SOFT, GRIDLINE, INK, ORANGE, PAPER, PINK, PINK_SOFT } from "./apKit";
import type { LSpec } from "./scenes4";

/*
 * Round 1 (C1-14 / M5, C1-18 / M6): the student chooses the cut in Practice.
 * RectCutPick: tap a dashed line on R rows of Cn (Unit 3, "choose where to
 * cut"). LCutPick: tap "down" or "across" on an L (Unit 4, "pick the cut").
 * The widget only reports the tap; the Practice step grades it.
 */

const label = (x: number, y: number, t: string | number, fill: string) => (
  <text x={x} y={y} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill }}>
    {t}
  </text>
);

/**
 * `min` (round 2, C2-08): the first dashed line is after `min` (and the last
 * before Cn − min), so no part is thinner than `min`. Default 1: every line.
 */
export function RectCutPick({ R, Cn, onPick, picked, min = 1 }: { R: number; Cn: number; onPick: (cut: number) => void; picked?: number; min?: number }) {
  const [sel, setSel] = useState(picked ?? 0);
  const s = Math.max(22, Math.min(34, Math.floor(260 / Cn), Math.floor(180 / R)));
  const x0 = 40;
  const y0 = 36;
  const tap = (c: number) => {
    setSel(c);
    onPick(c);
  };
  return (
    <svg
      viewBox={`0 0 ${x0 + Cn * s + 30} ${y0 + R * s + 20}`}
      role="img"
      aria-label={`${R} rows of ${Cn}. Tap a dashed line to cut it.`}
      style={{ width: "100%", maxWidth: 380, display: "block" }}
    >
      {sel ? (
        <>
          {label(x0 + (sel * s) / 2, 22, sel, GREEN)}
          {label(x0 + sel * s + ((Cn - sel) * s) / 2, 22, Cn - sel, PINK)}
        </>
      ) : (
        label(x0 + (Cn * s) / 2, 22, Cn, ORANGE)
      )}
      {label(20, y0 + (R * s) / 2 + 6, R, BLUE)}
      {Array.from({ length: R }, (_, r) =>
        Array.from({ length: Cn }, (_, c) => (
          <rect
            key={`${r}_${c}`}
            x={x0 + c * s}
            y={y0 + r * s}
            width={s}
            height={s}
            style={{ fill: !sel ? PAPER : c < sel ? GREEN_SOFT : PINK_SOFT, stroke: !sel ? GRIDLINE : c < sel ? GREEN : PINK, strokeWidth: 1.5 }}
          />
        ))
      )}
      <rect x={x0} y={y0} width={Cn * s} height={R * s} style={{ fill: "none", stroke: INK, strokeWidth: 3 }} />
      {Array.from({ length: Cn - 1 }, (_, i) => {
        const c = i + 1;
        const x = x0 + c * s;
        if (c < min || c > Cn - min) return null;
        return (
          <g
            key={c}
            role="button"
            tabIndex={0}
            aria-label={`Cut after ${c}`}
            data-cut={c}
            style={{ cursor: "pointer" }}
            onClick={() => tap(c)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(c)}
          >
            <rect x={x - 12} y={y0 - 10} width={24} height={R * s + 20} style={{ fill: "transparent" }} />
            <line x1={x} x2={x} y1={y0 - 8} y2={y0 + R * s + 8} style={{ stroke: INK, strokeWidth: c === sel ? 5 : 2.5, strokeDasharray: c === sel ? undefined : "6 5", opacity: c === sel ? 1 : 0.6 }} />
          </g>
        );
      })}
    </svg>
  );
}

export type LCut = "down" | "across";

export function LCutPick({ l, onPick, picked }: { l: LSpec; onPick: (cut: LCut) => void; picked?: LCut }) {
  const [sel, setSel] = useState<LCut | "">(picked ?? "");
  const { gw, gh, pw, ph } = l;
  const Wc = gw + pw;
  const s = Math.max(20, Math.min(32, Math.floor(240 / Wc), Math.floor(170 / gh)));
  const x0 = 40;
  const y0 = 34;
  const yP = y0 + (gh - ph) * s;
  const tap = (c: LCut) => {
    setSel(c);
    onPick(c);
  };
  const inGreen = (r: number, c: number) => (sel === "across" ? r < gh - ph : c < gw);
  const cells: [number, number][] = [];
  for (let r = 0; r < gh; r++) for (let c = 0; c < (r < gh - ph ? gw : Wc); c++) cells.push([r, c]);
  const cutLine = (id: LCut, a: [number, number], b: [number, number], hit: { x: number; y: number; w: number; h: number }) => (
    <g role="button" tabIndex={0} aria-label={id === "down" ? "Cut down" : "Cut across"} data-cut={id} style={{ cursor: "pointer" }} onClick={() => tap(id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(id)}>
      <rect x={hit.x} y={hit.y} width={hit.w} height={hit.h} style={{ fill: "transparent" }} />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: INK, strokeWidth: sel === id ? 5 : 3, strokeDasharray: sel === id ? undefined : "7 5", opacity: sel === id ? 1 : 0.7 }} />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${x0 + Wc * s + 34} ${y0 + gh * s + 12}`} role="img" aria-label="A shape that is not a rectangle. Tap a dashed line to cut it into 2 rectangles." style={{ width: "100%", maxWidth: 360, display: "block" }}>
      {cells.map(([r, c]) => (
        <rect
          key={`${r}_${c}`}
          x={x0 + c * s}
          y={y0 + r * s}
          width={s}
          height={s}
          style={{ fill: !sel ? PAPER : inGreen(r, c) ? GREEN_SOFT : PINK_SOFT, stroke: !sel ? GRIDLINE : inGreen(r, c) ? GREEN : PINK, strokeWidth: 1.5 }}
        />
      ))}
      <polygon
        points={`${x0},${y0} ${x0 + gw * s},${y0} ${x0 + gw * s},${yP} ${x0 + Wc * s},${yP} ${x0 + Wc * s},${y0 + gh * s} ${x0},${y0 + gh * s}`}
        style={{ fill: "none", stroke: INK, strokeWidth: 3 }}
      />
      {label(x0 + (gw * s) / 2, y0 - 10, gw, ORANGE)}
      {label(x0 + gw * s + (pw * s) / 2, yP - 10, pw, ORANGE)}
      {label(x0 - 18, y0 + (gh * s) / 2 + 6, gh, BLUE)}
      {label(x0 + Wc * s + 18, yP + (ph * s) / 2 + 6, ph, BLUE)}
      {cutLine("down", [x0 + gw * s, yP], [x0 + gw * s, y0 + gh * s], { x: x0 + gw * s - 14, y: yP, w: 28, h: ph * s })}
      {cutLine("across", [x0, yP], [x0 + gw * s, yP], { x: x0, y: yP - 14, w: gw * s, h: 28 })}
    </svg>
  );
}
