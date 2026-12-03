import { palette, diagramFont } from "../../../shared/lib/palette";

/*
 * A counting number line (Unit 2 still picture: Check, Practice, Tests): a
 * tick for each number in the count, the first `known` written under their
 * ticks, the rest as dashed "?" boxes. Help: `hopTo` draws the hop (+5) to
 * that spot; `reveal` writes a found number. `landmarks` adds grey marks for
 * the "round" numbers (the 5s) when the count starts off them (47, 52, 57).
 * Replaces the old CountingTrack boxes (2026-12-03 rebuild): the Explore
 * pictures hop along a line, so Practice uses the same line.
 */
export function SkipLine({
  seq,
  known,
  step,
  hopTo,
  reveal = [],
  landmarks,
  plain,
}: {
  seq: number[];
  known: number;
  step: number;
  /** Index of the "?" the hop arc points to (help). */
  hopTo?: number;
  /** Indexes whose numbers are written (found). */
  reveal?: number[];
  /** Grey marks at multiples of this number (e.g. 5 for a count by 5s from 47). */
  landmarks?: number;
  plain?: boolean;
}) {
  const W = 420;
  const pad = 34;
  const lo = seq[0];
  const hi = seq[seq.length - 1];
  const X = (v: number) => pad + ((v - lo) / Math.max(1, hi - lo)) * (W - 2 * pad);
  const Y = 64;
  const ink = palette.ink;
  const accent = plain ? ink : palette.c;
  const marks: number[] = [];
  if (landmarks) for (let v = Math.ceil(lo / landmarks) * landmarks; v <= hi; v += landmarks) if (!seq.includes(v)) marks.push(v);
  const arc = (k: number) => {
    const x1 = X(seq[k - 1]);
    const x2 = X(seq[k]);
    const mid = (x1 + x2) / 2;
    return (
      <g>
        <path d={`M ${x1} ${Y - 4} Q ${mid} ${Y - 40} ${x2} ${Y - 4}`} fill="none" style={{ stroke: accent }} strokeWidth={2.5} />
        <text x={mid} y={Y - 28} textAnchor="middle" fontSize={14} fontWeight={800} style={{ fill: accent }}>
          +{step}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 ${W} ${Y + 44}`} role="img" aria-label={`A number line: ${seq.slice(0, known).join(", ")}, then ${seq.length - known} more`} style={{ display: "block", width: "100%", maxWidth: W * 1.2, height: "auto", fontFamily: diagramFont }}>
      <line x1={10} y1={Y} x2={W - 10} y2={Y} style={{ stroke: ink }} strokeWidth={2.5} />
      {marks.map((v) => (
        <g key={`m${v}`}>
          <line x1={X(v)} y1={Y - 5} x2={X(v)} y2={Y + 5} style={{ stroke: palette.muted }} strokeWidth={1.5} />
          <text x={X(v)} y={Y - 10} textAnchor="middle" fontSize={11} style={{ fill: palette.muted }}>
            {v}
          </text>
        </g>
      ))}
      {seq.map((v, i) => {
        const x = X(v);
        const show = i < known || reveal.includes(i);
        return (
          <g key={i}>
            <line x1={x} y1={Y - 8} x2={x} y2={Y + 8} style={{ stroke: ink }} strokeWidth={2.5} />
            {show ? (
              <text x={x} y={Y + 28} textAnchor="middle" fontSize={v >= 1000 ? 16 : 18} fontWeight={800} style={{ fill: i < known ? ink : accent }}>
                {v}
              </text>
            ) : (
              <g>
                <rect x={x - 22} y={Y + 12} width={44} height={24} rx={6} fill="none" style={{ stroke: hopTo === i ? accent : palette.muted }} strokeWidth={2} strokeDasharray="4 3" />
                <text x={x} y={Y + 29} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: palette.muted }}>
                  ?
                </text>
              </g>
            )}
          </g>
        );
      })}
      {hopTo !== undefined && hopTo > 0 && arc(hopTo)}
    </svg>
  );
}
