import { useRef, type ReactNode } from "react";
import { palette } from "../../../shared/lib/palette";
import type { Tone } from "./TenFrame";
import { Big, C, Cells, Equation, GREY, RoleBox, TONE, cellSel, list, nums, playMs, roomFor, StepSay, useHops, useRun, useSteps, type Cell, type EqTerm, type Hop, type Run } from "./AnimKit";
import { ShrinkToFit } from "../../../shared/anim/FitWidth";

/** `fit`: the row shrinks to the column instead of wrapping (C1-14). */
const Fit = ({ on, children }: { on: boolean; children: ReactNode }) => (on ? <ShrinkToFit>{children}</ShrinkToFit> : <>{children}</>);
import { biggerFirst, joinActions, partCells, type JoinPart, type JoinStep } from "./JoinAnimations";

/*
 * MG2 Unit 6 "Equal Sign" picture: is the first side the same as the other side?
 * Source: MG2 u456 redesign brief (2026-11-26) + round-1 fixes. Scope: K–1 band.
 *   - "First side" (green) and "Other side" (orange) boxes (E1-12: the unit's
 *     words). Each side's two numbers join one frame: the bigger drops in
 *     whole, the other counts on.
 *   - Then the two frames are compared spot for spot (ten frames line up one
 *     to one): the same → the sign pops a green "=" and "Same!"; not the
 *     same → the extras on the bigger side are ringed and the sign is "≠".
 *   - Box mode ("Find it"): "6 + 3 = 5 + ?". The first side joins, then the 5
 *     drops in whole and numbered counters 1, 2, 3, 4 hop out of the box
 *     until the sides match; the "?" becomes 4. Plays once, can replay.
 *   - `hideZero` (u456 C1-15): a side with one number ("8 = 8") draws one
 *     frame, and the equation leaves out "+ 0". When BOTH sides are one
 *     number (C2-03: "no adding needed"), there is no join at all: before =
 *     the two full frames, action = the "=" turns green "Same!", after =
 *     "9 is the same as 9".
 *   - `compact` (C2-04): smaller frames, so it fits a CFU card on one line.
 *   - `run` (C1-03): "loop" (Explore), "once" (CFU show-it), "end".
 * Normal mode loops on its own; with reduced motion it shows the after state.
 */

const FRAME = 22;
const MINI = 12;

interface SideStep {
  left: number[];
  right: number[];
  L: Cell[];
  R: Cell[];
  hops: Hop[];
  say: ReactNode;
  wait: number;
  /** How many counters came out of the box so far (box mode). */
  boxed: number;
  done: boolean;
}

/** Both sides are one number ("9 = 9"): nothing to add (C2-03). */
const singles = (a: number, b: number, c: number, d: number, box: boolean, hideZero: boolean) => hideZero && !box && (a === 0 || b === 0) && (c === 0 || d === 0);

