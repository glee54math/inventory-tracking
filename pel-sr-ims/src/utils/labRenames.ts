// labRenames.ts
// Labs whose id (componentFile, which is also the moduleProgress doc id) changed.
// Saved progress stays under the old id in Firestore and in localStorage, so the
// new lab reads it from there until the student's first save under the new id.
// Nothing is copied or deleted in the database: the old docs (and their attempt
// logs) stay where they are.
//
// 2026-11-28 (Mr. Lee): MG1 and MG2 swapped.
//   - Place Value to 120 moved from MG2 to MG1, without its Unit 5.
//   - Addition and Subtraction Within 20 moved from MG1 to MG2, and gained
//     that unit (Adding Ones to a Number) as Unit 7.
//
// Student-safe: imports only types.

import type { ProgressMap } from "./moduleProgressTypes";

/** The key every lab shell records its Module Test under. */
export const MODULE_KEY = "module";

export interface LegacySource {
  /** The old lab id. */
  from: string;
  /** Only these unit ids come from it (default: every unit). */
  units?: string[];
  /** These unit ids never come from it. */
  exceptUnits?: string[];
  /**
   * The old lab's Module Test result and Mr. Lee's "finished" mark carry over.
   * The score is rescaled to the new test's length, keeping pass or not pass
   * the same as it was on the old test.
   */
  module?: { oldTotal: number; oldPass: number; newTotal: number; newPass: number };
}

export const LEGACY_PROGRESS: Record<string, LegacySource[]> = {
  MG1_PlaceValueTo120Lab: [
    {
      from: "MG2_PlaceValueTo120Lab",
      exceptUnits: ["addingTwoDigitOneDigit"],
      module: { oldTotal: 25, oldPass: 23, newTotal: 20, newPass: 19 },
    },
  ],
  MG2_AdditionAndSubtractionWithin20Lab: [
    {
      from: "MG1_AdditionAndSubtractionWithin20Lab",
      module: { oldTotal: 30, oldPass: 28, newTotal: 35, newPass: 32 },
    },
    { from: "MG2_PlaceValueTo120Lab", units: ["addingTwoDigitOneDigit"] },
  ],
};

/** Old lab ids whose Module Test result and teacher mark count for this lab. */
export function legacyModuleIds(id: string): string[] {
  return (LEGACY_PROGRESS[id] ?? []).filter((s) => s.module).map((s) => s.from);
}

/** An old Module Test score on the new test's scale. Passed stays passed; not passed stays not passed. */
export function rescaleModuleScore(score: number, m: NonNullable<LegacySource["module"]>): number {
  const scaled = Math.round((score * m.newTotal) / m.oldTotal);
  return score >= m.oldPass ? Math.min(m.newTotal, Math.max(scaled, m.newPass)) : Math.min(scaled, m.newPass - 1);
}

/** The part of an old lab's saved progress that belongs to the new lab, keyed for the new lab. */
export function pickLegacy(src: LegacySource, old: ProgressMap): ProgressMap {
  const out: ProgressMap = {};
  for (const [unitId, p] of Object.entries(old)) {
    if (unitId === MODULE_KEY) {
      if (src.module && p.testScore !== undefined) out[unitId] = { ...p, testScore: rescaleModuleScore(p.testScore, src.module) };
      continue;
    }
    if (src.units && !src.units.includes(unitId)) continue;
    if (src.exceptUnits?.includes(unitId)) continue;
    out[unitId] = p;
  }
  return out;
}
