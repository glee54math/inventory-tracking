// Copied from MG1/PlaceValueTo120Lab/diagrams/BaseTenBlocks.tsx (2026-11-28) when
// "Adding Ones to a Number" moved from Place Value to 120 to this lab as Unit 7.
// Labs never import from each other's folders, so this lab keeps its own copy.

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { BUNDLE_MS, LEAD_IN_MS, STEP_MS } from "./blockTiming";
import { useTtsState } from "../../../shared/tts/ttsContext";
import { Equation, SHOW_LEAD, SHOW_SPEED, ensureStyle, playMs, reducedMotion, StepSay, showWait, useSteps, type Run } from "./AnimKit";
import { TF, TONE_EDGE } from "./TenFrame";
import { StepListPlay, listShowMs, type DrawMode, type DrawStep, type ListStep } from "../../../shared/anim/StepListPlayer";
import { seqTones, type WordTone } from "../../../shared/components/colorWords";
import { onesW, tensW } from "../units/placeValueWords";

const ROD_W = 22;
const UNIT_H = 13; // each ten-stick is 10 stacked unit-cells this tall
const ROD_H = UNIT_H * 10;
const GAP = 10;
const PER_ROW_TENS = 6; // sticks wrap after this many (120 = 12 tens, so up to 2 rows)
const ONE = 20; // ones-cube side length
const PER_ROW_ONES = 10;
const LABEL_H = 18; // room under a row of sticks for its "10, 20, 30" labels
// 10 or more sticks (100-120, user decision 2026-11-17): the first 10 sticks
// sit close together inside one rounded outline (the "big group", 100), and
// any extra sticks stand apart to its right, at the usual spacing.
const IN_GAP = 2; // space between sticks inside the big group
const GROUP_PAD = 6; // room between the outline and the sticks
const GROUP_W = 10 * ROD_W + 9 * IN_GAP + 2 * GROUP_PAD;
const GROUP_H = ROD_H + 2 * GROUP_PAD;
const AFTER_GROUP = 20; // space between the big group and the extra sticks


const toneColor = (tone?: "a" | "b" | "c" | "good") =>
  tone === "b" ? palette.b : tone === "c" ? palette.c : tone === "good" ? palette.good : palette.a;

/** One base-ten "stick" (1 ten) — a single rod divided into 10 unit cells, drawn
 *  as one fused shape (not 10 separate dots, unlike TenGroups/TenFrame's
 *  bundle-of-dots convention) so this lab's visual matches the literal
 *  base-ten manipulative (a rod) named in 1.NBT's standards. */
function TensStick({ x, y, color, faded }: { x: number; y: number; color: string; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.3 : 1}>
      <rect x={x} y={y} width={ROD_W} height={ROD_H} rx={3} style={{ fill: color, stroke: palette.paper }} strokeWidth={1.5} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={x} y1={y + (i + 1) * UNIT_H} x2={x + ROD_W} y2={y + (i + 1) * UNIT_H} style={{ stroke: palette.paper }} strokeWidth={1} opacity={0.8} />
      ))}
      {faded && (
        <g style={{ stroke: palette.bad }} strokeWidth={3} strokeLinecap="round">
          <line x1={x - 2} y1={y + 20} x2={x + ROD_W + 2} y2={y + ROD_H - 20} />
          <line x1={x + ROD_W + 2} y1={y + 20} x2={x - 2} y2={y + ROD_H - 20} />
        </g>
      )}
    </g>
  );
}

export interface BaseTenBlocksProps {
  /** 0-12 sticks (tens). */
  tens: number;
  /**
   * 0-19 loose cubes (ones) — deliberately allowed ABOVE 9 (not clamped), so
   * this same component can show 13 loose cubes before they make a new ten.
   */
  ones: number;
  tenTone?: "a" | "b" | "c";
  oneTone?: "a" | "b" | "c";
  /**
   * When the cubes number 10 or more, the first 10 get a dashed ring and a
   * "10 cubes make a new ten!" banner. Off by default.
   */
  flagOverflow?: boolean;
  /**
   * Optional number labels (round 1, C1-06). tens: "value" writes 10, 20, 30…
   * under the sticks, "count" writes 1, 2, 3…. ones: "count" numbers every cube
   * 1, 2, 3…; "total" keeps counting on from the sticks (31, 32, 33…). Explore
   * shows them; Practice shows them only as help (Show me), since a label can
   * be the answer. tens "group" (10+ sticks only): the big group is ONE item
   * labeled 100, then each extra stick 110, 120 (count on from 100); with
   * fewer than 10 sticks it acts like "value".
   */
  labels?: { tens?: "value" | "count" | "group"; ones?: "count" | "total" };
  /** Optional: the labels appear one at a time, about 1 second each (sticks first). */
  countAlong?: boolean;
  /**
   * Optional, with countAlong + labels.ones "count" + extraOnes (review C2-34):
   * count ON, not all. The starting cubes are numbered at once (1…7); then each
   * added cube appears and is numbered (8, 9, …), one per second.
   */
  countFrom?: boolean;
  /**
   * Called on each count-along tick with how many items are labeled so far (e.g.
   * to say the number). With countFrom, it gets the number just written on the
   * new cube (8, 9, …).
   */
  onCount?: (shown: number) => void;
  /** Called once a count-along or make-a-new-ten animation has finished. */
  onAnimDone?: () => void;
  /**
   * Optional: outline the part to look at (help after a wrong try). "group"
   * lights up the big group of 10 sticks (10+ sticks only).
   */
  ring?: "tens" | "ones" | "group";
  /** Optional, 10+ sticks: write "100" under the big group (help). */
  groupValue?: boolean;
  /** Optional: more cubes, drawn in tone c after the ones (the ones being added). */
  extraOnes?: number;
  /** Optional: this many of the last sticks are crossed out (taken away). */
  takeTens?: number;
  /**
   * Optional: animate "make a new ten": the first 10 cubes (ones + extraOnes)
   * are ringed, slide into a new stick, and the picture ends as tens + 1 sticks
   * and the cubes left over. Round 1 (C1-27).
   */
  bundle?: boolean;
}

/**
 * Base-ten blocks: fused sticks (tens) plus single cubes (ones) — the
 * concrete model this whole lab leans on so the tens/ones split is always
 * seen, never just stated.
 */
