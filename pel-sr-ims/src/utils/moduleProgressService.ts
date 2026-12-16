// moduleProgressService.ts
// Firestore access for per-unit practice progress on standalone practice modules
// (MM1_RatioLab, MG11_PowersOfTen, ...). See moduleProgressTypes.ts for the shapes
// and useModuleProgress.ts (src/hooks) for the localStorage-cached hook built on
// top of this — components should use that hook rather than calling these
// functions directly.

import { addDoc, collection, doc, getDoc, getDocs, limit, orderBy, query, setDoc, where } from "firebase/firestore";
import { db } from "./firebase";
import type { ModuleAttempt, ProgressMap } from "./moduleProgressTypes";

function summaryRef(location: string, studentId: string, moduleId: string) {
  return doc(db, "students", location, "students", studentId, "moduleProgress", moduleId);
}

function attemptsRef(location: string, studentId: string, moduleId: string) {
  return collection(
    db,
    "students",
    location,
    "students",
    studentId,
    "moduleProgress",
    moduleId,
    "attempts"
  );
}

export async function loadModuleProgress(
  location: string,
  studentId: string,
  moduleId: string
): Promise<ProgressMap> {
  return (await loadModuleProgressIfSaved(location, studentId, moduleId)) ?? {};
}

/** Same as loadModuleProgress, but null when nothing was ever saved under this id. */
export async function loadModuleProgressIfSaved(
  location: string,
  studentId: string,
  moduleId: string
): Promise<ProgressMap | null> {
  const snap = await getDoc(summaryRef(location, studentId, moduleId));
  if (!snap.exists()) return null;
  const data = snap.data();
  return (data.units ?? {}) as ProgressMap;
}

export async function saveModuleProgress(
  location: string,
  studentId: string,
  moduleId: string,
  units: ProgressMap,
  /** The unit just worked on (a unit id, or "module" for the Module Test). Read by the portal's "Pick up where you left off". */
  lastUnitId?: string
): Promise<void> {
  await setDoc(summaryRef(location, studentId, moduleId), {
    units,
    lastUpdated: new Date(),
    ...(lastUnitId ? { lastUnitId } : {}),
  });
}

export interface RecentModule {
  moduleId: string;
  lastUnitId?: string;
  lastUpdated: Date;
}

/**
 * The student's most recently saved lab progress docs, newest first
 * (2026-12-16, for the Student Portal's "Pick up where you left off").
 * Uses lastUpdated, which every save has always written, so labs worked on
 * before this existed still show (without a unit). Ids starting with "_"
 * (e.g. _labOverrides, Mr. Lee's marks) are not labs and are skipped.
 */
export async function loadRecentModules(location: string, studentId: string, max = 10): Promise<RecentModule[]> {
  const snap = await getDocs(
    query(collection(db, "students", location, "students", studentId, "moduleProgress"), orderBy("lastUpdated", "desc"), limit(max))
  );
  return snap.docs
    .filter((d) => !d.id.startsWith("_"))
    .map((d) => {
      const data = d.data() as { lastUnitId?: string; lastUpdated?: { toDate?: () => Date } | Date };
      const ts = data.lastUpdated instanceof Date ? data.lastUpdated : data.lastUpdated?.toDate?.() ?? new Date(0);
      return { moduleId: d.id, lastUnitId: data.lastUnitId, lastUpdated: ts };
    });
}

export async function logModuleAttempt(
  location: string,
  studentId: string,
  moduleId: string,
  attempt: Omit<ModuleAttempt, "timestamp">
): Promise<void> {
  await addDoc(attemptsRef(location, studentId, moduleId), {
    ...attempt,
    timestamp: new Date(),
  });
}

/**
 * A student's Fact Warm-ups (mode "warmup") for one module, oldest first
 * (2026-12-06, additive; read only by Mr. Lee's Fact Warm-up Report,
 * pages/admin-fact-warmups/). Filtered by mode only, so no extra index.
 */
export async function loadWarmupAttempts(location: string, studentId: string, moduleId: string): Promise<ModuleAttempt[]> {
  const snap = await getDocs(query(attemptsRef(location, studentId, moduleId), where("mode", "==", "warmup")));
  const out = snap.docs.map((d) => {
    const data = d.data() as Omit<ModuleAttempt, "timestamp"> & { timestamp?: { toDate?: () => Date } | Date };
    const ts = data.timestamp instanceof Date ? data.timestamp : data.timestamp?.toDate?.() ?? new Date(0);
    return { ...data, timestamp: ts } as ModuleAttempt;
  });
  return out.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}
