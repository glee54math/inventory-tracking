/*
 * Scratch paper demo (2026-12-15): a fake lab screen (unit list, picture
 * column, question column, number pad) to try the shared scratch paper on an
 * iPad. Dev: /inventory-tracking/dev/scratch-paper (npm run dev -- --host for
 * the iPad on the same Wi-Fi). Nothing is saved: the "What would be saved"
 * box shows each record instead.
 */
import { useMemo, useState } from "react";
import "../math-levels/shared/styles/lab-base.css";
import "./ScratchPaperDemo.css";
import { NumberPad } from "../math-levels/shared/components/NumberPad";
import { PictureWithScratch, markCheckpoint, scratchAllowed, type ScratchKindFlag, type ScratchPart, type ScratchRecord } from "../math-levels/shared/components/scratch";

type KindId = "countPairs" | "fact" | "test";
const KINDS: { id: KindId; label: string; flag: ScratchKindFlag; part: ScratchPart }[] = [
  { id: "countPairs", label: "Count pairs", flag: {}, part: "practice" },
  { id: "fact", label: "Times fact (mental math)", flag: { mentalMath: true }, part: "practice" },
  { id: "test", label: "Test question (no picture)", flag: {}, part: "test" },
];
const NUMBERS = [84, 36, 48, 60, 72, 90, 96, 40];

const pairsOf = (n: number) => {
  const out: [number, number][] = [];
  for (let a = 1; a * a <= n; a++) if (n % a === 0) out.push([a, n / a]);
  return out;
};

interface Step {
  prompt: string;
  answer: number;
}

function makeProblem(kind: KindId, i: number): { title: string; story: string; steps: Step[]; n: number } {
  const n = NUMBERS[i % NUMBERS.length];
  if (kind === "fact") {
    const a = 6 + (i % 4);
    const b = 7 + ((i * 3) % 3);
    return { title: "Times fact", story: `What is ${a} × ${b}?`, steps: [{ prompt: `${a} × ${b} = ?`, answer: a * b }], n: a * b };
  }
  return {
    title: kind === "test" ? "Question 3" : "Count pairs",
    story: `Factor pairs of ${n}.`,
    steps: [
      { prompt: `How many factor pairs does ${n} have?`, answer: pairsOf(n).length },
      { prompt: `${n} = 2 × ?`, answer: n / 2 },
    ],
    n,
  };
}