export function BaseTenBlocks({ tens, ones, tenTone, oneTone, flagOverflow, labels, countAlong, countFrom, onCount, onAnimDone, ring, groupValue, extraOnes = 0, takeTens = 0, bundle }: BaseTenBlocksProps) {
  const t0 = Math.max(0, Math.min(12, Math.round(tens)));
  const o0 = Math.max(0, Math.min(19, Math.round(ones)));
  const x0 = Math.max(0, Math.min(19 - o0, Math.round(extraOnes)));
  const allOnes = o0 + x0;
  const canBundle = !!bundle && allOnes >= 10 && t0 < 12;

  // make-a-new-ten animation: 0 = ringed, 1 = sliding, 2 = done.
  const [phase, setPhase] = useState(0);
  const doneRef = useRef(onAnimDone);
  const countRef = useRef(onCount);
  useEffect(() => {
    doneRef.current = onAnimDone;
    countRef.current = onCount;
  });
  useEffect(() => {
    setPhase(0);
    if (!canBundle) return;
    const a = window.setTimeout(() => setPhase(1), 900);
    const b = window.setTimeout(() => {
      setPhase(2);
      doneRef.current?.();
    }, BUNDLE_MS);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [canBundle, t0, o0, x0]);
  const bundled = canBundle && phase === 2;

  const t = bundled ? t0 + 1 : t0;
  const o = bundled ? allOnes - 10 : allOnes;
  // The cubes that are the "extra" (being added) ones, by index.
  const isExtra = (i: number) => !bundled && i >= o0;

  // Layout: reserve room for the new stick while a bundle plays, so nothing jumps.
  const layoutTens = canBundle ? t0 + 1 : t;
  // 10+ sticks: the first 10 are drawn as one big group (see GROUP_W).
  const grouped = layoutTens >= 10;
  const groupMode = grouped && labels?.tens === "group";

  // Count-along: labels appear one at a time.
  const speed = useTtsState().speed;
  const perMs = STEP_MS[speed];
  // Crossed-out (taken away) sticks get no label: the count is of what's left.
  // In "group" mode the big group is one item (100), then one per extra stick.
  const tensLabeled = !labels?.tens ? 0 : groupMode ? Math.max(0, t - takeTens - 9) : Math.max(0, t - takeTens);
  /** Which count item stick i's label is (sticks inside the group share item 0 in "group" mode). */
  const stickItem = (i: number) => (groupMode ? Math.max(0, i - 9) : i);
  const onesLabeled = labels?.ones ? o : 0;
  const items = tensLabeled + onesLabeled;
  // Count on (C2-34): everything before the added cubes is labeled at once,
  // and only the added cubes are ticked, appearing one at a time.
  const countingOn = !!countAlong && !!countFrom && labels?.ones === "count" && x0 > 0 && !bundled;
  const preLabeled = countingOn ? tensLabeled + o0 : 0;
  const tickItems = countingOn ? x0 : items;
  const [counted, setCounted] = useState(0);
  const shown = countAlong ? preLabeled + counted : items;
  useEffect(() => {
    if (!countAlong) return;
    setCounted(0);
    let k = 0;
    let iv: number | undefined;
    const lead = window.setTimeout(() => {
      const tick = () => {
        k += 1;
        setCounted(k);
        countRef.current?.(countingOn ? o0 + k : k);
        if (k >= tickItems) {
          window.clearInterval(iv);
          doneRef.current?.();
        }
      };
      tick();
      if (k < tickItems) iv = window.setInterval(tick, perMs);
    }, LEAD_IN_MS);
    return () => {
      window.clearTimeout(lead);
      window.clearInterval(iv);
    };
  }, [countAlong, tickItems, countingOn, o0, perMs]);
  // While counting on, an added cube is drawn only once its count is reached.
  const cubeHidden = (i: number) => countingOn && i >= o0 && i - o0 >= counted;
  // C2-35: 0 ones still gets a spot to look at. When help is about the ones
  // (ringed, or numbered on "Show me") and there are none, a dashed empty box
  // is drawn where the cubes would go, with a big "0" once they're "counted".
  const emptyOnes = o === 0 && !canBundle && (ring === "ones" || labels?.ones === "count");

  const hasTenLabels = !!labels?.tens || (grouped && !!groupValue);
  const stickRowH = ROD_H + GAP + (labels?.tens ? LABEL_H : 0);
  const tenRows = layoutTens === 0 ? 0 : Math.max(1, Math.ceil(layoutTens / PER_ROW_TENS));
  const tenAreaW = grouped
    ? GROUP_W + (layoutTens > 10 ? AFTER_GROUP + (layoutTens - 10) * (ROD_W + GAP) : 0)
    : Math.min(layoutTens, PER_ROW_TENS) * (ROD_W + GAP);
  const tenAreaH = grouped ? GROUP_H + GAP + (hasTenLabels ? LABEL_H : 0) : tenRows * stickRowH;
  const layoutOnes = canBundle ? allOnes : o;
  const onesRows = layoutOnes > PER_ROW_ONES ? 2 : layoutOnes > 0 || emptyOnes ? 1 : 0;
  const onesAreaW = Math.min(layoutOnes, PER_ROW_ONES) * (ONE + 6);
  const bannerH = (flagOverflow || canBundle) && allOnes > 9 ? 16 : 0;
  const onesAreaH = onesRows * (ONE + 8);
  const width = Math.max(tenAreaW, onesAreaW, 140) + 20;
  const height = tenAreaH + bannerH + onesAreaH + 30;

  const stickPos = (i: number) =>
    grouped
      ? i < 10
        ? { x: 10 + GROUP_PAD + i * (ROD_W + IN_GAP), y: 10 + GROUP_PAD }
        : { x: 10 + GROUP_W + AFTER_GROUP + (i - 10) * (ROD_W + GAP), y: 10 + GROUP_PAD }
      : { x: 10 + (i % PER_ROW_TENS) * (ROD_W + GAP), y: 10 + Math.floor(i / PER_ROW_TENS) * stickRowH };
  // Where a stick's label goes: under the stick (under the outline when grouped).
  const labelY = (i: number) => (grouped ? 10 + GROUP_H + 16 : stickPos(i).y + ROD_H + 14);
  const onesStartY = 10 + tenAreaH + bannerH;
  const cubePos = (i: number) => ({ x: 10 + (i % PER_ROW_ONES) * (ONE + 6), y: onesStartY + Math.floor(i / PER_ROW_ONES) * (ONE + 8) });

  const tenColor = toneColor(tenTone);
  const oneColor = toneColor(oneTone ?? "b");
  const showRingTens = ring === "tens" && t > 0;
  const litGroup = grouped && ring === "group";
  // "100" under the big group: as help (groupValue), or once counted in "group" mode.
  const showGroupValue = grouped && t >= 10 && (!!groupValue || (groupMode && shown > 0));
  const showRingOnes = ring === "ones" && o > 0;
  const ringedTen = (flagOverflow || canBundle) && !bundled && allOnes > 9;
  const newStick = stickPos(t0);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${t} stick${t === 1 ? "" : "s"} and ${o} cube${o === 1 ? "" : "s"}`}
      style={{ display: "block", width: "100%", maxWidth: width * 1.3, height: "auto", fontFamily: diagramFont }}
    >
      {grouped && (
        // The big group: one rounded outline around the first 10 sticks. Lit
        // up in violet (ring "group") as help.
        <rect
          x={9}
          y={9}
          width={GROUP_W + 2}
          height={GROUP_H + 2}
          rx={12}
          style={{ fill: litGroup ? palette.cSoft : palette.aSoft, stroke: litGroup ? palette.c : palette.a }}
          strokeWidth={litGroup ? 4 : 2.5}
        />
      )}
      {Array.from({ length: t }, (_, i) => {
        const p = stickPos(i);
        const faded = i >= t - takeTens;
        const label = labels?.tens === "count" ? i + 1 : (i + 1) * 10;
        // In "group" mode the sticks inside the group share one label (drawn below).
        const ownLabel = !!labels?.tens && !(groupMode && i < 10);
        return (
          <g key={`t${i}`}>
            <TensStick x={p.x} y={p.y} color={tenColor} faded={faded} />
            {ownLabel && stickItem(i) < shown && !faded && (
              <text x={p.x + ROD_W / 2} y={labelY(i)} textAnchor="middle" fontSize={groupMode ? 15 : label >= 100 ? 11 : 12} fontWeight={800} style={{ fill: palette.ink }}>
                {label}
              </text>
            )}
          </g>
        );
      })}
      {showGroupValue && (
        <text x={10 + GROUP_W / 2} y={10 + GROUP_H + 17} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: litGroup ? palette.c : palette.ink }}>
          100
        </text>
      )}
      {showRingTens && (
        <rect
          x={4}
          y={4}
          width={grouped ? tenAreaW + 12 : Math.min(t, PER_ROW_TENS) * (ROD_W + GAP) + 2}
          height={grouped ? GROUP_H + 12 : Math.ceil(t / PER_ROW_TENS) * stickRowH}
          rx={10}
          fill="none"
          style={{ stroke: palette.c }}
          strokeWidth={3}
          strokeDasharray="6 4"
        />
      )}
      {ringedTen && (
        <text x={10} y={onesStartY - 5} fontSize={11} fontWeight={700} style={{ fill: palette.good }}>
          10 cubes make a new ten!
        </text>
      )}
      {emptyOnes && (
        <g>
          <rect x={10} y={onesStartY} width={ONE * 2 + 6} height={ONE} rx={4} fill="none" style={{ stroke: palette.c }} strokeWidth={2.5} strokeDasharray="5 4" />
          {labels?.ones === "count" && shown >= tensLabeled && (
            <text x={10 + ONE + 3} y={onesStartY + ONE / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: palette.ink }}>
              0
            </text>
          )}
        </g>
      )}
      {Array.from({ length: o }, (_, i) => {
        if (cubeHidden(i)) return null;
        const p = cubePos(i);
        const extra = isExtra(i);
        const flagged = ringedTen && i < 10;
        // While sliding, the 10 ringed cubes move onto the new stick's spot.
        const sliding = canBundle && phase === 1 && i < 10;
        const dx = sliding ? newStick.x - p.x : 0;
        const dy = sliding ? newStick.y + i * UNIT_H - p.y : 0;
        const labelIdx = tensLabeled + i;
        const label = labels?.ones === "total" ? t * 10 + i + 1 : i + 1;
        return (
          <g key={`${bundled ? "b" : "o"}${i}`} style={{ transform: `translate(${dx}px, ${dy}px)`, transition: "transform 0.9s ease-in-out" }}>
            <rect
              x={p.x}
              y={p.y}
              width={ONE}
              height={ONE}
              rx={4}
              style={{ fill: extra ? palette.c : oneColor, stroke: palette.paper }}
              strokeWidth={1.5}
            />
            {flagged && !sliding && <rect x={p.x - 3} y={p.y - 3} width={ONE + 6} height={ONE + 6} rx={6} fill="none" style={{ stroke: palette.good }} strokeWidth={2} strokeDasharray="3 3" />}
            {labels?.ones && labelIdx < shown && !sliding && (
              <text x={p.x + ONE / 2} y={p.y + ONE / 2 + 4} textAnchor="middle" fontSize={label >= 100 ? 8 : 10} fontWeight={800} style={{ fill: "var(--on-q, #ffffff)" }}>
                {label}
              </text>
            )}
          </g>
        );
      })}
      {showRingOnes && (
        <rect
          x={4}
          y={onesStartY - 5}
          width={Math.min(o, PER_ROW_ONES) * (ONE + 6) + 4}
          height={Math.ceil(o / PER_ROW_ONES) * (ONE + 8) + 2}
          rx={8}
          fill="none"
          style={{ stroke: palette.c }}
          strokeWidth={3}
          strokeDasharray="6 4"
        />
      )}
      {t === 0 && o === 0 && (
        <text x={width / 2} y={height / 2 + 5} textAnchor="middle" fontSize={13} style={{ fill: palette.muted }}>
          (none)
        </text>
      )}
    </svg>
  );
}

// ============================================================================
// FillTenPlayer — Unit 7's sticks-and-ten-frame picture (u7 round 1, C1-01,
// C1-02, C1-05, C1-06, C1-12, user decision 2026-11-29: show BOTH ways).
// ============================================================================
//
// One picture for "38 + 5 = ?", the way Unit 2 draws making ten, one ten
// higher:
//   - 🔒 Keep box (solid green): the sticks of the bigger number, and its ones
//     in a ten-frame beside them (top row first). Empty boxes stay visible.
//   - ✂️ Break apart box (dashed orange): the 1-digit number in a small frame.
//     Once it is broken apart, the part that fills the ten stays orange and
//     the rest is violet (Unit 2's colors); no counter changes color after that.
//   - The counters hop into the empty boxes (~1 s each), "10!" pops, and the
//     full frame slides into a new stick (green with an orange "new ten" edge).
//   - Way "fill" (Fill the ten): 38 + 2 = 40, then the rest hop in: 40 + 3 = 43.
//   - Way "ones" (Ones first): 8 and 5 ones: 2 fill the ten, 3 go in a second
//     frame (13 ones), then 10 of them slide into a new ten: 4 tens and 3 ones.
//   - Written small number first (5 + 38): the boxes start in that order and
//     swap ("Start with the bigger number: 38").
// The equation sits above in the parts' colors with a dashed "?" that pops to
// the total; under it a number sentence grows one line per move
// ("26 + 8 = 20 + 6 + 8 = 20 + 14 = 20 + 10 + 4 = 30 + 4 = 34", user request
// 2026-11-30), never showing the total before the end.
// `from` / `to` (milestones) pick part of the story: Practice "Show me" plays
// one step's part once, a finished step shows its end. Reduced motion: the
// after state, no hops.

export type Way = "fill" | "ones";
/** big + add, written `add + big` when smallFirst. */
export interface AddNums {
  big: number;
  add: number;
  smallFirst?: boolean;
}
/** Named stops in the story (see fillTenScenes). */
export type Milestone = "swap" | "start" | "gap" | "split" | "filled" | "onesAll" | "newTen" | "end";
/** Help: what the picture rings after a wrong try. "gap" also dashes the empty boxes. */
export type PointAt = "gap" | "break" | "sticks" | "ones";

type Spot = { at: "A" | "B" | "X" | "stick"; i: number };

interface Scene {
  m?: Milestone;
  place: Record<string, Spot>;
  gone: string[];
  sticks: number;
  newStick: boolean;
  split: boolean;
  swapped: boolean;
  gapMarks: boolean;
  ten: boolean;
  zeroA: boolean;
  restZero: boolean;
  frameB: boolean;
  tensLabel: boolean;
  /** How far the number sentence under the picture has grown (see chainRows). */
  chain: number;
  solved: boolean;
  end: boolean;
  say: string;
  wait: number;
  /**
   * Step by step (2026-12-04): a new step of the Watch list starts at this
   * scene, with this short caption (the following scenes without one belong
   * to it). `role` names the step so a Check "Look here" can find it.
   */
  step?: { role: StepRole; cap: string };
}

/** The steps of the Watch list (see fillTenSteps). */
export type StepRole = "keep" | "gap" | "split" | "fill" | "filled" | "newTen" | "rest" | "goIn" | "make10" | "more" | "together" | "onesAll" | "slide" | "tens" | "end";

/** The numbers behind the picture (the same breakdown the unit's steps check). */
export function fillTenParts({ big, add }: AddNums) {
  const tens = Math.floor(big / 10);
  const ones = big % 10;
  const sum = ones + add;
  const newTen = sum >= 10;
  const gap = 10 - ones;
  const take = newTen ? gap : add;
  const rest = add - take;
  return { tens, ones, sum, newTen, gap, take, rest, tenUp: (tens + 1) * 10, total: big + add };
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

function fillTenScenes(n: AddNums, way: Way): Scene[] {
  const { big, add } = n;
  const { tens, ones, sum, newTen, gap, take, rest, tenUp, total } = fillTenParts(n);
  const g = (i: number) => `g${i}`;
  const a = (j: number) => `a${j}`;
  const place: Record<string, Spot> = {};
  for (let i = 0; i < ones; i++) place[g(i)] = { at: "A", i };
  for (let j = 0; j < add; j++) place[a(j)] = { at: "X", i: j };
  let cur: Scene = {
    place,
    gone: [],
    sticks: tens,
    newStick: false,
    split: false,
    swapped: !!n.smallFirst,
    gapMarks: false,
    ten: false,
    zeroA: false,
    restZero: false,
    frameB: false,
    tensLabel: false,
    chain: 0,
    solved: false,
    end: false,
    say: "",
    wait: 1000,
  };
  const out: Scene[] = [];
  const push = (p: Partial<Scene>) => {
    cur = { ...cur, ...p, m: p.m, step: p.step, place: { ...cur.place, ...(p.place ?? {}) } };
    out.push(cur);
  };
  const fillIn = (j: number, at: "A" | "B", i: number): Record<string, Spot> => ({ [a(j)]: { at, i } });
  /** A Watch-list step starting at the next scene. */
  const st = (role: StepRole, cap: string) => ({ step: { role, cap } });
  // The 10 counters of a full frame A slide into the new stick, then are part of it.
  const tenIds = [...Array.from({ length: ones }, (_, i) => g(i)), ...Array.from({ length: take }, (_, j) => a(j))];
  const slideToStick = (): Record<string, Spot> => Object.fromEntries(tenIds.map((id, k) => [id, { at: "stick", i: k }]));
  const firstSay = way === "fill" ? `Keep ${big} whole.` : ones > 0 ? `Add the ones first: ${ones} and ${add}.` : `Add the ones first.`;

  if (n.smallFirst) {
    // Step by step: the swap and "keep whole" are one step (the boxes swap as it is read). It says
    // the problem as given first (step round 1, E1-06): "5 + 38. Keep the bigger number whole: 38."
    const keepCap = way === "fill" ? `${add} + ${big}. Keep the bigger number whole: ${big}.` : `${add} + ${big}. Start with the bigger number: ${big}.`;
    push({ m: "swap", say: `${add} + ${big}.`, wait: 1300, ...st("keep", keepCap) });
    // u7 round 3 (E3-04): Fill the ten says "keep whole", like its prompt and Show me.
    push({ m: "start", swapped: false, chain: way === "ones" ? 1 : 0, tensLabel: way === "ones", say: way === "fill" ? `Keep the bigger number whole: ${big}.` : `Start with the bigger number: ${big}.`, wait: 1800 });
  } else {
    push({ m: "start", chain: way === "ones" ? 1 : 0, tensLabel: way === "ones", say: firstSay, wait: 1400, ...st("keep", firstSay) });
  }

  const hops = (from: number, count: number, at: "A" | "B", firstCell: number, say: string, step?: { step: Scene["step"] }) => {
    for (let k = 0; k < count; k++) push({ place: fillIn(from + k, at, firstCell + k), say, wait: 1000, ...(k === 0 ? step : {}) });
  };
  const fillSay = rest === 0 ? `The ${add} ${plural(add, "fills", "fill")} the ten.` : `${take} of the ${add} ${plural(take, "fills", "fill")} the ten.`;

  if (way === "fill") {
    push({ m: "gap", gapMarks: true, say: `${big} needs ${gap} more to make ${tenUp}.`, wait: 1800, ...st("gap", `${big} needs ${gap} more to make ${tenUp}.`) });
    if (newTen) {
      // u7 round 3 (C3-02 / E3-02): landing on a ten, match the voice ("0 are left"), not "4 is 4 and 0".
      const splitSay = rest > 0 ? `${add} is ${take} and ${rest}.` : add === 1 ? "The 1 goes in. 0 are left." : `All ${add} go in. 0 are left.`;
      // Step by step, landing on a ten (step round 1, E1-04): the split and the hops are ONE step,
      // "The 4 fill the ten. 0 are left." (the Practice Show me's words), not two steps saying one move.
      const landCap = `${fillSay} 0 are left.`;
      push({ m: "split", split: true, restZero: rest === 0, chain: rest > 0 ? 1 : 0, say: splitSay, wait: 1600, ...st(rest > 0 ? "split" : "fill", rest > 0 ? splitSay : landCap) });
      // Step by step: the hops and the full ten are one step ("2 of the 5 fill the ten. 38 + 2 = 40.").
      // 4 or more hops (step round 1, C1-08): the result is its own step after the hops
      // ("5 of the 9 fill the ten." then "25 + 5 = 30."), so it is never said before the picture shows it.
      const ownTenUp = rest > 0 && take >= 4;
      hops(0, take, "A", ones, fillSay, rest > 0 ? st("fill", ownTenUp ? fillSay : `${fillSay} ${big} + ${take} = ${tenUp}.`) : undefined);
      // u7 round 2 (C2-01): landing on a ten, the next ten IS the total, so the
      // strip and the "= 40" caption wait for the end (the total step asks it).
      push({ m: "filled", ten: true, chain: rest > 0 ? 2 : 0, say: rest > 0 ? `${big} + ${take} = ${tenUp}!` : "10!", wait: 1600, ...(ownTenUp ? st("filled", `${big} + ${take} = ${tenUp}.`) : {}) });
      push({ place: slideToStick(), say: "A full ten is a new ten.", wait: 1300, ...st("newTen", "A full ten is a new ten.") });
      push({ m: "newTen", gone: tenIds, sticks: tens + 1, newStick: true, ten: false, gapMarks: false, zeroA: rest === 0, chain: 2, say: `${tenUp}!`, wait: 1200 });
      hops(take, rest, "A", 0, `Then add the rest: ${rest}.`, st("rest", `Then add the rest: ${rest}.`));
      const endSay = rest > 0 ? `${tenUp} + ${rest} = ${total}.` : `${tensW(tens + 1)} and 0 ones is ${total}.`;
      push({ m: "end", chain: 5, solved: true, end: true, say: endSay, wait: 2600, ...st("end", endSay) });
    } else {
      const goIn = add === 1 ? "The 1 goes in." : `The ${add} go in.`;
      hops(0, add, "A", ones, goIn, st("goIn", goIn));
      const endSay = `The ten is not full. ${big} + ${add} = ${total}.`;
      push({ m: "end", gapMarks: false, chain: 5, solved: true, end: true, say: endSay, wait: 2600, ...st("end", endSay) });
    }
    return out;
  }

  // Ones first.
  if (newTen) {
    // Step by step: "8 needs 2 more to make 10", the hops and "10!" are one step.
    push({ split: true, restZero: rest === 0, say: `${ones} needs ${take} more to make 10.`, wait: 1700, ...st("make10", `${ones} needs ${take} more to make 10.`) });
    hops(0, take, "A", ones, fillSay);
    push({ ten: true, say: "10!", wait: 1100 });
    if (rest > 0) {
      // Step round 1 (E1-05): a sentence with a verb, not "3 more." after "8 needs 2 more".
      const moreSay = rest === 1 ? "1 more goes in." : `${rest} more go in.`;
      push({ frameB: true, say: moreSay, wait: 900, ...st("more", moreSay) });
      hops(take, rest, "B", 0, moreSay);
    }
    push({ m: "onesAll", chain: 2, say: `${ones} + ${add} = ${sum} ones.`, wait: 1800, ...st("onesAll", `${ones} + ${add} = ${sum} ones.`) });
    // Step round 2 (E2-01): "10 ones make a new ten." ("The 10 make a new ten." is heard as "The ten make …").
    const slideSay = rest > 0 ? `${sum} is 10 and ${rest}. 10 ones make a new ten.` : "10 ones make a new ten.";
    push({ place: slideToStick(), chain: rest > 0 ? 3 : 2, say: slideSay, wait: 1600, ...st("slide", slideSay) });
    // Landing on a ten, the next line would be the total: it waits for the end (u7 round 2 rule).
    const tensSay = `${tensW(tens)} and 1 more ten is ${tensW(tens + 1)}.`;
    push({ m: "newTen", gone: tenIds, sticks: tens + 1, newStick: true, ten: false, zeroA: rest === 0, chain: rest > 0 ? 4 : 2, say: tensSay, wait: 2000, ...st("tens", tensSay) });
    const up: Record<string, Spot> = Object.fromEntries(Array.from({ length: rest }, (_, k) => [a(take + k), { at: "A", i: k }]));
    const endSay = rest > 0 ? `${tensW(tens + 1)} is ${tenUp}. ${tenUp} and ${rest} is ${total}.` : `${tensW(tens + 1)} and 0 ones is ${total}.`;
    push({ m: "end", place: up, frameB: false, tensLabel: true, chain: 5, solved: true, end: true, say: endSay, wait: 2600, ...st("end", endSay) });
    return out;
  }
  // Step by step: the hop step says the move ("Put the ones together."), not the start step's words again.
  // A whole ten first (30 + 5; step round 1, E1-07): "The 5 go in.", not "5 ones." twice in a row.
  const goInOnes = add === 1 ? "The 1 goes in." : `The ${add} go in.`;
  hops(0, add, "A", ones, ones > 0 ? `${onesW(ones)} and ${onesW(add)}.` : goInOnes, st("together", ones > 0 ? "Put the ones together." : goInOnes));
  // A whole ten first (30 + 5): the step before already said "The 5 go in." (step round 2, E2-06).
  const allSay = ones > 0 ? `${ones} and ${add} make ${sum} ones. No new ten this time.` : "No new ten this time.";
  push({ m: "onesAll", chain: 2, say: allSay, wait: 2000, ...st("onesAll", allSay) });
  const endSay = `${tensW(tens)} is ${tens * 10}. ${tens * 10} and ${sum} is ${total}.`;
  push({ m: "end", tensLabel: true, chain: 5, solved: true, end: true, say: endSay, wait: 2600, ...st("end", endSay) });
  return out;
}

const sliceScenes = (all: Scene[], from?: Milestone, to?: Milestone) => {
  const fi = from ? all.findIndex((s) => s.m === from) : 0;
  const ti = to ? all.findIndex((s) => s.m === to) : all.length - 1;
  return all.slice(Math.max(0, fi), (ti < 0 ? all.length - 1 : ti) + 1);
};

/** Show me / CFU show-it hold time for FillTenPlayer played once from `from` to `to`. */
export const fillTenMs = (n: AddNums, way: Way, from?: Milestone, to?: Milestone) => playMs(sliceScenes(fillTenScenes(n, way), from, to).map((s) => s.wait));

// Geometry (SVG user units).
const FC = 24; // frame cell
const FG = 4;
const FPAD = 6;
const FW = 5 * FC + 4 * FG + 2 * FPAD;
const FH = 2 * FC + FG + 2 * FPAD;
const SC = 20; // break-apart frame cell
const SGP = 3;
const SPAD = 5;
const SW = 5 * SC + 4 * SGP + 2 * SPAD;
const SH = 2 * SC + SGP + 2 * SPAD;
const STEP_X = ROD_W + 8;
const BOX_PAD = 12;
const BOX_TOP = 16;
const IN_TOP = BOX_TOP + 20;
const CONTENT_H = Math.max(ROD_H, 2 * FH + 8);
const KEEP_H = 20 + CONTENT_H + 20 + 40;
const BREAK_W = SW + 2 * BOX_PAD;
const BREAK_H = 20 + SH + 46;
const SIGN_W = 36;
const HOP_MS = 650;

interface Pos {
  x: number;
  y: number;
  sx: number;
  sy: number;
}

/** Ten-frame look (TenFrame.tsx), drawn in SVG. */
const frameRect = (x: number, y: number, w: number, h: number, dashed?: boolean) => (
  <rect x={x} y={y} width={w} height={h} rx={8} style={{ fill: TF.bg, stroke: TF.frame }} strokeWidth={TF.frameW} strokeDasharray={dashed ? "6 4" : undefined} />
);

const tagPill = (x: number, y: number, text: string, w: number, color: string) => (
  <g>
    <rect x={x} y={y - 12} width={w} height={24} rx={12} style={{ fill: color }} />
    <text x={x + 11} y={y + 5} fontSize={15} fontWeight={800} style={{ fill: "#fff" }}>
      {text}
    </text>
  </g>
);

/** Movable elements (counters, boxes) glide to their new places; counters hop in an arc. */
function useMoves(root: RefObject<SVGSVGElement | null>, key: unknown, fast: boolean) {
  const last = useRef(new Map<string, Pos>());
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = reducedMotion();
    const next = new Map<string, Pos>();
    el.querySelectorAll<SVGGElement>("[data-mv]").forEach((node) => {
      const id = node.dataset.mv!;
      const p = { x: Number(node.dataset.x), y: Number(node.dataset.y), sx: Number(node.dataset.sx ?? 1), sy: Number(node.dataset.sy ?? 1) };
      next.set(id, p);
      const prev = last.current.get(id);
      if (!prev || reduce || typeof node.animate !== "function") return;
      if (Math.abs(prev.x - p.x) < 0.5 && Math.abs(prev.y - p.y) < 0.5 && prev.sx === p.sx && prev.sy === p.sy) return;
      const tf = (q: Pos) => `translate(${q.x}px, ${q.y}px) scale(${q.sx}, ${q.sy})`;
      const lift = node.dataset.hop ? Math.max(30, Math.abs(p.y - prev.y) / 2 + 30) : 0;
      const mid: Pos = { x: (prev.x + p.x) / 2, y: (prev.y + p.y) / 2 - lift, sx: (prev.sx + p.sx) / 2, sy: (prev.sy + p.sy) / 2 };
      node.animate([{ transform: tf(prev) }, { transform: tf(mid) }, { transform: tf(p) }], { duration: fast ? Math.round(HOP_MS * SHOW_SPEED) + 120 : HOP_MS, easing: "ease-in-out" });
    });
    last.current = next;
  }, [root, key, fast]);
}

/**
 * The Unit 7 picture (see the block comment above). `run`: "loop" plays the
 * whole story over and over, "once" plays it one time faster (Show me), "end"
 * / "start" hold that end. `playing` (Explore carousel): plays once on true,
 * holds the end, then `onFinished`. `quiet` hides the caption line (before
 * the student has picked a way). `pointAt`: help after a wrong try.
 */
export function FillTenPlayer({
  nums,
  way,
  from,
  to,
  run = "loop",
  playing,
  onFinished,
  pointAt,
  quiet,
  walk,
}: {
  nums: AddNums;
  way: Way;
  from?: Milestone;
  to?: Milestone;
  run?: Run;
  playing?: boolean;
  onFinished?: () => void;
  pointAt?: PointAt;
  quiet?: boolean;
  /**
   * Step by step (2026-12-04, StepListPlayer): scenes `from` … `to` (indices),
   * played once from the first (`still`: just the last). No caption or number
   * sentence of its own (the step list shows them). `show`: the quicker Show pace.
   */
  walk?: { from: number; to: number; still?: boolean; show?: boolean };
}) {
  ensureStyle();
  const all = fillTenScenes(nums, way);
  const scenes = walk ? all.slice(walk.from, walk.to + 1) : sliceScenes(all, from, to);
  const explore = playing !== undefined;
  const once = !walk && !explore && run === "once";
  const walkPlays = !!walk && !walk.still;
  const i = useSteps({
    count: scenes.length,
    waitOf: (k) => (walk ? (k === 0 ? WALK_FIRST_MS : walk.show ? showWait(scenes[k].wait) : scenes[k].wait) : once ? showWait(scenes[k].wait) : scenes[k].wait),
    loop: !walk && !explore && run === "loop",
    playing: walk ? walkPlays : explore ? playing : once,
    onFinished,
    keepEnd: true,
    reduceJump: true,
    endHold: walk ? 0 : explore ? 2200 : 0,
    lead: walk ? WALK_LEAD_MS : once ? SHOW_LEAD : 900,
  });
  const last = scenes.length - 1;
  const idx = walk ? (walkPlays ? Math.max(0, i) : last) : explore ? Math.max(0, i) : run === "end" || (once && reducedMotion()) ? last : run === "start" ? 0 : Math.max(0, i);
  const sc = scenes[Math.min(last, idx)];
  const svgRef = useRef<SVGSVGElement>(null);
  useMoves(svgRef, idx, once || !!walk?.show);
  const hideWords = quiet || !!walk;

  const p = fillTenParts(nums);
  const { tens, ones, take, rest, total } = p;
  // Room for the new stick from the start, so nothing jumps.
  const slots = Math.max(1, tens + (p.newTen ? 1 : 0));
  const sticksW = slots * STEP_X - 8;
  const keepW = BOX_PAD + sticksW + 16 + FW + BOX_PAD;
  const width = 8 + keepW + SIGN_W + BREAK_W;
  const height = BOX_TOP + KEEP_H + 6;
  const kx = sc.swapped ? 4 + BREAK_W + SIGN_W : 4;
  const bx = sc.swapped ? 4 : 4 + keepW + SIGN_W;
  const signX = sc.swapped ? 4 + BREAK_W + SIGN_W / 2 : 4 + keepW + SIGN_W / 2;
  // Frame and stick positions are measured inside each box (the box glides; its contents ride with it).
  const fa = { x: BOX_PAD + sticksW + 16, y: IN_TOP };
  const fbY = IN_TOP + FH + 8;
  const sf = { x: BOX_PAD, y: IN_TOP };

  /** A spot in page (SVG) coordinates: counters are drawn outside the boxes so they can fly between them. */
  const cellPos = (s: Spot): Pos => {
    if (s.at === "A" || s.at === "B") return { x: kx + fa.x + FPAD + (s.i % 5) * (FC + FG), y: (s.at === "A" ? fa.y : fbY) + FPAD + Math.floor(s.i / 5) * (FC + FG), sx: 1, sy: 1 };
    if (s.at === "X") return { x: bx + sf.x + SPAD + (s.i % 5) * (SC + SGP), y: sf.y + SPAD + Math.floor(s.i / 5) * (SC + SGP), sx: SC / FC, sy: SC / FC };
    return { x: kx + BOX_PAD + tens * STEP_X, y: IN_TOP + s.i * UNIT_H, sx: ROD_W / FC, sy: UNIT_H / FC };
  };
  /** The same spot, measured inside its own box. */
  const local = (s: Spot): Pos => {
    const q = cellPos(s);
    return { ...q, x: q.x - (s.at === "X" ? bx : kx) };
  };

  const ids = [...Array.from({ length: ones }, (_, k) => `g${k}`), ...Array.from({ length: nums.add }, (_, k) => `a${k}`)];
  const colorOf = (id: string) => {
    if (id[0] === "g") return { fill: palette.a, edge: TONE_EDGE.a };
    const j = Number(id.slice(1));
    return sc.split && j >= take ? { fill: palette.c, edge: TONE_EDGE.c } : { fill: palette.b, edge: TONE_EDGE.b };
  };
  const live = ids.filter((id) => !sc.gone.includes(id) && sc.place[id]);
  const inA = live.filter((id) => sc.place[id].at === "A").length;
  const onesInFrames = live.filter((id) => sc.place[id].at === "A" || sc.place[id].at === "B").length;
  const onesSliding = live.some((id) => sc.place[id].at === "stick");
  /** Fill the ten: the added counters now in the kept frame (the ten's part, or after the new ten, the rest). */
  const addedInA = live.filter((id) => id[0] === "a" && sc.place[id].at === "A").length;
  const inX = (k: number) => live.some((id) => sc.place[id].at === "X" && sc.place[id].i === k);
  const ring = (x: number, y: number, w: number, h: number) => (
    <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={10} fill="none" style={{ stroke: palette.c }} strokeWidth={3.5} strokeDasharray="7 4" />
  );
  const dashEmpty = sc.gapMarks || pointAt === "gap";
  const writtenFirst = nums.smallFirst ? nums.add : nums.big;
  const writtenSecond = nums.smallFirst ? nums.big : nums.add;
  const toneFirst = nums.smallFirst ? "b" : "a";
  const toneSecond = nums.smallFirst ? "a" : "b";
  const sticksNow = sc.sticks;

  return (
    <div>
      <Equation
        terms={[
          { n: writtenFirst, tone: toneFirst },
          "+",
          { n: writtenSecond, tone: toneSecond },
          "=",
          { n: total, tone: "a", unknown: !sc.solved, found: sc.solved },
        ]}
      />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${sticksNow} stick${sticksNow === 1 ? "" : "s"} and cubes in ten frames`}
        style={{ display: "block", width: "100%", maxWidth: width * 1.25, height: "auto", fontFamily: diagramFont, overflow: "visible" }}
      >
        {/* Keep box (solid green, BIG): its sticks and its ones frame. It glides when the boxes swap. */}
        <g data-mv="boxK" data-x={kx} data-y={0} style={{ transform: `translate(${kx}px, 0px)` }}>
          <rect x={0} y={BOX_TOP} width={keepW} height={KEEP_H} rx={16} style={{ fill: palette.aSoft, stroke: palette.a }} strokeWidth={4} />
          {tagPill(12, BOX_TOP, sc.end ? "End" : "🔒 Keep", sc.end ? 54 : 84, palette.a)}
          {/* Fill the ten (Mr. Lee 2026-12-03): once the ten is full, the box's number is the new ten
              (30, black), so "24 + 6" above it doesn't sit over a stale 24. The end shows the total. */}
          <text
            x={keepW / 2}
            y={BOX_TOP + KEEP_H - 12}
            textAnchor="middle"
            fontSize={34}
            fontWeight={900}
            style={{ fill: !sc.end && way === "fill" && (sc.ten || sc.newStick) ? palette.ink : palette.a }}
          >
            {sc.end ? total : way === "fill" && (sc.ten || sc.newStick) ? p.tenUp : nums.big}
          </text>
          {/* Sticks: the kept tens, then the new ten (green with an orange edge: it came from the ones). */}
          {Array.from({ length: sticksNow }, (_, k) => {
            const x = BOX_PAD + k * STEP_X;
            const isNew = sc.newStick && k === tens;
            return (
              <g key={`s${k}`} className={isNew ? "atf-pop" : undefined} style={{ transformOrigin: `${x + ROD_W / 2}px ${IN_TOP + ROD_H / 2}px`, transformBox: "view-box" }}>
                <TensStick x={x} y={IN_TOP} color={palette.a} />
                {isNew && <rect x={x - 2} y={IN_TOP - 2} width={ROD_W + 4} height={ROD_H + 4} rx={4} fill="none" style={{ stroke: palette.b }} strokeWidth={3.5} />}
              </g>
            );
          })}
          {sc.tensLabel && sticksNow > 0 && (
            <text
              className="atf-pop"
              x={BOX_PAD + (sticksNow * STEP_X - 8) / 2}
              y={IN_TOP + CONTENT_H + 16}
              textAnchor="middle"
              fontSize={18}
              fontWeight={900}
              style={{ fill: palette.ink, transformBox: "fill-box", transformOrigin: "center" }}
            >
              {sticksNow * 10}
            </text>
          )}
          {/* Ones first (Mr. Lee 2026-12-03): the Keep box reads "30 + 13": the tens under the sticks,
              the ones (counted as they hop in) under the frames. Hidden while 10 ones slide into a stick. */}
          {way === "ones" && sc.tensLabel && sticksNow > 0 && !onesSliding && (
            <>
              <text x={BOX_PAD + sticksW + 8} y={IN_TOP + CONTENT_H + 16} textAnchor="middle" fontSize={18} fontWeight={900} style={{ fill: palette.muted }}>
                +
              </text>
              <text x={fa.x + FW / 2} y={IN_TOP + CONTENT_H + 16} textAnchor="middle" fontSize={18} fontWeight={900} style={{ fill: palette.ink }}>
                {onesInFrames}
              </text>
            </>
          )}
          {/* Fill the ten (Mr. Lee 2026-12-03, like Ones first): the Keep box reads "38 + 2" as the
              ten fills, then "40 + 3" as the rest come in. Colors match the counters. */}
          {way === "fill" && addedInA > 0 && !onesSliding && (
            <text x={keepW / 2} y={IN_TOP + CONTENT_H + 16} textAnchor="middle" fontSize={18} fontWeight={900}>
              <tspan style={{ fill: sc.newStick ? palette.ink : palette.a }}>{sc.newStick ? p.tenUp : nums.big}</tspan>
              <tspan style={{ fill: palette.muted }}> + </tspan>
              <tspan style={{ fill: sc.newStick ? palette.c : palette.b }}>{addedInA}</tspan>
            </text>
          )}
          {pointAt === "sticks" && sticksNow > 0 && ring(BOX_PAD, IN_TOP, sticksNow * STEP_X - 8, ROD_H)}
          {/* Frame A: the kept number's ones. Empty boxes stay visible; "gap" dashes them (numbered once found). */}
          {frameRect(fa.x, fa.y, FW, FH, sc.zeroA && inA === 0)}
          {Array.from({ length: 10 }, (_, k) => {
            const c = local({ at: "A", i: k });
            const mark = k >= inA && dashEmpty && k >= ones;
            return (
              <g key={`ca${k}`}>
                <rect
                  x={c.x}
                  y={c.y}
                  width={FC}
                  height={FC}
                  rx={5}
                  style={mark ? { fill: palette.bSoft, stroke: palette.b } : { fill: TF.empty, stroke: TF.cell }}
                  strokeWidth={mark ? 2.5 : TF.cellW}
                  strokeDasharray={mark ? "4 3" : undefined}
                />
                {mark && sc.gapMarks && (
                  <text x={c.x + FC / 2} y={c.y + FC / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={800} style={{ fill: TONE_EDGE.b }}>
                    {k - ones + 1}
                  </text>
                )}
              </g>
            );
          })}
          {sc.zeroA && inA === 0 && (
            <text x={fa.x + FW / 2} y={fa.y + FH / 2 + 12} textAnchor="middle" fontSize={34} fontWeight={900} style={{ fill: palette.ink }}>
              0
            </text>
          )}
          {sc.ten && (
            <g className="atf-pop" style={{ transformOrigin: `${fa.x + FW}px ${fa.y}px`, transformBox: "view-box" }}>
              <rect x={fa.x + FW - 34} y={fa.y - 16} width={46} height={26} rx={13} style={{ fill: palette.a }} />
              <text x={fa.x + FW - 11} y={fa.y + 3} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: "#fff" }}>
                10!
              </text>
            </g>
          )}
          {pointAt === "ones" && ring(fa.x, fa.y, FW, FH)}
          {/* Frame B: the second frame for the ones past 10 (Ones first). */}
          {sc.frameB && (
            <g className="atf-fade">
              {frameRect(fa.x, fbY, FW, FH)}
              {Array.from({ length: 10 }, (_, k) => {
                const c = local({ at: "B", i: k });
                return <rect key={`cb${k}`} x={c.x} y={c.y} width={FC} height={FC} rx={5} style={{ fill: TF.empty, stroke: TF.cell }} strokeWidth={TF.cellW} />;
              })}
            </g>
          )}
        </g>

        {/* Break apart box (dashed orange, small): the 1-digit number. Dashed spots show where its counters started. */}
        <g data-mv="boxB" data-x={bx} data-y={0} style={{ transform: `translate(${bx}px, 0px)` }}>
          <rect x={0} y={BOX_TOP} width={BREAK_W} height={BREAK_H} rx={16} style={{ fill: palette.bSoft, stroke: palette.b }} strokeWidth={4} strokeDasharray="9 6" />
          {tagPill(10, BOX_TOP, "✂️ Break apart", 126, palette.b)}
          {frameRect(sf.x, sf.y, SW, SH)}
          {Array.from({ length: 10 }, (_, k) => {
            const c = local({ at: "X", i: k });
            const was = k < nums.add;
            const zeroSpot = sc.restZero && k === nums.add;
            const dash = was || zeroSpot;
            return (
              <g key={`cx${k}`}>
                <rect
                  x={c.x}
                  y={c.y}
                  width={SC}
                  height={SC}
                  rx={4}
                  style={dash ? { fill: "none", stroke: zeroSpot ? palette.c : palette.b } : { fill: TF.empty, stroke: TF.cell }}
                  strokeWidth={dash ? 2.5 : TF.cellW}
                  strokeDasharray={dash ? "4 3" : undefined}
                  opacity={was && inX(k) ? 0 : 1}
                />
                {zeroSpot && (
                  <text x={c.x + SC / 2} y={c.y + SC / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: palette.ink }}>
                    0
                  </text>
                )}
              </g>
            );
          })}
          {sc.split &&
            rest > 0 &&
            take > 0 &&
            (() => {
              const c = local({ at: "X", i: take });
              return <line x1={c.x - SGP / 2 - 1} x2={c.x - SGP / 2 - 1} y1={c.y - 4} y2={c.y + SC + 4} style={{ stroke: palette.b }} strokeWidth={3} strokeDasharray="4 3" strokeLinecap="round" />;
            })()}
          {pointAt === "break" && ring(sf.x, sf.y, SW, SH)}
          <text x={BREAK_W / 2} y={BOX_TOP + BREAK_H - 14} textAnchor="middle" fontSize={24} fontWeight={900}>
            <tspan style={{ fill: palette.b }}>{nums.add}</tspan>
            {sc.split && (
              <>
                <tspan style={{ fill: palette.ink }}> = </tspan>
                <tspan style={{ fill: palette.b }}>{take}</tspan>
                <tspan style={{ fill: palette.ink }}> + </tspan>
                <tspan style={{ fill: palette.c }}>{rest}</tspan>
              </>
            )}
          </text>
        </g>
        <text x={signX} y={BOX_TOP + 90} textAnchor="middle" fontSize={34} fontWeight={800} style={{ fill: palette.muted }}>
          +
        </text>

        {/* The counters: each keeps its color from start to end, and flies between the boxes. */}
        {live.map((id) => {
          const s = sc.place[id];
          const q = cellPos(s);
          const col = colorOf(id);
          return (
            <g
              key={id}
              data-mv={id}
              data-hop={s.at === "stick" ? undefined : "1"}
              data-x={q.x}
              data-y={q.y}
              data-sx={q.sx}
              data-sy={q.sy}
              style={{ transform: `translate(${q.x}px, ${q.y}px) scale(${q.sx}, ${q.sy})`, transformOrigin: "0 0" }}
            >
              <rect x={0} y={0} width={FC} height={FC} rx={5} style={{ fill: col.fill, stroke: col.edge }} strokeWidth={2} />
            </g>
          );
        })}
      </svg>
      {/* The number sentence, one line per move (not read aloud: "Read all" would speak lines still hidden). */}
      {!hideWords && <NumberSentence nums={nums} way={way} stage={sc.chain} />}
      {!hideWords && (
        <StepSay style={{ marginTop: 8 }}>
          {sc.say}
        </StepSay>
      )}
    </div>
  );
}

