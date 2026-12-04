import { useEffect, useRef, useState } from "react";
import { palette, diagramFont } from "../lib/palette";
import { TensStick } from "./BaseTenBlocks";
import { LEAD_IN_MS, countStepMs } from "./countPace";
import { BLUE, GREEN, ORANGE, VIOLET } from "./placeColors";

/*
 * Base-ten blocks to 999 (still picture): hundreds flats (big squares, green),
 * tens sticks (blue), ones cubes (orange), left to right, the way the moving
 * Explore pictures draw them (BlockFramePlayer.tsx). Used by the Checks,
 * Practice and Tests. Sticks are the shared `TensStick` (shared/anim/BaseTenBlocks),
 * scaled to the flat's height. Chunk by 5: flats, sticks and cubes go in rows
 * of 5; 11+ loose sticks (Unit 1's "14 tens") go in rows of 10 with a gap after
 * 5, so each full row is 10 tens.
 *
 * Help: `ring` outlines a part (a 0 part gets a dashed empty spot in its color);
 * `count` numbers a part's pieces (1, 2, 3 …) or writes the running total
 * (100, 200, 300, 310 …), one a second with `along` (CFU show-it, Show me).
 * `worth` writes what each part is worth under it (200, 50, 3).
 * `plain` draws every piece grey (Tests: no color cues).
 * Built for MG5 Place Value to 1000 (2026-12-03); moved to shared/anim the same day
 * (was MG5/PlaceValueTo1000Lab/diagrams/Blocks3.tsx). Grades 2+ labs with hundreds.
 */

export type Part = "h" | "t" | "o";

export interface Blocks3Props {
  h: number;
  t: number;
  o: number;
  /** Outline a part (or each full row of 10 sticks: "tenRows"). */
  ring?: Part | "tenRows";
  /** Draw a dashed spot for every part that is 0. */
  showEmpty?: boolean;
  /** Number the pieces: one part counted 1, 2, 3 …, or "all" as a running total (100, 200, 210 …). */
  count?: { part: Part | "all"; along?: boolean };
  /** Write what each listed part is worth under it. */
  worth?: Part[];
  /** Grey pieces, no colors (Tests). */
  plain?: boolean;
  /** Smaller pieces (two numbers stacked, Unit 4). */
  size?: "md" | "sm";
  /** The first n sticks are violet (they move or bundle). */
  violetTens?: number;
  /** With ring "tenRows": write 100 beside each full row of 10 sticks. */
  rowValue?: boolean;
  /** Called when a count-along has finished. */
  onDone?: () => void;
  /** Accessible label (default: "3 big squares, 4 sticks and 2 cubes"). */
  label?: string;
}

const GREY = "#8792a6";

