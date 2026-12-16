import { lazy, Suspense, useEffect, useState } from "react";
import { BUILT_LAB_IDS, loadLabUnits } from "../../utils/labOrder";
import type { ProgressMap } from "../../utils/moduleProgressTypes";
import { unitKinds } from "../math-levels/shared/units/unitKinds";
import { LabProgressReport, LabQuickLook, type LabProgressSource } from "../admin-lab-progress/LabProgress";
import "../../App.css"; // Tailwind, which the real admin pages get from the app shell
import "../LevelFilesPage_styles.css";

/*
 * Tab stars demo (dev only; Mr. Lee 2026-12-16). Shows the feature with sample data
 * and no login, for screenshots (headless Edge) and a quick look:
 *   /dev/tab-stars?view=lab&lab=MG8_FactorsMultiplesAndPatternsLab   a real lab, guest progress seeded
 *     (add &empty=1 for no kind stars yet, to see the "Go to Mixed" nudge)
 *   /dev/tab-stars?view=progress                                      the Lab Progress board, sample class
 *   /dev/tab-stars?view=quick                                         the Lab map quick look, sample student
 * The lab view overwrites this browser's GUEST progress for that lab (never a student's).
 */

const LAB_FILES = import.meta.glob("../math-levels/*/*Lab.tsx");
const STUDENTS = ["Ava Chen", "Ben Ortiz", "Carlos Diaz", "Dee Patel", "Eli Kim", "Fern Lopez"].map((name, i) => ({ id: `s${i}`, name }));

/** Deterministic sample progress: earlier units further along, every unit's Check passed. */
async function sampleProgress(labId: string, seed: number, empty = false): Promise<ProgressMap> {
  const units = (await loadLabUnits(labId)) ?? [];
  let s = seed * 7 + 3;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const out: ProgressMap = {};
  units.forEach((u, ui) => {
    const level = Math.max(0, 1 - ui * 0.22 - (seed % 3) * 0.12);
    const counts: Record<string, number> = {};
    for (const k of unitKinds(u)) {
      const r = rnd();
      counts[k.bucket] = empty ? 0 : r < level * 0.7 ? 2 : r < level ? 1 : 0;
    }
    const clean = Object.values(counts).reduce((a, b) => a + b, 0);
    out[u.id] = { solved: clean + 3, clean, introDone: true, introDoneAtSolved: 0, bucketCleanCounts: counts, coveredBuckets: Object.keys(counts).filter((b) => counts[b] > 0) };
  });
  return out;
}

const sampleSource: LabProgressSource = {
  students: async () => STUDENTS,
  progress: async (_loc, studentId, labId) => sampleProgress(labId, Number(studentId.slice(1))),
  units: loadLabUnits,
  // Sample: students with a lower seed have started (and finished) more labs.
  studentLabs: async (_loc, studentId) => {
    const n = Number(studentId.slice(1));
    const ids = [...BUILT_LAB_IDS];
    const started = ids.filter((_, i) => (i * 5 + n) % 4 !== 0).slice(0, 12 - n);
    return { started, finished: started.filter((_, i) => i % 3 === 0) };
  },
};

function LabView({ labId, empty }: { labId: string; empty: boolean }) {
  const [ready, setReady] = useState(false);
  const [Lab] = useState(() => {
    const path = Object.keys(LAB_FILES).find((p) => p.endsWith(`/${labId}.tsx`));
    return path ? lazy(LAB_FILES[path] as () => Promise<{ default: React.ComponentType }>) : null;
  });
  useEffect(() => {
    sampleProgress(labId, 0, empty).then((p) => {
      localStorage.setItem(`module-progress:guest:${labId}:v1`, JSON.stringify(p));
      setReady(true);
    });
  }, [labId, empty]);
  if (!Lab) return <p>No lab named {labId}.</p>;
  if (!ready) return <p>Loading…</p>;
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Lab />
    </Suspense>
  );
}

export default function TabStarsDemo() {
  const q = new URLSearchParams(window.location.search);
  const view = q.get("view") ?? "lab";
  const labId = q.get("lab") ?? "MG8_FactorsMultiplesAndPatternsLab";
  if (view === "lab") return <LabView labId={labId} empty={q.get("empty") === "1"} />;
  return (
    <div className="level-files-page lab-base" style={{ minHeight: "100vh", padding: 16 }}>
      {view === "progress" ? (
        <LabProgressReport source={sampleSource} startOpen />
      ) : (
        <LabQuickLook labId={labId} location="san-ramon" studentId="s1" studentName="Ben Ortiz" source={sampleSource} onOpenLab={() => {}} onClose={() => {}} />
      )}
    </div>
  );
}
