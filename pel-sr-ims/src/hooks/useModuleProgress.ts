import { useCallback, useEffect, useState } from "react";
import {
  loadModuleProgressIfSaved,
  logModuleAttempt,
  saveModuleProgress,
} from "../utils/moduleProgressService";
import type { ProgressMap, UnitProgress } from "../utils/moduleProgressTypes";
import { LEGACY_PROGRESS, pickLegacy } from "../utils/labRenames";

export type { ProgressMap, UnitProgress } from "../utils/moduleProgressTypes";

export const MASTERY_GOAL = 5;

/**
 * Clean solves needed per bucket (problem type) for mastery. 2, not 1: one
 * clean solve can be luck, especially on a short multiple-choice problem.
 */
export const BUCKET_CLEAN_GOAL = 2;

/** Clean solves recorded for one bucket (older saves only list covered buckets: count those as 1). */
export function bucketClean(p: UnitProgress | undefined, bucket: string): number {
  const n = p?.bucketCleanCounts?.[bucket];
  if (n !== undefined) return n;
  return p?.coveredBuckets?.includes(bucket) ? 1 : 0;
}

/**
 * An entry (unit, shape, topic — whatever `record()`'s `unitId` names) is
 * mastered once every one of its `requiredBuckets` scenario-classes has
 * BUCKET_CLEAN_GOAL clean solves — not a separate `goal`-clean-solves floor
 * on top of that, since covering every bucket already implies plenty of
 * clean solves.
 * A single bucket-coverage bar is also simpler for a student to reason about
 * than two overlapping ones. Entries with no bucket list (requiredBuckets
 * undefined or empty — most of the project, today) fall back to the plain
 * "clean solves >= goal" bar, since there's nothing to divide evenly across.
 * Deliberately decoupled from the math-levels `Unit` type (plain
 * `requiredBuckets`/`goal` params instead) so this hook stays generic —
 * callers pass `unit.requiredBuckets`, but a caller with no `Unit` object at
 * all (e.g. a per-shape or per-topic progress entry) can use it too.
 */
export function isMastered(goal: number, requiredBuckets: string[] | undefined, p?: UnitProgress): boolean {
  if (!requiredBuckets || requiredBuckets.length === 0) return (p?.clean ?? 0) >= goal;
  return requiredBuckets.every((b) => bucketClean(p, b) >= BUCKET_CLEAN_GOAL);
}

/**
 * Stars divide up evenly across bucket coverage instead of "goal-1 stars
 * from clean-solve count, then a separate pass/fail cliff for the last
 * star" — ceil() means the very first bucket already lights a star (not
 * "do several problems before anything happens"), and each new bucket can
 * either bump the star count or not depending on where the fraction lands,
 * same as any ceil-based progress bar. The one exception: even though the
 * ceil'd fraction can round all the way up to `goal` before every bucket is
 * covered (e.g. 8 of 9 buckets → ceil(5×8/9) = 5), the last star is
 * reserved for TRUE completion via `isMastered` — otherwise "all stars lit"
 * would overstate what's actually been proven. Entries with no bucket list
 * keep the old plain clean-count bar (nothing to divide evenly across).
 */
export function starCount(goal: number, requiredBuckets: string[] | undefined, p?: UnitProgress): number {
  if (isMastered(goal, requiredBuckets, p)) return goal;
  if (!requiredBuckets || requiredBuckets.length === 0) return Math.min(goal - 1, p?.clean ?? 0);
  const earned = requiredBuckets.reduce((sum, b) => sum + Math.min(BUCKET_CLEAN_GOAL, bucketClean(p, b)), 0);
  return Math.min(goal - 1, Math.ceil((goal * earned) / (requiredBuckets.length * BUCKET_CLEAN_GOAL)));
}

/**
 * One practice solve applied to a unit's progress. The ONLY place this update
 * is written: `record()` saves it, and `starOutcome()` uses it to tell the
 * student whether that solve lit a star — so the two can never disagree.
 */
export function applySolve(cur: UnitProgress | undefined, clean: boolean, bucket?: string): UnitProgress {
  const base = cur ?? { solved: 0, clean: 0 };
  // Only a CLEAN solve counts as covering a bucket — same bar as the
  // `clean` counter itself, so a star still means "solved it properly,"
  // not just "saw every scenario at some point, however messily."
  const coveredBuckets =
    clean && bucket && !base.coveredBuckets?.includes(bucket) ? [...(base.coveredBuckets ?? []), bucket] : base.coveredBuckets;
  const bucketCleanCounts = clean && bucket ? { ...(base.bucketCleanCounts ?? {}), [bucket]: bucketClean(base, bucket) + 1 } : base.bucketCleanCounts;
  return {
    ...base,
    solved: base.solved + 1,
    clean: base.clean + (clean ? 1 : 0),
    ...(coveredBuckets ? { coveredBuckets } : {}),
    ...(bucketCleanCounts ? { bucketCleanCounts } : {}),
  };
}

