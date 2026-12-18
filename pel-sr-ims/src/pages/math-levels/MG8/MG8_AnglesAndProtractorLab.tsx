import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import "../shared/styles/lab-base.css";
import { ExploreArea } from "../shared/engine/ExploreArea";
import { TryPracticeButton } from "../shared/engine/TryPracticeButton";
import { usePracticeNudge } from "../shared/engine/practiceNudge";
import "./MG8_AnglesAndProtractorLab_styles.css";
import { units, type Unit } from "./AnglesAndProtractorLab/units";
import { moduleTest, moduleTestStars, MODULE_TEST_TOTAL } from "./AnglesAndProtractorLab/units/ModuleTest";
import { StepProblem } from "../shared/engine/StepProblem";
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
import { PracticeTypePicker } from "../shared/units/tabStars";

/*
 * MG8 Angles & Protractor (4.MD.5a, 4.MD.5b, 4.MD.6, 4.MD.7). Rebuilt 2026-12-17
 * to the current rules (_planning/Grade-4/AnglesAndProtractorLab/plan.md; the look
 * and its mockup are in _planning/reviews/MG8_AnglesAndProtractorLab/). Mr. Lee did
 * not answer the mockup; every decision is its Recommended option (lead call).
 * Shell copied from MG8 Factors, Multiples & Patterns:
 *   - read-aloud (TtsProvider + ReadAloud / SpeakButton / ReadAllButton), no
 *     EarlyLearnerProvider, so typed boxes use the iPad keyboard;
 *   - Watch first per student (ExploreArea `watchFirst`; skip-then-miss);
 *   - "Try one like it" after help, never the same problem (makeUnlike), kept per
 *     unit in sessionStorage (useRetryDebts);
 *   - a right KCheck tap replays its show-it a little faster (PlayShowOnRight);
 *   - the Check stays open once passed (cfuJustPassed); Practice glows after it;
 *   - tab stars (PracticeTypePicker); honest stars (recordSolve's StarOutcome).
 * The first build's units stay on disk, unlisted (units/*Old.tsx).
 */
const MODULE_ID = "MG8_AnglesAndProtractorLab";
// Synthetic progress key for the cross-unit module test (same convention as every lab).
const MODULE_PROGRESS_KEY = "module";
/** Round 3, C3-07: short unit names for the wrapped unit list on a narrow screen. */
const RAIL_SHORT: Record<string, string> = { whatIsAnAngle: "Turns", measuringWithAProtractor: "Measure", sketchingAngles: "Draw", angleAddition: "Add" };

/**
 * Round 3, C3-01: keep the work on screen in Practice (replaces round 2's pinned landscape picture,
 * which covered Show me, Got it and the answer box). When a step starts, a miss shows its reason, the
 * hint or Show me opens, or the problem is finished, scroll so the picture's top and the active step
 * are both in view when they fit together; if they don't, bring the active step (from its reason or
 * Show me down to its buttons) into view. Uses the visible part of the page (visualViewport, so the
 * iPad keyboard counts) under the unit list when that list is pinned at the top (narrow screens).
 */
