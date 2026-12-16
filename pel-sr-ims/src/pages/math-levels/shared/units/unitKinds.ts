/**
 * The kinds of problem a unit gives stars for, and the Practice tab each one is on
 * (Mr. Lee, tab stars, 2026-12-16, all labs). A "kind" is a bucket in the unit's
 * requiredBuckets; each needs BUCKET_CLEAN_GOAL (2) clean Mixed solves.
 *
 * Plain data only (no React, no Firebase), so the student tabs, the teacher Lab
 * Progress page, the Lab map quick look and scripts/check-tab-stars.mjs all share it.
 * A unit with no requiredBuckets has no kinds: its tabs show no stars.
 */

/** Only the Unit fields this needs (works for a Unit or a units/index.ts entry). */
export interface KindSource {
  requiredBuckets?: string[];
  problems: { label: string; buckets?: string[]; bucketNames?: Record<string, string>; optional?: boolean }[];
}

export interface UnitKind {
  bucket: string;
  /** Plain name: the tab's label, or its bucketNames entry when the tab has 2+ kinds. */
  name: string;
  /** The Practice tab it is on (index into unit.problems), or -1 if no tab lists it. */
  tabIndex: number;
  /** That tab's label ("" when tabIndex is -1). */
  tab: string;
  /** True when its tab holds 2+ kinds. */
  sharedTab: boolean;
}

/** "meet-later" / "allFound" → "Meet later" / "All found" (only a fallback; real names are written). */
export function plainBucketName(b: string): string {
  const words = b
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim()
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function unitKinds(unit: KindSource): UnitKind[] {
  const req = unit.requiredBuckets;
  if (!req || req.length === 0) return [];
  const out: UnitKind[] = [];
  const seen = new Set<string>();
  unit.problems.forEach((p, i) => {
    if (p.optional || !p.buckets) return;
    const sharedTab = p.buckets.length > 1;
    for (const b of p.buckets) {
      if (!req.includes(b) || seen.has(b)) continue;
      seen.add(b);
      out.push({ bucket: b, name: sharedTab ? p.bucketNames?.[b] ?? plainBucketName(b) : p.label, tabIndex: i, tab: p.label, sharedTab });
    }
  });
  for (const b of req) if (!seen.has(b)) out.push({ bucket: b, name: plainBucketName(b), tabIndex: -1, tab: "", sharedTab: false });
  return out;
}

/** The kinds on one Practice tab (empty for Mixed, an optional tab, or an untracked tab). */
export const tabKinds = (unit: KindSource, tabIndex: number): UnitKind[] => unitKinds(unit).filter((k) => k.tabIndex === tabIndex);
