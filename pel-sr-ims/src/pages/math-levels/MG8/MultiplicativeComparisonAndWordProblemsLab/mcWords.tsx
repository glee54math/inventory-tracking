import type { ReactNode } from "react";
import { QA, QB, QC } from "../../shared/engine/controls";
import { QH } from "../../shared/components/colorWords";

/*
 * Colored words (Watch, Check, Practice; never Tests). Mr. Lee 2026-12-12,
 * card 2A: "how many times" (the number of blocks) BLUE, the one amount (one
 * block) ORANGE, the total VIOLET, an added piece GREEN, taken away RED (a red
 * slash in the picture). Same roles as MG7 Division & Word Problems (dwWords).
 */
export const B = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const O = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const V = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
export const Rd = ({ children }: { children: ReactNode }) => <span className="mc-red-text">{children}</span>;
/** Practice only (Mr. Lee note u4): the word "every", bold and underlined. Tests print it plain. */
export const EVERY = (
  <b>
    <u>every</u>
  </b>
);
