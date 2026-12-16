// labOrder.ts
// Lab order for the student portal: which labs a lab "needs" first, which labs a
// student has finished, and Mr. Lee's PIN overrides. The needs themselves live in
// levelSubsections.ts (LAB_NEEDS). Students pick labs on the lab map
// (components/lab_map/LabMap.tsx).
//
// Rules (Mr. Lee 2026-12-13, lab map; replaces "needs only nudge" of 2026-11-18):
//   - Needs LOCK. A lab is locked while any of its needs (at any level) is not
//     finished, unless Mr. Lee opened it for that student. Only built labs count
//     as needs (a lab with a units folder; see BUILT_LAB_IDS).
//   - A lab is finished when its Module Test is passed (testScore on the "module"
//     key of that lab's moduleProgress doc >= the Module Test's passScore), or when
//     Mr. Lee marks it finished with his PIN. A finished lab is never locked.
//   - Tapping a locked lab offers Mr. Lee's PIN, then:
//       "Open this lab only": labs[labId].opened = true (+ openedAt) in the
//         student's _labOverrides doc. It stays open until Mr. Lee takes it back
//         (TeacherLabPanel). The labs it needs stay not finished.
//       "Mark [need] finished": labs[needId].finished = true (setTeacherFinished).
//
// Student-safe: no planning files or review data are imported here.

