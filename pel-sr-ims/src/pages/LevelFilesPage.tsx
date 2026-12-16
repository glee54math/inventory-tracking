import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MATH_LEVELS, type Student } from "../utils/types";
import { LEVEL_SKILLS } from "../utils/levelSubsections";
import { BUILT_LAB_IDS, LABS, loadLabStatuses, type LabInfo, type LabStatusMap } from "../utils/labOrder";
import { loadStudentsFromDB } from "../utils/inventoryService";
import { loadFreshStudentProgress } from "../utils/progressService";
import LabMap from "../components/lab_map/LabMap";
import LockedLabDialog from "../components/lab_map/LockedLabDialog";
import { getLabMapLayout, sectionForLevel } from "../components/lab_map/labMapData";
import { TeacherLabPanel } from "../components/student_portal/LabOrder";
import { previewableFilesForLevel } from "./levelFileHelpers";
import { UnitPreviewCarousel } from "./math-levels/shared/components/UnitPreviewCarousel";
import { StackedFractions } from "./math-levels/shared/components/MathText";
import type { Unit } from "./math-levels/shared/units/types";
import "./math-levels/shared/styles/lab-base.css";
import "./LevelFilesPage_styles.css";

// Tab stars (Mr. Lee 2026-12-16): viewing as a student, tapping a lab opens a quick look
// at its units and the kinds of problems still missing. Mr. Lee-only, so loaded lazily.
const LabQuickLook = lazy(() => import("./admin-lab-progress/LabProgress").then((m) => ({ default: m.LabQuickLook })));

const mathModules = import.meta.glob('./math-levels/*/*.tsx');
const englishModules = import.meta.glob('./english-levels/*/*.tsx');

// Only real Labs have a units/index.ts — this is what separates an actual Lab
// (carousel-worthy) from a stray/supporting file that still passes
// previewableFilesForLevel's filter (e.g. MG5.tsx, a leftover demo file with
// no units folder of its own).
const mathUnitModules = import.meta.glob<{ units: Unit[] }>('./math-levels/*/*/units/index.ts');

// Mr. Lee-only review badge (admin-review-status/). Lazy so the review data never
// lands in a chunk the student portal loads.
const LabReviewBadge = lazy(() =>
    import("./admin-review-status/ReviewStatus").then((m) => ({ default: m.LabReviewBadge }))
);

function filesForLevel(levelId: string, isMath: boolean): string[] {
    const modules = isMath ? mathModules : englishModules;
    const prefix = isMath ? './math-levels/' : './english-levels/';

    return previewableFilesForLevel(modules, prefix, levelId)
        // Shell file (name === levelId) first, then alphabetical.
        .sort((a, b) => {
            if (a === levelId) return -1;
            if (b === levelId) return 1;
            return a.localeCompare(b);
        });
}

// Fallback for Labs LEVEL_SKILLS hasn't labeled yet, e.g. "EvenOddAndArraysLab"
// -> "Even Odd And Arrays".
function humanizeLabFolder(folder: string): string {
    const stripped = folder.endsWith("Lab") ? folder.slice(0, -3) : folder;
    return stripped.replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();
}

// Same grade bands as AllLevelsPage's groups.
function gradeBand(levelId: string): string {
    if (/^[ME]K/.test(levelId)) return "Kindergarten";
    if (/^[ME]G/.test(levelId)) return "Elementary School";
    if (/^[ME]M/.test(levelId)) return "Middle School";
    if (/^[ME]H/.test(levelId)) return "High School";
    return "Special Topics";
}

interface LevelLab {
    componentFile: string;
    label: string;
    units: Unit[];
}

export default function LevelFilesPage() {
    const { levelId } = useParams<{ levelId: string }>();
    const isMath = levelId ? MATH_LEVELS.includes(levelId) : false;
    // Math levels with built labs show the lab map (Mr. Lee 2026-12-13). English
    // levels, and math levels with no built labs, keep the file list below.
    const hasBuiltLabs = !!levelId && LABS.some((l) => l.level === levelId && BUILT_LAB_IDS.has(l.id));
    if (levelId && isMath && hasBuiltLabs) return <LevelLabMapPage key={levelId} levelId={levelId} />;
    return <LevelFileList />;
}

/** "Viewing as": no student, or one student with their finished labs and current level. */
interface ViewingAs {
    student: Student;
    level: string | null;
    statuses: LabStatusMap;
}

