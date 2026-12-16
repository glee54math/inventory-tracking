import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useStudentContext } from "../components/student_portal/StudentContext";
import { buildHwkHistoryFromAssignments, getLevelIndex, loadFreshStudentProgress } from "../utils/progressService";
import { getSkillsForLevel } from "../utils/levelSubsections";
import type { LevelSkill } from "../utils/levelSubsections";
import PracticeModeSelector from "../components/student_portal/PracticeModeSelector";
import type { PracticeMode } from "../components/student_portal/PracticeModeSelector";
import ProblemRenderer from "../components/student_portal/ProblemRenderer";
import SkillPicker from "../components/student_portal/SkillPicker";
import { TeacherLabPanel, useLabStatuses } from "../components/student_portal/LabOrder";
import LabMap from "../components/lab_map/LabMap";
import LockedLabDialog from "../components/lab_map/LockedLabDialog";
import { getLabMapLayout, sectionForLevel } from "../components/lab_map/labMapData";
import { LAB_BY_ID, isBuiltLab, isLabLocked, lockingNeeds, type LabInfo } from "../utils/labOrder";
import { MATH_LEVELS } from "../utils/types";

import "./LevelFilesPage_styles.css";

const ALL_MODES: PracticeMode[] = ["visual", "wordProblem", "standalone"];

