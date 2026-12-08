import { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Lock, Timer } from "lucide-react";
import { db } from "../../utils/firebase";
import { loadWarmupAttempts } from "../../utils/moduleProgressService";
import {
  FACT_KNOWN_MS,
  WARMUP_OPS,
  clock,
  factHistory,
  factKey,
  factState,
  factsKnown,
  needsWork,
  opText,
  parseFact,
  type DatedWarmup,
  type FactSeen,
  type FactState,
  type WarmupOp,
} from "../math-levels/shared/engine/factWarmup";
import "../admin-review-status/ReviewStatus.css";
import "./FactWarmups.css";

/*
 * Fact Warm-up Report (Mr. Lee only; 2026-12-06, spec: math-levels/_planning/
 * reviews/MG7_MultiplicationFoundationsLab/fact-warmup-spec.md). Lazy-mounted
 * on the All Levels page like the review status board, so the student portal
 * never loads it. Reads each student's warm-ups (mode "warmup" in the module's
 * attempts log) for one location. Read only: it never writes.
 *
 * Fact colors (shared/engine/factWarmup.ts, FACT_KNOWN_MS is the one constant):
 *   green "Known": right on the first try in each of its last 2 showings, each under 3 s;
 *   yellow "Getting there": right on the first try, but slow or seen only once;
 *   red "Work on it": missed or 2+ tries the last time; grey "Not seen yet".
 */

/** Where each operation's warm-ups are saved (÷ arrives with Division later). */
const OP_MODULES: Record<WarmupOp, string> = { "×": "MG7_MultiplicationFoundationsLab", "÷": "MG7_DivisionAndWordProblemsLab" };
const OP_TITLE: Record<WarmupOp, string> = { "×": "× facts (Multiplication)", "÷": "÷ facts (Division)" };
const LOCATIONS = [
  { id: "san-ramon", label: "San Ramon" },
  { id: "dublin", label: "Dublin" },
];
const OPEN_KEY = "admin.factWarmups.open";

export interface WarmupStudent {
  id: string;
  name: string;
  /** Every warm-up, any operation (each record says its op). */
  warmups: DatedWarmup[];
}

/** Where the report gets its data (Firestore by default; a local sample in the screenshot harness). */
export interface WarmupSource {
  load: (location: string) => Promise<WarmupStudent[]>;
}

export const firestoreSource: WarmupSource = {
  async load(location) {
    const snap = await getDocs(collection(db, "students", location, "students"));
    const students = snap.docs.map((d) => {
      const s = d.data() as { firstName?: string; lastName?: string };
      return { id: d.id, name: `${s.firstName ?? ""} ${s.lastName ?? ""}`.trim() || d.id };
    });
    const out = await Promise.all(
      students.map(async (s) => {
        const warmups: DatedWarmup[] = [];
        for (const op of WARMUP_OPS) {
          try {
            const att = await loadWarmupAttempts(location, s.id, OP_MODULES[op]);
            for (const a of att) if (a.warmup) warmups.push({ at: a.timestamp.getTime(), rec: { ...a.warmup, op: a.warmup.op ?? op } });
          } catch {
            /* no warm-ups for this operation */
          }
        }
        return { ...s, warmups };
      })
    );
    return out.sort((a, b) => a.name.localeCompare(b.name));
  },
};

const day = (t: number) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });
const secs = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const factText = (k: string) => {
  const [a, b] = parseFact(k);
  return `${a} × ${b}`;
};
const STATE_WORDS: Record<FactState, string> = { known: "Known", getting: "Getting there", work: "Work on it", none: "Not seen yet" };

interface Row {
  s: WarmupStudent;
  count: number;
  last: number | null;
  latest: number | null;
  best: number | null;
  trend: number[];
  firstTryPct: number | null;
  known: number;
  workOn: string[];
}

