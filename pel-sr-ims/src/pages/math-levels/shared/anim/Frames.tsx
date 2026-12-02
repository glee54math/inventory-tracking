import type { ReactNode } from "react";
import { palette } from "../lib/palette";
import { TONE, SOFT, GREY, ensureStyle } from "./Equation";

/*
 * Ten frames drawn as boxes, role boxes and the "10!" badge: the pieces the
 * moving join / take-away / fill-the-ten pictures are built from. Moved here
 * from MG2's AnimKit and TenFrame (2026-12-01, Explore animation plan Step 3,
 * so MK2 can use them); MG2 re-exports them unchanged. K–2 labs.
 */

/** "d" (MG2 u456 C1-09): a fourth quantity, blue (--qd in the MG2 stylesheet). */
export type Tone = "a" | "b" | "c" | "d";

export const QD = "var(--qd, #2563d9)";
export const QD_SOFT = "var(--qd-soft, #dde8fb)";

/**
 * Ten-frame look shared by every MG2 frame (TenFrame, Cells, Keep/Break):
 * a dark outline around the frame, tan edges on empty boxes, and a darker
 * edge of the same color on filled boxes. User request 2026-11-28 (MG2 CFU
 * screenshot: boxes and frame faded into the peach card). Scope: K–1 band.
 */
export const TF = {
  frame: "var(--tf-frame, #5c4a2c)",
  frameW: 3,
  cell: "var(--tf-cell, #b39a6b)",
  cellW: 2,
  empty: "var(--tf-empty, #fffdf8)",
  bg: "#ffffff",
} as const;
export const TONE_EDGE: Record<Tone, string> = {
  a: "var(--qa-text, #1f6b4e)",
  b: "var(--qb-text, #9c4f12)",
  c: "var(--qc-text, #6b3fab)",
  d: "var(--qd-text, #1f4f9c)",
};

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

/**
 * `dots` (MK2 anim review C1-12, K labs): draw each counter as a round dot
 * inside a plain box, the same look as the K labs' own ten-frames, instead
 * of a filled square. Off by default (MG2 keeps its square counters).
 */
export function Cells({ cells, total, size, column, slot, dots = false }: { cells: Cell[]; total: 10 | 20; size: number; column?: boolean; slot?: string; dots?: boolean }) {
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
                  border: c.dash ? `3px dashed ${TONE[dt]}` : `${TF.cellW}px solid ${filled && !dots ? TONE_EDGE[c.tone!] : TF.cell}`,
                  background: c.dash ? SOFT[dt] : filled && !dots ? TONE[c.tone!] : TF.empty,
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
                {dots && filled ? (
                  // A round dot in the box (K look); its number sits on the dot.
                  <span style={{ width: "82%", height: "82%", borderRadius: "50%", background: TONE[c.tone!], border: `2px solid ${TONE_EDGE[c.tone!]}`, boxSizing: "border-box", display: "grid", placeItems: "center" }}>{c.t}</span>
                ) : (
                  c.t
                )}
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

/**
 * Loose counters with no frame (MK2 anim review C1-04 / C1-09): a pile, a
 * "More" box or a "Take away" box shows only its counters, in rows of 5, so
 * the only empty boxes on screen are in the frame being filled or counted.
 * `spots` keeps a faint dashed ring where a counter flew from (so a hop has a
 * place to start). Same `data-slot` / `data-i` as Cells, so useHops works.
 */
export function Pile({ n, spots = 0, tone, size, slot, cross = false }: { n: number; spots?: number; tone: Tone; size: number; slot?: string; cross?: boolean }) {
  const all = Math.max(0, n) + Math.max(0, spots);
  return (
    <div data-slot={slot} style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(5, Math.max(1, all))}, ${size}px)`, gap: Math.round(size * 0.3), justifyContent: "center", padding: 4, minHeight: size }}>
      {Array.from({ length: all }, (_, i) => {
        const here = i < n;
        return (
          <div
            key={i}
            data-i={i}
            style={{
              width: size,
              height: size,
              boxSizing: "border-box",
              borderRadius: "50%",
              position: "relative",
              background: here ? TONE[tone] : "transparent",
              border: here ? `2px solid ${TONE_EDGE[tone]}` : `2px dashed ${TONE[tone]}`,
              opacity: here ? (cross ? 0.55 : 1) : 0.35,
            }}
          >
            {here && cross && (
              <span aria-hidden="true" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: palette.ink, fontSize: size * 0.85, fontWeight: 900, lineHeight: 1 }}>
                ✕
              </span>
            )}
          </div>
        );
      })}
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

