import { useCallback, useMemo, useRef, useState, type ComponentType } from "react";
import "../shared/styles/lab-base.css";
import { ExploreArea } from "../shared/engine/ExploreArea";
import { TryPracticeButton } from "../shared/engine/TryPracticeButton";
import { usePracticeNudge } from "../shared/engine/practiceNudge";
import "./MG8_FactorsMultiplesAndPatternsLab_styles.css";
import { units, type Unit } from "./FactorsMultiplesAndPatternsLab/units";
import { moduleTest, moduleTestStars, MODULE_TEST_TOTAL } from "./FactorsMultiplesAndPatternsLab/units/ModuleTest";
import { StepProblem } from "../shared/engine/StepProblem";
import { Segmented } from "../shared/engine/controls";
import { UnitTestView } from "../shared/engine/UnitTest";
import { UnitPreviewCarousel } from "../shared/components/UnitPreviewCarousel";
import { MathText, StackedFractions } from "../shared/components/MathText";
import { PrimesRecallCheck } from "./FactorsMultiplesAndPatternsLab/units/cfu";
import type { Problem } from "../shared/engine/types";
import { shuffle } from "../shared/lib/math";
import { MASTERY_GOAL, isMastered as sharedIsMastered, starCount as sharedStarCount, useModuleProgress, type UnitProgress, type StarOutcome } from "../../../hooks/useModuleProgress";
import { useStudentContext } from "../../../components/student_portal/StudentContext";

const MODULE_ID = "MG8_FactorsMultiplesAndPatternsLab";
// Synthetic progress key for the cross-unit module test (same convention as MM1_RatioLab).
const MODULE_PROGRESS_KEY = "module";

// Units whose periodic re-check (reintroEverySolved) should NOT replay the
// whole first-time CFU. Prime or Composite re-checks only the memorized
// primes-to-20 list; its prime/composite reasoning questions are proven once.
const REFRESH_CHECKS: Partial<Record<string, ComponentType<{ onComplete?: () => void }>>> = {
  primeComposite: PrimesRecallCheck,
};

// Thin per-lab wrappers over useModuleProgress.ts's shared mastery math, so
// call sites can pass a `Unit` instead of its raw requiredBuckets array.
function isMastered(unit: Unit, p?: UnitProgress): boolean {
  return sharedIsMastered(MASTERY_GOAL, unit.requiredBuckets, p);
}

/** Whether the unit's end-of-unit test has been passed (at least once). */
function testPassed(unit: Unit, p?: UnitProgress): boolean {
  return !!unit.test && p?.testScore !== undefined && p.testScore >= unit.test.passScore;
}

function starCount(unit: Unit, p?: UnitProgress): number {
  return sharedStarCount(MASTERY_GOAL, unit.requiredBuckets, p);
}

function Stars({ unit, p, size = "sm", fire = false }: { unit: Unit; p?: UnitProgress; size?: "sm" | "lg"; fire?: boolean }) {
  const n = starCount(unit, p);
  return (
    <span className={`stars ${size}`} aria-label={`${n} of ${MASTERY_GOAL} mastery stars`}>
      {Array.from({ length: MASTERY_GOAL }, (_, i) => (
        <span key={i} className={i < n ? "on" : ""} aria-hidden>
          ★
        </span>
      ))}
      {/* 🔥 = 5 stars AND the unit test passed (sidebar only; user 2026-11-30). */}
      {fire && n >= MASTERY_GOAL && <span className="stars-fire" aria-label="Test passed">🔥</span>}
    </span>
  );
}

/** A plain n-of-max rating, independent of mastery Stars — for the module test. */
function RatingStars({ n, max = 5, size = "sm", label }: { n: number; max?: number; size?: "sm" | "lg"; label: string }) {
  return (
    <span className={`stars ${size}`} aria-label={label}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < n ? "on" : ""} aria-hidden>
          ★
        </span>
      ))}
    </span>
  );
}

function TestBadge({ p, passScore, total = 10 }: { p?: UnitProgress; passScore: number; total?: number }) {
  if (p?.testScore === undefined) return null;
  const passed = p.testScore >= passScore;
  return (
    <span className={`test-badge ${passed ? "pass" : "fail"}`} title="Your best score across all attempts">
      Best test score: {p.testScore} out of {total}
      {passed ? " ✓" : ""}
    </span>
  );
}

