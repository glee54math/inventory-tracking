import type { ReactNode } from "react";
import { palette } from "../lib/palette";

/*
 * The growing number sentence and the shared animation styles (moved from
 * MG2's AnimKit, 2026-12-01). All grades.
 *   - Equation: the number sentence above a picture, in the parts' colors,
 *     with a dashed "?" box until the picture finds it (then it pops in).
 *   - TONE / SOFT: the four part colors (a green, b orange, c purple, d blue).
 *   - ensureStyle: the pop / fade / breathe / draw keyframes (class names
 *     atf-pop, atf-fade, atf-missing, atf-draw), off with reduced motion.
 */

/** The part colors used by every lab's pictures: a, b, c (lab palette) and d (blue). */
export type AnimTone = "a" | "b" | "c" | "d";
type Tone = AnimTone;
const QD = "var(--qd, #2563d9)";
const QD_SOFT = "var(--qd-soft, #dde8fb)";

export const TONE: Record<Tone, string> = { a: palette.a, b: palette.b, c: palette.c, d: QD };
export const SOFT: Record<Tone, string> = { a: palette.aSoft, b: palette.bSoft, c: palette.cSoft, d: QD_SOFT };
export const GREY = "#8a7a5a";

const STYLE_ID = "lab-anim-style";
const CSS = `
@keyframes atfPop { 0% { transform: scale(.2); } 70% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes atfBreathe { 50% { box-shadow: 0 0 0 7px rgba(138,122,90,.18); } }
@keyframes atfFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes atfDraw { from { stroke-dashoffset: 40; } to { stroke-dashoffset: 0; } }
.atf-pop { animation: atfPop .45s ease-out; }
.atf-missing { animation: atfBreathe 1.4s ease-in-out infinite; }
.atf-fade { animation: atfFade .5s ease-out both; }
.atf-draw { stroke-dasharray: 40; animation: atfDraw .5s ease-out both; }
@media (prefers-reduced-motion: reduce) { .atf-pop, .atf-missing, .atf-fade, .atf-draw { animation: none; } }
`;
export function ensureStyle() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}


export const Big = ({ color, children }: { color: string; children: ReactNode }) => <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.15, color }}>{children}</div>;
export const Sign = ({ children }: { children: string }) => (
  <span aria-hidden="true" style={{ fontSize: 34, fontWeight: 800, color: palette.muted }}>
    {children}
  </span>
);
export const C = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span style={{ color: TONE[tone] }}>{children}</span>;
export const sayStyle = { fontSize: 21, fontWeight: 800, minHeight: 30, margin: 0 } as const;

/** One term of an Equation: a sign ("+", "=", …) or a number in its part's color. */
export type EqTerm =
  | string
  | {
      n: number;
      tone: Tone;
      /** Still unknown: a dashed "?" box. */
      unknown?: boolean;
      /** Just found: the number pops in. */
      found?: boolean;
      /** Highlighted (a soft band under it), e.g. the pair that makes 10. */
      hi?: boolean;
    }
  /** A sign drawn in its own color (= turning green, ≠); `unknown` draws a dashed "?" box in its place. */
  | { sign: string; color?: string; unknown?: boolean; found?: boolean };

const SAY_SIGN: Record<string, string> = { "+": "plus", "−": "minus", "=": "equals", "≠": "is not the same as", ">": "is greater than", "<": "is less than" };
// ">" matches the read-aloud voice (mathSpeech, "is greater than"; MK1 anim review E1-05).
// A K lab passes its own `label` ("7 is more than 5").

/**
 * An equation written above a picture in the parts' colors. An unknown is a
 * dashed "?" box until the picture finds it, then its number pops in.
 */
export function Equation({ terms, label, size = 34 }: { terms: EqTerm[]; label?: string; size?: number }) {
  ensureStyle();
  const said = terms.map((t) => (typeof t === "string" ? (SAY_SIGN[t] ?? t) : "sign" in t ? (t.unknown ? "what" : (SAY_SIGN[t.sign] ?? t.sign)) : t.unknown ? "what number" : String(t.n))).join(" ");
  const box = Math.round(size * 1.35);
  const draw = (t: EqTerm, i: number) => {
    if (typeof t === "string") {
      return (
        <span key={i} style={{ color: palette.muted }}>
          {t}
        </span>
      );
    }
    if (t.unknown) {
      return (
        <span key={i} style={{ display: "inline-grid", placeItems: "center", minWidth: box, height: box, border: `3px dashed ${GREY}`, borderRadius: 10, color: GREY, background: "#fffdf7" }}>
          ?
        </span>
      );
    }
    if ("sign" in t) {
      return (
        <span key={i} className={t.found ? "atf-pop" : undefined} style={{ color: t.color ?? palette.muted, display: "inline-block" }}>
          {t.sign}
        </span>
      );
    }
    return (
      <span
        key={i}
        className={t.found ? "atf-pop" : undefined}
        style={{ color: TONE[t.tone], display: "inline-block", ...(t.hi ? { background: SOFT[t.tone], borderRadius: 10, padding: "2px 8px", boxShadow: `inset 0 -5px 0 ${TONE[t.tone]}` } : null) }}
      >
        {t.n}
      </span>
    );
  };
  return (
    <div role="img" aria-label={label ?? said} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: size, fontWeight: 900, lineHeight: 1, margin: "4px 0 2px", flexWrap: "wrap" }}>
      {terms.map(draw)}
    </div>
  );
}