type ChainTok = number | "+" | { v: number; tone: "a" | "b" | "c" };
interface ChainRow {
  /** The scene `chain` value at which this line appears. */
  stage: number;
  toks: ChainTok[];
}

/**
 * The lines of the number sentence under the picture (user request
 * 2026-11-30, MG2 Unit 7: show every step in numbers, not just the picture).
 *   Ones first 26 + 8: = 20 + 6 + 8 · = 20 + 14 · = 20 + 10 + 4 · = 30 + 4 · = 34
 *   Fill the ten 38 + 5: = 38 + 2 + 3 · = 40 + 3 · = 43
 * Landing on a ten (36 + 4) skips "= 40 + 0": that line would show the total early.
 * Stage 5 is the end (the total).
 */
export function chainRows(n: AddNums, way: Way): ChainRow[] {
  const { tens, ones, sum, newTen, take, rest, tenUp, total } = fillTenParts(n);
  const T = tens * 10;
  const end: ChainRow = { stage: 5, toks: [total] };
  if (way === "fill") {
    if (!newTen) return [end];
    // Landing on a ten (Mr. Lee 2026-12-03): 36 + 4 = 30 + 10 = 40, shown when the new stick forms.
    if (rest === 0) return [{ stage: 2, toks: [{ v: T, tone: "a" }, "+", 10] }, end];
    return [
      { stage: 1, toks: [{ v: n.big, tone: "a" }, "+", { v: take, tone: "b" }, "+", { v: rest, tone: "c" }] },
      { stage: 2, toks: [tenUp, "+", { v: rest, tone: "c" }] },
      end,
    ];
  }
  if (ones === 0) return [end];
  const rows: ChainRow[] = [
    { stage: 1, toks: [{ v: T, tone: "a" }, "+", { v: ones, tone: "a" }, "+", { v: n.add, tone: "b" }] },
    { stage: 2, toks: [{ v: T, tone: "a" }, "+", sum] },
  ];
  if (newTen && rest > 0) {
    rows.push({ stage: 3, toks: [{ v: T, tone: "a" }, "+", 10, "+", { v: rest, tone: "c" }] });
    rows.push({ stage: 4, toks: [{ v: tenUp, tone: "a" }, "+", { v: rest, tone: "c" }] });
  }
  rows.push(end);
  return rows;
}

