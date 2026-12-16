import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { autoRead, ReadAloud } from "../tts/ReadAloud";
import { stopIfPlaying } from "../tts/speechEngine";
import type { Unit } from "../units/types";
import { sentenceBlanksOf, tappedList, type Step, type TestQuestion } from "./types";
import { answerText, check, fresh, StepInput, type StepState } from "./StepProblem";
import { MathText, useStackedFractions } from "../components/MathText";
import { formBoxes, formFilled, formName, isAnswerForm } from "../components/answerKinds";
import { parsePoints, pointsText, splitFactorBoxes, timesText } from "../lib/factors";
import { builtFilled, builtInputText } from "../lib/buildExpr";
import { useEarlyLearner } from "./audience";
import { drawDistinct } from "./noRepeat";
import { PictureWithScratch } from "../components/scratch/PictureWithScratch";
import { scopeAllows, scopeConfig, scratchText, useScratchScope } from "../components/scratch/scratchScope";
import { markCheckpoint } from "../components/scratch/scratchSession";

/** A number per Test sitting on screen, so a pad key is never reused by a later visit. */
let sittings = 0;

export interface UnitTestViewProps {
  /** A unit's `test` field — or any other `{questions, passScore}` config, e.g. a cross-unit module test. */
  test: NonNullable<Unit["test"]>;
  /** Called once, right after the last question is answered and graded. */
  onComplete: (score: number) => void;
}

/** Formats what the student actually typed/picked, for the results review list. */
const studentAnswerText = (step: Step, inputs: string[]): string => {
  if (step.kind === "fraction" && step.mixed && step.den === undefined && isAnswerForm(inputs[3])) {
    // Labs with <AnswerFormPick>: only the boxes the picked kind shows, then the kind.
    const show = formBoxes(inputs[3]);
    const w = show[0] ? (inputs[0] ?? "").trim() : "";
    const n = show[1] ? (inputs[1] ?? "").trim() : "";
    const d = show[2] ? (inputs[2] ?? "").trim() : "";
    const frac = n || d ? `${n || "?"}/${d || "?"}` : "";
    const text = [w, frac].filter(Boolean).join(" ");
    return `${text || "(blank)"} (${formName(inputs[3])})`;
  }
  if (step.kind === "fraction") {
    const w = step.mixed ? (inputs[0] ?? "").trim() : "";
    const n = (inputs[1] ?? "").trim();
    const d = step.den !== undefined ? String(step.den) : (inputs[2] ?? "").trim();
    const frac = n || d ? `${n || "?"}/${d || "?"}` : "";
    const text = [w, frac].filter(Boolean).join(" ");
    return text || "(blank)";
  }
  // CellsStep (MG7 Multiplying Bigger Numbers, 2026-12-11): every box, in order ("?" for a blank one).
  if (step.kind === "cells") return step.cells.every((_, k) => !(inputs[k] ?? "").trim()) ? "(blank)" : step.inputText ? step.inputText(inputs) : step.cells.map((_, k) => (inputs[k] ?? "").trim() || "?").join(", ");
  if (!inputs[0]) return "(blank)";
  // A graded custom step (MG5 Measurement tap-to-place) describes its own answer.
  if (step.kind === "custom" && step.inputText) return step.inputText(inputs);
  // BuildExprStep (MG10): the expression as built, with "?" for any blank part.
  if (step.kind === "buildExpr") return builtInputText(inputs);
  // FactorsStep / PlotStep (MG10 Expressions & Patterns).
  if (step.kind === "factors") return timesText(splitFactorBoxes(inputs[0]).map((b) => b.trim() || "?"));
  if (step.kind === "plot") return pointsText(parsePoints(inputs[0]));
  if (step.kind === "choice") return step.choices[Number(inputs[0])] ?? "(blank)";
  if (step.kind === "tapCount") {
    const n = tappedList(inputs[0]).length;
    return `${n} counter${n === 1 ? "" : "s"}`;
  }
  // NumberStep.overDen: the typed box is the top of a fraction over a printed denominator.
  if (step.kind === "number" && step.overDen !== undefined) return `${inputs[0]}/${step.overDen}`;
  if (step.kind === "number" || step.kind === "coordinate") return inputs[0];
  if (step.kind === "sentence") {
    if (!inputs[1]) return "(blank)";
    const blankText = (b: (typeof step.blanks)[number], raw: string): string => (b.kind === "select" ? (b.choices[Number(raw)] ?? "?") : raw);
    if (step.stacked) return `${step.parts[0]}${blankText(step.blanks[0], inputs[0])}/${blankText(step.blanks[1], inputs[1])}${step.parts[2]}`;
    const over = (i: 0 | 1) => (step.overDen?.[i] !== undefined ? `/${step.overDen[i]}` : "");
    // SentenceStep.more (MG10): blanks 3+ follow parts[2].
    const more = (step.more ?? []).map((m, k) => `${inputs[k + 2] ? blankText(m.blank, inputs[k + 2]) : "(blank)"}${m.after}`).join("");
    return `${step.parts[0]}${blankText(step.blanks[0], inputs[0])}${over(0)}${step.parts[1]}${blankText(step.blanks[1], inputs[1])}${over(1)}${step.parts[2]}${more}`;
  }
  // RatioStep.stacked: the two boxes are one fraction's top and bottom.
  if (step.kind === "ratio" && step.stacked) return inputs[1] ? `${step.frame?.[0] ?? ""}${inputs[0]}/${inputs[1]}${step.frame?.[2] ?? ""}` : "(blank)";
  return inputs[1] ? inputs.join(" : ") : "(blank)";
};

