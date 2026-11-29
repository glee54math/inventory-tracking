import { useRef, type ReactNode, type RefObject } from "react";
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
  Sign,
  TONE,
  TenBadge,
  cellSel,
  list,
  nums,
  playMs,
  reducedMotion,
  rep,
  roomFor,
  sayStyle,
  useFlip,
  useHops,
  useRun,
  useSteps,
  type Cell,
  type EqTerm,
  type Hop,
  type MissingStep,
  type Run,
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

// ---------------------------------------------------------------------------
// The join steps (one function for every joining picture)
// ---------------------------------------------------------------------------

export interface JoinPart {
  n: number;
  tone: Tone;
}

export interface JoinStep {
  kind: "before" | "drop" | "hop" | "rest" | "after";
  /** The counters in the Total frame so far, in their own colors. */
  target: Cell[];
  /** How many counters are still in each part's box. */
  left: number[];
  hops: Hop[];
  count: number;
  /** The frame has filled to ten (the "10!" shows). */
  ten: boolean;
  /** The part moving in this step, and the count it started from. */
  part: number;
  from: number;
  wait: number;
}

/**
 * The action steps that join `parts` into the frame named `slot`: order[0]
 * drops in whole (its last counter shows its number, so you start there),
 * every other part hops in one counter at a time, numbered as you count on.
 * `srcSlot(k)` names part k's own frame (the counters leave from there).
 * `restWhole` (make a ten): once the frame holds 10, the rest of the part
 * drops in whole ("10! 6 more is 16").
 */
export function joinActions(
  parts: JoinPart[],
  order: number[],
  srcSlot: (k: number) => string,
  slot: string,
  tenBadge: boolean,
  base?: { target: Cell[]; count: number; ten: boolean },
  restWhole?: boolean,
): JoinStep[] {
  const left = parts.map((p) => p.n);
  let target: Cell[] = base ? [...base.target] : [];
  let count = base?.count ?? 0;
  let ten = base?.ten ?? false;
  const out: JoinStep[] = [];
  order.forEach((k, idx) => {
    const p = parts[k];
    if (p.n <= 0) return;
    if (idx === 0) {
      const hops = Array.from({ length: p.n }, (_, j) => ({ from: cellSel(srcSlot(k), j), to: cellSel(slot, count + j), delay: j * 35 }));
      target = [...target, ...Array.from({ length: p.n }, (_, j) => ({ tone: p.tone, t: j === p.n - 1 ? count + p.n : undefined }))];
      count += p.n;
      left[k] = 0;
      if (tenBadge && count >= 10) ten = true;
      out.push({ kind: "drop", target, left: [...left], hops, count, ten, part: k, from: count - p.n, wait: 1300 });
      return;
    }
    const from = count;
    for (let j = 0; j < p.n; j++) {
      if (restWhole && count >= 10) {
        // The ten is made: the rest of this part drops in whole.
        const r = left[k];
        const hops = Array.from({ length: r }, (_, q) => ({ from: cellSel(srcSlot(k), q), to: cellSel(slot, count + q), delay: q * 35 }));
        target = [...target, ...Array.from({ length: r }, (_, q) => ({ tone: p.tone, t: q === r - 1 ? count + r : undefined }))];
        const restFrom = count;
        count += r;
        left[k] = 0;
        out.push({ kind: "rest", target, left: [...left], hops, count, ten, part: k, from: restFrom, wait: 1600 });
        break;
      }
      left[k] -= 1;
      count += 1;
      target = [...target, { tone: p.tone, t: count }];
      if (tenBadge && count >= 10) ten = true;
      out.push({ kind: "hop", target, left: [...left], hops: [{ from: cellSel(srcSlot(k), left[k]), to: cellSel(slot, count - 1) }], count, ten, part: k, from, wait: 1000 });
    }
  });
  return out;
}

/** A part's own frame: the counters still there, dashed spots where some left. */
export const partCells = (n: number, left: number, tone: Tone): Cell[] => Array.from({ length: n }, (_, j) => (j < left ? { tone } : { dash: true, dashTone: tone }));

// ---------------------------------------------------------------------------
// JoinView — the layout every joining picture shares
// ---------------------------------------------------------------------------

interface ViewPart {
  n: number;
  tone: Tone;
  tag: ReactNode;
  dashed?: boolean;
  cells: Cell[];
  /** 10 or 20 spots (defaults to fit n). */
  room?: 10 | 20;
  /** A stable id, so the box can slide to a new place (useFlip). */
  flip?: string;
}

