import { useRef, type ReactNode } from "react";
import type { Tone } from "./TenFrame";
import { CompareRows } from "./CompareRows";
import { extrasWord, takeAwayWay } from "../logic";
import {
  Big,
  C,
  Cells,
  Equation,
  GREY,
  MissingBoxesPlayer,
  RoleBox,
  TONE,
  TenBadge,
  cellSel,
  list,
  nums,
  playMs,
  reducedMotion,
  rep,
  roomFor,
  StepSay,
  useFlip,
  useHops,
  useRun,
  useSteps,
  type Cell,
  type EqTerm,
  type Hop,
  type MissingStep,
  type Run,
  type ExplorePlay,
} from "./AnimKit";

/*
 * MG2 Units 4–6 pictures: parts JOIN into one total frame, a part is taken
 * away, two rows are compared.
 * Source: MG2 u456 redesign brief (2026-11-26) + round-1 fixes. Scope: K–1 band.
 *   - JoinLoop: Part boxes + a Total box. The first part in `order` (the
 *     bigger one) drops into the Total frame whole, its last counter showing
 *     its number; the others hop in one per second, numbered as you count on
 *     (7 → 8, 9, 10 …); "10!" pops when the frame fills to ten; then the
 *     Total turns solid and the "?" becomes the total. `run`: loops in
 *     Explore, plays once for CFU show-it / Practice Show me (C1-03).
 *     `restWhole` (make a ten): once the frame is full, the rest drops in whole.
 *   - PutTogetherPicture: JoinLoop for two parts, plus "Move one over".
 *   - partMissingSteps / PartMissingPlayer: Part missing, one model
 *     everywhere (C1-07): the total, the known part crossed out ✕ in its
 *     color, the rest counted in orange, acted in the Total frame.
 *   - CountUpTo: "To take away, you can add": start at 8, count on to 12.
 *   - TakeAwayPlayer / TakeAwayHelp: a − b the efficient way (C1-02).
 *   - CompareLoop: The gap / More than / Fewer than, each acting out its own unknown (C1-01).
 */

// The join steps, JoinView and JoinLoop moved to shared/anim/Join.tsx (2026-12-01); re-exported here.
export { joinActions, partCells, JoinView, joinMs, JoinLoop, type JoinPart, type JoinStep } from "../../../shared/anim/Join";
import { JoinView, joinMs, JoinLoop, type JoinPart } from "../../../shared/anim/Join";

/** order for joining: the bigger number first (the first one if they tie), then the rest as written. */
export const biggerFirst = (parts: JoinPart[], among: number[] = parts.map((_, k) => k)): number[] => {
  const big = among.reduce((b, k) => (parts[k].n > parts[b].n ? k : b), among[0]);
  return [big, ...among.filter((k) => k !== big)];
};

/**
 * Count on from the bigger number, played once (CFU show-it, Practice Show
 * me): `a` and `b` keep their own colors (first green, second orange, unless
 * given), the bigger drops in, the other counts on. `makeTen`: the rest drops
 * in whole once the ten is full.
 */
export function CountOnPlayer({
  a,
  b,
  run,
  tones = ["a", "b"],
  makeTen,
  totalFirst,
  partCell,
  bigCell,
}: {
  a: number;
  b: number;
  run: Run;
  tones?: [Tone, Tone];
  makeTen?: boolean;
  totalFirst?: boolean;
  partCell?: number;
  bigCell?: number;
}) {
  const parts: JoinPart[] = [
    { n: a, tone: tones[0] },
    { n: b, tone: tones[1] },
  ];
  const order = biggerFirst(parts);
  return (
    <JoinLoop
      key={`${a}-${b}-${run === "once" ? "once" : "still"}`}
      parts={parts}
      order={order}
      tags={parts.map((_, k) => (k === order[0] ? "Start" : "Count on"))}
      dashed={parts.map((_, k) => k !== order[0])}
      intro={
        <>
          <C tone={tones[0]}>{a}</C> + <C tone={tones[1]}>{b}</C>
        </>
      }
      outro={
        <>
          <C tone={tones[0]}>{a}</C> + <C tone={tones[1]}>{b}</C> = <C tone="c">{a + b}</C>.
        </>
      }
      run={run}
      restWhole={makeTen}
      totalFirst={totalFirst}
      partCell={partCell ?? 12}
      bigCell={bigCell ?? 22}
      compact
    />
  );
}

/** Show me hold time for CountOnPlayer. */
export const countOnMs = (a: number, b: number, makeTen?: boolean) =>
  joinMs(
    [
      { n: a, tone: "a" },
      { n: b, tone: "b" },
    ],
    biggerFirst([
      { n: a, tone: "a" },
      { n: b, tone: "b" },
    ]),
    { restWhole: makeTen },
  );

// ---------------------------------------------------------------------------
// PutTogetherPicture — Unit 4: two parts make a total (+ "Move one over")
// ---------------------------------------------------------------------------

