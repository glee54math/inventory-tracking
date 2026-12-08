import type { ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { QA, QB, QC } from "../../../shared/engine/controls";
import { QH } from "../../../shared/components/colorWords";
import { StackedNumber } from "../../../shared/components/MathText";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";

/*
 * MG7 Time, Measurement & Data: colors, words and small picture pieces
 * (rebuilt 2026-12-06 from the mockup and decisions-2026-12-06.md).
 *
 * Colors (words match the picture in Explore, Check and Practice; never Tests):
 *   - Clock: hour hand BLUE (tone a), minute hand ORANGE (tone b), as in MG5.
 *   - Time line: the time you know BLUE, the jumps ORANGE, the answer VIOLET.
 *   - Scales: the labels we skip count ORANGE, the reading VIOLET.
 *   - Stories: the start amount BLUE, the part that joins or leaves ORANGE,
 *     the answer VIOLET.
 *   - Graphs: each row / bar has its own color; counts VIOLET.
 *   - Line plots: lengths ORANGE, counts of X's VIOLET; fourths on a ruler BLUE.
 * Every fraction is stacked (StackedNumber); "1/4" slash text never shows.
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const GREEN = "var(--qh, #16a34a)";
export const PINK = "#db2777";
export const RED = "#dc2626";
export const INK = palette.ink;
export const MUTED = palette.muted;

/** Colored words (Explore / Check / Practice only). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const B = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
/** Words in any color (a graph row's own color). */
export const Col = ({ c, children }: { c: string; children: ReactNode }) => <span style={{ color: c, fontWeight: 700 }}>{children}</span>;

/** A step-player picture: its frames and the frame index of each named step. */
export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

/** Plain text on the stage. */
export const Say = ({ children, size = 15, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.2 }}>{children}</span>
);

/**
 * Drawn pictures for things whose emoji older iPads can't show (🪣 is Emoji 13, 🫙 Emoji 14;
 * round 2, C2-39), and a plain water bottle (🧴 is a lotion bottle, P-25). Pass the name
 * (BUCKET / JUG / BOTTLE) where an emoji would go; `Pic` draws it.
 */
export const BUCKET = "drawn:bucket";
export const JUG = "drawn:jug";
export const BOTTLE = "drawn:bottle";
const WATER_FILL = "#7cc4f2";
function Drawn({ name, size }: { name: string; size: number }) {
  const stroke = { stroke: "#334155", strokeWidth: 2.2, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ display: "block" }}>
      {name === BUCKET ? (
        <>
          <path d="M8 15 Q20 0 32 15" fill="none" {...stroke} />
          <path d="M6 15 L34 15 L30 37 L10 37 Z" fill="#cbd5e1" {...stroke} />
          <path d="M7.2 20 L32.8 20 L30 35.5 L10 35.5 Z" fill={WATER_FILL} />
          <path d="M6 15 L34 15 L30 37 L10 37 Z" fill="none" {...stroke} />
        </>
      ) : name === JUG ? (
        <>
          <path d="M27 14 Q37 15 35 24 Q34 29 27 29" fill="none" {...stroke} />
          <path d="M12 4 L24 4 L24 9 Q30 12 29 18 L29 34 Q29 38 25 38 L11 38 Q7 38 7 34 L7 18 Q6 12 12 9 Z" fill="#e2e8f0" {...stroke} />
          <path d="M8 19 L28 19 L28 34 Q28 37 25 37 L11 37 Q8 37 8 34 Z" fill={WATER_FILL} />
          <path d="M12 4 L24 4 L24 9 Q30 12 29 18 L29 34 Q29 38 25 38 L11 38 Q7 38 7 34 L7 18 Q6 12 12 9 Z" fill="none" {...stroke} />
        </>
      ) : (
        <>
          <rect x="16" y="1.5" width="8" height="5" rx="1.5" fill="#2563eb" {...stroke} />
          <path d="M16.5 6.5 L23.5 6.5 L23.5 10 Q29 13 29 18 L29 35 Q29 38 26 38 L14 38 Q11 38 11 35 L11 18 Q11 13 16.5 10 Z" fill="#e0f2fe" {...stroke} />
          <path d="M12 17 L28 17 L28 35 Q28 37 26 37 L14 37 Q12 37 12 35 Z" fill={WATER_FILL} />
          <path d="M16.5 6.5 L23.5 6.5 L23.5 10 Q29 13 29 18 L29 35 Q29 38 26 38 L14 38 Q11 38 11 35 L11 18 Q11 13 16.5 10 Z" fill="none" {...stroke} />
        </>
      )}
    </svg>
  );
}

/** An emoji picture (or a drawn one, see BUCKET). `half`: only the left half shows (half a picture on a picture graph). */
export const Pic = ({ children, size = 22, half }: { children: ReactNode; size?: number; half?: boolean }) => (
  <span style={{ display: "block", width: half ? size * 0.55 : undefined, overflow: "hidden", fontSize: size, lineHeight: 1 }}>
    {typeof children === "string" && children.startsWith("drawn:") ? <Drawn name={children} size={size} /> : children}
  </span>
);

