import type { CSSProperties, ReactNode } from "react";
import { countStepMs } from "../../../shared/anim/countPace";
import { Equation, TONE, ensureStyle, type AnimTone } from "../../../shared/anim/Equation";
import { NumeralTrace } from "../../../shared/anim/NumeralTrace";
import { list, nums, useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { palette } from "../../../shared/lib/palette";
import { Toned } from "../../../shared/components/colorWords";
import { TenGroups } from "./TenGroups";

/*
 * MK1 Explore moving pictures (Mr. Lee 2026-12-02: the approved mockup,
 * _planning/reviews/AllLabs_ExploreAnimations/mockups/mk1/, built into the
 * lab). Each is one example of an ExploreCarousel (shared/anim): it takes
 * `playing` / `keepEnd` / `onFinished` (and `startAt`) and moves before →
 * action → after about one item a second (the read-aloud pace). Captions are
 * spoken (StepSay); a count says only the newest number.
 *
 *   - CountOnFramePlayer (Unit 1): a ten-frame with the start in blue. "Start
 *     at 6. Count on." Orange dots fill the empty boxes, each numbered (7, 8,
 *     9, 10), then "10! Every box is full." A number trail grows underneath.
 *   - NumeralPlayer (Unit 2): counters in rows of 5 are counted, then the
 *     numeral writes itself (NumeralTrace); a teen number writes "1" in the
 *     ten's color, then the ones digit. "7. Seven."
 *   - CountMovePlayer (Unit 3): count in a line, the last number rings ("9 in
 *     all."), then the counters slide into a circle ("Still 9.") and scatter
 *     ("Still 9.").
 *   - CrossTenPlayer / TensPlayer (Unit 1, review C1-02): 57 → 61 across a ten;
 *     count by tens 60 → 100.
 *   - CompareGroupsPlayer (Unit 4): two scattered groups slide into two rows,
 *     pair off one by one, the extras are ringed and counted, "Group A has
 *     more." "7 is more than 5." then "7 > 5".
 * Colors: blue (a) the start / the one group / Group A, orange (b) what comes
 * next / Group B / the ones, violet (c) how many in all.
 */

export interface MovePlayProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
  startAt?: number;
}

const beat = (k = 1) => Math.round(countStepMs() * k);
const DOT = 36;
const CHUNK = 12;
/** Chunk by 5: the extra space after every 5th dot in a row. */
const chunk = (j: number) => Math.floor(j / 5) * CHUNK;
const A = (n: ReactNode) => <Toned tone="a">{n}</Toned>;
const B = (n: ReactNode) => <Toned tone="b">{n}</Toned>;
const C = (n: ReactNode) => <Toned tone="c">{n}</Toned>;

const MOTION_CSS = `.mk1-mv{transition:left .8s ease,top .8s ease,background-color .5s ease,opacity .5s ease,box-shadow .4s ease}
.mk1-sh{transition:opacity .4s ease}
@media (prefers-reduced-motion: reduce){.mk1-mv,.mk1-sh{transition:none!important}}`;

function Motion() {
  return <style>{MOTION_CSS}</style>;
}

function Dot({ x, y, tone, label, style }: { x: number; y: number; tone: AnimTone; label?: ReactNode; style?: CSSProperties }) {
  return (
    <div
      className="mk1-mv"
      aria-hidden="true"
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: DOT,
        height: DOT,
        borderRadius: "50%",
        background: TONE[tone],
        border: `2px solid ${palette.paper}`,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 800,
        fontSize: 16,
        ...style,
      }}
    >
      {label}
    </div>
  );
}

const ringStyle = (tone: AnimTone): CSSProperties => ({ boxShadow: `0 0 0 5px ${TONE[tone]}` });

// ---------------------------------------------------------------------------
// Unit 1: CountOnFramePlayer
// ---------------------------------------------------------------------------

