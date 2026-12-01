import { palette, diagramFont } from "../../../shared/lib/palette";
import { QD, type Tone } from "./TenFrame";
import { ensureStyle } from "./AnimKit";

const toneColor = (tone?: Tone) => (tone === "b" ? palette.b : tone === "c" ? palette.c : tone === "d" ? QD : palette.a);

const R = 10;
const GAP = 6;
const LABEL_W = 64;
const ROW_H = 2 * R + 14;
const PAD = 8;
/** Extra space after every 5th counter, so a row reads in fives (5, 10, 15, 20). */
const FIVE_GAP = 10;
const UNKNOWN = "#8a7a5a";

export interface CompareRowsProps {
  rows: [{ label: string; count: number; tone?: Tone }, { label: string; count: number; tone?: Tone }];
  /**
   * Ring the counters in the longer row that have no partner in the other
   * row — the gap a compare story asks about. The help ladder turns this on
   * when a student is stuck.
   */
  showGap?: boolean;
  /**
   * Explore animation (MG2 u456): draw a line joining each matched pair
   * (they draw in one after another, quickly).
   */
  match?: boolean;
  /** How many pairs get a joining line (default: the shorter row). */
  matchN?: number;
  /**
   * Explore animation: ring counters `from`, `from + 1`, … of `row` and
   * write `labels` on them (the extras 1, 2, 3 …, or the count-on 4, 5, 6 …).
   * The last one pops.
   */
  ringed?: { row: 0 | 1; from: number; labels: number[] };
  /** Explore animation: how many counters of each row are drawn so far (default: all). */
  shown?: [number, number];
  /** Explore animation: this row is the unknown — a dashed "?" box sits after its last drawn counter. */
  unknownRow?: 0 | 1;
  /** Explore animation: this row's counters pop in as they appear. */
  popRow?: 0 | 1;
  /** Draw it this many times bigger (still fits its box). Explore uses it so the rows read from across the table. */
  scale?: number;
  /**
   * CFU (Mr. Lee 2026-12-01, MG2 Unit 4): the shorter row starts spread out,
   * as long as one more than its count in the other row (5 dots look as long
   * as 6), so "which looks longer" can't answer it. When `spread` turns off
   * (the first wrong try), the dots slide into one-to-one lines (~0.8 s); any
   * gap rings come in after the slide.
   */
  spread?: boolean;
}

/**
 * Two rows of counters lined up one-to-one (a small gap after every 5th, so
 * they can be counted by fives), so "how many more?" is something
 * a student can see: match them up, then count the extras. (Two separate
 * ten-frames side by side don't line up, so the gap is hard to see.)
 */