function JoinView({
  stageRef,
  equation,
  parts,
  target,
  total,
  solved,
  ten,
  totalTag = "Total",
  say,
  bigCell = 28,
  partCell = 16,
  compact,
  tight,
}: {
  stageRef: RefObject<HTMLDivElement | null>;
  equation: ReactNode;
  parts: ViewPart[];
  target: Cell[];
  total: number;
  solved: boolean;
  ten: boolean;
  totalTag?: string;
  say: ReactNode;
  bigCell?: number;
  partCell?: number;
  /** Narrower boxes, so a CFU card or a Practice picture fits on one line. */
  compact?: boolean;
  /** Less space between the boxes (three parts + a Total in a CFU card, u456 C2-04). */
  tight?: boolean;
}) {
  const gap = tight ? 6 : 12;
  return (
    <div>
      {equation}
      <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap, flexWrap: "wrap", paddingTop: 20, position: "relative" }}>
        {parts.map((p, k) => (
          <div key={p.flip ?? k} style={{ display: "flex", alignItems: "center", gap }}>
            <div data-flip={p.flip}>
              <RoleBox tone={p.tone} tag={p.tag} dashed={p.dashed} minWidth={compact ? 80 : 110}>
                <Cells slot={`p${k}`} cells={p.cells} total={p.room ?? roomFor(p.n)} size={partCell} column />
                <Big color={TONE[p.tone]}>{p.n}</Big>
              </RoleBox>
            </div>
            <Sign>{k < parts.length - 1 ? "+" : "="}</Sign>
          </div>
        ))}
        <RoleBox tone="c" tag={totalTag} missing={!solved} solved={solved} badge={ten ? <TenBadge tone="c" /> : null} minWidth={compact ? 120 : 150}>
          <Cells slot="t" cells={target} total={roomFor(total)} size={bigCell} column />
          <Big color={solved ? TONE.c : GREY}>{solved ? total : "?"}</Big>
        </RoleBox>
      </div>
      <p aria-hidden="true" style={{ ...sayStyle, marginTop: 10 }}>
        {say}
      </p>
    </div>
  );
}

/** The equation of a join: parts in written order, then the total ("?" until found). `totalFirst`: "? = 6 + 5". */
function joinTerms(parts: JoinPart[], total: number, solved: boolean, hi?: number[] | null, totalFirst?: boolean): EqTerm[] {
  const terms: EqTerm[] = [];
  parts.forEach((p, k) => {
    if (k > 0) terms.push("+");
    terms.push({ n: p.n, tone: p.tone, hi: !!hi?.includes(k) });
  });
  const t: EqTerm = { n: total, tone: "c", unknown: !solved, found: solved };
  return totalFirst ? [t, "=", ...terms] : [...terms, "=", t];
}

/** Every step of a join, before → action → after (shared by the picture and its Show me hold time). */
function joinSteps(parts: JoinPart[], order: number[], tenBadge: boolean, restWhole?: boolean): JoinStep[] {
  const actions = joinActions(parts, order, (k) => `p${k}`, "t", tenBadge, undefined, restWhole);
  const before: JoinStep = { kind: "before", target: [], left: parts.map((p) => p.n), hops: [], count: 0, ten: false, part: -1, from: 0, wait: 1500 };
  const after: JoinStep = { ...(actions[actions.length - 1] ?? before), kind: "after", hops: [], wait: 2800 };
  return [before, ...actions, after];
}

/** How long a join takes to play once (Show me's showMeHoldMs). */
export const joinMs = (parts: JoinPart[], order: number[], opts: { tenBadge?: boolean; restWhole?: boolean } = {}) =>
  playMs(joinSteps(parts, order, opts.tenBadge ?? true, opts.restWhole).map((s) => s.wait));

// ---------------------------------------------------------------------------
// JoinLoop — the core picture (on a loop, or played once)
// ---------------------------------------------------------------------------

export function JoinLoop({
  parts,
  order,
  tags,
  dashed,
  tenBadge = true,
  hi,
  intro,
  dropSay,
  outro,
  flipIds,
  startAfter,
  bigCell,
  partCell,
  run = "loop",
  restWhole,
  totalFirst,
  compact,
  tight,
}: {
  parts: JoinPart[];
  /** order[0] drops in whole (the bigger number); the rest count on, in this order. */
  order: number[];
  tags: ReactNode[];
  dashed?: boolean[];
  tenBadge?: boolean;
  /** Parts to highlight in the equation (the pair that makes 10). */
  hi?: number[] | null;
  intro: ReactNode;
  /** What to say when order[0] drops in (default: "Start at the bigger number: 7."). */
  dropSay?: ReactNode;
  outro: ReactNode;
  flipIds?: string[];
  /** Hold the after state first (the boxes just slid; the total stays). */
  startAfter?: boolean;
  bigCell?: number;
  partCell?: number;
  /** "loop" (Explore), "once" (CFU show-it / Show me), "end", "start". */
  run?: Run;
  /** Make a ten: once the frame holds 10, the rest drops in whole. */
  restWhole?: boolean;
  /** Write the equation "? = 6 + 5". */
  totalFirst?: boolean;
  compact?: boolean;
  tight?: boolean;
}) {
  const total = parts.reduce((s, p) => s + p.n, 0);
  const stageRef = useRef<HTMLDivElement>(null);
  const steps = joinSteps(parts, order, tenBadge, restWhole);
  const i = useRun({ count: steps.length, run, waitOf: (k) => steps[k].wait, initial: startAfter ? steps.length - 1 : 0 });
  const step = steps[Math.max(0, i)];
  useHops(stageRef, run === "end" || run === "start" ? undefined : step.hops, i);

  const first = parts[order[0]];
  let say: ReactNode;
  if (step.kind === "before") say = intro;
  else if (step.kind === "after") say = outro;
  else if (step.kind === "drop") {
    // A tie has no bigger number: just "Start at 6."
    const tie = order.slice(1).some((k) => parts[k].n === first.n);
    say = dropSay ?? (tie ? <>Start at <C tone={first.tone}>{first.n}</C>.</> : <>Start at the bigger number: <C tone={first.tone}>{first.n}</C>.</>);
  } else if (step.kind === "rest") {
    const p = parts[step.part];
    say = (
      <>
        10! <C tone={p.tone}>{step.count - step.from}</C> more is {step.count}.
      </>
    );
  } else {
    const p = parts[step.part];
    const fromNode = step.from === first.n && first.n > 0 ? <C tone={first.tone}>{step.from}</C> : <>{step.from}</>;
    say = (
      <>
        {fromNode} … <C tone={p.tone}>{list(nums(step.from, step.count - step.from))}</C>
      </>
    );
  }

  return (
    <JoinView
      stageRef={stageRef}
      equation={<Equation terms={joinTerms(parts, total, step.kind === "after", hi, totalFirst)} />}
      parts={parts.map((p, k) => ({ n: p.n, tone: p.tone, tag: tags[k], dashed: dashed?.[k], cells: partCells(p.n, step.left[k], p.tone), flip: flipIds?.[k] }))}
      target={step.target}
      total={total}
      solved={step.kind === "after"}
      ten={step.ten}
      say={say}
      bigCell={bigCell}
      partCell={partCell}
      compact={compact}
      tight={tight}
    />
  );
}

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

