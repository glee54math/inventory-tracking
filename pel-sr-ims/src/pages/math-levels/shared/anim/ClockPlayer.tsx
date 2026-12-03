import { type ReactNode } from "react";
import { palette, diagramFont } from "../lib/palette";
import { Toned } from "../components/colorWords";
import { useSteps } from "./timing";
import { StepSay } from "./voice";
import { beat, useTween, type PlayProps } from "./MeasurePlayers";

/*
 * Moving clock (2026-12-02, Step 8: MG3 Unit 3, built while Mr. Lee was away;
 * shared so a later time lab can reuse it).
 *
 *   - clockAngles / clockLabel / ClockTime: the ONE place an hour/half-hour
 *     time becomes hand angles (moved here from MG3's Clock.tsx, which now
 *     imports it, so the moving clock and every graded clock agree).
 *   - ClockFace: a clock drawn from raw hand angles (so hands can sweep),
 *     with the short (hour) hand blue and the long (minute) hand orange, an
 *     optional ring on a hand and an optional band between two numbers.
 *   - HourSweepPlayer: "5 o'clock" → the long hand sweeps to 6 while the
 *     short hand creeps halfway ("Half past 5") → on to 12 ("6 o'clock").
 *   - HalfPastPlayer: the half-hour trap: "The short hand is near 9. It has
 *     not got to 9. It is still 8."
 * Each player takes playing / keepEnd / onFinished / startAt like every
 * ExploreCarousel example. Captions are spoken (StepSay).
 */

/** hour 1–12; half=false is :00, half=true is :30 (1.MD.3 only uses these two). */
export interface ClockTime {
  hour: number;
  half: boolean;
}

/**
 * THE single function every hand angle comes from (0° = 12, clockwise). The
 * minute hand is on 12 (0°) or 6 (180°); the hour hand is on its number
 * (hour × 30°) at :00, or exactly halfway to the next (+15°) at :30.
 * (`hour % 12`, not `hour - 1`: see MG3 Clock.tsx's history note.)
 */
export function clockAngles(t: ClockTime): { hourAngle: number; minuteAngle: number } {
  const hour12 = t.hour % 12;
  return { hourAngle: hour12 * 30 + (t.half ? 15 : 0), minuteAngle: t.half ? 180 : 0 };
}

/** "4:00" / "4:30". */
export function clockLabel(t: ClockTime): string {
  return `${t.hour}:${t.half ? "30" : "00"}`;
}

const R = 72;
const CX = R + 10;
const CY = R + 10;
const SIZE = (R + 10) * 2;
const pt = (deg: number, len: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + len * Math.sin(rad), y: CY - len * Math.cos(rad) };
};

/** The hour hand's color (blue) and the minute hand's (orange); words use the same tones. */
export const HOUR_HAND = palette.a;
export const MINUTE_HAND = palette.b;

export interface ClockFaceProps {
  hourAngle: number;
  minuteAngle: number;
  size?: number;
  /** Ring one hand (what the caption is about). */
  ring?: "hour" | "minute";
  /** A soft band on the rim between two hours (e.g. [8, 9]): "between 8 and 9". */
  band?: [number, number];
  label?: string;
}

/** A clock drawn from raw angles (so a hand can sweep). Short hand blue, long hand orange. */
export function ClockFace({ hourAngle, minuteAngle, size = 170, ring, band, label }: ClockFaceProps) {
  const hourEnd = pt(hourAngle, R * 0.5);
  const minuteEnd = pt(minuteAngle, R * 0.78);
  let bandPath: string | null = null;
  if (band) {
    const a0 = (band[0] % 12) * 30;
    const a1 = a0 + (((band[1] - band[0]) % 12) + 12) % 12 * 30;
    const p0 = pt(a0, R * 0.42);
    const p1 = pt(a1, R * 0.42);
    const q1 = pt(a1, R * 0.7);
    const q0 = pt(a0, R * 0.7);
    bandPath = `M ${p0.x} ${p0.y} A ${R * 0.42} ${R * 0.42} 0 0 1 ${p1.x} ${p1.y} L ${q1.x} ${q1.y} A ${R * 0.7} ${R * 0.7} 0 0 0 ${q0.x} ${q0.y} Z`;
  }
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={size} height={size} role="img" aria-label={label ?? "A clock"} style={{ display: "block", fontFamily: diagramFont }}>
      <circle cx={CX} cy={CY} r={R} fill={palette.paper} stroke={palette.line} strokeWidth={3} />
      {bandPath && <path d={bandPath} fill={palette.aSoft} stroke={HOUR_HAND} strokeWidth={1.5} strokeDasharray="4 3" />}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const p = pt(n * 30, R * 0.84);
        const t = pt(n * 30, R * 0.68);
        const tx = pt(n * 30, R * 0.56);
        return (
          <g key={n}>
            <line x1={t.x} y1={t.y} x2={p.x} y2={p.y} stroke={palette.muted} strokeWidth={2} />
            <text x={tx.x} y={tx.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={palette.ink}>
              {n}
            </text>
          </g>
        );
      })}
      {ring === "minute" && <line x1={CX} y1={CY} x2={minuteEnd.x} y2={minuteEnd.y} stroke={palette.bSoft} strokeWidth={12} strokeLinecap="round" />}
      {ring === "hour" && <line x1={CX} y1={CY} x2={hourEnd.x} y2={hourEnd.y} stroke={palette.aSoft} strokeWidth={14} strokeLinecap="round" />}
      <line x1={CX} y1={CY} x2={minuteEnd.x} y2={minuteEnd.y} stroke={MINUTE_HAND} strokeWidth={3} strokeLinecap="round" />
      <line x1={CX} y1={CY} x2={hourEnd.x} y2={hourEnd.y} stroke={HOUR_HAND} strokeWidth={5} strokeLinecap="round" />
      <circle cx={CX} cy={CY} r={5} fill={palette.ink} />
    </svg>
  );
}