function Home({ onPick, progress, onModuleTest }: { onPick: (i: number) => void; progress: Record<string, UnitProgress>; onModuleTest: () => void }) {
  const next = units.findIndex((u) => !isMastered(u, progress[u.id]));
  const moduleTestScore = progress[MODULE_PROGRESS_KEY]?.testScore;
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>4 × 6 = 24: factors, multiples & patterns</h1>
          <p>
            Factors, Multiples & Patterns — find <b>every</b> factor pair of a number, tell a factor from a multiple, decide whether a number is <b>prime</b> or <b>composite</b>, and follow pattern rules to spot what the rule never says.
          </p>
          <button className="btn primary big" onClick={() => onPick(next === -1 ? 0 : next)}>
            {next <= 0 ? "Start with factor pairs" : `Continue: ${units[next].title}`}
          </button>
        </div>
        <div className="hero-art">
          <UnitPreviewCarousel units={units} onPick={onPick} />
        </div>
      </section>
      <section>
        <h2 className="section-title">Your path</h2>
        <ol className="path">
          {units.map((u, i) => (
            <li key={u.id}>
              <button className="path-card" onClick={() => onPick(i)}>
                <span className="path-num">{i + 1}</span>
                <span className="path-body">
                  <span className="path-title">{u.title}</span>
                  <span className="path-goal">
                    <MathText>{u.goal}</MathText>
                  </span>
                </span>
                <Stars unit={u} p={progress[u.id]} />
              </button>
            </li>
          ))}
        </ol>
        <p className="muted small">Stars fill in as you solve every different kind of problem in Mixed mode with no hints or wrong tries — the last star needs all of them.</p>
      </section>
      <section>
        <button className="path-card module-test-card" onClick={onModuleTest}>
          <span className="path-body">
            <span className="path-title">📝 Module Test</span>
            <span className="path-goal">{MODULE_TEST_TOTAL} cumulative questions, 5 from every unit.</span>
          </span>
          <span className="unit-stars">
            {moduleTestScore !== undefined && <RatingStars n={moduleTestStars(moduleTestScore)} label="Module test rating" />}
            <TestBadge p={progress[MODULE_PROGRESS_KEY]} passScore={moduleTest.passScore} total={MODULE_TEST_TOTAL} />
          </span>
        </button>
      </section>
    </div>
  );
}

