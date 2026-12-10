import { createContext, useState, type ReactNode } from "react";
import { nodeText } from "../../shared/engine/noRepeat";
import { Still, checkPic as sharedCheckPic, planVisual as sharedPlanVisual, showMs, type Frame, type PicPlan } from "../../shared/anim/StepCheck";
import { shuffle } from "../../shared/lib/math";
import { newSitting } from "./dwLogic";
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
  o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; diagnose?: (w: WrittenEq) => string | null; hintFirst?: boolean }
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
    // Mr. Lee 2026-12-09: one line, like a written equation (Practice, Check and Test).
    layout: "equation",
    // Mr. Lee 2026-12-09: the hint writes the first number and sign in ("3 ×"), so the student
    // sees the equation keeps the multiplication instead of its worked-out answer.
    hintFill: o.hintFirst ? { 0: String(nums[0]), 1: String(SIGNS.indexOf(ops[0])) } : undefined,
    diagnose: o.diagnose ? (vals) => o.diagnose!(read(vals)) : undefined,
  };
}

/**
 * A sentence frame with number blanks typed in place (Mr. Lee 2026-12-09, Division Facts:
 * "56 = 5 groups of 7 + ☐ groups of 7 = ☐ groups of 7"). `segs`: text, printed numbers,
 * and `{ blank: answer }`; 2 or more blanks. `diagnose` gets the typed numbers in order
 * (null when a box is not a number).
 */
export type FrameSeg = string | number | { blank: number };
export function fillIn(prompt: ReactNode, segs: FrameSeg[], o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; diagnose?: (typed: (number | null)[]) => string | null }): SentenceStep {
  const texts: string[] = [""];
  const blanks: SentenceBlank[] = [];
  for (const g of segs) {
    if (typeof g === "object") {
      blanks.push({ kind: "number", answer: g.blank });
      texts.push("");
    } else texts[texts.length - 1] += String(g);
  }
  if (blanks.length < 2) throw new Error("fillIn needs 2 or more blanks");
  return {
    kind: "sentence",
    prompt,
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    parts: [texts[0], texts[1], texts[2]],
    blanks: [blanks[0], blanks[1]],
    more: blanks.slice(2).map((b, i) => ({ blank: b, after: texts[3 + i] })),
    // Round 4 (C4-06): narrow boxes. Mr. Lee 2026-12-10 (rule page Q3 note): ONE horizontal
    // line, never stacked; the problem gets the full-width column (StepProblem `has-eq-step`).
    layout: "terms",
    // Round 6 (E6-64): the answer chip / "Correct answer:" line says "1 group of 4".
    answerLabel: frameText(segs, true),
    diagnose: o.diagnose ? (vals) => o.diagnose!(vals.map((v) => (/^\s*\d+\s*$/.test(v ?? "") ? Number(v) : null))) : undefined,
  };
}

/**
 * The printed words of a frame, blanks as ☐ (Test prompts, explains), or written
 * filled in (`fill`: answer chip, Test review). The frame's words already agree
 * with each number, blank or not ("☐ group of 4" / "1 group of 4"; Mr. Lee
 * 2026-12-10, rule page Q1, undoing round 5 C5-01).
 */
export const frameText = (segs: FrameSeg[], fill = false) => segs.map((g) => (typeof g === "object" ? (fill ? String(g.blank) : "☐") : String(g))).join("");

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

/** Everything a Test question shows (prompts, choices, sentence frames), and its answers. */
function questionParts(q: TestQuestion): { texts: string[]; answers: number[] } {
  const texts: string[] = [];
  const answers: number[] = [];
  for (const st of [q.step, q.followUp]) {
    if (!st) continue;
    texts.push(nodeText(st.prompt));
    if (st.kind === "choice") texts.push(...st.choices.map((c) => nodeText(c)));
    if (st.kind === "number") answers.push(st.answer);
    if (st.kind === "sentence") {
      texts.push([...st.parts, ...(st.more ?? []).map((m) => m.after)].join(" "));
      for (const b of [...st.blanks, ...(st.more ?? []).map((m) => m.blank)]) if (b.kind === "number") answers.push(b.answer);
    }
  }
  return { texts: texts.filter(Boolean), answers };
}