function sideSteps(a: number, b: number, c: number, d: number, box: boolean, hideZero: boolean): SideStep[] {
  const L = a + b;
  const R = c + d;
  const same = L === R;
  if (singles(a, b, c, d, box, hideZero)) {
    // No adding needed: the two frames are full from the start; only the sign acts.
    const lCells: Cell[] = Array.from({ length: L }, () => ({ tone: "a" as Tone }));
    const rCells: Cell[] = Array.from({ length: R }, () => ({ tone: "b" as Tone }));
    const ringFrom1 = Math.min(L, R);
    const ring1 = (cells: Cell[]) => cells.map((x, k) => (k >= ringFrom1 ? { ...x, ring: true } : x));
    return [
      { left: [0, 0], right: [0, 0], L: lCells, R: rCells, hops: [], say: <>Look at both sides.</>, wait: 1500, boxed: 0, done: false },
      { left: [0, 0], right: [0, 0], L: ring1(lCells), R: ring1(rCells), hops: [], say: same ? <>Same!</> : <>Not the same.</>, wait: 1500, boxed: 0, done: true },
      {
        left: [0, 0],
        right: [0, 0],
        L: ring1(lCells),
        R: ring1(rCells),
        hops: [],
        say: same ? (
          <>
            <C tone="a">{L}</C> is the same as <C tone="b">{R}</C>.
          </>
        ) : (
          <>
            <C tone="a">{L}</C> is not the same as <C tone="b">{R}</C>.
          </>
        ),
        wait: 3000,
        boxed: 0,
        done: true,
      },
    ];
  }
  const lParts: JoinPart[] = [
    { n: a, tone: "a" },
    { n: b, tone: "a" },
  ];
  const rParts: JoinPart[] = [
    { n: c, tone: "b" },
    { n: d, tone: box ? "c" : "b" },
  ];
  const steps: SideStep[] = [];
  const say0 = box ? <>What number makes both sides the same?</> : <>Is the first side the same as the other side?</>;
  steps.push({ left: [a, b], right: [c, d], L: [], R: [], hops: [], say: say0, wait: 1500, boxed: 0, done: false });
  const startSay = (side: string, p: JoinPart, single: boolean) =>
    single ? (
      <>
        {side}: <C tone={p.tone}>{p.n}</C>.
      </>
    ) : (
      <>
        {side}: start at <C tone={p.tone}>{p.n}</C>.
      </>
    );
  const countSay = (st: JoinStep, first: JoinPart, tone: Tone) => (
    <>
      {st.from === first.n && first.n > 0 ? <C tone={first.tone}>{st.from}</C> : st.from} … <C tone={tone}>{list(nums(st.from, st.count - st.from))}</C>
    </>
  );
  const lSingle = hideZero && (a === 0 || b === 0);
  const rSingle = hideZero && (c === 0 || d === 0);
  const lOrder = biggerFirst(lParts);
  const lSteps = joinActions(lParts, lOrder, (k) => `L${k}`, "L", false);
  for (const st of lSteps) {
    steps.push({ left: st.left, right: [c, d], L: st.target, R: [], hops: st.hops, say: st.kind === "drop" ? startSay("First side", lParts[st.part], lSingle) : countSay(st, lParts[lOrder[0]], "a"), wait: st.wait, boxed: 0, done: false });
  }
  const Lcells = lSteps.length ? lSteps[lSteps.length - 1].target : [];
  const lLeft = [0, 0];
  if (!box) {
    const rOrder = biggerFirst(rParts);
    for (const st of joinActions(rParts, rOrder, (k) => `R${k}`, "R", false)) {
      steps.push({ left: lLeft, right: st.left, L: Lcells, R: st.target, hops: st.hops, say: st.kind === "drop" ? startSay("Other side", rParts[st.part], rSingle) : countSay(st, rParts[rOrder[0]], "b"), wait: st.wait, boxed: 0, done: false });
    }
  } else {
    // The 5 drops in whole; then counters come out of the box one at a time (1, 2, 3, 4) until the sides match.
    const rc: Cell[] = Array.from({ length: c }, (_, j) => ({ tone: "b" as Tone, t: j === c - 1 ? c : undefined }));
    if (c > 0) {
      steps.push({ left: lLeft, right: [0, d], L: Lcells, R: rc, hops: Array.from({ length: c }, (_, j) => ({ from: cellSel("R0", j), to: cellSel("R", j), delay: j * 35 })), say: startSay("Other side", rParts[0], false), wait: 1300, boxed: 0, done: false });
    }
    for (let j = 1; j <= d; j++) {
      steps.push({
        left: lLeft,
        right: [0, d],
        L: Lcells,
        R: [...rc, ...nums(0, j).map((t) => ({ tone: "c" as Tone, t }))],
        hops: [{ from: '[data-slot="R1"]', to: cellSel("R", c + j - 1) }],
        // C1-05: the caption counts the numbered ones (1, 2, 3 …), not 5 … 6, 7, 8 ("count up" is avoided: the lab says "count on").
        say: <>Count them: <C tone="c">{list(nums(0, j))}</C></>,
        wait: 1000,
        boxed: j,
        done: false,
      });
    }
  }
  // Compare: the frames line up spot for spot; extras on the bigger side are ringed.
  const ringFrom = Math.min(L, R);
  const ring = (cells: Cell[], n: number) => (n > ringFrom ? cells.map((x, k) => (k >= ringFrom ? { ...x, ring: true } : x)) : cells);
  const finalR = steps[steps.length - 1].R;
  steps.push({
    left: lLeft,
    right: box ? [0, d] : [0, 0],
    L: ring(Lcells, L),
    R: ring(finalR, R),
    hops: [],
    say: same ? (
      box ? (
        <>
          <C tone="c">{d}</C> in the box. Same! Both are {L}.
        </>
      ) : (
        <>Same! Both sides are {L}.</>
      )
    ) : (
      <>
        Not the same. {L} is not {R}.
      </>
    ),
    wait: 3000,
    boxed: d,
    done: true,
  });
  return steps;
}