export default function PracticeSessionPage() {
  const { level } = useParams<{ level: string }>();
  const navigate = useNavigate();
  const { currentStudent } = useStudentContext();

  useEffect(() => {
    if (!currentStudent) navigate("/student-login");
  }, [currentStudent, navigate]);

  const skills = useMemo(() => getSkillsForLevel(level ?? ""), [level]);

  // One pool per mode, so adding a new skill type only means adding it to ALL_MODES
  // and this map — nothing else here needs to change.
  const poolsByMode = useMemo<Record<PracticeMode, LevelSkill[]>>(
    () => ({
      visual: skills.filter((s): s is Extract<LevelSkill, { type: "visual" }> => s.type === "visual"),
      wordProblem: skills.filter(
        (s): s is Extract<LevelSkill, { type: "wordProblem" }> => s.type === "wordProblem"
      ),
      standalone: skills.filter(
        (s): s is Extract<LevelSkill, { type: "standalone" }> => s.type === "standalone"
      ),
    }),
    [skills]
  );

  const availableModes = useMemo(
    () => ALL_MODES.filter((m) => poolsByMode[m].length > 0),
    [poolsByMode]
  );

  const [mode, setMode] = useState<PracticeMode | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<LevelSkill | null>(null);
  // A lab picked on the lab map can be from an earlier level than this page's.
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  // Labs: the lab map (components/lab_map/, Mr. Lee 2026-12-13). It shows every
  // level up to the student's current math level (the same rule as the
  // dashboard's Supplemental Practice list) and opens at this page's level.
  // A lab is locked until the labs it needs are finished (utils/labOrder.ts).
  // Practice tools that aren't built labs are listed under the map.
  const [mathLevel, setMathLevel] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    if (!currentStudent) return;
    let cancelled = false;
    setMathLevel(undefined);
    loadFreshStudentProgress(currentStudent)
      .then((p) => !cancelled && setMathLevel(p?.mathProgress?.currentLevel ?? null))
      .catch(() => !cancelled && setMathLevel(null));
    return () => {
      cancelled = true;
    };
  }, [currentStudent]);
  // Show up to the student's current level, and at least this page's level.
  const mapUpTo = useMemo(() => {
    if (mathLevel === undefined || !level) return null;
    if (!mathLevel) return level;
    return MATH_LEVELS.indexOf(mathLevel) >= MATH_LEVELS.indexOf(level) ? mathLevel : level;
  }, [mathLevel, level]);
  const labIds = useMemo(() => {
    if (!mapUpTo) return [];
    const layout = getLabMapLayout();
    const last = sectionForLevel(layout, mapUpTo);
    return layout.order.filter((id) => layout.secOf[id] <= last);
  }, [mapUpTo]);
  const { statuses: labStatuses, refresh: refreshLabStatuses } = useLabStatuses(
    currentStudent?.location,
    currentStudent?.id,
    labIds
  );
  const otherPractice = useMemo(
    () => poolsByMode.standalone.filter((s) => !("componentFile" in s && isBuiltLab(s.componentFile))),
    [poolsByMode]
  );
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [locked, setLocked] = useState<{ lab: LabInfo; unmet: LabInfo[] } | null>(null);

  // Auto-pick the mode when only one type is available for this level.
  useEffect(() => {
    setMode(availableModes.length === 1 ? availableModes[0] : null);
  }, [availableModes]);

  // ?lab=<lab id>: the portal's "Pick up where you left off" (RecentLabCard,
  // 2026-12-16). Go to the lab map, then open that lab once its lock status is
  // known (a locked lab shows the usual lock dialog). Used once, then dropped
  // from the address so "Choose something else to practice" stays on the map.
  const [searchParams, setSearchParams] = useSearchParams();
  const labParam = searchParams.get("lab");
  const resumeLab = labParam && isBuiltLab(labParam) ? LAB_BY_ID[labParam] : undefined;
  useEffect(() => {
    if (resumeLab && availableModes.includes("standalone")) setMode("standalone");
  }, [resumeLab, availableModes]);
  useEffect(() => {
    if (!labParam) return;
    if (!resumeLab) {
      setSearchParams({}, { replace: true });
      return;
    }
    // Wait for this lab's own status (statuses briefly hold an older, smaller list while they reload).
    if (mode !== "standalone" || !labStatuses?.[resumeLab.id]) return;
    if (isLabLocked(resumeLab.id, labStatuses)) setLocked({ lab: resumeLab, unmet: lockingNeeds(resumeLab.id, labStatuses) });
    else {
      setSelectedLevel(resumeLab.level);
      setSelectedSkill(resumeLab.skill);
    }
    setSearchParams({}, { replace: true });
  }, [labParam, resumeLab, mode, labStatuses, setSearchParams]);

  // Auto-pick only when the mode has exactly one skill — with more than one
  // (e.g. MG6's two visual tools), leave selectedSkill unset so the SkillPicker
  // below renders instead of silently locking the student into whichever skill
  // happened to load first. Labs ("standalone") always go through the lab map,
  // where locks apply, so they're never auto-picked.
  useEffect(() => {
    setSelectedLevel(null);
    if (!mode || mode === "standalone") {
      setSelectedSkill(null);
      return;
    }
    const pool = poolsByMode[mode];
    setSelectedSkill(pool.length === 1 ? pool[0] : null);
  }, [mode, poolsByMode]);

  // Student.hwkHistory is never actually written anywhere in this codebase — derive it
  // from hwkAssigned (reliably populated), same as StudentDashboard/progressService do.
  const hwkHistory = useMemo(
    () => buildHwkHistoryFromAssignments(currentStudent?.hwkAssigned ?? []),
    [currentStudent]
  );

  if (!currentStudent || !level) return null;

  // A level is open if the student has homework in it OR in any higher level of the
  // same subject — e.g. a student who started in MG5 can still practice MG1–MG4.
  const subject = level.startsWith("M") ? "Math" : "English";
  const levelIdx = getLevelIndex(level, subject);
  const hasHomeworkInLevel = hwkHistory.some(
    (h) =>
      h.level === level ||
      (levelIdx >= 0 && h.level.startsWith(level[0]) && getLevelIndex(h.level, subject) >= levelIdx)
  );
  const multipleModesAvailable = availableModes.length > 1;
  const skillPool = mode ? poolsByMode[mode] : [];
  const multipleSkillsInMode = skillPool.length > 1;
  // Standalone skills (e.g. MM1_RatioLab) bring their own full page chrome and are
  // designed to render full-bleed — see the comment in ProblemRenderer.tsx's
  // StandaloneProblem. Skip our own header/max-w wrapper so they aren't squeezed
  // into the narrower column used by the visual/wordProblem card modes.
  const isStandalone = mode === "standalone" && selectedSkill?.type === "standalone";
  const skillLevel = selectedLevel ?? level;

  const teacherPanel =
    teacherOpen && labStatuses && currentStudent?.location && currentStudent?.id ? (
      <TeacherLabPanel
        location={currentStudent.location}
        studentId={currentStudent.id}
        studentName={`${currentStudent.firstName} ${currentStudent.lastName}`}
        labIds={labIds}
        statuses={labStatuses}
        onChanged={refreshLabStatuses}
        onClose={() => setTeacherOpen(false)}
      />
    ) : null;

  if (isStandalone && selectedSkill && hasHomeworkInLevel) {
    return (
      <>
        {/* Always give the student a way out of a full-bleed lab: back to the
            lab map. Same in-flow bar as LevelsPage, so it sits above the lab
            instead of covering its title. */}
        <div className="level-back-bar">
          <button
            type="button"
            className="level-back-btn"
            onClick={() => {
              setSelectedSkill(null);
              setSelectedLevel(null);
              refreshLabStatuses();
            }}
          >
            <span aria-hidden="true">←</span> Choose something else to practice
          </button>
        </div>
        <ProblemRenderer level={skillLevel} skill={selectedSkill} />
      </>
    );
  }

  // Labs: the lab map, full width, with its own top bar.
  if (mode === "standalone" && !selectedSkill && hasHomeworkInLevel && skills.length > 0) {
    const back = multipleModesAvailable ? (
      <button type="button" className="level-back-btn" onClick={() => setMode(null)}>
        <span aria-hidden="true">←</span> Change practice mode
      </button>
    ) : (
      <button type="button" className="level-back-btn" onClick={() => navigate("/student-portal")}>
        <span aria-hidden="true">←</span> Dashboard
      </button>
    );
    const openSkill = (skill: LevelSkill, skillLvl: string) => {
      setSelectedLevel(skillLvl);
      setSelectedSkill(skill);
    };
    return (
      <div className="level-files-page lab-map-page">
        {mapUpTo === null || labStatuses === null ? (
          <>
            <div className="level-back-bar">{back}</div>
            <p className="level-files-empty">Loading…</p>
          </>
        ) : (
          <LabMap
            statuses={labStatuses}
            upToLevel={mapUpTo}
            currentLevel={mathLevel ?? level}
            openAt={level}
            onOpen={(lab) => openSkill(lab.skill, lab.level)}
            onLocked={(lab, unmet) => setLocked({ lab, unmet })}
            barStart={back}
            barEnd={
              <button type="button" className="lmap-teacher-btn" onClick={() => setTeacherOpen(true)}>
                Teacher
              </button>
            }
            footer={
              otherPractice.length > 0 ? (
                <section className="lmap-other">
                  <h3>Other practice for {level}</h3>
                  <div className="lmap-other-list">
                    {otherPractice.map((skill) => (
                      <button key={skill.skillId} type="button" onClick={() => openSkill(skill, level)}>
                        {skill.label ?? skill.skillId.replace(/([a-z\d])([A-Z])/g, "$1 $2")}
                      </button>
                    ))}
                  </div>
                </section>
              ) : null
            }
          />
        )}
        {locked && (
          <LockedLabDialog
            lab={locked.lab}
            unmet={locked.unmet}
            location={currentStudent.location}
            studentId={currentStudent.id}
            studentName={currentStudent.firstName}
            onChanged={refreshLabStatuses}
            onClose={() => setLocked(null)}
          />
        )}
        {teacherPanel}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">{level} Practice</h1>
            <p className="text-sm text-gray-400">PEL Student Portal</p>
          </div>
          <button
            onClick={() => navigate("/student-portal")}
            className="px-4 py-2 text-sm font-medium text-gray-600 !bg-gray-100 rounded-xl hover:!bg-gray-200 transition-all duration-200"
          >
            ← Dashboard
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {!hasHomeworkInLevel ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <p className="text-gray-400 text-sm">
              No homework found for {level} yet, so practice isn't available here.
            </p>
          </div>
        ) : skills.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <p className="text-gray-400 text-sm">No practice problems available yet for {level}.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {multipleModesAvailable && mode && (
              <button
                onClick={() => setMode(null)}
                className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                ← Change practice mode
              </button>
            )}
            {multipleSkillsInMode && selectedSkill && (
              <button
                onClick={() => setSelectedSkill(null)}
                className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                ← Choose something else to practice
              </button>
            )}

            {!mode && <PracticeModeSelector availableModes={availableModes} onSelect={setMode} />}

            {/* Practice tools (visual, word problems). Labs use the lab map above. */}
            {mode && mode !== "standalone" && !selectedSkill && multipleSkillsInMode && (
              <SkillPicker skills={skillPool} onSelect={setSelectedSkill} />
            )}

            {mode && selectedSkill && <ProblemRenderer level={skillLevel} skill={selectedSkill} />}
          </div>
        )}
      </main>
      {teacherPanel}
    </div>
  );
}