export function PutTogetherPicture({ green, orange, move, onMoveDone }: { green: number; orange: number; move: MoveOne | null; onMoveDone: () => void }) {
  if (move) return <MoveScene key={move.id} move={move} green={green} orange={orange} onDone={onMoveDone} />;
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
export function PartMissingPlayer({ total, part, run, compact }: { total: number; part: number; run: Run; compact?: boolean }) {
  const steps = partMissingSteps(total, part);
  const reduce = reducedMotion();
  const at = run === "end" || (run === "once" && reduce) ? steps.length - 1 : run === "start" ? 0 : undefined;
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
      playing={run === "once"}
      fast
      keepEnd
      at={at}
      onFinished={() => undefined}
      groupLabel="Two parts and the total"
      boxWidth={compact ? 84 : 110}
      cellSize={compact ? 13 : undefined}
      gap={compact ? 6 : undefined}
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
export function CountUpTo({ total, part, run = "loop", form = "sub" }: { total: number; part: number; run?: Run; form?: "sub" | "add" | "takeBox" }) {
  const k = total - part;
  const waits = countUpWaits(k);
  // 0 = the start; 1..k = counted on; k + 1 = the answer.
  const last = k + 1;
  const i = useRun({ count: last + 1, run, waitOf: (q) => waits[q] });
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
        <RoleBox tone="a" tag="Start" minWidth={150}>
          <Cells cells={cells} total={roomFor(total)} size={28} column />
          <Big color={h > 0 ? TONE.c : TONE.a}>{part + h}</Big>
        </RoleBox>
        <RoleBox tone="b" tag="How many more?" dashed={!solved} minWidth={120}>
          <div style={{ fontSize: 52, fontWeight: 900, color: solved ? TONE.b : GREY, minHeight: 70, display: "grid", placeItems: "center" }}>
            <span className={solved ? "atf-pop" : undefined}>{solved ? k : h > 0 ? h : "?"}</span>
          </div>
        </RoleBox>
      </div>
      <p aria-hidden="true" style={{ ...sayStyle, marginTop: 10 }}>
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
      </p>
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
      <p aria-hidden="true" style={{ ...sayStyle, marginTop: 10 }}>
        {step.say}
      </p>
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

function compareSteps(rows: [CompareRow, CompareRow], mode: "gap" | "more" | "fewer"): CompareStep[] {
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
    out.push({ shown: withRow(small.count, bigIdx, small.count), match: true, unknownRow: bigIdx, popRow: bigIdx, say: <>Match them up.</>, wait: 1300, solved: false });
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
    say: diff === 0 ? <>Same! The gap is 0.</> : <>{diff} {extrasWord(diff)}. The gap is {diff}.</>,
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
 */
export function CompareLoop({ rows, mode, run = "loop", scale = 1.6 }: { rows: [CompareRow, CompareRow]; mode: "gap" | "more" | "fewer"; run?: Run; scale?: number }) {
  const steps = compareSteps(rows, mode);
  const i = useRun({ count: steps.length, run, waitOf: (q) => steps[q].wait });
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
      <p aria-hidden="true" style={{ ...sayStyle, marginTop: 6 }}>
        {step.say}
      </p>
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
export function ThreeNumbersPicture({ items, pair, moved, run = "loop", first: firstGiven }: { items: Quantity[]; pair: [number, number] | null; moved: boolean; run?: Run; first?: [number, number] }) {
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
        bigCell={run === "loop" ? 24 : 15}
        partCell={run === "loop" ? 16 : 9}
        compact={run !== "loop"}
        tight={run !== "loop"}
        run={run}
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