const TONE_TEXT = { a: palette.a, b: palette.b, c: palette.c } as const;

/** One token of a number-sentence line, in its part's color. */
const tok = (t: ChainTok, k: number) =>
  t === "+" ? (
    <span key={k} style={{ color: palette.muted }}>
      {" + "}
    </span>
  ) : typeof t === "number" ? (
    <span key={k}>{t}</span>
  ) : (
    <span key={k} style={{ color: TONE_TEXT[t.tone] }}>
      {t.v}
    </span>
  );

/** "38 + 5" then one "= …" line per move, "=" signs lined up. Hidden until its first line. */
function NumberSentence({ nums, way, stage }: { nums: AddNums; way: Way; stage: number }) {
  const rows = chainRows(nums, way).filter((r) => r.stage <= stage);
  if (rows.length === 0) return null;
  return (
    <div
      aria-hidden="true"
      style={{ display: "grid", gridTemplateColumns: "auto auto", justifyContent: "center", columnGap: 10, rowGap: 2, marginTop: 6, fontSize: "1.45rem", fontWeight: 800, lineHeight: 1.25, whiteSpace: "pre" }}
    >
      <span />
      <span>
        <span style={{ color: palette.a }}>{nums.big}</span>
        <span style={{ color: palette.muted }}>{" + "}</span>
        <span style={{ color: palette.b }}>{nums.add}</span>
      </span>
      {rows.map((r) => (
        <Fragment key={r.stage}>
          <span className="atf-fade" style={{ color: palette.muted }}>
            =
          </span>
          <span className="atf-fade">{r.toks.map(tok)}</span>
        </Fragment>
      ))}
    </div>
  );
}

