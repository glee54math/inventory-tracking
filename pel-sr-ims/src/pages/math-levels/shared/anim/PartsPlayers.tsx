import { useRef } from "react";
import { palette } from "../lib/palette";
import { Big, Equation, TONE, type EqTerm } from "./Equation";
import { Cells, Pile, RoleBox, TenBadge, cellSel, rep, roomFor, type Cell, type Tone } from "./Frames";
import { list, nums, useSteps } from "./timing";
import { useHops, type Hop } from "./motion";
import { StepSay } from "./voice";
import { countStepMs } from "./countPace";

/*
 * Kindergarten "watch it happen" players for ExploreCarousel (2026-12-01,
 * Explore animation plan Step 3, first used by MK2). Each takes `playing` /
 * `keepEnd` / `onFinished`, moves before → action → after about one item a
 * second (the read-aloud pace), and builds its number sentence one term at a
 * time after the picture. Step captions are spoken (StepSay).
 *   - TakeOutPlayer: `take` counters fly out of the Start box into a "Take
 *     away" box, then the counters left are counted 1, 2, 3, then
 *     "5 − 2 = 3". (K counts what is left; MG2's TakeAwayPlayer counts back
 *     or keeps the ten, a 1st-grade strategy, so it stays in MG2.)
 *   - FillFramePlayer: counters fly from a pile into a ten-frame's empty boxes,
 *     one a second, counted on from the start ("Start at 7. Count on: 8, 9,
 *     10"), the "10!" pops, then "That is 3 more. 7 and 3 make 10."
 *     (Mr. Lee 2026-12-01, MK2 anim review: K counts on to 10 here.)
 * Both draw round dots in boxes (the K ten-frame look) and loose counters
 * (no empty boxes) for the pile and the Take away box (MK2 anim review
 * C1-04, C1-09, C1-12).
 */

interface PlayProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
}

/** A wait that matches the read-aloud speed (about 1 s per item). */
const beat = (k = 1) => Math.round(countStepMs() * k);

// ---------------------------------------------------------------------------
// TakeOutPlayer
// ---------------------------------------------------------------------------

interface TakeStep {
  /** Counters in the Start box (dashed spots where some left). */
  start: Cell[];
  /** How many are in the Take away box. */
  gone: number;
  hops: Hop[];
  /** How many terms of "5 − 2 = 3" show (1 to 5). */
  terms: number;
  say: string;
  speak?: string;
  wait: number;
}

function takeSteps(total: number, take: number, tone: Tone, goneTone: Tone): TakeStep[] {
  const left = total - take;
  const kept = (counted: number): Cell[] => [
    ...Array.from({ length: left }, (_, j) => ({ tone, t: j < counted ? j + 1 : undefined })),
    ...rep(take, { dash: true, dashTone: goneTone }),
  ];
  const out: TakeStep[] = [{ start: rep(total, { tone }), gone: 0, hops: [], terms: 1, say: `${total} ${total === 1 ? "dot" : "dots"}.`, wait: beat(1.6) }];
  out.push({
    start: kept(0),
    gone: take,
    hops: Array.from({ length: take }, (_, j) => ({ from: cellSel("tk-s", left + j), to: cellSel("tk-g", j), delay: j * 120 })),
    terms: 3,
    say: `Take away ${take}.`,
    wait: beat(1.8),
  });
  // The kit speaks the first count as "Count the dots left. 1." and later ones as just the number (E1-01).
  for (let k = 1; k <= left; k++) {
    out.push({ start: kept(k), gone: take, hops: [], terms: 3, say: `Count the dots left: ${list(nums(0, k))}`, wait: beat() });
  }
  if (left === 0) out.push({ start: kept(0), gone: take, hops: [], terms: 3, say: "No dots are left.", wait: beat(1.4) });
  // Nothing left: the line before already said so (E1-10).
  out.push({ start: kept(left), gone: take, hops: [], terms: 5, say: left === 0 ? `${total} − ${take} = 0.` : `${total} − ${take} = ${left}. ${left} ${left === 1 ? "is" : "are"} left.`, wait: beat(2.5) });
  return out;
}