/**
 * Part 1 of a two-part question has an answer (MG7 Multiplication round 3, C3-03; all labs).
 * Part 1 locks once its follow-up shows, so an empty part 1 can't be sent on: Next stays grayed
 * out and Return does nothing until every box has something in it. A custom step grades itself.
 */
const partFilled = (step: Step, inputs: string[]): boolean => {
  const has = (k: number) => (inputs[k] ?? "").trim() !== "";
  if (step.kind === "custom" || step.kind === "tapCount") return true;
  if (step.kind === "sentence") return sentenceBlanksOf(step).every((_, k) => has(k));
  if (step.kind === "cells") return step.cells.every((c, k) => c.blankOk || has(k));
  if (step.kind === "buildExpr") return builtFilled(inputs);
  if (step.kind === "ratio") return has(0) && has(1);
  if (step.kind === "fraction") {
    if (isAnswerForm(inputs[3])) return formFilled(inputs[3], [inputs[0] ?? "", inputs[1] ?? "", inputs[2] ?? ""]);
    const frac = has(1) && (step.den !== undefined || has(2));
    return frac || (!!step.mixed && has(0) && !has(1) && !has(2));
  }
  return has(0);
};

// No repeated question in one sitting (Mr. Lee 2026-12-05, Q5; all labs): see noRepeat.ts.
const makeQuestions = (test: NonNullable<Unit["test"]>): TestQuestion[] => drawDistinct(test.questions);

/**
 * A fixed-length test (10 questions for a unit, or however many a module test
 * defines), one question at a time, with no hints, no reveal, and no feedback
 * until every question is answered — unlike practice mode's StepProblem, which
 * scaffolds the student toward the right answer. Reuses StepInput/check/
 * answerText from StepProblem.tsx so a test question is graded and displayed
 * exactly like the same step would be in practice.
 */
