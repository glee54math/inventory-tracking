import type { ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { QA, QB, QC } from "../../../shared/engine/controls";
import { QH } from "../../../shared/components/colorWords";

/*
 * MG5 Measurement, Money and Data: colors and picture pieces (built 2026-12-04
 * from the approved mockup; decisions-2026-12-04.md).
 *
 * Colors (words match the picture in Explore, Check and Practice; never Tests):
 *   - Lengths, start numbers, the first object: BLUE (tone a). The second
 *     object, the part that joins or is cut off: ORANGE (tone b). Totals and
 *     answers: VIOLET (tone c).
 *   - Clock: the hour hand (short) BLUE, the minute hand (long) ORANGE
 *     (shared ClockPlayer colors, decision 2).
 *   - Coins (decision 4): quarter BLUE edge, dime ORANGE, nickel TEAL, penny
 *     BROWN; bills GREEN. Real colors and sizes (copper penny, silver others; a
 *     dime smaller than a penny); the value is printed on the coin except on the
 *     Test.
 * Each piece below is a node for a `txt` piece of a StepFrameKit Scene, so it
 * can slide, and is also drawn still in Practice and Tests.
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const GREEN = "var(--qh, #16a34a)";
export const TEAL = "var(--mmd-teal, #0d9488)";
export const BROWN = "var(--mmd-brown, #a16207)";
export const PINK = "var(--mmd-pink, #db2777)";
export const SLATE = "var(--mmd-slate, #64748b)";
export const INK = palette.ink;

/** Colored words (Explore / Check / Practice only). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const B = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
export const Tl = ({ children }: { children: ReactNode }) => <span className="mmd-teal-text">{children}</span>;
export const Br = ({ children }: { children: ReactNode }) => <span className="mmd-brown-text">{children}</span>;
export const Pk = ({ children }: { children: ReactNode }) => <span className="mmd-pink-text">{children}</span>;

// ---------------------------------------------------------------------------
// Ruler
// ---------------------------------------------------------------------------

export const RULER_PAD = 12;
export const RULER_H = 42;

/** A ruler from 0 to n, `u` px per unit, with its unit name at the right end. */
export function RulerNode({ n, u, unit }: { n: number; u: number; unit: string }) {
  const W = n * u + RULER_PAD * 2;
  const ticks: ReactNode[] = [];
  for (let i = 0; i <= n; i++) {
    const x = RULER_PAD + i * u;
    ticks.push(<line key={`t${i}`} x1={x} y1={0} x2={x} y2={14} stroke="#78350f" strokeWidth={2} />);
    if (u >= 16 || i % 2 === 0)
      ticks.push(
        <text key={`n${i}`} x={x} y={30} fontSize={u < 20 ? 11 : 14} textAnchor="middle" fontWeight={700} fill="#78350f" fontFamily={diagramFont}>
          {i}
        </text>
      );
    if (u >= 24 && i < n) ticks.push(<line key={`h${i}`} x1={x + u / 2} y1={0} x2={x + u / 2} y2={8} stroke="#78350f" strokeWidth={1} />);
  }
  return (
    <svg width={W} height={RULER_H} style={{ display: "block" }} aria-hidden>
      <rect x={0.5} y={0.5} width={W - 1} height={RULER_H - 2} rx={4} fill="#fef3c7" stroke="#b45309" />
      {ticks}
      <text x={W - 5} y={RULER_H - 4} fontSize={10} textAnchor="end" fill="#92400e" fontFamily={diagramFont}>
        {unit}
      </text>
    </svg>
  );
}

/** A label inside an object bar (white on the bar's color). */
export const BarLabel = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span style={{ display: "block", fontSize: 13, fontWeight: 800, color: dark ? INK : "#fff", fontFamily: diagramFont }}>{children}</span>
);

/** A count number in a ring under a ruler / bar ("1", "2" …). */
export const CountMark = ({ n, color }: { n: ReactNode; color: string }) => (
  <span
    style={{
      display: "inline-grid",
      placeItems: "center",
      minWidth: 22,
      height: 22,
      padding: "0 3px",
      borderRadius: 11,
      background: "var(--card, #fff)",
      border: `2px solid ${color}`,
      color,
      fontSize: 13,
      fontWeight: 800,
    }}
  >
    {n}
  </span>
);

