import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { collection, getDocs } from "firebase/firestore";
import { Lock, Star } from "lucide-react";
import { db } from "../../utils/firebase";
import { loadModuleProgressIfSaved, loadRecentModules } from "../../utils/moduleProgressService";
import { BUILT_LAB_IDS, LABS, LAB_BY_ID, loadLabStatuses, loadLabUnits, type LabUnitInfo } from "../../utils/labOrder";
import { BUCKET_CLEAN_GOAL, MASTERY_GOAL, bucketClean, starCount } from "../../hooks/useModuleProgress";
import type { ProgressMap, UnitProgress } from "../../utils/moduleProgressTypes";
import { unitKinds, type UnitKind } from "../math-levels/shared/units/unitKinds";
import "../admin-review-status/ReviewStatus.css";
import "./LabProgress.css";

/*
 * Lab Progress (Mr. Lee only; tab stars, 2026-12-16; approved mockup:
 * math-levels/_planning/reviews/TabStars_2026-12-16/mockup). Lazy-mounted on the
 * All Levels page like the Fact Warm-up Report, so the student portal never loads
 * it. Read only: it never writes.
 *
 *   Whole class (opens first): students × units for one lab. Each box shows the
 *     unit's 5 stars and how many kinds still need stars. Tap a box to open that
 *     student at that unit.
 *   One student: every unit's kinds of problem, each with its two stars
 *     (2 clean Mixed solves), the tab it is on, and what is still missing.
 *
 * Also exports <LabQuickLook>, the Lab map's per-student look at one lab (only the
 * missing kinds), and the link that opens this board at a lab and student:
 *   /levels/LevelsPage?labProgress=<labId>&student=<studentId>&loc=<location>
 */

const LOCATIONS = [
  { id: "san-ramon", label: "San Ramon" },
  { id: "dublin", label: "Dublin" },
];
const OPEN_KEY = "admin.labProgress.open";
const LAB_KEY = "admin.labProgress.lab";

export interface ProgressStudent {
  id: string;
  name: string;
}

/** Where the board gets its data (Firestore by default; sample data in a screenshot harness). */
export interface LabProgressSource {
  students: (location: string) => Promise<ProgressStudent[]>;
  progress: (location: string, studentId: string, labId: string) => Promise<ProgressMap | null>;
  units: (labId: string) => Promise<LabUnitInfo[] | null>;
  /** Which built labs this student has started (any saved progress) and finished. */
  studentLabs: (location: string, studentId: string) => Promise<StudentLabs>;
}

export interface StudentLabs {
  started: string[];
  finished: string[];
}