export function UnitTestView({ test, onComplete }: UnitTestViewProps) {
  const [attempt, setAttempt] = useState(0);
  const questions = useMemo(
    () => makeQuestions(test),
    // attempt forces a fresh set of questions on retake
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [test, attempt]
  );
  const [current, setCurrent] = useState(0);
  const [states, setStates] = useState<StepState[]>(() => questions.map(fresh));
  // Scratch paper (2026-12-15, pilot MG8 Factors Units 2–3): only where the lab wraps the Test in a
  // ScratchScope and the question isn't mental math. One pad per question (attempt + index), so
  // "← Previous question" brings its drawing back. No scope: exactly as before.
  const scratchScope = useScratchScope();
  const [sitting] = useState(() => ++sittings);
  const padKey = `${scratchScope?.key ?? "test"}-s${sitting}-a${attempt}-q${current}`;
  const padOn = current < questions.length && scopeAllows(scratchScope, questions[current].scratch);
  const markPad = (step: Step, inputs: string[], part2: boolean) => {
    if (padOn) markCheckpoint({ step: current + 1, right: check(step, inputs).ok, note: part2 ? "part 2" : undefined }, padKey);
  };
  // A question's follow-up part (TestQuestion.followUp; Q4 2026-12-05): its answers.
  const [fstates, setFstates] = useState<StepState[]>(() => questions.map(fresh));
  // Once a question's follow-up has been shown, part 1 is locked (MG7 Multiplication round 2, C2-01;
  // all labs): the follow-up can print part 1's answer ("7 × 4 = ☐" → "Is 28 even or odd?"), so
  // neither "← Back" nor "← Previous question" reopens part 1. Part 2 stays editable until the
  // Test is submitted. Questions without a follow-up are unchanged.
  const [seenF, setSeenF] = useState<boolean[]>(() => questions.map(() => false));
  const part: 0 | 1 = current < questions.length && questions[current].followUp && seenF[current] ? 1 : 0;
  const [results, setResults] = useState<{ ok: boolean }[] | null>(null);
  // Return pressed on an empty part 1 (C3-03): a gentle "Type an answer first."
  const [emptyAt, setEmptyAt] = useState<number | null>(null);
  const emptyTry = emptyAt === current && part === 0;
  // Read-aloud: the question's icon also reads its answer choices and buttons.
  const inputRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const readerId = useId();
  // Labs with <StackedFractions> (MG10) show a score as "8 out of 10", so the
  // only slash-numbers a student sees are fractions (and those are stacked).
  const stacked = useStackedFractions();
  const outOf = (a: number, b: number) => (stacked ? `${a} out of ${b}` : `${a}/${b}`);

  const finished = current >= questions.length;

  // K-1 labs: the question starts low on the page (title, key idea and tabs
  // above it), so its pad keys or last answer button can sit below the fold or
  // under the read-aloud bar. Show the whole question, moving the page only
  // when part of it is off screen (scroll-margin in lab-base.css keeps it clear
  // of the bar). A question taller than the screen lines up its top, so the
  // picture is never cut off. Runs again a moment later (after the floating
  // pad's own smooth scroll, or a shorter picture than the last question's)
  // and after a box is tapped and the floating pad opens.
  // MK4 round 2 (landscape only) → round 3 (C3-04 picture top kept on screen;
  // C3-05 portrait too, user decision 2026-11-25).
  const early = useEarlyLearner();
  const questionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!early || finished) return;
    const fit = () => {
      const q = questionRef.current;
      if (!q) return;
      const style = window.getComputedStyle(q);
      const top = parseFloat(style.scrollMarginTop) || 0;
      const bottom = parseFloat(style.scrollMarginBottom) || 0;
      const r = q.getBoundingClientRect();
      const room = window.innerHeight - top - bottom;
      if (r.top >= top - 1 && r.bottom <= window.innerHeight - bottom + 1) return;
      if (r.height <= room) q.scrollIntoView({ block: "nearest" });
      else q.scrollIntoView({ block: "start" });
    };
    const frame = window.requestAnimationFrame(fit);
    const settle = window.setTimeout(fit, 450);
    let afterPad = 0;
    const onFocus = () => {
      window.clearTimeout(afterPad);
      afterPad = window.setTimeout(fit, 450);
    };
    const q = questionRef.current;
    q?.addEventListener("focusin", onFocus);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.clearTimeout(afterPad);
      q?.removeEventListener("focusin", onFocus);
    };
  }, [early, current, finished]);

  // A new question replaces the text on screen: stop the old reading, and
  // read the new question (plus its choices) if the student turned sound on.
  useEffect(() => {
    stopIfPlaying();
    if (current < questions.length) {
      const now = part === 1 ? questions[current].followUp : questions[current].step;
      const choices = now?.kind === "choice" ? inputRef.current : null;
      autoRead(readerId, [promptRef.current, choices]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, questions, part]);

  const update = (i: number, patch: Partial<StepState>) => setStates((all) => all.map((s, k) => (k === i ? { ...s, ...patch } : s)));

  const updateF = (i: number, patch: Partial<StepState>) => setFstates((all) => all.map((s, k) => (k === i ? { ...s, ...patch } : s)));
  const bothOk = (q: TestQuestion, a: string[], b: string[]) => check(q.step, a).ok && (!q.followUp || check(q.followUp, b).ok);

  const next = (inputs: string[]) => {
    update(current, { inputs });
    if (!questions[current].followUp || part === 1 || partFilled(questions[current].step, inputs)) markPad(questions[current].step, inputs, false);
    if (questions[current].followUp && part === 0) {
      // C3-03: an empty part 1 is never sent on (it would lock blank).
      if (!partFilled(questions[current].step, inputs)) {
        setEmptyAt(current);
        return;
      }
      setSeenF((all) => all.map((s, k) => (k === current ? true : s)));
      return;
    }
    advance(states[current].inputs, fstates[current].inputs, inputs);
  };
  const nextF = (inputs: string[]) => {
    updateF(current, { inputs });
    if (questions[current].followUp) markPad(questions[current].followUp!, inputs, true);
    advance(states[current].inputs, inputs, null);
  };
  /** Go on to the next question (or grade). `main`/`fol`: this question's answers; `latest`: a just-picked main answer. */
  const advance = (main: string[], fol: string[], latest: string[] | null) => {
    const mainNow = latest ?? main;
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      const graded = questions.map((q, i) =>
        i === current ? { ok: bothOk(q, mainNow, fol) } : { ok: bothOk(q, states[i].inputs, fstates[i].inputs) }
      );
      setResults(graded);
      onComplete(graded.filter((r) => r.ok).length);
      setCurrent(questions.length);
    }
  };

  // Back always goes to the previous question; it opens on the follow-up if that was shown (part 1 locked).
  const back = () => {
    if (current > 0) setCurrent((c) => c - 1);
  };

  const retake = () => {
    setAttempt((a) => a + 1);
    setCurrent(0);
    setResults(null);
    setSeenF(questions.map(() => false));
    setStates(questions.map(fresh));
    setFstates(questions.map(fresh));
  };

  if (finished && results) {
    const score = results.filter((r) => r.ok).length;
    const passed = score >= test.passScore;
    return (
      <div className="unit-test results">
        <div className={`test-score ${passed ? "pass" : "fail"}`}>
          <div className="test-score-num">{outOf(score, questions.length)}</div>
          <ReadAloud className="test-score-label" autoPlay text={passed ? `${score} out of ${questions.length}. Passed, nice work!` : `${score} out of ${questions.length}. Keep practicing. Aim for ${test.passScore} out of ${questions.length}.`}>
            {passed ? "Passed — nice work!" : `Keep practicing — aim for ${outOf(test.passScore, questions.length)}.`}
          </ReadAloud>
        </div>
        <ol className="test-review">
          {questions.map((q, i) => (
            <ReadAloud as="li" key={i} className={results[i].ok ? "ok" : "bad"}>
              {q.visual && <div className="test-review-visual"><MathText>{q.visual}</MathText></div>}
              <div className="test-review-prompt">
                <MathText>{q.step.prompt}</MathText>
              </div>
              <div className="test-review-answer">
                Your answer:{" "}
                <b>
                  <MathText>{studentAnswerText(q.step, states[i].inputs)}</MathText>
                </b>
              </div>
              {!check(q.step, states[i].inputs).ok && (
                <div className="test-review-correct">
                  Correct answer:{" "}
                  <b>
                    <MathText>{answerText(q.step)}</MathText>
                  </b>
                </div>
              )}
              {q.followUp && (
                <>
                  <div className="test-review-prompt">
                    <MathText>{q.followUp.prompt}</MathText>
                  </div>
                  <div className="test-review-answer">
                    Your answer:{" "}
                    <b>
                      <MathText>{studentAnswerText(q.followUp, fstates[i].inputs)}</MathText>
                    </b>
                  </div>
                  {!check(q.followUp, fstates[i].inputs).ok && (
                    <div className="test-review-correct">
                      Correct answer:{" "}
                      <b>
                        <MathText>{answerText(q.followUp)}</MathText>
                      </b>
                    </div>
                  )}
                </>
              )}
              <div className="test-review-explain">
                <MathText>{q.step.explain}</MathText>
                {q.followUp && (
                  <>
                    {" "}
                    <MathText>{q.followUp.explain}</MathText>
                  </>
                )}
              </div>
            </ReadAloud>
          ))}
        </ol>
        <button className="btn primary" onClick={retake}>
          Retake test
        </button>
      </div>
    );
  }

  const q = questions[current];
  const st = states[current];
  // Part 2 of a question with a follow-up: part 1 stays on screen (answered), the follow-up asks.
  const onF = part === 1 && !!q.followUp;
  const shown = onF ? q.followUp! : q.step;
  const lastQ = current + 1 >= questions.length;

  return (
    <div className="unit-test">
      <div className="test-meter" aria-label={`Question ${current + 1} of ${questions.length}`}>
        {questions.map((_, i) => (
          <span key={i} className={i < current ? "on" : i === current ? "now" : ""} />
        ))}
      </div>
      <div className="test-question" ref={questionRef}>
        {padOn ? (
          (() => {
            const cfg = scopeConfig(scratchScope!, padKey, q.scratch?.kind ?? q.step.kind, scratchText(q.step.prompt, q.followUp?.prompt));
            const remember = `${scratchScope!.labId}|${scratchScope!.unit}|${scratchScope!.part}`;
            // No picture: only the Scratch tab, which opens the paper in place (or the bottom sheet on one column).
            return q.visual ? (
              <div className="problem-visual">
                <PictureWithScratch scratch={cfg} fitPicture rememberPlace={remember}>
                  <MathText>{q.visual}</MathText>
                </PictureWithScratch>
              </div>
            ) : (
              <div className="test-scratch">
                <PictureWithScratch scratch={cfg} fitPicture rememberPlace={remember} avoid=".test-question > :not(.test-scratch):not(.problem-visual)">
                  {null}
                </PictureWithScratch>
              </div>
            );
          })()
        ) : (
          q.visual && <div className="problem-visual"><MathText>{q.visual}</MathText></div>
        )}
        {onF && (
          <div className="test-part-done" style={{ marginBottom: 10 }}>
            <ReadAloud className="test-prompt">
              <MathText>{q.step.prompt}</MathText>
            </ReadAloud>
            <div className="test-review-answer">
              Your answer:{" "}
              <b>
                <MathText>{studentAnswerText(q.step, st.inputs)}</MathText>
              </b>
            </div>
          </div>
        )}
        <div ref={promptRef}>
          <ReadAloud className="test-prompt" alsoRead={[inputRef, toolsRef]}>
            <MathText>{shown.prompt}</MathText>
          </ReadAloud>
        </div>
        <div ref={inputRef} data-readaloud-part>
          {onF ? (
            <StepInput key={`f${current}`} step={shown} state={fstates[current]} onChange={(inputs) => updateF(current, { inputs })} onSubmit={nextF} />
          ) : (
            // Part 1 of a two-part question: a choice tap only selects; Next makes it final (C3-03).
            <StepInput
              key={`m${current}`}
              step={shown}
              state={st}
              pickOnly={!!q.followUp}
              onChange={(inputs) => {
                setEmptyAt(null);
                update(current, { inputs });
              }}
              onSubmit={next}
            />
          )}
        </div>
        {emptyTry && !onF && (
          <ReadAloud as="p" className="hint" role="status">
            {shown.kind === "choice" ? "Pick an answer first." : "Type an answer first."}
          </ReadAloud>
        )}
        <div className="step-tools" ref={toolsRef} data-readaloud-part>
          {current > 0 && (
            <button className="btn ghost" onClick={back}>
              ← Previous question
            </button>
          )}
          {/* Excludes "custom" the same way StepProblem.tsx's own Check button
              does — check() always grades a custom step as correct once its
              own onDone fires (see its comment above), so a generic advance
              button here would let a student skip the widget entirely
              (type nothing, click this) and still pass the question. The
              widget supplies its own way to advance once genuinely correct. */}
          {/* Part 1 of a two-part question also gets Next for a choice (a tap only selects, C3-03),
              grayed out until part 1 has an answer. */}
          {(shown.kind !== "choice" || (!onF && !!q.followUp)) && shown.kind !== "custom" && (
            <button
              className="btn primary"
              disabled={!onF && !!q.followUp && !partFilled(q.step, st.inputs)}
              onClick={() => (onF ? nextF(fstates[current].inputs) : next(st.inputs))}
            >
              {!onF && q.followUp ? "Next" : lastQ ? "Finish test" : "Next question"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