/**
 * What one practice solve did for the student's stars — drives the honest
 * wrap-up message in StepProblem (never "⭐" unless a star really lit up).
 *   "star"       a new star lit up.
 *   "progress"   it counted, but the next star needs more solves.
 *   "helped"     help was used (hint ladder, Show me, reveal, wrong picks...).
 *   "notMixed"   a clean solve while practicing one type (only Mixed counts).
 *   "bucketFull" this kind already has all the credit it can give.
 *   "allDone"    every star for this unit is already lit.
 */
/**
 * "tabReady" (Mr. Lee, tab stars, 2026-12-16, all labs): a clean solve on a
 * single-kind Practice tab whose kind still has an outline star. It earns
 * nothing (only Mixed gives stars); the wrap-up says so kindly and offers
 * "Go to Mixed". A clean tab solve of a kind with both stars is "bucketFull".
 */
export type StarOutcome = "star" | "progress" | "helped" | "notMixed" | "tabReady" | "bucketFull" | "allDone";

/**
 * Decide the StarOutcome of a solve BEFORE it is recorded, using the very same
 * applySolve()/starCount() the lab records and displays with. `counts` is
 * false when the solve can't earn stars (e.g. a single-type practice set).
 */
export function starOutcome(
  goal: number,
  requiredBuckets: string[] | undefined,
  p: UnitProgress | undefined,
  clean: boolean,
  bucket: string | undefined,
  counts = true
): StarOutcome {
  if (!clean) return "helped";
  if (!counts) {
    // A kind this unit tracks gets the tab nudge; anything else keeps the plain note.
    if (!bucket || !requiredBuckets?.includes(bucket)) return "notMixed";
    return bucketClean(p, bucket) >= BUCKET_CLEAN_GOAL ? "bucketFull" : "tabReady";
  }
  const before = starCount(goal, requiredBuckets, p);
  if (before >= goal) return "allDone";
  const after = starCount(goal, requiredBuckets, applySolve(p, true, bucket));
  if (after > before) return "star";
  const buckets = requiredBuckets && requiredBuckets.length > 0;
  if (buckets && (!bucket || !requiredBuckets!.includes(bucket) || bucketClean(p, bucket) >= BUCKET_CLEAN_GOAL)) return "bucketFull";
  return "progress";
}

const cacheKey = (studentId: string | null, location: string | null, moduleId: string) =>
  studentId && location
    ? `module-progress:${location}:${studentId}:${moduleId}:v1`
    : `module-progress:guest:${moduleId}:v1`;

/** null when this browser never cached anything under the key (not even an empty reset). */
function loadCacheIfSaved(key: string): ProgressMap | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as ProgressMap) : null;
  } catch {
    return null;
  }
}

/**
 * A renamed lab (utils/labRenames.ts): its cache, or, if this browser never
 * cached the new id, the matching part of the old ids' caches.
 */
function loadCacheWithLegacy(studentId: string | null, location: string | null, moduleId: string): ProgressMap {
  const own = loadCacheIfSaved(cacheKey(studentId, location, moduleId));
  if (own) return own;
  return (LEGACY_PROGRESS[moduleId] ?? []).reduce<ProgressMap>((acc, src) => {
    const old = loadCacheIfSaved(cacheKey(studentId, location, src.from));
    return old ? mergeProgress(pickLegacy(src, old), acc) : acc;
  }, {});
}

/** Saved progress for this id; for a renamed lab with nothing saved yet, the matching part of the old ids'. */
async function loadRemoteWithLegacy(location: string, studentId: string, moduleId: string): Promise<ProgressMap> {
  const own = await loadModuleProgressIfSaved(location, studentId, moduleId);
  if (own) return own;
  const sources = LEGACY_PROGRESS[moduleId] ?? [];
  const olds = await Promise.all(sources.map((s) => loadModuleProgressIfSaved(location, studentId, s.from).catch(() => null)));
  return sources.reduce<ProgressMap>((acc, src, i) => (olds[i] ? mergeProgress(pickLegacy(src, olds[i]!), acc) : acc), {});
}

function saveCache(key: string, progress: ProgressMap) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    /* storage unavailable: progress lasts for this visit only */
  }
}

function mergeProgress(remote: ProgressMap, local: ProgressMap): ProgressMap {
  const merged: ProgressMap = { ...local };
  for (const unitId of Object.keys(remote)) {
    const r = remote[unitId];
    const l = local[unitId];
    merged[unitId] = l
      ? {
          solved: Math.max(r.solved, l.solved),
          clean: Math.max(r.clean, l.clean),
          testScore: Math.max(r.testScore ?? 0, l.testScore ?? 0) || undefined,
          introDone: (r.introDone || l.introDone) || undefined,
          introDoneAtSolved: Math.max(r.introDoneAtSolved ?? 0, l.introDoneAtSolved ?? 0) || undefined,
          coveredBuckets:
            r.coveredBuckets || l.coveredBuckets
              ? Array.from(new Set([...(r.coveredBuckets ?? []), ...(l.coveredBuckets ?? [])]))
              : undefined,
          bucketCleanCounts:
            r.bucketCleanCounts || l.bucketCleanCounts
              ? Object.fromEntries(
                  Array.from(new Set([...Object.keys(r.bucketCleanCounts ?? {}), ...Object.keys(l.bucketCleanCounts ?? {})])).map((b) => [
                    b,
                    Math.max(bucketClean(r, b), bucketClean(l, b)),
                  ])
                )
              : undefined,
        }
      : r;
  }
  return merged;
}

