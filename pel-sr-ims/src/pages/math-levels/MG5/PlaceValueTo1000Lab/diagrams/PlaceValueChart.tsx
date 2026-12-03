import { palette, diagramFont } from "../../../shared/lib/palette";
import { digitsOf, type Place } from "../logic";
import { BLUE, GREEN, ORANGE, VIOLET } from "./pvColors";

const BOX = 64;
const GAP = 8;

export interface PlaceValueChartProps {
  value: number;
  /** Ring one place (help: "look at the tens"). */
  ringPlace?: Place;
  /** Write each digit's worth under it (300, 40, 2). Only the listed places when an array. */
  showValues?: boolean | Place[];
  /** Grey, no colors (Tests). */
  plain?: boolean;
}

/**
 * A Hundreds | Tens | Ones chart: each digit in its own box, the place name
 * above it. Hundreds green, tens blue, ones orange (2026-12-03 rebuild; the
 * old one was one color). `ringPlace` outlines a column in violet as help.
 */
export function PlaceValueChart({ value, ringPlace, showValues = false, plain }: PlaceValueChartProps) {
  const { h, t, o } = digitsOf(value);
  const cols: { label: string; digit: number; worth: number; place: Place; color: string }[] = [
    { label: "Hundreds", digit: h, worth: h * 100, place: "hundreds", color: GREEN },
    { label: "Tens", digit: t, worth: t * 10, place: "tens", color: BLUE },
    { label: "Ones", digit: o, worth: o, place: "ones", color: ORANGE },
  ];
  const anyValues = showValues === true || (Array.isArray(showValues) && showValues.length > 0);
  const width = cols.length * BOX + (cols.length - 1) * GAP + 20;
  const height = anyValues ? 122 : 98;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${value}: ${h} hundreds, ${t} tens, ${o} ones`} style={{ display: "block", width: "100%", maxWidth: width * 1.3, height: "auto", fontFamily: diagramFont }}>
      {cols.map((c, i) => {
        const x = 10 + i * (BOX + GAP);
        const col = plain ? palette.ink : c.color;
        const ringed = ringPlace === c.place;
        const show = showValues === true || (Array.isArray(showValues) && showValues.includes(c.place));
        return (
          <g key={c.place}>
            <text x={x + BOX / 2} y={16} textAnchor="middle" fontSize={12} fontWeight={800} style={{ fill: col }}>
              {c.label}
            </text>
            <rect x={x} y={24} width={BOX} height={BOX} rx={8} style={{ fill: palette.paper, stroke: plain ? palette.line : c.color }} strokeWidth={2.5} />
            <text x={x + BOX / 2} y={24 + BOX / 2 + 11} textAnchor="middle" fontSize={32} fontWeight={900} style={{ fill: col }}>
              {c.digit}
            </text>
            {ringed && <rect x={x - 5} y={19} width={BOX + 10} height={BOX + 10} rx={11} fill="none" style={{ stroke: VIOLET }} strokeWidth={3} strokeDasharray="7 4" />}
            {show && (
              <text x={x + BOX / 2} y={24 + BOX + 24} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: col }}>
                {c.worth}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
