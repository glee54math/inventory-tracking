import { isValidElement, useState, type ReactNode } from "react";
import { nodeText } from "../../shared/engine/noRepeat";
import { Still, checkPic as sharedCheckPic, planVisual as sharedPlanVisual, showMs, type Frame, type PicPlan } from "../../shared/anim/StepCheck";
import type { ChoiceStep, NumberStep, Step, TestQuestion } from "../../shared/engine/types";

/*
 * MG7 Multiplication Foundations, Units 1–5: small builders the unit files share
 * (2026-12-06). Plain steps and pictures; no unit logic.
 */

/** Yes / No buttons for a Check (two-button rule: a wrong tap keeps the question). */
export const YN = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/**
 * Round 3 (lead's add, from Division round 3 C3-37): the step player draws a Show me's first frame
 * at once, so a plan that starts ON its action frame opens with the action already done (a
 * one-frame Show me is only a still). Every plan here starts one frame earlier, at the frame
 * before the action (the step's ask frame, or the frame just before `from` when that comes
 * after the ask frame). A plan that starts at or before its ask frame is unchanged.
 */
export const leadIn = (p: PicPlan): PicPlan => (p.from > p.ask ? { ...p, from: Math.max(p.ask, p.from - 1) } : p);

/** The shared `checkPic`, with every plan started at the frame before its action (leadIn). */
export const checkPic = (frames: Frame[], p: PicPlan, o?: Parameters<typeof sharedCheckPic>[2]) => sharedCheckPic(frames, leadIn(p), o);

/** The shared `planVisual`, with every plan started at the frame before its action (leadIn). */
export const planVisual = (frames: Frame[], plan: PicPlan[], o?: Parameters<typeof sharedPlanVisual>[2]) => sharedPlanVisual(frames, plan.map(leadIn), o);

/** Hold each step's "Got it" until its Show me has played. */
export const hold = (steps: Step[], frames: Frame[], plan: PicPlan[]) =>
  steps.forEach((st, i) => {
    const p = plan[i] && leadIn(plan[i]);
    if (p && st.kind !== "custom") st.showMeHoldMs = showMs(p.frames ?? frames, p.from, p.to);
  });

/** A typed step. */
export function num(prompt: ReactNode, answer: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; tone?: "a" | "b" | "c"; diagnose?: (v: number) => string | null; suffix?: string }): NumberStep {
  return { kind: "number", prompt, answer, hint: o.hint, explain: o.explain, showMe: o.showMe, tone: o.tone ?? "c", diagnose: o.diagnose, suffix: o.suffix };
}

/** A Yes / No step, Yes first. A right No is praised "Right! …" (explain). */
export function yesNo(prompt: ReactNode, yes: boolean, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): ChoiceStep {
  return { kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: o.hint, explain: o.explain, showMe: o.showMe };
}

/** Pick one (the order is shuffled by the caller when it should not be fixed). */
export function pickStep(prompt: ReactNode, choices: string[], correct: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode }): ChoiceStep {
  return { kind: "choice", prompt, choices, correct, hint: o.hint, explain: o.explain, showMe: o.showMe };
}

/**
 * A still picture (unit previews, Test pictures). `id` tells two pictures apart
 * for the no-repeat checks (round 1, C1-05: the screen-reader `label` is now
 * neutral, "Bags of dots", so it no longer carries the numbers).
 */
function Pic({ frames, k, label }: { frames: Frame[]; k: number; label: string; id?: string }) {
  return <Still frames={frames} k={k} label={label} />;
}
export const still = (frames: Frame[], k: number, label: string, id?: string) => <Pic frames={frames} k={k} label={label} id={id ?? label} />;

/** Explore: the Watch, then the Check for Understanding (required on the first visit). */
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

/** A name for a story (never the student's). */
export const NAMES = ["Ana", "Ben", "Kim", "Leo", "Mia", "Sam", "Jo", "Kai", "Ella", "Max"];

/** The words of a question (both parts). */
const qText = (q: TestQuestion) => `${nodeText(q.step.prompt)} ${q.followUp ? nodeText(q.followUp.prompt) : ""}`;
const pairKey = (x: number, y: number) => `${Math.min(x, y)}x${Math.max(x, y)}`;