/** "5:30" with the hour in the short hand's blue and the minutes in the long hand's orange. */
export function DigitalTime({ hour, minutes }: { hour: number; minutes: "00" | "30" }) {
  return (
    <div aria-label={`${hour}:${minutes}`} style={{ fontSize: 30, fontWeight: 800, fontVariantNumeric: "tabular-nums", letterSpacing: 1 }}>
      <span style={{ color: HOUR_HAND }}>{hour}</span>:<span style={{ color: MINUTE_HAND }}>{minutes}</span>
    </div>
  );
}

const short = (t: ReactNode = "short hand") => <Toned tone="a">{t}</Toned>;
const long = (t: ReactNode = "long hand") => <Toned tone="b">{t}</Toned>;
const next = (h: number) => (h === 12 ? 1 : h + 1);

/**
 * One hour on the clock: "5 o'clock." → the long hand sweeps to 6 while the
 * short hand creeps halfway → "Half past 5. The short hand is between 5 and 6."
 * → the long hand goes on to 12 → "6 o'clock."
 */
export function HourSweepPlayer({ hour, playing, keepEnd, onFinished, startAt }: PlayProps & { hour: number }) {
  // 0 "5 o'clock."  1 short hand on 5  2 long hand on 12  3 sweep  4 half past  5 "We write 5:30."
  // 6 between  7 next o'clock. (Step 5 added in MG3 round 1, while Mr. Lee was away: the Check asks
  // students to write the time.)
  const i = useSteps({
    count: 8,
    waitOf: (k) => (k === 3 || k === 7 ? beat(3) : beat(2.4)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const s = before ? 0 : i;
  const h0 = (hour % 12) * 30;
  const minuteTarget = s >= 7 ? 360 : s >= 3 ? 180 : 0;
  const hourTarget = s >= 7 ? h0 + 30 : s >= 3 ? h0 + 15 : h0;
  const minuteAngle = useTween(minuteTarget, 2200);
  const hourAngle = useTween(hourTarget, 2200);
  const n = next(hour);
  const say: ReactNode =
    s === 0 ? (
      `${hour} o'clock. A clock has two hands.`
    ) : s === 1 ? (
      <>
        The {short()} is on {hour}. It tells the hour.
      </>
    ) : s === 2 ? (
      <>
        The {long()} is on 12.
      </>
    ) : s === 3 ? (
      <>Watch the {long()} move.</>
    ) : s === 4 ? (
      <>
        Half past {hour}. The {long()} is on 6.
      </>
    ) : s === 5 ? (
      `We write ${hour}:30.`
    ) : s === 6 ? (
      <>
        The {short()} is between {hour} and {n}.
      </>
    ) : (
      `${n} o'clock.`
    );
  const ring = s === 1 || s === 6 ? "hour" : s === 2 || s === 4 ? "minute" : undefined;
  const digital = s >= 7 ? { hour: n, minutes: "00" as const } : s >= 4 ? { hour, minutes: "30" as const } : { hour, minutes: "00" as const };
  return (
    <div data-tts-skip style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <ClockFace hourAngle={hourAngle} minuteAngle={minuteAngle % 360} ring={ring} band={s === 6 ? [hour, n] : undefined} label={`A clock showing ${digital.hour}:${digital.minutes}`} />
      <div style={{ borderRadius: 10, boxShadow: s === 5 ? "0 0 0 3px var(--qc, #7c3aed)" : "none", transition: "box-shadow .3s" }}>
        <DigitalTime {...digital} />
      </div>
      <StepSay style={{ marginTop: 2 }}>{say}</StepSay>
    </div>
  );
}

/**
 * The half-hour trap: at half past 8 the short hand is past 8 and not on 9 yet:
 * "The hour is still 8." The band shows the space between 8 and 9.
 */
export function HalfPastPlayer({ hour, playing, keepEnd, onFinished, startAt }: PlayProps & { hour: number }) {
  // 0 look  1 long hand on 6  2 short hand near next  3 band: still hour  4 "Half past 8. 8:30."
  const i = useSteps({ count: 5, waitOf: (k) => (k === 3 ? beat(3) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const { hourAngle, minuteAngle } = clockAngles({ hour, half: true });
  const n = next(hour);
  const say: ReactNode =
    s === 0 ? (
      "Look at this clock."
    ) : s === 1 ? (
      <>
        The {long()} is on 6. It is half past.
      </>
    ) : s === 2 ? (
      <>
        The {short()} is past {hour}.
      </>
    ) : s === 3 ? (
      <>
        It is not on {n} yet. The hour is still {hour}.
      </>
    ) : (
      `Half past ${hour}.`
    );
  return (
    <div data-tts-skip style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <ClockFace hourAngle={hourAngle} minuteAngle={minuteAngle} ring={s === 1 ? "minute" : s === 2 || s === 3 ? "hour" : undefined} band={s >= 3 ? [hour, n] : undefined} label={`A clock showing ${hour}:30`} />
      <div style={{ opacity: s >= 4 ? 1 : 0.15, transition: "opacity .4s" }}>
        <DigitalTime hour={hour} minutes="30" />
      </div>
      <StepSay style={{ marginTop: 2 }}>{say}</StepSay>
    </div>
  );
}