export interface MoveOne {
  id: number;
  /** The parts before the move. */
  fromGreen: number;
  fromOrange: number;
}

/**
 * `move` / `onMoveDone`: Unit 2/4 "Move one over" (optional). `playing` (+
 * keepEnd, onFinished, startAt, compact; ExploreCarousel or a "Now you try"
 * play-once, MG2 Watch plan 2026-12-03): the join plays once at Explore pace
 * and holds (JoinLoop's carousel play) instead of looping.
 */
export function PutTogetherPicture({
  green,
  orange,
  move = null,
  onMoveDone,
  playing,
  keepEnd,
  onFinished,
  startAt,
  compact,
}: { green: number; orange: number; move?: MoveOne | null; onMoveDone?: () => void } & ExplorePlay) {
  if (move) return <MoveScene key={move.id} move={move} green={green} orange={orange} onDone={onMoveDone ?? (() => undefined)} />;
  const parts: JoinPart[] = [
    { n: green, tone: "a" },
    { n: orange, tone: "b" },
  ];
  const order = biggerFirst(parts);
  const total = green + orange;
  return (
    <JoinLoop
      key={`${green}-${orange}`}
      parts={parts}
      order={order}
      tags={["Part", "Part"]}
      dashed={order[0] === 0 ? [false, true] : [true, false]}
      intro={<>Put the two parts together.</>}
      outro={
        <>
          <C tone="a">{green}</C> + <C tone="b">{orange}</C> = <C tone="c">{total}</C>. The total is {total}.
        </>
      }
      playing={playing}
      keepEnd={keepEnd}
      onFinished={onFinished}
      startAt={startAt}
      compact={compact}
      bigCell={compact ? 22 : undefined}
      partCell={compact ? 13 : undefined}
    />
  );
}

