import type { ReactNode } from "react";
import { QA, QB, QC } from "../../shared/engine/controls";
import { QH } from "../../shared/components/colorWords";

/*
 * Colored words (Explore, Check, Practice; never Tests). Mr. Lee 2026-12-06,
 * decision 11A, the same as MG7 Multiplication and MG6 Area: the number of
 * groups / rows BLUE, how many in each ORANGE, the total VIOLET, taken away RED
 * (with a red slash in the picture), added GREEN, and the unknown a dashed grey
 * "?" (Q) that takes its part's color when found.
 */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const O = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const Gn = ({ children }: { children: ReactNode }) => <QH>{children}</QH>;
export const Rd = ({ children }: { children: ReactNode }) => <span className="dw-red-text">{children}</span>;
/** The unknown: a dashed grey box with "?" (or a letter). Read aloud as "what number". */
export const Q = ({ children = "?" }: { children?: ReactNode }) => (
  <span className="dw-q" data-tts-say={children === "?" ? "what number" : undefined}>
    {children}
  </span>
);
