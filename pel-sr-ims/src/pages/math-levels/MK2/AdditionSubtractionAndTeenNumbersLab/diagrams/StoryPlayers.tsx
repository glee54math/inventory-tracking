import type { CSSProperties, ReactNode } from "react";
import { countStepMs } from "../../../shared/anim/countPace";
import { Equation, TONE, ensureStyle } from "../../../shared/anim/Equation";
import { list, nums, useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { FitWidth } from "../../../shared/anim/FitWidth";
import { palette } from "../../../shared/lib/palette";
import { Toned } from "../../../shared/components/colorWords";

/*
 * MK2 Explore moving pictures for Units 2, 3 and 5 (Mr. Lee 2026-12-02: the
 * approved mockup, _planning/reviews/AllLabs_ExploreAnimations/mockups/mk2/,
 * built into the lab in place of the old Watch demos). Each is one example of
 * an ExploreCarousel (shared/anim): it takes `playing` / `keepEnd` /
 * `onFinished` (and `startAt` for a "Look here" play) and moves before →
 * action → after about one item a second (the read-aloud pace). Captions are
 * spoken (StepSay); a count says only the newest number.
 *
 *   - JoinStoryPlayer: "6 birds. 2 more come." The orange dots appear outside
 *     the box, slide in, a blue ring circles the start ("Start at 6. Count
 *     on."), the new dots are counted on (7, 8), then "6 + 2 = 8." `fact`
 *     (Unit 5): the fact "2 + 1 = ?" is shown first and stays; short.
 *   - MoveDotPlayer (Unit 3): dots on two sides of a line. "8 is 7 and 1."
 *     "Move one dot." One dot lifts, hops across and changes color; the
 *     sentence "8 = 6 + 2" updates and a "Ways so far" list grows.
 *   - CompareStepPlayer (Unit 2, who has more): the shorter row starts spread
 *     out, slides into line on "Line them up." (Mr. Lee 2026-12-02, anim2
 *     E1-02), the rows pair up one by one, the extras are ringed, then the
 *     extras are counted ("Zoe has 3 more.", Mr. Lee 2026-12-02: the Check's
 *     "how many more" step points here, `COMPARE_EXTRAS_STEP`).
 * Captions color their numbers and names like the picture (anim2 C1-03);
 * counted lists stay plain. Rows of 6+ dots leave a wider gap after every 5
 * (chunk by 5, anim2 C1-04).
 * Colors: blue (a) what you start with, orange (b) what comes or moves,
 * violet (c) the total (Mr. Lee 2026-12-01: place-value violet rule does not
 * apply to join pictures).
 */

export interface StoryPlayProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
  startAt?: number;
}

const beat = (k = 1) => Math.round(countStepMs() * k);
const DOT = 36;
const GAP = 46;
/** Chunk by 5: the extra space after every 5th dot in a row. */
const CHUNK = 12;
const chunk = (j: number) => Math.floor(j / 5) * CHUNK;
const dots = (n: number) => (n === 1 ? "dot" : "dots");

const MOTION_CSS = `.mk2-mv{transition:left .7s ease,top .7s ease,background-color .5s ease,opacity .5s ease,transform .4s ease}
.mk2-sh{transition:opacity .4s ease}
@media (prefers-reduced-motion: reduce){.mk2-mv,.mk2-sh{transition:none!important}}`;

function Motion() {
  return <style>{MOTION_CSS}</style>;
}

