import { createContext, useState, type ReactNode } from "react";
import { nodeText } from "../../shared/engine/noRepeat";
import { Still, checkPic as sharedCheckPic, planVisual as sharedPlanVisual, showMs, type Frame, type PicPlan } from "../../shared/anim/StepCheck";
import { shuffle } from "../../shared/lib/math";
import type { ChoiceStep, NumberStep, SentenceBlank, SentenceStep, Step, TestQuestion } from "../../shared/engine/types";

/*
 * MG7 Division & Word Problems: small builders the unit files share (2026-12-06).
 * Plain steps and pictures; no unit logic. Same shapes as MG7 Multiplication's
 * mfKit.tsx (a lab-local copy for now: that lab's review fixer is editing its kit
 * while this lab is built; both can move to shared/ together later).
 */

/**
 * Round 1 (C1-18, lead's call): true once a unit's Check has been passed before
 * (the shell provides it). A re-check (Division Facts, reintroEverySolved) then
 * draws fresh numbers for the same Check kinds instead of repeating them.
 */
export const Recheck = createContext(false);

/** A `why` table without clashing keys: the first reason for a value wins; never the answer itself. */
export function whyOf(answer: number, rows: [number, ReactNode][]): Record<number, ReactNode> {
  const out: Record<number, ReactNode> = {};
  for (const [k, v] of rows) if (k !== answer && !(k in out)) out[k] = v;
  return out;
}

/** Yes / No buttons for a Check (two-button rule: a wrong tap keeps the question). */
export const YN = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/**
 * Round 3 (C3-37, lead's call; this lab only, the shared player is unchanged):
 * the step player draws a show-it's FIRST frame already finished, so a plan
 * that starts on its action frame shows the action done (a one-frame plan is a
 * still). Every Show me, Check show-it and Yes / No wrong-tap replay here starts
 * one frame earlier: the picture just before the action (normally the step's
 * ask frame). A plan that already starts on its ask frame and moves on from it
 * keeps its start. Frame 0 has nothing before it.
 */
export function lead(p: PicPlan): PicPlan {
  if (p.from === p.ask && p.to > p.from) return p;
  return p.from > 0 ? { ...p, from: p.from - 1 } : p;
}

/** The shared Check picture, started one frame before its action (C3-37). */
export const checkPic = (frames: Frame[], p: PicPlan, o?: Parameters<typeof sharedCheckPic>[2]) => sharedCheckPic(frames, lead(p), o);

/** The shared Practice picture, each step's Show me started one frame before its action (C3-37). */
export const planVisual = (frames: Frame[], plan: PicPlan[], o?: Parameters<typeof sharedPlanVisual>[2]) => sharedPlanVisual(frames, plan.map(lead), o);

/** Hold each step's "Got it" until its Show me has played (from the same start as `lead`). */
export const hold = (steps: Step[], frames: Frame[], plan: PicPlan[]) =>
  steps.forEach((st, i) => {
    if (!plan[i] || st.kind === "custom") return;
    const p = lead(plan[i]);
    st.showMeHoldMs = showMs(p.frames ?? frames, p.from, p.to);
  });

/** A typed step. */
export function num(prompt: ReactNode, answer: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; tone?: "a" | "b" | "c"; diagnose?: (v: number) => string | null; suffix?: string }): NumberStep {
  return { kind: "number", prompt, answer, hint: o.hint, explain: o.explain, showMe: o.showMe, tone: o.tone ?? "c", diagnose: o.diagnose, suffix: o.suffix };
}

/** A Yes / No step, Yes first. A right No is praised "Right! …" (explain). */
export function yesNo(prompt: ReactNode, yes: boolean, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): ChoiceStep {
  return { kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: o.hint, explain: o.explain, showMe: o.showMe };
}