function rowOf(s: WarmupStudent, op: WarmupOp): Row {
  const list = s.warmups.filter((w) => (w.rec.op ?? "×") === op).sort((a, b) => a.at - b.at);
  const done = list.filter((w) => w.rec.finished);
  const last5 = list.slice(-5);
  const items = last5.flatMap((w) => w.rec.items);
  const hist = factHistory(list);
  const work = [...hist.entries()]
    .filter(([, h]) => factState(h) === "work")
    .sort((x, y) => y[1].filter((v) => !v.right || v.tries > 1).length - x[1].filter((v) => !v.right || v.tries > 1).length)
    .map(([k]) => k);
  const slow = [...hist.entries()]
    .filter(([k, h]) => !work.includes(k) && factState(h) === "getting")
    .sort((x, y) => y[1][y[1].length - 1].ms - x[1][x[1].length - 1].ms)
    .map(([k]) => k);
  return {
    s: { ...s, warmups: list },
    count: list.length,
    last: list.length ? list[list.length - 1].at : null,
    latest: done.length ? done[done.length - 1].rec.totalMs : null,
    best: done.length ? Math.min(...done.map((w) => w.rec.totalMs)) : null,
    trend: done.slice(-5).map((w) => w.rec.totalMs),
    firstTryPct: items.length ? Math.round((100 * items.filter((it) => it.right && it.tries === 1).length) / items.length) : null,
    known: factsKnown(hist),
    workOn: [...work, ...slow].slice(0, 3),
  };
}

type SortKey = "name" | "count" | "last" | "latest" | "best" | "firstTryPct" | "known";

function Trend({ times }: { times: number[] }) {
  if (!times.length) return <span className="fw-muted">—</span>;
  const max = Math.max(...times);
  return (
    <span className="fw-trend" aria-label={`Last ${times.length} times: ${times.map(clock).join(", ")}`}>
      {times.map((t, i) => (
        <span key={i} style={{ height: `${Math.max(12, (100 * t) / max)}%` }} title={clock(t)} />
      ))}
    </span>
  );
}

