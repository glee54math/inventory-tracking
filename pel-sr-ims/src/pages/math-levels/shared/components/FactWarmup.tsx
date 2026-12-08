import { useCallback, useEffect, useRef, useState } from "react";
import { ReadAloud, useAutoReadOn } from "../tts/ReadAloud";
import { sayText } from "../tts/speechEngine";
import {
  WARMUP_COUNT,
  WARMUP_MAX_WRONG,
  bestTime,
  clock,
  clockWords,
  drawWarmup,
  factOf,
  loadLocalWarmups,
  opAnswer,
  opText,
  saveLocalWarmup,
  warmupSummary,
  type WarmupItem,
  type WarmupOp,
  type WarmupRecord,
} from "../engine/factWarmup";

/*
 * Fact Warm-up (Mr. Lee 2026-12-06; spec: _planning/reviews/
 * MG7_MultiplicationFoundationsLab/fact-warmup-spec.md). 10 bare facts, timed:
 * a start card that says it is timed, a spoken "3… 2… 1… Go!", one fact at a
 * time with a ticking total timer (top right), typed answers (iPad keyboard,
 * Enter or Check). Wrong: "Not yet. Try again." After the 3rd wrong try the
 * answer shows for 2 s and the fact counts as missed. Right: a short ✓.
 * End card: total time, first-try count, facts to work on, best time.
 * Round 1 (2026-12-06): the start and end card lines are read aloud (E1-17)
 * and say times in words (E1-18); the start line is "A clock will time you."
 * (E1-20, lead's call); facts to work on are the misses and the slow ones
 * only, with praise when there are none (C1-26).
 * No stars; it never changes progress (the caller only logs the record).
 * The clock pauses while the tab is hidden. Closing mid-way logs finished: false.
 */

export interface FactWarmupProps {
  /** For the local cache of the last 5 warm-ups. */
  moduleId: string;
  student: string;
  /** Order-free fact keys the student has met ("6x8"), from factPool(). */
  pool: string[];
  /** × (default) or ÷ (Division, later). */
  op?: WarmupOp;
  /** Save a finished or quit warm-up (the caller writes it to the attempts log). */
  onRecord: (rec: WarmupRecord) => void;
  onClose: () => void;
}

type Phase = "start" | "count" | "ask" | "end";

const big: React.CSSProperties = { fontSize: 44, fontWeight: 900, margin: 0, lineHeight: 1.1 };

