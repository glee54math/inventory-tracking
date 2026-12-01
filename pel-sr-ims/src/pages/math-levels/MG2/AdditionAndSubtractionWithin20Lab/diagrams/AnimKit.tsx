import { useRef, type ReactNode } from "react";
import { palette } from "../../../shared/lib/palette";
import { TF, TONE_EDGE, type Tone } from "./TenFrame";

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
export { reducedMotion, nums, list, useSteps, useRun, playMs, showWait, SHOW_SPEED, SHOW_LEAD, type Run } from "../../../shared/anim/timing";
export { useHops, useFlip, type Hop } from "../../../shared/anim/motion";
import { TONE, SOFT, GREY, ensureStyle, Equation, Big, Sign, type EqTerm } from "../../../shared/anim/Equation";
import { useSteps, showWait, SHOW_LEAD } from "../../../shared/anim/timing";
import { useHops, type Hop } from "../../../shared/anim/motion";

// ---------------------------------------------------------------------------
// Ten frames drawn as boxes
// ---------------------------------------------------------------------------

export interface Cell {
  tone?: Tone;
  /** A number written on the counter (counting on / back). */
  t?: number;
  cross?: boolean;
  ghost?: boolean;
  /** An empty dashed spot (a counter left from here, or will land here). */
  dash?: boolean;
  /** The dashed spot's color (default orange, the Unit 3 "Add" color). */
  dashTone?: Tone;
  vanish?: boolean;
  pop?: boolean;
  /** A dashed ring around the counter (an extra with no partner). */
  ring?: boolean;
}

export const rep = (n: number, c: Cell): Cell[] => Array.from({ length: Math.max(0, n) }, () => ({ ...c }));

/** 10 or 20 spots: one ten frame, or two once the count passes 10. */
export const roomFor = (n: number): 10 | 20 => (n > 10 ? 20 : 10);

export function Cells({ cells, total, size, column, slot }: { cells: Cell[]; total: 10 | 20; size: number; column?: boolean; slot?: string }) {
  const gap = Math.round(size * 0.14);
  return (
    <div data-slot={slot} style={{ display: "flex", flexDirection: column ? "column" : "row", flexWrap: "wrap", gap: 8, justifyContent: "center", alignItems: "center" }}>
      {Array.from({ length: total / 10 }, (_, f) => (
        <div key={f} style={{ display: "grid", gridTemplateColumns: `repeat(5, ${size}px)`, gap, padding: 6, background: TF.bg, border: `${TF.frameW}px solid ${TF.frame}`, borderRadius: 10 }}>
          {Array.from({ length: 10 }, (_, j) => {
            const i = f * 10 + j;
            const c = cells[i] ?? {};
            const filled = !!c.tone && !c.dash;
            const dt = c.dashTone ?? "b";
            return (
              <div
                key={i}
                data-i={i}
                className={c.pop ? "atf-pop" : undefined}
                style={{
                  width: size,
                  height: size,
                  boxSizing: "border-box",
                  borderRadius: Math.round(size * 0.2),
                  border: c.dash ? `3px dashed ${TONE[dt]}` : `${TF.cellW}px solid ${filled ? TONE_EDGE[c.tone!] : TF.cell}`,
                  background: c.dash ? SOFT[dt] : filled ? TONE[c.tone!] : TF.empty,
                  opacity: c.vanish ? 0 : c.ghost ? 0.28 : 1,
                  filter: c.cross ? "saturate(.5) brightness(1.15)" : undefined,
                  transition: "opacity .45s",
                  position: "relative",
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: size * 0.46,
                  lineHeight: 1,
                  ...(c.ring ? { outline: `3px dashed ${palette.ink}`, outlineOffset: 2 } : null),
                }}
              >
                {c.t}
                {c.cross && (
                  <span aria-hidden="true" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: palette.ink, fontSize: size * 0.85, fontWeight: 900, opacity: 0.85 }}>
                    ✕
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** "Look at a counter in a named frame": the selector useHops flies between. */
export const cellSel = (slot: string, i: number) => `[data-slot="${slot}"] [data-i="${i}"]`;

// ---------------------------------------------------------------------------
// Role boxes, signs and the equation
// ---------------------------------------------------------------------------

/**
 * A role box: solid colored border + tag (known or kept), `dashed` (its
 * counters move or change), or dashed grey while it is the missing part.
 * `badge` sits on the top right corner (the "10!" pop).
 */
export function RoleBox({
  tone,
  tag,
  missing,
  solved,
  dashed,
  badge,
  children,
  minWidth,
}: {
  tone: Tone;
  tag: ReactNode;
  missing?: boolean;
  solved?: boolean;
  dashed?: boolean;
  badge?: ReactNode;
  children: ReactNode;
  minWidth?: number;
}) {
  ensureStyle();
  return (
    <div
      className={missing ? "atf-missing" : undefined}
      style={{
        position: "relative",
        borderRadius: 16,
        padding: "26px 10px 8px",
        textAlign: "center",
        minWidth,
        border: missing ? `4px dashed ${GREY}` : `4px ${dashed ? "dashed" : "solid"} ${TONE[tone]}`,
        background: missing ? "#fffdf7" : SOFT[tone],
        boxShadow: solved ? "0 0 0 6px rgba(47,143,106,.25)" : undefined,
      }}
    >
      {/* No tag (null): a plain box, before the numbers get their jobs (MG2 all6 Unit 1). */}
      {tag !== null && (
        <span style={{ position: "absolute", top: -15, left: 12, color: "#fff", fontWeight: 800, fontSize: 15, padding: "3px 12px", borderRadius: 999, whiteSpace: "nowrap", background: missing ? GREY : TONE[tone] }}>
          {tag}
        </span>
      )}
      {badge}
      {children}
    </div>
  );
}

/** The "10!" that pops on a box's corner when its frame fills to ten (same look as Making Ten). */
export const TenBadge = ({ tone = "a" }: { tone?: Tone }) => (
  <span className="atf-pop" aria-hidden="true" style={{ position: "absolute", top: -16, right: -12, background: TONE[tone], color: "#fff", fontWeight: 900, fontSize: "1.2rem", padding: "2px 12px", borderRadius: 999, zIndex: 3 }}>
    10!
  </span>
);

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
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const i = useSteps({
    count: steps.length,
    waitOf: (k) => (fast ? showWait(steps[k].wait ?? 1000) : (steps[k].wait ?? 1000)),
    playing,
    onFinished,
    keepEnd,
    lead: fast ? SHOW_LEAD : undefined,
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

  return (
    <div>
      {equation(!!step?.solved)}
      <div ref={stageRef} style={{ display: "flex", alignItems: "center", gap, flexWrap: "wrap", paddingTop: 20 }} role="group" aria-label={groupLabel}>
        {boxes.map((b, k) => (
          <FragmentWithSign key={b.key} sign={k < signs.length ? signs[k] : undefined}>
            {box(b)}
          </FragmentWithSign>
        ))}
      </div>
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