// ----------------------------------------------------------------------------
// Step by step (Mr. Lee 2026-12-04: the MG5 Extending step design, here for
// Unit 7's Watch pictures, Check show-its and Practice Show me). The scenes
// above are grouped into short steps (Scene.step); each step lists its caption
// and, under it, the number-sentence line it adds. The picture for a step plays
// that step's scenes once, from the end of the step before (FillTenPlayer `walk`).
// ----------------------------------------------------------------------------

export interface FillTenStep extends ListStep {
  role: StepRole;
  /** The step's scenes (indices into fillTenScenes). */
  first: number;
  last: number;
}

const WALK_LEAD_MS = 250;
const WALK_FIRST_MS = 150;
/** Room for a hop or slide to land and a "10!" to pop after the last scene change. */
const LAND_MS = HOP_MS + 300;

/** How long the picture takes to play scenes `a` … `b` from scene `a − 1` (or from `a` when it is 0). */
function walkMs(all: Scene[], a: number, b: number, show: boolean): number {
  const from = Math.max(0, a - 1);
  if (b <= from) return 0;
  let ms = WALK_LEAD_MS + WALK_FIRST_MS;
  for (let k = from + 1; k < b; k++) ms += show ? showWait(all[k].wait) : all[k].wait;
  return ms + (show ? Math.round(LAND_MS * SHOW_SPEED) + 120 : LAND_MS);
}