/** Before → action → after of "Move one to orange / green": one counter hops between the Part boxes; the Total stays. */
function MoveScene({ move, green, orange, onDone }: { move: MoveOne; green: number; orange: number; onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const toOrange = orange > move.fromOrange;
  const total = green + orange;
  // -1 / 0 = before, 1 = after (the hop); then hold and go back to the loop.
  const i = useSteps({ count: 2, waitOf: (k) => (k === 0 ? 500 : 1300), playing: true, onFinished: onDone, lead: 150, endHold: 1700, reduceJump: true });
  const after = i >= 1;
  const g = after ? green : move.fromGreen;
  const o = after ? orange : move.fromOrange;
  const roomG = roomFor(Math.max(green, move.fromGreen));
  const roomO = roomFor(Math.max(orange, move.fromOrange));
  const greenCells: Cell[] = after && !toOrange ? [...rep(g - 1, { tone: "a" }), { tone: "a" }] : after ? [...rep(g, { tone: "a" }), { dash: true, dashTone: "a" }] : rep(g, { tone: "a" });
  const orangeCells: Cell[] = after && toOrange ? rep(o, { tone: "b" }) : after ? [...rep(o, { tone: "b" }), { dash: true, dashTone: "b" }] : rep(o, { tone: "b" });
  // The Total keeps the order the loop just drew (the bigger part first), so
  // only the one counter at the border changes group: it pops in its new color.
  const orangeFirst = move.fromOrange > move.fromGreen;
  const target: Cell[] = orangeFirst ? [...rep(o, { tone: "b" }), ...rep(g, { tone: "a" })] : [...rep(g, { tone: "a" }), ...rep(o, { tone: "b" })];
  if (after) {
    const border = orangeFirst ? (toOrange ? o - 1 : o) : toOrange ? g : g - 1;
    target[border] = { ...target[border], pop: true };
  }
  const hops: Hop[] | undefined = after
    ? toOrange
      ? [{ from: cellSel("p0", g), to: cellSel("p1", o - 1), tint: TONE.a }]
      : [{ from: cellSel("p1", o), to: cellSel("p0", g - 1), tint: TONE.b }]
    : undefined;
  useHops(stageRef, hops, after);

  return (
    <JoinView
      stageRef={stageRef}
      equation={
        <Equation
          terms={[{ n: g, tone: "a", found: after }, "+", { n: o, tone: "b", found: after }, "=", { n: total, tone: "c" }]}
        />
      }
      parts={[
        { n: g, tone: "a", tag: "Part", dashed: toOrange, cells: greenCells, room: roomG },
        { n: o, tone: "b", tag: "Part", dashed: !toOrange, cells: orangeCells, room: roomO },
      ]}
      target={target}
      total={total}
      solved
      ten={false}
      say={
        after ? (
          <>
            <C tone="a">{g}</C> + <C tone="b">{o}</C> = <C tone="c">{total}</C>. The total stays the same.
          </>
        ) : (
          <>Move one to {toOrange ? <C tone="b">orange</C> : <C tone="a">green</C>}.</>
        )
      }
    />
  );
}

// ---------------------------------------------------------------------------
// Part missing — one model everywhere (C1-07)
// ---------------------------------------------------------------------------

/**
 * Part missing: total − part, acted out in the Total frame (purple); the
 * known part turns green with an ✕, the rest turns orange and fills the
 * missing Part box. By the efficient way (C1-02, logic.takeAwayWay):
 *   - take away 1–3: cross them out one at a time, counting back;
 *   - the part is at least the rest ("up"): cross out the part at once,
 *     then count the rest 1, 2, 3 …;
 *   - past 10, the part crosses the ten ("down", C2-01): cross out the ones
 *     ("10!"), then count back the rest of the part one at a time;
 *   - 10 or more left: keep the ten (the part is crossed out of the ones),
 *     then count on from 10.
 */
export function partMissingSteps(total: number, part: number): MissingStep[] {
  const r = total - part;
  const way = takeAwayWay(total, part);
  const steps: MissingStep[] = [];
  const fillAll = (last: boolean): Cell[] => Array.from({ length: r }, (_, j) => ({ tone: "b" as Tone, t: j === r - 1 ? r : undefined, pop: last }));
  const restHops = (fromAt: (j: number) => number): Hop[] => Array.from({ length: r }, (_, j) => ({ from: cellSel("act", fromAt(j)), to: cellSel("miss", j), delay: j * 35 }));
  const solvedSay = (
    <>
      That is <C tone="b">{r}</C>. The part is <C tone="b">{r}</C>.
    </>
  );
  steps.push({ cells: rep(total, { tone: "c" }), num: "?", say: <>Start at the total: <C tone="c">{total}</C>.</>, wait: 1500 });

  if (way === "back" || way === "zero" || way === "down") {
    // Count back: the part is the LAST counters; cross them out one at a time.
    // "down": the ones go first, all at once, to get to 10 ("10!"); then count back the rest.
    const ones = way === "down" ? total - 10 : 0;
    if (ones > 0) {
      steps.push({
        cells: [...rep(10, { tone: "c" }), ...rep(ones, { tone: "a", cross: true, pop: true })],
        num: "?",
        say: (
          <>
            Take away <C tone="a">{ones}</C>. 10!
          </>
        ),
        wait: 1300,
      });
    }
    for (let j = ones + 1; j <= part; j++) {
      steps.push({
        cells: [...rep(total - j, { tone: "c" }), ...Array.from({ length: j }, (_, k) => ({ tone: "a" as Tone, cross: true, pop: k === 0 }))],
        num: "?",
        say: (
          <>
            {ones > 0 ? 10 : <C tone="c">{total}</C>} … {list(nums(ones > 0 ? 10 : total, j - ones, -1))}
          </>
        ),
      });
    }
    const cells: Cell[] = [...Array.from({ length: r }, (_, j) => ({ tone: "b" as Tone, t: j === r - 1 ? r : undefined })), ...rep(part, { tone: "a", cross: true })];
    steps.push({ cells, num: r, fill: fillAll(true), hops: restHops((j) => j), say: solvedSay, solved: true, wait: 2500 });
    return steps;
  }

  if (way === "up" || way === "all") {
    // The part is the FIRST counters: cross it out at once, then count on from it.
    const crossed = rep(part, { tone: "a", cross: true });
    steps.push({ cells: [...rep(part, { tone: "a", cross: true, pop: true }), ...rep(r, { tone: "c" })], num: "?", say: <>Take away <C tone="a">{part}</C>.</>, wait: 1300 });
    for (let j = 1; j <= r; j++) {
      const counted: Cell[] = Array.from({ length: j }, (_, k) => ({ tone: "b" as Tone, t: k + 1, pop: k === j - 1 }));
      steps.push({
        cells: [...crossed, ...counted, ...rep(r - j, { tone: "c" })],
        num: "?",
        fill: counted.map((c) => ({ ...c })),
        hops: [{ from: cellSel("act", part + j - 1), to: cellSel("miss", j - 1) }],
        say: <>Count the rest: <C tone="b">{list(nums(0, j))}</C></>,
      });
    }
    const done: Cell[] = Array.from({ length: r }, (_, k) => ({ tone: "b" as Tone, t: k + 1 }));
    steps.push({ cells: [...crossed, ...done], num: r, fill: done, say: solvedSay, solved: true, wait: 2500 });
    return steps;
  }

  // Keep the ten: the part is crossed out of the ones (the LAST counters), the rest counted on from 10.
  const crossedEnd = rep(part, { tone: "a", cross: true });
  const ones = r - 10;
  steps.push({ cells: [...rep(r, { tone: "c" }), ...rep(part, { tone: "a", cross: true, pop: true })], num: "?", say: <>Take away <C tone="a">{part}</C>.</>, wait: 1300 });
  const tenCells: Cell[] = Array.from({ length: 10 }, (_, k) => ({ tone: "b" as Tone, t: k === 9 ? 10 : undefined, pop: k === 9 }));
  steps.push({ cells: [...tenCells, ...rep(ones, { tone: "c" }), ...crossedEnd], num: "?", say: <>Keep the ten: <C tone="b">10</C>.</>, wait: 1300 });
  for (let j = 1; j <= ones; j++) {
    steps.push({
      cells: [...tenCells.map((c) => ({ ...c, pop: false })), ...Array.from({ length: j }, (_, k) => ({ tone: "b" as Tone, t: 11 + k, pop: k === j - 1 })), ...rep(ones - j, { tone: "c" }), ...crossedEnd],
      num: "?",
      say: (
        <>
          10 … <C tone="b">{list(nums(10, j))}</C>
        </>
      ),
    });
  }
  const restCells: Cell[] = Array.from({ length: r }, (_, k) => ({ tone: "b" as Tone, t: k === 9 ? 10 : k >= 10 ? k + 1 : undefined }));
  steps.push({ cells: [...restCells, ...crossedEnd], num: r, fill: fillAll(true), hops: restHops((j) => j), say: solvedSay, solved: true, wait: 2500 });
  return steps;
}

/** Show me hold time for a part-missing picture. */
export const partMissingMs = (total: number, part: number) => playMs(partMissingSteps(total, part).map((s) => s.wait ?? 1000), 900);

/**
 * Part missing as Part + Part = Total boxes (the Explore layout): the known
 * part (green), the missing part (orange, "?"), the Total acting it out.
 * `run`: "once" plays it (CFU show-it / Show me), "end" shows the after
 * state, "start" the before state. Explore drives MissingBoxesPlayer itself.
 */
/**
 * `playing` (+ keepEnd, onFinished, startAt; ExploreCarousel, MG2 Watch plan
 * 2026-12-03): overrides `run` — the before state until playing, then one
 * pass at Explore pace (not SHOW_SPEED), the after state holds, onFinished().
 */
export function PartMissingPlayer({
  total,
  part,
  run = "loop",
  compact,
  playing,
  keepEnd,
  onFinished,
  startAt,
  fit,
}: { total: number; part: number; run?: Run; fit?: boolean } & ExplorePlay) {
  const steps = partMissingSteps(total, part);
  const reduce = reducedMotion();
  const explore = playing !== undefined;
  const at = explore ? undefined : run === "end" || (run === "once" && reduce) ? steps.length - 1 : run === "start" ? 0 : undefined;
  return (
    <MissingBoxesPlayer
      boxes={[
        { key: "known", tone: "a", tag: "Part", value: part },
        { key: "missing", tone: "b", tag: "Part", value: total - part },
        { key: "total", tone: "c", tag: "Total", value: total },
      ]}
      signs={["+", "="]}
      missing="missing"
      actIn="total"
      steps={steps}
      room={roomFor(total)}
      equation={(solved) => <Equation terms={[{ n: part, tone: "a" }, "+", { n: total - part, tone: "b", unknown: !solved, found: solved }, "=", { n: total, tone: "c" }]} />}
      playing={explore ? !!playing : run === "once"}
      fast={!explore}
      keepEnd={explore ? keepEnd : true}
      at={at}
      onFinished={(explore && onFinished) || (() => undefined)}
      startAt={explore ? startAt : undefined}
      groupLabel="Two parts and the total"
      boxWidth={compact ? 84 : 110}
      cellSize={compact ? 13 : undefined}
      gap={compact ? 6 : undefined}
      fit={fit}
    />
  );
}

// ---------------------------------------------------------------------------
// CountUpTo — "To take away, you can add" (12 − 8)
// ---------------------------------------------------------------------------

const countUpWaits = (k: number) => [1500, ...Array.from({ length: k }, () => 1000), 3000];
/** Show me hold time for CountUpTo. */
export const countUpMs = (total: number, part: number) => playMs(countUpWaits(total - part));

/**
 * total − part: start at the part (green), count on to the total with
 * numbered orange counters 1, 2, 3 … `form` writes the equation:
 * "sub" 12 − 8 = ?, "add" 8 + ? = 12, "takeBox" 12 − ? = 8.
 */
/** `playing` (+ keepEnd, onFinished, startAt): Explore carousel play mode (ExplorePlay); overrides `run`. `compact`: smaller boxes for a pair column. */
export function CountUpTo({
  total,
  part,
  run = "loop",
  form = "sub",
  playing,
  keepEnd,
  onFinished,
  startAt,
  compact,
}: { total: number; part: number; run?: Run; form?: "sub" | "add" | "takeBox" } & ExplorePlay) {
  const k = total - part;
  const waits = countUpWaits(k);
  // 0 = the start; 1..k = counted on; k + 1 = the answer.
  const last = k + 1;
  const i = useRun({ count: last + 1, run, waitOf: (q) => waits[q], playing, keepEnd, onFinished, startAt });
  const h = Math.min(Math.max(i, 0), k);
  const solved = i >= last;
  const cells: Cell[] = [...rep(part, { tone: "a" }), ...Array.from({ length: k }, (_, j) => (j < h ? { tone: "b" as Tone, t: j + 1, pop: j === h - 1 } : { dash: true, dashTone: "b" as Tone }))];
  const unknown: EqTerm = { n: k, tone: "b", unknown: !solved, found: solved };
  const terms: EqTerm[] =
    form === "add"
      ? [{ n: part, tone: "a" }, "+", unknown, "=", { n: total, tone: "c" }]
      : form === "takeBox"
        ? [{ n: total, tone: "c" }, "−", unknown, "=", { n: part, tone: "a" }]
        : [{ n: total, tone: "c" }, "−", { n: part, tone: "a" }, "=", unknown];
  const doneSay =
    form === "add" ? (
      <>
        <C tone="a">{part}</C> + <C tone="b">{k}</C> = <C tone="c">{total}</C>.
      </>
    ) : form === "takeBox" ? (
      <>
        <C tone="c">{total}</C> − <C tone="b">{k}</C> = <C tone="a">{part}</C>.
      </>
    ) : (
      <>
        <C tone="c">{total}</C> − <C tone="a">{part}</C> = <C tone="b">{k}</C>.
      </>
    );
  return (
    <div>
      <Equation terms={terms} />
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", paddingTop: 20 }}>
        <RoleBox tone="a" tag="Start" minWidth={compact ? 120 : 150}>
          <Cells cells={cells} total={roomFor(total)} size={compact ? 20 : 28} column />
          <Big color={h > 0 ? TONE.c : TONE.a}>{part + h}</Big>
        </RoleBox>
        <RoleBox tone="b" tag="How many more?" dashed={!solved} minWidth={compact ? 100 : 120}>
          <div style={{ fontSize: 52, fontWeight: 900, color: solved ? TONE.b : GREY, minHeight: 70, display: "grid", placeItems: "center" }}>
            <span className={solved ? "atf-pop" : undefined}>{solved ? k : h > 0 ? h : "?"}</span>
          </div>
        </RoleBox>
      </div>
      <StepSay style={{ marginTop: 10 }}>
        {solved ? (
          <>
            <C tone="b">{k}</C> more. {doneSay}
          </>
        ) : h === 0 ? (
          <>
            Start at <C tone="a">{part}</C>. Count on to <C tone="c">{total}</C>.
          </>
        ) : (
          <>
            <C tone="a">{part}</C> … <C tone="b">{list(nums(part, h))}</C>
          </>
        )}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TakeAwayPlayer — a − b by counting back (1–3) or keeping the ten (C1-02)
// ---------------------------------------------------------------------------

interface TakeStep {
  cells: Cell[];
  num: number;
  say: ReactNode;
  wait: number;
  solved?: boolean;
  /** The frame just got to 10 (the "10!" pops). */
  ten?: boolean;
}

function takeAwaySteps(total: number, take: number): TakeStep[] {
  const r = total - take;
  const way = takeAwayWay(total, take);
  const steps: TakeStep[] = [{ cells: rep(total, { tone: "c" }), num: total, say: <>Start at <C tone="c">{total}</C>.</>, wait: 1300 }];
  const crossedEnd = (n: number, popFirst: boolean) => Array.from({ length: n }, (_, k) => ({ tone: "c" as Tone, cross: true, pop: popFirst && k === 0 }));
  if (way === "tens") {
    const ones = r - 10;
    steps.push({ cells: [...rep(r, { tone: "c" }), ...rep(take, { tone: "c", cross: true, pop: true })], num: r, say: <>Take away {take}.</>, wait: 1300 });
    const ten: Cell[] = Array.from({ length: 10 }, (_, k) => ({ tone: "c" as Tone, t: k === 9 ? 10 : undefined, pop: k === 9 }));
    steps.push({ cells: [...ten, ...rep(ones, { tone: "c" }), ...crossedEnd(take, false)], num: 10, say: <>Keep the ten: 10.</>, wait: 1300 });
    for (let j = 1; j <= ones; j++) {
      steps.push({
        cells: [...ten.map((c) => ({ ...c, pop: false })), ...Array.from({ length: j }, (_, k) => ({ tone: "c" as Tone, t: 11 + k, pop: k === j - 1 })), ...rep(ones - j, { tone: "c" }), ...crossedEnd(take, false)],
        num: 10 + j,
        say: <>10 … {list(nums(10, j))}</>,
        wait: 1000,
      });
    }
  } else if (way === "down") {
    // Get to 10 first (C2-01): the ones go all at once ("10!"), then count back the rest from 10.
    const ones = total - 10;
    steps.push({ cells: [...rep(10, { tone: "c" }), ...crossedEnd(ones, false).map((c) => ({ ...c, pop: true }))], num: 10, say: <>Take away {ones}. 10!</>, wait: 1300, ten: true });
    for (let j = 1; j <= take - ones; j++) {
      steps.push({ cells: [...rep(10 - j, { tone: "c" }), ...crossedEnd(ones + j, true)], num: 10 - j, say: <>10 … {list(nums(10, j, -1))}</>, wait: 1000 });
    }
  } else if (way === "all") {
    // Take them all away at once: nothing is left to count.
    steps.push({ cells: rep(take, { tone: "c", cross: true, pop: true }), num: 0, say: <>Take away all {take}.</>, wait: 1300 });
  } else {
    for (let j = 1; j <= take; j++) {
      steps.push({ cells: [...rep(total - j, { tone: "c" }), ...crossedEnd(j, true)], num: total - j, say: <>{total} … {list(nums(total, j, -1))}</>, wait: 1000 });
    }
  }
  const last = steps[steps.length - 1];
  steps.push({
    cells: last.cells.map((c) => ({ ...c, pop: false })),
    num: r,
    say: (
      <>
        {total} − {take} = <C tone="c">{r}</C>.
      </>
    ),
    wait: 3000,
    solved: true,
  });
  return steps;
}

/** total − take, counted back (take 1–3, or 0), down to 10 first, or by keeping the ten, in one frame. */
export function TakeAwayPlayer({ total, take, run }: { total: number; take: number; run: Run }) {
  const steps = takeAwaySteps(total, take);
  const i = useRun({ count: steps.length, run, waitOf: (k) => steps[k].wait });
  const step = steps[Math.max(0, i)];
  return (
    <div>
      <Equation terms={[{ n: total, tone: "c" }, "−", { n: take, tone: "c" }, "=", { n: total - take, tone: "c", unknown: !step.solved, found: step.solved }]} />
      <div style={{ display: "flex", paddingTop: 20 }}>
        <RoleBox tone="c" tag="Start" minWidth={150} badge={step.ten ? <TenBadge tone="c" /> : null}>
          <Cells cells={step.cells} total={roomFor(total)} size={28} column />
          <Big color={TONE.c}>{step.num}</Big>
        </RoleBox>
      </div>
      <StepSay style={{ marginTop: 10 }}>
        {step.say}
      </StepSay>
    </div>
  );
}

/** Show me / CFU picture for a − b, the way logic.takeAwayHelp says it (count back, count on, down to 10, keep the ten). */
export function TakeAwayHelp({ a, b, run }: { a: number; b: number; run: Run }) {
  return takeAwayWay(a, b) === "up" ? <CountUpTo total={a} part={b} run={run} /> : <TakeAwayPlayer total={a} take={b} run={run} />;
}

/** Show me hold time for TakeAwayHelp. */
export const takeAwayMs = (a: number, b: number) => (takeAwayWay(a, b) === "up" ? countUpMs(a, b) : playMs(takeAwaySteps(a, b).map((s) => s.wait)));

// ---------------------------------------------------------------------------
// CompareLoop — Unit 4 compare: each "Say it" acts out its own unknown (C1-01)
// ---------------------------------------------------------------------------

type CompareRow = { label: string; count: number; tone: Tone };

interface CompareStep {
  shown: [number, number];
  match: boolean;
  matchN?: number;
  ringed?: { row: 0 | 1; from: number; labels: number[] };
  unknownRow?: 0 | 1;
  popRow?: 0 | 1;
  say: ReactNode;
  wait: number;
  solved: boolean;
}

function compareSteps(rows: [CompareRow, CompareRow], mode: "gap" | "more" | "fewer", sayMoreFewer = false): CompareStep[] {
  const [r0, r1] = rows;
  const bigIdx: 0 | 1 = r0.count >= r1.count ? 0 : 1;
  const smallIdx: 0 | 1 = bigIdx === 0 ? 1 : 0;
  const big = rows[bigIdx];
  const small = rows[smallIdx];
  const diff = big.count - small.count;
  const full: [number, number] = [r0.count, r1.count];
  const Name = ({ r }: { r: CompareRow }) => <C tone={r.tone}>{r.label}</C>;
  const out: CompareStep[] = [];
  const withRow = (n: number, row: 0 | 1, other: number): [number, number] => (row === 0 ? [n, other] : [other, n]);

  if (mode === "more" && diff > 0) {
    // Bigger unknown: the smaller row is known; the bigger row grows under it, then the extras count on.
    out.push({ shown: withRow(0, bigIdx, small.count), match: false, unknownRow: bigIdx, say: <><Name r={small} /> has {small.count}. <Name r={big} /> has {diff} more.</>, wait: 1800, solved: false });
    out.push({ shown: withRow(small.count, bigIdx, small.count), match: true, unknownRow: bigIdx, popRow: bigIdx, say: <>Match them up. Start at <C tone={small.tone}>{small.count}</C>.</>, wait: 1300, solved: false });
    for (let k = 1; k <= diff; k++) {
      out.push({
        shown: withRow(small.count + k, bigIdx, small.count),
        match: true,
        unknownRow: bigIdx,
        ringed: { row: bigIdx, from: small.count, labels: nums(small.count, k) },
        say: (
          <>
            <C tone={small.tone}>{small.count}</C> … <C tone={big.tone}>{list(nums(small.count, k))}</C>
          </>
        ),
        wait: 1000,
        solved: false,
      });
    }
    out.push({
      shown: full,
      match: true,
      ringed: { row: bigIdx, from: small.count, labels: nums(small.count, diff) },
      say: (
        <>
          {diff} more. <Name r={big} /> has {big.count}.
        </>
      ),
      wait: 3000,
      solved: true,
    });
    return out;
  }

  if (mode === "fewer" && diff > 0) {
    // Smaller unknown: the bigger row is known; ring its extras, then the smaller row fills under the rest.
    out.push({ shown: withRow(0, smallIdx, big.count), match: false, unknownRow: smallIdx, say: <><Name r={big} /> has {big.count}. <Name r={small} /> has {diff} fewer.</>, wait: 1800, solved: false });
    for (let k = 1; k <= diff; k++) {
      out.push({
        shown: withRow(0, smallIdx, big.count),
        match: false,
        unknownRow: smallIdx,
        ringed: { row: bigIdx, from: small.count, labels: nums(0, k) },
        say: (
          <>
            Count {diff} {extrasWord(diff)}: {list(nums(0, k))}
          </>
        ),
        wait: 1000,
        solved: false,
      });
    }
    const ringed = { row: bigIdx, from: small.count, labels: nums(0, diff) };
    out.push({ shown: full, match: true, unknownRow: smallIdx, popRow: smallIdx, ringed, say: <>Match up the rest.</>, wait: 1500, solved: false });
    out.push({
      shown: full,
      match: true,
      ringed,
      say: (
        <>
          {diff} {extrasWord(diff)}. <Name r={small} /> has {small.count}.
        </>
      ),
      wait: 3000,
      solved: true,
    });
    return out;
  }

  // The gap (and any tie): look, match, count the extras 1, 2, 3 …
  out.push({ shown: full, match: false, say: <>Look at the two rows.</>, wait: 1200, solved: false });
  out.push({ shown: full, match: true, say: <>Match them up.</>, wait: 1300, solved: false });
  for (let k = 1; k <= diff; k++) {
    out.push({ shown: full, match: true, ringed: { row: bigIdx, from: small.count, labels: nums(0, k) }, say: <>Count the {extrasWord(diff)}: {list(nums(0, k))}</>, wait: 1000, solved: false });
  }
  out.push({
    shown: full,
    match: true,
    ringed: diff > 0 ? { row: bigIdx, from: small.count, labels: nums(0, diff) } : undefined,
    say:
      diff === 0 ? (
        <>Same! The gap is 0.</>
      ) : sayMoreFewer ? (
        // Watch Compare tab (MG2 Watch round 2, E2-02 / C2-04): the result in the words its line asks.
        <>
          {diff} {extrasWord(diff)}. <Name r={big} /> has {diff} more. <Name r={small} /> has {diff} fewer.
        </>
      ) : (
        <>
          {diff} {extrasWord(diff)}. The gap is {diff}.
        </>
      ),
    wait: 3000,
    solved: true,
  });
  return out;
}

/** Show me hold time for CompareLoop played once. */
export const compareMs = (rows: [CompareRow, CompareRow], mode: "gap" | "more" | "fewer") => playMs(compareSteps(rows, mode).map((s) => s.wait));

/**
 * Two rows lined up one-to-one (CompareRows). Each "Say it" acts out its own unknown (C1-01):
 *   - gap: match them up, count the extras 1, 2, 3 …; "?" → the gap.
 *   - more (bigger unknown): the smaller row is known; the other row grows
 *     under it, then the extras count on (4, 5, 6 …); "?" → the bigger amount.
 *   - fewer (smaller unknown): the bigger row is known; its extras are
 *     ringed 1, 2, 3 …, the other row fills under the rest; "?" → the smaller amount.
 * `run`: loops in Explore; "once" for CFU show-it / Practice Show me.
 * `sayMoreFewer` (gap mode, opt-in; Unit 4 Watch Compare tab only, MG2 Watch round 2,
 * E2-02 / C2-04): the last caption says "5 extras. Lily has 5 more. Ben has 5 fewer."
 * instead of "The gap is 5." CFU and Show me keep "The gap is 5."
 */
/** `playing` (+ keepEnd, onFinished, startAt): Explore carousel play mode (ExplorePlay); overrides `run`. The rows' SVG already shrinks to its column (`compact` not needed). */
export function CompareLoop({
  rows,
  mode,
  run = "loop",
  scale = 1.6,
  playing,
  keepEnd,
  onFinished,
  startAt,
  sayMoreFewer,
}: { rows: [CompareRow, CompareRow]; mode: "gap" | "more" | "fewer"; run?: Run; scale?: number; sayMoreFewer?: boolean } & ExplorePlay) {
  const steps = compareSteps(rows, mode, sayMoreFewer);
  const i = useRun({ count: steps.length, run, waitOf: (q) => steps[q].wait, playing, keepEnd, onFinished, startAt });
  const step = steps[Math.max(0, i)];
  const [r0, r1] = rows;
  const big = r0.count >= r1.count ? r0 : r1;
  const small = big === r0 ? r1 : r0;
  const diff = big.count - small.count;
  const solved = step.solved;
  const terms: EqTerm[] =
    mode === "more" && diff > 0
      ? [{ n: small.count, tone: small.tone }, "+", { n: diff, tone: big.tone }, "=", { n: big.count, tone: big.tone, unknown: !solved, found: solved }]
      : mode === "fewer" && diff > 0
        ? [{ n: big.count, tone: big.tone }, "−", { n: diff, tone: big.tone }, "=", { n: small.count, tone: small.tone, unknown: !solved, found: solved }]
        : [{ n: big.count, tone: big.tone }, "−", { n: small.count, tone: small.tone }, "=", { n: diff, tone: big.tone, unknown: !solved, found: solved }];
  return (
    <div>
      <Equation terms={terms} />
      <div style={{ paddingTop: 8 }}>
        <CompareRows rows={rows} shown={step.shown} match={step.match} matchN={step.matchN} ringed={step.ringed} unknownRow={step.unknownRow} popRow={step.popRow} scale={scale} />
      </div>
      <StepSay style={{ marginTop: 6 }}>
        {step.say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ThreeNumbersPicture — Unit 5: add the two that make 10 first
// ---------------------------------------------------------------------------

export interface Quantity {
  /** Stays with the number when it moves (its color too). */
  id: string;
  n: number;
  tone: Tone;
}

/**
 * Three numbers join one Total frame. The two that make 10 are tagged
 * "Make 10" and highlighted in the equation; the bigger of them drops in,
 * the other counts on to "10!", then the third counts on (10 … 11, 12).
 * No pair makes 10: the first two are added first, with no "10!".
 * "Move the numbers around": the boxes slide to their new places and the
 * Total stays (`moved` holds the after state first).
 * `first` (CFU / Show me): add these two first (default: the pair, or the first two).
 */
/** `playing` (+ keepEnd, onFinished, startAt, compact): Explore carousel play mode (JoinLoop's carousel play); overrides `run`. */
export function ThreeNumbersPicture({
  items,
  pair,
  moved,
  run = "loop",
  first: firstGiven,
  playing,
  keepEnd,
  onFinished,
  startAt,
  compact,
}: { items: Quantity[]; pair: [number, number] | null; moved: boolean; run?: Run; first?: [number, number] } & ExplorePlay) {
  // Explore play (carousel or play-once) draws at the loop's size; `compact` or a CFU/Show me draws small.
  const big = (playing !== undefined || run === "loop") && !compact;
  const rootRef = useRef<HTMLDivElement>(null);
  const orderKey = items.map((q) => q.id).join("");
  useFlip(rootRef, orderKey);
  const parts: JoinPart[] = items.map((q) => ({ n: q.n, tone: q.tone }));
  const first: number[] = firstGiven ?? pair ?? [0, 1];
  const usePair = !!pair && !firstGiven;
  const third = [0, 1, 2].find((k) => !first.includes(k))!;
  const order = [...biggerFirst(parts, first), third];
  const total = parts.reduce((t, p) => t + p.n, 0);
  const tags = items.map((_, k) => (k === third ? "Then add" : usePair ? "Make 10" : "Add first"));
  const word = (k: number) => <C tone={parts[k].tone}>{parts[k].n}</C>;
  return (
    <div ref={rootRef}>
      <JoinLoop
        key={`${orderKey}-${items.map((q) => q.n).join("-")}-${run}`}
        parts={parts}
        order={order}
        tags={tags}
        dashed={items.map((_, k) => k !== order[0])}
        tenBadge={usePair}
        hi={usePair ? pair : (firstGiven ?? null)}
        flipIds={items.map((q) => q.id)}
        startAfter={moved}
        bigCell={big ? 24 : 15}
        partCell={big ? 16 : 9}
        compact={!big}
        tight={!big}
        run={run}
        playing={playing}
        keepEnd={keepEnd}
        onFinished={onFinished}
        startAt={startAt}
        intro={
          usePair && pair ? (
            <>
              {word(pair[0])} + {word(pair[1])} make 10. Add them first.
            </>
          ) : firstGiven ? (
            <>
              Add {word(first[0])} + {word(first[1])} first.
            </>
          ) : (
            <>No two make 10. Add the first two.</>
          )
        }
        dropSay={<>Start at {word(order[0])}.</>}
        outro={
          <>
            {word(0)} + {word(1)} + {word(2)} = <C tone="c">{total}</C>.
          </>
        }
      />
    </div>
  );
}

/** Show me hold time for ThreeNumbersPicture played once. */
export const threeMs = (nums3: number[], first: [number, number], tenBadge: boolean) => {
  const parts: JoinPart[] = nums3.map((n) => ({ n, tone: "a" }));
  const third = [0, 1, 2].find((k) => !first.includes(k))!;
  return joinMs(parts, [...biggerFirst(parts, first), third], { tenBadge });
};