export function FactWarmup({ moduleId, student, pool, op = "×", onRecord, onClose }: FactWarmupProps) {
  const voice = useAutoReadOn();
  const [phase, setPhase] = useState<Phase>("start");
  const [count, setCount] = useState(3);
  const [facts, setFacts] = useState<{ a: number; b: number }[]>([]);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [note, setNote] = useState<{ kind: "wrong" | "right" | "show"; text: string } | null>(null);
  const [items, setItems] = useState<WarmupItem[]>([]);
  const [now, setNow] = useState(0);
  const [result, setResult] = useState<WarmupRecord | null>(null);
  const [best, setBest] = useState<number | null>(() => bestTime(loadLocalWarmups(moduleId, student, op)));
  // Clock: the current fact started at qStart (moved forward while the tab is hidden).
  const qStart = useRef(0);
  const hiddenAt = useRef<number | null>(null);
  const paused = useRef(false);
  const wrong = useRef<number[]>([]);
  const busy = useRef(false);
  // The clock stops at a right answer or the reveal until the next fact shows.
  const stopAt = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logged = useRef(false);

  const say = useCallback((t: string) => voice && sayText("fact-warmup", t), [voice]);

  const start = () => {
    setFacts(drawWarmup(pool, loadLocalWarmups(moduleId, student, op), undefined, op));
    setItems([]);
    setI(0);
    setTyped("");
    setNote(null);
    setResult(null);
    paused.current = false;
    logged.current = false;
    setCount(3);
    setPhase("count");
  };

  // Countdown: 3… 2… 1… Go! (one a second; spoken when read-aloud is on).
  useEffect(() => {
    if (phase !== "count") return;
    say(count > 0 ? String(count) : "Go!");
    const t = window.setTimeout(() => {
      if (count > 0) setCount(count - 1);
      else {
        qStart.current = performance.now();
        wrong.current = [];
        setPhase("ask");
      }
    }, 1000);
    return () => window.clearTimeout(t);
  }, [phase, count, say]);

  // The ticking timer.
  useEffect(() => {
    if (phase !== "ask") return;
    const t = window.setInterval(() => setNow(performance.now()), 200);
    return () => window.clearInterval(t);
  }, [phase]);

  // Pause the clock while the tab is hidden (iPad lock, app switch).
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) hiddenAt.current = performance.now();
      else if (hiddenAt.current !== null) {
        qStart.current += performance.now() - hiddenAt.current;
        hiddenAt.current = null;
        paused.current = true;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (phase === "ask" && !note) inputRef.current?.focus();
  }, [phase, i, note]);

  const doneMs = items.reduce((s, it) => s + it.ms, 0);
  const shownMs = phase === "ask" ? doneMs + Math.max(0, (stopAt.current ?? now) - qStart.current) : doneMs;

  const finish = useCallback(
    (list: WarmupItem[], finished: boolean) => {
      if (logged.current) return;
      logged.current = true;
      const rec: WarmupRecord = { op, totalMs: list.reduce((s, it) => s + it.ms, 0), finished, ...(paused.current ? { paused: true } : {}), items: list };
      const local = saveLocalWarmup(moduleId, student, rec);
      setBest(bestTime(local));
      onRecord(rec);
      return rec;
    },
    [moduleId, student, op, onRecord]
  );

  const next = (it: WarmupItem) => {
    const list = [...items, it];
    setItems(list);
    setTyped("");
    setNote(null);
    busy.current = false;
    stopAt.current = null;
    wrong.current = [];
    if (list.length >= facts.length) {
      setResult(finish(list, true) ?? null);
      setPhase("end");
      say("Done!");
    } else {
      setI(list.length);
      qStart.current = performance.now();
    }
  };

  const check = () => {
    if (busy.current || phase !== "ask") return;
    const v = typed.trim();
    if (!v || !/^\d+$/.test(v)) return;
    const f = facts[i];
    const ans = opAnswer(op, f.a, f.b);
    const ms = Math.round(performance.now() - qStart.current);
    const base = { a: f.a, b: f.b, fact: factOf(op, f.a, f.b) };
    if (Number(v) === ans) {
      busy.current = true;
      stopAt.current = performance.now();
      setNote({ kind: "right", text: "✓" });
      const it: WarmupItem = { ...base, tries: wrong.current.length + 1, right: true, ms, typed: [...wrong.current] };
      window.setTimeout(() => next(it), 450);
      return;
    }
    wrong.current.push(Number(v));
    setTyped("");
    if (wrong.current.length >= WARMUP_MAX_WRONG) {
      busy.current = true;
      stopAt.current = performance.now();
      setNote({ kind: "show", text: `${opText(op, f.a, f.b)} = ${ans}` });
      say(`${opText(op, f.a, f.b)} = ${ans}`);
      const it: WarmupItem = { ...base, tries: WARMUP_MAX_WRONG + 1, right: false, ms, typed: [...wrong.current] };
      window.setTimeout(() => next(it), 2000);
      return;
    }
    setNote({ kind: "wrong", text: "Not yet. Try again." });
    say("Not yet. Try again.");
  };

  const close = () => {
    // Quit mid-way: log what was done so far (the open fact is not counted).
    if (phase === "ask") finish(items, false);
    onClose();
  };

  const f = facts[i];
  const sum = result ? warmupSummary(result) : null;

  return (
    <div className="card" role="dialog" aria-label="Fact Warm-up" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 14, padding: 20, border: "2px solid var(--qa)", borderRadius: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h3 style={{ margin: 0 }}>⚡ Fact Warm-up</h3>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {(phase === "ask" || phase === "end") && (
            <span aria-label="Time" data-tts-skip="" style={{ fontVariantNumeric: "tabular-nums", fontWeight: 900, fontSize: 22, padding: "4px 12px", borderRadius: 999, background: "var(--qa-soft)", color: "var(--qa-text)" }}>
              ⏱ {clock(shownMs)}
            </span>
          )}
          <button type="button" className="btn ghost" onClick={close} aria-label="Close the warm-up">
            ✕
          </button>
        </div>
      </div>

      {phase === "start" && (
        <>
          <ReadAloud as="p" style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>
            {`${WARMUP_COUNT} facts. A clock will time you. Go fast, and get them right.`}
          </ReadAloud>
          {best !== null && (
            <ReadAloud as="p" style={{ margin: 0 }}>
              {`Your best time: ${clockWords(best)}.`}
            </ReadAloud>
          )}
          <div>
            <button type="button" className="btn primary" style={{ fontSize: 22, padding: "10px 28px" }} onClick={start}>
              Start
            </button>
          </div>
        </>
      )}

      {phase === "count" && (
        <p aria-live="assertive" style={{ ...big, fontSize: 72, textAlign: "center", color: "var(--qa)" }}>
          {count > 0 ? count : "Go!"}
        </p>
      )}

      {phase === "ask" && f && (
        <>
          <p className="small" style={{ margin: 0 }}>
            Fact {i + 1} of {facts.length}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              check();
            }}
            style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}
          >
            <span style={big}>
              {opText(op, f.a, f.b)} =
            </span>
            <input
              ref={inputRef}
              value={note?.kind === "show" ? String(opAnswer(op, f.a, f.b)) : typed}
              onChange={(e) => {
                setTyped(e.target.value.replace(/[^\d]/g, "").slice(0, 3));
                if (note?.kind === "wrong") setNote(null);
              }}
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              aria-label={`${f.a} ${op === "÷" ? "divided by" : "times"} ${f.b}`}
              disabled={busy.current}
              style={{ ...big, width: 120, textAlign: "center", border: "3px solid var(--qc)", borderRadius: 12, padding: "2px 6px", background: "var(--qc-soft)", color: "var(--ink)" }}
            />
            <button type="submit" className="btn primary" style={{ fontSize: 20 }} disabled={busy.current || !typed}>
              Check
            </button>
          </form>
          <p aria-live="polite" style={{ margin: 0, minHeight: 32, fontSize: 24, fontWeight: 800, color: note?.kind === "right" ? "var(--good)" : note?.kind === "wrong" ? "var(--bad)" : "var(--ink)" }}>
            {note?.text ?? ""}
          </p>
        </>
      )}

      {phase === "end" && result && sum && (
        <>
          <ReadAloud as="p" style={{ ...big, fontSize: 32 }}>
            {`Time: ${clockWords(result.totalMs)}.`}
          </ReadAloud>
          <ReadAloud as="p" style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
            {`${sum.firstTry} of ${result.items.length} right on the first try.`}
          </ReadAloud>
          {sum.workOn.length === 0 && (
            <ReadAloud as="p" style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "var(--good)" }}>
              Every fact was right and fast. Great work!
            </ReadAloud>
          )}
          {sum.workOn.length > 0 && (
            <ReadAloud as="div">
              <p style={{ margin: "0 0 4px", fontWeight: 700 }}>Facts to work on:</p>
              <ul style={{ margin: 0, paddingLeft: 22 }}>
                {sum.workOn.map((it) => (
                  <li key={it.fact}>
                    {opText(op, it.a, it.b)} = {opAnswer(op, it.a, it.b)}
                  </li>
                ))}
              </ul>
            </ReadAloud>
          )}
          <ReadAloud as="p" style={{ margin: 0 }}>
            {best !== null && best < result.totalMs ? `Your best time is ${clockWords(best)}. Beat your time next warm-up!` : "That is your best time! Beat it next warm-up!"}
          </ReadAloud>
          <div className="control-row" style={{ gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="btn" onClick={onClose}>
              Back to Practice
            </button>
            <button type="button" className="btn primary" onClick={start}>
              Do another warm-up
            </button>
          </div>
        </>
      )}
    </div>
  );
}
