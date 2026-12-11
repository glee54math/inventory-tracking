import { palette } from "../lib/palette";

/*
 * Place-value picture colors (MG5 Place Value to 1000, moved to shared
 * 2026-12-03; grades 2+ labs that draw hundreds): hundreds GREEN (tone "h",
 * lab-base.css .qh-text / input.answer.qh), tens BLUE (tone a), ones ORANGE
 * (tone b), VIOLET (tone c) only for pieces that move or bundle. A lab that
 * uses green may set --qh / --qh-soft / --qh-text (light and dark).
 */
export const GREEN = "var(--qh, #16a34a)";
export const GREEN_SOFT = "var(--qh-soft, #dcfce7)";
export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;

/**
 * The hundreds tone for shared parts typed a/b/c only (KCheck `tone`,
 * NumberStep `tone`, Stepper `tone`): they build `q${tone}` / `tone-${tone}`,
 * which lab-base.css styles for "h".
 */
export const TONE_H = "h" as unknown as "a";

/**
 * Thousands PINK (added 2026-12-11, MG7 Multiplying Bigger Numbers; Mr. Lee's
 * plan: "thousands are pink, add it to the shared place colors"). Tone "k"
 * (lab-base.css .qk-text, input.answer.qk). A lab may set --qk / --qk-soft /
 * --qk-text (light and dark). Additive: nothing used "k" before.
 */
export const PINK = "var(--qk, #be185d)";
export const PINK_SOFT = "var(--qk-soft, #fce7f3)";
/** The thousands tone for shared parts typed a/b/c only (like TONE_H). */
export const TONE_K = "k" as unknown as "a";