function LevelLabMapPage({ levelId }: { levelId: string }) {
    const navigate = useNavigate();
    const [students, setStudents] = useState<Student[] | null>(null);
    const [pickedId, setPickedId] = useState("");
    const [viewing, setViewing] = useState<ViewingAs | null>(null);
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState("");
    const [locked, setLocked] = useState<{ lab: LabInfo; unmet: LabInfo[] } | null>(null);
    const [panelOpen, setPanelOpen] = useState(false);
    const [peek, setPeek] = useState<LabInfo | null>(null);

    useEffect(() => {
        let cancelled = false;
        loadStudentsFromDB("san-ramon")
            .then((list) => !cancelled && setStudents(list))
            .catch(() => !cancelled && setStudents([]));
        return () => {
            cancelled = true;
        };
    }, []);

    const loadFor = useCallback(async (student: Student) => {
        const progress = await loadFreshStudentProgress(student).catch(() => null);
        const level = progress?.mathProgress?.currentLevel ?? null;
        const layout = getLabMapLayout();
        const last = sectionForLevel(layout, level);
        const ids = layout.order.filter((id) => layout.secOf[id] <= last);
        const statuses = student.location && student.id ? await loadLabStatuses(student.location, student.id, ids) : {};
        return { student, level, statuses };
    }, []);

    const pick = async (id: string) => {
        setPickedId(id);
        setLoadError("");
        const student = students?.find((s) => s.id === id);
        if (!student) {
            setViewing(null);
            return;
        }
        setLoading(true);
        try {
            const v = await loadFor(student);
            setViewing((prev) => (id === v.student.id ? v : prev));
        } catch {
            setLoadError("Couldn't load this student's labs.");
            setViewing(null);
        } finally {
            setLoading(false);
        }
    };

    const refresh = async () => {
        if (viewing) setViewing(await loadFor(viewing.student));
    };

    const name = (s: Student) => `${s.firstName} ${s.lastName}`.trim();
    const viewingAs = (
        <label className="lmap-viewas">
            Viewing as
            <select value={pickedId} onChange={(e) => pick(e.target.value)} disabled={students === null}>
                <option value="">No student (all levels, all open)</option>
                {(students ?? []).map((s) => (
                    <option key={s.id} value={s.id}>
                        {name(s)}
                    </option>
                ))}
            </select>
        </label>
    );
    const status = loading ? "Loading…" : loadError || (viewing ? `Current level: ${viewing.level ?? "none yet"}` : "");

    return (
        <div className="level-files-page lab-map-page lab-base">
            <LabMap
                statuses={viewing?.statuses ?? null}
                upToLevel={viewing?.level ?? undefined}
                currentLevel={viewing?.level}
                openAt={levelId}
                showStats
                onOpen={(lab) => (viewing?.student.location && viewing.student.id ? setPeek(lab) : navigate(`/levels/${lab.level}/${lab.id}`))}
                onLocked={(lab, unmet) => setLocked({ lab, unmet })}
                barStart={
                    <Link to="/levels/LevelsPage" className="level-back-btn">
                        <span aria-hidden="true">←</span> All Levels
                    </Link>
                }
                barEnd={
                    <>
                        {status && <span className="lmap-band-s">{status}</span>}
                        {viewing && (
                            <button type="button" className="lmap-teacher-btn" onClick={() => setPanelOpen(true)}>
                                Finished &amp; opened labs
                            </button>
                        )}
                        {viewingAs}
                    </>
                }
            />
            {locked && viewing && (
                <LockedLabDialog
                    lab={locked.lab}
                    unmet={locked.unmet}
                    location={viewing.student.location}
                    studentId={viewing.student.id}
                    studentName={viewing.student.firstName}
                    startAtPin
                    onChanged={refresh}
                    onClose={() => setLocked(null)}
                />
            )}
            {peek && viewing?.student.location && viewing.student.id && (
                <Suspense fallback={null}>
                    <LabQuickLook
                        labId={peek.id}
                        location={viewing.student.location}
                        studentId={viewing.student.id}
                        studentName={name(viewing.student)}
                        onOpenLab={() => navigate(`/levels/${peek.level}/${peek.id}`)}
                        onClose={() => setPeek(null)}
                    />
                </Suspense>
            )}
            {panelOpen && viewing?.student.location && viewing.student.id && (
                <TeacherLabPanel
                    location={viewing.student.location}
                    studentId={viewing.student.id}
                    studentName={name(viewing.student)}
                    labIds={Object.keys(viewing.statuses)}
                    statuses={viewing.statuses}
                    onChanged={refresh}
                    onClose={() => setPanelOpen(false)}
                />
            )}
        </div>
    );
}