export function Blocks3({ h, t, o, ring, showEmpty, count, worth = [], plain, size = "md", violetTens = 0, rowValue, onDone, label }: Blocks3Props) {
  const F = size === "sm" ? 40 : 60; // flat side = stick height
  const FG = size === "sm" ? 5 : 7; // gap between flats
  const S = F / 130; // TensStick is 22 × 130
  const SW = 22 * S; // stick width
  const SP = SW + (size === "sm" ? 5 : 7); // stick pitch
  const C = size === "sm" ? 10 : 15; // cube side
  const CP = C + (size === "sm" ? 3 : 4); // cube pitch
  const GAP = size === "sm" ? 12 : 18; // between parts
  const TOP = 8;
  const labelRoom = count || worth.length ? 20 : 0;

  // Layout ------------------------------------------------------------------
  const flatCols = Math.min(Math.max(h, showEmpty && h === 0 ? 1 : 0), 5);
  const flatRows = h > 0 ? Math.ceil(h / 5) : flatCols ? 1 : 0;
  const flatX = (i: number) => 8 + (i % 5) * (F + FG);
  const flatY = (i: number) => TOP + Math.floor(i / 5) * (F + FG);
  const flatsW = flatCols ? flatCols * (F + FG) - FG : 0;

  const tenRow = t > 10 ? 10 : 5;
  const tShow = t;
  const emptyT = t === 0 && (showEmpty || ring === "t" || count?.part === "t");
  const stickCols = t > 0 ? Math.min(t, tenRow) : emptyT ? 1 : 0;
  const stickRows = t > 0 ? Math.ceil(t / tenRow) : emptyT ? 1 : 0;
  const tx0 = 8 + flatsW + (flatsW ? GAP : 0);
  const midGap = (k: number) => (tenRow === 10 && k % 10 >= 5 ? SP * 0.6 : 0);
  const stickX = (j: number) => tx0 + (j % tenRow) * SP + midGap(j);
  const rowH = F + FG + (count?.part === "t" ? 14 : 0);
  const stickY = (j: number) => TOP + Math.floor(j / tenRow) * rowH;
  const sticksW = t > 0 ? (stickCols - 1) * SP + SW + (tenRow === 10 && stickCols > 5 ? SP * 0.6 : 0) : emptyT ? SW + 10 : 0;

  const emptyO = o === 0 && (showEmpty || ring === "o" || count?.part === "o");
  const ox0 = tx0 + sticksW + (sticksW ? GAP : 0);
  const cubeX = (k: number) => ox0 + (k % 5) * CP;
  const cubeY = (k: number) => TOP + Math.floor(k / 5) * CP;
  const cubesW = o > 0 ? Math.min(o, 5) * CP - (CP - C) : emptyO ? C * 2 + 6 : 0;

  const width = Math.max(ox0 + cubesW + 10, t >= 10 && ring === "tenRows" && rowValue ? tx0 + sticksW + 52 : 0, 120);
  const partsH = Math.max(flatRows * (F + FG) - FG, stickRows * rowH - FG, o > 0 ? Math.ceil(o / 5) * CP : emptyO ? C : 0, F);
  const height = TOP + partsH + labelRoom + 10;

  const col = (p: Part) => (plain ? GREY : p === "h" ? GREEN : p === "t" ? BLUE : ORANGE);

  // Count-along --------------------------------------------------------------
  const order: { part: Part; idx: number }[] = [];
  if (count) {
    const parts: Part[] = count.part === "all" ? ["h", "t", "o"] : [count.part];
    for (const p of parts) {
      const n = p === "h" ? h : p === "t" ? t : o;
      for (let k = 0; k < n; k++) order.push({ part: p, idx: k });
    }
  }
  const total = order.length;
  const [shown, setShown] = useState(count?.along ? 0 : total);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (!count?.along) {
      setShown(total);
      return;
    }
    setShown(0);
    let k = 0;
    let iv: number | undefined;
    const lead = window.setTimeout(() => {
      const tick = () => {
        k += 1;
        setShown(k);
        if (k >= Math.max(1, total)) {
          window.clearInterval(iv);
          doneRef.current?.();
        }
      };
      tick();
      if (k < total) iv = window.setInterval(tick, countStepMs());
    }, LEAD_IN_MS);
    return () => {
      window.clearTimeout(lead);
      window.clearInterval(iv);
    };
  }, [count?.along, count?.part, total]);
  /** The label for piece `idx` of part `p`, or null if not counted yet. */
  const labelOf = (p: Part, idx: number): string | null => {
    if (!count) return null;
    const pos = order.findIndex((x) => x.part === p && x.idx === idx);
    if (pos < 0 || pos >= shown) return null;
    if (count.part !== "all") return String(idx + 1);
    // Running total.
    let v = 0;
    for (let k = 0; k <= pos; k++) v += order[k].part === "h" ? 100 : order[k].part === "t" ? 10 : 1;
    return String(v);
  };
  const runningTotal = count?.part === "all" && shown > 0 ? labelOf(order[shown - 1].part, order[shown - 1].idx) : null;
  // A 0 part being counted shows a big "0" once the count reaches it.
  const zeroShown = (p: Part) => count && (count.part === p || count.part === "all") && shown >= total;

  const ringBox = (x: number, y: number, w: number, hh: number, key: string) => (
    <rect key={key} x={x - 5} y={y - 5} width={w + 10} height={hh + 10} rx={9} fill="none" style={{ stroke: VIOLET }} strokeWidth={3} strokeDasharray="7 4" />
  );
  const emptySpot = (x: number, y: number, w: number, hh: number, p: Part, key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={hh} rx={5} fill="none" style={{ stroke: col(p) }} strokeWidth={2.5} strokeDasharray="5 4" />
      {zeroShown(p) && (
        <text x={x + w / 2} y={y + hh / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={900} style={{ fill: palette.ink }}>
          0
        </text>
      )}
    </g>
  );

  const worthY = TOP + partsH + 17;
  const aria =
    label ??
    `${h} big square${h === 1 ? "" : "s"}, ${t} stick${t === 1 ? "" : "s"} and ${o} cube${o === 1 ? "" : "s"}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={aria}
      style={{ display: "block", width: "100%", maxWidth: width * (size === "sm" ? 1.1 : 1.25), height: "auto", fontFamily: diagramFont }}
    >
      {/* Flats (hundreds): a 10 × 10 grid. */}
      {Array.from({ length: h }, (_, i) => {
        const x = flatX(i);
        const y = flatY(i);
        const lab = labelOf("h", i);
        return (
          <g key={`h${i}`}>
            <rect x={x} y={y} width={F} height={F} rx={3} style={{ fill: col("h"), stroke: palette.paper }} strokeWidth={1.5} />
            {Array.from({ length: 9 }, (_, k) => (
              <g key={k} style={{ stroke: palette.paper }} opacity={0.6} strokeWidth={0.8}>
                <line x1={x} y1={y + ((k + 1) * F) / 10} x2={x + F} y2={y + ((k + 1) * F) / 10} />
                <line x1={x + ((k + 1) * F) / 10} y1={y} x2={x + ((k + 1) * F) / 10} y2={y + F} />
              </g>
            ))}
            {lab && (
              <g>
                <rect x={x + F / 2 - 18} y={y + F / 2 - 13} width={36} height={24} rx={6} style={{ fill: palette.paper }} opacity={0.92} />
                <text x={x + F / 2} y={y + F / 2 + 6} textAnchor="middle" fontSize={size === "sm" ? 13 : 16} fontWeight={900} style={{ fill: palette.ink }}>
                  {lab}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {h === 0 && (showEmpty || ring === "h") && emptySpot(8, TOP, F, F, "h", "eh")}
      {/* Sticks (tens). */}
      {Array.from({ length: tShow }, (_, j) => {
        const x = stickX(j);
        const y = stickY(j);
        const lab = labelOf("t", j);
        const c = j < violetTens ? VIOLET : col("t");
        return (
          <g key={`t${j}`}>
            <g transform={`translate(${x} ${y}) scale(${S})`}>
              <TensStick x={0} y={0} color={c} />
            </g>
            {lab && count?.part !== "all" && (
              <text x={x + SW / 2} y={y + F + 13} textAnchor="middle" fontSize={11} fontWeight={800} style={{ fill: palette.ink }}>
                {lab}
              </text>
            )}
            {lab && count?.part === "all" && <circle cx={x + SW / 2} cy={y + F / 2} r={3.5} style={{ fill: palette.paper }} />}
          </g>
        );
      })}
      {emptyT && emptySpot(tx0, TOP, SW + 10, F, "t", "et")}
      {/* Cubes (ones). */}
      {Array.from({ length: o }, (_, k) => {
        const x = cubeX(k);
        const y = cubeY(k);
        const lab = labelOf("o", k);
        return (
          <g key={`o${k}`}>
            <rect x={x} y={y} width={C} height={C} rx={3} style={{ fill: col("o"), stroke: palette.paper }} strokeWidth={1.2} />
            {lab && count?.part !== "all" && (
              <text x={x + C / 2} y={y + C / 2 + 4} textAnchor="middle" fontSize={size === "sm" ? 8 : 10} fontWeight={800} style={{ fill: "var(--on-q, #ffffff)" }}>
                {lab}
              </text>
            )}
            {lab && count?.part === "all" && <circle cx={x + C / 2} cy={y + C / 2} r={3} style={{ fill: palette.paper }} />}
          </g>
        );
      })}
      {emptyO && emptySpot(ox0, TOP, C * 2 + 6, C + 6, "o", "eo")}
      {/* Rings (help). */}
      {ring === "h" && h > 0 && ringBox(8, TOP, flatsW, flatRows * (F + FG) - FG, "rh")}
      {ring === "h" && h === 0 && ringBox(8, TOP, F, F, "rh0")}
      {ring === "t" && t > 0 && ringBox(tx0, TOP, sticksW, stickRows * rowH - FG, "rt")}
      {ring === "t" && t === 0 && ringBox(tx0, TOP, SW + 10, F, "rt0")}
      {ring === "o" && o > 0 && ringBox(ox0, TOP, cubesW, Math.ceil(o / 5) * CP - (CP - C), "ro")}
      {ring === "o" && o === 0 && ringBox(ox0, TOP, C * 2 + 6, C + 6, "ro0")}
      {ring === "tenRows" &&
        Array.from({ length: Math.floor(t / 10) }, (_, r) => (
          <g key={`tr${r}`}>
            {ringBox(tx0, TOP + r * rowH, 9 * SP + SW + SP * 0.6, F, `trr${r}`)}
            {rowValue && (
              <text x={tx0 + 9 * SP + SW + SP * 0.6 + 12} y={TOP + r * rowH + F / 2 + 6} fontSize={16} fontWeight={900} style={{ fill: plain ? palette.ink : GREEN }}>
                100
              </text>
            )}
          </g>
        ))}
      {/* What each part is worth, under it. */}
      {worth.includes("h") && h > 0 && (
        <text x={8 + flatsW / 2} y={worthY} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: plain ? palette.ink : GREEN }}>
          {h * 100}
        </text>
      )}
      {worth.includes("t") && t > 0 && (
        <text x={tx0 + sticksW / 2} y={worthY} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: plain ? palette.ink : BLUE }}>
          {t * 10}
        </text>
      )}
      {worth.includes("o") && o > 0 && (
        <text x={ox0 + cubesW / 2} y={worthY} textAnchor="middle" fontSize={17} fontWeight={900} style={{ fill: plain ? palette.ink : ORANGE }}>
          {o}
        </text>
      )}
      {runningTotal && (
        <text x={width - 8} y={TOP + partsH + 17} textAnchor="end" fontSize={20} fontWeight={900} style={{ fill: palette.ink }}>
          {runningTotal}
        </text>
      )}
    </svg>
  );
}