/** Pick one; the choices are shuffled (duplicates dropped). */
export function pickStep(prompt: ReactNode, right: string, wrong: string[], o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): ChoiceStep {
  const all = shuffle([right, ...wrong.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: o.hint, explain: o.explain, showMe: o.showMe };
}

/** The sign buttons of a "write the equation" step, always in this order. */
export const SIGNS = ["+", "−", "×", "÷"];

/** What a student wrote in a "write the equation" step: three numbers and two signs (null when unreadable). */
export interface WrittenEq {
  nums: (number | null)[];
  ops: (string | null)[];
}

/**
 * Write the equation (Mr. Lee 2026-12-08, rule page B2; grades 3 and up): the
 * student types the three numbers and taps the two signs of a two-step story's
 * equation, "☐ ☐ ☐ ☐ ☐ = n". A shared `sentence` step: tap buttons for the signs
 * (`checkEach`, so a wrong Check shows which part is wrong and counts as a
 * pick). Graded part by part, so the groups come first ("6 packs of 9" is
 * 6 × 9), as in every "Which equation" choice of this lab. `diagnose` names a
 * known mistake; null falls back to the engine's "check each one".
 */
export function writeEq(
  prompt: ReactNode,
  nums: [number, number, number],
  ops: [string, string],
  letter: string,
  o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; diagnose?: (w: WrittenEq) => string | null }
): SentenceStep {
  const sign = (op: string): SentenceBlank => ({ kind: "select", choices: SIGNS, correct: SIGNS.indexOf(op) });
  const n = (v: number): SentenceBlank => ({ kind: "number", answer: v });
  const read = (vals: string[]): WrittenEq => ({
    nums: [vals[0], vals[2], vals[4]].map((v) => (/^\s*\d+\s*$/.test(v ?? "") ? Number(v) : null)),
    ops: [vals[1], vals[3]].map((v) => SIGNS[Number(v)] ?? null),
  });
  return {
    kind: "sentence",
    prompt,
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    // The spaces read the finished equation as "6 × 9 − 21 = n" (answer chip, Test review).
    parts: ["", " ", " "],
    blanks: [n(nums[0]), sign(ops[0])],
    more: [
      { blank: n(nums[1]), after: " " },
      { blank: sign(ops[1]), after: " " },
      { blank: n(nums[2]), after: letter ? ` = ${letter}` : "" },
    ],
    checkEach: true,
    diagnose: o.diagnose ? (vals) => o.diagnose!(read(vals)) : undefined,
  };
}

/** A still picture (unit previews, Test pictures). */
export const still = (frames: Frame[], k: number, label: string) => <Still frames={frames} k={k} label={label} />;

/** Explore: the Watch (and anything after it), then the Check for Understanding (required on the first visit). */
export function ExploreWith({ watch, check, onIntroDone }: { watch: ReactNode; check: (onComplete?: () => void) => ReactNode; onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {watch}
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && check(onIntroDone)}
    </div>
  );
}

/**
 * No question twice in one Test sitting: never the same words (with or
 * without a picture) and the same follow-up.
 */
export function distinctQ(gens: (() => TestQuestion[])[]): (() => TestQuestion[])[] {
  let used = new Set<string>();
  const key = (q: TestQuestion) => `${nodeText(q.step.prompt)}|${q.followUp ? nodeText(q.followUp.prompt) : ""}`;
  return gens.map((g, i) => () => {
    if (i === 0) used = new Set();
    let qs = g();
    for (let k = 0; k < 40 && qs.some((q) => used.has(key(q))); k++) qs = g();
    qs.forEach((q) => used.add(key(q)));
    return qs;
  });
}

/**
 * Round 2 (E2-28): a story, then its step on a line of its own ("Step 1: …").
 * The space keeps the two parts apart for the voice and for `nodeText`.
 */
export const twoLine = (story: ReactNode, step: ReactNode) => (
  <>
    {story}{" "}
    <span style={{ display: "block", marginTop: 6 }}>{step}</span>
  </>
);

/** Test steps: plain words, no hints (a Test gives no help). */
export const tn = (prompt: ReactNode, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
export const tyn = (prompt: ReactNode, yes: boolean, explain: string): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain });
export const tch = (prompt: ReactNode, right: string, wrong: string[], explain: string): Step => {
  const all = shuffle([right, ...wrong.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};