/** English levels, and math levels with no built labs: today's page, unchanged. */
function LevelFileList() {
    const { levelId } = useParams<{ levelId: string }>();
    const navigate = useNavigate();
    const [labs, setLabs] = useState<LevelLab[] | null>(null);

    const isMath = levelId ? MATH_LEVELS.includes(levelId) : false;
    const files = levelId ? filesForLevel(levelId, isMath) : [];

    // LEVEL_SKILLS already maintains a human-readable label per Lab componentFile
    // (for the practice-session skill picker) — reuse it here instead of guessing.
    const labelByComponentFile = useMemo(() => {
        const map = new Map<string, string>();
        for (const skills of Object.values(LEVEL_SKILLS)) {
            for (const skill of skills) {
                if ("componentFile" in skill && skill.label) {
                    map.set(skill.componentFile, skill.label);
                }
            }
        }
        return map;
    }, []);

    useEffect(() => {
        if (!levelId || !isMath) {
            setLabs([]);
            return;
        }

        const prefix = `./math-levels/${levelId}/`;
        const entries = Object.entries(mathUnitModules).filter(([path]) => path.startsWith(prefix));
        if (entries.length === 0) {
            setLabs([]);
            return;
        }

        let cancelled = false;
        Promise.all(
            entries.map(async ([path, loadUnits]) => {
                const labFolder = path.slice(prefix.length).split("/")[0];
                const componentFile = `${levelId}_${labFolder}`;
                const mod = await loadUnits();
                return {
                    componentFile,
                    label: labelByComponentFile.get(componentFile) ?? humanizeLabFolder(labFolder),
                    units: mod.units,
                };
            })
        ).then((loaded) => {
            if (cancelled) return;
            loaded.sort((a, b) => a.label.localeCompare(b.label));
            setLabs(loaded);
        });

        return () => {
            cancelled = true;
        };
    }, [levelId, isMath, labelByComponentFile]);

    if (!levelId) return null;

    const subject = isMath ? "Math" : "English";
    const count = labs && labs.length > 0 ? labs.length : files.length;
    const countLabel = labs && labs.length > 0 ? (count === 1 ? "1 lab" : `${count} labs`) : count === 1 ? "1 file" : `${count} files`;

    return (
        <div className="level-files-page lab-base">
            <div className="level-files-head">
                <Link to="/levels/LevelsPage" className="level-back-btn">
                    <span aria-hidden="true">←</span> All Levels
                </Link>
                <div className="level-files-hero">
                    <div>
                        <h1>{levelId}</h1>
                        <p className="level-files-band">
                            {subject} · {gradeBand(levelId)}
                        </p>
                    </div>
                    {labs !== null && count > 0 && <span className="level-files-count">{countLabel}</span>}
                </div>
            </div>

            {labs === null ? (
                <p className="level-files-empty">Loading…</p>
            ) : labs.length > 0 ? (
                <StackedFractions>
                    <h2 className="level-files-section-title">Labs</h2>
                    <div className="level-files-labs">
                        {labs.map((lab) => {
                            const open = () => navigate(`/levels/${levelId}/${lab.componentFile}`);
                            return (
                                <section key={lab.componentFile} className="level-files-lab-card">
                                    <div className="level-files-lab-top">
                                        <h2>{lab.label}</h2>
                                        <span className="level-files-units">
                                            {lab.units.length === 1 ? "1 unit" : `${lab.units.length} units`}
                                        </span>
                                    </div>
                                    <Suspense fallback={null}>
                                        <LabReviewBadge componentFile={lab.componentFile} />
                                    </Suspense>
                                    <UnitPreviewCarousel units={lab.units} onPick={open} />
                                    <button type="button" className="level-files-open" onClick={open}>
                                        Open lab
                                    </button>
                                </section>
                            );
                        })}
                    </div>
                </StackedFractions>
            ) : files.length === 0 ? (
                <p className="level-files-empty">No files found for {levelId}.</p>
            ) : (
                <ul className="level-files-list">
                    {files.map((file) => (
                        <li key={file}>
                            <Link to={`/levels/${levelId}/${file}`} className="level-back-btn">
                                {file}
                                {file === levelId && <span className="level-files-shell-tag">(shell)</span>}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