function useKeepWorkInView(ref: RefObject<HTMLDivElement | null>, on: boolean) {
  useEffect(() => {
    const root = ref.current;
    if (!on || !root) return;
    const sig = () => {
      const active = root.querySelector(".problem .step.active");
      return [
        root.querySelector(".problem .story")?.textContent ?? "",
        root.querySelectorAll(".problem .steps > .step").length,
        active?.querySelector(".feedback")?.textContent ?? "",
        active?.querySelector(".hint") ? "hint" : "",
        active?.querySelector(".show-me-btn") ? "btn" : "",
        active?.querySelector(".show-me") ? "showMe" : "",
        root.querySelector(".wrapup") ? "done" : "",
      ].join("|");
    };
    const scroller = (el: Element) => {
      for (let n = el.parentElement; n; n = n.parentElement) {
        const o = getComputedStyle(n).overflowY;
        if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight) return n;
      }
      return null;
    };
    const fit = () => {
      const active = root.querySelector<HTMLElement>(".problem .step.active") ?? root.querySelector<HTMLElement>(".problem .wrapup");
      if (!active) return;
      const vv = window.visualViewport;
      let top = vv ? vv.offsetTop : 0;
      const bot = (vv ? vv.offsetTop + vv.height : window.innerHeight) - 8;
      const rail = root.closest(".ap-lab")?.querySelector<HTMLElement>(".rail");
      if (rail && getComputedStyle(rail).position === "sticky") {
        const r = rail.getBoundingClientRect();
        if (r.top <= top + 1 && r.width > window.innerWidth / 2) top = Math.max(top, r.bottom);
      }
      top += 8;
      const room = bot - top;
      const a = active.getBoundingClientRect();
      const pic = root.querySelector<HTMLElement>(".problem > .problem-visual");
      const p = pic?.getBoundingClientRect();
      // Closest scroll (0 when already in view) that puts [lo, hi] between top and bot.
      const need = (lo: number, hi: number) => (hi - lo > room ? lo - top : lo < top ? lo - top : hi > bot ? hi - bot : 0);
      let d: number;
      // The picture is above the step (one column): show as much of it as fits with the whole step.
      if (p && p.height > 0 && p.bottom <= a.top + 1 && a.height <= room) d = Math.min(Math.max(Math.min(p.top - top, 0), a.bottom - bot), a.top - top);
      else if (a.height <= room) d = need(a.top, a.bottom);
      else {
        // A tall step: from its reason (or Show me) down to its buttons.
        const from = active.querySelector(".show-me") ?? active.querySelector(".feedback") ?? active.querySelector(".step-prompt") ?? active;
        const tools = active.querySelectorAll(".step-tools");
        const lo = from.getBoundingClientRect().top;
        const hi = tools.length ? tools[tools.length - 1].getBoundingClientRect().bottom : a.bottom;
        d = need(lo, hi);
      }
      if (Math.abs(d) < 4) return;
      const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      const sc = scroller(root);
      if (sc) sc.scrollBy({ top: d, behavior });
      else window.scrollBy({ top: d, behavior });
    };
    let last = sig();
    let raf = 0;
    const timers: number[] = [];
    const later = () => {
      timers.splice(0).forEach((t) => window.clearTimeout(t));
      // Again once the picture has changed size (a Show me player, a hint picture).
      [80, 500, 1200].forEach((ms) => timers.push(window.setTimeout(fit, ms)));
    };
    const mo = new MutationObserver(() => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const now = sig();
        if (now !== last) {
          last = now;
          later();
        }
      });
    });
    mo.observe(root, { childList: true, subtree: true, characterData: true });
    // A Show me player grows step by step (its step list): keep Got it on screen as it grows.
    let rsRaf = 0;
    const ro = new ResizeObserver(() => {
      if (rsRaf) return;
      rsRaf = requestAnimationFrame(() => {
        rsRaf = 0;
        fit();
      });
    });
    const watchSizes = () => {
      ro.disconnect();
      const pic = root.querySelector(".problem > .problem-visual");
      if (pic) ro.observe(pic);
    };
    watchSizes();
    const mo2 = new MutationObserver(watchSizes);
    mo2.observe(root, { childList: true });
    const vv = window.visualViewport;
    // The iPad keyboard opening or closing changes the visible part of the page.
    const onVv = () => later();
    vv?.addEventListener("resize", onVv);
    later();
    return () => {
      mo.disconnect();
      mo2.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(rsRaf);
      timers.forEach((t) => window.clearTimeout(t));
      vv?.removeEventListener("resize", onVv);
    };
  }, [ref, on]);
}