export const firestoreProgressSource: LabProgressSource = {
  async students(location) {
    const snap = await getDocs(collection(db, "students", location, "students"));
    return snap.docs
      .map((d) => {
        const s = d.data() as { firstName?: string; lastName?: string };
        return { id: d.id, name: `${s.firstName ?? ""} ${s.lastName ?? ""}`.trim() || d.id };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  },
  progress: (location, studentId, labId) => loadModuleProgressIfSaved(location, studentId, labId),
  units: loadLabUnits,
  async studentLabs(location, studentId) {
    const ids = builtLabs.map((l) => l.id);
    const [recent, statuses] = await Promise.all([loadRecentModules(location, studentId, 500).catch(() => []), loadLabStatuses(location, studentId, ids)]);
    return {
      started: recent.map((r) => r.moduleId).filter((id) => BUILT_LAB_IDS.has(id)),
      finished: ids.filter((id) => statuses[id]?.finished),
    };
  },
};

/** The link that opens this board at one lab and student (used by the Lab map). */
export const labProgressHref = (labId: string, studentId: string, location: string) =>
  `/levels/LevelsPage?labProgress=${encodeURIComponent(labId)}&student=${encodeURIComponent(studentId)}&loc=${encodeURIComponent(location)}`;

const builtLabs = LABS.filter((l) => BUILT_LAB_IDS.has(l.id));
type LabFilter = "all" | "started" | "finished";
const LAB_FILTERS: { id: LabFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "started", label: "Started" },
  { id: "finished", label: "Finished" },
];
const kindCount = (p: UnitProgress | undefined, b: string) => Math.min(BUCKET_CLEAN_GOAL, bucketClean(p, b));
const missingKinds = (kinds: UnitKind[], p: UnitProgress | undefined) => kinds.filter((k) => kindCount(p, k.bucket) < BUCKET_CLEAN_GOAL);
const started = (p: UnitProgress | undefined) => !!p && (p.solved > 0 || !!p.introDone || p.testScore !== undefined);

function Stars({ n, of = MASTERY_GOAL }: { n: number; of?: number }) {
  return (
    <span className="lp-stars" aria-label={`${n} of ${of} stars`}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={i < n ? "on" : "off"}>
          {i < n ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}

const Pair = ({ n }: { n: number }) => <Stars n={n} of={BUCKET_CLEAN_GOAL} />;

/** "2 kinds to go" / "✓ every kind" / "Not started" / "No kinds yet" for one unit. */
function UnitChip({ kinds, p }: { kinds: UnitKind[]; p: UnitProgress | undefined }) {
  if (!started(p)) return <span className="lp-chip lp-chip--none">Not started</span>;
  if (kinds.length === 0) return <span className="lp-chip lp-chip--none">No kinds yet</span>;
  const m = missingKinds(kinds, p).length;
  return m === 0 ? (
    <span className="lp-chip lp-chip--done">✓ every kind</span>
  ) : (
    <span className="lp-chip lp-chip--todo">
      {m} {m === 1 ? "kind" : "kinds"} to go
    </span>
  );
}

interface Loaded {
  units: LabUnitInfo[];
  students: ProgressStudent[];
  progress: Record<string, ProgressMap | null>;
}

function useLabData(source: LabProgressSource, open: boolean, location: string, labId: string) {
  const [data, setData] = useState<Loaded | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    if (!open || !labId) return;
    let off = false;
    setData(null);
    setErr(null);
    (async () => {
      const [units, students] = await Promise.all([source.units(labId), source.students(location)]);
      const maps = await Promise.all(students.map((s) => source.progress(location, s.id, labId).catch(() => null)));
      if (off) return;
      setData({ units: units ?? [], students, progress: Object.fromEntries(students.map((s, i) => [s.id, maps[i]])) });
    })().catch(() => !off && setErr("Could not load this lab's progress. Try again later."));
    return () => {
      off = true;
    };
  }, [source, open, location, labId]);
  return { data, err };
}

function ClassGrid({ data, onPick, onlyStarted }: { data: Loaded; onPick: (studentId: string, unitId: string) => void; onlyStarted: boolean }) {
  const kindsOf = useMemo(() => Object.fromEntries(data.units.map((u) => [u.id, unitKinds(u)])), [data.units]);
  const rows = data.students.filter((s) => !onlyStarted || data.units.some((u) => started(data.progress[s.id]?.[u.id])));
  if (rows.length === 0) return <p className="lp-muted">No student has started this lab yet.</p>;
  return (
    <div className="lp-grid-wrap">
      <table className="lp-grid">
        <thead>
          <tr>
            <th scope="col">Student</th>
            {data.units.map((u) => (
              <th key={u.id} scope="col">
                {u.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id}>
              <th scope="row">{s.name}</th>
              {data.units.map((u) => {
                const p = data.progress[s.id]?.[u.id];
                return (
                  <td key={u.id}>
                    <button type="button" className="lp-cell" onClick={() => onPick(s.id, u.id)}>
                      <Stars n={starCount(MASTERY_GOAL, u.requiredBuckets, p)} />
                      <UnitChip kinds={kindsOf[u.id]} p={p} />
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StudentUnits({ data, studentId, onlyMissing, focusUnit }: { data: Loaded; studentId: string; onlyMissing: boolean; focusUnit: string | null }) {
  const map = data.progress[studentId] ?? {};
  const focusRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    focusRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focusUnit, studentId]);
  return (
    <div className="lp-units">
      {data.units.map((u) => {
        const p = map[u.id];
        const kinds = unitKinds(u);
        const rows = onlyMissing ? missingKinds(kinds, p) : kinds;
        return (
          <div key={u.id} ref={u.id === focusUnit ? focusRef : undefined} className={`lp-unit${u.id === focusUnit ? " lp-unit--focus" : ""}`}>
            <div className="lp-unit-head">
              <span className="lp-unit-name">{u.title}</span>
              <Stars n={starCount(MASTERY_GOAL, u.requiredBuckets, p)} />
              <UnitChip kinds={kinds} p={p} />
            </div>
            {kinds.length === 0 ? (
              <p className="lp-muted">This unit counts 5 clean solves of any kind (no kinds to track yet).</p>
            ) : rows.length === 0 ? (
              <p className="lp-muted">Nothing missing here.</p>
            ) : (
              <table className="lp-kinds">
                <thead>
                  <tr>
                    <th>Kind of problem</th>
                    <th>Tab</th>
                    <th>Stars</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((k) => {
                    const n = kindCount(p, k.bucket);
                    return (
                      <tr key={k.bucket} className={n < BUCKET_CLEAN_GOAL ? "lp-miss" : ""}>
                        <td>{k.name}</td>
                        <td className="lp-muted">{k.tabIndex < 0 ? "Mixed only" : k.tab}</td>
                        <td>
                          <Pair n={n} />
                        </td>
                        <td>
                          {n >= BUCKET_CLEAN_GOAL ? (
                            <span className="lp-chip lp-chip--done">Done</span>
                          ) : (
                            <span className="lp-chip lp-chip--todo">Needs {BUCKET_CLEAN_GOAL - n} more</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function LabProgressReport({ source = firestoreProgressSource, startOpen }: { source?: LabProgressSource; startOpen?: boolean }) {
  // A link from the Lab map opens the board at one lab and student.
  const linked = useMemo(() => {
    const q = new URLSearchParams(window.location.search);
    const lab = q.get("labProgress");
    return lab && LAB_BY_ID[lab] ? { lab, student: q.get("student"), loc: q.get("loc") } : null;
  }, []);
  const [open, setOpen] = useState(() => startOpen ?? (!!linked || localStorage.getItem(OPEN_KEY) === "1"));
  const [location, setLocation] = useState(() => (linked?.loc && LOCATIONS.some((l) => l.id === linked.loc) ? linked.loc : LOCATIONS[0].id));
  const [labId, setLabId] = useState(() => linked?.lab ?? localStorage.getItem(LAB_KEY) ?? builtLabs[0]?.id ?? "");
  const [view, setView] = useState<"class" | "one">(linked?.student ? "one" : "class");
  const [studentId, setStudentId] = useState(linked?.student ?? "");
  const [focusUnit, setFocusUnit] = useState<string | null>(null);
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [onlyStarted, setOnlyStarted] = useState(true);
  // One student: type to find a student, then list only the labs they started or finished (Mr. Lee 2026-12-16).
  const [find, setFind] = useState("");
  const [labFilter, setLabFilter] = useState<LabFilter>("all");
  const [students, setStudents] = useState<ProgressStudent[] | null>(null);
  const [theirLabs, setTheirLabs] = useState<StudentLabs | null>(null);
  const boardRef = useRef<HTMLElement>(null);
  const { data, err } = useLabData(source, open, location, labId);

  useEffect(() => {
    if (linked) boardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [linked]);
  useEffect(() => {
    if (!open) return;
    let off = false;
    setStudents(null);
    source
      .students(location)
      .then((list) => !off && setStudents(list))
      .catch(() => !off && setStudents([]));
    return () => {
      off = true;
    };
  }, [source, open, location]);
  useEffect(() => {
    if (students && view === "one" && !students.some((s) => s.id === studentId)) setStudentId(students[0]?.id ?? "");
  }, [students, view, studentId]);
  useEffect(() => {
    if (!open || view !== "one" || !studentId) return;
    let off = false;
    setTheirLabs(null);
    source
      .studentLabs(location, studentId)
      .then((l) => !off && setTheirLabs(l))
      .catch(() => !off && setTheirLabs({ started: [], finished: [] }));
    return () => {
      off = true;
    };
  }, [source, open, view, location, studentId]);

  const matches = useMemo(() => {
    const q = find.trim().toLowerCase();
    return (students ?? []).filter((s) => !q || s.name.toLowerCase().includes(q));
  }, [students, find]);
  const pickStudent = (id: string) => {
    setStudentId(id);
    setFocusUnit(null);
  };
  // Typing a name that matches one student picks them.
  useEffect(() => {
    if (find.trim() && matches.length === 1 && matches[0].id !== studentId) pickStudent(matches[0].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [find, matches]);

  const labMark = (id: string) => (!theirLabs ? "" : theirLabs.finished.includes(id) ? "✓ " : theirLabs.started.includes(id) ? "● " : "");
  const labList = useMemo(
    () =>
      view !== "one" || !theirLabs || labFilter === "all"
        ? builtLabs
        : builtLabs.filter((l) =>
            labFilter === "finished" ? theirLabs.finished.includes(l.id) : theirLabs.started.includes(l.id) && !theirLabs.finished.includes(l.id),
          ),
    [view, theirLabs, labFilter],
  );
  // Keep the picked lab inside the filtered list.
  useEffect(() => {
    if (labList.length > 0 && !labList.some((l) => l.id === labId)) pickLab(labList[0].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labList]);
  const studentName = students?.find((s) => s.id === studentId)?.name ?? "";

  const toggle = () => {
    localStorage.setItem(OPEN_KEY, open ? "0" : "1");
    setOpen(!open);
  };
  const pickLab = (id: string) => {
    localStorage.setItem(LAB_KEY, id);
    setLabId(id);
    setFocusUnit(null);
  };

  return (
    <section className="rs-board lp-board" ref={boardRef}>
      <button type="button" className="rs-board-head" onClick={toggle} aria-expanded={open}>
        <span className="rs-board-icon">
          <Star size={22} />
        </span>
        <span className="rs-board-title">
          <h2>Lab Progress</h2>
          <span className="rs-private">
            <Lock size={13} /> Only you see this
          </span>
        </span>
        <span className="rs-board-summary">Which kinds of problems each student has stars for</span>
        <span className="rs-chevron" aria-hidden="true">
          {open ? "▾" : "▸"}
        </span>
      </button>
      {open && (
        <div className="lp-body">
          <div className="lp-toolbar">
            <span className="lp-switch" role="group" aria-label="View">
              <button type="button" className={view === "class" ? "on" : ""} onClick={() => setView("class")}>
                Whole class
              </button>
              <button type="button" className={view === "one" ? "on" : ""} onClick={() => setView("one")}>
                One student
              </button>
            </span>
            <label className="lp-field">
              <span>Location</span>
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                {LOCATIONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
            {view === "one" && (
              <>
                <label className="lp-field">
                  <span>Find student</span>
                  <input type="search" value={find} placeholder="Type a name" onChange={(e) => setFind(e.target.value)} />
                </label>
                <label className="lp-field">
                  <span>Student{find.trim() && students ? ` (${matches.length} found)` : ""}</span>
                  <select value={matches.some((s) => s.id === studentId) ? studentId : ""} onChange={(e) => pickStudent(e.target.value)} disabled={!students}>
                    {!matches.some((s) => s.id === studentId) && <option value="">{students ? (matches.length ? "Pick a student" : "No match") : "Loading…"}</option>}
                    {matches.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="lp-field">
                  <span>Show labs</span>
                  <span className="lp-switch" role="group" aria-label="Show labs">
                    {LAB_FILTERS.map((f) => (
                      <button key={f.id} type="button" className={labFilter === f.id ? "on" : ""} onClick={() => setLabFilter(f.id)}>
                        {f.label}
                        {theirLabs && f.id !== "all" && <span className="lp-count">{f.id === "finished" ? theirLabs.finished.length : theirLabs.started.filter((id) => !theirLabs.finished.includes(id)).length}</span>}
                      </button>
                    ))}
                  </span>
                </div>
              </>
            )}
            <label className="lp-field lp-field--wide">
              <span>Lab</span>
              <select value={labList.some((l) => l.id === labId) ? labId : ""} onChange={(e) => pickLab(e.target.value)} disabled={labList.length === 0}>
                {labList.length === 0 && <option value="">{labFilter === "finished" ? "No finished labs" : "No started labs"}</option>}
                {labList.map((l) => (
                  <option key={l.id} value={l.id}>
                    {view === "one" ? labMark(l.id) : ""}
                    {l.level} · {l.label}
                  </option>
                ))}
              </select>
            </label>
            {view === "one" ? (
              <label className="lp-check">
                <input type="checkbox" checked={onlyMissing} onChange={(e) => setOnlyMissing(e.target.checked)} /> Only show what's missing
              </label>
            ) : (
              <label className="lp-check">
                <input type="checkbox" checked={onlyStarted} onChange={(e) => setOnlyStarted(e.target.checked)} /> Only students who started this lab
              </label>
            )}
          </div>
          {view === "one" && theirLabs && studentName && (
            <p className="lp-muted lp-help">
              {studentName} has started {theirLabs.started.length} {theirLabs.started.length === 1 ? "lab" : "labs"} and finished {theirLabs.finished.length}. In the Lab list: ✓ finished · ● started.
            </p>
          )}
          <p className="lp-muted lp-help">
            Each kind of problem needs 2 Mixed problems solved with no help (★★). Practice tabs show the same stars.
          </p>
          {err && <p className="lp-muted">{err}</p>}
          {!data && !err && <p className="lp-muted">Loading…</p>}
          {data && data.units.length === 0 && <p className="lp-muted">This lab has no units yet.</p>}
          {data &&
            data.units.length > 0 &&
            (view === "class" ? (
              <ClassGrid
                data={data}
                onlyStarted={onlyStarted}
                onPick={(s, u) => {
                  setStudentId(s);
                  setFocusUnit(u);
                  setView("one");
                }}
              />
            ) : labList.length === 0 ? (
              <p className="lp-muted">{studentName || "This student"} has no {labFilter === "finished" ? "finished" : "started"} labs.</p>
            ) : studentId ? (
              <StudentUnits data={data} studentId={studentId} onlyMissing={onlyMissing} focusUnit={focusUnit} />
            ) : (
              <p className="lp-muted">No students at this location.</p>
            ))}
        </div>
      )}
    </section>
  );
}

/**
 * The Lab map's quick look (Mr. Lee's level page, "Viewing as" a student): one lab's
 * units, each with its stars and only the kinds still missing. Tailwind, like the
 * other Lab map dialogs.
 */
export function LabQuickLook({
  labId,
  location,
  studentId,
  studentName,
  onOpenLab,
  onClose,
  source = firestoreProgressSource,
}: {
  labId: string;
  location: string;
  studentId: string;
  studentName: string;
  onOpenLab: () => void;
  onClose: () => void;
  source?: LabProgressSource;
}) {
  const [units, setUnits] = useState<LabUnitInfo[] | null>(null);
  const [map, setMap] = useState<ProgressMap>({});
  const [err, setErr] = useState(false);
  const lab = LAB_BY_ID[labId];
  useEffect(() => {
    let off = false;
    Promise.all([source.units(labId), source.progress(location, studentId, labId)])
      .then(([u, p]) => {
        if (off) return;
        setUnits(u ?? []);
        setMap(p ?? {});
      })
      .catch(() => !off && setErr(true));
    return () => {
      off = true;
    };
  }, [source, labId, location, studentId]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  // Portal to <body>: the Lab map page is .lab-base, whose button reset
  // (color: inherit) beats Tailwind's text colors and hid button text.
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label="Lab quick look" onClick={onClose}>
      <div className="lp-quick w-full max-w-lg bg-white rounded-2xl shadow-xl p-6 space-y-3 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-gray-800">
              {lab?.level} · {lab?.label}
            </h3>
            <p className="text-xs text-gray-500">{studentName} · kinds still missing</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none !bg-transparent" aria-label="Close">
            ×
          </button>
        </div>
        {err && <p className="text-sm text-gray-500">Could not load this lab's progress.</p>}
        {!units && !err && <p className="text-sm text-gray-500">Loading…</p>}
        {units && (
          <ul className="divide-y divide-gray-100">
            {units.map((u) => {
              const p = map[u.id];
              const kinds = unitKinds(u);
              const miss = missingKinds(kinds, p);
              return (
                <li key={u.id} className="py-2">
                  <div className="flex items-center gap-2 font-semibold text-gray-800 text-sm">
                    <span>{u.title}</span>
                    <span className="ml-auto">
                      <Stars n={starCount(MASTERY_GOAL, u.requiredBuckets, p)} />
                    </span>
                  </div>
                  {!started(p) ? (
                    <p className="text-xs text-gray-400">Not started</p>
                  ) : kinds.length === 0 ? (
                    <p className="text-xs text-gray-400">No kinds tracked yet (5 clean solves of any kind)</p>
                  ) : miss.length === 0 ? (
                    <p className="text-xs font-semibold text-green-700">✓ Every kind done</p>
                  ) : (
                    <p className="text-xs text-gray-700 flex flex-wrap gap-x-3 gap-y-1">
                      <span className="font-semibold text-orange-700">Missing:</span>
                      {miss.map((k) => (
                        <span key={k.bucket} className="whitespace-nowrap">
                          {k.sharedTab ? `${k.tab}: ${k.name}` : k.name} <Pair n={kindCount(p, k.bucket)} />
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        <div className="flex flex-wrap gap-3 justify-between items-center pt-1">
          <a href={labProgressHref(labId, studentId, location)} className="text-sm font-semibold text-purple-700 underline">
            Open full Lab Progress ▶
          </a>
          <button onClick={onOpenLab} className="px-5 py-2 rounded-xl font-semibold text-white !bg-gray-800 hover:!bg-gray-700 text-sm">
            Open the lab ▶
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