function ClassTable({ rows, onPick }: { rows: Row[]; onPick: (r: Row) => void }) {
  const [sort, setSort] = useState<{ key: SortKey; up: boolean }>({ key: "name", up: true });
  const sorted = useMemo(() => {
    const v = (r: Row): string | number => (sort.key === "name" ? r.s.name.toLowerCase() : (r[sort.key] ?? -1));
    return [...rows].sort((a, b) => {
      const x = v(a);
      const y = v(b);
      const c = x < y ? -1 : x > y ? 1 : 0;
      return sort.up ? c : -c;
    });
  }, [rows, sort]);
  const head = (key: SortKey, label: string) => (
    <th>
      <button type="button" className="fw-sort" onClick={() => setSort((s) => ({ key, up: s.key === key ? !s.up : true }))}>
        {label} {sort.key === key ? (sort.up ? "▲" : "▼") : ""}
      </button>
    </th>
  );
  return (
    <div className="fw-table-wrap">
      <table className="fw-table">
        <thead>
          <tr>
            {head("name", "Student")}
            {head("count", "Warm-ups")}
            {head("last", "Last one")}
            {head("latest", "Latest time")}
            {head("best", "Best time")}
            <th>Last 5 times</th>
            {head("firstTryPct", "Right on 1st try")}
            {head("known", "Facts known")}
            <th>Work on</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.s.id}>
              <td>
                <button type="button" className="fw-link" onClick={() => onPick(r)}>
                  {r.s.name}
                </button>
              </td>
              <td>{r.count}</td>
              <td>{r.last ? day(r.last) : "—"}</td>
              <td>{r.latest !== null ? clock(r.latest) : "—"}</td>
              <td>{r.best !== null ? clock(r.best) : "—"}</td>
              <td>
                <Trend times={r.trend} />
              </td>
              <td>{r.firstTryPct !== null ? `${r.firstTryPct}%` : "—"}</td>
              <td>{r.count ? `${r.known} of 100` : "—"}</td>
              <td>{r.workOn.length ? r.workOn.map(factText).join(", ") : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FactGrid({ hist, onPick, picked }: { hist: Map<string, FactSeen[]>; onPick: (k: string) => void; picked: string | null }) {
  // ÷ facts are filed under their × fact, so one grid serves both operations.
  const n = Array.from({ length: 11 }, (_, i) => i);
  return (
    <table className="fw-grid" aria-label="Fact grid">
      <thead>
        <tr>
          <th>×</th>
          {n.map((b) => (
            <th key={b}>{b}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {n.map((a) => (
          <tr key={a}>
            <th>{a}</th>
            {n.map((b) => {
              const k = factKey(a, b);
              const st = factState(hist.get(k));
              return (
                <td key={b}>
                  <button type="button" className={`fw-cell fw-${st}${picked === k ? " fw-picked" : ""}`} onClick={() => onPick(k)} aria-label={`${a} × ${b}: ${STATE_WORDS[st]}`}>
                    {a * b}
                  </button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StudentPage({ r, op, onBack }: { r: Row; op: WarmupOp; onBack: () => void }) {
  const list = useMemo(() => [...r.s.warmups].sort((a, b) => a.at - b.at), [r]);
  const hist = useMemo(() => factHistory(list), [list]);
  const [picked, setPicked] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const all = list.flatMap((w) => w.rec.items);
  const avg = all.length ? all.reduce((s, it) => s + it.ms, 0) / all.length : 0;
  const perFact = [...hist.entries()].map(([k, h]) => ({ k, avg: h.reduce((s, v) => s + v.ms, 0) / h.length, missed: h.filter((v) => !v.right || v.tries > 1).length }));
  const slowest = [...perFact].sort((x, y) => y.avg - x.avg).slice(0, 5);
  const missed = perFact.filter((f) => f.missed > 0).sort((x, y) => y.missed - x.missed).slice(0, 5);
  const wrongs = new Map<string, number>();
  for (const it of all) for (const t of it.typed) wrongs.set(`${opText(op, it.a, it.b)} → ${t}`, (wrongs.get(`${opText(op, it.a, it.b)} → ${t}`) ?? 0) + 1);
  const common = [...wrongs.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5);
  const groups = Array.from({ length: 11 }, (_, g) => {
    const its = all.filter((it) => it.a === g || it.b === g);
    return { g, n: its.length, pct: its.length ? its.filter((it) => it.right && it.tries === 1 && it.ms < FACT_KNOWN_MS).length / its.length : 0 };
  }).filter((x) => x.n >= 3);
  const strong = [...groups].sort((x, y) => y.pct - x.pct).slice(0, 3);
  const weak = [...groups].sort((x, y) => x.pct - y.pct).slice(0, 3).filter((x) => !strong.includes(x) || x.pct < 0.6);
  const seen = picked ? hist.get(picked) ?? [] : [];
  return (
    <div className="fw-student">
      <div className="fw-row">
        <button type="button" className="btn ghost" onClick={onBack}>
          ← All students
        </button>
        <h3 style={{ margin: 0 }}>{r.s.name}</h3>
        <span className="fw-muted">
          {r.count} warm-ups · {r.known} of 100 facts known
        </span>
      </div>

      <div className="fw-cols">
        <div>
          <h4>Fact grid</h4>
          <FactGrid hist={hist} onPick={setPicked} picked={picked} />
          <p className="fw-legend">
            <span className="fw-cell fw-known" /> Known (right on the 1st try the last 2 times, each under {FACT_KNOWN_MS / 1000} s) <span className="fw-cell fw-getting" /> Getting there <span className="fw-cell fw-work" /> Work on it <span className="fw-cell fw-none" /> Not seen yet
          </p>
          {picked && (
            <div className="fw-box">
              <h4 style={{ marginTop: 0 }}>
                {factText(picked)} = {parseFact(picked)[0] * parseFact(picked)[1]}: {STATE_WORDS[factState(seen)]}
              </h4>
              {seen.length ? (
                <ul>
                  {[...seen].reverse().map((v, i) => (
                    <li key={i}>
                      {day(v.at)}: {opText(v.op, v.a, v.b)}, {v.right ? (v.tries === 1 ? "right on the 1st try" : `right on try ${v.tries}`) : "shown after 3 wrong tries"}, {secs(v.ms)}
                      {v.typed.length ? `, typed ${v.typed.join(", ")}` : ""}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="fw-muted">Not seen yet.</p>
              )}
            </div>
          )}
        </div>
        <div className="fw-facts">
          <h4>Numbers</h4>
          <p>Average time per fact: {all.length ? secs(avg) : "—"}</p>
          <p>
            <b>Slowest 5:</b> {slowest.length ? slowest.map((f) => `${factText(f.k)} (${secs(f.avg)})`).join(", ") : "—"}
          </p>
          <p>
            <b>Most missed 5:</b> {missed.length ? missed.map((f) => `${factText(f.k)} (${f.missed}×)`).join(", ") : "—"}
          </p>
          <p>
            <b>Common wrong answers:</b> {common.length ? common.map(([k, c]) => `${k}${c > 1 ? ` (${c}×)` : ""}`).join(", ") : "—"}
          </p>
          <p>
            <b>Strong groups:</b> {strong.length ? strong.map((x) => `${x.g}s`).join(", ") : "—"}
          </p>
          <p>
            <b>Weak groups:</b> {weak.length ? weak.map((x) => `${x.g}s`).join(", ") : "—"}
          </p>
        </div>
      </div>

      <h4>Warm-ups</h4>
      <table className="fw-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Total time</th>
            <th>Right on 1st try</th>
            <th>Finished?</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {[...list].reverse().map((w, i) => (
            <WarmupRow key={w.at} op={op} w={w} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function WarmupRow({ w, op, open, onToggle }: { w: DatedWarmup; op: WarmupOp; open: boolean; onToggle: () => void }) {
  const first = w.rec.items.filter((it) => it.right && it.tries === 1).length;
  return (
    <>
      <tr>
        <td>{new Date(w.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</td>
        <td>
          {clock(w.rec.totalMs)}
          {w.rec.paused ? " (paused)" : ""}
        </td>
        <td>
          {first} of {w.rec.items.length}
        </td>
        <td>{w.rec.finished ? "Finished" : "Quit early"}</td>
        <td>
          <button type="button" className="fw-link" onClick={onToggle} aria-expanded={open}>
            {open ? "Hide facts" : "Show facts"}
          </button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={5}>
            <ul className="fw-items">
              {w.rec.items.map((it, i) => (
                <li key={i} className={needsWork(it) ? "fw-item-work" : ""}>
                  {opText(op, it.a, it.b)}: {it.right ? (it.tries === 1 ? "1st try" : `${it.tries} tries`) : "shown"}, {secs(it.ms)}
                  {it.typed.length ? ` (typed ${it.typed.join(", ")})` : ""}
                </li>
              ))}
            </ul>
          </td>
        </tr>
      )}
    </>
  );
}

/** One operation's class table (and a student's page when picked). */
function OpSection({ op, students }: { op: WarmupOp; students: WarmupStudent[] }) {
  const rows = useMemo(() => students.map((s) => rowOf(s, op)).filter((r) => r.count > 0), [students, op]);
  const [picked, setPicked] = useState<Row | null>(null);
  return (
    <div className="fw-section">
      <div className="fw-row">
        <h3 style={{ margin: 0 }}>{OP_TITLE[op]}</h3>
        <span className="fw-muted">
          {rows.length} of {students.length} students did a warm-up
        </span>
      </div>
      {!rows.length && <p className="fw-muted">No {op} warm-ups yet at this location.</p>}
      {rows.length > 0 && !picked && <ClassTable rows={rows} onPick={setPicked} />}
      {picked && <StudentPage r={picked} op={op} onBack={() => setPicked(null)} />}
    </div>
  );
}

export function FactWarmupReport({ source = firestoreSource, startOpen }: { source?: WarmupSource; startOpen?: boolean }) {
  const [open, setOpen] = useState(() => startOpen ?? localStorage.getItem(OPEN_KEY) === "1");
  const [location, setLocation] = useState(LOCATIONS[0].id);
  const [students, setStudents] = useState<WarmupStudent[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    let off = false;
    setStudents(null);
    setErr(null);
    source
      .load(location)
      .then((list) => !off && setStudents(list))
      .catch(() => !off && setErr("Could not load the warm-ups. Try again later."));
    return () => {
      off = true;
    };
  }, [open, location, source]);

  const toggle = () => {
    localStorage.setItem(OPEN_KEY, open ? "0" : "1");
    setOpen(!open);
  };
  return (
    <section className="rs-board fw-board">
      <button type="button" className="rs-board-head" onClick={toggle} aria-expanded={open}>
        <span className="rs-board-icon">
          <Timer size={22} />
        </span>
        <span className="rs-board-title">
          <h2>Fact Warm-up Report</h2>
          <span className="rs-private">
            <Lock size={13} /> Only you see this
          </span>
        </span>
        <span className="rs-board-summary">Timed facts, × and ÷</span>
        <span className="rs-chevron" aria-hidden="true">
          {open ? "▾" : "▸"}
        </span>
      </button>
      {open && (
        <div className="fw-body">
          <div className="fw-row">
            <label>
              Location{" "}
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                {LOCATIONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {err && <p className="fw-muted">{err}</p>}
          {!students && !err && <p className="fw-muted">Loading…</p>}
          {students && WARMUP_OPS.map((op) => <OpSection key={`${location}-${op}`} op={op} students={students} />)}
        </div>
      )}
    </section>
  );
}