// isMastered/starCount math itself lives in useModuleProgress.ts, shared
// across every lab; these are thin per-lab wrappers.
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
          <h1>Angles are turns</h1>
          <ReadAloud as="p">Angles and Protractor. An angle is a turn. Measure angles in degrees with a protractor. Draw an angle of any size. Add angles and find a missing angle.</ReadAloud>
          <button className="btn primary big" onClick={() => onPick(next === -1 ? 0 : next)}>
            {next <= 0 ? "Start with Angles Are Turns" : `Continue: ${units[next].title}`}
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
        <ReadAloud as="p" className="muted small">Solve each kind of problem 2 times with no hints or wrong tries. Only Mixed problems give stars.</ReadAloud>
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

  const mode: number | "mix" = typeIdx;

  const problem = useMemo(() => {
    const key = mode === "mix" ? "mix" : String(mode);
    const token = `${unit.id}|${key}|${seed}`;
    if (drawRef.current?.token === token) return drawRef.current.problem;
    if (bagRef.current.key !== key || bagRef.current.items.length === 0) {
      bagRef.current = { key, items: shuffle(bagItems(unit.problems, mode)) };
    }
    const carriedItem = carriedRef.current && debtItem(unit.problems, carriedRef.current);
    const carried = carriedItem || null;
    // Never the problem just shown (or, after a reload, the one the help was on).
    const avoid = carriedRef.current?.avoid ?? (drawRef.current ? problemKey(drawRef.current.problem) : null);
    carriedRef.current = null;
    const item = carried || bagRef.current.items.pop()!;
    lastMakeRef.current = item;
    const made = makeUnlike(item.make, avoid);
    drawRef.current = { token, problem: made };
    return made;
    // seed forces drawing a fresh problem from the bag
  }, [unit, mode, seed]);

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
  const practiceRef = useRef<HTMLDivElement>(null);
  useKeepWorkInView(practiceRef, tab === "practice");
  if (tab !== "explore" && cfuJustPassed) setCfuJustPassed(false);
  const handleIntroDone = useCallback(() => {
    setCfuJustPassed(true);
    onIntroDone();
  }, [onIntroDone]);


  return (
    <div className="unit" data-unit={unit.id}>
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
            <ExploreArea resetKey={unit.id} watchFirst={`MG8AP:${watchStudent}:${unit.id}`}>
              {introSatisfied && !cfuJustPassed ? <unit.Explore /> : <unit.Explore onIntroDone={handleIntroDone} />}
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
        <div className="panel" role="tabpanel" ref={practiceRef}>
          <ReadAllButton />
          <div className="practice-bar">
            <PracticeTypePicker unit={unit} progress={progress} value={mode} onChange={setTypeIdx} disabled={owesRetry} />
            <button className="btn ghost" onClick={newProblem}>
              {owesRetry ? "Try one like it" : "New problem"}
            </button>
          </div>
          {mode !== "mix" && (
            <ReadAloud as="p" className="muted small">
              Only <b>Mixed</b> problems give stars.
            </ReadAloud>
          )}
          <StepProblem
            key={`${unit.id}-${seed}-${String(mode)}`}
            problem={problem}
            onGoToMixed={() => setTypeIdx("mix")}
            onComplete={(clean, bucket, solvedAlone) => {
              usedTokenRef.current = drawRef.current?.token ?? null;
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

function AnglesAndProtractorLab() {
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
      return recordSolve(unit.id, clean, bucket, { goal: MASTERY_GOAL, requiredBuckets: unit.requiredBuckets, counts });
    },
    [unit, recordSolve]
  );
  const onTest = useCallback((score: number) => unit && recordTest(unit.id, score), [unit, recordTest]);
  const onModuleTestComplete = useCallback((score: number) => recordTest(MODULE_PROGRESS_KEY, score), [recordTest]);
  const onIntroDone = useCallback(() => unit && recordIntroDone(unit.id), [unit, recordIntroDone]);
  // "Try one like it" owed per unit (kept here and in sessionStorage, not in UnitView).
  const { debts, setDebt, clearDebts } = useRetryDebts(`${MODULE_ID}:${currentStudent?.id ?? "guest"}`);
  const onDebt = useCallback((d: RetryDebt | null) => unit && setDebt(unit.id, d), [unit, setDebt]);
  return (
    <div className="ap-lab lab-base">
      <StackedFractions>
      <TtsProvider>
        <div className="app">
          <nav className="rail" aria-label="Units">
            <button className="brand" onClick={() => go(null)}>
              <span>Angles &amp; Protractor</span>
            </button>
            <ol>
              {units.map((u, i) => (
                <li key={u.id}>
                  <button className={current === i ? "on" : ""} aria-current={current === i ? "page" : undefined} onClick={() => go(i)}>
                    <span className="rail-num">{i + 1}</span>
                    {/* Round 3, C3-07: a short name when the unit list wraps (≤ 860 px wide), so it fits in 2 rows. */}
                    <span className="rail-title">
                      <span className="rail-long">{u.title}</span>
                      <span className="rail-short">{RAIL_SHORT[u.id] ?? u.title}</span>
                    </span>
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
                  ← Back to Angles &amp; Protractor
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
export { AnglesAndProtractorLab };
export default AnglesAndProtractorLab;
