import { TONE, type AnimTone } from "./Equation";

/*
 * NumeralTrace (2026-12-02, MK1 Unit 2 "Writing Numerals", Mr. Lee's approved
 * mockup): a numeral that writes itself stroke by stroke, the way a child
 * would write it. Each digit 0–9 is one stroke path in a 60 × 100 box; a digit
 * draws when its `drawn` index is reached (CSS stroke-dashoffset, about 1.2 s).
 * Teen numbers pass two digits with their own tones ("1" in the ten's color,
 * then the ones digit). Reduced motion: the digit appears at once.
 *
 *   <NumeralTrace digits={[{ d: 1, tone: "a" }, { d: 4, tone: "b" }]} drawn={2} />
 */

/** One stroke per digit, drawn in writing order, in a 60 × 100 box. */
export const DIGIT_PATHS: Record<number, string> = {
  0: "M30 8 C10 8 6 34 6 50 C6 70 12 92 30 92 C48 92 54 70 54 50 C54 30 48 8 30 8",
  1: "M16 24 L32 8 L32 92",
  2: "M9 28 C11 9 48 5 50 27 C52 44 30 60 8 92 L54 92",
  3: "M10 18 C22 3 51 7 50 27 C49 42 33 48 26 48 C47 48 56 66 51 80 C44 98 16 97 8 84",
  4: "M30 8 L6 66 L56 66 M42 8 L42 92",
  5: "M50 8 L15 8 L11 46 C25 36 52 40 52 64 C52 90 21 98 8 85",
  6: "M46 12 C25 3 8 28 8 58 C8 84 21 92 31 92 C47 92 54 79 54 66 C54 50 42 42 30 42 C18 42 8 52 8 62",
  7: "M6 10 L54 10 L24 92",
  8: "M30 48 C12 44 11 10 30 8 C49 10 48 44 30 48 C9 52 7 92 30 92 C53 92 51 52 30 48",
  9: "M52 36 C52 50 42 56 30 56 C16 56 8 46 8 32 C8 18 18 8 30 8 C44 8 52 18 52 36 L48 92",
};

const CSS = `.anim-numeral path{transition:stroke-dashoffset 1.2s ease}
@media (prefers-reduced-motion: reduce){.anim-numeral path{transition:none!important}}`;

export function NumeralTrace({
  digits,
  drawn,
  height = 120,
  label,
}: {
  digits: { d: number; tone?: AnimTone }[];
  /** How many digits have been written so far (0 = none yet). */
  drawn: number;
  height?: number;
  /** What a screen reader hears; defaults to the number. */
  label?: string;
}) {
  const w = Math.round(height * 0.6);
  const value = digits.map((x) => x.d).join("");
  return (
    <div role="img" aria-label={label ?? `The number ${value}`} style={{ display: "flex", gap: Math.round(height * 0.08) }}>
      <style>{CSS}</style>
      {digits.map((x, i) => (
        <svg key={i} className="anim-numeral" width={w} height={height} viewBox="0 0 60 100" aria-hidden="true" style={{ overflow: "visible" }}>
          <path
            d={DIGIT_PATHS[x.d]}
            fill="none"
            stroke={TONE[x.tone ?? "a"]}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            style={{ strokeDashoffset: i < drawn ? 0 : 1 }}
          />
        </svg>
      ))}
    </div>
  );
}