/**
 * Per-unit practice progress/mastery for a standalone practice module (e.g.
 * MM1_RatioLab's 6 units, or MG11_PowersOfTen's single "main" unit). Same
 * return shape as the original MM1-only, localStorage-only useProgress hook
 * this replaces — Firestore-backed once a student is logged in (studentId/
 * location from useStudentContext), with a localStorage cache so stars render
 * instantly and a save still lands if the connection drops mid-session.
 *
 * studentId/location are null for routes with no logged-in student (the admin
 * preview route, or /student-levels/:levelId) — progress then stays local to
 * this browser only, same as the module behaved before this hook existed.
 *
 * The localStorage cache is keyed per student (not just per module) since
 * students share browsers on classroom computers via a shared login PIN —
 * without that, one student's stars would leak into the next student's view
 * before the Firestore fetch resolves.
 */
export function useModuleProgress(
  studentId: string | null,
  location: string | null,
  moduleId: string
) {
  const key = cacheKey(studentId, location, moduleId);
  const [progress, setProgress] = useState<ProgressMap>(() => loadCacheWithLegacy(studentId, location, moduleId));

  useEffect(() => {
    setProgress(loadCacheWithLegacy(studentId, location, moduleId));
    if (!studentId || !location) return;
    let cancelled = false;
    loadRemoteWithLegacy(location, studentId, moduleId).then((remote) => {
      if (cancelled) return;
      setProgress((local) => mergeProgress(remote, local));
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    saveCache(key, progress);
  }, [key, progress]);

  const persist = useCallback(
    (next: ProgressMap, unitId?: string) => {
      if (!studentId || !location) return;
      saveModuleProgress(location, studentId, moduleId, next, unitId).catch(() => {
        /* best-effort: localStorage cache already has it, Firestore catches up next write */
      });
    },
    [studentId, location, moduleId]
  );

  const record = useCallback(
    (unitId: string, clean: boolean, bucket?: string) => {
      setProgress((p) => {
        const next = { ...p, [unitId]: applySolve(p[unitId], clean, bucket) };
        persist(next, unitId);
        return next;
      });
      if (studentId && location) {
        logModuleAttempt(location, studentId, moduleId, { unitId, mode: "problem", clean, ...(bucket ? { bucket } : {}) }).catch(
          () => {}
        );
      }
    },
    [studentId, location, moduleId, persist]
  );

  /**
   * record() plus the honest star result for the wrap-up message. The result
   * comes from the same progress + applySolve() that record() saves, so the
   * message can never say "⭐" for a solve that didn't light one.
   * `counts` false (e.g. single-type practice) records the solve as not clean.
   */
  const recordSolve = useCallback(
    (
      unitId: string,
      clean: boolean,
      bucket: string | undefined,
      opts: { goal: number; requiredBuckets?: string[]; counts?: boolean }
    ): StarOutcome => {
      const counts = opts.counts ?? true;
      const outcome = starOutcome(opts.goal, opts.requiredBuckets, progress[unitId], clean, bucket, counts);
      record(unitId, clean && counts, bucket);
      return outcome;
    },
    [progress, record]
  );

  const recordTest = useCallback(
    (unitId: string, score: number) => {
      setProgress((p) => {
        const cur = p[unitId] ?? { solved: 0, clean: 0 };
        const next = { ...p, [unitId]: { ...cur, testScore: Math.max(cur.testScore ?? 0, score) } };
        persist(next, unitId);
        return next;
      });
      if (studentId && location) {
        logModuleAttempt(location, studentId, moduleId, { unitId, mode: "test", score }).catch(
          () => {}
        );
      }
    },
    [studentId, location, moduleId, persist]
  );

  const recordIntroDone = useCallback(
    (unitId: string) => {
      setProgress((p) => {
        const cur = p[unitId] ?? { solved: 0, clean: 0 };
        // Always re-stamp introDoneAtSolved (not just on first completion) so a
        // unit with reintroEverySolved correctly resets its "since last intro"
        // counter every time the gate is passed, not just the very first time.
        const next = { ...p, [unitId]: { ...cur, introDone: true, introDoneAtSolved: cur.solved } };
        persist(next, unitId);
        return next;
      });
    },
    [persist]
  );

  const reset = useCallback(() => {
    setProgress({});
    persist({});
  }, [persist]);

  return { progress, record, recordSolve, recordTest, recordIntroDone, reset };
}
