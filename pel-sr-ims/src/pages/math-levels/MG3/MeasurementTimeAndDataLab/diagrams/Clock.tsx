import { useRef } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";

import { clockAngles, clockLabel, type ClockTime } from "../../../shared/anim/ClockPlayer";

// ClockTime, clockAngles and clockLabel moved to shared/anim/ClockPlayer.tsx (2026-12-02, Step 8)
// so the moving clock and every graded clock use the ONE angle function. Re-exported here.
export { clockAngles, clockLabel, type ClockTime };

/** Inverse of clockAngles' hour-hand angle: snaps a raw dragged angle
 *  (0-359.999) to the nearest valid hour-hand position (every 15°) and
 *  reconstructs the ClockTime it represents. This is how Explore's and the
 *  "set the hands" Practice/Test widget's single draggable hour hand can
 *  determine BOTH the hour and whether it's :00 or :30 from one drag — on a
 *  real clock the hour hand's position between numbers IS the half-hour
 *  information, so there's no separate minute-hand drag needed. */
export function angleToClockTime(rawAngle: number): ClockTime {
  const norm = ((rawAngle % 360) + 360) % 360;
  const snapped = Math.round(norm / 15) * 15 % 360;
  const half = snapped % 30 === 15;
  const hour12 = Math.floor(snapped / 30) % 12; // 0-11
  return { hour: hour12 === 0 ? 12 : hour12, half };
}

export interface ClockProps {
  time: ClockTime;
  size?: number;
  tone?: "a" | "b" | "c";
  /** Present only when the hour hand should be draggable (Explore's free
   *  sandbox, or a "set the hands" Practice/Test widget) — reports the
   *  snapped ClockTime the student dragged to. Omitted for every static
   *  display-only clock (the vast majority: Practice/Test visuals that show
   *  a time for the student to READ, where dragging would let them just
   *  move the answer instead of reading it). */
  onChange?: (t: ClockTime) => void;
  /** Explore / Check pictures (2026-12-02): short hand blue, long hand orange, like the
   *  moving clock and the colored words. Practice/Test keep the plain look. */
  colored?: boolean;
}

const R = 72;
const CX = R + 10;
const CY = R + 10;
const SIZE = (R + 10) * 2;

/** An analog clock face: 12 numbered ticks, an hour hand and a minute hand
 *  whose angles come from `clockAngles` (see its doc comment — this is the
 *  one and only place those angles are ever computed). */
export function Clock({ time, size = SIZE, tone = "a", onChange, colored }: ClockProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { hourAngle, minuteAngle } = clockAngles(time);
  const fill = colored ? palette.a : tone === "b" ? palette.b : tone === "c" ? palette.c : palette.a;
  const minuteFill = colored ? palette.b : palette.muted;
  const draggable = !!onChange;

  const angleFromPointer = (clientX: number, clientY: number): number => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return hourAngle;
    const scale = rect.width / SIZE;
    const x = (clientX - rect.left) / scale - CX;
    const y = (clientY - rect.top) / scale - CY;
    // 0deg = 12 o'clock (straight up), clockwise positive — matches how
    // clockAngles defines hour*30deg increasing clockwise from 12.
    const deg = (Math.atan2(x, -y) * 180) / Math.PI;
    return deg;
  };

  // Round 1 C1-16 (2026-12-03): a touch or drag ANYWHERE on the face moves the
  // short hand (a K finger covered the old 28 px handle near the long hand).
  const moveTo = (clientX: number, clientY: number) => {
    const next = angleToClockTime(angleFromPointer(clientX, clientY));
    if (next.hour !== time.hour || next.half !== time.half) onChange!(next);
  };
  const onPointerDown = draggable
    ? (e: React.PointerEvent) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX, e.clientY);
      }
    : undefined;
  const onPointerMove = draggable
    ? (e: React.PointerEvent) => {
        if (e.buttons !== 1) return;
        moveTo(e.clientX, e.clientY);
      }
    : undefined;

  const handEnd = (angleDeg: number, len: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: CX + len * Math.sin(rad), y: CY - len * Math.cos(rad) };
  };
  const hourEnd = handEnd(hourAngle, R * 0.5);
  const minuteEnd = handEnd(minuteAngle, R * 0.78);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      width={size}
      height={size}
      role="img"
      aria-label={`A clock showing ${clockLabel(time)}${draggable ? ". Drag the short hand to change the time." : ""}`}
      style={{ display: "block", fontFamily: diagramFont, touchAction: draggable ? "none" : undefined, cursor: draggable ? "grab" : undefined }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      <circle cx={CX} cy={CY} r={R} fill={palette.paper} stroke={palette.line} strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const p = handEnd(n * 30, R * 0.84);
        const t = handEnd(n * 30, R * 0.68);
        return (
          <g key={n}>
            <line x1={t.x} y1={t.y} x2={p.x} y2={p.y} stroke={palette.muted} strokeWidth={2} />
            <text x={handEnd(n * 30, R * 0.56).x} y={handEnd(n * 30, R * 0.56).y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={palette.ink}>
              {n}
            </text>
          </g>
        );
      })}
      <line x1={CX} y1={CY} x2={minuteEnd.x} y2={minuteEnd.y} stroke={minuteFill} strokeWidth={colored ? 3 : 2.5} strokeLinecap="round" />
      <line x1={CX} y1={CY} x2={hourEnd.x} y2={hourEnd.y} stroke={fill} strokeWidth={4.5} strokeLinecap="round" />
      {draggable && (
        // A soft grab circle at the short hand's tip (the whole face takes the drag).
        <circle cx={hourEnd.x} cy={hourEnd.y} r={11} fill={fill} opacity={0.18} />
      )}
      <circle cx={CX} cy={CY} r={5} fill={palette.ink} />
      {draggable && <title>Drag the short hand to set the time.</title>}
    </svg>
  );
}