function Picture({ n }: { n: number }) {
  const pairs = pairsOf(n);
  return (
    <div className="demo-pic">
      <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 8 }}>Try 1, 2, 3… Stop when the other number is one you already tried.</div>
      <table>
        <tbody>
          {pairs.slice(0, 3).map(([a, b]) => (
            <tr key={a}>
              <td>Try {a}.</td>
              <td>
                ✓ {a} × {b}
              </td>
            </tr>
          ))}
          <tr>
            <td>Try {pairs[2] ? pairs[2][0] + 1 : 4}.</td>
            <td style={{ color: "#aaa" }}>?</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function ScratchPaperDemo() {
  const [kind, setKind] = useState<KindId>("countPairs");
  const [count, setCount] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [misses, setMisses] = useState(0);
  const [feedback, setFeedback] = useState<{ good: boolean; text: string } | null>(null);
  const [records, setRecords] = useState<ScratchRecord[]>([]);
  const k = KINDS.find((x) => x.id === kind)!;
  const problem = useMemo(() => makeProblem(kind, count), [kind, count]);
  const problemKey = `${kind}-${count}`;
  const done = stepIdx >= problem.steps.length;

  const next = () => {
    setCount((c) => c + 1);
    setStepIdx(0);
    setTyped("");
    setMisses(0);
    setFeedback(null);
  };

  const check = () => {
    const step = problem.steps[stepIdx];
    if (!step || typed.trim() === "") return;
    const right = Number(typed) === step.answer;
    markCheckpoint({ step: stepIdx + 1, right });
    if (right) {
      setFeedback({ good: true, text: "Right!" });
      setStepIdx((s) => s + 1);
      setTyped("");
    } else {
      setMisses((m) => m + 1);
      setFeedback({ good: false, text: "Not yet. Look at the picture." });
    }
  };

  const picture = kind === "test" ? null : kind === "fact" ? <div style={{ fontSize: 40, fontWeight: 800, textAlign: "center", padding: 30 }}>{problem.story.replace("What is ", "").replace("?", "")}</div> : <Picture n={problem.n} />;

  return (
    <div className="scr-demo lab-base">
      <div className="app">
        <nav className="rail" aria-label="Units">
          <button className="brand" type="button">
            Factors, Multiples &amp; Patterns
          </button>
          <ol>
            {["Multiples", "Factor Pairs", "Prime or Composite", "Number and Shape Patterns"].map((t, i) => (
              <li key={t}>
                <button type="button" className={i === 1 ? "on" : ""}>
                  <span className="rail-num">{i + 1}</span>
                  <span className="rail-title">{t}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <main className="main">
          <div className="unit">
            <div className="demo-top">
              <h2>Scratch paper demo</h2>
              <div className="segmented" role="tablist">
                {KINDS.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    className={x.id === kind ? "on" : ""}
                    onClick={() => {
                      setKind(x.id);
                      next();
                    }}
                  >
                    {x.label}
                  </button>
                ))}
              </div>
              <button type="button" className="btn ghost" onClick={next} data-demo="new-problem">
                New problem
              </button>
            </div>
            <p className="demo-note">
              Tap ✏️ Scratch paper to draw. Hold it and drag to pull it out; drag the card to the bottom to dock it. The drawing stays across steps and clears on New problem / Next problem. Mental-math kinds have no scratch paper.
            </p>
            <div className="problem">
              <div className={`problem-visual${misses ? " look-here" : ""}`}>
                <PictureWithScratch
                  scratch={{
                    problemKey,
                    enabled: scratchAllowed(k.flag),
                    student: null,
                    onRecord: (r) => setRecords((rs) => [r, ...rs].slice(0, 12)),
                    info: { level: "MG8", labId: "DEMO_ScratchPaper", unit: "factor-pairs", kind, part: k.part, problemText: `${problem.title}. ${problem.story} ${problem.steps[0].prompt}` },
                  }}
                  lookHereKey={misses}
                >
                  {picture}
                </PictureWithScratch>
              </div>
              <div className="problem-work">
                <div className="story">
                  <h3>{problem.title}</h3>
                  <div>{problem.story}</div>
                </div>
                <ol className="steps">
                  {problem.steps.map((s, i) =>
                    i > stepIdx ? null : (
                      <li key={i} className={`step ${i < stepIdx ? "done" : "active"}`}>
                        <span className="step-num">{i + 1}</span>
                        <div>
                          <div className="step-prompt">{s.prompt}</div>
                          {i < stepIdx ? (
                            <div className="answer-chip">{s.answer}</div>
                          ) : (
                            <div className="demo-row">
                              <input
                                className="answer"
                                inputMode="none"
                                data-numpad=""
                                aria-label="Answer"
                                value={typed}
                                onChange={(e) => setTyped(e.target.value.replace(/\D/g, ""))}
                                onKeyDown={(e) => e.key === "Enter" && check()}
                              />
                              <button type="button" className="btn primary" onClick={check}>
                                Check
                              </button>
                            </div>
                          )}
                        </div>
                      </li>
                    )
                  )}
                </ol>
                {feedback && <div className={`demo-feedback ${feedback.good ? "good" : "bad"}`}>{feedback.text}</div>}
                {done && (
                  <button type="button" className="btn primary" style={{ marginTop: 12 }} onClick={next} data-demo="next-problem">
                    Next problem
                  </button>
                )}
              </div>
            </div>
            <section className="demo-saved" data-tts-skip>
              <h3>What would be saved ({records.length})</h3>
              <p style={{ color: "var(--muted)" }}>This page never saves (no student). A signed-in student's lab saves each of these to Firestore.</p>
              <ul>
                {records.map((r, i) => (
                  <li key={i}>
                    {new Date(r.savedAt).toLocaleTimeString()} · {r.reason}
                    {r.endedAt ? " (ended)" : ""} · {r.kind} · {r.strokeCount} strokes, {r.pointCount} points · undo {r.undoCount}, erase {r.eraseCount}, clear {r.clearCount} · checkpoints{" "}
                    {r.checkpoints.map((c) => `${c.step}${c.right ? "✓" : "✗"}`).join(" ") || "none"} · {(JSON.stringify(r).length / 1024).toFixed(1)} KB
                  </li>
                ))}
              </ul>
              {records[0] && <pre>{JSON.stringify({ ...records[0], strokes: records[0].strokes.slice(0, 2) }, null, 1)}</pre>}
            </section>
          </div>
        </main>
      </div>
      <NumberPad />
    </div>
  );
}
