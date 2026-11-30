import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { numberPadProps, useEarlyLearner } from "../engine/audience";
import { InlineNumberPad } from "./NumberPad";
import { ReadAloud } from "../tts/ReadAloud";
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

export function QuestionHead({ n, children }: { n: number; children: ReactNode }) {
  return (
    <ReadAloud as="p" style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>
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
  why: Record<string, string>;
  showText: string;
  praise: string;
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
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  /** Optional: a question about numerals alone can leave it out until "show". */
  picture?: ReactNode;
  showPicture: ReactNode;
  options: { id: string; label: ReactNode }[];
  answer: string;
  /** Short reason for each wrong choice, by id. */
  why: Record<string, string>;
  /** What the student hears with `showPicture`, e.g. "Watch and listen: 49, 50." */
  showText: string;
  praise: string;
  /** Optional: the Explore spot that teaches this question ("Look here" after the 2nd wrong pick). */
  look?: ExploreTarget;
  /** Optional (needs `look`): the question that replaces this one after its first wrong pick. */
  twin?: PickTwin;
  onComplete?: () => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  // Twin mode: the first question's wrong pick (then the twin is on screen).
  const [firstWrong, setFirstWrong] = useState<string | null>(null);
  // Twin only: the twin's prompt, read after the swap without the question number "2." (MG2 review E3-54).
  const headRef = useRef<HTMLSpanElement>(null);
  const twinOn = !!(twin && look);
  const onTwin = twinOn && firstWrong !== null;
  const q = onTwin && twin ? twin : { prompt, picture, showPicture, options, answer, why, showText, praise };
  const done = picked.includes(q.answer);
  const wrong = (firstWrong !== null ? 1 : 0) + picked.filter((p) => p !== q.answer).length;
  const last = picked[picked.length - 1];
  const ptr = useCfuPointers(look ? [{ key: "q", to: look }] : [], { done, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const sawShow = wrong >= showAfter(look);
  const replay = done && playOnRight && !sawShow;
  const boxRef = useRef<HTMLDivElement>(null);
  useCompleteWhenSettled(done, replay, boxRef, onComplete);

  const showing = !done && sawShow;
  // Right after the swap, the first question's reason is said, then the twin question.
  const feedback = done ? q.praise : showing ? q.showText : last ? q.why[last] : onTwin && firstWrong ? why[firstWrong] : null;
  // With a "Look here" pointer (and so on the twin), a tried button stays live and
  // undimmed until "show it": the 2nd-miss pointer comes while real choices are
  // left, and the 3rd miss can reach the worked picture (MG2 review C3-01, user
  // decision). Without `look` a tried button locks at once, as before (MK1-MK4).
  const lockTried = !look || showing;

  const head = <QuestionHead n={n}>{twinOn ? <span ref={headRef}>{q.prompt}</span> : q.prompt}</QuestionHead>;
  return (
    <div className="align-stack-wrap" style={card}>
      {head}
      {(showing || replay || q.picture) && (
        <PictureBox boxRef={boxRef} ring={(!!last || onTwin) && !done} ringKey={picked.length + (firstWrong !== null ? 1 : 0)}>
          {showing || (done && playOnRight && sawShow) || replay ? q.showPicture : q.picture}
        </PictureBox>
      )}
      <div
        className="choices"
        role="group"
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
          autoPlayKey={`${feedback}|${picked.length + (firstWrong !== null ? 1 : 0)}`}
          alsoRead={onTwin && picked.length === 0 ? [headRef] : undefined}
        >
          {feedback}
        </ReadAloud>
      )}
      <StuckBox {...ptr} early />
    </div>
  );
}

/** What a TypeCheck / PickCheck picture should show right now. */
export type CheckMode = "ask" | "wrong" | "show" | "done";

/** One follow-up step of a TypeCheck (`then`): the same fields as the first question. */
export interface TypeStep {
  prompt: ReactNode;
  answer: number;
  /** The picture while this step is asked (modes as for the first question). Omit to keep the last one. */
  picture?: (mode: CheckMode) => ReactNode;
  tone?: Tone;
  nudge: string;
  why?: Record<number, string>;
  showText: string;
  praise: string;
}

/** The typing box (number pad for early learners, else a Check button). */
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
          maxLength={3}
          onChange={(e) => /^\d{0,3}$/.test(e.target.value) && setValue(e.target.value)}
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
 * moves on with each step. The question counts as answered after the last step.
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
  nudge: string;
  why?: Record<number, string>;
  /** Said with the "show" picture, e.g. "Watch and listen: 1, 2, 3, 4, 5." */
  showText: string;
  praise: string;
  /** Optional: the Explore spot that teaches this question ("Look here" after the 2nd wrong try; "show" moves to the 3rd). */
  look?: ExploreTarget;
  /** Optional: the rest of the problem, asked after this answer is right. */
  then?: TypeStep[];
  onComplete?: () => void;
}) {
  const steps: TypeStep[] = [{ prompt, answer, picture, tone, nudge, why, showText, praise }, ...then];
  // `at`: the step being asked (steps.length once all are answered). `open`: steps shown so far.
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(1);
  const [wrong, setWrong] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  const [watched, setWatched] = useState<boolean[]>([]);
  const firstDone = at >= 1;
  const allDone = at >= steps.length;
  const ptr = useCfuPointers(look ? [{ key: "q", to: look }] : [], { done: firstDone, early: true });
  const playOnRight = useContext(PlayShowOnRight);
  const boxRef = useRef<HTMLDivElement>(null);

  // The step just answered (if any) plays its "show it" once on a right answer.
  const justDone = at - 1;
  const after = (k: number) => (k === 0 ? showAfter(look) : 2);
  const replay = at >= 1 && at === open && playOnRight && !watched[justDone];
  // The next step opens (or the whole question completes) once the picture settles.
  const advanced = at >= 1 && at === open;
  useCompleteWhenSettled(advanced, replay, boxRef, () => {
    if (at < steps.length) setOpen(at + 1);
    else onComplete?.();
  });
  // While waiting to open the next step, nothing new is typed.
  const active = !allDone && at < open;
  const cur = steps[Math.min(at, steps.length - 1)];

  const check = (v: number) => {
    if (at === 0) ptr.record(() => v === cur.answer);
    if (v === cur.answer) {
      setWatched((w) => {
        const c = [...w];
        c[at] = wrong >= after(at);
        return c;
      });
      setAt(at + 1);
      setWrong(0);
      setLast(null);
    } else {
      setWrong((w) => w + 1);
      setLast(v);
    }
  };

  const modeOf = (k: number): CheckMode => (k < at ? "done" : wrong >= after(k) ? "show" : wrong >= 1 ? "wrong" : "ask");
  // The picture: the newest open step that has its own picture.
  const shownStep = replay ? justDone : Math.min(at, open - 1, steps.length - 1);
  let picStep = shownStep;
  while (picStep > 0 && !steps[picStep].picture) picStep -= 1;
  const picMode: CheckMode = replay ? "show" : picStep === shownStep ? modeOf(shownStep) : "done";
  const pic = steps[picStep].picture!;

  const feedbackOf = (k: number): string | null => {
    if (k < at) return steps[k].praise;
    if (k !== at || !active) return null;
    const m = modeOf(k);
    return m === "show" ? steps[k].showText : m === "wrong" ? (last !== null && steps[k].why?.[last]) || steps[k].nudge : null;
  };
  const stepBody = (k: number, head: ReactNode) => {
    const s = steps[k];
    const fb = feedbackOf(k);
    const done = k < at;
    return (
      <div key={k} style={card}>
        {head}
        {done ? <span style={chip(true, s.tone ?? tone)}>{s.answer}</span> : k === at && active && <TypeBox key={k} tone={s.tone ?? tone} onCheck={check} />}
        {fb && (
          <ReadAloud as="p" className={`feedback ${done ? "good" : modeOf(k) === "show" ? "" : "bad"}`} role="alert" autoPlayKey={`${k}|${fb}|${wrong}`}>
            {fb}
          </ReadAloud>
        )}
      </div>
    );
  };

  const left = (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <PictureBox boxRef={boxRef} ring={wrong > 0 && !allDone && at < open} ringKey={wrong + at * 100}>
        {pic(picMode)}
      </PictureBox>
      {stepBody(0, null)}
      <StuckBox {...ptr} early />
    </div>
  );
  if (then.length === 0) return left;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <div style={{ flex: "1 1 420px", minWidth: 0 }}>{left}</div>
      {open > 1 && (
        <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 18 }}>
          {steps.slice(1, open).map((s, i) =>
            stepBody(
              i + 1,
              <ReadAloud as="p" style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
                {s.prompt}
              </ReadAloud>,
            ),
          )}
        </div>
      )}
    </div>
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

  return (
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
  );
}
