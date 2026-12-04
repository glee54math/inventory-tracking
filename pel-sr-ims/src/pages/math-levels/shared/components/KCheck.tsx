import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { numberPadProps, useEarlyLearner } from "../engine/audience";
import { InlineNumberPad } from "./NumberPad";
import { ReadAloud } from "../tts/ReadAloud";
import { WatchFirstGate } from "../anim/watchFirst";
import { SpeakSteps } from "../anim/voice";
import { StuckBox, useCfuPointers, type ExploreTarget } from "./CfuPointers";

// Check-for-understanding questions built for Kindergarten (the K-1 labs): one short
// question, a picture of what's asked, a typed answer on the number pad (or
// big picture buttons), and short feedback. A wrong try points at the
// picture; a second wrong try shows it happening, then the student answers.
//
// Optional `look` (MG2 and other labs with CFU "Look here" pointers): the
// question also gets the early "Look here!" button after its 2nd wrong try
// (shared useCfuPointers + StuckBox; the Explore spot stays lit until the
// answer is right), and "show it" moves to the 3rd wrong try. Without `look`
// a question behaves exactly as before (MK1-MK4).

/**
 * Opt-in: a RIGHT answer also plays the question's "show it" picture once
 * (PickCheck: `showPicture`; TypeCheck: `picture("show")`), and the next
 * question waits until that picture has stopped changing, so it isn't
 * scrolled away mid-play. A lucky guess still sees the idea happen. Skipped
 * when the student already watched "show it" on this question. Off by
 * default, so other labs are unchanged.
 * Source: user request 2026-11-28 (MG2 Unit 1 CFU). Scope: MG2 for now.
 */
export const PlayShowOnRight = createContext(false);

/** The picture counts as finished once it hasn't changed for this long (longer than any 0.6× step). */
const SETTLE_QUIET_MS = 2200;
const SETTLE_MAX_MS = 15000;

/** Call `onComplete` once `done` — right away, or (when `wait`) once the picture in `boxRef` stops changing. */
function useCompleteWhenSettled(done: boolean, wait: boolean, boxRef: RefObject<HTMLElement | null>, onComplete?: () => void) {
  const cb = useRef(onComplete);
  cb.current = onComplete;
  const waitRef = useRef(wait);
  waitRef.current = wait;
  useEffect(() => {
    if (!done) return;
    const el = boxRef.current;
    if (!waitRef.current || !el || typeof MutationObserver === "undefined") {
      cb.current?.();
      return;
    }
    let fired = false;
    let quiet = 0;
    const fire = () => {
      if (fired) return;
      fired = true;
      mo.disconnect();
      window.clearTimeout(quiet);
      window.clearTimeout(max);
      cb.current?.();
    };
    const mo = new MutationObserver(() => {
      window.clearTimeout(quiet);
      quiet = window.setTimeout(fire, SETTLE_QUIET_MS);
    });
    mo.observe(el, { subtree: true, childList: true, attributes: true, characterData: true });
    quiet = window.setTimeout(fire, SETTLE_QUIET_MS);
    const max = window.setTimeout(fire, SETTLE_MAX_MS);
    return () => {
      mo.disconnect();
      window.clearTimeout(quiet);
      window.clearTimeout(max);
    };
  }, [done, boxRef]);
}

/** Wrong tries before "show it" (the worked picture): 2, or 3 when the question has a "Look here" pointer. */
const showAfter = (look?: ExploreTarget) => (look ? 3 : 2);

export type Tone = "a" | "b" | "c";

export const card: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
  alignItems: "flex-start",
};
export const chip = (on: boolean, tone?: Tone): React.CSSProperties => ({
  fontWeight: 800,
  fontSize: 24,
  padding: "4px 14px",
  borderRadius: 999,
  background: on ? `var(--q${tone}-soft)` : "var(--grid)",
  color: on ? `var(--q${tone})` : "var(--ink)",
});

/**
 * `alsoRead` (MG5 round 1 E1-03, shared 2026-12-03; all labs): the answer
 * buttons, read right after the question by its speaker button. The buttons'
 * row is also marked `data-readaloud-part` so "Read all" reads them too.
 * Picture-only buttons (SVG) stay silent unless they carry `data-tts-say`.
 */
