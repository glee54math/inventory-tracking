import type { ReactNode } from "react";
import { QA, QB, QC } from "../../shared/engine/controls";
import { QH } from "../../shared/components/colorWords";

/*
 * Colored words for Units 1–5 (Explore, Check, Practice; never Tests). Mr. Lee
 * 2026-12-06 (mockup "I'll also do these"): how many groups / rows BLUE, how many
 * in each ORANGE, the total VIOLET, break-apart parts GREEN / PINK, a taken row
 * RED (with a red slash in the picture). Same as MG6 Area and MG5 Even/Odd.
 * Unit 6 keeps its place colors (tens blue, hundreds green) and never shares a
 * picture with these.
 */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const O = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
export const Pk = ({ children }: { children: ReactNode }) => <span className="mf-pink-text">{children}</span>;
export const Rd = ({ children }: { children: ReactNode }) => <span className="mf-red-text">{children}</span>;