/** The number-sentence line(s) a step adds: the problem ("38 + 5") on the first step, then "= …" lines. */
function ChainWork({ nums, rows, head }: { nums: AddNums; rows: ChainRow[]; head: boolean }) {
  return (
    <span style={{ display: "grid", gridTemplateColumns: "auto auto", justifyContent: "start", columnGap: 8, marginTop: 2, fontSize: "1.25rem", lineHeight: 1.3, whiteSpace: "pre" }}>
      {head && (
        <>
          <span />
          <span>
            <span style={{ color: palette.a }}>{nums.big}</span>
            <span style={{ color: palette.muted }}>{" + "}</span>
            <span style={{ color: palette.b }}>{nums.add}</span>
          </span>
        </>
      )}
      {rows.map((r) => (
        <Fragment key={r.stage}>
          <span style={{ color: palette.muted }}>=</span>
          <span>{r.toks.map(tok)}</span>
        </Fragment>
      ))}
    </span>
  );
}

/**
 * A caption's numbers in the picture's colors (color match, all labs): the kept
 * number green, the number added (and the part that fills the ten) orange, the
 * rest violet. Listed in the order they are said.
 */
function capTones(n: AddNums, way: Way, role: StepRole): [number, WordTone][] {
  const { ones, gap, take, rest, newTen } = fillTenParts(n);
  switch (role) {
    case "keep":
      // 5 + 38: "5 + 38. Keep the bigger number whole: 38." (5 orange, 38 green, like the boxes).
      return n.smallFirst ? [[n.add, "b"], [n.big, "a"], [n.big, "a"]] : way === "fill" ? [[n.big, "a"]] : [[ones, "a"], [n.add, "b"]];
    case "gap":
      return [[n.big, "a"], [gap, "b"]];
    case "split":
      return rest > 0 ? [[n.add, "b"], [take, "b"], [rest, "c"]] : [[n.add, "b"], [0, "c"]];
    case "fill":
      return rest > 0 ? [[take, "b"], [n.add, "b"], [n.big, "a"], [take, "b"]] : [[n.add, "b"], [0, "c"]];
    case "filled":
      return [[n.big, "a"], [take, "b"]];
    case "goIn":
      return [[n.add, "b"]];
    case "together":
      // A whole ten first: "The 5 go in." (5 orange, like the cubes; step round 3, E3-03).
      // "Put the ones together." has no number.
      return ones > 0 ? [] : [[n.add, "b"]];
    case "make10":
      return [[ones, "a"], [take, "b"]];
    case "onesAll":
      return [[ones, "a"], [n.add, "b"]];
    case "rest":
    case "more":
    case "slide":
      return rest > 0 ? [[rest, "c"]] : [];
    case "end":
      return way === "fill" && !newTen ? [[n.big, "a"], [n.add, "b"]] : rest > 0 ? [[rest, "c"]] : [];
    default:
      return [];
  }
}