import { deleteField, doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import { LAB_NEEDS, LEVEL_SKILLS, type LevelSkill } from "./levelSubsections";
import { MATH_LEVELS } from "./types";
import { LEGACY_PROGRESS, legacyModuleIds, rescaleModuleScore } from "./labRenames";

/**
 * Mr. Lee's PIN. Same PIN, and the same client-side check, as WhatsNextCard:
 * it keeps students from tapping it by accident, but anyone who reads the
 * app's code can find it.
 */
export const TEACHER_PIN = "3188";

/** The key every lab shell records its Module Test under (MODULE_PROGRESS_KEY). */
const MODULE_KEY = "module";

export interface LabInfo {
  /** componentFile, e.g. "MG2_PlaceValueTo120Lab" — also the lab's moduleProgress id. */
  id: string;
  level: string;
  label: string;
  skill: LevelSkill;
  needs: string[];
}

const humanize = (s: string) => s.replace(/([a-z\d])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");

const levelIndex = (level: string) => {
  const i = (MATH_LEVELS as readonly string[]).indexOf(level);
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};

/** Every standalone lab, in order: by level (MATH_LEVELS), then LEVEL_SKILLS order. */
export const LABS: LabInfo[] = Object.entries(LEVEL_SKILLS)
  .sort(([a], [b]) => levelIndex(a) - levelIndex(b))
  .flatMap(([level, skills]) =>
    skills
      .filter((s): s is Extract<LevelSkill, { type: "standalone" }> => s.type === "standalone")
      .map((s) => ({
        id: s.componentFile,
        level,
        label: s.label ?? humanize(s.skillId),
        skill: s,
        needs: LAB_NEEDS[s.componentFile] ?? [],
      }))
  );

export const LAB_BY_ID: Record<string, LabInfo> = Object.fromEntries(LABS.map((l) => [l.id, l]));

// Built labs: a standalone LEVEL_SKILLS entry whose folder has units/index.ts.
// Only these show on the lab map and count as needs. Keys only: nothing is loaded.
const unitIndexFiles = import.meta.glob("../pages/math-levels/*/*/units/index.ts");
const unitsPath = (lab: LabInfo) => `../pages/math-levels/${lab.level}/${lab.id.slice(lab.level.length + 1)}/units/index.ts`;

/** Ids of the built labs (see above), in LABS order. */
export const BUILT_LAB_IDS: Set<string> = new Set(LABS.filter((l) => unitsPath(l) in unitIndexFiles).map((l) => l.id));

export const isBuiltLab = (id: string) => BUILT_LAB_IDS.has(id);

/**
 * The title of one unit of a built lab ("module" = the Module Test), for the
 * portal's "Pick up where you left off". Loads that one lab's units list (the
 * same chunk the lab itself loads); null if the lab or unit isn't found.
 */
export async function loadUnitTitle(labId: string, unitId: string): Promise<string | null> {
  if (unitId === MODULE_KEY) return "Module Test";
  const lab = LAB_BY_ID[labId];
  const load = lab && unitIndexFiles[unitsPath(lab)];
  if (!load) return null;
  try {
    const mod = (await load()) as { units?: { id: string; title: string }[] };
    return mod.units?.find((u) => u.id === unitId)?.title ?? null;
  } catch {
    return null;
  }
}

/** The unit fields the teacher Lab Progress page reads (tab stars, 2026-12-16). */
export interface LabUnitInfo {
  id: string;
  title: string;
  requiredBuckets?: string[];
  problems: { label: string; buckets?: string[]; bucketNames?: Record<string, string>; optional?: boolean }[];
}

/** One built lab's units (the same chunk the lab itself loads); null if it isn't built. */
export async function loadLabUnits(labId: string): Promise<LabUnitInfo[] | null> {
  const lab = LAB_BY_ID[labId];
  const load = lab && unitIndexFiles[unitsPath(lab)];
  if (!load) return null;
  const mod = (await load()) as { units?: LabUnitInfo[] };
  return mod.units ?? null;
}

/** Every lab this lab needs, directly or through its needs (nearest first). */
export function allNeeds(id: string): string[] {
  const out: string[] = [];
  const queue = [...(LAB_BY_ID[id]?.needs ?? [])];
  while (queue.length) {
    const n = queue.shift()!;
    if (out.includes(n) || n === id) continue;
    out.push(n);
    queue.push(...(LAB_BY_ID[n]?.needs ?? []));
  }
  return out;
}

/** Labs that list this lab in their needs. */
export function neededBy(id: string): string[] {
  return LABS.filter((l) => l.needs.includes(id)).map((l) => l.id);
}

// ---------------------------------------------------------------------------
// Module Test pass scores. Read from each lab's ModuleTest.tsx source text (not
// the module itself, which would pull in the whole lab), and only for the labs
// asked about, so each file is its own tiny chunk.

const moduleTestSources = import.meta.glob("../pages/math-levels/*/*/units/ModuleTest.tsx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

const moduleTestPath = (lab: LabInfo) =>
  `../pages/math-levels/${lab.level}/${lab.id.slice(lab.level.length + 1)}/units/ModuleTest.tsx`;

/** Does this lab have a Module Test? Labs without one can only be marked finished by Mr. Lee. */
export function hasModuleTest(id: string): boolean {
  const lab = LAB_BY_ID[id];
  return !!lab && moduleTestPath(lab) in moduleTestSources;
}

const passScoreCache = new Map<string, Promise<number | null>>();

export function modulePassScore(id: string): Promise<number | null> {
  const lab = LAB_BY_ID[id];
  const load = lab && moduleTestSources[moduleTestPath(lab)];
  if (!load) return Promise.resolve(null);
  if (!passScoreCache.has(id)) {
    passScoreCache.set(
      id,
      load()
        .then((src) => {
          // The module test object's passScore is the last one in the file.
          const all = [...src.matchAll(/passScore:\s*(\d+)/g)];
          return all.length ? Number(all[all.length - 1][1]) : null;
        })
        .catch(() => null)
    );
  }
  return passScoreCache.get(id)!;
}

// ---------------------------------------------------------------------------
// Finished status

export interface LabStatus {
  finished: boolean;
  /** Why it counts as finished. */
  by?: "test" | "teacher";
  /** Best Module Test score, if any. */
  testScore?: number;
  passScore?: number | null;
  /** Mr. Lee marked it finished. */
  teacherMarked: boolean;
  /** Mr. Lee opened it for this student ("Open this lab only"), though its needs aren't finished. */
  opened?: boolean;
  openedAt?: Date;
}

type OverrideEntry = { finished?: boolean; opened?: boolean; openedAt?: { toDate?: () => Date } | Date };

export type LabStatusMap = Record<string, LabStatus>;

// Kept in the same moduleProgress collection the labs already write to, under an
// id no lab uses, so the existing database rules cover it.
const overridesRef = (location: string, studentId: string) =>
  doc(db, "students", location, "students", studentId, "moduleProgress", "_labOverrides");

const progressRef = (location: string, studentId: string, labId: string) =>
  doc(db, "students", location, "students", studentId, "moduleProgress", labId);

/** Same key as useModuleProgress's cache: a test just taken may not have reached the database yet. */
function cachedModuleScore(location: string, studentId: string, labId: string): number | undefined {
  const own = cachedModuleScoreIfSaved(location, studentId, labId);
  if (own !== null) return own;
  // A renamed lab (utils/labRenames.ts) this browser never cached: the old id's score, rescaled.
  for (const src of LEGACY_PROGRESS[labId] ?? []) {
    const old = src.module && cachedModuleScoreIfSaved(location, studentId, src.from);
    if (src.module && old != null) return rescaleModuleScore(old, src.module);
  }
  return undefined;
}

/** null: nothing cached under this id at all; undefined: cached, but no Module Test score. */
function cachedModuleScoreIfSaved(location: string, studentId: string, labId: string): number | undefined | null {
  try {
    const raw = localStorage.getItem(`module-progress:${location}:${studentId}:${labId}:v1`);
    return raw ? JSON.parse(raw)?.[MODULE_KEY]?.testScore : null;
  } catch {
    return null;
  }
}

/** The saved Module Test score; for a renamed lab with nothing saved yet, the old id's, rescaled. */
async function remoteModuleScore(location: string, studentId: string, labId: string): Promise<number | undefined> {
  const snap = await getDoc(progressRef(location, studentId, labId)).catch(() => null);
  if (snap?.exists()) return snap.data().units?.[MODULE_KEY]?.testScore as number | undefined;
  for (const src of LEGACY_PROGRESS[labId] ?? []) {
    if (!src.module) continue;
    const old = await getDoc(progressRef(location, studentId, src.from)).catch(() => null);
    const score = old?.exists() ? (old.data().units?.[MODULE_KEY]?.testScore as number | undefined) : undefined;
    if (score !== undefined) return rescaleModuleScore(score, src.module);
  }
  return undefined;
}

export async function loadLabStatuses(location: string, studentId: string, labIds: string[]): Promise<LabStatusMap> {
  const ids = Array.from(new Set(labIds)).filter((id) => LAB_BY_ID[id]);
  const [overrides, ...rest] = await Promise.all([
    getDoc(overridesRef(location, studentId))
      .then((s) => (s.exists() ? ((s.data().labs ?? {}) as Record<string, OverrideEntry>) : {}))
      .catch(() => ({}) as Record<string, OverrideEntry>),
    ...ids.map(async (id) => {
      const [remote, passScore] = await Promise.all([remoteModuleScore(location, studentId, id), modulePassScore(id)]);
      const local = cachedModuleScore(location, studentId, id);
      const best = Math.max(remote ?? -1, local ?? -1);
      return { id, testScore: best >= 0 ? best : undefined, passScore };
    }),
  ]);
  const out: LabStatusMap = {};
  for (const r of rest as { id: string; testScore?: number; passScore: number | null }[]) {
    const passed = r.passScore != null && r.testScore != null && r.testScore >= r.passScore;
    const marks = overrides as Record<string, OverrideEntry>;
    // A renamed lab (utils/labRenames.ts) keeps Mr. Lee's mark from its old id.
    const teacherMarked = [r.id, ...legacyModuleIds(r.id)].some((labId) => !!marks[labId]?.finished);
    const opened = !!marks[r.id]?.opened;
    const at = marks[r.id]?.openedAt;
    out[r.id] = {
      finished: passed || teacherMarked,
      by: passed ? "test" : teacherMarked ? "teacher" : undefined,
      testScore: r.testScore,
      passScore: r.passScore,
      teacherMarked,
      opened,
      openedAt: opened && at ? (at instanceof Date ? at : at.toDate?.()) : undefined,
    };
  }
  return out;
}

/** Mr. Lee's override: mark a lab finished for this student, or take the mark away. */
export async function setTeacherFinished(location: string, studentId: string, labId: string, finished: boolean) {
  // Taking the mark away also clears it under a renamed lab's old id (utils/labRenames.ts).
  const cleared = finished ? {} : Object.fromEntries(legacyModuleIds(labId).map((old) => [old, deleteField()]));
  // Only the finished mark's own fields change, so an "opened" on the same lab stays.
  await setDoc(
    overridesRef(location, studentId),
    {
      labs: { ...cleared, [labId]: finished ? { finished: true, at: new Date() } : { finished: deleteField(), at: deleteField() } },
      lastUpdated: new Date(),
    },
    { merge: true }
  );
}

/**
 * Mr. Lee's "Open this lab only": the student can open this lab though its needs
 * aren't finished. It stays open until he takes it back (opened = false). The
 * needs stay not finished. Kept in the same _labOverrides doc as the finished marks.
 */
export async function setTeacherOpened(location: string, studentId: string, labId: string, opened: boolean) {
  await setDoc(
    overridesRef(location, studentId),
    {
      labs: { [labId]: opened ? { opened: true, openedAt: new Date() } : { opened: deleteField(), openedAt: deleteField() } },
      lastUpdated: new Date(),
    },
    { merge: true }
  );
}

/** Direct needs of this lab that aren't finished yet. */
export function unmetNeeds(id: string, statuses: LabStatusMap): LabInfo[] {
  return (LAB_BY_ID[id]?.needs ?? []).filter((n) => !statuses[n]?.finished).map((n) => LAB_BY_ID[n]).filter(Boolean);
}

/** Needs that lock this lab: built labs among its direct needs that aren't finished. */
export function lockingNeeds(id: string, statuses: LabStatusMap): LabInfo[] {
  return unmetNeeds(id, statuses).filter((n) => isBuiltLab(n.id));
}

/** Locked: not finished, not opened by Mr. Lee, and a needed built lab isn't finished. */
export function isLabLocked(id: string, statuses: LabStatusMap): boolean {
  const s = statuses[id];
  if (s?.finished || s?.opened) return false;
  return lockingNeeds(id, statuses).length > 0;
}

export type LabMapState = "finished" | "ready" | "opened" | "locked";

/** A lab's state on the lab map for one student. */
export function labMapState(id: string, statuses: LabStatusMap): LabMapState {
  const s = statuses[id];
  if (s?.finished) return "finished";
  if (lockingNeeds(id, statuses).length === 0) return "ready";
  return s?.opened ? "opened" : "locked";
}

/** The lab to suggest next among these: the first one not finished whose needs are all finished. */
export function nextUp(ids: string[], statuses: LabStatusMap): string | null {
  const open = ids.filter((id) => !statuses[id]?.finished);
  return open.find((id) => unmetNeeds(id, statuses).length === 0) ?? open[0] ?? null;
}
