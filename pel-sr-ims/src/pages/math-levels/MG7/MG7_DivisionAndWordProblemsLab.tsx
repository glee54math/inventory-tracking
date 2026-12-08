import { useCallback, useMemo, useRef, useState } from "react";
import "../shared/styles/lab-base.css";
import { ExploreArea } from "../shared/engine/ExploreArea";
import { TryPracticeButton } from "../shared/engine/TryPracticeButton";
import { usePracticeNudge } from "../shared/engine/practiceNudge";
import "./MG7_DivisionAndWordProblemsLab_styles.css";
import { units, type Unit } from "./DivisionAndWordProblemsLab/units";
import { Recheck } from "./DivisionAndWordProblemsLab/dwKit";
import { moduleTest, moduleTestStars, MODULE_TEST_TOTAL } from "./DivisionAndWordProblemsLab/units/ModuleTest";
import { StepProblem } from "../shared/engine/StepProblem";
import { Segmented } from "../shared/engine/controls";
import { UnitTestView } from "../shared/engine/UnitTest";
import { UnitPreviewCarousel } from "../shared/components/UnitPreviewCarousel";
import { MathText, StackedFractions } from "../shared/components/MathText";
import type { Problem } from "../shared/engine/types";
import { bagItems, debtItem, useRetryDebts, type BagItem, type RetryDebt, makeUnlike, problemKey } from "../shared/engine/retryDebt";
import { shuffle } from "../shared/lib/math";
import { MASTERY_GOAL, isMastered as sharedIsMastered, starCount as sharedStarCount, useModuleProgress, type UnitProgress, type StarOutcome } from "../../../hooks/useModuleProgress";
import { useStudentContext } from "../../../components/student_portal/StudentContext";
import { ReadAllButton, ReadAloud, SpeakButton, TtsProvider } from "../shared/tts/ReadAloud";
import { PlayShowOnRight } from "../shared/components/KCheck";
import { FactWarmup } from "../shared/components/FactWarmup";
import { factPool, type WarmupRecord } from "../shared/engine/factWarmup";
import { logModuleAttempt } from "../../../utils/moduleProgressService";

/*
 * MG7 Division & Word Problems. Shell rebuilt 2026-12-06 from the MG7
 * Multiplication Foundations shell (the same parts, Mr. Lee's Division answers):
 *   - read-aloud (TtsProvider + ReadAloud / SpeakButton / ReadAllButton), with
 *     NO EarlyLearnerProvider, so typed boxes use the iPad keyboard;
 *   - Watch first per student (ExploreArea `watchFirst`); every unit has a
 *     moving Watch and a KCheck Check for Understanding;
 *   - "Try one like it" after help, never the same problem (makeUnlike), kept
 *     per unit in sessionStorage;
 *   - a right Check answer replays its show-it a little faster (12A,
 *     PlayShowOnRight);
 *   - the ÷ Fact Warm-up (7: shared FactWarmup with op "÷", 10 timed facts,
 *     "3, 2, 1, Go!", no stars) at the top of Practice in Division Facts and
 *     the later units, once the Division Facts Check is passed: offered once
 *     per Practice visit, logged to the attempts log as mode "warmup" (never
 *     progress); the teacher report (admin Fact Warm-ups) reads it.
 * The Check stays open once passed (cfuJustPassed). The Key Idea is hidden on
 * the Test tab by lab-base.css. Unit ids are unchanged (saved progress).
 */
const MODULE_ID = "MG7_DivisionAndWordProblemsLab";
// Synthetic progress key for the cross-unit module test — not a real unit id,
// but ProgressMap/recordTest are already generic over any string key (same
// convention as every other lab's own module test).
const MODULE_PROGRESS_KEY = "module";
/** Units whose Practice offers the ÷ Fact Warm-up (Division Facts and the units after it). */
const WARMUP_UNITS = ["factFluency", "determiningUnknown", "twoStepWordProblems"];

/**
 * The ÷ facts a student has met in Division Facts (as × facts: the warm-up
 * shows each as total ÷ factor, never ÷ 0): once its Check is passed, ÷ 1, 2,
 * 5 and 10 (and 0 ÷ n); then 3s and 4s (skip count solved), 6s, 7s and 8s
 * (5 rows and more), 9s (10 rows take away 1), and the squares.
 * null before the Division Facts Check is passed (no warm-up yet).
 */