/** The Watch steps for `n` the way `way` (captions, number-sentence lines, timing). */
export function fillTenSteps(n: AddNums, way: Way): FillTenStep[] {
  const all = fillTenScenes(n, way);
  const rows = chainRows(n, way);
  const out: FillTenStep[] = [];
  all.forEach((sc, i) => {
    if (sc.step || out.length === 0) {
      const role = sc.step?.role ?? "keep";
      const text = sc.step?.cap ?? sc.say;
      out.push({ role, cap: seqTones(text, capTones(n, way, role)), speak: text, first: i, last: i });
    } else out[out.length - 1].last = i;
  });
  let shown = 0;
  for (const st of out) {
    const reached = Math.max(shown, ...all.slice(st.first, st.last + 1).map((x) => x.chain));
    const mine = rows.filter((r) => r.stage > shown && r.stage <= reached);
    const head = all.slice(st.first, st.last + 1).some((x) => x.m === "start");
    if (head || mine.length > 0) st.work = <ChainWork nums={n} rows={mine} head={head} />;
    shown = reached;
    st.animMs = walkMs(all, st.first, st.last, false);
    st.showMs = walkMs(all, st.first, st.last, true);
  }
  return out;
}

/** The index of the step with `role` (a Check "Look here" target); 0 if this problem has none. */
export function fillTenStepOf(n: AddNums, way: Way, role: StepRole): number {
  return Math.max(0, fillTenSteps(n, way).findIndex((s) => s.role === role));
}