export function CompareRows({ rows, showGap, match, matchN, ringed, shown, unknownRow, popRow, scale = 1, spread }: CompareRowsProps) {
  if (match || ringed || unknownRow !== undefined || popRow !== undefined) ensureStyle();
  const longest = Math.max(rows[0].count, rows[1].count, 1);
  const shorter = Math.min(rows[0].count, rows[1].count);
  // Room for the "?" box after the longest row.
  const slots = longest + (unknownRow !== undefined ? 1 : 0);
  const width = PAD * 2 + LABEL_W + slots * (2 * R + GAP) + Math.floor((slots - 1) / 5) * FIVE_GAP;
  const height = PAD * 2 + ROW_H * 2 + (showGap ? 18 : 0);
  const cx = (i: number) => PAD + LABEL_W + R + i * (2 * R + GAP) + Math.floor(i / 5) * FIVE_GAP;
  const lines = matchN ?? shorter;
  // The spread-out row (the shorter one): its dots reach as far as dot number `shorter + 1` of the other row.
  const shortRow = rows[0].count <= rows[1].count ? 0 : 1;
  const reach = Math.min(shorter, longest - 1);
  const spreadDx = (r: number, i: number) => (spread && r === shortRow && shorter > 1 ? cx(0) + (i * (cx(reach) - cx(0))) / (shorter - 1) - cx(i) : 0);
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${rows[0].label} has ${unknownRow === 0 ? "some" : rows[0].count}, ${rows[1].label} has ${unknownRow === 1 ? "some" : rows[1].count}`}
      style={{ display: "block", width: "100%", maxWidth: width * scale, height: "auto", fontFamily: diagramFont }}
    >
      <style>{`@keyframes cmpRingIn { from { opacity: 0 } to { opacity: 1 } } @media (prefers-reduced-motion: reduce) { .cmp-slide { transition: none !important } .cmp-ring { animation: none !important } }`}</style>
      {rows.map((row, r) => {
        const cy = PAD + r * ROW_H + R + 4;
        const drawn = shown ? Math.min(shown[r], row.count) : row.count;
        return (
          <g key={r}>
            <text x={PAD} y={cy + 5} fontSize={14} fontWeight={700} style={{ fill: toneColor(row.tone) }}>
              {row.label}
            </text>
            {Array.from({ length: drawn }, (_, i) => {
              const extra = showGap && i >= shorter;
              // Explore: this counter is ringed and labeled (1, 2, 3 … or 4, 5, 6 …).
              const k = ringed && ringed.row === r ? i - ringed.from : -1;
              const label = ringed && k >= 0 && k < ringed.labels.length ? ringed.labels[k] : undefined;
              const isLast = label !== undefined && k === ringed!.labels.length - 1;
              const pop = isLast || popRow === r;
              return (
                <g key={i} className="cmp-slide" style={{ transform: `translateX(${spreadDx(r, i)}px)`, transition: "transform 800ms ease-in-out" }}>
                <g className={pop ? "atf-pop" : undefined} style={pop ? { transformOrigin: `${cx(i)}px ${cy}px`, transformBox: "view-box" } : undefined}>
                  <circle cx={cx(i)} cy={cy} r={R} style={{ fill: toneColor(row.tone) }} />
                  {(extra || label !== undefined) && (
                    <circle
                      className={extra ? "cmp-ring" : undefined}
                      cx={cx(i)}
                      cy={cy}
                      r={R + 3}
                      style={{ fill: "none", stroke: palette.ink, strokeWidth: 2, strokeDasharray: "4 3", animation: extra ? "cmpRingIn 300ms 850ms both" : undefined }}
                    />
                  )}
                  {label !== undefined && (
                    <text x={cx(i)} y={cy + 5} textAnchor="middle" fontSize={label > 9 ? 11 : 14} fontWeight={900} style={{ fill: "#fff" }}>
                      {label}
                    </text>
                  )}
                </g>
                </g>
              );
            })}
            {unknownRow === r && (
              <g aria-hidden="true">
                <rect x={cx(drawn) - R - 1} y={cy - R - 1} width={2 * R + 2} height={2 * R + 2} rx={5} style={{ fill: "#fffdf7", stroke: UNKNOWN, strokeWidth: 2, strokeDasharray: "4 3" }} />
                <text x={cx(drawn)} y={cy + 5} textAnchor="middle" fontSize={15} fontWeight={900} style={{ fill: UNKNOWN }}>
                  ?
                </text>
              </g>
            )}
          </g>
        );
      })}
      {match &&
        Array.from({ length: lines }, (_, i) => (
          <line
            key={`m${i}`}
            className="atf-draw"
            x1={cx(i)}
            x2={cx(i)}
            y1={PAD + R + 4 + R + 1}
            y2={PAD + ROW_H + 4 - 1}
            style={{ stroke: palette.ink, strokeWidth: 3, strokeLinecap: "round", animationDelay: `${i * 60}ms` }}
          />
        ))}
      {showGap && rows[0].count !== rows[1].count && (
        <text className="cmp-ring" x={(cx(shorter) + cx(longest - 1)) / 2} y={height - PAD} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: palette.ink, animation: "cmpRingIn 300ms 850ms both" }}>
          extra
        </text>
      )}
    </svg>
  );
}