export function QuestionHead({ n, children, alsoRead }: { n: number; children: ReactNode; alsoRead?: RefObject<Element | null>[] }) {
  return (
    <ReadAloud as="p" style={{ fontSize: 22, fontWeight: 700, margin: 0 }} alsoRead={alsoRead}>
      <b>{n}.</b> {children}
    </ReadAloud>
  );
}

/** A question that appears after the one before it is answered, scrolled into view. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, []);
  return (
    <div ref={ref} className="diagram-reveal" style={{ scrollMarginTop: 120 }}>
      {children}
    </div>
  );
}

/** The picture, with practice's "look here" ring after a wrong try. */
export function PictureBox({ ring, ringKey, children, boxRef }: { ring: boolean; ringKey: number; children: ReactNode; boxRef?: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={boxRef}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 520,
        padding: 10,
        borderRadius: "var(--radius-lg)",
      }}
    >
      {ring && <span key={ringKey} className="look-here-ring" aria-hidden />}
      {children}
    </div>
  );
}

/**
 * A same-idea question with new numbers that replaces a two-button pick
 * after its first wrong tap (PickCheck `twin`). Same fields as the pick.
 */
export interface PickTwin {
  prompt: ReactNode;
  picture?: ReactNode;
  showPicture: ReactNode;
  options: { id: string; label: ReactNode }[];
  answer: string;
  why: Record<string, ReactNode>;
  showText: ReactNode;
  praise: ReactNode;
  /** Optional: the twin's own follow-up steps (its numbers differ). */
  then?: TypeStep[];
  /** Optional: the twin's own "Look here" spot (its idea's example differs; MK1 anim review C2-04b). Default: the question's `look`. */
  look?: ExploreTarget;
}

/**
 * Pick the right answer from big buttons, under a picture. Each wrong
 * button has its own short reason. Two wrong tries swap in `showPicture`,
 * which shows the answer happening.
 *
 * Optional `twin` (only with `look`; MG2 round 2): with two buttons, one
 * wrong tap would leave only the answer. Instead the first wrong tap swaps
 * in the twin question (new numbers, both buttons live). A wrong tap on the
 * twin is the 2nd miss ("Look here!"); a wrong tap after that is the 3rd
 * ("show it"). Without `twin` nothing changes (MK1-MK4).
 *
 * With `look` (twin or not), tried buttons stay tappable until "show it",
 * so a 3-button pick still has real choices at the 2nd-miss pointer.
 *
 * `then` (2026-11-30, as on TypeCheck): typed follow-up steps that finish
 * the problem, in a column to the right after the right pick. A twin uses
 * its own `twin.then` when it has one.
 */