function warmupPool(p?: UnitProgress): string[] | null {
  if (!p?.introDone) return null;
  const met = new Set([...(p.coveredBuckets ?? []), ...Object.keys(p.bucketCleanCounts ?? {})]);
  const groups = [0, 1, 2, 5, 10];
  if (met.has("skip")) groups.push(3, 4);
  if (met.has("fromFive")) groups.push(6, 7, 8);
  if (met.has("fromTen")) groups.push(9);
  const extra: [number, number][] = [];
  if (met.has("squares")) for (let n = 3; n <= 9; n++) extra.push([n, n]);
  return factPool(groups, extra);
}


// isMastered/starCount math itself lives in useModuleProgress.ts, shared
// across every lab — these are just thin per-lab wrappers so every other
// call site in this file can keep passing a `Unit` instead of its raw
// `requiredBuckets` array.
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

/** A plain n-of-max star rating, independent of the mastery-tracking Stars
 *  component above — used for the module test's letter-grade-style rating. */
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

function Home({
  onPick,
  progress,
  onModuleTest,
}: {
  onPick: (i: number) => void;
  progress: Record<string, UnitProgress>;
  onModuleTest: () => void;
}) {
  const next = units.findIndex((u) => !isMastered(u, progress[u.id]));
  const moduleTestScore = progress[MODULE_PROGRESS_KEY]?.testScore;
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>12 ÷ 3 = 4</h1>
          <ReadAloud as="p">Division and Word Problems. Share equally and make equal groups. Think of a × fact to divide. Learn the division facts. Find the missing number. Then solve two-step stories.</ReadAloud>
          <button className="btn primary big" onClick={() => onPick(next === -1 ? 0 : next)}>
            {next <= 0 ? "Start with what division means" : `Continue: ${units[next].title}`}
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
        <ReadAloud as="p" className="muted small">Solve each kind of problem 2 times with no help. Only Mixed problems give stars.</ReadAloud>
      </section>
      <section>
        <button className="path-card module-test-card" onClick={onModuleTest}>
          <span className="path-body">
            <span className="path-title">📝 Module Test</span>
            <span className="path-goal">{MODULE_TEST_TOTAL} questions. 5 from each unit.</span>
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

function UnitView({
  unit,
  progress,
  onSolved,
  onTest,
  onIntroDone,
  onNextUnit,
  debt,
  onDebt,
  warmPool,
  onWarmup,
}: {
  /** The ÷ Fact Warm-up's facts (Units 3–5 once the Division Facts Check is passed), else null. */
  warmPool: string[] | null;
  onWarmup: (rec: WarmupRecord) => void;
  unit: Unit;
  progress?: UnitProgress;
  onSolved: (clean: boolean, bucket: string | undefined, counts: boolean) => StarOutcome | undefined;
  onTest: (score: number) => void;
  onIntroDone: () => void;
  onNextUnit?: () => void;
  /** "Try one like it" still owed in this unit, kept by the lab so leaving the unit doesn't clear it. */
  debt: RetryDebt | null;
  onDebt: (debt: RetryDebt | null) => void;
}) {
  const [tab, setTab] = useState<"explore" | "practice" | "test">("explore");
  // "Watch first" is remembered per student (2026-12-02, K–5 rule).
  const watchStudent = useStudentContext().currentStudent?.id ?? "guest";
  const tabsRef = useRef<HTMLDivElement>(null);
  // A retry owed from an earlier visit reopens in the mode it was owed in.
  const [typeIdx, setTypeIdx] = useState<number | "mix">(() => (debt ? (debt.mix ? "mix" : debt.type) : "mix"));
  const [seed, setSeed] = useState(0);

  // A shuffle bag, not independent random draws per problem — every item in
  // the bag gets exactly one guaranteed turn (in shuffled order) before any
  // repeats, instead of relying on chance to eventually surface everything.
  // In "mix" mode the bag holds one slot per problem type, except a type
  // that declares `buckets` (every type in this lab does) expands into one
  // slot per bucket instead of a single slot for the whole type — so a full
  // cycle guarantees every required bucket its own turn. Selecting a single
  // type (not "mix") gets its own smaller bag of just that type's own
  // buckets. Resets whenever the mode (mix vs a specific type) changes, or
  // naturally refills+reshuffles once exhausted.
  const bagRef = useRef<{ key: string; items: BagItem[] }>({ key: "", items: [] });
  // The generator behind the problem on screen, so "Try one like it" can draw the same kind again.
  const lastMakeRef = useRef<BagItem | null>(null);
  // A retry owed from an earlier visit: the first problem drawn is that same kind.
  const carriedRef = useRef<RetryDebt | null>(debt);
  // The last draw, so running this memo twice for the same draw (StrictMode) returns the same problem.
  const drawRef = useRef<{ token: string; problem: Problem } | null>(null);

  const problem = useMemo(() => {
    const key = typeIdx === "mix" ? "mix" : String(typeIdx);
    const token = `${unit.id}|${key}|${seed}`;
    if (drawRef.current?.token === token) return drawRef.current.problem;
    if (bagRef.current.key !== key || bagRef.current.items.length === 0) {
      bagRef.current = { key, items: shuffle(bagItems(unit.problems, typeIdx)) };
    }
    const carried = carriedRef.current && debtItem(unit.problems, carriedRef.current);
    // Never the problem just shown (or, after a reload, the one the help was on).
    const avoid = carriedRef.current?.avoid ?? (drawRef.current ? problemKey(drawRef.current.problem) : null);
    carriedRef.current = null;
    const item = carried || bagRef.current.items.pop()!;
    lastMakeRef.current = item;
    const made = makeUnlike(item.make, avoid);
    drawRef.current = { token, problem: made };
    return made;
    // seed forces drawing a fresh problem from the bag
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit, typeIdx, seed]);

  const retrySame = useCallback(() => {
    if (lastMakeRef.current) bagRef.current.items.push(lastMakeRef.current);
    setSeed((s) => s + 1);
  }, []);

  // After help (Show me, a wrong pick...), the student owes one problem of the
  // same type solved on their own ("Try one like it"; every lab). Until then
  // "New problem" gives the same type and the type switch is locked.
  const [owesRetry, setOwesRetry] = useState(!!debt);
  const usedTokenRef = useRef<string | null>(null);
  const handleHelped = useCallback(() => {
    setOwesRetry(true);
    usedTokenRef.current = drawRef.current?.token ?? null;
    const item = lastMakeRef.current;
    if (item) onDebt({ type: item.type, bucket: item.bucket, mix: typeIdx === "mix", avoid: drawRef.current ? problemKey(drawRef.current.problem) : undefined });
  }, [onDebt, typeIdx]);
  const newProblem = () => (owesRetry ? retrySame() : setSeed((s) => s + 1));
  // Fact Warm-up: offered once each time the student opens Practice (a prompt, not a lock).
  const [warmOffer, setWarmOffer] = useState(false);
  const [warmOpen, setWarmOpen] = useState(false);
  const openPractice = () => {
    if (tab !== "practice" && warmPool) setWarmOffer(true);
    if (tab !== "practice" && usedTokenRef.current !== null && usedTokenRef.current === drawRef.current?.token) {
      usedTokenRef.current = null;
      newProblem();
    }
    setTab("practice");
  };

  const mastered = isMastered(unit, progress);
  // The Check for Understanding gates Practice for every student, including
  // those with practice history (user requirement, 2026-11-07).
  // reintroEverySolved (optional) adds periodic re-gating on top of that: once
  // the student has solved that many NEW problems since the last time they
  // passed the intro, the gate reappears even though introDone is already true.
  const solvedSinceIntro = (progress?.solved ?? 0) - (progress?.introDoneAtSolved ?? 0);
  const introNeedsRefresh = !!unit.reintroEverySolved && !!progress?.introDone && solvedSinceIntro >= unit.reintroEverySolved;
  const introSatisfied = !unit.requiresIntro || (!!progress?.introDone && !introNeedsRefresh);
  // The Practice button glows and buzzes once the Check is passed, until Practice is opened (Mr. Lee 2026-12-07).
  const practiceNudge = usePracticeNudge(tab, introSatisfied && !!progress?.introDone);

  // Once the Check for Understanding is passed, keep it open (with its
  // feedback) until the student leaves the Explore tab, instead of letting
  // it vanish the moment the last answer is right.
  const [cfuJustPassed, setCfuJustPassed] = useState(false);
  if (tab !== "explore" && cfuJustPassed) setCfuJustPassed(false);
  const handleIntroDone = useCallback(() => {
    setCfuJustPassed(true);
    onIntroDone();
  }, [onIntroDone]);

  return (
    <div className="unit">
      <header className="unit-head">
        <div>
          <h1>{unit.title}</h1>
          <ReadAloud as="p" className="goal">
            <MathText>{unit.goal}</MathText>
          </ReadAloud>
        </div>
        <div className="unit-stars">
          <Stars unit={unit} p={progress} size="lg" />
          <span className="small muted">{progress?.solved ?? 0} solved</span>
          <span className="small muted">Standard {unit.standard}</span>
          {unit.test && <TestBadge p={progress} passScore={unit.test.passScore} />}
        </div>
      </header>

      <ReadAloud as="aside" className="key-idea">
        <MathText>{unit.keyIdea}</MathText>
      </ReadAloud>

      <div className="tts-inline-row">
        <SpeakButton targets={() => [tabsRef.current]} label="Read the tab names" />
        <div className="tabs" role="tablist" ref={tabsRef}>
          <button role="tab" aria-selected={tab === "explore"} className={tab === "explore" ? "on" : ""} onClick={() => setTab("explore")}>
            Explore
          </button>
          <button role="tab" aria-selected={tab === "practice"} className={tab === "practice" ? "on" : ""} disabled={!introSatisfied} onClick={openPractice}>
            Practice
          </button>
          {unit.test && (
            <button role="tab" aria-selected={tab === "test"} className={tab === "test" ? "on" : ""} onClick={() => setTab("test")}>
              Test
            </button>
          )}
        </div>
      </div>

      {tab === "explore" && (
        <div className="panel" role="tabpanel">
          <ReadAllButton />
          {/* A right Check answer also plays its show-it once, a little faster (12A). */}
          <PlayShowOnRight.Provider value>
            <ExploreArea resetKey={unit.id} watchFirst={`MG7DW:${watchStudent}:${unit.id}`}>
              {/* Round 1 (C1-18): a re-check after the Check is passed draws fresh numbers. */}
              <Recheck.Provider value={!!progress?.introDone}>{introSatisfied && !cfuJustPassed ? <unit.Explore /> : <unit.Explore onIntroDone={handleIntroDone} />}</Recheck.Provider>
            </ExploreArea>
          </PlayShowOnRight.Provider>
          <div className="panel-foot" data-readaloud-part>
            {introSatisfied ? (
              <TryPracticeButton onClick={openPractice} nudge={practiceNudge} />
            ) : (
              <ReadAloud as="p" className="muted small">Finish the Check above. Then you can practice.</ReadAloud>
            )}
          </div>
        </div>
      )}

      {tab === "practice" && (
        <div className="panel" role="tabpanel">
          <ReadAllButton />
          {warmPool && (
            <div className="control-row" style={{ gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <button
                type="button"
                className="btn"
                aria-expanded={warmOpen}
                onClick={() => {
                  setWarmOffer(false);
                  setWarmOpen(true);
                }}
              >
                ⚡ Division Fact Warm-up
              </button>
              {warmOffer && !warmOpen && (
                <>
                  <ReadAloud as="span" className="small">Warm up first? 10 timed division facts.</ReadAloud>
                  <button type="button" className="btn ghost" onClick={() => setWarmOffer(false)}>
                    Not now
                  </button>
                </>
              )}
            </div>
          )}
          {warmPool && warmOpen && (
            <FactWarmup moduleId={MODULE_ID} student={watchStudent} pool={warmPool} op="÷" onRecord={onWarmup} onClose={() => setWarmOpen(false)} />
          )}
          <div className="practice-bar">
            <Segmented
              label="Problem type"
              value={typeIdx === "mix" ? "mix" : String(typeIdx)}
              onChange={(id) => setTypeIdx(id === "mix" ? "mix" : Number(id))}
              disabled={owesRetry}
              options={[{ id: "mix", label: "Mixed" }, ...unit.problems.map((p, i) => ({ id: String(i), label: p.label }))]}
            />
            <button className="btn ghost" onClick={newProblem}>
              {owesRetry ? "Try one like it" : "New problem"}
            </button>
          </div>
          {typeIdx !== "mix" && (
            <ReadAloud as="p" className="muted small">
              Only <b>Mixed</b> problems give stars.
            </ReadAloud>
          )}
          <StepProblem
            key={`${unit.id}-${seed}-${String(typeIdx)}`}
            problem={problem}
            onComplete={(clean, bucket, solvedAlone) => {
              usedTokenRef.current = drawRef.current?.token ?? null;
              if (solvedAlone) {
                setOwesRetry(false);
                onDebt(null);
              }
              return onSolved(clean, bucket, typeIdx === "mix");
            }}
            onHelped={handleHelped}
            onNext={() => setSeed((s) => s + 1)}
            onRetrySame={retrySame}
          />
          {mastered && (unit.test || onNextUnit) && (
            <ReadAloud className="mastered">
              {unit.test && !testPassed(unit, progress) ? (
                <>
                  <span>You did the practice! Take the test to finish this unit.</span>
                  <button className="btn primary" onClick={() => setTab("test")}>
                    Take the test
                  </button>
                </>
              ) : (
                <>
                  <span>
                    {unit.test && "🔥 "}You finished this unit.
                    {unit.test ? " You passed the test." : ""}
                  </span>
                  {onNextUnit && (
                    <button className="btn primary" onClick={onNextUnit}>
                      Go to the next unit
                    </button>
                  )}
                </>
              )}
            </ReadAloud>
          )}
        </div>
      )}

      {tab === "test" && unit.test && (
        <div className="panel" role="tabpanel">
          <ReadAllButton />
          <UnitTestView key={unit.id} test={unit.test!} onComplete={onTest} />
        </div>
      )}
    </div>
  );
}

function DivisionAndWordProblemsLab() {
  const { currentStudent } = useStudentContext();
  const { progress, recordSolve, recordTest, recordIntroDone, reset } = useModuleProgress(
    currentStudent?.id ?? null,
    currentStudent?.location ?? null,
    MODULE_ID
  );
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
  // "Try one like it" owed per unit (kept here and in sessionStorage, not in UnitView).
  const { debts, setDebt, clearDebts } = useRetryDebts(`${MODULE_ID}:${currentStudent?.id ?? "guest"}`);
  const onDebt = useCallback((d: RetryDebt | null) => unit && setDebt(unit.id, d), [unit, setDebt]);
  const warmPool = useMemo(() => warmupPool(progress.factFluency), [progress.factFluency]);
  // A warm-up goes to the attempts log only (mode "warmup"); it never touches progress or stars.
  const onWarmup = useCallback(
    (rec: WarmupRecord) => {
      if (!unit || !currentStudent?.id || !currentStudent.location) return;
      logModuleAttempt(currentStudent.location, currentStudent.id, MODULE_ID, { unitId: unit.id, mode: "warmup", warmup: rec }).catch(() => {
        /* best-effort, like the other attempt logs */
      });
    },
    [unit, currentStudent?.id, currentStudent?.location]
  );

  return (
    <div className="dwp-lab lab-base">
      <StackedFractions>
      <TtsProvider>
        <div className="app">
          <nav className="rail" aria-label="Units">
            <button className="brand" onClick={() => go(null)}>
              <span>Division &amp; Word Problems</span>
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
                  clearDebts();
                  setConfirmReset(false);
                } else setConfirmReset(true);
              }}
              onBlur={() => setConfirmReset(false)}
            >
              {confirmReset ? "Tap again to clear all stars" : "Reset progress"}
            </button>
          </nav>
          <main className="main">
            {moduleTestOpen ? (
              <div className="unit">
                <header className="unit-head">
                  <div>
                    <h1>Module Test</h1>
                    <ReadAloud as="p" className="goal">{MODULE_TEST_TOTAL} questions. 5 from each unit.</ReadAloud>
                  </div>
                  <div className="unit-stars">
                    {progress[MODULE_PROGRESS_KEY]?.testScore !== undefined && (
                      <RatingStars n={moduleTestStars(progress[MODULE_PROGRESS_KEY].testScore)} size="lg" label="Module test rating" />
                    )}
                    <TestBadge p={progress[MODULE_PROGRESS_KEY]} passScore={moduleTest.passScore} total={MODULE_TEST_TOTAL} />
                  </div>
                </header>
                <button className="btn ghost module-test-back" onClick={() => go(null)}>
                  ← Back to Division &amp; Word Problems
                </button>
                <div className="panel">
                  <ReadAllButton />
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
                debt={debts[unit.id] ?? null}
                onDebt={onDebt}
                warmPool={WARMUP_UNITS.includes(unit.id) ? warmPool : null}
                onWarmup={onWarmup}
              />
            ) : (
              <Home onPick={go} progress={progress} onModuleTest={openModuleTest} />
            )}
          </main>
        </div>
      </TtsProvider>
      </StackedFractions>
    </div>
  );
}

// Named export (used by levelSubsections.ts's componentExport, like every
// other skill in this project) alongside the default export.
export { DivisionAndWordProblemsLab };
export default DivisionAndWordProblemsLab;
