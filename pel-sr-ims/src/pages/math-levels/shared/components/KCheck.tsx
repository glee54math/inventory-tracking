import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { numberPadProps, useEarlyLearner } from "../engine/audience";
import { InlineNumberPad } from "./NumberPad";
import { ReadAloud } from "../tts/ReadAloud";
import { WatchFirstGate } from "../anim/watchFirst";
import { SpeakSteps } from "../anim/voice";
import { StuckBox, useCfuPointers, type ExploreTarget } from "./CfuPointers";
import { FitWidth } from "../anim/FitWidth";
import { StackedNumber } from "./MathText";
import { SignPick } from "./SignPick";
import { palette } from "../lib/palette";
import { PictureWithScratch } from "./scratch/PictureWithScratch";
import { CheckPadKey, useCheckScratch, type CheckScratch } from "./scratch/scratchScope";
import { markCheckpoint } from "./scratch/scratchSession";
import type { ScratchKindFlag } from "./scratch/scratchTypes";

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

/**
 * True around a "show it" picture that is playing because the answer was
 * RIGHT (the PlayShowOnRight replay), false everywhere else, including a
 * show-it after misses. A picture may read it to play a little faster
 * (MG5 Shapes & Equal Shares decision 9; SHC1-21, 2026-12-04). Additive:
 * nothing reads it unless a lab's picture asks, so other labs are unchanged.
 */
export const RightReplay = createContext(false);

/** The picture counts as finished once it hasn't changed for this long (longer than any 0.6× step). */
const SETTLE_QUIET_MS = 2200;
/** The cap: the next question never waits longer than this. */
const SETTLE_MAX_MS = 20000;
/** After a replay says it reached its last frame, that frame stays this long before the next question. */
const REPLAY_END_HOLD_MS = 700;

/**
 * Replay wait (MG5 Shapes & Equal Shares round 3, SHC3-04, 2026-12-04;
 * additive). A step-by-step show-it has still frames that last longer than
 * SETTLE_QUIET_MS, so "no change for 2.2 s" cut it off after its first frame.
 * A picture that knows when it ends calls `useReplayEnd(true)` while it plays
 * as a right-answer replay: the Check then waits for its end (capped at
 * SETTLE_MAX_MS) instead of for a quiet spell. Pictures that don't call it
 * (MG2's players) are timed by the quiet spell exactly as before.
 */
interface ReplayWait {
  pending: number;
  begin: () => () => void;
  listen: (fn: () => void) => () => void;
}
const replayWaits = new WeakMap<object, ReplayWait>();
function replayWaitFor(box: object): ReplayWait {
  let w = replayWaits.get(box);
  if (!w) {
    const fns = new Set<() => void>();
    const reg: ReplayWait = {
      pending: 0,
      begin: () => {
        reg.pending += 1;
        fns.forEach((f) => f());
        let over = false;
        return () => {
          if (over) return;
          over = true;
          reg.pending -= 1;
          fns.forEach((f) => f());
        };
      },
      listen: (fn) => {
        fns.add(fn);
        return () => fns.delete(fn);
      },
    };
    w = reg;
    replayWaits.set(box, w);
  }
  return w;
}
const ReplayWaitCtx = createContext<ReplayWait | null>(null);

/**
 * For a picture under `RightReplay`: while `active`, the Check waits for this
 * picture. Call the returned function when its last frame has shown (it is
 * also called if the picture goes away first).
 */
export function useReplayEnd(active: boolean): () => void {
  const reg = useContext(ReplayWaitCtx);
  const endRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!active || !reg) return;
    const end = reg.begin();
    endRef.current = end;
    return () => {
      end();
      endRef.current = null;
    };
  }, [active, reg]);
  return useCallback(() => endRef.current?.(), []);
}

/**
 * Call `onComplete` once `done` — right away, or (when `wait`) once the picture in `boxRef` stops
 * changing (or, if it reports its end, once it has ended). Returns `waiting` (a right-answer replay
 * is still playing) and `skip` (the "Go on ▶" button: go on now; Mr. Lee 2026-12-08, all labs).
 */
function useCompleteWhenSettled(done: boolean, wait: boolean, boxRef: RefObject<HTMLElement | null>, onComplete?: () => void): { waiting: boolean; skip: () => void } {
  const cb = useRef(onComplete);
  cb.current = onComplete;
  const waitRef = useRef(wait);
  waitRef.current = wait;
  const [waiting, setWaiting] = useState(false);
  const skipRef = useRef<() => void>(() => {});
  useEffect(() => {
    if (!done) return;
    const el = boxRef.current;
    if (!waitRef.current || !el || typeof MutationObserver === "undefined") {
      cb.current?.();
      return;
    }
    const reg = replayWaitFor(boxRef);
    let fired = false;
    let quiet = 0;
    // Once a picture has said it will report its end, only its end (or the cap) moves on.
    let reported = reg.pending > 0;
    const fire = () => {
      if (fired) return;
      fired = true;
      setWaiting(false);
      skipRef.current = () => {};
      mo.disconnect();
      unlisten();
      window.clearTimeout(quiet);
      window.clearTimeout(max);
      cb.current?.();
    };
    const restartQuiet = () => {
      window.clearTimeout(quiet);
      if (reg.pending > 0) return;
      quiet = window.setTimeout(fire, reported ? REPLAY_END_HOLD_MS : SETTLE_QUIET_MS);
    };
    const unlisten = reg.listen(() => {
      if (reg.pending > 0) reported = true;
      restartQuiet();
    });
    const mo = new MutationObserver(() => {
      if (!reported) restartQuiet();
    });
    mo.observe(el, { subtree: true, childList: true, attributes: true, characterData: true });
    restartQuiet();
    const max = window.setTimeout(fire, SETTLE_MAX_MS);
    setWaiting(true);
    skipRef.current = fire;
    return () => {
      mo.disconnect();
      unlisten();
      window.clearTimeout(quiet);
      window.clearTimeout(max);
      skipRef.current = () => {};
    };
  }, [done, boxRef]);
  const skip = useCallback(() => skipRef.current(), []);
  return { waiting, skip };
}

/**
 * "Go on ▶" under a right-answer replay (not "Next", which the picture's own step buttons use) (Mr. Lee 2026-12-08, all labs): a student who knows it
 * goes on at once instead of waiting for the picture to finish.
 */
function ReplayNext({ settle }: { settle: { waiting: boolean; skip: () => void } }) {
  if (!settle.waiting) return null;
  return (
    <button type="button" className="btn primary replay-next" data-no-tryme="" onClick={settle.skip} style={{ alignSelf: "flex-start" }}>
      Go on ▶
    </button>
  );
}

/** Wrong tries before "show it" (the worked picture): 2, or 3 when the question has a "Look here" pointer. */
const showAfter = (look?: ExploreTarget) => (look ? 3 : 2);

/**
 * Two-button questions (Yes / No, more / less) — Mr. Lee 2026-12-05, all labs:
 * a wrong tap keeps the SAME question (no twin swap), marks the wrong button
 * clearly, says why, and plays the explanation (show-it) at once. The student
 * then answers the same question again.
 */
const twoWayShowAfter = 1;
const isTwoWay = (options?: { id: string }[]) => options?.length === 2;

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