/** Plain text on the stage at a given size and color. */
export const Say = ({ children, size = 15, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.2 }}>{children}</span>
);

/** A paper clip, about 1 inch (u px) long. */
export const ClipNode = ({ u }: { u: number }) => <span style={{ display: "block", width: u - 2, height: 12, border: "3px solid #64748b", borderRadius: 8 }} />;

/** A 1-centimeter cube. */
export const CmCubeNode = ({ u }: { u: number }) => <span style={{ display: "block", width: u - 1, height: u - 1, background: "#a7f3d0", border: "1px solid #047857" }} />;

// ---------------------------------------------------------------------------
// Number line and jumps
// ---------------------------------------------------------------------------

export const NL_PAD = 10;

/** A number line from min to max, `px` per 1. Ticks for every 1 when they fit, labels on the tens (plus `extra`). */
export function NumberLineNode({ min, max, px, extra = [], only }: { min: number; max: number; px: number; extra?: number[]; only?: number[] }) {
  const W = (max - min) * px + NL_PAD * 2;
  const out: ReactNode[] = [];
  for (let v = min; v <= max; v++) {
    const x = NL_PAD + (v - min) * px;
    const ten = v % 10 === 0;
    const five = v % 5 === 0;
    if (ten || px >= 6 || (five && px >= 3)) out.push(<line key={`t${v}`} x1={x} y1={ten ? 2 : 6} x2={x} y2={ten ? 18 : 14} stroke="#334155" strokeWidth={ten ? 2 : 1} />);
    // A tens label too close to a marked number (62 next to 60) gives way to it.
    const crowded = !extra.includes(v) && extra.some((e) => Math.abs(e - v) * px < 22);
    if (only ? only.includes(v) : (ten && !crowded) || extra.includes(v))
      out.push(
        <text key={`n${v}`} x={x} y={33} fontSize={13} textAnchor="middle" fontWeight={700} fill="#334155" fontFamily={diagramFont}>
          {v}
        </text>
      );
  }
  return (
    <svg width={W} height={38} style={{ display: "block", overflow: "visible" }} aria-hidden>
      <line x1={2} y1={10} x2={W - 2} y2={10} stroke="#334155" strokeWidth={2.5} />
      {out}
    </svg>
  );
}

/** One jump arc w px wide. */
export const ArcNode = ({ w, color }: { w: number; color: string }) => (
  <svg width={Math.max(4, w)} height={22} style={{ display: "block", overflow: "visible" }} aria-hidden>
    <path d={`M1 22 Q ${w / 2} -8 ${w - 1} 22`} fill="none" stroke={color} strokeWidth={2.5} />
  </svg>
);

// ---------------------------------------------------------------------------
// Clock: moved to shared/anim/ClockNode.tsx 2026-12-06 (MG7 Time, Measurement &
// Data is the 2nd user). Re-exported here so this lab's imports are unchanged.
// ---------------------------------------------------------------------------

export { ClockNode, clockT, fivePos, Digital } from "../../../shared/anim/ClockNode";

// ---------------------------------------------------------------------------
// Coins and bills
// ---------------------------------------------------------------------------

export type CoinKind = "q" | "d" | "n" | "p";
export type MoneyKind = CoinKind | "b1" | "b5";

