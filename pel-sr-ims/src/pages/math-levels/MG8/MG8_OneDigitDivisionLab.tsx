import { useCallback, useMemo, useRef, useState } from "react";
import "../shared/styles/lab-base.css";
import { ExploreArea } from "../shared/engine/ExploreArea";
import { TryPracticeButton } from "../shared/engine/TryPracticeButton";
import { usePracticeNudge } from "../shared/engine/practiceNudge";
import "./MG8_OneDigitDivisionLab_styles.css";
import { units, type Unit } from "./OneDigitDivisionLab/units";
import { moduleTest, moduleTestStars, MODULE_TEST_TOTAL } from "./OneDigitDivisionLab/units/ModuleTest";
import { STAGE_B_TYPES, UNIT_ID as SHORT_ID } from "./OneDigitDivisionLab/units/ShortWay";
import { STAGE_A, STAGE_B, recordStreak, setStreakOwner } from "./OneDigitDivisionLab/ddLogic";
import { StepProblem } from "../shared/engine/StepProblem";
import { Segmented } from "../shared/engine/controls";
import { UnitTestView } from "../shared/engine/UnitTest";
import { UnitPreviewCarousel } from "../shared/components/UnitPreviewCarousel";
import { MathText, StackedFractions } from "../shared/components/MathText";
import type { Problem } from "../shared/engine/types";
import { bagItems, debtItem, useRetryDebts, type BagItem, type RetryDebt, makeUnlike, problemKey } from "../shared/engine/retryDebt";
import { shuffle } from "../shared/lib/math";
import { BUCKET_CLEAN_GOAL, MASTERY_GOAL, applySolve, isMastered as sharedIsMastered, starCount as sharedStarCount, useModuleProgress, type UnitProgress, type StarOutcome } from "../../../hooks/useModuleProgress";
import { useStudentContext } from "../../../components/student_portal/StudentContext";
import { ReadAllButton, ReadAloud, SpeakButton, TtsProvider } from "../shared/tts/ReadAloud";
import { PlayShowOnRight } from "../shared/components/KCheck";

/*
 * MG8 Dividing Bigger Numbers (4.NBT.6; was "One-Digit Division"). Rebuilt
 * 2026-12-11 from the approved plan _planning/Grade-4/OneDigitDivisionLab/plan.md
 * (mockup v2). Shell copied from MG7 Multiplying Bigger Numbers:
 *   - read-aloud (TtsProvider + ReadAloud / SpeakButton / ReadAllButton), no
 *     EarlyLearnerProvider, so typed boxes use the iPad keyboard;
 *   - Watch first per student (ExploreArea `watchFirst`; skip-then-miss);
 *   - "Try one like it" after help, never the same problem (makeUnlike);
 *   - a right KCheck tap replays its show-it a little faster (PlayShowOnRight);
 *   - the Check stays open once passed (cfuJustPassed); Practice glows after it.
 * This lab adds:
 *   - fading (10A): after 3 clean problems in a row of a lines kind, Practice
 *     gives less help (ddLogic.ts recordStreak / faded);
 *   - The Short Way's Stage B ("Bracket only") opens only when every Stage A
 *     kind ("Steps named") has its 2 clean solves (STAGE_B_TYPES; 11A: "Steps
 *     named" alone tops out at 3 stars). Zoe's "Is it right?" is open from the
 *     start (round 2, L8), and The Short Way stays at 3 stars or fewer until
 *     every "Bracket only" kind has its 2 clean solves (round 2, L12; 11A:
 *     stars 4 and 5 need Stage B), whatever other kinds are starred.
 * The old one-unit bracket tool (OneDigitDivisionLab/units/Divide.tsx) stays on
 * disk, unlisted (Mr. Lee: never delete an older practice tool).
 */
const MODULE_ID = "MG8_OneDigitDivisionLab";
// Synthetic progress key for the cross-unit module test (same convention as every lab).
const MODULE_PROGRESS_KEY = "module";

/** The Short Way's Stage A is done: every "Steps named" kind has its 2 clean solves. */
function stageADone(p?: UnitProgress): boolean {
  return STAGE_A.every((b) => (p?.bucketCleanCounts?.[b] ?? (p?.coveredBuckets?.includes(b) ? 1 : 0)) >= BUCKET_CLEAN_GOAL);
}