/**
 * The picture, with practice's "look here" ring after a wrong try. `scratch` (optional, 2026-12-15,
 * scratch paper pilot): adds the Picture / Scratch tabs (a wrong try brings the Picture tab back).
 */
export function PictureBox({
  ring,
  ringKey,
  children,
  boxRef,
  scratch,
  showKey,
}: {
  ring: boolean;
  ringKey: number;
  children: ReactNode;
  boxRef?: RefObject<HTMLDivElement | null>;
  scratch?: CheckScratch | null;
  /** With `scratch`: a new value (a right tap's replay) also brings the Picture tab back. */
  showKey?: string | null;
}) {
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
      {scratch ? (
        <PictureWithScratch scratch={scratch.config} lookHereKey={ring ? ringKey : (showKey ?? null)} avoid={scratch.avoid} fitPicture>
          {children}
        </PictureWithScratch>
      ) : (
        children
      )}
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
 * Two buttons (Mr. Lee 2026-12-05, all labs): the first wrong tap keeps the
 * same question, marks the wrong button, says its reason and plays the
 * show-it; the student then taps again. `twin` is no longer used (ignored).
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
  scratch,
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  /**
   * Optional (2026-12-15, scratch paper pilot): this question's scratch-paper flag where the lab
   * turned it on (ScratchScope); `{ mentalMath: true }` = none. Default: on there, off everywhere else.
   */
  scratch?: ScratchKindFlag;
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
  /** @deprecated Ignored since 2026-12-05 (Mr. Lee: a wrong tap keeps the same question). */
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
  void twin; // ignored since 2026-12-05
  const twinOn = false as boolean;
  const twoWay = isTwoWay(options);
  const onTwin = twinOn && firstWrong !== null;
  const q = onTwin && twin ? twin : { prompt, picture, showPicture, options, answer, why, showText, praise };
  const done = picked.includes(q.answer);
  const wrong = (firstWrong !== null ? 1 : 0) + picked.filter((p) => p !== q.answer).length;
  const last = picked[picked.length - 1];
  const activeLook = (onTwin && twin?.look) || look;
  const ptr = useCfuPointers(activeLook ? [{ key: "q", to: activeLook }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const sawShow = wrong >= (twoWay ? twoWayShowAfter : showAfter(look));
  const replay = done && playOnRight && !sawShow;
  const boxRef = useRef<HTMLDivElement>(null);
  const steps = (onTwin && twin?.then) || then;
  const follow = useFollowUps(steps, "b", boxRef, onComplete);
  const settle = useCompleteWhenSettled(done, replay, boxRef, follow.start);
  const pad = useCheckScratch(`q${n}`, scratch, prompt);
  const stepPic = follow.picture();
  const askPic = typeof q.picture === "function" ? q.picture(wrong > 0 ? "wrong" : "ask") : q.picture;

  const showing = !done && sawShow;
  // Right after the swap, the first question's reason is said, then the twin question.
  // Two buttons: a wrong tap goes straight to the show line (the ✗ marks the tap; the hint would repeat the show line).
  const feedback = done ? q.praise : showing ? q.showText : last ? q.why[last] : onTwin && firstWrong ? why[firstWrong] : null;
  // With a "Look here" pointer (and so on the twin), a tried button stays live and
  // undimmed until "show it": the 2nd-miss pointer comes while real choices are
  // left, and the 3rd miss can reach the worked picture (MG2 review C3-01, user
  // decision). Without `look` a tried button locks at once, as before (MK1-MK4).
  const lockTried = !look || showing;

  const head = <QuestionHead n={n} alsoRead={[choicesRef]}>{twinOn ? <span ref={headRef}>{q.prompt}</span> : q.prompt}</QuestionHead>;
  const left = (
    <div className="align-stack-wrap" style={card} data-scr-q={pad?.tag}>
      {head}
      {(showing || replay || askPic || stepPic || pad) && (
        <PictureBox
          scratch={pad}
          showKey={(follow.started ? follow.replaying : replay) ? `replay-${picked.length}-${follow.ringKey}` : null}
          boxRef={boxRef}
          ring={follow.started ? follow.ring : (!!last || onTwin) && !done}
          ringKey={follow.started ? follow.ringKey : picked.length + (firstWrong !== null ? 1 : 0)}
        >
          <ReplayWaitCtx.Provider value={replayWaitFor(boxRef)}>
            <RightReplay.Provider value={follow.started ? follow.replaying : replay}>
              {stepPic ?? (showing || (done && playOnRight && sawShow) || replay ? q.showPicture : askPic)}
            </RightReplay.Provider>
          </ReplayWaitCtx.Provider>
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
              className={`choice${tried ? " tried" : ""}${tried && twoWay ? " wrong-pick" : ""}`}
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
                pad?.mark({ step: 1, right: o.id === q.answer });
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
          className={`feedback ${done ? "good" : showing && !twoWay ? "" : "bad"}`}
          role="alert"
          autoPlayKey={feedbackKey(feedback, `${done}|${showing}|${last ?? ""}|${onTwin}`, picked.length + (firstWrong !== null ? 1 : 0))}
          alsoRead={onTwin && picked.length === 0 ? [headRef, choicesRef] : undefined}
        >
          {feedback}
        </ReadAloud>
      )}
      <ReplayNext settle={settle} />
      <StuckBox {...ptr} early />
    </div>
  );
  return (
    <CheckPadKey.Provider value={pad?.key ?? null}>
      <WithColumn left={left} column={follow.column} middle={follow.middle} has={steps.length > 0} tag={pad?.tag} />
    </CheckPadKey.Provider>
  );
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
   * Optional (2026-12-05, MG6 Fractions Foundations decision 14; additive): the
   * answer is a fraction typed top first into two stacked boxes (top over a bar
   * over bottom). `answer` is then "n/d" (e.g. "4/6") and `why` is keyed by the
   * typed "n/d" ("6/4": "The numbers are switched."). Steps without it are unchanged.
   */
  frac?: boolean;
  /**
   * Optional (2026-12-06, MG7 Time, Measurement & Data decision 14; additive): the
   * answer is a clock time typed in two boxes, hour : minutes. `answer` is then
   * "h:mm" (e.g. "7:56") and `why` is keyed by the typed "h:mm" ("8:56": "The hour
   * hand has not got to 8."). Steps without it are unchanged.
   */
  time?: boolean;
  /**
   * Optional (MG8 Factors round 4, Mr. Lee's own test 2026-12-15, item 1; additive): the answer is two
   * typed numbers with this text between them, e.g. " R " for "45 ÷ 6 = ☐ R ☐". `answer` is then the
   * string as written ("7 R 3") and `why` is keyed the same way ("3 R 7": "Switch them."). Both boxes
   * are blanks. Steps without it are unchanged.
   */
  pair?: string;
  /**
   * Optional (2026-12-07, MG7 Time round 6, L6-01; additive): once answered, this
   * step's card keeps its prompt but hides its answer chip and praise (a "✓"
   * only) until follow-up step index `hideDoneUntil` is reached, e.g. way 1's
   * total stays hidden while way 2's total is asked. Steps without it are unchanged.
   */
  hideDoneUntil?: number;
  /**
   * @deprecated Ignored since 2026-12-05 (Mr. Lee: a wrong tap on a two-button
   * step keeps the same step, marks it wrong and plays the show-it).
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
  /**
   * Optional: the twin's own "Look here" spot, when the twin is the opposite
   * case of the step (MG5 Shapes & Equal Shares round 1, SHC1-15; additive).
   * Default: the step's `look`. `activeStep` spreads it over the step's.
   */
  look?: ExploreTarget;
}

/** The step as it is asked now: the twin's fields over the step's once the twin is on. */
function activeStep(step: TypeStep, onTwin: boolean): TypeStep {
  return onTwin && step.twin ? { ...step, ...step.twin, nudge: step.twin.nudge ?? step.nudge, twin: undefined } : step;
}

/** How a finished step's answer shows in its chip (the option's label for a pick). */
function stepAnswerLabel(step: TypeStep): ReactNode {
  if (step.frac) return fracChip(step.answer);
  if (step.time) return String(step.answer);
  return step.options?.find((o) => o.id === step.answer)?.label ?? step.answer;
}

/** A typed fraction answer ("4/6") drawn stacked in its answer chip (`frac` questions). */
function fracChip(answer: number | string): ReactNode {
  const [n, d] = String(answer).split("/");
  return d === undefined ? answer : <StackedNumber n={n} d={d} />;
}

/**
 * Two stacked boxes for a fraction answer (`frac` on TypeCheck / TypeStep;
 * MG6 Fractions Foundations 2026-12-05, additive): top over a bar over bottom,
 * typed top first (Enter in the top box goes to the bottom box). The top box
 * takes the "a" color, the bottom box the "b" color (the lab's top / bottom
 * number colors). Check stays off until both boxes have a number; it sends
 * "n/d". With the early-learner pad, the pad types into the box last tapped.
 */
function FracBox({ onCheck }: { onCheck: (v: string) => void }) {
  const early = useEarlyLearner();
  const topRef = useRef<HTMLInputElement>(null);
  const botRef = useRef<HTMLInputElement>(null);
  const activeRef = useRef<HTMLInputElement | null>(null);
  const [top, setTop] = useState("");
  const [bot, setBot] = useState("");
  const filled = top !== "" && bot !== "";
  const check = () => {
    if (!filled) return;
    onCheck(`${Number(top)}/${Number(bot)}`);
    setTop("");
    setBot("");
    topRef.current?.focus();
  };
  const box = (which: "top" | "bot") => (
    <input
      ref={which === "top" ? topRef : botRef}
      className={`answer frac-entry-box ${which === "top" ? "qa" : "qb"}`}
      inputMode="numeric"
      {...numberPadProps(early, "inline")}
      autoComplete="off"
      aria-label={which === "top" ? "Top number" : "Bottom number"}
      value={which === "top" ? top : bot}
      maxLength={2}
      onFocus={(e) => (activeRef.current = e.currentTarget)}
      onChange={(e) => /^\d{0,2}$/.test(e.target.value) && (which === "top" ? setTop : setBot)(e.target.value)}
      onKeyDown={(e) => {
        if (e.key !== "Enter") return;
        if (which === "top") botRef.current?.focus();
        else check();
      }}
    />
  );
  return (
    <>
      <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
        <span className="frac-entry-stack kc-frac-entry">
          {box("top")}
          <span className="frac-entry-bar" aria-hidden />
          {box("bot")}
        </span>
      </div>
      {early && <InlineNumberPad inputRef={activeRef} />}
      <button className="btn primary" type="button" disabled={!filled} onClick={check}>
        Check
      </button>
    </>
  );
}

/** The reason for a time typed with 1-digit minutes ("3:3"), or null. */
const oneDigitMinutes = (v: number | string | null): string | null =>
  typeof v === "string" && /^\d{1,2}:\d$/.test(v) ? `Minutes always have 2 digits. ${v.split(":")[1]} minutes is written :0${v.split(":")[1]}.` : null;

/**
 * Two boxes for a clock time (`time` on TypeCheck / TypeStep; MG7 Time,
 * Measurement & Data 2026-12-06, additive): the hour (blue, 1-12) : the
 * minutes (orange, 2 digits). Enter in the hour box goes to the minutes box.
 * Check stays off until both boxes have a number; it sends "h:mm" with the minutes
 * as typed, so "7" and "5" send "7:5", which is wrong (minutes always have 2 digits;
 * Mr. Lee 2026-12-08: never accept 3:3 for 3:03). Its reason is oneDigitMinutes.
 */
function TimeBox({ onCheck }: { onCheck: (v: string) => void }) {
  const early = useEarlyLearner();
  const hRef = useRef<HTMLInputElement>(null);
  const mRef = useRef<HTMLInputElement>(null);
  const activeRef = useRef<HTMLInputElement | null>(null);
  const [h, setH] = useState("");
  const [m, setM] = useState("");
  const filled = h !== "" && m !== "";
  const check = () => {
    if (!filled) return;
    // Minutes are sent as typed: "3:3" is not "3:03" (Mr. Lee 2026-12-08, all labs).
    onCheck(`${Number(h)}:${m}`);
    setH("");
    setM("");
    hRef.current?.focus();
  };
  const box = (which: "h" | "m") => (
    <input
      ref={which === "h" ? hRef : mRef}
      className={`answer ${which === "h" ? "qa" : "qb"}`}
      style={{ width: 64 }}
      inputMode="numeric"
      {...numberPadProps(early, "inline")}
      autoComplete="off"
      aria-label={which === "h" ? "Hour" : "Minutes"}
      value={which === "h" ? h : m}
      maxLength={2}
      onFocus={(e) => (activeRef.current = e.currentTarget)}
      onChange={(e) => /^\d{0,2}$/.test(e.target.value) && (which === "h" ? setH : setM)(e.target.value)}
      onKeyDown={(e) => {
        if (e.key !== "Enter") return;
        if (which === "h") mRef.current?.focus();
        else check();
      }}
    />
  );
  return (
    <>
      <div className="control-row" style={{ alignItems: "center", gap: 6 }}>
        {box("h")}
        <span style={{ fontSize: 28, fontWeight: 800 }} aria-hidden>
          :
        </span>
        {box("m")}
      </div>
      {early && <InlineNumberPad inputRef={activeRef} />}
      <button className="btn primary" type="button" disabled={!filled} onClick={check}>
        Check
      </button>
    </>
  );
}

/**
 * Two typed numbers with fixed text between them (`pair` on TypeStep; MG8 Factors round 4, additive):
 * "☐ R ☐" for a quotient and a remainder. Enter in the first box goes to the second. Check stays off
 * until both boxes have a number; it sends "q R r" (the numbers as numbers, the text as given).
 */
function PairBox({ sep, onCheck }: { sep: string; onCheck: (v: string) => void }) {
  const early = useEarlyLearner();
  const aRef = useRef<HTMLInputElement>(null);
  const bRef = useRef<HTMLInputElement>(null);
  const activeRef = useRef<HTMLInputElement | null>(null);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const filled = a !== "" && b !== "";
  const check = () => {
    if (!filled) return;
    onCheck(`${Number(a)}${sep}${Number(b)}`);
    setA("");
    setB("");
    aRef.current?.focus();
  };
  const box = (which: "a" | "b") => (
    <input
      ref={which === "a" ? aRef : bRef}
      className="answer qc"
      style={{ width: 72 }}
      inputMode="numeric"
      {...numberPadProps(early, "inline")}
      autoComplete="off"
      aria-label={which === "a" ? "First blank" : "Second blank"}
      value={which === "a" ? a : b}
      maxLength={3}
      onFocus={(e) => (activeRef.current = e.currentTarget)}
      onChange={(e) => /^\d{0,3}$/.test(e.target.value) && (which === "a" ? setA : setB)(e.target.value)}
      onKeyDown={(e) => {
        if (e.key !== "Enter") return;
        if (which === "a") bRef.current?.focus();
        else check();
      }}
    />
  );
  return (
    <>
      <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
        {box("a")}
        <span style={{ fontSize: 24, fontWeight: 800 }}>{sep.trim()}</span>
        {box("b")}
      </div>
      {early && <InlineNumberPad inputRef={activeRef} />}
      <button className="btn primary" type="button" disabled={!filled} onClick={check}>
        Check
      </button>
    </>
  );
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
  /** The "show it" is the replay after a RIGHT answer (RightReplay). */
  replay?: boolean;
}

/** One live follow-up step: its own tries, feedback, "Look here", and show-it replay on a right answer. */
function FollowStep({
  step: stepIn,
  tone,
  boxRef,
  onView,
  onDone,
  idx = 0,
}: {
  step: TypeStep;
  tone: Tone;
  boxRef: RefObject<HTMLDivElement | null>;
  onView: (v: StepView) => void;
  onDone: (usedTwin: boolean) => void;
  /** This step's place in `then` (for the scratch paper's checkpoints). */
  idx?: number;
}) {
  const padKey = useContext(CheckPadKey);
  const [firstWrong, setFirstWrong] = useState<string | null>(null);
  const twinOn = false as boolean; // step twins ignored since 2026-12-05
  const twoWay = isTwoWay(stepIn.options);
  const onTwin = twinOn && firstWrong !== null;
  const step = activeStep(stepIn, onTwin);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const [wrong, setWrong] = useState(0);
  const [last, setLast] = useState<number | string | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const ptr = useCfuPointers(step.look ? [{ key: "q", to: step.look }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const after = twoWay ? twoWayShowAfter : showAfter(step.look);
  // A right TYPED answer goes straight on (hard to guess); a right tap replays at the quick
  // pace with "Go on ▶" (Mr. Lee 2026-12-08, all labs; was: every right answer replayed).
  const replay = done && playOnRight && !!stepIn.options && wrong < after;
  const settle = useCompleteWhenSettled(done, replay, boxRef, () => onDone(onTwin));
  const shown: CheckMode = done ? "done" : wrong >= after ? "show" : wrong >= 1 ? "wrong" : "ask";
  const mode: CheckMode = replay ? "show" : shown;
  const reportRef = useRef(onView);
  reportRef.current = onView;
  useEffect(() => reportRef.current({ mode, wrong: done ? 0 : wrong, twin: onTwin, replay }), [mode, wrong, done, onTwin, replay]);

  const check = (v: number | string) => {
    ptr.record(() => v === step.answer);
    if (padKey) markCheckpoint({ step: idx + 2, right: v === step.answer }, padKey);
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
          ? (last !== null && (step.why?.[last] || oneDigitMinutes(last))) || step.nudge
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
              <button key={onTwin ? `twin-${o.id}` : o.id} type="button" className={`choice${off ? " tried" : ""}${off && twoWay ? " wrong-pick" : ""}`} disabled={off} onClick={() => check(o.id)}>
                {o.label}
              </button>
            );
          })}
        </div>
      ) : step.frac ? (
        <FracBox onCheck={check} />
      ) : step.time ? (
        <TimeBox onCheck={check} />
      ) : step.pair ? (
        <PairBox sep={step.pair} onCheck={check} />
      ) : (
        <TypeBox tone={t} onCheck={check} />
      )}
      {fb && (
        <ReadAloud
          as="p"
          className={`feedback ${done ? "good" : shown === "show" && !twoWay ? "" : "bad"}`}
          role="alert"
          autoPlayKey={feedbackKey(fb, `${done}|${shown}|${String(last)}|${onTwin}`, wrong)}
          alsoRead={justSwapped ? [promptRef, choicesRef] : undefined}
        >
          {fb}
        </ReadAloud>
      )}
      <ReplayNext settle={settle} />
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
            // Hidden until a later step is reached (TypeStep.hideDoneUntil; MG7 Time L6-01).
            if (s.hideDoneUntil !== undefined && (k ?? 0) < s.hideDoneUntil)
              return (
                <div key={i} style={card}>
                  <ReadAloud as="p" style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
                    {s2.prompt}
                  </ReadAloud>
                  <span style={chip(true, s2.tone ?? tone)} aria-label="Done">
                    ✓
                  </span>
                </div>
              );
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
              idx={i}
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
  return { start, started, allDone, picture, replaying: started && !allDone && !!view.replay, ring: started && !allDone && view.wrong > 0, ringKey: 1000 + (k ?? 0) * 100 + view.wrong, column, middle };
}

