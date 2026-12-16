/*
 * Saves scratch paper to Firestore (Mr. Lee 2026-12-15: "I want to know the
 * steps and side work the students are using").
 *
 * WHERE: students/{location}/students/{studentDocId}/scratchPads/{autoId}
 *   The same student path the Fact Warm-up uses (moduleProgressService.ts:
 *   students/{location}/students/{id}/moduleProgress/...). Linked by the
 *   `students` collection doc id only; never a name. One document per used pad
 *   (a pad with at least one stroke), written again (same id) on each
 *   checkpoint and when the problem changes, the unit closes or the page hides.
 *   No student (an admin, a preview, the demo page): nothing is saved.
 *
 * FIRESTORE RULES THIS NEEDS (not deployed; add next to the moduleProgress
 * rule, with the same "who is this student" check that rule uses):
 *
 *   match /students/{location}/students/{studentId}/scratchPads/{padId} {
 *     allow create, update: if <same check as moduleProgress writes>
 *                           && request.resource.data.v == 1
 *                           && request.resource.size() < 1000000;   // optional
 *     allow read: if <admin / Mr. Lee check>;
 *     allow delete: if false;
 *   }
 *
 * If the existing rules already use a wildcard such as
 * match /students/{location}/students/{studentId}/{document=**}, nothing new
 * is needed. Check the live rules in the Firebase console before turning this on.
 */
import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "../../../../../utils/firebase";
import { buildScratchRecord, scratchUsed } from "./scratchRecord";
import type { ScratchSession } from "./scratchSession";
import type { ScratchRecord, ScratchSaveReason } from "./scratchTypes";

export interface ScratchStudent {
  /** "san-ramon" / "dublin". */
  location: string;
  /** The students collection doc id. */
  id: string;
}

export const SCRATCH_COLLECTION = "scratchPads";

function padsRef(st: ScratchStudent) {
  return collection(db, "students", st.location, "students", st.id, SCRATCH_COLLECTION);
}

/**
 * Save one pad if it was used and changed since its last save. `ended` marks
 * the pad finished (problem changed / unit left). `preview` gets the record
 * too (the demo page shows it); it runs even with no student.
 */
export function saveScratch(
  session: ScratchSession,
  student: ScratchStudent | null,
  reason: ScratchSaveReason,
  ended: boolean,
  preview?: (rec: ScratchRecord) => void
): void {
  const snap = session.snapshot();
  if (!scratchUsed(snap)) return;
  if (session.version === session.savedVersion && (!ended || session.savedEnded)) return;
  const rec = buildScratchRecord(snap, reason, Date.now(), ended);
  session.savedVersion = session.version;
  session.savedEnded = session.savedEnded || ended;
  preview?.(rec);
  if (!student?.id || !student.location) return;
  const st = student;
  session.saving = session.saving.then(async () => {
    try {
      if (!session.docId) session.docId = doc(padsRef(st)).id;
      await setDoc(doc(padsRef(st), session.docId), rec);
    } catch (err) {
      // Never log in production; let it be tried again on the next save.
      session.savedVersion = -1;
      if (import.meta.env.DEV) console.warn("scratch paper save failed", err);
    }
  });
}
