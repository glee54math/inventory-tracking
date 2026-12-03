import { isValidElement, useCallback, useState, type ReactNode } from "react";
import type { Problem, ProblemType } from "./types";

// ============================================================================
// "Try one like it" debt that survives leaving the unit.
//
// After a solve that needed help, a lab's UnitView locks Practice until the
// student solves one problem of the SAME kind on their own (owesRetry). That
// flag used to live in UnitView's own state, and UnitView is keyed by unit id,
// so switching to another unit (or Home) and back, or reloading, cleared it:
// a side door around the lock (MG10 review C1-01). The lab component now keeps
// one debt per unit here, mirrored to sessionStorage, and hands it to UnitView,
// which starts in the owed problem kind with the lock on.
//
// Used by every shell with the retry lock: MK1–MK4, MG1, MG10.
// ============================================================================

/** The problem kind a student still owes a clean solve of, in one unit. */
export interface RetryDebt {
  /** Index into unit.problems. */
  type: number;
  /** The bucket that problem was drawn for (null for a type with no buckets). */
  bucket: string | null;
  /** The student was in the all-types mode (vs. one picked type). */
  mix: boolean;
  /** problemKey of the helped problem, so the retry is never that same problem (kept across a reload). */
  avoid?: string;
}

// ----------------------------------------------------------------------------
// Never the same problem twice in a row (Mr. Lee 2026-12-03, all labs with
// "Try one like it"): a retry after help must be a different problem, not the
// one the student was just walked through. Applies to every draw, so "New
// problem" never repeats either.
// ----------------------------------------------------------------------------

/** The words and numbers a node shows, as far as plain elements reveal them. */
function nodeText(n: ReactNode): string {
  if (n === null || n === undefined || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(nodeText).join("");
  if (isValidElement(n)) {
    const props = n.props as Record<string, unknown>;
    const own = Object.entries(props)
      .filter(([k, v]) => k !== "children" && (typeof v === "number" || typeof v === "string"))
      .map(([k, v]) => `${k}=${v}`)
      .join(",");
    return `<${own}>${nodeText(props.children as ReactNode)}`;
  }
  return "";
}

/** A fingerprint of a problem: its title, story and every step's prompt and answer. */
export function problemKey(p: Problem): string {
  const steps = p.steps.map((st) => {
    const { prompt, ...rest } = st as unknown as Record<string, unknown> & { prompt?: ReactNode };
    const plain = Object.entries(rest)
      .filter(([, v]) => typeof v === "number" || typeof v === "string" || Array.isArray(v))
      .map(([k, v]) => `${k}:${Array.isArray(v) ? v.map((x) => (typeof x === "object" ? "" : String(x))).join("/") : String(v)}`)
      .join(";");
    return `${nodeText(prompt)}|${plain}`;
  });
  return [p.title, nodeText(p.story), ...steps].join("#");
}

/** Draws from `make` until the problem differs from `avoid` (gives up after a few tries for tiny pools). */
export function makeUnlike(make: () => Problem, avoid: string | null | undefined, tries = 30): Problem {
  let p = make();
  for (let i = 1; avoid && i < tries && problemKey(p) === avoid; i++) p = make();
  return p;
}

/** One slot of a UnitView shuffle bag: the problem maker plus where it came from. */
export interface BagItem {
  type: number;
  bucket: string | null;
  make: () => Problem;
}

/** Every bag slot for a mode: one per bucket (or one per type with no buckets). Mixed leaves out `optional` types. */
export function bagItems(problems: ProblemType[], typeIdx: number | "mix"): BagItem[] {
  const idxs = typeIdx === "mix" ? problems.map((_, i) => i).filter((i) => !problems[i].optional) : [typeIdx];
  return idxs.flatMap((i): BagItem[] => {
    const pt = problems[i];
    return pt.buckets && pt.buckets.length > 0
      ? pt.buckets.map((b) => ({ type: i, bucket: b, make: () => pt.make(b) }))
      : [{ type: i, bucket: null, make: () => pt.make() }];
  });
}

/** The bag slot for a carried-over debt, or null if the unit no longer has that type. */
export function debtItem(problems: ProblemType[], d: RetryDebt): BagItem | null {
  const pt = problems[d.type];
  if (!pt) return null;
  return { type: d.type, bucket: d.bucket, make: () => pt.make(d.bucket ?? undefined) };
}

type Debts = Record<string, RetryDebt>;

const read = (key: string): Debts => {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Debts) : {};
  } catch {
    return {};
  }
};

const save = (key: string, debts: Debts) => {
  try {
    if (Object.keys(debts).length === 0) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, JSON.stringify(debts));
  } catch {
    // Private mode / storage full: the debt still lives in memory for this visit.
  }
};

/**
 * Per-unit retry debts for one lab and one student, kept in sessionStorage
 * under `retryDebt:{key}` (pass `${MODULE_ID}:${studentId}`), so a reload in
 * the same tab keeps them but a new session starts clean.
 */
export function useRetryDebts(key: string) {
  const storageKey = `retryDebt:${key}`;
  const [state, setState] = useState(() => ({ key: storageKey, debts: read(storageKey) }));
  let current = state;
  if (state.key !== storageKey) {
    // A different student signed in: load their debts.
    current = { key: storageKey, debts: read(storageKey) };
    setState(current);
  }
  const setDebt = useCallback((unitId: string, debt: RetryDebt | null) => {
    setState((s) => {
      const debts = { ...s.debts };
      if (debt) debts[unitId] = debt;
      else delete debts[unitId];
      save(s.key, debts);
      return { ...s, debts };
    });
  }, []);
  const clearDebts = useCallback(() => {
    setState((s) => {
      save(s.key, {});
      return { ...s, debts: {} };
    });
  }, []);
  return { debts: current.debts, setDebt, clearDebts };
}