/** Count on to 10 in a ten-frame: start in blue, the next numbers fill in orange. */
export function CountOnFramePlayer({ start, playing, keepEnd, onFinished, startAt }: MovePlayProps & { start: number }) {
  ensureStyle();
  const adds = 10 - start;
  // 0: "Start at 6. Count on."  1..adds: one new dot each.  last: "10! Every box is full."
  const count = adds + 2;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : k <= adds ? beat() : beat(2.4)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const added = before ? 0 : Math.min(adds, Math.max(0, i));
  const full = i === count - 1;
  const cell = 46;
  const cellAt = (c: number) => ({ x: 8 + (c % 5) * cell, y: 8 + Math.floor(c / 5) * cell });
  const say: ReactNode = before || i === 0 ? (
    <>Start at {A(start)}. Count on.</>
  ) : full ? (
    <>{C(10)}! Every box is full.</>
  ) : (
    <>
      Start at {A(start)}. Count on: {list(nums(start, added))}
    </>
  );
  const trail = [start, ...nums(start, added)];
  return (
    <div data-tts-skip>
      <Motion />
      <div style={{ overflowX: "auto" }}>
        <div role="img" aria-label={`A ten-frame. ${start} blue dots. Count on to 10.`} style={{ position: "relative", width: 5 * cell + 18, height: 2 * cell + 18 }}>
          {/* Full: the whole frame rings violet, like the violet 10 in the caption (MK1 anim review C1-04). */}
          <div className="mk1-sh" style={{ position: "absolute", left: 2, top: 2, width: 5 * cell + 6, height: 2 * cell + 6, border: `4px solid ${TONE.c}`, borderRadius: 10, boxSizing: "border-box", opacity: full ? 1 : 0 }} />
          {Array.from({ length: 10 }, (_, c) => {
            const p = cellAt(c);
            return <div key={`c${c}`} style={{ position: "absolute", left: p.x, top: p.y, width: cell - 2, height: cell - 2, border: "2px solid #cbbfae", borderRadius: 6, boxSizing: "border-box" }} />;
          })}
          {Array.from({ length: 10 }, (_, c) => {
            const p = cellAt(c);
            if (c < start) return <Dot key={`d${c}`} x={p.x + 3} y={p.y + 3} tone="a" label={c === start - 1 ? start : undefined} />;
            const k = c - start + 1;
            const on = k <= added;
            // Not yet counted: waits just off the frame's right edge, hidden.
            return <Dot key={`d${c}`} x={on ? p.x + 3 : 5 * cell + 30} y={on ? p.y + 3 : cell} tone="b" label={on ? start + k : undefined} style={{ opacity: on ? 1 : 0 }} />;
          })}
        </div>
      </div>
      {/* Voice only: "10." was just said, so the last step says only what is new (MK1 anim review E1-03). */}
      <StepSay style={{ marginTop: 8 }} speak={!before && i >= 1 && !full ? `${start + added}.` : full ? "Every box is full!" : undefined}>
        {say}
      </StepSay>
      <p style={{ margin: 0, minHeight: 26, fontSize: 22, fontWeight: 800 }} aria-hidden="true">
        {trail.map((n, k) => (
          <span key={k}>
            {k > 0 && ", "}
            {k === 0 ? A(n) : B(n)}
          </span>
        ))}
      </p>
    </div>
  );
}

/**
 * Count on across a ten on the unit's own ten-frames (MK1 anim review C1-02,
 * Mr. Lee 2026-12-02): "Start at 57. Count on." Each new number pops in as a
 * big orange dot with its number; at 60 the frame is full and blinks ("60! A
 * new ten."), then 61 starts a new frame.
 */
export function CrossTenPlayer({ start, adds = 4, playing, keepEnd, onFinished, startAt }: MovePlayProps & { start: number; adds?: number }) {
  ensureStyle();
  // 0: "Start at 57. Count on."  1..adds: one number each.
  const count = adds + 1;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : beat(k === adds ? 2.4 : 1.2)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const added = before ? 0 : Math.min(adds, Math.max(0, i));
  const value = start + added;
  const newTen = added > 0 && value % 10 === 0;
  const say: ReactNode = before || i === 0 ? (
    <>Start at {A(start)}. Count on.</>
  ) : newTen ? (
    <>{B(value)}! A new ten.</>
  ) : (
    <>
      Start at {A(start)}. Count on: {list(nums(start, added))}
    </>
  );
  const trail = [start, ...nums(start, added)];
  return (
    <div data-tts-skip>
      <TenGroups
        value={value}
        tone="a"
        labels
        target={before || i === 0 ? start + 1 : undefined}
        targetTone="b"
        callout={added > 0 ? value : undefined}
        calloutKey={String(value)}
        blinkFrame={newTen ? value / 10 - 1 : undefined}
        blinkTone="c"
      />
      <StepSay style={{ marginTop: 8 }} speak={!before && i >= 1 && !newTen ? `${value}.` : undefined}>
        {say}
      </StepSay>
      <p style={{ margin: 0, minHeight: 26, fontSize: 22, fontWeight: 800 }} aria-hidden="true">
        {trail.map((n, k) => (
          <span key={k}>
            {k > 0 && ", "}
            {k === 0 ? A(n) : B(n)}
          </span>
        ))}
      </p>
    </div>
  );
}