/** StepListPlayer's `draw` for Unit 7's picture. */
export function fillTenDraw(n: AddNums, way: Way, steps: FillTenStep[] = fillTenSteps(n, way)): DrawStep {
  const DrawIt = (i: number, mode: DrawMode, show: boolean) => {
    const st = steps[Math.max(0, Math.min(steps.length - 1, i))];
    // The start of step i: the end of step i − 1 (step 1: the problem as given, before the swap).
    if (mode === "start") return <FillTenPlayer nums={n} way={way} walk={{ from: Math.max(0, st.first - 1), to: Math.max(0, st.first - 1), still: true }} />;
    if (mode === "end") return <FillTenPlayer nums={n} way={way} walk={{ from: st.last, to: st.last, still: true }} />;
    return <FillTenPlayer nums={n} way={way} walk={{ from: Math.max(0, st.first - 1), to: st.last, show }} />;
  };
  return DrawIt;
}

/**
 * The steps that take the picture from milestone `from` to `to` (as FillTenPlayer
 * `from` / `to`: from the start when `from` is left out). Every milestone ends a step.
 */
export function fillTenStepRange(n: AddNums, way: Way, from?: Milestone, to?: Milestone): [number, number] | null {
  const all = fillTenScenes(n, way);
  const steps = fillTenSteps(n, way);
  const fi = from ? all.findIndex((x) => x.m === from) : -1;
  const tiRaw = to ? all.findIndex((x) => x.m === to) : all.length - 1;
  const ti = tiRaw < 0 ? all.length - 1 : tiRaw;
  const ks = steps.map((s, k) => (s.last > fi && s.last <= ti ? k : -1)).filter((k) => k >= 0);
  return ks.length > 0 ? [ks[0], ks[ks.length - 1]] : null;
}

/**
 * A Check show-it or a Practice Show me: only the steps from `from` to `to`, in
 * the step player, with no voice of its own (the Check reads its "Watch" line).
 */
export function FillTenShow({ nums, way, from, to }: { nums: AddNums; way: Way; from?: Milestone; to?: Milestone }) {
  const steps = fillTenSteps(nums, way);
  const r = fillTenStepRange(nums, way, from, to);
  if (!r) return <FillTenPlayer nums={nums} way={way} to={to} run="end" />;
  return <StepListPlay steps={steps} draw={fillTenDraw(nums, way, steps)} from={r[0]} to={r[1]} />;
}

/** How long FillTenShow plays (a Practice Show me's `showMeHoldMs`). */
export function fillTenShowMs(n: AddNums, way: Way, from?: Milestone, to?: Milestone): number {
  const r = fillTenStepRange(n, way, from, to);
  return r ? listShowMs(fillTenSteps(n, way).slice(r[0], r[1] + 1)) : 0;
}

/**
 * The small picture on a "way" button (Explore tabs and Practice's "Pick a
 * way"), the same every time so it names the way, not a problem's numbers:
 * Fill the ten = a green stick beside a filled frame; Ones first = green and
 * orange cubes being put together.
 */
export function WayIcon({ way }: { way: Way }) {
  const cell = 9;
  const g = 2;
  if (way === "fill") {
    return (
      <svg viewBox="0 0 84 34" width={84} height={34} aria-hidden="true" style={{ display: "block" }}>
        <rect x={2} y={2} width={10} height={30} rx={2} style={{ fill: palette.a }} />
        <rect x={18} y={5} width={5 * cell + 4 * g + 6} height={2 * cell + g + 6} rx={4} style={{ fill: "#fff", stroke: TF.frame }} strokeWidth={2} />
        {Array.from({ length: 10 }, (_, k) => (
          <rect key={k} x={21 + (k % 5) * (cell + g)} y={8 + Math.floor(k / 5) * (cell + g)} width={cell} height={cell} rx={2} style={{ fill: k < 7 ? palette.a : palette.b }} />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 84 34" width={84} height={34} aria-hidden="true" style={{ display: "block" }}>
      {Array.from({ length: 3 }, (_, k) => (
        <rect key={`g${k}`} x={4 + k * 12} y={12} width={10} height={10} rx={2} style={{ fill: palette.a }} />
      ))}
      <text x={46} y={22} fontSize={14} fontWeight={800} style={{ fill: palette.muted }}>
        +
      </text>
      {Array.from({ length: 2 }, (_, k) => (
        <rect key={`o${k}`} x={58 + k * 12} y={12} width={10} height={10} rx={2} style={{ fill: palette.b }} />
      ))}
    </svg>
  );
}

// ============================================================================
// AddNinePicture — Unit 7's optional Challenge (user decision 2, 2026-11-29):
// "Adding 9? Add 10. Take 1 back." 45 + 9: an orange "+10" of 10 stacked
// cubes joins the sticks (55), then its top cube is taken back (54) and a
// small orange "9" shows what is left of it. The kept number (green) is never
// touched (u7 round 2, C2-03). stage 0 = before, 1 = the ten added, 2 = one
// taken back. `pop`: this stage's change pops in. `pointAt` (help): "ten"
// rings the added ten, "top" rings its top cube.
// ============================================================================

export function AddNinePicture({ big, stage, pop, pointAt }: { big: number; stage: 0 | 1 | 2; pop?: boolean; pointAt?: "ten" | "top" }) {
  ensureStyle();
  const tens = Math.floor(big / 10);
  const ones = big % 10;
  const sticksW = (tens + 1) * STEP_X - 8;
  const fx = BOX_PAD + sticksW + 16;
  const width = fx + FW + BOX_PAD;
  const height = IN_TOP + ROD_H + 34;
  const cell = (k: number) => ({ x: fx + FPAD + (k % 5) * (FC + FG), y: IN_TOP + FPAD + Math.floor(k / 5) * (FC + FG) });
  const newX = BOX_PAD + tens * STEP_X;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${stage >= 1 ? tens + 1 : tens} sticks and ${ones} cubes`}
      style={{ display: "block", width: "100%", maxWidth: width * 1.4, height: "auto", fontFamily: diagramFont, overflow: "visible" }}
    >
      {Array.from({ length: tens }, (_, k) => (
        <TensStick key={k} x={BOX_PAD + k * STEP_X} y={IN_TOP} color={palette.a} />
      ))}
      {stage >= 1 ? (
        <g className={pop && stage === 1 ? "atf-pop" : undefined} style={{ transformOrigin: `${newX + ROD_W / 2}px ${IN_TOP + ROD_H / 2}px`, transformBox: "view-box" }}>
          {/* The added ten as 10 stacked orange cubes, so one can be taken back. */}
          {Array.from({ length: 10 }, (_, k) => {
            const back = stage === 2 && k === 0;
            return (
              <rect key={k} x={newX} y={IN_TOP + k * UNIT_H} width={ROD_W} height={UNIT_H} rx={2} style={{ fill: palette.b, stroke: palette.paper }} strokeWidth={1.5} opacity={back ? 0.3 : 1}>
                {/* Show me: the top cube fades out (about 1 s). */}
                {back && pop && !reducedMotion() && <animate attributeName="opacity" from="1" to="0.3" dur="1s" fill="freeze" />}
              </rect>
            );
          })}
        </g>
      ) : (
        <g>
          <rect x={newX} y={IN_TOP} width={ROD_W} height={ROD_H} rx={3} fill="none" style={{ stroke: palette.b }} strokeWidth={2.5} strokeDasharray="5 4" />
          <text x={newX + ROD_W / 2} y={IN_TOP - 8} textAnchor="middle" fontSize={14} fontWeight={800} style={{ fill: TONE_EDGE.b }}>
            +10
          </text>
        </g>
      )}
      {stage === 2 && (
        <g className={pop ? "atf-pop" : undefined} style={{ transformOrigin: `${newX + ROD_W / 2}px ${IN_TOP + UNIT_H / 2}px`, transformBox: "view-box" }}>
          <text x={newX + ROD_W / 2} y={IN_TOP + UNIT_H - 1} textAnchor="middle" fontSize={16} fontWeight={900} style={{ fill: palette.ink }}>
            ✕
          </text>
          <text x={newX + ROD_W / 2} y={IN_TOP + ROD_H + 22} textAnchor="middle" fontSize={18} fontWeight={900} style={{ fill: TONE_EDGE.b }}>
            9
          </text>
        </g>
      )}
      {pointAt === "ten" && <rect x={newX - 6} y={IN_TOP - 6} width={ROD_W + 12} height={ROD_H + 12} rx={8} fill="none" style={{ stroke: palette.c }} strokeWidth={3.5} strokeDasharray="7 4" />}
      {pointAt === "top" && <rect x={newX - 5} y={IN_TOP - 5} width={ROD_W + 10} height={UNIT_H + 10} rx={6} fill="none" style={{ stroke: palette.c }} strokeWidth={3.5} strokeDasharray="5 3" />}
      {frameRect(fx, IN_TOP, FW, FH)}
      {Array.from({ length: 10 }, (_, k) => {
        const c = cell(k);
        const filled = k < ones;
        return <rect key={k} x={c.x} y={c.y} width={FC} height={FC} rx={5} style={filled ? { fill: palette.a, stroke: TONE_EDGE.a } : { fill: TF.empty, stroke: TF.cell }} strokeWidth={2} />;
      })}
    </svg>
  );
}