export const COIN: Record<CoinKind, { v: number; d: number; fill: string; edge: string; one: string; many: string; tone: "a" | "b" | "teal" | "brown" }> = {
  q: { v: 25, d: 44, fill: "#e5e7eb", edge: BLUE, one: "quarter", many: "quarters", tone: "a" },
  d: { v: 10, d: 32, fill: "#e5e7eb", edge: ORANGE, one: "dime", many: "dimes", tone: "b" },
  n: { v: 5, d: 38, fill: "#e5e7eb", edge: TEAL, one: "nickel", many: "nickels", tone: "teal" },
  p: { v: 1, d: 34, fill: "#f3c08a", edge: BROWN, one: "penny", many: "pennies", tone: "brown" },
};
export const BILL_W = 64;
export const BILL_H = 32;
export const valueOf = (k: MoneyKind) => (k === "b1" ? 100 : k === "b5" ? 500 : COIN[k].v);
export const ORDER: MoneyKind[] = ["b5", "b1", "q", "d", "n", "p"];
export const sizeOf = (k: MoneyKind) => (k === "b1" || k === "b5" ? { w: BILL_W, h: BILL_H } : { w: COIN[k].d, h: COIN[k].d });

/** A coin: real color and size, a colored edge, the value printed unless `blank` (Tests). */
export function CoinNode({ kind, blank, ring }: { kind: CoinKind; blank?: boolean; ring?: boolean }) {
  const c = COIN[kind];
  return (
    <span
      role="img"
      aria-label={c.one}
      style={{
        display: "grid",
        placeItems: "center",
        width: c.d,
        height: c.d,
        borderRadius: "50%",
        background: c.fill,
        border: `4px solid ${c.edge}`,
        boxSizing: "border-box",
        boxShadow: ring ? `inset 0 0 0 2px rgba(255,255,255,.6), 0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "inset 0 0 0 2px rgba(255,255,255,.6)",
        color: "#1e293b",
        fontSize: kind === "q" ? 12 : 11,
        fontWeight: 800,
        fontFamily: diagramFont,
      }}
    >
      {blank ? "" : `${c.v}¢`}
    </span>
  );
}

/** A dollar bill ($1 or $5): green, its value printed (real bills show it). */
export function BillNode({ dollars, ring }: { dollars: 1 | 5; ring?: boolean }) {
  return (
    <span
      role="img"
      aria-label={`${dollars} dollar bill`}
      style={{
        display: "grid",
        placeItems: "center",
        width: BILL_W,
        height: BILL_H,
        borderRadius: 5,
        background: "#bbf7d0",
        border: "2px solid #15803d",
        boxSizing: "border-box",
        boxShadow: ring ? `0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "none",
        color: "#14532d",
        fontSize: 15,
        fontWeight: 800,
        fontFamily: diagramFont,
      }}
    >
      ${dollars}
    </span>
  );
}

export const MoneyNode = ({ kind, blank, ring }: { kind: MoneyKind; blank?: boolean; ring?: boolean }) =>
  kind === "b1" ? <BillNode dollars={1} ring={ring} /> : kind === "b5" ? <BillNode dollars={5} ring={ring} /> : <CoinNode kind={kind} blank={blank} ring={ring} />;

/** A coin name in its color ("quarter", "2 dimes"). */
export function CoinWord({ kind, children }: { kind: CoinKind; children: ReactNode }) {
  const t = COIN[kind].tone;
  return t === "a" ? <A>{children}</A> : t === "b" ? <B>{children}</B> : t === "teal" ? <Tl>{children}</Tl> : <Br>{children}</Br>;
}
export const coinName = (k: CoinKind, n: number) => (n === 1 ? COIN[k].one : COIN[k].many);

// ---------------------------------------------------------------------------
// Line plots and graphs
// ---------------------------------------------------------------------------

/** A data card ("6 in"). */
export const CardNode = ({ children }: { children: ReactNode }) => (
  <span style={{ display: "grid", placeItems: "center", width: 40, height: 28, background: "var(--card, #fff)", border: "2px solid #94a3b8", borderRadius: 6, fontSize: 13, fontWeight: 800 }}>{children}</span>
);

/** An X on a line plot. */
export const XNode = ({ color = BLUE }: { color?: string }) => <span style={{ display: "block", fontSize: 22, lineHeight: "22px", color, fontWeight: 900 }}>✕</span>;

/** An emoji picture (graph pictures, objects). */
export const Pic = ({ children, size = 20 }: { children: ReactNode; size?: number }) => <span style={{ display: "block", fontSize: size, lineHeight: 1 }}>{children}</span>;
