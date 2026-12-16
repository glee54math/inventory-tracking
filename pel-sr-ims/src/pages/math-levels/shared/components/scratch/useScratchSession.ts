/*
 * Keeps one ScratchSession per problemKey. When the key changes (New problem /
 * Next problem), the old pad is saved, then a clean one starts. It also saves
 * when the unit closes (unmount), when the page hides, and on markCheckpoint().
 * Steps inside one problem never clear it.
 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useStudentContext } from "../../../../../components/student_portal/StudentContext";
import { saveScratch, type ScratchStudent } from "./scratchSave";
import { ScratchSession, registerLivePad } from "./scratchSession";
import type { ScratchInfo, ScratchRecord, ScratchSaveReason } from "./scratchTypes";

/** The signed-in student, or null outside the student portal (no provider). */
function useStudentSafe(): ScratchStudent | null {
  let st: { id?: string; location?: string } | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks -- useContext is always called; only a missing provider throws
    st = useStudentContext().currentStudent;
  } catch {
    st = null;
  }
  return st?.id && st.location ? { id: st.id, location: st.location } : null;
}

/**
 * Pads seen lately, by problemKey (2026-12-15, Tests): "← Previous question" brings a question's key
 * back, and its drawing comes back with it (and saves to the same record). Keys that never come back
 * (Practice and Check keys carry a counter) are simply never looked up.
 */
const recent = new Map<string, ScratchSession>();
const RECENT_MAX = 40;
function sessionFor(problemKey: string, info: ScratchInfo): ScratchSession {
  const old = recent.get(problemKey);
  if (old) return old;
  const s = new ScratchSession(problemKey, info);
  recent.set(problemKey, s);
  if (recent.size > RECENT_MAX) recent.delete(recent.keys().next().value as string);
  return s;
}

export interface ScratchSessionOptions {
  problemKey: string;
  info: ScratchInfo;
  /** Override who it saves for. undefined = the signed-in student; null = never save. */
  student?: ScratchStudent | null;
  /** Gets every record that would be saved (demo page / tests). */
  onRecord?: (rec: ScratchRecord) => void;
}

export function useScratchSession({ problemKey, info, student, onRecord }: ScratchSessionOptions) {
  const ctxStudent = useStudentSafe();
  const who = student === undefined ? ctxStudent : student;
  const [session, setSession] = useState(() => sessionFor(problemKey, info));
  // Latest values for the save callbacks (they outlive renders).
  const latest = useRef({ session, who, onRecord });
  latest.current = { session, who, onRecord };
  // The problem text may arrive after the key; keep the session's info fresh,
  // but never give the old pad the next problem's info (key changing this render).
  const infoRef = useRef(info);
  infoRef.current = info;
  if (session.problemKey === problemKey) session.info = info;

  const save = (s: ScratchSession, reason: ScratchSaveReason, ended: boolean) => saveScratch(s, latest.current.who, reason, ended, latest.current.onRecord);

  // New problem: save the old pad, start a clean one (before paint, so the old
  // strokes never flash on the new problem).
  useLayoutEffect(() => {
    if (session.problemKey === problemKey) return;
    save(session, "problem", true);
    setSession(sessionFor(problemKey, infoRef.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs on a key change only
  }, [problemKey]);

  // The unit closes: save the pad on screen.
  useEffect(
    () => () => save(latest.current.session, "leave", true),
    []
  );

  // The page hides (iPad home button, tab switch, closing Safari).
  useEffect(() => {
    const hide = () => save(latest.current.session, "hide", false);
    const vis = () => document.visibilityState === "hidden" && hide();
    window.addEventListener("pagehide", hide);
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.removeEventListener("pagehide", hide);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  // markCheckpoint() reaches the pad on screen.
  useEffect(
    () =>
      registerLivePad({
        session: () => latest.current.session,
        save: (reason) => save(latest.current.session, reason, false),
      }),
    []
  );

  return session;
}

/** What the toolbar shows (Undo / Clear all enabled); changes rarely, not on every point. */
export function useToolbarState(session: ScratchSession): { canUndo: boolean; canClear: boolean } {
  const key = useSyncExternalStore(
    (fn) => session.subscribe(fn),
    () => `${session.canUndo() ? 1 : 0}${session.live || session.visible().length === 0 ? 0 : 1}`
  );
  return { canUndo: key[0] === "1", canClear: key[1] === "1" };
}