export function PickCheck({
  n,
  prompt,
  picture,
  showPicture,
  options,
  answer,
  why,
  showText,
  praise,
  look,
  twin,
  then = [],
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  /**
   * Optional: a question about numerals alone can leave it out until "show".
   * May be a function of the mode ("ask" before any miss, "wrong" after one)
   * so the picture can change on a wrong tap (2026-12-01, MG2 Unit 4 dots
   * line up after the first miss).
   */
  picture?: ReactNode | ((mode: "ask" | "wrong") => ReactNode);
  showPicture: ReactNode;
  options: { id: string; label: ReactNode }[];
  answer: string;
  /** Short reason for each wrong choice, by id. */
  why: Record<string, ReactNode>;
  /** What the student hears with `showPicture`, e.g. "Watch and listen: 49, 50." */
  showText: ReactNode;
  praise: ReactNode;
  /** Optional: the Explore spot that teaches this question ("Look here" after the 2nd wrong pick). */
  look?: ExploreTarget;
  /** Optional (needs `look`): the question that replaces this one after its first wrong pick. */
  twin?: PickTwin;
  /** Optional: the rest of the problem, typed, after the right pick. */
  then?: TypeStep[];
  onComplete?: () => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  // Twin mode: the first question's wrong pick (then the twin is on screen).
  const [firstWrong, setFirstWrong] = useState<string | null>(null);
  // Twin only: the twin's prompt, read after the swap without the question number "2." (MG2 review E3-54).
  const headRef = useRef<HTMLSpanElement>(null);
  const choicesRef = useRef<HTMLDivElement>(null);
  const twinOn = !!(twin && look);
  const onTwin = twinOn && firstWrong !== null;
  const q = onTwin && twin ? twin : { prompt, picture, showPicture, options, answer, why, showText, praise };
  const done = picked.includes(q.answer);
  const wrong = (firstWrong !== null ? 1 : 0) + picked.filter((p) => p !== q.answer).length;
  const last = picked[picked.length - 1];
  const activeLook = (onTwin && twin?.look) || look;
  const ptr = useCfuPointers(activeLook ? [{ key: "q", to: activeLook }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const sawShow = wrong >= showAfter(look);
  const replay = done && playOnRight && !sawShow;
  const boxRef = useRef<HTMLDivElement>(null);
  const steps = (onTwin && twin?.then) || then;
  const follow = useFollowUps(steps, "b", boxRef, onComplete);
  useCompleteWhenSettled(done, replay, boxRef, follow.start);
  const stepPic = follow.picture();
  const askPic = typeof q.picture === "function" ? q.picture(wrong > 0 ? "wrong" : "ask") : q.picture;

  const showing = !done && sawShow;
  // Right after the swap, the first question's reason is said, then the twin question.
  const feedback = done ? q.praise : showing ? q.showText : last ? q.why[last] : onTwin && firstWrong ? why[firstWrong] : null;
  // With a "Look here" pointer (and so on the twin), a tried button stays live and
  // undimmed until "show it": the 2nd-miss pointer comes while real choices are
  // left, and the 3rd miss can reach the worked picture (MG2 review C3-01, user
  // decision). Without `look` a tried button locks at once, as before (MK1-MK4).
  const lockTried = !look || showing;

  const head = <QuestionHead n={n} alsoRead={[choicesRef]}>{twinOn ? <span ref={headRef}>{q.prompt}</span> : q.prompt}</QuestionHead>;
  const left = (
    <div className="align-stack-wrap" style={card}>
      {head}
      {(showing || replay || askPic || stepPic) && (
        <PictureBox
          boxRef={boxRef}
          ring={follow.started ? follow.ring : (!!last || onTwin) && !done}
          ringKey={follow.started ? follow.ringKey : picked.length + (firstWrong !== null ? 1 : 0)}
        >
          {stepPic ?? (showing || (done && playOnRight && sawShow) || replay ? q.showPicture : askPic)}
        </PictureBox>
      )}
      <div
        ref={choicesRef}
        className="choices"
        role="group"
        data-readaloud-part
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {q.options.map((o) => {
          const tried = lockTried && picked.includes(o.id) && o.id !== q.answer;
          return (
            <button
              key={onTwin ? `twin-${o.id}` : o.id}
              type="button"
              className={`choice${tried ? " tried" : ""}`}
              disabled={done || tried}
              aria-pressed={picked.includes(o.id)}
              style={
                done && o.id === q.answer
                  ? {
                      borderColor: "var(--good)",
                      background: "var(--good-soft)",
                    }
                  : undefined
              }
              onClick={() => {
                ptr.record(() => o.id === q.answer);
                if (twinOn && !onTwin && o.id !== q.answer) {
                  // First wrong tap: the twin question takes this one's place.
                  setFirstWrong(o.id);
                  setPicked([]);
                  return;
                }
                setPicked((p) => [...p, o.id]);
              }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {feedback && (
        <ReadAloud
          as="p"
          className={`feedback ${done ? "good" : showing ? "" : "bad"}`}
          role="alert"
          autoPlayKey={feedbackKey(feedback, `${done}|${showing}|${last ?? ""}|${onTwin}`, picked.length + (firstWrong !== null ? 1 : 0))}
          alsoRead={onTwin && picked.length === 0 ? [headRef, choicesRef] : undefined}
        >
          {feedback}
        </ReadAloud>
      )}
      <StuckBox {...ptr} early />
    </div>
  );
  return <WithColumn left={left} column={follow.column} middle={follow.middle} has={steps.length > 0} />;
}

/**
 * The read-again key for a feedback line. Feedback may be colored text
 * (round 3, C3-11: color-matched words in CFU feedback), so a ReactNode can't
 * be the key. A plain string keeps its old key exactly (`text|tries`), so no
 * lab's read-aloud changes; colored feedback is keyed on the question's state
 * (right / show / wrong, the last answer) plus the tries.
 */
function feedbackKey(fb: ReactNode, state: string, tries: number): string {
  return typeof fb === "string" ? `${fb}|${tries}` : `state:${state}|${tries}`;
}

/** What a TypeCheck / PickCheck picture should show right now. */
export type CheckMode = "ask" | "wrong" | "show" | "done";

/**
 * One follow-up step (`then` on TypeCheck and PickCheck): the same fields as
 * a typed question. `look` (optional): its own "Look here" pointer after the
 * 2nd miss, with "show it" on the 3rd, like a first question with `look`.
 *
 * `options` (2026-12-01, MG1 Unit 4 / MG2 Unit 5): the step is a button pick
 * instead of a typed number ("more / less", "Is it the same? Yes / No").
 * Then `answer` is the right option's id and `why` is keyed by option id.
 * A tried button locks; there is no twin.
 */
export interface TypeStep {
  prompt: ReactNode;
  answer: number | string;
  /** Optional: big buttons to pick from instead of typing. */
  options?: { id: string; label: ReactNode }[];
  /** The picture while this step is asked (modes as for the first question). Omit to keep the last one. */
  picture?: (mode: CheckMode) => ReactNode;
  tone?: Tone;
  nudge: ReactNode;
  why?: Record<string | number, ReactNode>;
  showText: ReactNode;
  praise: ReactNode;
  look?: ExploreTarget;
  /**
   * Optional (Mr. Lee 2026-12-02, MK1 Unit 4 check 4): "middle" puts this step
   * in a column BETWEEN the first question (left) and the other steps (right),
   * e.g. "How many in Group A?" left, "How many in Group B?" right, then
   * "Which group has MORE?" in the middle. Steps still come one at a time in
   * list order; on a narrow screen the middle column stacks last.
   */
  place?: "middle";
  /**
   * Optional (with `options`; MG5 round 1, shared 2026-12-03): a same-idea
   * step with new numbers that replaces this one after its first wrong tap,
   * so a Yes / No step still has a real choice left (as PickCheck `twin`).
   * A wrong tap on the twin is the 2nd miss ("Look here" if the step has
   * `look`), the next one shows it. Tried buttons stay live until "show it".
   */
  twin?: StepTwin;
}

/** The fields a follow-up step's twin replaces (its own prompt, answer, picture, lines). */
export interface StepTwin {
  prompt: ReactNode;
  answer: number | string;
  options: { id: string; label: ReactNode }[];
  picture?: (mode: CheckMode) => ReactNode;
  nudge?: ReactNode;
  why?: Record<string | number, ReactNode>;
  showText: ReactNode;
  praise: ReactNode;
}

/** The step as it is asked now: the twin's fields over the step's once the twin is on. */
function activeStep(step: TypeStep, onTwin: boolean): TypeStep {
  return onTwin && step.twin ? { ...step, ...step.twin, nudge: step.twin.nudge ?? step.nudge, twin: undefined } : step;
}

/** How a finished step's answer shows in its chip (the option's label for a pick). */
function stepAnswerLabel(step: TypeStep): ReactNode {
  return step.options?.find((o) => o.id === step.answer)?.label ?? step.answer;
}

/**
 * The typing box (number pad for early learners, else a Check button).
 * Up to 4 digits (MG5 Place Value 2026-12-03: the "1100" skip-count mistake
 * must be typeable to get its own reason).
 */
function TypeBox({ tone, onCheck }: { tone: Tone; onCheck: (v: number) => void }) {
  const early = useEarlyLearner();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const check = () => {
    if (value.trim() === "") return;
    onCheck(Number(value));
    setValue("");
  };
  return (
    <>
      <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
        <input
          ref={inputRef}
          className={`answer q${tone}`}
          inputMode="numeric"
          {...numberPadProps(early, "inline")}
          autoComplete="off"
          aria-label="Your answer"
          value={value}
          maxLength={4}
          onChange={(e) => /^\d{0,4}$/.test(e.target.value) && setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
        />
      </div>
      {early && <InlineNumberPad inputRef={inputRef} />}
      {!early && (
        <button className="btn primary" type="button" disabled={value === ""} onClick={check}>
          Check
        </button>
      )}
    </>
  );
}

/** What the active follow-up step wants the picture to show. */
interface StepView {
  mode: CheckMode;
  /** Wrong tries so far (rings the picture). */
  wrong: number;
  /** The step's twin is on (its picture is drawn). */
  twin?: boolean;
}

/** One live follow-up step: its own tries, feedback, "Look here", and show-it replay on a right answer. */
function FollowStep({
  step: stepIn,
  tone,
  boxRef,
  onView,
  onDone,
}: {
  step: TypeStep;
  tone: Tone;
  boxRef: RefObject<HTMLDivElement | null>;
  onView: (v: StepView) => void;
  onDone: (usedTwin: boolean) => void;
}) {
  const [firstWrong, setFirstWrong] = useState<string | null>(null);
  const twinOn = !!(stepIn.twin && stepIn.options);
  const onTwin = twinOn && firstWrong !== null;
  const step = activeStep(stepIn, onTwin);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const [wrong, setWrong] = useState(0);
  const [last, setLast] = useState<number | string | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const ptr = useCfuPointers(step.look ? [{ key: "q", to: step.look }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const after = showAfter(step.look);
  const replay = done && playOnRight && wrong < after;
  useCompleteWhenSettled(done, replay, boxRef, () => onDone(onTwin));
  const shown: CheckMode = done ? "done" : wrong >= after ? "show" : wrong >= 1 ? "wrong" : "ask";
  const mode: CheckMode = replay ? "show" : shown;
  const reportRef = useRef(onView);
  reportRef.current = onView;
  useEffect(() => reportRef.current({ mode, wrong: done ? 0 : wrong, twin: onTwin }), [mode, wrong, done, onTwin]);

  const check = (v: number | string) => {
    ptr.record(() => v === step.answer);
    if (v === step.answer) setDone(true);
    else if (twinOn && !onTwin && typeof v === "string") {
      // First wrong tap: the twin takes this step's place (both buttons live).
      setFirstWrong(v);
      setWrong(1);
      setTried([]);
      setLast(null);
    } else {
      setWrong((w) => w + 1);
      setLast(v);
      if (typeof v === "string") setTried((t) => [...t, v]);
    }
  };
  const choicesRef = useRef<HTMLDivElement>(null);
  // Right after the swap: the first step's reason for that tap, then the twin's question is read.
  const justSwapped = onTwin && last === null && !done && shown !== "show";
  const fb = done
    ? step.praise
    : shown === "show"
      ? step.showText
      : justSwapped
        ? stepIn.why?.[firstWrong!] ?? stepIn.nudge
        : shown === "wrong"
          ? (last !== null && step.why?.[last]) || step.nudge
          : null;
  const lockTried = !twinOn || shown === "show";
  const t = step.tone ?? tone;
  return (
    <div style={card}>
      <ReadAloud as="p" style={{ fontSize: 20, fontWeight: 700, margin: 0 }} alsoRead={step.options && !done ? [choicesRef] : undefined}>
        <span ref={promptRef} key={onTwin ? "twin" : "first"}>
          {step.prompt}
        </span>
      </ReadAloud>
      {done ? (
        <span style={chip(true, t)}>{stepAnswerLabel(step)}</span>
      ) : step.options ? (
        <div ref={choicesRef} className="choices" role="group" data-readaloud-part style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {step.options.map((o) => {
            const off = lockTried && tried.includes(o.id);
            return (
              <button key={onTwin ? `twin-${o.id}` : o.id} type="button" className={`choice${off ? " tried" : ""}`} disabled={off} onClick={() => check(o.id)}>
                {o.label}
              </button>
            );
          })}
        </div>
      ) : (
        <TypeBox tone={t} onCheck={check} />
      )}
      {fb && (
        <ReadAloud
          as="p"
          className={`feedback ${done ? "good" : shown === "show" ? "" : "bad"}`}
          role="alert"
          autoPlayKey={feedbackKey(fb, `${done}|${shown}|${String(last)}|${onTwin}`, wrong)}
          alsoRead={justSwapped ? [promptRef, choicesRef] : undefined}
        >
          {fb}
        </ReadAloud>
      )}
      <StuckBox {...ptr} early />
    </div>
  );
}

/**
 * The follow-up steps of a question (`then`), shown one at a time in a
 * column to the RIGHT of the picture after the first answer is right (user
 * request 2026-11-30: "finish the problem"; all labs). `start()` opens the
 * first step (or completes at once if there are none). `picture()` is what
 * the question's picture box shows while steps are open (null = keep the
 * first question's picture).
 */
function useFollowUps(then: TypeStep[], tone: Tone, boxRef: RefObject<HTMLDivElement | null>, onComplete?: () => void) {
  const [k, setK] = useState<number | null>(null);
  const [view, setView] = useState<StepView>({ mode: "ask", wrong: 0 });
  // Steps answered on their twin (their chip, prompt and praise are the twin's).
  const [usedTwin, setUsedTwin] = useState<boolean[]>([]);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;
  const start = () => {
    if (then.length === 0) doneRef.current?.();
    else setK(0);
  };
  const started = k !== null;
  const allDone = k !== null && k >= then.length;
  const picture = (): ReactNode | null => {
    if (k === null) return null;
    const idx = Math.min(k, then.length - 1);
    // A step on its twin draws the twin's picture, even when the step itself keeps the last one.
    const here = then[idx].twin?.picture;
    if (here && (allDone ? usedTwin[idx] : view.twin)) return here(allDone ? "done" : view.mode);
    let p = idx;
    while (p >= 0 && !then[p].picture) p -= 1;
    if (p < 0) return null;
    const mode: CheckMode = allDone || p !== idx ? "done" : view.mode;
    const twinPic = (p === idx ? !allDone && view.twin : usedTwin[p]) ? then[p].twin?.picture : undefined;
    return (twinPic ?? then[p].picture!)(mode);
  };
  // One column's steps: the answered ones, then the live one if it belongs here.
  const stepsIn = (middle: boolean) =>
    k === null
      ? null
      : then.map((s, i) => {
          if ((s.place === "middle") !== middle || i > k) return null;
          if (i < k) {
            const s2 = activeStep(s, !!usedTwin[i]);
            return (
              <div key={i} style={card}>
                <ReadAloud as="p" style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
                  {s2.prompt}
                </ReadAloud>
                <span style={chip(true, s2.tone ?? tone)}>{stepAnswerLabel(s2)}</span>
                <p className="feedback good" style={{ margin: 0 }}>
                  {s2.praise}
                </p>
              </div>
            );
          }
          if (allDone) return null;
          return (
            <FollowStep
              key={i}
              step={s}
              tone={tone}
              boxRef={boxRef}
              onView={setView}
              onDone={(twinUsed) => {
                const next = i + 1;
                setUsedTwin((u) => {
                  const c = [...u];
                  c[i] = twinUsed;
                  return c;
                });
                // The next step starts at its "ask" picture, not the last step's "show it" (MG2 U7 Check 2, step 3).
                setView({ mode: "ask", wrong: 0 });
                setK(next);
                if (next >= then.length) doneRef.current?.();
              }}
            />
          );
        });
  const hasMiddle = then.some((s) => s.place === "middle");
  const column =
    k !== null && then.length > 0 ? (
      <div className="kc-right" style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
        {stepsIn(false)}
      </div>
    ) : null;
  // Shown (empty at first) as soon as the steps start, so nothing jumps sideways later.
  const middle =
    k !== null && hasMiddle ? (
      <div className="kc-middle" style={{ flex: "1 1 240px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
        {stepsIn(true)}
      </div>
    ) : null;
  return { start, started, allDone, picture, ring: started && !allDone && view.wrong > 0, ringKey: 1000 + (k ?? 0) * 100 + view.wrong, column, middle };
}

/**
 * Lays a question out with its follow-up column on the right (wraps under on
 * a narrow screen). With a `middle` column (steps with place "middle"), it
 * sits between the two; on a narrow screen it stacks last (lab-base.css
 * `.kc-three`), after the right column it follows in time.
 */
function WithColumn({ left, column, middle, has }: { left: ReactNode; column: ReactNode; middle?: ReactNode; has: boolean }) {
  if (!has) return <>{left}</>;
  return (
    <div className={middle ? "kc-three" : undefined} style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <div style={{ flex: middle ? "1 1 340px" : "1 1 420px", minWidth: 0 }}>{left}</div>
      {middle}
      {column}
    </div>
  );
}

/**
 * Type one number (on the number pad) about a picture. `picture` is drawn
 * for the current mode: "ask" at first, "wrong" after one wrong try (point
 * at what to look at), "show" after two (show it happening), "done" once
 * answered. `why` gives a short reason for a specific wrong number.
 *
 * `then` (user request 2026-11-30, MG2 Unit 7; all labs): when the question
 * asks only one part of a problem, the rest of the problem follows as typed
 * steps, one at a time, in a column on the RIGHT of the picture (so the
 * check doesn't grow taller; it wraps under on a narrow screen). The picture
 * moves on with each step. The question counts as answered after the last
 * step. A step may have its own `look` ("Look here" on its 2nd miss).
 */
export function TypeCheck({
  n,
  prompt,
  answer,
  picture,
  tone = "b",
  nudge,
  why = {},
  showText,
  praise,
  look,
  then = [],
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  answer: number;
  picture: (mode: CheckMode) => ReactNode;
  tone?: Tone;
  /** Said after the first wrong try, e.g. "Not yet. Tap each one as you count." */
  nudge: ReactNode;
  why?: Record<number, ReactNode>;
  /** Said with the "show" picture, e.g. "Watch and listen: 1, 2, 3, 4, 5." */
  showText: ReactNode;
  praise: ReactNode;
  /** Optional: the Explore spot that teaches this question ("Look here" after the 2nd wrong try; "show" moves to the 3rd). */
  look?: ExploreTarget;
  /** Optional: the rest of the problem, asked after this answer is right (see above). */
  then?: TypeStep[];
  onComplete?: () => void;
}) {
  const [wrong, setWrong] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const ptr = useCfuPointers(look ? [{ key: "q", to: look }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const replay = done && playOnRight && wrong < showAfter(look);
  const boxRef = useRef<HTMLDivElement>(null);
  const follow = useFollowUps(then, tone, boxRef, onComplete);
  useCompleteWhenSettled(done, replay, boxRef, follow.start);

  const check = (v: number) => {
    ptr.record(() => v === answer);
    if (v === answer) setDone(true);
    else {
      setWrong((w) => w + 1);
      setLast(v);
    }
  };

  const mode: CheckMode = done ? "done" : wrong >= showAfter(look) ? "show" : wrong >= 1 ? "wrong" : "ask";
  const feedback = done ? praise : mode === "show" ? showText : mode === "wrong" ? (last !== null && why[last]) || nudge : null;
  const stepPic = follow.picture();

  const left = (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <PictureBox boxRef={boxRef} ring={follow.started ? follow.ring : wrong > 0 && !done} ringKey={follow.started ? follow.ringKey : wrong}>
        {stepPic ?? picture(replay && !follow.started ? "show" : mode)}
      </PictureBox>
      {done ? (
        <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
          <span style={chip(true, tone)}>{answer}</span>
        </div>
      ) : (
        <TypeBox tone={tone} onCheck={check} />
      )}
      {feedback && (
        <ReadAloud as="p" className={`feedback ${done ? "good" : mode === "show" ? "" : "bad"}`} role="alert" autoPlayKey={feedbackKey(feedback, `${done}|${mode}|${String(last)}`, wrong)}>
          {feedback}
        </ReadAloud>
      )}
      <StuckBox {...ptr} early />
    </div>
  );
  return <WithColumn left={left} column={follow.column} middle={follow.middle} has={then.length > 0} />;
}

/**
 * A whole Check for Understanding: a short title, then the questions one at
 * a time. Each item gets the callback to call when it's answered; the next
 * one then slides in. `onComplete` fires once when all are answered.
 */
export function CheckSequence({ items, onComplete }: { items: Array<(onDone: () => void) => ReactNode>; onComplete?: () => void }) {
  const [answered, setAnswered] = useState(0);
  const count = items.length;
  const dones = useMemo(() => Array.from({ length: count }, (_, i) => () => setAnswered((k) => Math.max(k, i + 1))), [count]);
  const allDone = answered >= count;
  useEffect(() => {
    if (allDone) onComplete?.();
  }, [allDone, onComplete]);

  // "Watch first" (2026-12-01, K–5): greyed until the Explore animation has played once (a no-op
  // unless the shell's ExploreArea has `watchFirst`). Captions of show-its here are never spoken
  // (SpeakSteps off): the question's own spoken line covers them.
  return (
    <WatchFirstGate>
      <SpeakSteps on={false}>
        <div className="align-drill">
          <ReadAloud as="p" className="intro-gate-title">
            Show what you know!
          </ReadAloud>
          {items.map((render, i) => {
            if (i > answered) return null;
            const node = render(dones[i]);
            return i === 0 ? <div key={i}>{node}</div> : <Reveal key={i}>{node}</Reveal>;
          })}
        </div>
      </SpeakSteps>
    </WatchFirstGate>
  );
}