function Dot({ x, y, tone, label, style }: { x: number; y: number; tone: "a" | "b"; label?: ReactNode; style?: CSSProperties }) {
  return (
    <div
      className="mk2-mv"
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

// ---------------------------------------------------------------------------
// JoinStoryPlayer
// ---------------------------------------------------------------------------

interface JoinStep {
  /** The new dots are drawn (outside the box until `inside`). */
  shown: boolean;
  inside: boolean;
  ring: boolean;
  /** How many new dots are numbered. */
  counted: number;
  /** The equation's total is found. */
  found: boolean;
  say: ReactNode;
  speak?: string;
  wait: number;
}

/** Join modes: a story where more come, a bare fact (Unit 5), or two colors already together (Unit 2). */
type JoinKind = "story" | "fact" | "together";

const A = (n: ReactNode) => <Toned tone="a">{n}</Toned>;
const B = (n: ReactNode) => <Toned tone="b">{n}</Toned>;
const C = (n: ReactNode) => <Toned tone="c">{n}</Toned>;

function joinSteps(a: number, b: number, noun: string | undefined, kind: JoinKind): JoinStep[] {
  const total = a + b;
  const out: JoinStep[] = [];
  const startSay = (
    <>
      Start at {A(a)}. Count on.
    </>
  );
  if (kind === "fact") {
    out.push({ shown: true, inside: false, ring: false, counted: 0, found: false, say: <>{A(a)} + {B(b)}.</>, wait: beat(1.4) });
    out.push({ shown: true, inside: true, ring: true, counted: 0, found: false, say: startSay, wait: beat(1.6) });
  } else if (kind === "together") {
    out.push({ shown: true, inside: true, ring: false, counted: 0, found: false, say: <>{A(a)} {a === 1 ? "is" : "are"} blue. {B(b)} {b === 1 ? "is" : "are"} orange.</>, wait: beat(1.8) });
    out.push({ shown: true, inside: true, ring: true, counted: 0, found: false, say: startSay, wait: beat(1.6) });
  } else {
    const what = noun ?? dots(a);
    out.push({ shown: false, inside: false, ring: false, counted: 0, found: false, say: <>{A(a)} {what}.</>, wait: beat(1.4) });
    out.push({ shown: true, inside: false, ring: false, counted: 0, found: false, say: <>{B(b)} more come.</>, wait: beat(1.4) });
    out.push({ shown: true, inside: true, ring: false, counted: 0, found: false, say: <>{B(b)} more come.</>, wait: beat(1.2) });
    out.push({ shown: true, inside: true, ring: true, counted: 0, found: false, say: startSay, wait: beat(1.6) });
  }
  for (let k = 1; k <= b; k++) {
    // Shown as a growing list (plain); spoken as just the new number ("7."), so the
    // start line isn't said twice.
    out.push({ shown: true, inside: true, ring: true, counted: k, found: false, say: <>Start at {A(a)}. Count on: {list(nums(a, k))}</>, speak: `${a + k}.`, wait: beat() });
  }
  out.push({ shown: true, inside: true, ring: false, counted: b, found: true, say: <>{A(a)} + {B(b)} = {C(total)}.</>, wait: beat(2.4) });
  return out;
}

/**
 * First group, then more: start at the first group, count on (MK2 Units 2 and
 * 5). `fact`: a bare fact that stays on screen. `together` (Unit 2 "Two
 * colors", Mr. Lee 2026-12-02): both colors are already in the box; no "More
 * come".
 */
export function JoinStoryPlayer({
  a,
  b,
  noun,
  fact = false,
  together = false,
  playing,
  keepEnd,
  onFinished,
  startAt,
}: StoryPlayProps & { a: number; b: number; noun?: string; fact?: boolean; together?: boolean }) {
  ensureStyle();
  const kind: JoinKind = fact ? "fact" : together ? "together" : "story";
  const steps = joinSteps(a, b, noun, kind);
  const i = useSteps({ count: steps.length, waitOf: (k) => steps[k].wait, playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = steps[Math.max(0, i)];
  const total = a + b;
  const xAt = (j: number) => 22 + j * GAP + chunk(j);
  const boxW = xAt(total - 1) + DOT + 12;
  const outsideX = boxW + 26;
  const stageW = kind === "together" ? boxW + 18 : outsideX + DOT + 8;
  const showEq = fact || s.found;
  return (
    <div data-tts-skip>
      <Motion />
      <div style={{ minHeight: 56 }}>
        {showEq && !before && <Equation terms={[{ n: a, tone: "a" }, "+", { n: b, tone: "b" }, "=", { n: total, tone: "c", unknown: !s.found, found: s.found }]} />}
      </div>
      <FitWidth width={stageW} height={150}>
        <div role="img" aria-label={`${a} blue ${dots(a)} and ${b} orange ${dots(b)}`} style={{ position: "relative", width: stageW, height: 150 }}>
          {kind === "story" && (
            <span style={{ position: "absolute", left: outsideX - 6, top: 0, fontSize: 13, fontWeight: 700, color: palette.muted }} aria-hidden="true">
              More come
            </span>
          )}
          <div style={{ position: "absolute", left: 10, top: 36, width: boxW, height: 64, border: "2px dashed #cbbfae", borderRadius: 14, boxSizing: "border-box" }} />
          <div
            className="mk2-sh"
            style={{ position: "absolute", left: 16, top: 44, width: xAt(a - 1) + DOT + 6 - 16, height: 48, border: `3px solid ${TONE.a}`, borderRadius: 14, boxSizing: "border-box", opacity: !before && s.ring ? 1 : 0 }}
          />
          {Array.from({ length: a }, (_, j) => (
            // The last blue dot shows the start number while you count on ("Start at 6").
            <Dot key={`a${j}`} x={xAt(j)} y={50} tone="a" label={!before && s.ring && j === a - 1 ? a : undefined} />
          ))}
          {Array.from({ length: b }, (_, j) => {
            // Two colors: both colors are already in the box, before frame too (anim2 r2).
            const inside = kind === "together" || (!before && s.inside);
            const y = inside ? 50 : b === 1 ? 50 : 22 + (j % 2) * 50;
            const x = inside ? xAt(a + j) : outsideX + Math.floor(j / 2) * 4;
            const shown = kind !== "story" || (!before && s.shown);
            return <Dot key={`b${j}`} x={x} y={y} tone="b" label={!before && j < s.counted ? a + j + 1 : undefined} style={{ opacity: shown ? 1 : 0 }} />;
          })}
        </div>
      </FitWidth>
      <StepSay style={{ marginTop: 6 }} speak={before ? undefined : s.speak}>
        {before ? steps[0].say : s.say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MoveDotPlayer
// ---------------------------------------------------------------------------

interface MoveStep {
  /** Dots on the left (blue) side. */
  left: number;
  /** The dot about to hop is lifted. */
  lift: boolean;
  /** This step names a way ("8 is 6 and 2"), for the "Ways so far" list. */
  way: boolean;
  say: ReactNode;
  wait: number;
}

const isWay = (total: number, left: number): ReactNode => (
  <>
    {C(total)} is {A(left)} and {B(total - left)}.
  </>
);

function moveSteps(total: number, moves: number, closing?: ReactNode): MoveStep[] {
  let left = total - 1;
  const out: MoveStep[] = [{ left, lift: false, way: true, say: isWay(total, left), wait: beat(1.8) }];
  for (let m = 0; m < moves && left > 1; m++) {
    out.push({ left, lift: true, way: false, say: "Move one dot.", wait: beat(1.2) });
    left -= 1;
    out.push({ left, lift: false, way: true, say: isWay(total, left), wait: beat(1.8) });
  }
  out.push({ left, lift: false, way: false, say: closing ?? <>Many ways make {C(total)}!</>, wait: beat(2.2) });
  return out;
}

/** Breaking a number apart: one dot at a time hops across the line (MK2 Unit 3). */
export function MoveDotPlayer({
  total,
  moves,
  closing,
  playing,
  keepEnd,
  onFinished,
  startAt,
}: StoryPlayProps & {
  total: number;
  moves: number;
  /** Optional last caption saying what is new about this example (retrofit review C1-07). */
  closing?: ReactNode;
}) {
  ensureStyle();
  const steps = moveSteps(total, moves, closing);
  const i = useSteps({ count: steps.length, waitOf: (k) => steps[k].wait, playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = steps[Math.max(0, i)];
  const left = s.left;
  const right = total - left;
  const slot = 40;
  // Chunk by 5 (anim2 C1-04): a wider gap after every 5th dot in a tray.
  const trayW = (total - 2) * slot + DOT + 16 + chunk(total - 2);
  const lineX = trayW + 14;
  const rightX0 = lineX + 12;
  const stageW = rightX0 + trayW;
  // The ways found so far: each "N is L and R" step seen up to now.
  const ways: string[] = [];
  for (let k = 0; k <= Math.max(0, i); k++) {
    const st = steps[k];
    if (st.way) {
      const w = `${st.left} + ${total - st.left}`;
      if (!ways.includes(w)) ways.push(w);
    }
  }
  return (
    <div data-tts-skip>
      <Motion />
      <Equation terms={[{ n: total, tone: "c" }, "=", { n: left, tone: "a" }, "+", { n: right, tone: "b" }]} />
      <FitWidth width={stageW} height={120}>
        <div role="img" aria-label={`${total} is ${left} and ${right}`} style={{ position: "relative", width: stageW, height: 120 }}>
          <div style={{ position: "absolute", left: 0, top: 24, width: trayW, height: 70, border: "2px dashed #cbbfae", borderRadius: 14, boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: rightX0, top: 24, width: trayW, height: 70, border: "2px dashed #cbbfae", borderRadius: 14, boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: lineX, top: 14, width: 3, height: 90, background: palette.line, borderRadius: 2 }} />
          {Array.from({ length: total }, (_, j) => {
            const onLeft = j < left;
            // Left dots fill from the left; right dots fill from the right edge, so only the hopping dot moves.
            const r = total - 1 - j;
            const x = onLeft ? 8 + j * slot + chunk(j) : rightX0 + trayW - 8 - DOT - r * slot - chunk(r);
            const lifted = !before && s.lift && j === left - 1;
            return <Dot key={j} x={x} y={41} tone={onLeft ? "a" : "b"} style={lifted ? { transform: "translateY(-14px)" } : undefined} />;
          })}
        </div>
      </FitWidth>
      <StepSay style={{ marginTop: 6 }}>{before ? steps[0].say : s.say}</StepSay>
      <p style={{ margin: 0, minHeight: 22, fontSize: 15, color: palette.muted }} aria-hidden="true">
        Ways so far: {ways.join(" · ")}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CompareStepPlayer
// ---------------------------------------------------------------------------

/**
 * Who has more (MK2 Unit 2). Before: the shorter row is spread out to look as
 * long as the other. "Line them up.": it slides into line, one dot under each
 * (Mr. Lee 2026-12-02, anim2 E1-02, like MG2 Unit 4's spread dots). Then the
 * pairs are numbered one by one (spoken as just the number, E1-01) and the
 * extras are ringed. Then the extras are counted 1, 2, 3 (the pair numbers
 * clear so only the extras are numbered) and "Zoe has 3 more." (Mr. Lee
 * 2026-12-02: Check 4's "how many more" step; its "Look here" starts at the
 * ring, step `pairs + 1`).
 */
export const compareExtrasStep = (countA: number, countB: number) => Math.min(countA, countB) + 1;

export function CompareStepPlayer({ nameA, countA, nameB, countB, playing, keepEnd, onFinished, startAt }: StoryPlayProps & { nameA: string; countA: number; nameB: string; countB: number }) {
  ensureStyle();
  const pairs = Math.min(countA, countB);
  const aMore = countA > countB;
  const more = aMore ? nameA : nameB;
  const extra = Math.abs(countA - countB);
  const ringAt = pairs + 1;
  // Line up, pairs, ring the extras, count each extra, "Zoe has 3 more."
  const count = 1 + pairs + 1 + (extra > 0 ? extra + 1 : 0);
  const i = useSteps({
    count,
    waitOf: (k) => (k === 0 ? beat(1.8) : k <= pairs ? beat() : k === ringAt ? beat(2.4) : k <= ringAt + extra ? beat() : beat(2.6)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const matched = i < 1 ? 0 : Math.min(pairs, i);
  const done = i > pairs;
  // Counting the extras: the pair numbers clear, the extras get 1, 2, 3.
  const counting = i > ringAt;
  const extrasCounted = counting ? Math.min(extra, i - ringAt) : 0;
  const last = extra > 0 && i === count - 1;
  const nameW = 64;
  const slot = 42;
  const xAt = (j: number) => nameW + j * slot + chunk(j);
  const longN = Math.max(countA, countB);
  const shortN = Math.min(countA, countB);
  const span = xAt(longN - 1) - nameW;
  // The shorter row, spread out before it lines up.
  const spreadX = (j: number) => nameW + (shortN > 1 ? (j * span) / (shortN - 1) : span / 2);
  const stageW = xAt(longN - 1) + DOT + 10;
  const row = (n: number, tone: "a" | "b", y: number, isShort: boolean) =>
    Array.from({ length: n }, (_, j) => {
      const x = isShort && before ? spreadX(j) : xAt(j);
      const label = counting ? (!isShort && j >= pairs && j < pairs + extrasCounted ? j - pairs + 1 : undefined) : !before && j < matched ? j + 1 : undefined;
      return <Dot key={`${tone}${j}`} x={x} y={y} tone={tone} label={label} />;
    });
  const extraFrom = pairs;
  const extraY = aMore ? 8 : 58;
  const name = (n: string, tone: "a" | "b") => <Toned tone={tone}>{n}</Toned>;
  const say: ReactNode = before ? (
    <>
      {name(nameA, "a")} has {A(countA)}. {name(nameB, "b")} has {B(countB)}.
    </>
  ) : i === 0 ? (
    "Line them up."
  ) : !done ? (
    <>Line them up: {list(nums(0, matched))}</>
  ) : countA === countB ? (
    "They have the same number."
  ) : last ? (
    <>
      {name(more, aMore ? "a" : "b")} has {aMore ? A(extra) : B(extra)} more.
    </>
  ) : counting ? (
    <>Count the extras: {list(nums(0, extrasCounted))}</>
  ) : (
    <>
      Look at the extras. {name(more, aMore ? "a" : "b")} has more.
    </>
  );
  return (
    <div data-tts-skip>
      <Motion />
      <FitWidth width={stageW} height={110}>
        <div role="img" aria-label={`${nameA} has ${countA}. ${nameB} has ${countB}.`} style={{ position: "relative", width: stageW, height: 110 }}>
          <span style={{ position: "absolute", left: 0, top: 16, fontWeight: 800, color: TONE.a }} aria-hidden="true">
            {nameA}
          </span>
          <span style={{ position: "absolute", left: 0, top: 66, fontWeight: 800, color: TONE.b }} aria-hidden="true">
            {nameB}
          </span>
          {row(countA, "a", 8, countA < countB)}
          {row(countB, "b", 58, countB < countA)}
          {countA !== countB && (
            <div
              className="mk2-sh"
              style={{
                position: "absolute",
                left: xAt(extraFrom) - 5,
                top: extraY - 5,
                width: xAt(longN - 1) - xAt(extraFrom) + DOT + 10,
                height: DOT + 10,
                border: `3px solid ${TONE.c}`,
                borderRadius: 24,
                boxSizing: "border-box",
                opacity: done ? 1 : 0,
              }}
            />
          )}
        </div>
      </FitWidth>
      {/* The pair counts are spoken as just the new number (E1-01: not "Line them up. 1."). */}
      <StepSay style={{ marginTop: 8 }} speak={!before && i >= 1 && !done ? `${matched}.` : counting && !last ? (extrasCounted === 1 ? "Count the extras. 1." : `${extrasCounted}.`) : undefined}>
        {say}
      </StepSay>
    </div>
  );
}
