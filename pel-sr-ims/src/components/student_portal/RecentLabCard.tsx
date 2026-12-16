// RecentLabCard.tsx
// Student Portal: "Pick up where you left off" (Mr. Lee 2026-12-16: "add the
// most recent Lab/Unit they worked on").
//
// Reads the student's moduleProgress docs (the same docs the labs save stars
// to) and shows the newest built lab, the unit last worked on (lastUnitId,
// saved by useModuleProgress since 2026-12-16; older saves show the lab only),
// and when. "Continue" opens the lab through the lab map page, so locks apply.
// Shows nothing if the student has never worked in a lab.

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadRecentModules, type RecentModule } from "../../utils/moduleProgressService";
import { LAB_BY_ID, isBuiltLab, loadUnitTitle, type LabInfo } from "../../utils/labOrder";

interface Recent {
  lab: LabInfo;
  unitTitle: string | null;
  when: Date;
}

function whenText(d: Date): string {
  const today = new Date();
  const days = Math.round(
    (new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime() -
      new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) /
      86_400_000
  );
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function RecentLabCard({ location, studentId }: { location: string; studentId: string }) {
  const navigate = useNavigate();
  const [recent, setRecent] = useState<Recent | null>(null);

  useEffect(() => {
    let cancelled = false;
    setRecent(null);
    loadRecentModules(location, studentId)
      .then(async (mods: RecentModule[]) => {
        // Newest doc that is a lab on the lab map (skips renamed labs' old ids).
        const m = mods.find((x) => isBuiltLab(x.moduleId) && LAB_BY_ID[x.moduleId]);
        if (!m) return;
        const lab = LAB_BY_ID[m.moduleId];
        const unitTitle = m.lastUnitId ? await loadUnitTitle(lab.id, m.lastUnitId) : null;
        if (!cancelled) setRecent({ lab, unitTitle, when: m.lastUpdated });
      })
      .catch(() => {
        /* no card: the rest of the dashboard still works */
      });
    return () => {
      cancelled = true;
    };
  }, [location, studentId]);

  if (!recent) return null;
  const { lab, unitTitle, when } = recent;

  return (
    <section>
    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Pick up where you left off</h2>
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="text-3xl" aria-hidden="true">
        🧪
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-gray-400">
          {lab.level} · {whenText(when)}
        </p>
        <h3 className="text-lg font-bold text-gray-800">{lab.label}</h3>
        {unitTitle && <p className="text-sm text-gray-600">{unitTitle}</p>}
      </div>
      <button
        onClick={() => navigate(`/student-practice/${lab.level}?lab=${encodeURIComponent(lab.id)}`)}
        className="px-6 py-3 rounded-xl font-semibold text-white !bg-tertiary-600 hover:!bg-tertiary-700 transition-all duration-200"
      >
        Continue ▶
      </button>
    </div>
    </section>
  );
}