/**
 * Lays a question out with its follow-up column on the right (wraps under on
 * a narrow screen). With a `middle` column (steps with place "middle"), it
 * sits between the two; on a narrow screen it stacks last (lab-base.css
 * `.kc-three`), after the right column it follows in time.
 */
function WithColumn({ left, column, middle, has, tag }: { left: ReactNode; column: ReactNode; middle?: ReactNode; has: boolean; tag?: string }) {
  if (!has) return <>{left}</>;
  return (
    <div className={middle ? "kc-three" : undefined} style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }} data-scr-q={tag}>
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
  frac = false,
  time = false,
  pair,
  accept,
  scratch,
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  /**
   * Optional (2026-12-17, MG8 Angles & Protractor round 1, C1-13; additive): two typed numbers with
   * this text between them, as TypeStep.pair ("☐ + n = ☐" first, so the equation comes before n).
   * `answer` is the string as written ("60 + n = 150"). Checks without it are unchanged.
   */
  pair?: string;
  /** Optional (2026-12-15, scratch paper pilot): as PickCheck's `scratch`. */
  scratch?: ScratchKindFlag;
  /** A number, or "n/d" with `frac`. */
  answer: number | string;
  picture: (mode: CheckMode) => ReactNode;
  tone?: Tone;
  /** Said after the first wrong try, e.g. "Not yet. Tap each one as you count." */
  nudge: ReactNode;
  why?: Record<number | string, ReactNode>;
  /** Said with the "show" picture, e.g. "Watch and listen: 1, 2, 3, 4, 5." */
  showText: ReactNode;
  praise: ReactNode;
  /** Optional: the Explore spot that teaches this question ("Look here" after the 2nd wrong try; "show" moves to the 3rd). */
  look?: ExploreTarget;
  /** Optional: the rest of the problem, asked after this answer is right (see above). */
  then?: TypeStep[];
  /** Optional (2026-12-05, MG6 Fractions Foundations; additive): a fraction typed in two stacked boxes; `answer` is "n/d". */
  frac?: boolean;
  /** Optional (2026-12-06, MG7 Time; additive): a clock time typed in two boxes (hour : minutes); `answer` is "h:mm". */
  time?: boolean;
  /** Optional (2026-12-05, MG6 Fractions Foundations; additive): more right answers than `answer` (the chip then shows what was typed). */
  accept?: (v: number | string) => boolean;
  onComplete?: () => void;
}) {
  const [wrong, setWrong] = useState(0);
  const [last, setLast] = useState<number | string | null>(null);
  const [done, setDone] = useState(false);
  const ptr = useCfuPointers(look ? [{ key: "q", to: look }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  // Typed: a right answer goes straight on, no replay (Mr. Lee 2026-12-08, all labs; was: replayed).
  const replay = false as boolean;
  void playOnRight;
  const boxRef = useRef<HTMLDivElement>(null);
  const follow = useFollowUps(then, tone, boxRef, onComplete);
  useCompleteWhenSettled(done, replay, boxRef, follow.start);
  const pad = useCheckScratch(`q${n}`, scratch, prompt);

  const check = (v: number | string) => {
    const ok = v === answer || !!accept?.(v);
    ptr.record(() => ok);
    pad?.mark({ step: 1, right: ok });
    if (ok) {
      if (accept) setLast(v);
      setDone(true);
    } else {
      setWrong((w) => w + 1);
      setLast(v);
    }
  };

  const mode: CheckMode = done ? "done" : wrong >= showAfter(look) ? "show" : wrong >= 1 ? "wrong" : "ask";
  const feedback = done ? praise : mode === "show" ? showText : mode === "wrong" ? (last !== null && (why[last] || oneDigitMinutes(last))) || nudge : null;
  const stepPic = follow.picture();

  const left = (
    <div className="align-stack-wrap" style={card} data-scr-q={pad?.tag}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <PictureBox scratch={pad} showKey={follow.replaying ? `replay-${follow.ringKey}` : null} boxRef={boxRef} ring={follow.started ? follow.ring : wrong > 0 && !done} ringKey={follow.started ? follow.ringKey : wrong}>
        <ReplayWaitCtx.Provider value={replayWaitFor(boxRef)}>
          <RightReplay.Provider value={follow.started ? follow.replaying : replay}>
            {stepPic ?? picture(replay && !follow.started ? "show" : mode)}
          </RightReplay.Provider>
        </ReplayWaitCtx.Provider>
      </PictureBox>
      {done ? (
        <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
          <span style={chip(true, tone)}>{frac ? fracChip(accept && last !== null ? String(last) : answer) : accept && last !== null ? last : answer}</span>
        </div>
      ) : frac ? (
        <FracBox onCheck={check} />
      ) : time ? (
        <TimeBox onCheck={check} />
      ) : pair ? (
        <PairBox sep={pair} onCheck={check} />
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
  return (
    <CheckPadKey.Provider value={pad?.key ?? null}>
      <WithColumn left={left} column={follow.column} middle={follow.middle} has={then.length > 0} tag={pad?.tag} />
    </CheckPadKey.Provider>
  );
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

// ============================================================================
// TAP TO PLACE (Mr. Lee 2026-12-04, MG5 Measurement round 1 MMC1-07; all labs).
// 2.MD.9 "make a line plot" and 2.MD.10 "draw a picture graph and a bar graph":
// the student builds it by tapping. A line plot: tap above a number to put an
// X; tap an X to take it away. A bar graph: tap a box to grow the bar to it
// (scale of 1s); tap the bar's last box to take one away. A picture graph row:
// the same, with a picture in each box (gap after 5). No number pad. Checked
// when the student taps Check.
//
//   - BuildCheck: a Check question (one at a time, Look here, show it, `then`).
//   - TapBuildInput: the board and its own Check / Done button, for a Practice
//     or Test `customStep` (Practice reports wrong tries; a Test submits what
//     was built and the engine grades it with CustomStep.grade).
// Additive: nothing above changes.
// ============================================================================

export interface TapBoardSpec {
  /** "plot": X's above numbers on a line. "bars": a bar (or a row of pictures) for each name. */
  kind: "plot" | "bars";
  /** The numbers under a line plot, or each bar's name (may be colored). */
  labels: ReactNode[];
  /** Plain words for each label (read aloud, and in feedback). Default: the label as text. */
  names?: string[];
  /** How many X's above each number / how long each bar is, when right. */
  answer: number[];
  /** How many boxes each column / row has (default: line plot 6, bars 10). */
  max?: number;
  /** Bars only: rows already drawn (shown at their answer, not tappable). */
  fixed?: boolean[];
  /** Bars only: a picture graph, one picture per box (rows of 5 with a gap). */
  icons?: string[];
  /** Bars only: each bar's color (default: violet). */
  colors?: string[];
  /** Under a line plot: what the numbers are, e.g. "pencil length (inches)". */
  axisTitle?: string;
  /**
   * Bars only, optional (2026-12-06, MG7 Time, Measurement & Data, scaled bar graphs;
   * additive): each box stands for this many, so the numbers under the bars count by it
   * (0, 5, 10 …). `answer` still counts boxes. Default 1 (unchanged).
   */
  scale?: number;
}

/** Where a built board first differs from the answer (null when it is right). */
export function tapBoardCheck(spec: TapBoardSpec, value: number[]): { ok: boolean; first: number | null; have: number; want: number } {
  const i = spec.answer.findIndex((a, k) => (value[k] ?? 0) !== a);
  if (i < 0) return { ok: true, first: null, have: 0, want: 0 };
  return { ok: false, first: i, have: value[i] ?? 0, want: spec.answer[i] };
}

/** A board's starting counts: fixed bars drawn, everything else empty. */
export const tapBoardStart = (spec: TapBoardSpec): number[] => spec.answer.map((a, i) => (spec.fixed?.[i] ? a : 0));

const nameOf = (spec: TapBoardSpec, i: number) => spec.names?.[i] ?? (typeof spec.labels[i] === "string" || typeof spec.labels[i] === "number" ? String(spec.labels[i]) : `row ${i + 1}`);

/** The short reason for the first wrong column / row (never says how many). */
export function tapBoardWhy(spec: TapBoardSpec, value: number[], thing = "cards"): string | null {
  const r = tapBoardCheck(spec, value);
  if (r.ok || r.first === null) return null;
  const nm = nameOf(spec, r.first);
  if (spec.kind === "plot")
    return r.have > r.want ? `Too many X's above ${nm}. Tap an X to take it away.` : `Look at ${nm} again. Count the ${thing} that say ${nm}.`;
  // Too short (MG5 Measurement round 2, MME2-17): a bar drawn from pictures has no number to
  // "check again", so bars say "Count again." and picture rows (drawn from bars) "Read its bar again."
  if (r.have > r.want) return `The ${nm} ${spec.icons ? "row" : "bar"} is too long. Tap its last box to take one away.`;
  return spec.icons ? `The ${nm} row is too short. Read its bar again.` : `The ${nm} bar is too short. Count again.`;
}

/**
 * tapBoardWhy with the row's name in the row's own color (MG5 Measurement round 3, MME3-05;
 * K–5): "The Green bar is too short." never prints "Green" in the red of a wrong-answer line.
 * Used by the Check (BuildCheck); Practice feedback is plain text, so it keeps tapBoardWhy.
 */
function tapBoardWhyNode(spec: TapBoardSpec, value: number[], thing = "cards"): ReactNode | null {
  const text = tapBoardWhy(spec, value, thing);
  const r = tapBoardCheck(spec, value);
  const color = r.first !== null ? spec.colors?.[r.first] : undefined;
  if (!text || r.first === null || !color) return text;
  const nm = nameOf(spec, r.first);
  const k = text.indexOf(nm);
  if (k < 0) return text;
  return (
    <>
      {text.slice(0, k)}
      <span style={{ color, fontWeight: 800 }}>{nm}</span>
      {text.slice(k + nm.length)}
    </>
  );
}

/**
 * The board never sets its column's width (MG5 Measurement round 3, MMC3-05): width 0 with
 * min-width 100% gives no min-content width to the grid / flex parents, so on a phone the page
 * stays the screen's width. FitWidth shrinks the board, but never below 60% (cells ≥ 26 px); past
 * that the board scrolls sideways inside its own box. On an iPad it is full size (44 px cells).
 */
const TAP_BOARD_FIT: React.CSSProperties = { width: 0, minWidth: "100%", overflowX: "auto" };
const TAP_BOARD_MIN_SCALE = 0.6;
const BoardFit = ({ width, height, children }: { width: number; height: number; children: ReactNode }) => (
  <div style={{ minWidth: Math.round(width * TAP_BOARD_MIN_SCALE) }}>
    <FitWidth width={width} height={height}>
      {children}
    </FitWidth>
  </div>
);

// Cells are at least 44 px on an iPad (MG5 Measurement round 2, MMC2-06).
const PLOT_CW = 50;
const PLOT_CH = 44;
const BAR_LW = 84;
const BAR_CW = 44;
const BAR_CH = 44;
const BAR_GAP5 = 10;

/**
 * The board. `value` is the count for each column / row. `ghost` draws the
 * right answer as faint outlines (the "show it" help). `ring` outlines one
 * column / row (the first wrong one, after a miss). `locked` stops taps.
 */
export function TapBoard({
  spec,
  value,
  onChange,
  ghost,
  ring,
  locked,
}: {
  spec: TapBoardSpec;
  value: number[];
  onChange?: (v: number[]) => void;
  ghost?: boolean;
  ring?: number | null;
  locked?: boolean;
}) {
  const plot = spec.kind === "plot";
  const max = spec.max ?? (plot ? 6 : 10);
  const set = (i: number, n: number) => {
    if (locked || spec.fixed?.[i] || !onChange) return;
    onChange(value.map((v, k) => (k === i ? Math.max(0, Math.min(max, n)) : v)));
  };
  const cellProps = (i: number, n: number, label: string) => ({
    role: "button" as const,
    tabIndex: locked || spec.fixed?.[i] ? -1 : 0,
    "aria-label": label,
    onClick: () => set(i, n),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        set(i, n);
      }
    },
  });
  const ringStyle = (on: boolean): React.CSSProperties => (on ? { boxShadow: `0 0 0 3px ${palette.paper}, 0 0 0 6px ${palette.c}`, borderRadius: 8 } : {});

  if (plot) {
    const W = spec.labels.length * PLOT_CW + 24;
    const H = max * PLOT_CH + 64;
    return (
      <div className="tap-board" data-tts-skip data-tap-board="plot" style={TAP_BOARD_FIT}>
        <BoardFit width={W} height={H}>
          <div style={{ position: "relative", width: W, height: H }}>
            {spec.labels.map((lab, i) => {
              const have = value[i] ?? 0;
              const want = spec.answer[i];
              const x = 12 + i * PLOT_CW;
              const nm = nameOf(spec, i);
              return (
                <div key={i} style={{ position: "absolute", left: x + 3, top: 0, width: PLOT_CW - 6, height: max * PLOT_CH, ...ringStyle(ring === i) }}>
                  {Array.from({ length: max }, (_, k) => {
                    const filled = k < have;
                    const shadow = ghost && !filled && k < want;
                    return (
                      <div
                        key={k}
                        {...cellProps(i, filled ? have - 1 : have + 1, `${nm}: ${have} ${have === 1 ? "X" : "X's"}. ${filled ? "Tap to take one away." : "Tap to put one more."}`)}
                        data-tap-cell={`${i}-${k}`}
                        style={{
                          position: "absolute",
                          left: 0,
                          bottom: k * PLOT_CH,
                          width: PLOT_CW - 6,
                          height: PLOT_CH,
                          display: "grid",
                          placeItems: "center",
                          cursor: locked ? "default" : "pointer",
                          background: k === have && !locked ? palette.grid : "transparent",
                          borderRadius: 6,
                          touchAction: "manipulation",
                          userSelect: "none",
                          fontSize: 24,
                          fontWeight: 900,
                          lineHeight: 1,
                          color: filled ? palette.a : palette.c,
                          opacity: shadow ? 0.35 : 1,
                          outline: shadow ? `2px dashed ${palette.c}` : "none",
                          outlineOffset: -4,
                        }}
                      >
                        {filled || shadow ? "✕" : ""}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            <div style={{ position: "absolute", left: 4, top: max * PLOT_CH + 4, width: W - 8, height: 3, background: palette.ink, borderRadius: 2 }} />
            {spec.labels.map((lab, i) => (
              <div key={`l${i}`} style={{ position: "absolute", left: 12 + i * PLOT_CW, top: max * PLOT_CH, width: PLOT_CW, textAlign: "center" }}>
                <div style={{ width: 2, height: 12, background: palette.ink, margin: "0 auto" }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: palette.ink }}>{lab}</div>
              </div>
            ))}
            {spec.axisTitle && (
              <div style={{ position: "absolute", left: 0, top: max * PLOT_CH + 44, width: W, textAlign: "center", fontSize: 13, fontWeight: 700, color: palette.muted }}>{spec.axisTitle}</div>
            )}
          </div>
        </BoardFit>
      </div>
    );
  }

  const pics = !!spec.icons;
  const cx = (j: number) => BAR_LW + j * BAR_CW + (pics && j >= 5 ? BAR_GAP5 : 0);
  const W = cx(max) + 16;
  const H = spec.labels.length * (BAR_CH + 8) + (pics ? 6 : 30);
  return (
    <div className="tap-board" data-tts-skip data-tap-board={pics ? "pictures" : "bars"} style={TAP_BOARD_FIT}>
      <BoardFit width={W} height={H}>
        <div style={{ position: "relative", width: W, height: H }}>
          {spec.labels.map((lab, i) => {
            const y = i * (BAR_CH + 8);
            const have = value[i] ?? 0;
            const want = spec.answer[i];
            const color = spec.colors?.[i] ?? palette.c;
            const fixed = !!spec.fixed?.[i];
            const nm = nameOf(spec, i);
            return (
              <div key={i}>
                {/* Round 3 (MG5 Measurement): the label ends 10 px before the ring's 6 px outline, so the ring never covers it. */}
                <div style={{ position: "absolute", left: 0, top: y, width: BAR_LW - 14, height: BAR_CH, display: "flex", alignItems: "center", justifyContent: "flex-end", fontSize: 15, fontWeight: 800 }}>{lab}</div>
                <div style={{ position: "absolute", left: BAR_LW - 4, top: y - 3, width: cx(max) - BAR_LW + 8, height: BAR_CH + 6, ...ringStyle(ring === i) }} />
                {Array.from({ length: max }, (_, j) => {
                  const filled = j < have;
                  const shadow = ghost && !filled && j < want;
                  const tapTo = filled && j === have - 1 ? have - 1 : j + 1;
                  return (
                    <div
                      key={j}
                      {...cellProps(
                        i,
                        tapTo,
                        pics
                          ? filled && j === have - 1
                            ? `Take a picture away from the ${nm} row`
                            : `Put ${j + 1} ${j === 0 ? "picture" : "pictures"} in the ${nm} row`
                          : filled && j === have - 1
                            ? `Take a box away from the ${nm} bar`
                            : `Make the ${nm} bar ${(j + 1) * (spec.scale ?? 1)} long`
                      )}
                      data-tap-cell={`${i}-${j}`}
                      style={{
                        position: "absolute",
                        left: cx(j),
                        top: y,
                        width: BAR_CW,
                        height: BAR_CH,
                        boxSizing: "border-box",
                        display: "grid",
                        placeItems: "center",
                        cursor: locked || fixed ? "default" : "pointer",
                        touchAction: "manipulation",
                        userSelect: "none",
                        fontSize: 20,
                        lineHeight: 1,
                        background: filled && !pics ? color : "transparent",
                        // Longhand only (React warns when border and borderWidth mix, MMC2-06).
                        borderStyle: filled && !pics ? "solid" : "dashed",
                        borderColor: filled && !pics ? "rgba(0,0,0,.2)" : shadow ? palette.c : palette.line,
                        borderWidth: shadow ? 2 : 1,
                        opacity: shadow ? 0.6 : 1,
                        borderRadius: pics ? 6 : 0,
                      }}
                    >
                      {pics && (filled || shadow) ? <span style={{ opacity: filled ? 1 : 0.4 }}>{spec.icons![i]}</span> : null}
                    </div>
                  );
                })}
              </div>
            );
          })}
          {!pics &&
            Array.from({ length: max + 1 }, (_, j) => (
              <div key={`ax${j}`} style={{ position: "absolute", left: cx(j) - 12, top: spec.labels.length * (BAR_CH + 8) + 2, width: 24, textAlign: "center", fontSize: 13, fontWeight: 700, color: palette.ink }}>
                {j * (spec.scale ?? 1)}
              </div>
            ))}
        </div>
      </BoardFit>
    </div>
  );
}

/**
 * A Check question built by tapping (see TAP TO PLACE above). `picture` (the
 * cards, the votes) sits above the board. A wrong Check rings the first wrong
 * column / row and says why (`why`, or the board's own short reason). With
 * `look`: the 2nd miss points at Explore, the 3rd shows the right answer as
 * faint outlines to copy ("show it"). Without `look`, the 2nd miss shows it.
 * `then`: typed follow-up steps on the right, as on TypeCheck.
 */
export function BuildCheck({
  n,
  prompt,
  picture,
  spec,
  thing,
  nudge,
  why,
  showText,
  praise,
  look,
  then = [],
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  picture?: ReactNode;
  spec: TapBoardSpec;
  /** What the student counts for a line plot ("cards", "pencils"), for the reason line. */
  thing?: string;
  nudge: ReactNode;
  /** Optional reason for the built board (return null for the default). */
  why?: (value: number[]) => ReactNode | null;
  showText: ReactNode;
  praise: ReactNode;
  look?: ExploreTarget;
  then?: TypeStep[];
  onComplete?: () => void;
}) {
  const [value, setValue] = useState<number[]>(() => tapBoardStart(spec));
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);
  const [fb, setFb] = useState<ReactNode>(null);
  const [ring, setRing] = useState<number | null>(null);
  const ptr = useCfuPointers(look ? [{ key: "q", to: look }] : [], { done, early: true });
  const boxRef = useRef<HTMLDivElement>(null);
  const follow = useFollowUps(then, "b", boxRef, onComplete);
  useCompleteWhenSettled(done, false, boxRef, follow.start);
  const showing = !done && wrong >= showAfter(look);
  const stepPic = follow.picture();
  const changed = value.some((v, i) => v !== tapBoardStart(spec)[i]);

  const check = () => {
    const r = tapBoardCheck(spec, value);
    ptr.record(() => r.ok);
    if (r.ok) {
      setDone(true);
      setRing(null);
      setFb(null);
      return;
    }
    setWrong((w) => w + 1);
    setRing(r.first);
    setFb(why?.(value) ?? tapBoardWhyNode(spec, value, thing) ?? nudge);
  };
  const feedback = done ? praise : showing ? (
    <>
      {fb && <>{fb} </>}
      {showText}
    </>
  ) : (
    fb
  );

  const left = (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      {(picture || stepPic) && (
        <PictureBox boxRef={boxRef} ring={follow.started ? follow.ring : false} ringKey={follow.started ? follow.ringKey : 0}>
          {stepPic ?? picture}
        </PictureBox>
      )}
      <div style={{ width: "100%", maxWidth: 560 }}>
        <TapBoard
          spec={spec}
          value={done ? spec.answer : value}
          onChange={(v) => {
            setValue(v);
            setRing(null);
          }}
          ghost={showing}
          ring={done ? null : ring}
          locked={done}
        />
      </div>
      {!done && (
        <div className="control-row">
          <button className="btn primary" type="button" disabled={!changed} onClick={check}>
            Check
          </button>
        </div>
      )}
      {feedback && (
        <ReadAloud as="p" className={`feedback ${done ? "good" : showing ? "" : "bad"}`} role="alert" autoPlayKey={`build|${done}|${showing}|${wrong}`}>
          {feedback}
        </ReadAloud>
      )}
      <StuckBox {...ptr} early />
    </div>
  );
  return <WithColumn left={left} column={follow.column} middle={follow.middle} has={then.length > 0} />;
}

// ===========================================================================
// WRITE THE EQUATION (MG7 Division Unit 5, Mr. Lee 2026-12-09)
// ===========================================================================

const EQ_SIGNS = ["+", "−", "×", "÷"];

/**
 * A Check question that writes a two-step story's WHOLE equation in one go, on
 * one line: type the three numbers, tap the two signs ("3 × 5 − 9 = n"). A
 * wrong Check marks each part green or red and says why (`why`, else `nudge`);
 * `hintFirst`: the 1st miss also writes the first number and sign in for the
 * student ("3 ×", given and locked). With `look`, the 2nd miss points at
 * Explore and the 3rd shows the equation; without it the 2nd shows it.
 * `then`: typed follow-ups on the right (find the letter), as on TypeCheck.
 */
export function EquationCheck({
  n,
  prompt,
  picture,
  nums,
  ops,
  letter,
  nudge,
  why,
  hintFirst,
  showText,
  praise,
  look,
  then = [],
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  picture?: ReactNode;
  nums: [number, number, number];
  ops: [string, string];
  letter: string;
  nudge: ReactNode;
  /** A reason for what was written: the numbers (null if not typed) and the signs (null if not picked). */
  why?: (w: { nums: (number | null)[]; ops: (string | null)[] }) => ReactNode | null;
  hintFirst?: boolean;
  showText: ReactNode;
  praise: ReactNode;
  look?: ExploreTarget;
  then?: TypeStep[];
  onComplete?: () => void;
}) {
  // [number, sign, number, sign, number]; a sign is its index in EQ_SIGNS.
  const right = [String(nums[0]), String(EQ_SIGNS.indexOf(ops[0])), String(nums[1]), String(EQ_SIGNS.indexOf(ops[1])), String(nums[2])];
  const [vals, setVals] = useState<string[]>(["", "", "", "", ""]);
  const [wrong, setWrong] = useState(0);
  const [marked, setMarked] = useState(false);
  const [done, setDone] = useState(false);
  const [fb, setFb] = useState<ReactNode>(null);
  const ptr = useCfuPointers(look ? [{ key: "q", to: look }] : [], { done, early: false });
  const boxRef = useRef<HTMLDivElement>(null);
  const follow = useFollowUps(then, "c", boxRef, onComplete);
  useCompleteWhenSettled(done, false, boxRef, follow.start);
  const showing = !done && wrong >= showAfter(look);
  const given = (i: number) => !!hintFirst && wrong >= 1 && i <= 1;
  const stepPic = follow.picture();
  const shown = done || showing ? right : vals;

  const check = () => {
    const ok = vals.every((v, i) => v.trim() === right[i]);
    ptr.record(() => ok);
    if (ok) {
      setDone(true);
      setMarked(false);
      setFb(null);
      return;
    }
    const read = {
      nums: [vals[0], vals[2], vals[4]].map((v) => (/^\d+$/.test(v.trim()) ? Number(v) : null)),
      ops: [vals[1], vals[3]].map((v) => EQ_SIGNS[Number(v)] ?? null),
    };
    setFb(why?.(read) ?? nudge);
    setMarked(true);
    setWrong((w) => w + 1);
    if (hintFirst) setVals((v) => [right[0], right[1], v[2], v[3], v[4]]);
  };
  const set = (i: number, v: string) => {
    setVals((all) => all.map((x, k) => (k === i ? v : x)));
    setMarked(false);
  };
  const border = (i: number): React.CSSProperties | undefined =>
    marked && !done && !given(i) ? { borderColor: vals[i] === right[i] ? palette.good : palette.bad, borderWidth: 3 } : undefined;
  const numBox = (i: number, name: string) => (
    <input
      className={`answer eq-build-num${given(i) || done || showing ? " given" : ""}`}
      inputMode="numeric"
      autoComplete="off"
      aria-label={name}
      style={border(i)}
      value={shown[i]}
      readOnly={done || showing || given(i)}
      onChange={(e) => set(i, e.target.value.replace(/[^0-9]/g, ""))}
      onKeyDown={(e) => {
        if (e.key === "Enter" && vals.every((v) => v !== "")) check();
      }}
    />
  );
  const signBox = (i: number, name: string) => <SignPick aria-label={name} choices={EQ_SIGNS} value={shown[i]} style={border(i)} locked={done || showing || given(i)} onChange={(v) => set(i, v)} />;
  const feedback = done ? praise : showing ? (
    <>
      {fb && <>{fb} </>}
      {showText}
    </>
  ) : (
    fb
  );

  const left = (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      {(picture || stepPic) && (
        <PictureBox boxRef={boxRef} ring={follow.started ? follow.ring : false} ringKey={follow.started ? follow.ringKey : 0}>
          {stepPic ?? picture}
        </PictureBox>
      )}
      <div className="answer-row eq-build">
        {numBox(0, "First number")}
        {signBox(1, "First sign")}
        {numBox(2, "Second number")}
        {signBox(3, "Second sign")}
        {numBox(4, "Third number")}
        <span className="eq-build-text">= {letter}</span>
      </div>
      {!done && !showing && (
        <div className="control-row">
          <button className="btn primary" type="button" disabled={vals.some((v) => v === "")} onClick={check}>
            Check
          </button>
        </div>
      )}
      {showing && (
        <div className="control-row">
          <button className="btn primary" type="button" onClick={() => setDone(true)}>
            Got it
          </button>
        </div>
      )}
      {feedback && (
        <ReadAloud as="p" className={`feedback ${done ? "good" : showing ? "" : "bad"}`} role="alert" autoPlayKey={`eq|${done}|${showing}|${wrong}`}>
          {feedback}
        </ReadAloud>
      )}
      <StuckBox {...ptr} />
    </div>
  );
  return <WithColumn left={left} column={follow.column} middle={follow.middle} has={then.length > 0} />;
}

/** A board's counts as one input string ("0,2,3"), for a Test custom step. */
export const tapBoardText = (v: number[]) => v.join(",");
export const tapBoardParse = (raw: string | undefined, n: number): number[] => {
  const parts = (raw ?? "").split(",").map((x) => Number(x) || 0);
  return Array.from({ length: n }, (_, i) => parts[i] ?? 0);
};

/**
 * The board with its own button, for a `customStep` (Practice or a Unit Test).
 * Practice (`test` off): a wrong Check calls `onWrong(reason)` and rings the
 * first wrong column; a right one calls `onDone`. A Test (`test` on): no
 * feedback, "Done" hands the board to `onDone([counts])` and the engine grades
 * it (CustomStep.grade = `tapBoardGrade(spec)`).
 * `start`: the board last handed to `onDone` (CustomStep.render's `prev[0]`), so
 * a Test's "Previous question" shows what the student built (MMC2-04).
 */
export function TapBuildInput({
  spec,
  test,
  thing,
  start,
  onDone,
  onWrong,
  onEdit,
}: {
  spec: TapBoardSpec;
  test?: boolean;
  thing?: string;
  start?: string;
  onDone: (inputs?: string[]) => void;
  onWrong?: (reason?: string) => void;
  onEdit?: () => void;
}) {
  const [value, setValue] = useState<number[]>(() => {
    const base = tapBoardStart(spec);
    if (!start || !/^\d+(,\d+)*$/.test(start)) return base;
    // Fixed bars stay as drawn; the rest come back as the student left them.
    return tapBoardParse(start, spec.answer.length).map((v, i) => (spec.fixed?.[i] ? base[i] : v));
  });
  const [ring, setRing] = useState<number | null>(null);
  const changed = value.some((v, i) => v !== tapBoardStart(spec)[i]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 560 }}>
      <TapBoard
        spec={spec}
        value={value}
        ring={ring}
        onChange={(v) => {
          setValue(v);
          setRing(null);
          onEdit?.();
        }}
      />
      <div className="control-row">
        <button
          className="btn primary"
          type="button"
          disabled={!changed}
          onClick={() => {
            if (test) return onDone([tapBoardText(value)]);
            const r = tapBoardCheck(spec, value);
            if (r.ok) return onDone([tapBoardText(value)]);
            setRing(r.first);
            onWrong?.(tapBoardWhy(spec, value, thing) ?? undefined);
          }}
        >
          {test ? "Done" : "Check"}
        </button>
      </div>
    </div>
  );
}

/** CustomStep.grade for a board (see TapBuildInput). */
export const tapBoardGrade = (spec: TapBoardSpec) => (inputs: string[]) => tapBoardCheck(spec, tapBoardParse(inputs[0], spec.answer.length)).ok;