/** Show me / CFU hold time for TwoSides played once. */
export const twoSidesMs = (a: number, b: number, c: number, d: number, box = false, hideZero = false) => playMs(sideSteps(a, b, c, d, box, hideZero).map((s) => s.wait));

export function TwoSides({
  a,
  b,
  c,
  d,
  box,
  playing,
  onFinished,
  run,
  hideZero = false,
  compact = false,
  keepEnd,
  startAt,
  fit = false,
}: {
  a: number;
  b: number;
  c: number;
  /** The fourth number (box mode: the number hidden in the box). */
  d: number;
  box: boolean;
  /** Box mode in Explore: Find it is playing. */
  playing?: boolean;
  onFinished?: () => void;
  /** CFU show-it: "once" plays it one time, "end" shows the after state. Unset: Explore (loop, or box mode's Find it). */
  run?: Run;
  /** A side with one number draws one frame, and the equation leaves out "+ 0". */
  hideZero?: boolean;
  /** Smaller frames for a CFU card (C2-04) or a side-by-side pair column. */
  compact?: boolean;
  /**
   * Explore carousel play (MG2 Watch plan, 2026-12-03): with `playing` AND
   * `keepEnd` given (the carousel always passes both), either mode — the plain
   * "Same on both sides?" or box "Find it" — shows its before picture until
   * playing, plays once at Explore pace, holds the after picture ~2.2 s, then
   * onFinished(). Without `keepEnd`, box mode's old Find it (hold at once) and
   * the plain loop work as before.
   */
  keepEnd?: boolean;
  /** Explore carousel: a "Look here" play starts at this step. */
  startAt?: number;
  /** A side of a side-by-side pair (Watch round 1, C1-14): one row, shrunk to the column, never wrapped. */
  fit?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const L = a + b;
  const R = c + d;
  const same = L === R;
  const lParts: JoinPart[] = [
    { n: a, tone: "a" },
    { n: b, tone: "a" },
  ];
  const rParts: JoinPart[] = [
    { n: c, tone: "b" },
    { n: d, tone: box ? "c" : "b" },
  ];
  const steps = sideSteps(a, b, c, d, box, hideZero);
  const single = singles(a, b, c, d, box, hideZero);
  const frame = compact ? 15 : FRAME;
  const mini = compact ? 9 : MINI;
  const count = steps.length;
  const waitOf = (k: number) => steps[k].wait;
  // Carousel play (either mode), see `keepEnd`. Else Explore box mode: Find it (Play once, can replay). Otherwise the loop, or a CFU's `run`.
  const carousel = run === undefined && playing !== undefined && keepEnd !== undefined;
  const findIt = box && run === undefined && !carousel;
  const iBox = useSteps({ count, waitOf, playing: findIt && !!playing, onFinished, keepEnd: true, reduceJump: true, lead: 300, endHold: 0 });
  const iRun = useRun({ count, waitOf, run: run ?? (box ? "start" : "loop"), playing: carousel ? playing : undefined, keepEnd, onFinished, startAt });
  const i = findIt ? iBox : iRun;
  const step = steps[Math.max(0, i)];
  useHops(stageRef, run === "end" ? undefined : step.hops, i);
  const done = step.done;

  // The sign between the sides: "?" until compared; then a green "=" or "≠".
  const signColor = same ? palette.good : palette.bad;
  const signTerm: EqTerm = box ? { sign: "=", color: done ? palette.good : undefined, found: done } : done ? { sign: same ? "=" : "≠", color: signColor, found: true } : { sign: "=", unknown: true };
  const side = (p: JoinPart, q: EqTerm, qn: number): EqTerm[] => (hideZero && qn === 0 ? [{ n: p.n, tone: p.tone }] : hideZero && p.n === 0 ? [q] : [{ n: p.n, tone: p.tone }, "+", q]);
  const dTerm: EqTerm = box ? { n: d, tone: "c", unknown: !done, found: done } : { n: d, tone: "b" };
  const terms: EqTerm[] = [...side(lParts[0], { n: b, tone: "a" }, b), signTerm, ...side(rParts[0], dTerm, d)];
  const saySide = (x: number, y: number) => (hideZero && y === 0 ? `${x}` : hideZero && x === 0 ? `${y}` : `${x} plus ${y}`);
  const label = box ? `${a} plus ${b} is the same as ${c} plus ${done ? d : "what number"}` : `Is ${saySide(a, b)} the same as ${saySide(c, d)}?`;

  const minis = (sideKey: "L" | "R", parts: JoinPart[], left: number[]) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 6 }}>
      {parts.map((p, k) =>
        hideZero && p.n === 0 ? null : (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {k > 0 && !(hideZero && parts[0].n === 0) && <span style={{ fontSize: 22, fontWeight: 800, color: palette.muted }}>+</span>}
            {sideKey === "R" && box && k === 1 ? (
              <div
                data-slot="R1"
                className={done ? undefined : "atf-missing"}
                style={{ minWidth: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 10, border: `3px ${done ? "solid" : "dashed"} ${done ? TONE.c : GREY}`, background: "#fffdf7", fontSize: 28, fontWeight: 900, color: done ? TONE.c : GREY }}
              >
                <span className={done ? "atf-pop" : undefined}>{done ? d : step.boxed > 0 ? step.boxed : "?"}</span>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <Cells slot={`${sideKey}${k}`} cells={partCells(p.n, left[k], p.tone)} total={roomFor(p.n)} size={mini} column />
                <div style={{ fontSize: 20, fontWeight: 900, color: TONE[p.tone], lineHeight: 1 }}>{p.n}</div>
              </div>
            )}
          </div>
        ),
      )}
    </div>
  );

  return (
    <div>
      <Equation terms={terms} label={label} />
      <Fit on={fit}>
      <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap: compact ? 8 : 14, flexWrap: fit ? "nowrap" : "wrap", paddingTop: 20 }}>
        <RoleBox tone="a" tag="First side" minWidth={compact ? 120 : 170}>
          {!single && minis("L", lParts, step.left)}
          <Cells slot="L" cells={step.L} total={roomFor(Math.max(L, R))} size={frame} column />
          <Big color={TONE.a}>{step.L.length || done ? step.L.length : "?"}</Big>
        </RoleBox>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: compact ? 56 : 70 }} aria-hidden="true">
          {done || box ? (
            <span className={done ? "atf-pop" : undefined} style={{ fontSize: 56, fontWeight: 900, lineHeight: 1, color: done ? (box || same ? palette.good : palette.bad) : palette.muted }}>
              {box || same ? "=" : "≠"}
            </span>
          ) : (
            <span style={{ display: "inline-grid", placeItems: "center", width: 56, height: 56, border: `3px dashed ${GREY}`, borderRadius: 12, fontSize: 34, fontWeight: 900, color: GREY }}>?</span>
          )}
          <span style={{ fontSize: 16, fontWeight: 800, minHeight: 22, color: same ? palette.good : palette.bad }}>{done ? (same ? "Same!" : "Not the same") : ""}</span>
        </div>
        <RoleBox tone="b" tag="Other side" minWidth={compact ? 120 : 170}>
          {!single && minis("R", rParts, step.right)}
          <Cells slot="R" cells={step.R} total={roomFor(Math.max(L, R))} size={frame} column />
          <Big color={TONE.b}>{step.R.length || done ? step.R.length : "?"}</Big>
        </RoleBox>
      </div>
      </Fit>
      <StepSay style={{ marginTop: 10 }}>
        {step.say}
      </StepSay>
    </div>
  );
}
