import { useRef, type ReactNode } from "react";
import type { Tone } from "./TenFrame";

/*
 * MG2 animation kit: the pieces every MG2 Explore picture is built from, so
 * Units 2–6 draw the same boxes, frames, equations and hops the same way.
 * Source: MG2 U3 redesign (StoryAnimations), moved here for the U4–U6
 * redesign (cycle "u456", 2026-11-26). Scope: K–1 band (MG2).
 *   - Cells: ten frames drawn as boxes, so counters can carry numbers, ✕s,
 *     dashed empty spots and hops. `slot` names the frame for hops.
 *   - RoleBox: a tagged box (solid = known/kept, dashed = changes/unknown).
 *   - Equation / StoryEquation: the equation above a picture, in the parts'
 *     colors, with a dashed "?" box until the picture finds it.
 *   - useSteps: loop on its own (K–5 core idea) or Play once (carousel).
 *   - useHops: counters fly from one frame to another between two steps.
 *   - useFlip: whole boxes slide to their new places.
 * With prefers-reduced-motion, loops show the after state and hops/slides
 * are skipped.
 */

// The generic pieces live in shared/anim (2026-12-01); re-exported so MG2's imports keep working.
export { TONE, SOFT, GREY, ensureStyle, Equation, Big, Sign, C, sayStyle, type EqTerm } from "../../../shared/anim/Equation";
export { StepSay } from "../../../shared/anim/voice";
import { StepSay } from "../../../shared/anim/voice";
export { reducedMotion, nums, list, useSteps, useRun, playMs, showWait, SHOW_SPEED, SHOW_LEAD, type Run, type ExplorePlay } from "../../../shared/anim/timing";
export { useHops, useFlip, type Hop } from "../../../shared/anim/motion";
import { TONE, GREY, Equation, Big, Sign, type EqTerm } from "../../../shared/anim/Equation";
import { useSteps, showWait, SHOW_LEAD } from "../../../shared/anim/timing";
import { useHops, type Hop } from "../../../shared/anim/motion";
import { ShrinkToFit } from "../../../shared/anim/FitWidth";

// Ten frames as boxes, role boxes and the "10!" badge moved to shared/anim/Frames.tsx (2026-12-01); re-exported here.
export { rep, roomFor, Cells, cellSel, RoleBox, TenBadge, type Cell } from "../../../shared/anim/Frames";
import { rep, roomFor, Cells, RoleBox, type Cell } from "../../../shared/anim/Frames";

export type StoryPart = "start" | "change" | "end";

/**
 * A story's equation (start green, change orange, end purple). An unknown
 * part is a dashed "?" box until the picture finds it, then its number pops in.
 */
export function StoryEquation({ start, change, end, action, unknown, found }: { start: number; change: number; end: number; action: "add" | "take"; unknown?: StoryPart | null; found?: StoryPart | null }) {
  const term = (part: StoryPart, n: number, tone: Tone): EqTerm => ({ n, tone, unknown: part === unknown, found: part === found });
  const said = (part: StoryPart, n: number) => (part === unknown ? "what number" : String(n));
  return (
    <Equation
      label={`${said("start", start)} ${action === "add" ? "plus" : "minus"} ${said("change", change)} equals ${said("end", end)}`}
      terms={[term("start", start, "a"), action === "add" ? "+" : "−", term("change", change, "b"), "=", term("end", end, "c")]}
    />
  );
}

// ---------------------------------------------------------------------------
// MissingBoxesPlayer — role boxes in a row, one missing, Play acts it out
// ---------------------------------------------------------------------------

/** One step of finding the missing box: what its frame and number show. */
export interface MissingStep {
  cells: Cell[];
  num: number | "?";
  say: ReactNode;
  wait?: number;
  solved?: boolean;
  /** With `actIn` (u456): the counters in the missing box itself (it fills from the acting frame's leftovers). */
  fill?: Cell[];
  /** With `actIn`: counters that fly into the missing box at this step. */
  hops?: Hop[];
}

export interface MissingBox {
  key: string;
  tone: Tone;
  tag: string;
  value: number;
  /** Written before the number (MG2 all6 E1-16: the Change box shows "+ 3" / "− 3"). */
  prefix?: string;
}

/**
 * Tagged boxes joined by signs, the missing one dashed and breathing. While
 * `playing`, the missing box acts out the steps, then onFinished() (the
 * Explore moves its carousel on). Key it by the missing box and the numbers.
 * Optional (MG2 u456; unset = Unit 3 as before):
 *   - `actIn`: the steps act in THAT box's frame (the Total: one object), and
 *     the missing box fills from its leftovers (`fill`, `hops`).
 *   - `keepEnd`: after playing once, the after state stays (Play once, replay).
 */
