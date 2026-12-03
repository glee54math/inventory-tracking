import { useRef, type ReactNode, type RefObject } from "react";
import { Big, C, Equation, GREY, Sign, TONE, type EqTerm } from "./Equation";
import { Cells, RoleBox, TenBadge, cellSel, roomFor, type Cell, type Tone } from "./Frames";
import { list, nums, playMs, useRun, useSteps, type Run } from "./timing";
import { useHops, type Hop } from "./motion";
import { StepSay } from "./voice";

/*
 * Joining pictures (moved here from MG2's JoinAnimations, 2026-12-01,
 * Explore animation plan Step 3, so MK2 Unit 1 can use them; MG2 re-exports
 * them unchanged). K–2 labs.
 *   - JoinLoop: Part boxes + a Total box. The first part in `order` drops
 *     into the Total frame whole, its last counter showing its number; the
 *     others hop in one per second, numbered as you count on; "10!" pops when
 *     the frame fills to ten; then the "?" becomes the total.
 *     `run` ("loop" / "once" / "end" / "start"), or carousel play
 *     (`playing` / `keepEnd` / `onFinished`, ExploreCarousel; added 2026-12-01).
 *   - joinActions / partCells / JoinView: the steps and layout every joining
 *     picture shares (MG2's count-on, equal-sides and put-together pictures).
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

export function JoinView({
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
  dots,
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
  /** Round dots in boxes (the K labs' ten-frame look; Cells `dots`). */
  dots?: boolean;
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
                <Cells slot={`p${k}`} cells={p.cells} total={p.room ?? roomFor(p.n)} size={partCell} column dots={dots} />
                <Big color={TONE[p.tone]}>{p.n}</Big>
              </RoleBox>
            </div>
            <Sign>{k < parts.length - 1 ? "+" : "="}</Sign>
          </div>
        ))}
        <RoleBox tone="c" tag={totalTag} missing={!solved} solved={solved} badge={ten ? <TenBadge tone="c" /> : null} minWidth={compact ? 120 : 150}>
          <Cells slot="t" cells={target} total={roomFor(total)} size={bigCell} column dots={dots} />
          <Big color={solved ? TONE.c : GREY}>{solved ? total : "?"}</Big>
        </RoleBox>
      </div>
      <StepSay style={{ marginTop: 10 }}>
        {say}
      </StepSay>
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
  totalTag,
  dots,
  playing,
  keepEnd,
  onFinished,
  startAt,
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
  /** The Total box's tag (default "Total"; MK2 says "In all", anim review E1-07). */
  totalTag?: string;
  /** Round dots in boxes (the K labs' ten-frame look, anim review C1-12). */
  dots?: boolean;
  /**
   * Carousel play (ExploreCarousel, 2026-12-01): with `onFinished`, the
   * picture waits on its before step until `playing`, plays once, holds the
   * after step and calls `onFinished`; `run` is ignored. `playing` given
   * without `onFinished` (a "Now you try" play-once, MG2 2026-12-03) is the
   * same play. `startAt`: a "Look here" play starts at that step.
   */
  playing?: boolean;
  keepEnd?: boolean;
  onFinished?: () => void;
  startAt?: number;
}) {
  const total = parts.reduce((s, p) => s + p.n, 0);
  const stageRef = useRef<HTMLDivElement>(null);
  const steps = joinSteps(parts, order, tenBadge, restWhole);
  const carousel = !!onFinished || playing !== undefined;
  // Both hooks always run; only one is live (a "start" run and a stopped play never tick).
  const ran = useRun({ count: steps.length, run: carousel ? "start" : run, waitOf: (k) => steps[k].wait, initial: startAfter ? steps.length - 1 : 0 });
  const played = useSteps({ count: steps.length, waitOf: (k) => steps[k].wait, playing: carousel && !!playing, onFinished, keepEnd, reduceJump: true, startAt });
  const i = carousel ? played : ran;
  const step = steps[Math.max(0, i)];
  useHops(stageRef, carousel ? (i > 0 ? step.hops : undefined) : run === "end" || run === "start" ? undefined : step.hops, i);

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
      totalTag={totalTag}
      dots={dots}
    />
  );
}