/**
 * Round 4 (C4-03): the facts a Test question uses, as "a×b" (a ≤ b, both 2 or
 * more): every a, b and a × b among the numbers it prints or asks for (its
 * follow-up's too). Two questions that share a fact let one print the other's
 * answer.
 */
export function factsOf(q: TestQuestion): string[] {
  const { texts, answers } = questionParts(q);
  const nums = new Set<number>(answers);
  for (const t of texts) for (const m of t.matchAll(/\d+/g)) nums.add(Number(m[0]));
  const out: string[] = [];
  const list = [...nums].filter((n) => n >= 2).sort((a, b) => a - b);
  list.forEach((a, i) => list.slice(i).forEach((b) => nums.has(a * b) && out.push(`${a}×${b}`)));
  return out;
}

/**
 * No question twice in one Test sitting (also the Module Test): never the
 * same words (a prompt or a follow-up, with or without a picture), and
 * (round 4, C4-03) never the same fact {a, b, a × b} as another question, so
 * no question prints another one's answer. The whole sitting is drawn when
 * question 1 is asked: each question is redrawn up to 60 times, and if a
 * question still clashes (its pool is used up, about 1 Module Test in 1,500)
 * the sitting is drawn again (up to 30 times).
 * Round 5 (C5-05): a new sitting is announced once (`newSitting`), so every
 * Yes / No slot keeps its drawn answer through the redraws. Round 5 (C5-06):
 * `drawFirst` lists questions (by place) with a narrow number pool; they are
 * drawn before the others, so the facts the others use cannot leave them one
 * answer. The questions are still shown in their own order.
 */
export function distinctQ(gens: (() => TestQuestion[])[], o: { drawFirst?: number[] } = {}): (() => TestQuestion[])[] {
  const order = [...(o.drawFirst ?? []), ...gens.map((_, i) => i).filter((i) => !o.drawFirst?.includes(i))];
  const drawSitting = (): TestQuestion[][] => {
    newSitting();
    let out: TestQuestion[][] = [];
    for (let attempt = 0; attempt < 30; attempt++) {
      const words = new Set<string>();
      const facts = new Set<string>();
      const clash = (qs: TestQuestion[]) => qs.some((q) => questionParts(q).texts.some((t) => words.has(t)) || factsOf(q).some((f) => facts.has(f)));
      let ok = true;
      out = [];
      for (const i of order) {
        const g = gens[i];
        let qs = g();
        for (let k = 0; k < 60 && clash(qs); k++) qs = g();
        if (clash(qs)) ok = false;
        qs.forEach((q) => {
          words.add(nodeText(q.step.prompt));
          if (q.followUp) words.add(nodeText(q.followUp.prompt));
          factsOf(q).forEach((f) => facts.add(f));
        });
        out[i] = qs;
      }
      if (ok) break;
    }
    return out;
  };
  let sitting: TestQuestion[][] = [];
  // The engine asks for question 1 first (shared/engine/noRepeat.ts drawDistinct); later calls read the drawn sitting.
  return gens.map((g, i) => () => {
    if (i === 0 || !sitting[i]) sitting = drawSitting();
    return sitting[i] ?? g();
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

/**
 * Mr. Lee 2026-12-10 (rule page Q3 note): a groups sentence in a Check prompt
 * ("63 = 5 groups of 9 + ☐ groups of 9") stays on ONE horizontal line; read
 * stacked, its pieces looked like separate equations. The lab stylesheet
 * wraps the Check's follow-up column under the picture when it can't fit.
 */
export const oneLine = (text: string) => (
  <span className="dw-one-line" style={{ whiteSpace: "nowrap" }}>
    {text}
  </span>
);

/** Test steps: plain words, no hints (a Test gives no help). */
export const tn = (prompt: ReactNode, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
export const tyn = (prompt: ReactNode, yes: boolean, explain: string): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain });
export const tch = (prompt: ReactNode, right: string, wrong: string[], explain: string): Step => {
  const all = shuffle([right, ...wrong.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};