/** Facts a question prints with their answer: "5 × 6 = 30", "5 × 6 is 30" (order-free keys). */
export function printedFacts(q: TestQuestion): Set<string> {
  const out = new Set<string>();
  for (const m of qText(q).matchAll(/(\d+) × (\d+) (?:=|is) (\d+)(?![\d])/g)) if (Number(m[1]) * Number(m[2]) === Number(m[3])) out.add(pairKey(Number(m[1]), Number(m[2])));
  return out;
}

/** Facts a question asks for: a typed step whose answer is the product of an "a × b" in its words (order-free keys). */
export function askedFacts(q: TestQuestion): Set<string> {
  const out = new Set<string>();
  for (const s of [q.step, q.followUp]) {
    if (!s || s.kind !== "number") continue;
    const words = s === q.followUp ? `${nodeText(q.step.prompt)} ${nodeText(s.prompt)}` : nodeText(s.prompt);
    for (const m of words.matchAll(/(\d+) × (\d+)/g)) if (Number(m[1]) * Number(m[2]) === s.answer) out.add(pairKey(Number(m[1]), Number(m[2])));
  }
  return out;
}

/** The factor pairs a question uses (its words: "G × N", "G groups of N", "G bags. N in each"; or its picture's id "G×N"). */
function factorPairs(q: TestQuestion): Set<string> {
  const out = new Set<string>();
  const words = qText(q);
  for (const re of [/(\d+) × (\d+)/g, /(\d+) (?:groups|bags|rows) of (\d+)/g, /(\d+) bags\. (\d+) in each/g]) for (const m of words.matchAll(re)) out.add(pairKey(Number(m[1]), Number(m[2])));
  const id = isValidElement(q.visual) ? String((q.visual.props as { id?: string }).id ?? "") : "";
  for (const m of id.matchAll(/(\d+)×(\d+)/g)) out.add(pairKey(Number(m[1]), Number(m[2])));
  return out;
}

/**
 * One Test sitting's record, for the giveaway check (round 1, C1-02): no
 * question prints, as "a × b = T", a product that another question of the
 * sitting asks (the student can go back and forth between questions).
 */
export interface Sitting {
  asked: Set<string>;
  printed: Set<string>;
  pairs: Set<string>;
}
export const newSitting = (): Sitting => ({ asked: new Set(), printed: new Set(), pairs: new Set() });
export function clashes(qs: TestQuestion[], s: Sitting, o: { pairs?: boolean } = {}): boolean {
  for (const q of qs) {
    for (const f of printedFacts(q)) if (s.asked.has(f)) return true;
    for (const f of askedFacts(q)) if (s.printed.has(f)) return true;
    if (o.pairs) for (const f of factorPairs(q)) if (s.pairs.has(f)) return true;
  }
  return false;
}
export function record(qs: TestQuestion[], s: Sitting) {
  for (const q of qs) {
    printedFacts(q).forEach((f) => s.printed.add(f));
    askedFacts(q).forEach((f) => s.asked.add(f));
    factorPairs(q).forEach((f) => s.pairs.add(f));
  }
}

/**
 * No question twice in one Test sitting: the same words AND the same picture
 * (two Yes / No questions may share "Are these equal groups?" over different
 * bags; the picture's `id` tells them apart). Round 1 (C1-02): also no printed
 * answer of another question in the sitting. `pairs` (C1-08, the What × Means
 * Test): no factor pair twice in a sitting.
 */
export function distinctQ(gens: (() => TestQuestion[])[], o: { pairs?: boolean } = {}): (() => TestQuestion[])[] {
  let used = new Set<string>();
  let sit = newSitting();
  const key = (q: TestQuestion) => {
    const props = isValidElement(q.visual) ? (q.visual.props as { id?: string; label?: string }) : {};
    return `${nodeText(q.step.prompt)}|${String(props.id ?? props.label ?? "")}|${q.followUp ? nodeText(q.followUp.prompt) : ""}`;
  };
  return gens.map((g, i) => () => {
    if (i === 0) {
      used = new Set();
      sit = newSitting();
    }
    let qs = g();
    for (let k = 0; k < 60 && (qs.some((q) => used.has(key(q))) || clashes(qs, sit, o)); k++) qs = g();
    qs.forEach((q) => used.add(key(q)));
    record(qs, sit);
    return qs;
  });
}