function UnitView({
  unit,
  progress,
  onSolved,
  onTest,
  onIntroDone,
  onNextUnit,
}: {
  unit: Unit;
  progress?: UnitProgress;
  onSolved: (clean: boolean, bucket: string | undefined, counts: boolean) => StarOutcome | undefined;
  onTest: (score: number) => void;
  onIntroDone: () => void;
  onNextUnit?: () => void;
}) {
  const [tab, setTab] = useState<"explore" | "practice" | "test">("explore");
  const [typeIdx, setTypeIdx] = useState<number | "mix">("mix");
  const [seed, setSeed] = useState(0);

  // Shuffle bag (same as MG9_IntroToFractionsLab): every bucket gets one
  // guaranteed turn per cycle before any repeats, so every required bucket
  // comes up in Mixed mode instead of being left to chance.
  const bagRef = useRef<{ key: string; items: Array<() => Problem> }>({ key: "", items: [] });

  const problem = useMemo(() => {
    const key = typeIdx === "mix" ? "mix" : String(typeIdx);
    if (bagRef.current.key !== key || bagRef.current.items.length === 0) {
      const types = typeIdx === "mix" ? unit.problems : [unit.problems[typeIdx]];
      const items = types.flatMap((pt) => (pt.buckets && pt.buckets.length > 0 ? pt.buckets.map((b) => () => pt.make(b)) : [() => pt.make()]));
      bagRef.current = { key, items: shuffle(items) };
    }
    const make = bagRef.current.items.pop()!;
    return make();
    // seed forces drawing a fresh problem from the bag
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit, typeIdx, seed]);

  const mastered = isMastered(unit, progress);
  // The CFU gates Practice for every student, including those with practice
  // history (user requirement). reintroEverySolved (Prime or
  // Composite) re-gates once that many new problems are solved since the last pass.
  const solvedSinceIntro = (progress?.solved ?? 0) - (progress?.introDoneAtSolved ?? 0);
  const introNeedsRefresh = !!unit.reintroEverySolved && !!progress?.introDone && solvedSinceIntro >= unit.reintroEverySolved;
  const introSatisfied = !unit.requiresIntro || (!!progress?.introDone && !introNeedsRefresh);
  // The Practice button glows and buzzes once the Check is passed, until Practice is opened (Mr. Lee 2026-12-07).
  const practiceNudge = usePracticeNudge(tab, introSatisfied && !!progress?.introDone);
  // Once a check (the main CFU or the refresh check) is passed, keep THAT
  // check open (with its feedback) until the student leaves the Explore tab,
  // instead of letting it vanish the moment the last answer is right.
  const [cfuJustPassed, setCfuJustPassed] = useState<null | "intro" | "refresh">(null);
  if (tab !== "explore" && cfuJustPassed) setCfuJustPassed(null);
  const handleIntroDone = useCallback(() => {
    setCfuJustPassed("intro");
    onIntroDone();
  }, [onIntroDone]);
  const handleRefreshDone = useCallback(() => {
    setCfuJustPassed("refresh");
    onIntroDone();
  }, [onIntroDone]);
  const RefreshCheck = introNeedsRefresh || cfuJustPassed === "refresh" ? REFRESH_CHECKS[unit.id] : undefined;

  return (
    <div className="unit">
      <header className="unit-head">
        <div>
          <h1>{unit.title}</h1>
          <p className="goal">
            <MathText>{unit.goal}</MathText>
          </p>
        </div>
        <div className="unit-stars">
          <Stars unit={unit} p={progress} size="lg" />
          <span className="small muted">{progress?.solved ?? 0} solved</span>
          <span className="small muted">Standard {unit.standard}</span>
          {unit.test && <TestBadge p={progress} passScore={unit.test.passScore} />}
        </div>
      </header>

      <aside className="key-idea">
        <MathText>{unit.keyIdea}</MathText>
      </aside>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "explore"} className={tab === "explore" ? "on" : ""} onClick={() => setTab("explore")}>
          Explore
        </button>
        <button role="tab" aria-selected={tab === "practice"} className={tab === "practice" ? "on" : ""} disabled={!introSatisfied} onClick={() => setTab("practice")}>
          Practice
        </button>
        {unit.test && (
          <button role="tab" aria-selected={tab === "test"} className={tab === "test" ? "on" : ""} onClick={() => setTab("test")}>
            Test
          </button>
        )}
      </div>

      {tab === "explore" && (
        <div className="panel" role="tabpanel">
          <ExploreArea resetKey={unit.id}>
            {introSatisfied && !cfuJustPassed ? (
              <unit.Explore />
            ) : RefreshCheck ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div data-no-tryme>
                  <RefreshCheck onComplete={handleRefreshDone} />
                </div>
                <unit.Explore />
              </div>
            ) : (
              <unit.Explore onIntroDone={handleIntroDone} />
            )}
          </ExploreArea>
          <div className="panel-foot">
            {introSatisfied ? (
              <TryPracticeButton onClick={() => setTab("practice")} nudge={practiceNudge} />
            ) : (
              <p className="muted small">Complete the Check for Understanding above to unlock practice problems.</p>
            )}
          </div>
        </div>
      )}

      {tab === "practice" && (
        <div className="panel" role="tabpanel">
          <div className="practice-bar">
            <Segmented
              label="Problem type"
              value={typeIdx === "mix" ? "mix" : String(typeIdx)}
              onChange={(id) => setTypeIdx(id === "mix" ? "mix" : Number(id))}
              options={[{ id: "mix", label: "Mixed" }, ...unit.problems.map((p, i) => ({ id: String(i), label: p.label }))]}
            />
            <button className="btn ghost" onClick={() => setSeed((s) => s + 1)}>
              New problem
            </button>
          </div>
          {typeIdx !== "mix" && (
            <p className="muted small">
              Practicing one type is great for extra reps, but only <b>Mixed</b> problems count toward your mastery stars.
            </p>
          )}
          <StepProblem
            key={`${unit.id}-${seed}-${String(typeIdx)}`}
            problem={problem}
            onComplete={(clean, bucket) => onSolved(clean, bucket, typeIdx === "mix")}
            onNext={() => setSeed((s) => s + 1)}
          />
          {mastered && (unit.test || onNextUnit) && (
            <div className="mastered">
              {unit.test && !testPassed(unit, progress) ? (
                <>
                  <span>You've mastered {unit.title.toLowerCase()}. Take the test to finish this unit.</span>
                  <button className="btn primary" onClick={() => setTab("test")}>
                    Take the test
                  </button>
                </>
              ) : (
                <>
                  <span>
                    {unit.test && "🔥 "}You've mastered {unit.title.toLowerCase()}
                    {unit.test ? " and passed the test." : "."}
                  </span>
                  {onNextUnit && (
                    <button className="btn primary" onClick={onNextUnit}>
                      Go to the next unit
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "test" && unit.test && (
        <div className="panel" role="tabpanel">
          <UnitTestView key={unit.id} test={unit.test} onComplete={onTest} />
        </div>
      )}
    </div>
  );
}

function FactorsMultiplesAndPatternsLab() {
  const { currentStudent } = useStudentContext();
  const { progress, recordSolve, recordTest, recordIntroDone, reset } = useModuleProgress(currentStudent?.id ?? null, currentStudent?.location ?? null, MODULE_ID);
  const [current, setCurrent] = useState<number | null>(null);
  const [moduleTestOpen, setModuleTestOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const go = useCallback((i: number | null) => {
    setModuleTestOpen(false);
    setCurrent(i);
    window.scrollTo({ top: 0 });
  }, []);
  const openModuleTest = useCallback(() => {
    setCurrent(null);
    setModuleTestOpen(true);
    window.scrollTo({ top: 0 });
  }, []);
  const unit = current === null ? null : units[current];
  const moduleTestScore = progress[MODULE_PROGRESS_KEY]?.testScore;
  const onSolved = useCallback(
    (clean: boolean, bucket: string | undefined, counts: boolean) =>
      unit ? recordSolve(unit.id, clean, bucket, { goal: MASTERY_GOAL, requiredBuckets: unit.requiredBuckets, counts }) : undefined,
    [unit, recordSolve]
  );
  const onTest = useCallback((score: number) => unit && recordTest(unit.id, score), [unit, recordTest]);
  const onModuleTestComplete = useCallback((score: number) => recordTest(MODULE_PROGRESS_KEY, score), [recordTest]);
  const onIntroDone = useCallback(() => unit && recordIntroDone(unit.id), [unit, recordIntroDone]);

  return (
    <div className="fmp-lab lab-base">
      <StackedFractions>
      <div className="app">
        <nav className="rail" aria-label="Units">
          <button className="brand" onClick={() => go(null)}>
            <span>Factors, Multiples & Patterns</span>
          </button>
          <ol>
            {units.map((u, i) => (
              <li key={u.id}>
                <button className={current === i ? "on" : ""} aria-current={current === i ? "page" : undefined} onClick={() => go(i)}>
                  <span className="rail-num">{i + 1}</span>
                  <span className="rail-title">{u.title}</span>
                  <Stars unit={u} p={progress[u.id]} fire={testPassed(u, progress[u.id])} />
                </button>
              </li>
            ))}
          </ol>
          <button className={`module-test-nav ${moduleTestOpen ? "on" : ""}`} aria-current={moduleTestOpen ? "page" : undefined} onClick={openModuleTest}>
            <span className="module-test-row">
              <span>📝 Module Test</span>
              {moduleTestScore !== undefined && moduleTestScore >= moduleTest.passScore && (
                <span className="module-test-check" aria-label="Completed">
                  ✓
                </span>
              )}
            </span>
            {moduleTestScore !== undefined && <RatingStars n={moduleTestStars(moduleTestScore)} label="Module test rating" />}
          </button>
          <button
            className="reset"
            onClick={() => {
              if (confirmReset) {
                reset();
                setConfirmReset(false);
              } else setConfirmReset(true);
            }}
            onBlur={() => setConfirmReset(false)}
          >
            {confirmReset ? "Click again to clear all stars" : "Reset progress"}
          </button>
        </nav>
        <main className="main">
          {moduleTestOpen ? (
            <div className="unit">
              <header className="unit-head">
                <div>
                  <h1>Module Test</h1>
                  <p className="goal">{MODULE_TEST_TOTAL} cumulative questions covering every unit in Factors, Multiples & Patterns.</p>
                </div>
                <div className="unit-stars">
                  {moduleTestScore !== undefined && <RatingStars n={moduleTestStars(moduleTestScore)} size="lg" label="Module test rating" />}
                  <TestBadge p={progress[MODULE_PROGRESS_KEY]} passScore={moduleTest.passScore} total={MODULE_TEST_TOTAL} />
                </div>
              </header>
              <button className="btn ghost module-test-back" onClick={() => go(null)}>
                ← Back to Factors, Multiples & Patterns
              </button>
              <div className="panel">
                <UnitTestView test={moduleTest} onComplete={onModuleTestComplete} />
              </div>
            </div>
          ) : unit ? (
            <UnitView
              key={unit.id}
              unit={unit}
              progress={progress[unit.id]}
              onSolved={onSolved}
              onTest={onTest}
              onIntroDone={onIntroDone}
              onNextUnit={current !== null && current < units.length - 1 ? () => go(current + 1) : undefined}
            />
          ) : (
            <Home onPick={go} progress={progress} onModuleTest={openModuleTest} />
          )}
        </main>
      </div>
      </StackedFractions>
    </div>
  );
}

// Named export (levelSubsections.ts's componentExport) alongside the default export.
export { FactorsMultiplesAndPatternsLab };
export default FactorsMultiplesAndPatternsLab;