// isMastered/starCount math itself lives in useModuleProgress.ts, shared
// across every lab — these are just thin per-lab wrappers so every other
// call site in this file can keep passing a `Unit` instead of its raw
// `requiredBuckets` array.
/** The Short Way's Stage B is done: every "Bracket only" kind has its 2 clean solves. */
function stageBDone(p?: UnitProgress): boolean {
  return STAGE_B.every((b) => (p?.bucketCleanCounts?.[b] ?? (p?.coveredBuckets?.includes(b) ? 1 : 0)) >= BUCKET_CLEAN_GOAL);
}

/** Round 2, L12 (11A): The Short Way caps at 3 stars until "Bracket only" is done. */
const SHORT_CAP = 3;

function isMastered(unit: Unit, p?: UnitProgress): boolean {
  return sharedIsMastered(MASTERY_GOAL, unit.requiredBuckets, p);
}

/** Whether the unit's end-of-unit test has been passed (at least once). */
function testPassed(unit: Unit, p?: UnitProgress): boolean {
  return !!unit.test && p?.testScore !== undefined && p.testScore >= unit.test.passScore;
}

function starCount(unit: Unit, p?: UnitProgress): number {
  const n = sharedStarCount(MASTERY_GOAL, unit.requiredBuckets, p);
  return unit.id === SHORT_ID && !stageBDone(p) ? Math.min(SHORT_CAP, n) : n;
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
          <h1>156 ÷ 4</h1>
          <ReadAloud as="p">Dividing Bigger Numbers. Share equally and find what is left over. Share one place at a time, biggest place first. Use groups you know. Then write it on the bracket.</ReadAloud>
          <button className="btn primary big" onClick={() => onPick(next === -1 ? 0 : next)}>
            {next <= 0 ? "Start with Left Over" : `Continue: ${units[next].title}`}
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
            <span className="path-goal">{MODULE_TEST_TOTAL} questions from every unit.</span>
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
}: {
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

  // The Short Way: "Bracket only" (Stage B) opens when every "Steps named" kind is done.
  const lockedTypes = useMemo(() => (unit.id === SHORT_ID && !stageADone(progress) ? STAGE_B_TYPES : []), [unit.id, progress]);
  const lockKey = lockedTypes.join(",");
  const isLocked = (t: number) => lockedTypes.includes(t);
  const mode: number | "mix" = typeIdx !== "mix" && isLocked(typeIdx) ? "mix" : typeIdx;

  const problem = useMemo(() => {
    const key = `${mode === "mix" ? "mix" : String(mode)}|${lockKey}`;
    const token = `${unit.id}|${key}|${seed}`;
    if (drawRef.current?.token === token) return drawRef.current.problem;
    if (bagRef.current.key !== key || bagRef.current.items.length === 0) {
      bagRef.current = { key, items: shuffle(bagItems(unit.problems, mode).filter((it) => !lockedTypes.includes(it.type))) };
    }
    const carriedItem = carriedRef.current && debtItem(unit.problems, carriedRef.current);
    const carried = carriedItem && !lockedTypes.includes(carriedItem.type) ? carriedItem : null;
    // Never the problem just shown (or, after a reload, the one the help was on).
    const avoid = carriedRef.current?.avoid ?? (drawRef.current ? problemKey(drawRef.current.problem) : null);
    carriedRef.current = null;
    const item = carried || bagRef.current.items.pop()!;
    lastMakeRef.current = item;
    const made = makeUnlike(item.make, avoid);
    drawRef.current = { token, problem: made };
    return made;
    // seed forces drawing a fresh problem from the bag
    // eslint-disable-next-line react-hooks/exhaustive-deps -- lockKey stands for lockedTypes
  }, [unit, mode, lockKey, seed]);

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
  const openPractice = () => {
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
          {/* A right KCheck tap also plays its show-it once, a little faster. */}
          <PlayShowOnRight.Provider value>
            <ExploreArea resetKey={unit.id} watchFirst={`MG8DD:${watchStudent}:${unit.id}`}>{introSatisfied && !cfuJustPassed ? <unit.Explore /> : <unit.Explore onIntroDone={handleIntroDone} />}</ExploreArea>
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
          <div className="practice-bar">
            <Segmented
              label="Problem type"
              value={mode === "mix" ? "mix" : String(mode)}
              onChange={(id) => setTypeIdx(id === "mix" ? "mix" : Number(id))}
              disabled={owesRetry}
              options={[{ id: "mix", label: "Mixed" }, ...unit.problems.flatMap((p, i) => (isLocked(i) ? [] : [{ id: String(i), label: p.label }]))]}
            />
            <button className="btn ghost" onClick={newProblem}>
              {owesRetry ? "Try one like it" : "New problem"}
            </button>
          </div>
          {mode !== "mix" && (
            <ReadAloud as="p" className="muted small">
              Only <b>Mixed</b> problems give stars.
            </ReadAloud>
          )}
          {lockedTypes.length > 0 && (
            // Name the kinds the student has to solve; only Mixed solves count. MG8 round 1, E1-02: a full sentence.
            <ReadAloud as="p" className="muted small stage-note">
              <b>{lockedTypes.map((t) => unit.problems[t].label).join(" and ")}</b> problems open later. First, solve <b>{unit.problems[0].label}</b> problems in <b>Mixed</b> with no help. Solve 2 of each kind: 3 digits, not enough hundreds, a 0 on top, and a remainder.
            </ReadAloud>
          )}
          {unit.id === SHORT_ID && !stageBDone(progress) && (
            // Round 3, E3-06: say why the stars stop at 3 (round 2, L12 cap).
            <ReadAloud as="p" className="muted small stage-note">
              Stars 4 and 5 come from <b>Bracket only</b> problems.
            </ReadAloud>
          )}
          <StepProblem
            key={`${unit.id}-${seed}-${String(mode)}-${lockKey}`}
            problem={problem}
            onComplete={(clean, bucket, solvedAlone) => {
              usedTokenRef.current = drawRef.current?.token ?? null;
              // Fading: 3 clean in a row gives less help; a miss brings it all back.
              recordStreak(unit.id, bucket, clean);
              if (solvedAlone) {
                setOwesRetry(false);
                onDebt(null);
              }
              return onSolved(clean, bucket, mode === "mix");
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

function OneDigitDivisionLab() {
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
    (clean: boolean, bucket: string | undefined, counts: boolean) => {
      if (!unit) return undefined;
      const before = progress[unit.id];
      const out = recordSolve(unit.id, clean, bucket, { goal: MASTERY_GOAL, requiredBuckets: unit.requiredBuckets, counts });
      // Round 2, L12 (honest stars): under The Short Way's 3-star cap a solve can raise the shared
      // count without lighting a shown star. Then say "progress", never "star".
      // Round 3, C3-02: and the other way: the solve that lifts the cap can light a shown star while the
      // shared count stays the same. Then say "star". Compare the shown counts both ways.
      if (!clean || !counts) return out;
      const b = starCount(unit, before);
      const a = starCount(unit, applySolve(before, true, bucket));
      if (out === "star" && a <= b) return "progress";
      if (a > b) return "star";
      return out;
    },
    [unit, recordSolve, progress]
  );
  const onTest = useCallback((score: number) => unit && recordTest(unit.id, score), [unit, recordTest]);
  const onModuleTestComplete = useCallback((score: number) => recordTest(MODULE_PROGRESS_KEY, score), [recordTest]);
  const onIntroDone = useCallback(() => unit && recordIntroDone(unit.id), [unit, recordIntroDone]);
  // "Try one like it" owed per unit (kept here and in sessionStorage, not in UnitView).
  const { debts, setDebt, clearDebts } = useRetryDebts(`${MODULE_ID}:${currentStudent?.id ?? "guest"}`);
  const onDebt = useCallback((d: RetryDebt | null) => unit && setDebt(unit.id, d), [unit, setDebt]);
  // The fading streaks are kept per student.
  setStreakOwner(currentStudent?.id ?? "guest");

  return (
    <div className="div1-lab lab-base">
      <StackedFractions>
      <TtsProvider>
        <div className="app">
          <nav className="rail" aria-label="Units">
            <button className="brand" onClick={() => go(null)}>
              <span>Dividing Bigger Numbers</span>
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
                    <ReadAloud as="p" className="goal">{MODULE_TEST_TOTAL} questions from every unit.</ReadAloud>
                  </div>
                  <div className="unit-stars">
                    {progress[MODULE_PROGRESS_KEY]?.testScore !== undefined && (
                      <RatingStars n={moduleTestStars(progress[MODULE_PROGRESS_KEY].testScore)} size="lg" label="Module test rating" />
                    )}
                    <TestBadge p={progress[MODULE_PROGRESS_KEY]} passScore={moduleTest.passScore} total={MODULE_TEST_TOTAL} />
                  </div>
                </header>
                <button className="btn ghost module-test-back" onClick={() => go(null)}>
                  ← Back to Dividing Bigger Numbers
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
export { OneDigitDivisionLab };
export default OneDigitDivisionLab;
