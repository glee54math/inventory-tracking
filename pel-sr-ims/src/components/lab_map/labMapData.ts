// labMapData.ts
// The lab map's data: the one memoized layout over every built lab (it depends
// only on LEVEL_SKILLS and LAB_NEEDS), and small helpers shared by LabMap.tsx and
// LockedLabDialog.tsx. Student-safe.

import { MATH_LEVELS } from "../../utils/types";
import { BUILT_LAB_IDS, LABS, type LabInfo } from "../../utils/labOrder";
import { computeLabMapLayout, type LabMapLayout } from "./labMapLayout";

let cachedLayout: LabMapLayout | null = null;

/** Computed once over ALL levels, so a lab keeps the same place for every student. */
export function getLabMapLayout(): LabMapLayout {
  if (!cachedLayout) {
    cachedLayout = computeLabMapLayout(
      LABS.filter((l) => BUILT_LAB_IDS.has(l.id)).map((l) => ({
        id: l.id,
        level: l.level,
        label: l.label,
        needs: l.needs.filter((n) => BUILT_LAB_IDS.has(n)),
      })),
      MATH_LEVELS
    );
  }
  return cachedLayout;
}

const levelIdx = (level: string) => MATH_LEVELS.indexOf(level);

/**
 * The section that holds this level, or the last section before it (a level with
 * no built labs has no section). A student's map shows every section up to it.
 * No level: the last section.
 */
export function sectionForLevel(layout: LabMapLayout, level: string | null | undefined): number {
  const last = layout.sections.length - 1;
  if (!level) return last;
  const i = levelIdx(level);
  if (i < 0) return last;
  let out = 0;
  layout.sections.forEach((s, k) => {
    if (levelIdx(s.levels[0]) <= i) out = k;
  });
  return out;
}

/** "MG5 Even/Odd & Arrays" when the need is from another level than `from`; else just its name. */
export function needName(need: LabInfo, from?: LabInfo) {
  return from && need.level === from.level ? need.label : `${need.level} ${need.label}`;
}