export function MissingBoxesPlayer({
  boxes,
  signs,
  missing,
  steps,
  room,
  equation,
  playing,
  onFinished,
  groupLabel,
  actIn,
  keepEnd,
  at,
  boxWidth = 150,
  missingWidth,
  cellSize = 20,
  gap = 12,
  fast = false,
  startAt,
  fit = false,
}: {
  boxes: MissingBox[];
  /** The sign after each box but the last. */
  signs: string[];
  missing: string;
  steps: MissingStep[];
  /** 10 or 20 spots in the acting frame while it is being found. */
  room: 10 | 20;
  /** The equation above, given whether the missing part is found yet. */
  equation: (solved: boolean) => ReactNode;
  playing: boolean;
  onFinished: () => void;
  groupLabel: string;
  actIn?: string;
  keepEnd?: boolean;
  /** Show this step and hold it (a CFU answered: the after state). */
  at?: number;
  /** Each box's least width (default 150; a CFU card uses less, so the row fits). */
  boxWidth?: number;
  /** The missing box's least width, if it differs (MG2 U3 Show me: "− Take away — missing!" is a long tag). Unset: boxWidth. */
  missingWidth?: number;
  /** Counter size (default 20) and space between boxes (default 12); a CFU card uses less (u456 C2-04). */
  cellSize?: number;
  gap?: number;
  /** Show me / CFU show-it speed (SHOW_SPEED), so it matches playMs. Explore's Play stays at full length. */
  fast?: boolean;
  /** Explore carousel: a "Look here" play jumps to this step after the lead-in. */
  startAt?: number;
  /** A side of a side-by-side pair (Watch round 1, C1-14): one row, shrunk to the column, never wrapped. */
  fit?: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const i = useSteps({
    count: steps.length,
    waitOf: (k) => (fast ? showWait(steps[k].wait ?? 1000) : (steps[k].wait ?? 1000)),
    playing,
    onFinished,
    keepEnd,
    lead: fast ? SHOW_LEAD : undefined,
    startAt,
  });
  const step = at !== undefined ? steps[at] : (playing || keepEnd) && i >= 0 ? steps[i] : null;
  useHops(stageRef, actIn && at === undefined ? step?.hops : undefined, i);

  const box = (b: MissingBox) => {
    if (actIn && b.key === actIn) {
      return (
        <RoleBox tone={b.tone} tag={b.tag} minWidth={boxWidth}>
          <Cells slot="act" cells={step ? step.cells : rep(b.value, { tone: b.tone })} total={room} size={cellSize} column />
          <Big color={TONE[b.tone]}>{b.value}</Big>
        </RoleBox>
      );
    }
    if (b.key !== missing) {
      return (
        <RoleBox tone={b.tone} tag={b.tag} minWidth={boxWidth}>
          <Cells cells={rep(b.value, { tone: b.tone })} total={roomFor(b.value)} size={cellSize} column />
          <Big color={TONE[b.tone]}>
            {b.prefix}
            {b.value}
          </Big>
        </RoleBox>
      );
    }
    if (!step || (actIn && !step.fill?.length && !step.solved)) {
      return (
        <RoleBox tone={b.tone} tag={`${b.tag} — missing!`} missing minWidth={missingWidth ?? boxWidth}>
          <div role="img" aria-label={`${b.tag}: missing`} style={{ fontSize: 52, fontWeight: 900, color: GREY, minHeight: 70, display: "grid", placeItems: "center" }}>
            ?
          </div>
          <Big color={GREY}>?</Big>
        </RoleBox>
      );
    }
    return (
      <RoleBox tone={b.tone} tag={step.solved ? b.tag : `${b.tag} — missing!`} missing={!step.solved} solved={step.solved} minWidth={missingWidth ?? boxWidth}>
        <Cells slot={actIn ? "miss" : undefined} cells={actIn ? (step.fill ?? []) : step.cells} total={actIn ? roomFor(b.value) : room} size={cellSize} column />
        <Big color={step.solved ? TONE[b.tone] : GREY}>
          {step.solved && b.prefix}
          {step.num}
        </Big>
      </RoleBox>
    );
  };

  const row = (
    <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap, flexWrap: fit ? "nowrap" : "wrap", paddingTop: 20 }} role="group" aria-label={groupLabel}>
      {boxes.map((b, k) => (
        <FragmentWithSign key={b.key} sign={k < signs.length ? signs[k] : undefined}>
          {box(b)}
        </FragmentWithSign>
      ))}
    </div>
  );
  return (
    <div>
      {equation(!!step?.solved)}
      {fit ? <ShrinkToFit>{row}</ShrinkToFit> : row}
      <StepSay style={{ marginTop: 10 }}>
        {step?.say}
      </StepSay>
    </div>
  );
}

const FragmentWithSign = ({ sign, children }: { sign?: string; children: ReactNode }) => (
  <>
    {children}
    {sign && <Sign>{sign}</Sign>}
  </>
);