/** A dot that lights a mark as it is counted on (a clock minute, a scale mark). */
export const Dot = ({ color = ORANGE, size = 10 }: { color?: string; size?: number }) => <span style={{ display: "block", width: size, height: size, borderRadius: "50%", background: color, boxShadow: "0 0 0 2px #fff" }} />;

/** A count number in a ring ("5", "10" …). */
export const CountMark = ({ n, color = VIOLET }: { n: ReactNode; color?: string }) => (
  <span style={{ display: "inline-grid", placeItems: "center", minWidth: 24, height: 24, padding: "0 4px", borderRadius: 12, background: "var(--card, #fff)", border: `2px solid ${color}`, color, fontSize: 13, fontWeight: 800 }}>{n}</span>
);

/** A label in a ring (a lit scale or graph label). */
export const Ring = ({ children, color = ORANGE }: { children: ReactNode; color?: string }) => (
  <span style={{ display: "inline-grid", placeItems: "center", minWidth: 28, height: 28, padding: "0 4px", borderRadius: 14, border: `3px solid ${color}`, background: "rgba(255,255,255,.85)", color: INK, fontSize: 14, fontWeight: 800 }}>{children}</span>
);

/** Numbers in a list: "5, 10, 15". */
export const list = (a: number[]) => a.join(", ");
/** k numbers counting by `step` after `from`: upto(5, 3) = [5, 10, 15]; upto(1, 3, 20) = [21, 22, 23]. */
export const upto = (step: number, k: number, from = 0) => Array.from({ length: k }, (_, i) => from + step * (i + 1));
export const pad2 = (m: number) => String(m).padStart(2, "0");
/** "4:05" */
export const timeText = (h: number, m: number) => `${h}:${pad2(m)}`;
/** Hours on a 12-hour clock (13 → 1, 0 → 12). */
export const hr12 = (h: number) => ((((h - 1) % 12) + 12) % 12) + 1;
/** A time from minutes since 12:00 (may pass 12 hours). */
export const tText = (t: number) => timeText(hr12(Math.floor(t / 60)), ((t % 60) + 60) % 60);
export const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);
/** A colored time (hour BLUE, minutes ORANGE) the voice reads as one time ("11 oh 8"), not "11, 08" (E1-01). */
export const TimeSay = ({ h, m }: { h: number; m: number }) => (
  <span data-tts-say={timeText(h, m)}>
    <A>{h}</A>:<B>{pad2(m)}</B>
  </span>
);

// ---------------------------------------------------------------------------
// Fourths (Unit 6). A length is kept in fourths (q = 11 is 2 and 3 fourths).
// ---------------------------------------------------------------------------

/** A stacked fraction in text or on the stage. */
export const Fr = ({ n, d }: { n: number; d: number }) => <StackedNumber n={n} d={d} />;

/** A length in fourths, stacked: 11 → "2 3/4" (whole + stacked), 8 → "2". */
export const Len = ({ q }: { q: number }) => (q % 4 === 0 ? <>{q / 4}</> : <StackedNumber w={q >= 4 ? Math.floor(q / 4) : undefined} n={q % 4} d={4} />);

const FOURTH = ["", "1 fourth", "2 fourths", "3 fourths"];
/** Spoken: 11 → "2 and 3 fourths", 8 → "2", 1 → "1 fourth". */
export const lenWords = (q: number) => (q % 4 === 0 ? String(q / 4) : q < 4 ? FOURTH[q] : `${Math.floor(q / 4)} and ${FOURTH[q % 4]}`);
/** Test text (the shell stacks it): 11 → "2 3/4", 2 → "1/2"-free "2/4". */
/** "1 inch long", "2 and 1 fourth inches long" (round 3, C3-46). */
export const inchWord = (q: number) => (q === 4 ? "inch" : "inches");
export const lenText = (q: number) => (q % 4 === 0 ? String(q / 4) : q < 4 ? `${q % 4}/4` : `${Math.floor(q / 4)} ${q % 4}/4`);

/** A small stacked length label on a ruler or a line plot (whole numbers bigger). */
export function LenLabel({ q, color = INK, size = 13 }: { q: number; color?: string; size?: number }) {
  if (q % 4 === 0) return <span style={{ display: "block", fontSize: size + 4, fontWeight: 800, color, lineHeight: 1 }}>{q / 4}</span>;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 1, color, fontWeight: 800, fontSize: size, lineHeight: 1 }} data-tts-skip>
      {q >= 4 && <span style={{ fontSize: size + 3 }}>{Math.floor(q / 4)}</span>}
      <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ borderBottom: `1.5px solid ${color}`, padding: "0 1px" }}>{q % 4}</span>
        <span>4</span>
      </span>
    </span>
  );
}
