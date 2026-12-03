import { useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { palette } from "../../../shared/lib/palette";
import type { Tone } from "./TenFrame";
import type { StoryPart } from "./StoryStrip";
import { Big, C, Cells, GREY, MissingBoxesPlayer, TONE, RoleBox, Sign, StoryEquation, list, nums, playMs, reducedMotion, rep, roomFor, StepSay, useRun, useSteps, type Cell, type MissingStep, type Run, type ExplorePlay } from "./AnimKit";

/*
 * MG2 U3 "Add To and Take From Stories" Explore pictures.
 * Source: MG2 U3 redesign (user-approved mockup v2). Scope: K–1 band.
 *   - FrogStory: the story acted out in ONE ten frame. Add To: counters hop in
 *     from the Add box, the frog counts them on (6, 7, 8), the same box turns
 *     from Start into End. Take From: the frog starts on the last box and hops
 *     back, leaving ✕s; they disappear and the rest is the End. Loops by itself.
 *   - MissingPartPlayer: Start / Change / End tagged boxes, the missing one
 *     dashed. While `playing`, it acts out the right way to find the missing
 *     part, then calls onFinished (the Explore moves the carousel on).
 * The boxes, frames, equation and playback come from ./AnimKit (shared with
 * the Unit 4–6 pictures since the u456 redesign).
 */

// ---------------------------------------------------------------------------
// FrogStory — the "Build your own story" picture
// ---------------------------------------------------------------------------

const FROG_CELL = 40;

/**
 * `run` (default "loop", as before). `playing` (+ keepEnd, onFinished,
 * startAt; ExploreCarousel / "Now you try" play-once, MG2 Watch plan
 * 2026-12-03): overrides `run` — the start until playing, then one pass at
 * Explore pace, the End holds, onFinished(). `compact`: smaller frames for a
 * side-by-side pair column (~300 px).
 */
export function FrogStory({
  start: s,
  change: k,
  action,
  run = "loop",
  playing,
  keepEnd,
  onFinished,
  startAt,
  compact,
}: { start: number; change: number; action: "add" | "take"; run?: Run } & ExplorePlay) {
  const add = action === "add";
  const e = add ? s + k : s - k;
  const total: 10 | 20 = (add ? e : s) > 10 ? 20 : 10;
  const reduce = reducedMotion();
  // Phase: 0 = the start; 1..k = hops done; k+1 = ✕s fade / frog leaves; k+2 = the End.
  const last = k + 2;
  const p = Math.max(0, useRun({ count: last + 1, run, waitOf: (q) => (q === 0 ? 1500 : q <= k ? 1000 : q === k + 1 ? 500 : 2800), playing, keepEnd, onFinished, startAt }));
  const frogCell = compact ? 22 : FROG_CELL;

  const h = Math.min(p, k);
  const done = p >= last;
  let cells: Cell[];
  let side: Cell[];
  if (add) {
    cells = [...rep(s, { tone: "a" }), ...Array.from({ length: h }, (_, i) => ({ tone: "b" as Tone, t: s + i + 1 }))];
    side = Array.from({ length: k }, (_, i) => (i >= k - h ? { dash: true } : { tone: "b" as Tone }));
  } else {
    cells = done ? rep(e, { tone: "a" }) : Array.from({ length: s }, (_, i) => (i >= s - h ? { tone: "a" as Tone, cross: true, vanish: p === k + 1 } : { tone: "a" as Tone }));
    side = Array.from({ length: k }, (_, i) => (i < h ? { tone: "b" as Tone, cross: true, pop: i === h - 1 } : { dash: true }));
  }
  const num = add ? s + h : done ? e : s - h;
  const frogIndex = add ? s + h - 1 : s - h - 1;
  const frogOn = !reduce && p <= k;

  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const frogRef = useRef<HTMLDivElement>(null);
  const frogPos = useRef<{ x: number; y: number } | null>(null);
  const placeRef = useRef<(hop: boolean) => void>(() => {});

  placeRef.current = (hop: boolean) => {
    const stage = stageRef.current;
    const frog = frogRef.current;
    const cell = frameRef.current?.querySelector<HTMLElement>(`[data-i="${Math.max(0, frogIndex)}"]`);
    if (!stage || !frog || !cell) return;
    const st = stage.getBoundingClientRect();
    const r = cell.getBoundingClientRect();
    let x = r.left - st.left + r.width / 2 - (compact ? 13 : 17);
    const y = r.top - st.top + r.height / 2 - (compact ? 15 : 20);
    if (frogIndex < 0) x -= r.width + 10; // before the first box
    frog.getAnimations?.().forEach((a) => a.cancel());
    const to = `translate(${x}px, ${y}px)`;
    const prev = frogPos.current;
    frog.style.transform = to;
    if (hop && prev && typeof frog.animate === "function") {
      frog.animate(
        [{ transform: `translate(${prev.x}px, ${prev.y}px)` }, { transform: `translate(${(prev.x + x) / 2}px, ${Math.min(prev.y, y) - 42}px)` }, { transform: to }],
        { duration: 620, easing: "ease-in-out" },
      );
    }
    frogPos.current = { x, y };
  };

  useLayoutEffect(() => {
    const hopping = p >= 1 && p <= k;
    // Measure the frog's box BEFORE the counter's flight moves it.
    placeRef.current(hopping && !reduce);
    if (!add || !hopping || reduce) return;
    const tgt = frameRef.current?.querySelector<HTMLElement>(`[data-i="${s + p - 1}"]`);
    const src = sideRef.current?.querySelector<HTMLElement>(`[data-i="${k - p}"]`);
    if (!tgt || !src || typeof tgt.animate !== "function") return;
    const a = src.getBoundingClientRect();
    const b = tgt.getBoundingClientRect();
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    tgt.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(.6)` }, { transform: `translate(${dx / 2}px, ${dy / 2 - 50}px) scale(.85)` }, { transform: "translate(0, 0) scale(1)" }],
      { duration: 650, easing: "ease-in-out" },
    );
  }, [p, k, s, add, reduce]);

  // Keep the frog on its box when the layout changes size.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => placeRef.current(false));
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const say: ReactNode = done ? (
    <>
      <C tone="a">{s}</C> {add ? "+" : "−"} <C tone="b">{k}</C> = {e}. It went {add ? "up" : "down"}. This is {add ? "an Add To" : "a Take From"} story.
    </>
  ) : h === 0 ? (
    <>
      Start at <C tone="a">{s}</C>. {add ? "Add" : "Take away"} <C tone="b">{k}</C>.
    </>
  ) : (
    <>
      <C tone="a">{s}</C> … <C tone="b">{list(nums(s, h, add ? 1 : -1))}</C>
    </>
  );

  return (
    <div>
      <StoryEquation start={s} change={k} end={e} action={action} unknown={done ? null : "end"} found={done ? "end" : null} />
      <div ref={stageRef} style={{ position: "relative", paddingTop: 20 }}>
        <div className="control-row" style={{ gap: compact ? 8 : 18, alignItems: "center" }}>
          <RoleBox tone="a" tag={done ? "End" : "Start"}>
            <div ref={frameRef}>
              <Cells cells={cells} total={total} size={frogCell} column={compact} />
            </div>
            <Big color={palette.a}>{num}</Big>
          </RoleBox>
          <Sign>{add ? "+" : "−"}</Sign>
          {/* The tag names the part the questions ask about (all6 E1-16). */}
          <RoleBox tone="b" tag={`Change: ${add ? "+" : "−"} ${k}`}>
            <div ref={sideRef}>
              <Cells cells={side} total={k > 10 ? 20 : 10} size={compact ? 13 : 22} column={compact} />
            </div>
            <Big color={palette.b}>{k}</Big>
          </RoleBox>
          <span aria-hidden="true" style={{ fontSize: compact ? 30 : 44, fontWeight: 900, minWidth: compact ? (done ? 28 : 0) : 44, textAlign: "center", color: add ? palette.a : palette.b }}>
            {done ? (add ? "⬆" : "⬇") : ""}
          </span>
        </div>
        <div
          ref={frogRef}
          aria-hidden="true"
          style={{ position: "absolute", left: 0, top: 0, fontSize: compact ? 26 : 34, lineHeight: 1, pointerEvents: "none", zIndex: 5, opacity: frogOn ? 1 : 0, transition: "opacity .4s", filter: "drop-shadow(0 2px 2px rgba(0,0,0,.25))" }}
        >
          🐸
        </div>
      </div>
      <StepSay style={{ marginTop: 10 }}>
        {say}
      </StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MissingPartPlayer — "What is missing?" with Play / Stop
// ---------------------------------------------------------------------------

/** The way to find each missing part, as steps acted out inside the missing box. */
function strategy(part: StoryPart, s: number, k: number, action: "add" | "take"): MissingStep[] {
  const add = action === "add";
  const e = add ? s + k : s - k;
  const steps: MissingStep[] = [];
  const counted = (from: number, n: number, tone: Tone, dir = 1) => nums(from, n, dir).map((t, i) => ({ tone, t, pop: i === n - 1 }));
  if (add && part === "end") {
    // Count on from the bigger number (the Counting On unit's way).
    const big = Math.max(s, k);
    const sm = Math.min(s, k);
    const bt: Tone = s >= k ? "a" : "b";
    const st: Tone = s >= k ? "b" : "a";
    steps.push({ cells: rep(big, { tone: bt, pop: true }), num: big, say: <>Start at the bigger number: <C tone={bt}>{big}</C>.</>, wait: 1500 });
    for (let j = 1; j <= sm; j++) steps.push({ cells: [...rep(big, { tone: bt }), ...counted(big, j, st)], num: big + j, say: <><C tone={bt}>{big}</C> … <C tone={st}>{list(nums(big, j))}</C></> });
    steps.push({ cells: [...rep(big, { tone: bt }), ...nums(big, sm).map((t) => ({ tone: st, t }))], num: e, say: <><C tone={bt}>{big}</C>{sm > 0 && <>, then <C tone={st}>{list(nums(big, sm))}</C></>}. The end is {e}.</>, solved: true });
  } else if (add && part === "change") {
    steps.push({ cells: rep(s, { tone: "a", ghost: true }), num: "?", say: <>Start at <C tone="a">{s}</C>. Count on to {e}.</>, wait: 1500 });
    for (let j = 1; j <= k; j++) steps.push({ cells: [...rep(s, { tone: "a", ghost: true }), ...counted(0, j, "b")], num: "?", say: <><C tone="a">{s}</C> … <C tone="b">{list(nums(s, j))}</C></> });
    steps.push({ cells: nums(0, k).map((t) => ({ tone: "b" as Tone, t, pop: true })), num: k, say: <>That is <C tone="b">{k}</C> more.</>, solved: true });
  } else if (add && part === "start") {
    steps.push({ cells: rep(e, { tone: "c" }), num: "?", say: <>Start at the end: <C tone="c">{e}</C>. Take away <C tone="b">{k}</C>.</>, wait: 1500 });
    for (let j = 1; j <= k; j++) steps.push({ cells: [...rep(e - j, { tone: "c" }), ...Array.from({ length: j }, (_, i) => ({ tone: "b" as Tone, cross: true, pop: i === 0 }))], num: "?", say: <>Take away <C tone="b">{list(nums(0, j))}</C></> });
    steps.push({ cells: rep(s, { tone: "a", pop: true }), num: s, say: <><C tone="a">{s}</C> left. The start was <C tone="a">{s}</C>.</>, solved: true });
  } else if (!add && part === "end") {
    steps.push({ cells: rep(s, { tone: "a", pop: true }), num: "?", say: <>Start at <C tone="a">{s}</C>. Take away <C tone="b">{k}</C>.</>, wait: 1500 });
    for (let j = 1; j <= k; j++) steps.push({ cells: [...rep(s - j, { tone: "a" }), ...Array.from({ length: j }, (_, i) => ({ tone: "a" as Tone, cross: true, pop: i === 0 }))], num: "?", say: <><C tone="a">{s}</C> … {list(nums(s, j, -1))}</> });
    steps.push({ cells: rep(e, { tone: "c", pop: true }), num: e, say: <><C tone="a">{s}</C> − <C tone="b">{k}</C> = <C tone="c">{e}</C>. The end is {e}.</>, solved: true });
  } else if (!add && part === "change") {
    steps.push({ cells: rep(s, { tone: "a" }), num: "?", say: <>Start at <C tone="a">{s}</C>. Count back to {e}.</>, wait: 1500 });
    for (let j = 1; j <= k; j++) steps.push({ cells: [...rep(s - j, { tone: "a" }), ...Array.from({ length: j }, (_, i) => ({ tone: "b" as Tone, cross: true, t: j - i, pop: i === 0 }))], num: "?", say: <><C tone="a">{s}</C> … {list(nums(s, j, -1))}</> });
    steps.push({ cells: nums(0, k).map((t) => ({ tone: "b" as Tone, t, pop: true })), num: k, say: <>That is <C tone="b">{k}</C>.</>, solved: true });
  } else {
    steps.push({ cells: rep(e, { tone: "c" }), num: "?", say: <>Start at the end: <C tone="c">{e}</C>. Add back <C tone="b">{k}</C>.</>, wait: 1500 });
    for (let j = 1; j <= k; j++) steps.push({ cells: [...rep(e, { tone: "c" }), ...counted(e, j, "b")], num: "?", say: <><C tone="c">{e}</C> … <C tone="b">{list(nums(e, j))}</C></> });
    steps.push({ cells: rep(s, { tone: "a", pop: true }), num: s, say: <>The start was <C tone="a">{s}</C>.</>, solved: true });
  }
  return steps;
}

const PART_TONE: Record<StoryPart, Tone> = { start: "a", change: "b", end: "c" };

/** Show me hold time for MissingPartPlayer played once (`run="once"`). */
export const missingPartMs = (start: number, change: number, action: "add" | "take", missing: StoryPart) =>
  playMs(strategy(missing, start, change, action).map((s) => s.wait ?? 1000), 900);

/**
 * Key this by the missing part and the numbers, so a new tab or new numbers
 * always start from the "?".
 */
export function MissingPartPlayer({
  start,
  change,
  action,
  missing,
  playing = false,
  onFinished,
  keepEnd,
  run,
  compact,
  startAt,
}: {
  start: number;
  change: number;
  action: "add" | "take";
  missing: StoryPart;
  /** Explore carousel: a "Look here" play starts at this step. */
  startAt?: number;
  playing?: boolean;
  /** Called after the answer has been shown for a moment (the carousel moves on). */
  onFinished?: () => void;
  /** After playing once, the after state stays (Explore's "Look here" play). */
  keepEnd?: boolean;
  /**
   * CFU show-it / Practice Show me (MG2 U2/U3 moving help, 2026-11-28):
   * "once" plays the Explore's way one time, faster (SHOW_SPEED), then holds
   * the after state; "end" is the after state; "start" the first step.
   * Unset: Explore's Play / Stop (`playing`).
   */
  run?: Run;
  /** Smaller boxes and counters, for a CFU card. */
  compact?: boolean;
}) {
  const add = action === "add";
  const end = add ? start + change : start - change;
  const steps = useMemo(() => strategy(missing, start, change, action), [missing, start, change, action]);
  const value: Record<StoryPart, number> = { start, change, end };
  const room = (Math.max(start, change, end) > 10 ? 20 : 10) as 10 | 20;
  // "Change" (the word the questions use), with "+ 3" / "− 3" in the box (all6 E1-16).
  const box = (part: StoryPart) => ({ key: part, tone: PART_TONE[part], tag: part === "change" ? "Change" : part === "start" ? "Start" : "End", value: value[part], prefix: part === "change" ? (add ? "+ " : "− ") : undefined });

  return (
    <MissingBoxesPlayer
      boxes={[box("start"), box("change"), box("end")]}
      signs={[add ? "+" : "−", "="]}
      missing={missing}
      steps={steps}
      room={room}
      equation={(solved) => <StoryEquation start={start} change={change} end={end} action={action} unknown={solved ? null : missing} found={solved ? missing : null} />}
      playing={run ? run === "once" : playing}
      onFinished={onFinished ?? (() => undefined)}
      keepEnd={run ? true : keepEnd}
      fast={!!run}
      startAt={run ? undefined : startAt}
      at={run === "end" || (run === "once" && reducedMotion()) ? steps.length - 1 : run === "start" ? 0 : undefined}
      groupLabel="The story: start, change, end"
      // "− Take away — missing!" is the longest tag: with `run`, the missing box is wide enough to hold it.
      boxWidth={run && !add && missing === "change" ? 120 : compact ? 104 : undefined}
      missingWidth={run && !add && missing === "change" ? 196 : undefined}
      cellSize={compact ? 18 : undefined}
      gap={compact ? 6 : undefined}
    />
  );
}

// ---------------------------------------------------------------------------
// StoryRolesPlayer — "What is missing?" (CFU show-it)
// ---------------------------------------------------------------------------

const ROLE_WAITS = [1200, 1500, 1500, 2000];

/** Show me hold time for StoryRolesPlayer. */
export const storyRolesMs = () => playMs(ROLE_WAITS);

/**
 * Which part is missing? (MG2 U2/U3 moving help, 2026-11-28.) The same
 * Start / Change / End boxes as "What is missing?": the two parts the story
 * tells fill in, in the story's order, then the missing one turns dashed and
 * breathes with a "?". Nothing is solved, so the next question's answer is
 * not shown. `run`: "once" plays it, "end" the after state, "start" empty boxes.
 */
export function StoryRolesPlayer({ start, change, action, missing, run, compact }: { start: number; change: number; action: "add" | "take"; missing: StoryPart; run: Run; compact?: boolean }) {
  const add = action === "add";
  const end = add ? start + change : start - change;
  const value: Record<StoryPart, number> = { start, change, end };
  const told = (["start", "change", "end"] as StoryPart[]).filter((p) => p !== missing);
  const i = Math.max(0, useRun({ count: ROLE_WAITS.length, run, waitOf: (k) => ROLE_WAITS[k] }));
  const tagOf = (p: StoryPart) => (p === "change" ? "Change" : p === "start" ? "Start" : "End");
  const nameOf = (p: StoryPart) => (p === "change" ? "change" : p);
  const shown = (p: StoryPart) => p !== missing && told.indexOf(p) < i;
  const cell = compact ? 18 : 20;
  const width = compact ? 104 : 130;
  const box = (p: StoryPart) => {
    if (p === missing && i >= 3) {
      return (
        // "missing!" goes inside the box, not on the tag, so the row still fits a CFU card ("− Take away — missing!" is too long).
        <RoleBox key={p} tone={PART_TONE[p]} tag={tagOf(p)} missing minWidth={width}>
          <div role="img" aria-label={`${tagOf(p)}: missing`} className="atf-pop" style={{ fontSize: 52, fontWeight: 900, color: GREY, minHeight: 70, display: "grid", placeItems: "center" }}>
            ?
          </div>
          <div style={{ fontSize: 20, fontWeight: 900, color: GREY }}>missing!</div>
        </RoleBox>
      );
    }
    const on = shown(p);
    return (
      <RoleBox key={p} tone={PART_TONE[p]} tag={tagOf(p)} dashed={!on} minWidth={width}>
        <Cells cells={on ? rep(value[p], { tone: PART_TONE[p], pop: told.indexOf(p) === i - 1 }) : []} total={roomFor(Math.max(start, change, end))} size={cell} column />
        <Big color={TONE[PART_TONE[p]]}>{on ? `${p === "change" ? (add ? "+ " : "\u2212 ") : ""}${value[p]}` : "\u00a0"}</Big>
      </RoleBox>
    );
  };
  const last = i >= 3 ? missing : told[Math.min(told.length, i) - 1];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: compact ? 6 : 12, flexWrap: "wrap", paddingTop: 20 }} role="group" aria-label="The story: start, change, end">
        {box("start")}
        <Sign>{add ? "+" : "−"}</Sign>
        {box("change")}
        <Sign>=</Sign>
        {box("end")}
      </div>
      <StepSay style={{ marginTop: 10 }}>
        {i >= 3 ? (
          <>The {nameOf(missing)} is missing!</>
        ) : last ? (
          <>
            The story tells the {nameOf(last)}: <C tone={PART_TONE[last]}>{value[last]}</C>.
          </>
        ) : (
          <>What does the story tell?</>
        )}
      </StepSay>
    </div>
  );
}
