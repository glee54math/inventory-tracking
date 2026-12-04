import { type ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { list, nums, useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { Toned } from "../../../shared/components/colorWords";
import { beat, type PlayProps } from "../../../shared/anim/MeasurePlayers";

/*
 * MG3 Explore moving pictures (2026-12-02, Step 8; built while Mr. Lee was
 * away, from the MG3/MG4 investigation and his saved rules; no mockup yet).
 * Each is one ExploreCarousel example (shared/anim, layout="pair"): it takes
 * playing / keepEnd / onFinished / startAt and moves before → action → after
 * about one item a second. Captions are spoken (StepSay); a count says only
 * the newest number. Length models stay unbroken (no gap after 5).
 *
 *   Unit 1: LineUpPlayer (the "looks longest" trap: line up the starts, then
 *           order shortest → longest), StringPlayer (compare two things with a
 *           string: A > string, string > B, so A > B).
 *   Unit 2: TilesPlayer (tiles laid end to end and counted; gaps close, or
 *           overlaps pull apart, and the count changes).
 *   Unit 4: GraphSortPlayer (watch me sort into a picture graph, count each
 *           row), MorePlayer (rows line up, the extras are counted: "how many
 *           more"; then "in all").
 */

const MOTION_CSS = `.mg3-mv{transition:transform .9s ease, opacity .5s ease}
.mg3-drop{animation:mg3drop .8s ease both}
@keyframes mg3drop{from{transform:translateY(-34px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion: reduce){.mg3-mv{transition:none!important}.mg3-drop{animation:none!important}}`;

const toneFill = (t: "a" | "b" | "c") => (t === "b" ? palette.b : t === "c" ? palette.c : palette.a);

// ---------------------------------------------------------------------------
// Bars (Unit 1)
// ---------------------------------------------------------------------------

export interface BarSpec {
  id: string;
  /** The name beside the bar, e.g. "Crayon" (or "1" in a numbered Check). */
  name: string;
  glyph?: string;
  /** Length in whole units. */
  len: number;
  /** Where it starts (units from the left line). */
  start: number;
  tone: "a" | "b" | "c";
  ring?: boolean;
}

const U = 22;
const ROW = 40;
const NAME_W = 112;

/** Bars on rows; a bar slides to a new start or row smoothly (CSS transform). `rows` = each bar's row. */
export function BarsStage({ bars, rows, maxUnits = 12, startLine = true }: { bars: BarSpec[]; rows?: Record<string, number>; maxUnits?: number; startLine?: boolean }) {
  const nRows = Math.max(bars.length, ...Object.values(rows ?? {}).map((r) => r + 1));
  const width = NAME_W + maxUnits * U + 16;
  const height = nRows * ROW + 8;
  return (
    <div>
      <style>{MOTION_CSS}</style>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={bars.map((b) => `${b.name}: ${b.len} long`).join(", ")} style={{ display: "block", width: "100%", maxWidth: width, height: "auto", fontFamily: diagramFont }}>
        {startLine && <line x1={NAME_W} y1={2} x2={NAME_W} y2={height - 2} stroke={palette.line} strokeWidth={2} strokeDasharray="4 4" />}
        {bars.map((b, k) => {
          const row = rows?.[b.id] ?? k;
          return (
            <g key={b.id} className="mg3-mv" style={{ transform: `translate(0px, ${row * ROW + 6}px)` }}>
              <text x={NAME_W - 8} y={ROW / 2 + 1} textAnchor="end" fontSize={15} fontWeight={700} fill={toneFill(b.tone)}>
                {b.glyph ? `${b.glyph} ${b.name}` : b.name}
              </text>
              <g className="mg3-mv" style={{ transform: `translate(${NAME_W + b.start * U}px, 0px)` }}>
                <rect x={0} y={6} width={b.len * U} height={ROW - 16} rx={6} fill={toneFill(b.tone)} opacity={0.9} />
                {b.ring && <rect x={-4} y={2} width={b.len * U + 8} height={ROW - 8} rx={9} fill="none" stroke={palette.ink} strokeWidth={3} />}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** "It looks longest, but it starts late": line up the starts, then put them in order. */
export function LineUpPlayer({ bars, playing, keepEnd, onFinished, startAt }: PlayProps & { bars: BarSpec[] }) {
  // bars[0] is the trap (shortest, starts late, sticks out furthest).
  // 0 names  1 "looks longest"  2 line up  3 shortest  4 longest  5 order  6 shortest → longest
  const i = useSteps({ count: 7, waitOf: (k) => (k === 2 || k === 5 ? beat(2.6) : beat(2.4)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const sorted = [...bars].sort((a, b) => a.len - b.len);
  const shortest = sorted[0];
  const longest = sorted[sorted.length - 1];
  const trap = bars[0];
  const rows: Record<string, number> = {};
  (s >= 5 ? sorted : bars).forEach((b, k) => (rows[b.id] = k));
  const shown = bars.map((b) => ({
    ...b,
    start: s >= 2 ? 0 : b.start,
    ring: (s === 1 && b.id === trap.id) || (s === 3 && b.id === shortest.id) || (s === 4 && b.id === longest.id),
  }));
  const T = (b: BarSpec) => <Toned tone={b.tone}>{b.name.toLowerCase()}</Toned>;
  const say: ReactNode =
    s === 0 ? (
      <>
        A {T(bars[0])}, a {T(bars[1])} and a {T(bars[2])}.
      </>
    ) : s === 1 ? (
      <>The {T(trap)} sticks out. Is it longest?</>
    ) : s === 2 ? (
      "Line up the starts."
    ) : s === 3 ? (
      <>The {T(shortest)} is shortest.</>
    ) : s === 4 ? (
      <>The {T(longest)} is longest.</>
    ) : s === 5 ? (
      "Put them in order."
    ) : (
      "Shortest. Middle. Longest."
    );
  return (
    <div data-tts-skip>
      <BarsStage bars={shown} rows={rows} />
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

/**
 * Compare two things that can't sit side by side, with a string:
 * "The carrot is longer than the string. The string is longer than the
 * marker. So the carrot is longer than the marker."
 */
export function StringPlayer({ a, b, string, playing, keepEnd, onFinished, startAt, stringWord = "string", ending }: PlayProps & { a: BarSpec; b: BarSpec; string: BarSpec; stringWord?: string; ending?: ReactNode }) {
  // 0 two things, ends line up  1 we can't move them: use a string  2 string under A  3 string to B  4 so A > B
  // (round 1 C1-04 / E1-15: their ends line up, so you can't tell by looking)
  const i = useSteps({ count: 5, waitOf: (k) => (k === 4 ? beat(3) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const atB = s >= 3;
  const bars: BarSpec[] = [
    { ...a, start: 0, ring: s === 2 || s === 4 },
    { ...string, start: atB ? b.start : 0, ring: s === 3 },
    { ...b, ring: s === 3 },
  ];
  const rows: Record<string, number> = { [a.id]: 0, [string.id]: atB ? 2 : 1, [b.id]: 3 };
  const shownBars = s >= 1 ? bars : bars.filter((x) => x.id !== string.id);
  const A = <Toned tone={a.tone}>{a.name.toLowerCase()}</Toned>;
  const B = <Toned tone={b.tone}>{b.name.toLowerCase()}</Toned>;
  // `stringWord`: Practice's Show me uses a thing (a carrot) as the third thing (round 1 C1-09).
  const S = <Toned tone={string.tone}>{stringWord}</Toned>;
  const say: ReactNode =
    s === 0 ? (
      <>
        Is the {A} longer than the {B}? Their ends line up.
      </>
    ) : s === 1 ? (
      <>We can't move them. Use a {S}.</>
    ) : s === 2 ? (
      <>
        The {A} is longer than the {S}.
      </>
    ) : s === 3 ? (
      <>
        The {S} is longer than the {B}.
      </>
    ) : ending !== undefined ? (
      // Practice's Show me ends on the asked word ("So the key is shorter.", round 2 E2-24).
      ending
    ) : (
      <>
        So the {A} is longer than the {B}.
      </>
    );
  return (
    <div data-tts-skip>
      <BarsStage bars={shownBars} rows={rows} startLine={false} />
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tiles (Unit 2)
// ---------------------------------------------------------------------------

const TU = 32;
const T_PAD = 12;

/**
 * A ribbon `len` tiles long with tiles laid under it. `mode` "clean": end to
 * end. "gaps": `count` tiles spread with spaces. "overlap": `count` tiles
 * squeezed on top of each other. Tiles are numbered up to `numbered`.
 * `ticks`: faint marks every tile-length on the ribbon (no longer used by the
 * Check: "count the marks" gives one less than the length, round 1 C1-07).
 * `dropFrom`: tiles from this index drop in from above (new tiles that fit once
 * the gaps close; an inner group runs the drop so it never fights the moving
 * outer transform). `hiddenStep`: hidden tiles (`hideFrom`) keep this spacing,
 * so the extras lift from where they sat in the pile (round 1 C1-09).
 * Round 3 C3-03 (2026-12-02): in "overlap" mode every other tile sits raised
 * and is drawn on top, so "on top" shows at every length (not a 3 px sliver);
 * `ringGaps` rings the gaps (gaps mode) or each place where a tile sits on top
 * (overlap mode).
 */
export function TileRow({ len, mode, count, numbered = 0, ringGaps, ticks, tone = "a", hideFrom, dropFrom, hiddenStep }: { len: number; mode: "clean" | "gaps" | "overlap"; count: number; numbered?: number; ringGaps?: boolean; ticks?: boolean; tone?: "a" | "b" | "c"; hideFrom?: number; dropFrom?: number; hiddenStep?: number }) {
  const span = len * TU;
  const width = span + T_PAD * 2;
  const height = 104;
  const step = mode === "clean" || count <= 1 ? TU : (span - TU) / (count - 1);
  const fill = toneFill(tone);
  return (
    <div>
      <style>{MOTION_CSS}</style>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`A ribbon ${len} tiles long with ${count} tiles ${mode === "clean" ? "end to end" : mode === "gaps" ? "with gaps" : "on top of each other"}`} style={{ display: "block", width: "100%", maxWidth: width, height: "auto", fontFamily: diagramFont }}>
        <rect x={T_PAD} y={8} width={span} height={26} rx={6} fill={fill} opacity={0.25} stroke={fill} strokeWidth={2} />
        {ticks && Array.from({ length: len - 1 }, (_, k) => <line key={k} x1={T_PAD + (k + 1) * TU} y1={10} x2={T_PAD + (k + 1) * TU} y2={32} stroke={fill} strokeWidth={1.5} opacity={0.6} />)}
        <line x1={T_PAD} y1={4} x2={T_PAD} y2={height - 4} stroke={palette.line} strokeDasharray="3 3" />
        <line x1={T_PAD + span} y1={4} x2={T_PAD + span} y2={height - 4} stroke={palette.line} strokeDasharray="3 3" />
        {/* Overlap: the even tiles first, then the raised odd tiles on top of them. */}
        {(mode === "overlap" ? [...Array.from({ length: count }, (_, k) => k).filter((k) => k % 2 === 0), ...Array.from({ length: count }, (_, k) => k).filter((k) => k % 2 === 1)] : Array.from({ length: count }, (_, k) => k)).map((k) => {
          const hidden = hideFrom !== undefined && k >= hideFrom;
          const x = T_PAD + k * (hidden && hiddenStep !== undefined ? hiddenStep : step);
          const drop = dropFrom !== undefined && k >= dropFrom;
          const raise = mode === "overlap" && k % 2 === 1 ? -9 : 0;
          return (
            <g key={k} className="mg3-mv" style={{ transform: `translate(${x}px, ${hidden ? -30 : 46 + raise}px)`, opacity: hidden ? 0 : 1 }}>
              <g className={drop ? "mg3-drop" : undefined}>
                <rect x={1} y={0} width={TU - 3} height={40} rx={4} fill={palette.paper} stroke={palette.b} strokeWidth={2.5} opacity={mode === "overlap" ? 0.92 : 1} />
                {k < numbered && (
                  <text x={TU / 2} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill={palette.ink}>
                    {k + 1}
                  </text>
                )}
              </g>
            </g>
          );
        })}
        {ringGaps && mode === "gaps" && Array.from({ length: count - 1 }, (_, k) => <circle key={k} cx={T_PAD + k * step + TU - 1 + (step - TU) / 2} cy={66} r={Math.max(8, (step - TU) / 2 + 4)} fill="none" stroke={palette.c} strokeWidth={2.5} />)}
        {ringGaps && mode === "overlap" && Array.from({ length: count - 1 }, (_, k) => <circle key={k} cx={T_PAD + (k + 1) * step + (TU - 2 - step) / 2} cy={62} r={Math.max(9, (TU - 2 - step) / 2 + 5)} fill="none" stroke={palette.c} strokeWidth={2.5} />)}
      </svg>
    </div>
  );
}

/**
 * Sam's tiles (gaps or on top, numbered with Sam's wrong count) and, under
 * them, the SAME ribbon with the tiles laid end to end (MG3 round 2 C2-01,
 * 2026-12-02): a "how many tiles long?" question is only asked once the
 * end-to-end row is on screen, so a student who understands can count it.
 * The fixed row is not numbered (its count is the answer) unless `numberFixed`.
 * `ring` circles the gaps (gaps mode). `sam` = false draws Sam's tiles end to
 * end (Sam is right: no fixed row).
 */
export function FixedTiles({
  len,
  mode,
  count,
  showFixed,
  numberFixed = false,
  fixedNumbered,
  ring = false,
  tone = "a",
}: {
  len: number;
  mode: "clean" | "gaps" | "overlap";
  count: number;
  showFixed: boolean;
  numberFixed?: boolean;
  /** Number only the first k fixed tiles (a Show me count-along, round 1 C1-10); overrides numberFixed. */
  fixedNumbered?: number;
  ring?: boolean;
  tone?: "a" | "b" | "c";
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-start" }}>
      <TileRow len={len} mode={mode} count={count} numbered={count} ringGaps={ring} tone={tone} />
      {showFixed && mode !== "clean" && (
        <>
          <p style={{ margin: "4px 0 0", fontWeight: 700 }}>Now they are end to end.</p>
          <TileRow len={len} mode="clean" count={len} numbered={fixedNumbered ?? (numberFixed ? len : 0)} tone={tone} />
        </>
      )}
    </div>
  );
}

/**
 * Tiles laid under a ribbon and counted. "clean": end to end, counted.
 * "gaps": counted with gaps ("6."), "Look at the gaps.", slide together, more
 * fit, counted again. "overlap": counted on top of each other, pulled apart,
 * the extras lift away, counted again.
 */
export function TilesPlayer({ len, mode, wrong, playing, keepEnd, onFinished, startAt }: PlayProps & { len: number; mode: "clean" | "gaps" | "overlap"; wrong?: number }) {
  const bad = wrong ?? len;
  // clean: 0 lay  1..len count  len+1 "N tiles. The ribbon is N tiles long."
  // gaps/overlap: 0 lay  1..bad count  bad+1 look  bad+2 fix  bad+3..bad+2+len recount  last line
  const fixSteps = mode === "clean" ? 0 : 2 + len;
  const count = mode === "clean" ? len + 2 : bad + 2 + fixSteps;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(2.4) : k === count - 1 ? beat(3) : k === bad + 1 || k === bad + 2 ? beat(2.6) : beat(1)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const R = <Toned tone="a">ribbon</Toned>;
  const tiles = <Toned tone="b">tiles</Toned>;
  if (mode === "clean") {
    const n = Math.max(0, Math.min(len, s));
    const say: ReactNode = s === 0 ? <>Lay the {tiles} end to end.</> : s <= len ? <>Count the {tiles}: {list(nums(0, n))}</> : <>{len} {tiles}. The {R} is {len} {tiles} long.</>;
    return (
      <div data-tts-skip>
        <TileRow len={len} mode="clean" count={len} numbered={n} />
        <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
      </div>
    );
  }
  const counting = s >= 1 && s <= bad;
  const fixed = s >= bad + 2;
  const recount = Math.max(0, Math.min(len, s - (bad + 2)));
  const word = mode === "gaps" ? "gaps" : "tiles on top";
  // The extras lift from where they sat in the pile (round 1 C1-09).
  const overlapStep = bad > 1 ? (len * TU - TU) / (bad - 1) : TU;
  const say: ReactNode =
    s === 0 ? (
      mode === "gaps" ? <>These {tiles} have gaps.</> : <>These {tiles} go on top of each other.</>
    ) : counting ? (
      <>Count the {tiles}: {list(nums(0, s))}</>
    ) : s === bad + 1 ? (
      `Look at the ${word}. ${bad} is not right.`
    ) : s === bad + 2 ? (
      mode === "gaps" ? "Slide them together. More tiles fit." : "Pull them apart. Take the extras away."
    ) : s < count - 1 ? (
      <>Count again: {list(nums(0, recount))}</>
    ) : (
      <>
        {mode === "gaps" ? "No gaps." : "None on top."} The {R} is {len} {tiles} long.
      </>
    );
  return (
    <div data-tts-skip>
      {fixed ? (
        <TileRow
          len={len}
          mode="clean"
          count={mode === "overlap" ? bad : len}
          numbered={recount}
          hideFrom={mode === "overlap" ? len : undefined}
          hiddenStep={mode === "overlap" ? overlapStep : undefined}
          dropFrom={mode === "gaps" ? bad : undefined}
        />
      ) : (
        <TileRow len={len} mode={mode} count={bad} numbered={counting ? s : s > bad ? bad : 0} ringGaps={s === bad + 1} />
      )}
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Picture graph (Unit 4)
// ---------------------------------------------------------------------------

export interface GraphRow {
  label: string;
  glyph: string;
  count: number;
  tone: "a" | "b" | "c";
}

const G_ROW = 44;
const G_ICON = 30;
const G_LABEL = 84;
/** x of the k-th icon in a row: rows of 5 (a small gap after every 5). */
const iconX = (k: number) => G_LABEL + 10 + k * G_ICON + Math.floor(k / 5) * 10;

/** One thing in "Watch me sort": its pile spot until it lands, then its slot in its row. */
export interface SortThing {
  glyph: string;
  row: number;
  /** Its place in its row once it lands (0-based). */
  slot: number;
  /** Its place in the pile (two rows of 7). */
  pileIdx: number;
  landed: boolean;
}

const PILE_PER_ROW = 7;
const PILE_ROW_H = 40;

/**
 * A picture graph: one row per group. `shown[r]` icons are drawn in row r,
 * `numbered[r]` of them numbered (from `numberFrom[r] + 1`, so a count can go on
 * across rows: round 1 C1-14); `ring` rings row icons from..to (the extras), and
 * numbers the first `ring.numbered` of them 1, 2, ... `things`: "Watch me sort":
 * every thing has a pile spot (two rows of 7, all inside the picture) and slides
 * into its row slot when it lands (round 1 C1-15).
 */
export function PictureGraph({
  rows,
  shown,
  numbered,
  numberFrom,
  ring,
  things,
  ghost,
}: {
  rows: GraphRow[];
  shown?: number[];
  numbered?: number[];
  numberFrom?: number[];
  ring?: { row: number; from: number; to: number; numbered?: number };
  things?: SortThing[];
  /** Round 1 C1-14 (2026-12-03): `n` dashed pictures added at the end of `row`
   *  ("Add 2 more"); numbered on from `numberFrom` when it is set. */
  ghost?: { row: number; n: number; numberFrom?: number };
}) {
  const maxCount = Math.max(...rows.map((r, k) => r.count + (ghost?.row === k ? ghost.n : 0)), 1);
  const width = Math.max(iconX(maxCount) + 16, 16 + PILE_PER_ROW * 44);
  const pileRows = things ? Math.ceil(things.length / PILE_PER_ROW) : 0;
  const pileH = pileRows * PILE_ROW_H + (pileRows ? 8 : 0);
  const height = pileH + rows.length * G_ROW + 8;
  const rowY = (row: number) => pileH + row * G_ROW + G_ROW / 2;
  return (
    <div>
      <style>{MOTION_CSS}</style>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={rows.map((r, k) => `${r.label}: ${shown?.[k] ?? r.count}`).join(", ")} style={{ display: "block", width: "100%", maxWidth: width, height: "auto", fontFamily: diagramFont }}>
        {rows.map((r, row) => {
          const y = rowY(row);
          const n = things ? 0 : shown?.[row] ?? r.count;
          const nn = numbered?.[row] ?? 0;
          const from = numberFrom?.[row] ?? 0;
          return (
            <g key={r.label}>
              <text x={G_LABEL - 8} y={y + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={toneFill(r.tone)}>
                {r.label}
              </text>
              <line x1={G_LABEL} y1={y + G_ROW / 2 - 2} x2={width} y2={y + G_ROW / 2 - 2} stroke={palette.line} strokeWidth={1} />
              {Array.from({ length: n }, (_, k) => (
                <text key={k} x={iconX(k) + G_ICON / 2} y={y + 9} textAnchor="middle" fontSize={G_ICON * 0.8}>
                  {r.glyph}
                </text>
              ))}
              {ring && ring.row === row && Array.from({ length: Math.max(0, ring.to - ring.from) }, (_, j) => {
                const k = ring.from + j;
                return (
                  <g key={`r${k}`}>
                    <circle cx={iconX(k) + G_ICON / 2} cy={y} r={G_ICON / 2 + 2} fill="none" stroke={palette.c} strokeWidth={2.5} />
                    {j < (ring.numbered ?? 0) && (
                      <text x={iconX(k) + G_ICON - 2} y={y + 18} textAnchor="end" fontSize={12} fontWeight={800} fill={palette.paper} stroke={palette.c} strokeWidth={3} paintOrder="stroke">
                        {j + 1}
                      </text>
                    )}
                  </g>
                );
              })}
              {ghost && ghost.row === row && Array.from({ length: ghost.n }, (_, j) => {
                const k = n + j;
                return (
                  <g key={`g${k}`}>
                    <circle cx={iconX(k) + G_ICON / 2} cy={y} r={G_ICON / 2 + 1} fill="none" stroke={palette.c} strokeWidth={2.5} strokeDasharray="4 3" />
                    <text x={iconX(k) + G_ICON / 2} y={y + 9} textAnchor="middle" fontSize={G_ICON * 0.8} opacity={0.4}>
                      {r.glyph}
                    </text>
                    {ghost.numberFrom !== undefined && (
                      <text x={iconX(k) + G_ICON - 2} y={y + 18} textAnchor="end" fontSize={12} fontWeight={800} fill={palette.paper} stroke={palette.c} strokeWidth={3} paintOrder="stroke">
                        {ghost.numberFrom + j + 1}
                      </text>
                    )}
                  </g>
                );
              })}
              {Array.from({ length: nn }, (_, k) => (
                <text key={`n${k}`} x={iconX(k) + G_ICON - 2} y={y + 18} textAnchor="end" fontSize={12} fontWeight={800} fill={palette.paper} stroke={palette.ink} strokeWidth={3} paintOrder="stroke">
                  {from + k + 1}
                </text>
              ))}
            </g>
          );
        })}
        {things?.map((t, k) => {
          const x = t.landed ? iconX(t.slot) + G_ICON / 2 : 16 + (t.pileIdx % PILE_PER_ROW) * 44 + 15;
          const y = t.landed ? rowY(t.row) : 22 + Math.floor(t.pileIdx / PILE_PER_ROW) * PILE_ROW_H;
          return (
            <g key={`t${k}`} className="mg3-mv" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <text x={0} y={9} textAnchor="middle" fontSize={G_ICON * 0.8}>
                {t.glyph}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * "Watch me sort": each thing slides from its spot in the pile into its row, one
 * at a time; then each row is counted.
 */
export function GraphSortPlayer({ rows, order, playing, keepEnd, onFinished, startAt }: PlayProps & { rows: GraphRow[]; order: number[] }) {
  // order: the row of each thing, in pile order.
  const n = order.length;
  const counts = rows.map((r) => r.count);
  const countSteps = counts.reduce((a, b) => a + b, 0);
  // 0 "Watch me sort."  1..n one lands  n+1.. count each row  last: the counts
  const total = 1 + n + countSteps + 1;
  const i = useSteps({ count: total, waitOf: (k) => (k === 0 ? beat(2) : k <= n ? beat(0.9) : k === total - 1 ? beat(3) : beat(0.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const landed = Math.min(n, Math.max(0, s));
  const numbered = rows.map(() => 0);
  let cur = -1;
  if (s > n) {
    let idx = s === total - 1 ? countSteps : s - n;
    for (let r = 0; r < rows.length; r++) {
      if (idx <= counts[r]) {
        numbered[r] = idx;
        if (s < total - 1) cur = r;
        for (let h = 0; h < r; h++) numbered[h] = counts[h];
        break;
      }
      idx -= counts[r];
    }
  }
  const seen = rows.map(() => 0);
  const things: SortThing[] = order.map((row, k) => ({ glyph: rows[row].glyph, row, slot: seen[row]++, pileIdx: k, landed: k < landed }));
  const name = (r: number) => <Toned tone={rows[r].tone}>{rows[r].label.toLowerCase()}</Toned>;
  const minCount = Math.min(...counts);
  const fewest = counts.filter((c) => c === minCount).length === 1 ? counts.indexOf(minCount) : -1;
  const say: ReactNode =
    s === 0 ? (
      "Watch me sort."
    ) : s <= n ? (
      <span key={s}>{name(order[s - 1])}.</span>
    ) : cur >= 0 ? (
      <>
        Count the {name(cur)}: {list(nums(0, numbered[cur]))}
      </>
    ) : (
      <>
        {rows.map((r, k) => (
          <span key={r.label}>
            {k > 0 ? " " : ""}
            {name(k)} {r.count}.
          </span>
        ))}
        {/* Round 1 C1-13 (2026-12-03): teach "fewest" by name (Check Q4 asks it). */}
        {fewest >= 0 && (
          <>
            {" "}
            The {name(fewest)} row has the fewest.
          </>
        )}
      </>
    );
  return (
    <div data-tts-skip>
      <PictureGraph rows={rows} numbered={numbered} things={things} />
      <StepSay key={s >= 1 && s <= n ? `land-${s}` : "rest"} style={{ marginTop: 6 }}>
        {say}
      </StepSay>
    </div>
  );
}

/**
 * How many more, then how many fewer (round 1 C1-16), then in all, counted on
 * across the rows with the labels going on too (round 1 C1-14): "7 cats." then
 * the dogs 8, 9 and the birds 10 … 14, one a beat, then "14 pets in all."
 * `allWord`: the thing word for "in all", e.g. "pets".
 */
export function MorePlayer({ rows, more, less, allWord = "", playing, keepEnd, onFinished, startAt }: PlayProps & { rows: GraphRow[]; more: number; less: number; allWord?: string }) {
  const extras = rows[more].count - rows[less].count;
  const all = rows.reduce((a, r) => a + r.count, 0);
  const first = rows[0].count;
  const rest = all - first;
  // 0 question  1 match up, extras ringed  2..1+extras count  +1 "N more"  +2 "N fewer"
  // +3 "7 cats." (first row numbered)  then one step per thing in the other rows  last "14 in all."
  const moreAt = 2 + extras;
  const fewerAt = moreAt + 1;
  const firstAt = fewerAt + 1;
  const count = firstAt + 1 + rest + 1;
  const i = useSteps({
    count,
    waitOf: (k) => (k === moreAt || k === fewerAt || k === count - 1 ? beat(3) : k === 0 || k === 1 || k === firstAt ? beat(2.6) : beat(1)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const s = i < 0 ? 0 : i;
  const counted = Math.max(0, Math.min(extras, s - 1));
  const name = (r: number) => <Toned tone={rows[r].tone}>{rows[r].label.toLowerCase()}</Toned>;
  // In all: how many past the first row are numbered so far.
  const onCount = s > firstAt ? Math.min(rest, s - firstAt) : 0;
  const numbered = s >= firstAt ? rows.map((r, k) => (k === 0 ? r.count : Math.max(0, Math.min(r.count, onCount - rows.slice(1, k).reduce((a, x) => a + x.count, 0))))) : undefined;
  const numberFrom = rows.map((_, k) => rows.slice(0, k).reduce((a, x) => a + x.count, 0));
  const say: ReactNode =
    s === 0 ? (
      <>
        Are there more {name(more)} or {name(less)}?
      </>
    ) : s === 1 ? (
      <>
        Match them up. Look at the extra {name(more)}.
      </>
    ) : s < moreAt ? (
      <>Count the extras: {list(nums(0, counted))}</>
    ) : s === moreAt ? (
      <>
        {extras} more {name(more)} than {name(less)}.
      </>
    ) : s === fewerAt ? (
      <>
        {extras} fewer {name(less)} than {name(more)}.
      </>
    ) : s === firstAt ? (
      <>
        Count them all. {first} {name(0)}.
      </>
    ) : s < count - 1 ? (
      <>Count on: {list(nums(first, onCount))}</>
    ) : (
      <Toned tone="c">
        {all} {allWord ? `${allWord} ` : ""}in all.
      </Toned>
    );
  return (
    <div data-tts-skip>
      <PictureGraph
        rows={rows}
        ring={s >= 1 && s <= fewerAt ? { row: more, from: rows[less].count, to: rows[more].count, numbered: counted } : undefined}
        numbered={numbered}
        numberFrom={numberFrom}
      />
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}