/**
 * Count by tens on the unit's ten-frames (MK1 anim review C1-02, Mr. Lee
 * 2026-12-02): "Start at 60. Count by tens." One whole frame fills and blinks
 * per step: "70." "80." … "100."
 */
export function TensPlayer({ start, end, playing, keepEnd, onFinished, startAt }: MovePlayProps & { start: number; end: number }) {
  ensureStyle();
  const jumps = (end - start) / 10;
  const count = jumps + 1;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : beat(k === jumps ? 2.4 : 1.4)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const done = before ? 0 : Math.min(jumps, Math.max(0, i));
  const value = start + 10 * done;
  const tensSaid = Array.from({ length: done }, (_, k) => start + 10 * (k + 1));
  const say: ReactNode = before || i === 0 ? <>Start at {A(start)}. Count by tens.</> : <>Count by tens: {list(tensSaid)}</>;
  return (
    <div data-tts-skip>
      <TenGroups value={value} tone="a" labels targetTone="b" blinkFrame={done > 0 ? value / 10 - 1 : undefined} />
      <StepSay style={{ marginTop: 8 }} speak={!before && i >= 1 ? `${value}.` : undefined}>
        {say}
      </StepSay>
      <p style={{ margin: 0, minHeight: 26, fontSize: 22, fontWeight: 800 }} aria-hidden="true">
        {[start, ...tensSaid].map((n, k) => (
          <span key={k}>
            {k > 0 && ", "}
            {k === 0 ? A(n) : B(n)}
          </span>
        ))}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: NumeralPlayer
// ---------------------------------------------------------------------------

/** Count the counters, then the numeral writes itself, then its word. */
export function NumeralPlayer({ n, word, playing, keepEnd, onFinished, startAt }: MovePlayProps & { n: number; word: string }) {
  ensureStyle();
  const teen = n >= 10;
  const digits = teen ? [{ d: 1, tone: "a" as const }, { d: n - 10, tone: "b" as const }] : [{ d: n, tone: "a" as const }];
  // 0: "Count them."  1..n: one counted each.  then one step per digit written.  last: "7. Seven."
  const writeAt = n + 1;
  const count = writeAt + digits.length + 1;
  const i = useSteps({
    count,
    waitOf: (k) => (k === 0 ? beat(1.4) : k <= n ? beat() : k < writeAt + digits.length ? beat(2) : beat(2.6)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const counted = before ? 0 : Math.min(n, Math.max(0, i));
  const drawn = before ? 0 : Math.max(0, Math.min(digits.length, i - writeAt + 1));
  const last = i === count - 1;
  // Rows of 5 (chunk by 5); the ten in blue, the extra ones in orange (like the numeral).
  const at = (j: number) => ({ x: 4 + (j % 5) * 40, y: 4 + Math.floor(j / 5) * 42 + (j >= 10 ? CHUNK : 0) });
  const rows = Math.ceil(n / 5);
  const h = 4 + (rows - 1) * 42 + (n > 10 ? CHUNK : 0) + DOT + 6;
  const tens = Math.floor(n / 10);
  const say: ReactNode = before || i === 0 ? (
    "Count them."
  ) : i <= n ? (
    <>Count them: {list(nums(0, counted))}</>
  ) : last ? (
    <>
      {C(n)}. {word}.
    </>
  ) : teen ? (
    i === writeAt ? (
      <>Write {A(1)} for the ten.</>
    ) : (
      <>Then {B(n - 10)}. {C(n)}.</>
    )
  ) : (
    <>
      {C(n)}. Write {C(n)}.
    </>
  );
  // Voice only: the count just said the number, so the write step says "Write 7." (MK1 anim review E1-03).
  const speak = !before && i >= 1 && i <= n ? (i === 1 ? "1." : `${counted}.`) : !teen && i === writeAt ? `Write ${n}.` : undefined;
  return (
    <div data-tts-skip>
      <Motion />
      <div style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
        <div role="img" aria-label={`${n} counters`} style={{ position: "relative", width: 4 * 40 + DOT + 8, height: h }}>
          {Array.from({ length: n }, (_, j) => {
            const p = at(j);
            const tone: AnimTone = teen && j >= 10 * tens ? "b" : "a";
            // The one being counted gets a soft ring in its own color (MK1 anim review C1-06).
            return <Dot key={j} x={p.x} y={p.y} tone={tone} label={j < counted && !last ? j + 1 : undefined} style={j === counted - 1 && i <= n ? { boxShadow: `0 0 0 5px ${tone === "a" ? "#bfdbfe" : "#fed7aa"}` } : undefined} />;
          })}
          {/* "Write 1 for the ten.": the first 10 counters are outlined as one ten. */}
          {teen && <div className="mk1-sh" style={{ position: "absolute", left: -2, top: -2, width: 4 * 40 + DOT + 8, height: 4 + 42 + DOT + 4, border: `3px solid ${TONE.a}`, borderRadius: 14, boxSizing: "border-box", opacity: i === writeAt ? 1 : 0 }} />}
        </div>
        <div style={{ border: "2px dashed #cbbfae", borderRadius: 14, padding: "10px 14px" }}>
          <NumeralTrace digits={digits} drawn={drawn} height={110} />
        </div>
      </div>
      <StepSay style={{ marginTop: 8 }} speak={speak}>
        {say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 3: CountMovePlayer
// ---------------------------------------------------------------------------

/**
 * The last number tells how many; moving the counters keeps the same number.
 * Count in a line, "9 in all.", then "Move them." (they slide into a circle
 * on that step), count once around the circle from a ringed start ("Stop where
 * you started. Still 9."), then "Move them." (scatter) and "Still 9." (MK1
 * anim review E1-01, C1-07, C1-08: the move goes with "Move them.", and the
 * circle is counted around like the Check's show-it).
 */
export function CountMovePlayer({ n, scatter, playing, keepEnd, onFinished, startAt }: MovePlayProps & { n: number; scatter: [number, number][] }) {
  ensureStyle();
  const allAt = n + 1;
  const circleAt = allAt + 1;
  const roundStart = circleAt + 1;
  const roundEnd = roundStart + n - 1;
  const stillC = roundEnd + 1;
  const moveS = stillC + 1;
  const stillS = moveS + 1;
  const count = stillS + 1;
  const i = useSteps({
    count,
    waitOf: (k) =>
      k === 0 ? beat(1.4) : k <= n ? beat() : k === allAt ? beat(2.2) : k >= roundStart && k <= roundEnd ? beat(0.6) : k === stillC ? beat(2.4) : beat(1.8),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const counted = before ? 0 : Math.min(n, Math.max(0, i));
  const round = !before && i >= roundStart && i <= stillC ? Math.min(n, i - roundStart + 1) : 0;
  const layout = before || i <= allAt ? "line" : i < moveS ? "circle" : "scatter";
  const lineX = (j: number) => 6 + j * 38 + chunk(j);
  const stageW = lineX(n - 1) + DOT + 10;
  const cx = stageW / 2 - DOT / 2;
  const pos = (j: number) => {
    if (layout === "line") return { x: lineX(j), y: 62 };
    if (layout === "circle") {
      const a = -Math.PI / 2 + (j * 2 * Math.PI) / n;
      return { x: Math.round(cx + 64 * Math.cos(a)), y: Math.round(62 + 60 * Math.sin(a)) };
    }
    return { x: scatter[j % scatter.length][0], y: scatter[j % scatter.length][1] };
  };
  const inAll = !before && i >= allAt;
  const say: ReactNode = before || i === 0 ? (
    "Count them."
  ) : i <= n ? (
    <>Count them: {list(nums(0, counted))}</>
  ) : i === allAt ? (
    <>{C(n)} in all.</>
  ) : i === circleAt || i === moveS ? (
    "Move them."
  ) : i >= roundStart && i <= roundEnd ? (
    <>Count again: {list(nums(0, round))}</>
  ) : i === stillC ? (
    <>Stop where you started. Still {C(n)}.</>
  ) : (
    <>Still {C(n)}.</>
  );
  const speak = before ? undefined : i >= 1 && i <= n ? `${counted}.` : i >= roundStart && i <= roundEnd ? (round === 1 ? "Count again. 1." : `${round}.`) : undefined;
  return (
    <div data-tts-skip>
      <Motion />
      <div style={{ minHeight: 44 }}>
        {inAll && (
          <span style={{ display: "inline-block", fontSize: 24, fontWeight: 900, color: TONE.c, background: "#f3effd", borderRadius: 12, padding: "4px 14px" }}>
            {n} in all
          </span>
        )}
      </div>
      <div style={{ overflowX: "auto" }}>
        <div role="img" aria-label={`${n} counters`} style={{ position: "relative", width: stageW, height: 170 }}>
          {Array.from({ length: n }, (_, j) => {
            const p = pos(j);
            const label = !before && i <= allAt && j < counted ? j + 1 : round > 0 && j < round ? j + 1 : undefined;
            const ring = !before && i === allAt && j === n - 1 ? ringStyle("c") : round > 0 && i <= stillC && j === 0 ? ringStyle("a") : undefined;
            return <Dot key={j} x={p.x} y={p.y} tone="a" label={label} style={ring} />;
          })}
        </div>
      </div>
      <StepSay style={{ marginTop: 6 }} speak={speak}>
        {say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 4: CompareGroupsPlayer
// ---------------------------------------------------------------------------

/**
 * Comparing two groups: scattered groups (names shown from the start) line up
 * in two rows and pair off one by one. If one row is longer, its extras (dotted
 * until counted, like Practice's line-up picture) are ringed and counted, then
 * "Group A has more.", "Group B has FEWER." and "7 is more than 5." with "7 > 5".
 * If they are equal: "No extras." "They are the same." and
 * "5 = 5". Either group can be the bigger one (MK1 anim review C1-09, C1-10,
 * C1-12, E1-04).
 */
export function CompareGroupsPlayer({
  a,
  b,
  scatterA,
  scatterB,
  playing,
  keepEnd,
  onFinished,
  startAt,
}: MovePlayProps & { a: number; b: number; scatterA: [number, number][]; scatterB: [number, number][] }) {
  ensureStyle();
  const big = Math.max(a, b);
  const small = Math.min(a, b);
  const extra = big - small;
  const same = a === b;
  const longA = a > b;
  // 0 line up, 1..small pairs; then equal: partner, same (+ sign);
  // else: ring, 1..extra count extras, has more, has FEWER, is more than (+ sign).
  const ringAt = small + 1;
  const moreAt = ringAt + extra + 1;
  const count = same ? small + 3 : moreAt + 3;
  const i = useSteps({
    count,
    waitOf: (k) => (k === 0 ? beat(1.6) : k <= small ? beat() : !same && k === ringAt ? beat(2) : !same && k < moreAt ? beat() : beat(2.4)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const lined = !before;
  const pairs = before ? 0 : Math.min(small, Math.max(0, i));
  const ringed = !same && !before && i >= ringAt;
  const extrasCounted = !same && !before && i > ringAt ? Math.min(extra, i - ringAt) : 0;
  const last = !before && i === count - 1;
  const nameW = 92;
  const slot = 42;
  const xAt = (j: number) => nameW + j * slot + chunk(j);
  const stageW = xAt(big - 1) + DOT + 44;
  const TOP = 22; // a band for the group names over the scattered groups
  const rowA = TOP + 14;
  const rowB = TOP + 84;
  const rowLong = longA ? rowA : rowB;
  const fit = ([x, y]: [number, number]) => ({ x: Math.min(x, stageW - DOT - 4), y: y + TOP });
  const bTagX = Math.min(...scatterB.slice(0, b).map((p) => fit(p).x));
  const nameOf = (g: "A" | "B") => (g === "A" ? A("Group A") : B("Group B"));
  const toneOf = (g: "A" | "B"): AnimTone => (g === "A" ? "a" : "b");
  const moreG: "A" | "B" = longA ? "A" : "B";
  const fewerG: "A" | "B" = longA ? "B" : "A";
  const numOf = (g: "A" | "B") => (g === "A" ? A(a) : B(b));
  const say: ReactNode = before ? (
    <>
      {A("Group A")} has {A(a)}. {B("Group B")} has {B(b)}.
    </>
  ) : i === 0 ? (
    "Line them up."
  ) : i <= small ? (
    <>Line them up: {list(nums(0, pairs))}</>
  ) : same ? (
    i === small + 1 ? (
      "No extras." /* not "partner" (grade-K not yet; MK1 anim review E2-15) */
    ) : (
      "They are the same."
    )
  ) : i === ringAt ? (
    "Look at the extras."
  ) : i < moreAt ? (
    <>Count the extras: {list(nums(0, extrasCounted))}</>
  ) : i === moreAt ? (
    <>{nameOf(moreG)} has more.</>
  ) : i === moreAt + 1 ? (
    <>
      {nameOf(fewerG)} has <b>FEWER</b>.
    </>
  ) : (
    <>
      {numOf(moreG)} is more than {numOf(fewerG)}.
    </>
  );
  const speak = !before && i >= 1 && i <= small ? `${pairs}.` : !same && !before && i > ringAt && i < moreAt ? (extrasCounted === 1 ? "Count the extras. 1." : `${extrasCounted}.`) : undefined;
  const sign = same ? (
    <Equation terms={[{ n: a, tone: "a" }, { sign: "=", color: palette.ink }, { n: b, tone: "b" }]} label={`${a} is the same as ${b}`} />
  ) : (
    <Equation
      terms={[{ n: big, tone: toneOf(moreG) }, { sign: ">", color: palette.ink }, { n: small, tone: toneOf(fewerG) }]}
      label={`${big} is more than ${small}`}
    />
  );
  const tag = (g: "A" | "B"): CSSProperties => {
    const row = g === "A" ? rowA : rowB;
    const x = lined ? 0 : g === "A" ? 6 : bTagX;
    const y = lined ? row + 8 : 0;
    return { position: "absolute", left: x, top: y, fontWeight: 800, color: TONE[toneOf(g)], whiteSpace: "nowrap" };
  };
  const countTag = (g: "A" | "B"): CSSProperties => {
    const len = g === "A" ? a : b;
    const row = g === "A" ? rowA : rowB;
    return { position: "absolute", left: xAt(Math.max(0, len - 1)) + DOT + 10, top: row + 4, fontSize: 22, fontWeight: 900, color: TONE[toneOf(g)], opacity: lined ? 1 : 0 };
  };
  return (
    <div data-tts-skip>
      <Motion />
      <div style={{ minHeight: 56 }}>{last && sign}</div>
      <div style={{ overflowX: "auto" }}>
        <div role="img" aria-label={`Group A has ${a}. Group B has ${b}.`} style={{ position: "relative", width: stageW, height: TOP + 132 }}>
          <span className="mk1-mv" style={tag("A")} aria-hidden="true">
            Group A
          </span>
          <span className="mk1-mv" style={tag("B")} aria-hidden="true">
            Group B
          </span>
          {/* Each row's count at its end, once lined up (ties the group to its numeral). */}
          <span className="mk1-sh" style={countTag("A")} aria-hidden="true">
            {a}
          </span>
          <span className="mk1-sh" style={countTag("B")} aria-hidden="true">
            {b}
          </span>
          {/* The pair lines, one by one. */}
          {Array.from({ length: small }, (_, j) => (
            <div key={`p${j}`} className="mk1-sh" style={{ position: "absolute", left: xAt(j) + DOT / 2 - 2, top: rowA + DOT + 2, width: 4, height: rowB - rowA - DOT - 4, background: "#9ca3af", borderRadius: 2, opacity: j < pairs ? 1 : 0 }} />
          ))}
          {!same && (
            <div
              className="mk1-sh"
              style={{ position: "absolute", left: xAt(small) - 6, top: rowLong - 6, width: xAt(big - 1) - xAt(small) + DOT + 12, height: DOT + 12, border: `3px solid ${TONE[toneOf(moreG)]}`, borderRadius: 24, boxSizing: "border-box", opacity: ringed ? 1 : 0 }}
            />
          )}
          {(["A", "B"] as const).map((g) => {
            const len = g === "A" ? a : b;
            const sc = g === "A" ? scatterA : scatterB;
            const row = g === "A" ? rowA : rowB;
            const extraRow = !same && g === moreG;
            return Array.from({ length: len }, (_, j) => {
              const p = lined ? { x: xAt(j), y: row } : fit(sc[j % sc.length]);
              const k = j - small; // 0, 1, 2… along the extras
              const isExtra = extraRow && j >= small;
              const label = isExtra && k < extrasCounted ? k + 1 : undefined;
              // An extra is dotted (no partner) until it is counted, like Practice's line-up picture.
              const dotted = lined && isExtra && k >= extrasCounted;
              const st: CSSProperties | undefined = dotted ? { background: "transparent", border: `3px dashed ${TONE[toneOf(g)]}` } : undefined;
              return <Dot key={`${g}${j}`} x={p.x} y={p.y} tone={toneOf(g)} label={label} style={st} />;
            });
          })}
        </div>
      </div>
      <StepSay style={{ marginTop: 8 }} speak={speak}>
        {say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Units 2 and 3: OneChangePlayer
// ---------------------------------------------------------------------------

/**
 * One fewer (Unit 2) or one more (Unit 3), with no student work first (MK1
 * anim review C2-04): "4 dots." One gets an X and fades ("One goes away."), or
 * one orange dot slides in ("One more joins."). One fewer counts the dots
 * left again from 1 ("Count again. 1."). One more counts on (MK1 anim review
 * C3-04): "Start at 3. Count on." then "4." on the new dot, matching its
 * "Look here" line and the Check's "Say 7. Then say the next number."
 * Small numbers, not Check answers.
 */
export function OneChangePlayer({ n, change, playing, keepEnd, onFinished, startAt }: MovePlayProps & { n: number; change: "fewer" | "more" }) {
  ensureStyle();
  const end = change === "fewer" ? n - 1 : n + 1;
  // Fewer: 0 "4 dots."  1 the change  2..end+1 count again  last "3 are left."
  // More:  0 "3 dots."  1 the change  2 "Start at 3. Count on."  3 "4."  last "4 in all. …"
  const more = change === "more";
  const countFrom = 2;
  const count = more ? countFrom + 3 : countFrom + end + 1;
  const i = useSteps({
    count,
    waitOf: (k) => (k === 0 ? beat(1.6) : k === 1 ? beat(2) : more && k === countFrom ? beat(2) : k < count - 1 ? beat() : beat(2.4)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const changed = !before && i >= 1;
  const counted = before || i < countFrom ? 0 : more ? (i === countFrom ? n : end) : Math.max(0, Math.min(end, i - countFrom + 1));
  const last = i === count - 1;
  const slots = Math.max(n, end);
  const say: ReactNode = before || i === 0 ? (
    <>{A(n)} dots.</>
  ) : i === 1 ? (
    change === "fewer" ? "One goes away." : <>One {B("more")} joins.</>
  ) : last ? (
    change === "fewer" ? <>{C(end)} are left.</> : <>{C(end)} in all. One more is the next number.</>
  ) : more ? (
    i === countFrom ? <>Start at {A(n)}. Count on.</> : <>{B(end)}.</>
  ) : (
    <>Count again: {list(nums(0, counted))}</>
  );
  // Fewer: the first recount step says its instruction too (E3-27); then only the newest number.
  const speak = before || i < countFrom || last || more ? undefined : counted === 1 ? "Count again. 1." : `${counted}.`;
  return (
    <div data-tts-skip>
      <Motion />
      <div role="img" aria-label={change === "fewer" ? `${n} dots. One goes away. ${end} are left.` : `${n} dots. One more joins. Start at ${n}. ${end} in all.`} style={{ position: "relative", width: slots * 46 + 8, height: DOT + 16 }}>
        {Array.from({ length: slots }, (_, j) => {
          const isChange = change === "fewer" ? j === n - 1 : j === n;
          const shown = !isChange || change === "fewer" || changed;
          const gone = change === "fewer" && isChange && changed;
          const label = !gone && j < counted && !last ? j + 1 : undefined;
          const x = isChange && change === "more" && !changed ? slots * 46 + 20 : 4 + j * 46;
          return (
            <div key={j} style={{ position: "absolute", left: 0, top: 0 }}>
              <Dot x={x} y={8} tone={isChange && change === "more" ? "b" : "a"} label={label} style={{ opacity: !shown ? 0 : gone ? 0.25 : 1 }} />
              {gone && (
                <span aria-hidden="true" style={{ position: "absolute", left: 4 + j * 46 + 6, top: 4, fontSize: 30, fontWeight: 900, color: TONE.b }}>
                  ✕
                </span>
              )}
            </div>
          );
        })}
      </div>
      <StepSay style={{ marginTop: 8 }} speak={speak}>
        {say}
      </StepSay>
    </div>
  );
}
