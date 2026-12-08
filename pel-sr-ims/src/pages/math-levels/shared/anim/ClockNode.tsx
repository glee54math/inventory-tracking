import type { ReactNode } from "react";
import { palette, diagramFont } from "../lib/palette";
import { reducedMotion } from "./timing";

/*
 * The step-player clock (moved 2026-12-06 from MG5 Measurement, Money and
 * Data's diagrams/mmd.tsx, unchanged; MG7 Time, Measurement & Data is the 2nd
 * user, decision 17). The hour hand is short and BLUE, the minute hand long and
 * ORANGE (shared ClockPlayer colors). Each piece is a node for a `txt` piece of
 * a StepFrameKit Scene: the hands turn between frames because the stage keeps
 * the node mounted. MG5's mmd.tsx re-exports these names, so MG5 code is
 * unchanged.
 *
 * Added for MG7 (additive): `minutePos` (where a 1-minute mark sits, for a
 * "count on by 1s" dot).
 */

const BLUE = palette.a;
const ORANGE = palette.b;
const VIOLET = palette.c;

/** Minutes since 12:00 for h:m (use more than 720 to keep turning forward). */
export const clockT = (h: number, m: number) => (h % 12) * 60 + m;

/**
 * A clock drawn from `t`, minutes since 12:00 (it may grow past 60 or 720 so
 * the hands keep turning forward). The hour hand is short and BLUE, the minute
 * hand long and ORANGE (shared ClockPlayer colors). `dur` is how long the turn
 * to this `t` takes (a count by 5s turns slowly, in step with the voice).
 * `band` shades the hour hand's path from `band` to `band + 1`.
 */
export function ClockNode({ R = 80, t, dur = 1200, ring, band, tags }: { R?: number; t: number; dur?: number; ring?: "hour" | "minute" | "face"; band?: number; tags?: boolean }) {
  const hourDeg = t * 0.5;
  const minDeg = t * 6;
  const move = reducedMotion() ? "none" : `transform ${dur}ms ${dur > 1500 ? "linear" : "ease"}`;
  const marks: ReactNode[] = [];
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    const l = i % 5 ? 4 : 9;
    const r1 = R - 4;
    const r2 = r1 - l;
    marks.push(<line key={`m${i}`} x1={R + r1 * Math.sin(a)} y1={R - r1 * Math.cos(a)} x2={R + r2 * Math.sin(a)} y2={R - r2 * Math.cos(a)} stroke="#334155" strokeWidth={i % 5 ? 1 : 2} />);
  }
  for (let k = 1; k <= 12; k++) {
    const a = (k * Math.PI) / 6;
    const r = R * 0.72;
    marks.push(
      <text key={`k${k}`} x={R + r * Math.sin(a)} y={R - r * Math.cos(a) + R * 0.07} fontSize={Math.round(R * 0.2)} textAnchor="middle" fontWeight={700} fill="#1e293b" fontFamily={diagramFont}>
        {k}
      </text>
    );
  }
  let bandPath: ReactNode = null;
  if (band !== undefined) {
    const a1 = (band * Math.PI) / 6;
    const a2 = ((band + 1) * Math.PI) / 6;
    const r = R * 0.62;
    const p = (a: number) => `${R + r * Math.sin(a)} ${R - r * Math.cos(a)}`;
    bandPath = <path d={`M${R} ${R} L${p(a1)} A${r} ${r} 0 0 1 ${p(a2)} Z`} fill={BLUE} opacity={0.2} />;
  }
  const hand = (len: number, w: number, color: string, deg: number, ringed: boolean): ReactNode => (
    <div
      style={{
        position: "absolute",
        left: R - w / 2,
        top: R - len,
        width: w,
        height: len,
        background: color,
        borderRadius: `${w}px ${w}px 2px 2px`,
        transformOrigin: "50% 100%",
        transform: `rotate(${deg}deg)`,
        transition: move,
        boxShadow: ringed ? `0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "none",
      }}
    />
  );
  return (
    <div style={{ position: "relative", width: 2 * R, height: 2 * R, borderRadius: "50%", boxShadow: ring === "face" ? `0 0 0 4px ${VIOLET}` : "none" }} role="img" aria-label="Clock">
      <svg width={2 * R} height={2 * R} style={{ display: "block", position: "absolute", inset: 0 }} aria-hidden>
        <circle cx={R} cy={R} r={R - 2} fill="#fff" stroke="#334155" strokeWidth={3} />
        {bandPath}
        {marks}
      </svg>
      {hand(R * 0.5, 8, BLUE, hourDeg, ring === "hour")}
      {hand(R * 0.84, 5, ORANGE, minDeg, ring === "minute")}
      <div style={{ position: "absolute", left: R - 6, top: R - 6, width: 12, height: 12, borderRadius: "50%", background: "#1e293b" }} />
      {tags && (
        <div style={{ position: "absolute", left: 2 * R + 8, top: R - 20, fontSize: 12, fontWeight: 800, lineHeight: 1.5, whiteSpace: "nowrap" }}>
          <span style={{ color: BLUE, display: "block" }}>hour hand (short)</span>
          <span style={{ color: ORANGE, display: "block" }}>minute hand (long)</span>
        </div>
      )}
    </div>
  );
}

/** Where the k-th 5-minute label sits outside a clock of radius R centered at (cx, cy) (k = 1 … 12). */
export const fivePos = (cx: number, cy: number, R: number, k: number) => ({ x: cx + (R + 15) * Math.sin((k * Math.PI) / 6), y: cy - (R + 15) * Math.cos((k * Math.PI) / 6) - 10 });

/**
 * Where the 1-minute mark for minute `m` sits on a ClockNode of radius R
 * centered at (cx, cy): just inside the rim, on the small mark (MG7 Time
 * 2026-12-06, additive). A dot placed here (centered) lights the mark as it is
 * counted on by 1s.
 */
export const minutePos = (cx: number, cy: number, R: number, m: number) => ({ x: cx + (R - 7) * Math.sin((m * Math.PI) / 30), y: cy - (R - 7) * Math.cos((m * Math.PI) / 30) });

/** A digital time in a dark box (☐ for a part not found yet). */
export const Digital = ({ children }: { children: ReactNode }) => (
  <span style={{ display: "inline-block", background: "#111827", color: "#a7f3d0", font: "700 24px ui-monospace, Consolas, monospace", padding: "4px 10px", borderRadius: 8 }}>{children}</span>
);
