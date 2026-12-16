/*
 * How the engine turns scratch paper on (Mr. Lee 2026-12-15; pilot: MG8 Factors Units 2–3).
 *
 * OPT-IN: nothing shows unless a lab shell wraps a place (Practice / the Check / a Test) in
 *   <ScratchScope.Provider value={{ level, labId, unit, part, key }}>
 * Labs that don't (every lab but the pilot) render exactly as before: StepProblem, the Check
 * components (KCheck TypeCheck / PickCheck, StepLines BoardCheck) and UnitTestView only add the
 * Picture / Scratch tabs when they find a scope AND the kind allows it (scratchAllowed()).
 *
 * KINDS: a Practice kind (ProblemType.scratch or Problem.scratch), a Check question (`scratch`
 * prop) or a Test question (TestQuestion.scratch) marks itself `{ mentalMath: true }` to keep the
 * pad off. A scope with `onlyFlagged` (a Module Test that mixes units) shows it only on items
 * flagged `{ scratch: true }`.
 *
 * KEYS (the pad clears only when its key changes, i.e. New / Next problem, never between steps):
 *   Practice: the scope's `key` is the shell's problem identity + a counter.
 *   Check: one key per question card, made when the card mounts (useCheckScratch).
 *   Test: scope key + attempt + question index (UnitTestView).
 */
import { createContext, isValidElement, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { ScratchConfig } from "./PictureWithScratch";
import { markCheckpoint } from "./scratchSession";
import { scratchAllowed, type ScratchCheckpointInfo, type ScratchKindFlag, type ScratchPart } from "./scratchTypes";

export interface ScratchScopeValue {
  /** Level code, e.g. "MG8". */
  level: string;
  /** The lab's module id (the same id its progress saves under). */
  labId: string;
  /** Unit id ("module" for a Module Test). */
  unit: string;
  part: ScratchPart;
  /** Practice: the problem's key (changes on New / Next problem only). Check / Test: a prefix. */
  key: string;
  /** The default flag here (Practice: the problem type's `scratch`). */
  flag?: ScratchKindFlag;
  /** Only items flagged `{ scratch: true }` get the pad (a Module Test mixing units). */
  onlyFlagged?: boolean;
}

export const ScratchScope = createContext<ScratchScopeValue | null>(null);

export const useScratchScope = () => useContext(ScratchScope);

/** True when this place has scratch paper for an item with this flag. */
export function scopeAllows(scope: ScratchScopeValue | null, flag?: ScratchKindFlag | null): boolean {
  if (!scope) return false;
  const f = flag ?? scope.flag;
  if (scope.onlyFlagged && f?.scratch !== true) return false;
  return scratchAllowed(f);
}

/** Plain problem text for the saved record (max length is applied by the record builder). */
export const scratchText = (...parts: ReactNode[]): string =>
  parts
    .map((p) => readable(p))
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .replace(/ ([.,:;!?…])/g, "$1")
    .trim();

/**
 * Plain text with a space between separate elements (lines, list items, chips), so
 * "of 70." / "1 and 70," / "2 and 35," reads "of 70. 1 and 70, 2 and 35," and not
 * "of 70.1 and 70,2 and 35" (Mr. Lee's first saved pad, 2026-12-16). Fractions read n/d.
 */
function readable(n: ReactNode): string {
  if (n === null || n === undefined || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map((c) => (isValidElement(c) ? ` ${readable(c)} ` : readable(c))).join("");
  if (isValidElement(n)) {
    const p = n.props as { n?: unknown; d?: unknown; children?: ReactNode };
    if (p.n !== undefined && p.d !== undefined) return ` ${String(p.n)}/${String(p.d)} `;
    return ` ${readable(p.children)} `;
  }
  return "";
}

/** The config PictureWithScratch takes, for a scope + key + kind. */
export function scopeConfig(scope: ScratchScopeValue, problemKey: string, kind: string, problemText: string): ScratchConfig {
  return { problemKey, info: { level: scope.level, labId: scope.labId, unit: scope.unit, kind, part: scope.part, problemText } };
}

let padCount = 0;

/** Says which Check pad a follow-up step's answer belongs to (KCheck FollowStep). */
export const CheckPadKey = createContext<string | null>(null);

export interface CheckScratch {
  config: ScratchConfig;
  key: string;
  /** CSS selector of the question (the floating card keeps off it). */
  avoid: string;
  /** Put on the question's card(s): `data-scr-q`. */
  tag: string;
  mark: (c: ScratchCheckpointInfo) => void;
}

/**
 * One scratch pad for one Check question (it keeps its drawing for all the question's steps).
 * null outside a scope or for a mental-math question. Always call it (it holds a hook).
 */
export function useCheckScratch(kind: string, flag: ScratchKindFlag | undefined, prompt: ReactNode): CheckScratch | null {
  const scope = useScratchScope();
  const [id] = useState(() => ++padCount);
  if (!scopeAllows(scope, flag)) return null;
  const key = `${scope!.key}-${kind}-${id}`;
  const tag = String(id);
  return {
    config: scopeConfig(scope!, key, flag?.kind ?? kind, scratchText(prompt)),
    key,
    tag,
    avoid: `[data-scr-q="${tag}"]`,
    mark: (c) => markCheckpoint(c, key),
  };
}
