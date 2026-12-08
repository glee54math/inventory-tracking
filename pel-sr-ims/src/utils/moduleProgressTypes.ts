// moduleProgressTypes.ts
// Shared shape for per-unit practice progress on a "standalone" practice module
// (e.g. MM1_RatioLab, MG11_PowersOfTen — see StandaloneLevelSkill in
// levelSubsections.ts). A module with no real sub-units (like MG11) just has a
// single entry keyed "main" instead of one key per unit.

export interface UnitProgress {
  solved: number;
  /** Problems solved cleanly (no hint, no wrong try, no revealed answer). */
  clean: number;
  /** Best-ever end-of-unit test score out of 10. A later worse retake never lowers this. */
  testScore?: number;
  /** Has this student finished the unit's required intro exercise (if it has one)? See Unit.requiresIntro. */
  introDone?: boolean;
  /** `solved` count at the moment introDone was last set — see Unit.reintroEverySolved. */
  introDoneAtSolved?: number;
  /**
   * Bucket keys (see Problem.bucket) this student has cleanly solved at least
   * once. Only present for units whose generator tags its problems and whose
   * Unit.requiredBuckets declares the full vocabulary to check against —
   * absent (not an empty array) for every other unit, same as the other
   * optional fields above. See the mastery check in useModuleProgress.ts.
   */
  coveredBuckets?: string[];
  /**
   * Clean solves per bucket key. Mastery needs BUCKET_CLEAN_GOAL of each (see
   * useModuleProgress.ts). Older saves only have coveredBuckets; a bucket
   * listed there with no count here counts as 1.
   */
  bucketCleanCounts?: Record<string, number>;
}

export type ProgressMap = Record<string, UnitProgress>;

// Firestore doc shape at
// students/{location}/students/{studentId}/moduleProgress/{moduleId}
export interface ModuleProgressDoc {
  units: ProgressMap;
  lastUpdated: Date;
}

// Firestore doc shape in the .../moduleProgress/{moduleId}/attempts subcollection.
// Append-only attempt log — kept separate from the summary doc above so it can
// grow without ever hitting Firestore's per-document size limit.
export interface ModuleAttempt {
  unitId: string;
  /** "warmup" (2026-12-06, additive): a Fact Warm-up; never changes progress. See `warmup`. */
  mode: "problem" | "test" | "warmup";
  /** Present when mode === "problem": solved with no hint, wrong try or revealed answer. */
  clean?: boolean;
  /** Present when mode === "test": raw score out of 10 for that attempt. */
  score?: number;
  /** Present when mode === "problem" and the generator tagged this instance — see Problem.bucket. */
  bucket?: string;
  /**
   * Present when mode === "warmup" (MG7 Multiplication Foundations, 2026-12-06):
   * one timed Fact Warm-up — see pages/math-levels/shared/engine/factWarmup.ts.
   */
  warmup?: {
    /** "×" now; "÷" when Division turns its warm-up on. */
    op: "×" | "÷";
    totalMs: number;
    /** false = closed before the end. */
    finished: boolean;
    /** The clock paused (tab hidden). */
    paused?: boolean;
    items: {
      a: number;
      b: number;
      /** Order-free, small first: "6x8". */
      fact: string;
      /** 1 = right on the first try; 4 = shown after 3 wrong tries. */
      tries: number;
      right: boolean;
      ms: number;
      typed: number[];
    }[];
  };
  timestamp: Date;
}