/** total − take for Kindergarten: the taken dots fly out, then the dots left are counted. */
export function TakeOutPlayer({ total, take, tone = "a", goneTone = "b", playing, keepEnd, onFinished }: PlayProps & { total: number; take: number; tone?: Tone; goneTone?: Tone }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const steps = takeSteps(total, take, tone, goneTone);
  const i = useSteps({ count: steps.length, waitOf: (k) => steps[k].wait, playing, onFinished, keepEnd, reduceJump: true });
  const step = steps[Math.max(0, i)];
  useHops(stageRef, i > 0 ? step.hops : undefined, i);
  const all: EqTerm[] = [{ n: total, tone }, "−", { n: take, tone: goneTone }, "=", { n: total - take, tone, found: true }];
  const room = roomFor(total);
  // Read all skips the moving picture; its captions speak as they appear (StepSay).
  return (
    <div data-tts-skip>
      {/* The number sentence grows one term at a time, after the picture (picture first). */}
      <div style={{ minHeight: 56 }}>{i >= 0 && <Equation terms={all.slice(0, step.terms)} />}</div>
      <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", paddingTop: 20 }}>
        {/* At the end the box holds what is left, so its tag says so (C1-09). */}
        <RoleBox tone={tone} tag={i === steps.length - 1 ? "Left" : "Start"} minWidth={150}>
          <Cells slot="tk-s" cells={step.start} total={room} size={28} column dots />
          {/* The total at first; once some are taken, a "?" until the count of what is left is done. */}
          <Big color={i <= 0 || i === steps.length - 1 ? TONE[tone] : palette.muted}>{i <= 0 ? total : i === steps.length - 1 ? total - take : "?"}</Big>
        </RoleBox>
        <RoleBox tone={goneTone} tag="Take away" dashed minWidth={120}>
          {/* Loose crossed counters, no empty boxes to count (C1-09). */}
          <Pile slot="tk-g" n={step.gone} tone={goneTone} size={22} cross />
          <Big color={step.gone ? TONE[goneTone] : palette.muted}>{step.gone || "?"}</Big>
        </RoleBox>
      </div>
      <StepSay style={{ marginTop: 10 }} speak={step.speak}>
        {step.say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// FillFramePlayer
// ---------------------------------------------------------------------------

interface FillStep {
  /** Counters in the frame. */
  frame: Cell[];
  /** Counters still in the pile. */
  pile: number;
  hops: Hop[];
  ten: boolean;
  /** The partner is found (the "?" in the equation becomes its number). */
  found: boolean;
  say: string;
  speak?: string;
  wait: number;
}

function fillSteps(start: number, tone: Tone, addTone: Tone, unknownFirst = false): FillStep[] {
  const need = 10 - start;
  // The start's last dot carries its number, so "Start at 5" points at it.
  const base: Cell[] = Array.from({ length: start }, (_, j) => ({ tone, t: j === start - 1 ? start : undefined }));
  // "? + 2 = 10" (Mr. Lee 2026-12-03, MK2 Unit 4): start at the number you know, wherever it is written.
  const first = unknownFirst
    ? `${start} ${start === 1 ? "dot" : "dots"}. How many and ${start} make 10? Start at the number you know: ${start}.`
    : `${start} ${start === 1 ? "dot" : "dots"}. ${start} and how many make 10?`;
  const out: FillStep[] = [{ frame: base, pile: need, hops: [], ten: false, found: false, say: first, wait: beat(unknownFirst ? 3.2 : 2) }];
  for (let k = 1; k <= need; k++) {
    const last = k === need;
    out.push({
      frame: [...base, ...Array.from({ length: k }, (_, j) => ({ tone: addTone, t: start + j + 1 }))],
      pile: need - k,
      hops: [{ from: cellSel("ft-p", need - k), to: cellSel("ft-f", start + k - 1) }],
      ten: last,
      found: false,
      // Count on (Mr. Lee 2026-12-01): "Start at 5. Count on: 6, 7 …"; the kit speaks
      // "Start at 5. Count on. 6." then each new number. The last says the frame is full
      // (no separate "10!" step, so "10." is never said twice; E1-02).
      say: `Start at ${start}. Count on: ${list(nums(start, k))}`,
      speak: last ? (k === 1 ? `Start at ${start}. Count on. 10! Every box is full.` : "10! Every box is full.") : undefined,
      wait: last ? beat(1.6) : beat(),
    });
  }
  // The answer is said last, so the last number heard is the answer (MK2 anim C2-02), and the
  // dots it names are ringed as it is said (C2-09).
  const full = out[out.length - 1].frame.map((c, j) => (j >= start ? { ...c, ring: true } : c));
  out.push({
    frame: full,
    pile: 0,
    hops: [],
    ten: true,
    found: true,
    say: unknownFirst ? `That is ${need} more. ${need} and ${start} make 10.` : `${start} and ${need} make 10. That is ${need} more.`,
    wait: beat(2.8),
  });
  return out;
}

/**
 * start + ? = 10: counters fly from a pile into the empty boxes, one a second, counted on from the start.
 * `unknownFirst`: written "? + start = 10" (the unknown first); still counted on from the known start.
 */
export function FillFramePlayer({ start, tone = "a", addTone = "b", unknownFirst = false, playing, keepEnd, onFinished }: PlayProps & { start: number; tone?: Tone; addTone?: Tone; unknownFirst?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const need = 10 - start;
  const steps = fillSteps(start, tone, addTone, unknownFirst);
  const i = useSteps({ count: steps.length, waitOf: (k) => steps[k].wait, playing, onFinished, keepEnd, reduceJump: true });
  const step = steps[Math.max(0, i)];
  useHops(stageRef, i > 0 ? step.hops : undefined, i);
  return (
    <div data-tts-skip>
      {/* "7 + ? = 10": the partner stays a "?" until the frame is full. */}
      {unknownFirst ? (
        <Equation terms={[{ n: need, tone: addTone, unknown: !step.found, found: step.found }, "+", { n: start, tone }, "=", { n: 10, tone: "c" }]} />
      ) : (
        <Equation terms={[{ n: start, tone }, "+", { n: need, tone: addTone, unknown: !step.found, found: step.found }, "=", { n: 10, tone: "c" }]} />
      )}
      <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", paddingTop: 20 }}>
        <RoleBox tone={tone} tag={null} minWidth={180} badge={step.ten ? <TenBadge tone="c" /> : null}>
          <Cells slot="ft-f" cells={step.frame} total={10} size={30} dots />
        </RoleBox>
        {/* The pile: loose counters, no empty boxes (C1-04); a faint ring where one flew from. */}
        <RoleBox tone={addTone} tag="More" dashed minWidth={110}>
          <Pile slot="ft-p" n={step.pile} spots={need - step.pile} tone={addTone} size={22} />
        </RoleBox>
      </div>
      <StepSay style={{ marginTop: 10 }} speak={step.speak}>
        {step.say}
      </StepSay>
    </div>
  );
}
