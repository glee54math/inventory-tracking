import type { ReactNode } from "react";
import { shuffle } from "../lib/math";
import type { ScratchKindFlag } from "../components/scratch/scratchTypes";

interface BaseStep {
  /** The question for this step. */
  prompt: ReactNode;
  /** Nudge shown on request (after a wrong try). */
  hint: ReactNode;
  /** Shown once the step is correct: the "why". */
  explain: ReactNode;
  /**
   * Optional extra for the early-learner "Show me" walk-through (shown above
   * `explain`), e.g. a worked line like "8 … 9, 10, 11". The picture also
   * redraws this step as done, and gets help.showMe so it can animate.
   */
  showMe?: ReactNode;
  /**
   * Keep the "Show me" panel's "Got it" button grayed out for this long after
   * it opens, so an animation in the picture can play first.
   */
  showMeHoldMs?: number;
  /**
   * Optional (2026-12-07, MG7 Time round 6, L6-01; additive): once this step is
   * done, its answer chip and explain line stay hidden (a "✓" only) until the
   * problem reaches step index `hideDoneUntil`, e.g. way 1's total in a "do it
   * two ways" problem stays hidden until way 2's total is answered. Steps
   * without it are unchanged.
   */
  hideDoneUntil?: number;
}

/**
 * What the student needs right now, passed to Problem.visual so a picture can
 * point at the part that matters: e.g. light up the empty ten-frame boxes after
 * a wrong try, or draw the counting hops during "Show me".
 */
export interface VisualHelp {
  /** Index of the step being worked on. */
  step: number;
  /** Wrong tries on that step so far. */
  wrong: number;
  /** The hint is showing. */
  hint: boolean;
  /** The "Show me" walk-through is open (the picture is drawn with this step done). */
  showMe: boolean;
  /**
   * What the student typed at the last wrong Check, while its feedback is
   * still on screen (undefined otherwise). Lets a picture show a named
   * mistake, e.g. MG10 draws the "added across" answer's bar beside the
   * bigger fraction's bar. Optional and additive: pictures that ignore it
   * are unchanged. Practice only (the Test passes no VisualHelp).
   */
  lastTry?: string[];
  /**
   * Every step's inputs so far (steps before `step` hold the answers the
   * student got right), so a picture can draw the student's own earlier
   * answer, e.g. MG10 draws the factor pair the student chose to start a
   * tree. Optional and additive: pictures that ignore it are unchanged.
   * Practice only (the Test passes no VisualHelp).
   */
  answers?: string[][];
}

/** True when a picture should point at the part that matters for this step. */
export const pointing = (help: VisualHelp | undefined, step: number): boolean =>
  !!help && help.step === step && (help.wrong > 0 || help.hint || help.showMe);

export interface NumberStep extends BaseStep {
  kind: "number";
  answer: number;
  prefix?: string; // e.g. "$"
  suffix?: string; // e.g. "cups"
  /**
   * Optional: type a fraction answer into handwritten boxes (top over a bar
   * over bottom; "mixed" adds a whole-number box in front) instead of typing
   * "3/4" with a slash. The boxes are joined back into the same text the
   * student would have typed ("3/4", "2 1/4", or just "2" / "0.5" when the
   * bottom box is empty), so grading is unchanged. Added for the all-labs
   * stacked-fraction pass; steps without it render exactly as before.
   */
  fracBoxes?: "fraction" | "mixed";
  /**
   * Tint the answer box with a quantity color, so it can match a highlighted
   * spot in the picture (e.g. the "next dot" in MK1's TenGroups).
   */
  tone?: "a" | "b" | "c";
  /**
   * Whenever `answer` is NOT a whole dollar amount, require the typed answer
   * to be formatted as exactly two decimal places (e.g. "4.50", not "4.5" or
   * "4 1/2"), even though it's numerically the same value. Whole-dollar
   * answers don't have this restriction — "4" and "4.00" are equally valid,
   * since there's no ambiguity to resolve there. A right-but-wrong-format
   * answer gets a dedicated message instead of being silently accepted or
   * treated as simply wrong — see check() and answerText() in
   * engine/StepProblem.tsx.
   */
  money?: boolean;
  /**
   * Display/require this answer as a simplified fraction (e.g. "8/9") instead
   * of a decimal. `answer` still carries the decimal value for numeric
   * comparison — `fracAnswer` (required whenever `frac` is true) supplies the
   * numerator/denominator pair `answerText()` formats via fracText(), since a
   * decimal alone can't be losslessly turned back into one (0.888... doesn't
   * tell you it was 8/9 and not, say, 16/18). When the student types a bare
   * "n/d" answer that's numerically right but not in lowest terms, check()
   * gives a dedicated "simplify it" message instead of silently accepting or
   * flatly rejecting — same two-tier treatment as `money` above.
   */
  frac?: boolean;
  fracAnswer?: [number, number];
  /**
   * Stricter companion to `frac` — use alongside it (both `frac: true` and
   * `fracRequired: true`) when a decimal answer shouldn't be accepted at all,
   * not just penalized for being unsimplified. `frac` by itself still accepts
   * a numerically-close decimal (e.g. "0.33" for 1/3), since `rawFraction()`
   * only fires its lowest-terms check when the student actually typed "n/d"
   * text — a decimal never reaches that check. `fracRequired` closes that
   * gap: the raw input must itself parse as a bare "n/d" fraction (via
   * rawFraction()) or it's rejected with a dedicated "write this as a
   * fraction" message, before the usual value/lowest-terms checks run. Use
   * this when the point of the step is fraction fluency itself (e.g. a
   * minutes→hours conversion that's often a repeating decimal), not just
   * when a fraction happens to be the cleaner display format.
   */
  fracRequired?: boolean;
  /**
   * Generalizes `money`'s "exactly two decimal places" rule to any digit
   * count — require the typed answer to show exactly this many digits after
   * the decimal point, even though it's numerically the same value with
   * fewer (or more). For exercises specifically about writing placeholder
   * zeros (e.g. "rewrite 8.15 with 3 decimal places" expects "8.150", not
   * the numerically-equal "8.15"), where the format itself is the point,
   * not just the value. Same two-tier right-value/wrong-format message as
   * `money` — see check() and answerText() in engine/StepProblem.tsx.
   */
  padTo?: number;
  /**
   * Named feedback for a predictable wrong answer (e.g. "24 is a common
   * denominator, but not the least."). Called with the typed value only when
   * it does NOT match `answer`; return null to fall back to the generic
   * message. Optional and additive: steps without it grade exactly as before.
   */
  diagnose?: (value: number) => string | null;
  /**
   * Optional: grade the value exactly. By default a non-whole answer also
   * accepts anything within 0.006 (so 0.33 passes for 1/3), which would let
   * 0.499 pass for 0.5 or 2.468 for 2.47 in a thousandths lab. Added for
   * MG10 WholeNumberAndDecimalOperationsLab; steps without it grade as before.
   */
  exact?: boolean;
  /**
   * Optional: draw the answer box as the TOP of a stacked fraction over this
   * printed denominator (the box, a bar, then the number), instead of writing
   * "/8" as text after the box. Grading is unchanged (the box holds the
   * numerator); the answer text adds "/8" after the number. Added for MG9
   * (stacked, handwritten fractions); steps without it render exactly as before.
   */
  overDen?: number;
}

/**
 * A fraction or mixed number typed into real stacked boxes: an optional
 * whole-number box, then a numerator box over a denominator box (or a fixed,
 * printed denominator via `den`). Graded by VALUE against `answer`, then —
 * when `simplest` is set — by FORM: an equal answer that isn't in simplest
 * form (not in lowest terms, a fraction part of 1 or more next to the whole
 * box, or "1 0/4" for a whole number) is rejected with "That's equal, but
 * it's not in simplest form." and marks the step `formMiss`, so the solve
 * does not count as clean (see StepProblem's isClean). Added for
 * MG10_AddingAndSubtractingFractionsLab; earlier labs typed mixed numbers
 * through a two-blank SentenceStep instead.
 * inputs: [whole, numerator, denominator].
 * Inside <AnswerFormPick> (shared/components/AnswerForm.tsx), a `mixed` step
 * with no printed `den` first asks for the kind of answer (whole number,
 * mixed number, proper fraction; inputs[3]), shows only that kind's boxes,
 * and says whether the kind was right. Outside it, nothing changes.
 */
export interface FractionStep extends BaseStep {
  kind: "fraction";
  /** The value as numerator/denominator, in any form (e.g. [17, 12]). */
  answer: [number, number];
  /** Show a whole-number box before the fraction (answers can be mixed or whole). */
  mixed?: boolean;
  /** Require simplest form (lowest terms; a mixed number instead of an improper fraction when `mixed`). */
  simplest?: boolean;
  /** Print this denominator instead of a box (e.g. "rewrite as ?/12"). */
  den?: number;
  /**
   * Named feedback for a predictable wrong VALUE, given the typed value as an
   * improper fraction. `typed` (optional, additive; MG10 round 5) is the
   * answer exactly as the student wrote it ("2/2", "1 3/5", "4"), so a
   * message can quote it back without reducing it. Diagnoses that ignore it
   * are unchanged.
   */
  diagnose?: (num: number, den: number, typed?: string) => string | null;
}

/**
 * A single free-typed "(x, y)" answer — unlike RatioStep's two separate
 * boxes (with the parentheses/comma supplied as static UI chrome around
 * them), this is ONE text field the student fills in themselves, punctuation
 * included, graded by parsing that text — see check() in StepProblem.tsx.
 * Use this whenever remembering the "(x, y)" notation itself is part of what
 * a question is testing, not just the two numbers.
 */
export interface CoordinateStep extends BaseStep {
  kind: "coordinate";
  answer: [number, number];
}

export interface RatioStep extends BaseStep {
  kind: "ratio";
  answer: [number, number];
  /** Accept any equivalent ratio (e.g. 4:6 for 2:3). Default false. */
  equivalent?: boolean;
  /**
   * Custom feedback for when the student's answer is a mathematically valid
   * equivalent ratio but not an exact match for `answer` (only relevant when
   * `equivalent` isn't set, since otherwise an equivalent ratio is just accepted).
   * Use this whenever the prompt's wording constrains the answer to something more
   * specific than "any equivalent ratio will do" — e.g. "in simplest form" (the
   * student needs to reduce further) or "in ONE group" (an equivalent like 4:14
   * isn't what was asked for, even though it's the same ratio as the expected
   * 2:7). Defaults to a generic "this step asks for these exact numbers" message,
   * which doesn't explain WHY the equivalent answer doesn't count.
   */
  equivalentHint?: string;
  /**
   * Optional (MG3 round 3 C3-07, 2026-12-02): a short reason for a specific
   * wrong pair, checked before the built-in ratio messages ("switched",
   * "equivalent", "count each quantity"), which make no sense for a two-box
   * step that isn't a ratio (e.g. a clock time). Return null to fall through.
   * Leaving it out changes nothing.
   */
  diagnose?: (a: number, b: number) => string | null;
  /** Small labels under the two boxes, e.g. ["wings", "beaks"]. Also reused by
   *  non-ratio two-value steps, e.g. ["quotient", "remainder"]. */
  labels?: [string, string];
  /**
   * Which color each box matches, e.g. ["a", "c"] for a part-to-whole step whose
   * prompt wraps the first quantity in <QA> and the second in <QC>. Defaults to
   * ["a", "b"] — the common case where the prompt's two quantities are QA and QB
   * in that order. Must match the prompt's actual QA/QB/QC wrapping, or the boxes'
   * colors will contradict the prompt and diagram (this is what caused the
   * part-to-whole steps to render with the wrong box colors before this field
   * existed — see MATH_TSX_STYLE_GUIDE.txt section 11). Pass "none" for a plain-
   * text question whose prompt has no colored quantity words at all — the boxes
   * then render with no qa/qb/qc tint instead of falling back to the ["a","b"]
   * default.
   */
  tones?: ["a" | "b" | "c", "a" | "b" | "c"] | "none";
  /** Optional wording around the boxes: before ___ middle ___ after. */
  frame?: [string, string, string];
  /**
   * Optional: the two boxes are one fraction's top and bottom — draw box 1
   * over a bar over box 2 (handwritten), and don't show frame[1]. Grading and
   * the answer text are unchanged. Added for the all-labs stacked-fraction
   * pass (MG11 "prove it"); steps without it render exactly as before.
   */
  stacked?: boolean;
  /**
   * Optional (MG3 round 1 C1-02, 2026-12-03): how the answer is written in the
   * answer chip and Show me, e.g. "7:00" for a clock time typed as [7, 0]
   * (never "7 : 0"). Grading is unchanged. Steps without it show "a : b".
   */
  answerLabel?: string;
  /**
   * Optional (Mr. Lee 2026-12-08, all labs): box 2 is clock minutes and must be typed
   * with 2 digits, so "3" : "3" is wrong for 3:03 ("Minutes always have 2 digits.").
   * Steps without it grade as before.
   */
  twoDigitB?: boolean;
}

export interface ChoiceStep extends BaseStep {
  kind: "choice";
  choices: string[];
  correct: number;
  /**
   * Optional pictures to show in the buttons instead of the text, in the
   * same order as `choices` (e.g. two big numerals, one written backwards).
   * `choices` is still what the voice says and what the answer chip shows.
   */
  display?: ReactNode[];
  /**
   * Optional (MG8 Factors round 4, item 26; additive): a short message for a wrong choice, by its
   * index ("8 × 7 = 56. 59 − 56 = 3. Something is left over."). Shown instead of the generic "Not
   * that one. Look again." for that choice only. Steps without it grade and speak as before.
   */
  why?: Record<number, string>;
}

/**
 * "Count out" (K.CC.5): the student taps `answer` counters out of a pile of
 * `total`. Each tapped counter shows its count number. Graded by how many are
 * tapped, so the student must stop at the right number.
 * inputs[0] holds the tapped counters' indexes in tap order, e.g. "3,0,7".
 */
export interface TapCountStep extends BaseStep {
  kind: "tapCount";
  total: number;
  answer: number;
  tone?: "a" | "b" | "c";
}

/** A fill-in-the-blank dropdown inside a SentenceStep — never free-typed. */
export interface SentenceSelectBlank {
  kind: "select";
  choices: string[];
  correct: number;
}

/** A fill-in-the-blank free-typed number (optionally money-formatted) inside a SentenceStep. */
export interface SentenceNumberBlank {
  kind: "number";
  answer: number;
  /** Same two-decimal-place formatting rule as NumberStep.money — see its doc comment. */
  money?: boolean;
  /** Grade the value exactly, with no 0.006 tolerance — see NumberStep.exact. */
  exact?: boolean;
}

export type SentenceBlank = SentenceSelectBlank | SentenceNumberBlank;

/**
 * A sentence with exactly two fill-in blanks, e.g. "Store ___ is the better
 * buy, at $___ per item." (a select blank + a free-typed money blank). Reads
 * like ChoiceStep's "pick the correct full sentence" MC questions, but the
 * student fills in just the parts that vary instead of recognizing one whole
 * pre-written sentence. Always exactly two blanks (not a general N), which
 * keeps it compatible with StepState.inputs' existing 2-slot shape.
 */
export interface SentenceStep extends BaseStep {
  kind: "sentence";
  /** Literal text: before blank 1, between blank 1 and blank 2, after blank 2. */
  parts: [string, string, string];
  blanks: [SentenceBlank, SentenceBlank];
  /**
   * Optional: draw blank i as the TOP of a stacked fraction over this printed
   * denominator (e.g. [12, 12] for "3/4 = [ ]/12 and 5/6 = [ ]/12"), instead
   * of writing "/12" in the text after the box. The answer text adds "/12"
   * after that blank. Added for MG10 (stacked fractions); steps without it
   * render exactly as before.
   */
  overDen?: [number | undefined, number | undefined];
  /**
   * Optional: draw the two number blanks as ONE handwritten fraction — blank 1
   * over a bar over blank 2 — for a "type the top and the bottom" step whose
   * middle text is " / ". parts[1] is then not shown. Grading and the answer
   * text are unchanged. Added for MG9 (stacked fractions); steps without it
   * render exactly as before.
   */
  stacked?: boolean;
  /**
   * Optional: more blanks after parts[2], each followed by its own text, for a
   * sentence frame with 3 or more blanks. Their answers are inputs[2],
   * inputs[3], and so on. Not used with `stacked`. Added for MG10 round 6;
   * steps without it render and grade exactly as before.
   */
  more?: { blank: SentenceBlank; after: string }[];
  /**
   * Optional: draw the sentence as ONE line, like a written equation: narrow
   * number boxes, and each select blank as a small 2 × 2 of sign buttons that
   * folds to the picked sign (tap it to change). For "write the equation"
   * steps (MG7 Division Unit 5, Mr. Lee 2026-12-09: the wrapped boxes and
   * button rows could not be read as one equation). Steps without it render
   * exactly as before.
   * "terms" (MG7 Division round 4, C4-06; all grades): a fill-in sentence made
   * of terms ("56 = 5 groups of 7 + ☐ groups of ☐ = ☐ groups of 7"), narrow
   * number boxes, on ONE horizontal line (Mr. Lee 2026-12-10: stacked, its
   * pieces read as separate equations). The problem gets the full-width
   * one-column layout, as with "equation".
   */
  layout?: "equation" | "terms";
  /**
   * Optional: blanks filled in for the student when the hint opens (after a
   * wrong try or a tapped "Show hint"), shown as given and locked: blank
   * index → value (a select blank's value is its choice index, as typed
   * inputs). MG7 Division Unit 5 (Mr. Lee 2026-12-09): the hint writes
   * "3 ×" so the student sees the equation keeps the multiplication.
   */
  hintFill?: Record<number, string>;
  /**
   * Optional: a "fill in the reason" frame. Every select blank is drawn as tap
   * buttons, Check stays off until every blank is filled, a wrong Check colors
   * each blank's pick green or red, and a wrong Check counts against a clean
   * solve (like a wrong pick on a choice step). Added for MG10 round 6; steps
   * without it behave exactly as before.
   */
  checkEach?: boolean;
  /**
   * Optional: named feedback for a wrong answer, given every blank's raw value
   * in order (inputs[0], inputs[1], then the `more` blanks). Return null for
   * the generic message. Added for MG10 round 6.
   */
  diagnose?: (inputs: string[]) => string | null;
  /**
   * Optional: the filled-in sentence as it is written in the answer chip and
   * the Test review's "Correct answer:" line, instead of the parts with the
   * answers put in. For text whose grammar changes once a number is printed
   * ("☐ groups of 4" next to an empty blank, "1 group of 4" filled in). MG7
   * Division round 6 (E6-64); steps without it show exactly as before.
   */
  answerLabel?: string;
  /**
   * Optional (MG8 Multiplicative Comparison, 2026-12-12; additive): another true filling that counts as
   * right (every blank's raw value in order, a select blank's value is its choice index), e.g. an addition
   * written in the other order. Steps without it grade exactly as before.
   */
  accept?: (inputs: string[]) => boolean;
}

/** Every blank of a SentenceStep, in order: the two fixed blanks, then any `more` blanks. */
export const sentenceBlanksOf = (s: SentenceStep): SentenceBlank[] => [...s.blanks, ...(s.more ?? []).map((m) => m.blank)];

/** The inputs with a sentence step's `hintFill` blanks written in (other steps: unchanged). */
export function withHintFill(s: Step, inputs: string[]): string[] {
  if (s.kind !== "sentence" || !s.hintFill) return inputs;
  const n = Math.max(inputs.length, sentenceBlanksOf(s).length);
  return Array.from({ length: n }, (_, k) => s.hintFill![k] ?? inputs[k] ?? "");
}

/**
 * Two fractions multiplied together, each of the 4 numbers either fixed
 * (shown as plain text) or `null` (a fill-in box) — rendered as real stacked
 * fractions (numerator over denominator, divided by a bar), not an inline
 * "a/b" row, so a cancelled-down rewrite step reads the same way Explore's
 * stacked fractions do instead of looking like a flat equation with two
 * disconnected blanks in it. `answer` lines up with the `null` slots in
 * reading order (leftNum, leftDen, rightNum, rightDen) — however many of the
 * four are blanked out, `answer` must have that many entries, in that order.
 */
export interface FracMultiplyStep extends BaseStep {
  kind: "fracMultiply";
  leftNum: number | null;
  leftDen: number | null;
  rightNum: number | null;
  rightDen: number | null;
  answer: number[];
  /** Tints the first/second fraction — "none" for plain, undefined also plain. */
  tones?: ["a" | "b" | "c", "a" | "b" | "c"] | "none";
}

/**
 * The standard "long multiplication" written form for two decimals — stacked
 * factors, multiplied into one partial product per digit of the bottom
 * factor (each shifted one place further left), then summed — with every
 * digit of every partial product AND the final sum as its own fill-in box,
 * not one box per whole number. Placing the decimal point itself is a
 * separate step elsewhere (this one only ever asks for whole-number digits,
 * ignoring both factors' decimal points), so `top`/`bottom` are the full
 * decimal values just for display; everything checked is derived from them
 * via verticalMultiplyBreakdown (shared/lib/math.ts), not passed in here.
 */
export interface VerticalMultiplyStep extends BaseStep {
  kind: "verticalMultiply";
  top: number;
  bottom: number;
}

/**
 * An escape hatch for a step whose interaction is a whole pre-built,
 * self-validating widget (its own internal digit-by-digit checking, its own
 * stage gating) rather than something expressible as one number/ratio/choice
 * answer — e.g. ManualDivisionLadder, embedded as a single Practice step
 * instead of being reimplemented as a run of NumberStep/RatioStep questions.
 * `render` receives `onDone`, which the widget calls itself once IT decides
 * the step is complete — StepProblem has no way to grade an arbitrary custom
 * widget's internals, so "done" is the widget's call, not check()'s.
 * `resultText` fills the answer-chip shown once this step is done, since
 * there's no generic way to derive a canonical answer string from `render`.
 */
export interface CustomStep extends BaseStep {
  kind: "custom";
  /** `onWrong` reports a wrong try (feedback, hint, "Show me", clean scoring), like a wrong typed answer.
   *  Pass `reason` (the widget's own short line, e.g. "Not yet. There is a gap.") and the engine shows
   *  and reads THAT as the step's feedback instead of its generic "Not a match. Try again."; the
   *  widget then shouldn't print the same line itself. With no reason the generic line is used.
   *  `onEdit` (optional to call) clears that feedback line: call it when the student changes their
   *  work after a wrong try, so an old "There is a gap." doesn't stay beside a fixed build (MK4
   *  round 3, C3-02 / E3-08). Like a typed step's onChange; widgets that never call it are unchanged.
   *  `prev` (optional to read; MG5 Measurement round 2, MMC2-04, shared 2026-12-04): the inputs the
   *  widget last handed to `onDone(inputs)` for this step, e.g. when a Unit Test student comes back
   *  with "Previous question". A widget can start from them so the built answer isn't erased.
   *  Widgets that ignore it are unchanged. */
  render: (onDone: (inputs?: string[]) => void, onWrong: (reason?: string) => void, onEdit: () => void, prev?: string[]) => ReactNode;
  resultText: string;
  /**
   * Optional (MG5 Measurement round 1, shared 2026-12-04; Mr. Lee's tap-to-place
   * decision): grade the step from the inputs the widget hands to `onDone(inputs)`.
   * Used by a Unit Test, where the widget can't give feedback, so it submits what
   * the student built and the engine grades it like any other answer. Without
   * `grade` a custom step is right once `onDone` is called, exactly as before.
   */
  grade?: (inputs: string[]) => boolean;
  /** Optional, with `grade`: the student's answer as text for the Test's review list. */
  inputText?: (inputs: string[]) => string;
  /**
   * Optional: no "Show hint" button. For a step with no wrong answer (an
   * ungraded pick, e.g. MG2 Unit 7's "Pick a way"), where tapping a hint
   * would only cost the star. Added for MG2 Unit 7 (2026-11-29); steps
   * without it behave exactly as before.
   */
  noHint?: boolean;
  /**
   * Optional (MG8 Factors, Multiples & Patterns, 2026-12-17; additive): the widget gives its own
   * help on each of its parts (its own "what is off" line on a miss, its own Show me after a 2nd
   * miss on the same part), as the factor-pair list does, one Try line at a time. The engine still
   * counts every `onWrong` (stars and "Try one like it" stay honest), but it shows no feedback line,
   * no automatic hint and no whole-step "Show me" for this step. Its "Show hint" button stays, and a
   * tapped hint shows `hint` as usual. Steps without it behave exactly as before.
   */
  selfHelp?: boolean;
}

/**
 * A list of factors typed one per box, with "×" between the boxes (5.OA.2.1).
 * The student adds or removes boxes, so the number of boxes never gives away
 * how many factors there are. Graded by shared/lib/factors.ts checkFactors in
 * ANY order: by default every factor must be prime and they must multiply to
 * `target` (a prime number is written as just itself; "1 × 29" is named as a
 * mistake). With `pair`, it is a factor pair to start a factor tree: exactly
 * two boxes, neither 1, any pair that multiplies to `target` except the
 * `exclude`d ones. inputs[0] holds the boxes as "2,2,3". Added for
 * MG10_NumericalExpressionsAndPatternsLab; other steps are unaffected.
 */
export interface FactorsStep extends BaseStep {
  kind: "factors";
  target: number;
  pair?: boolean;
  exclude?: [number, number][];
}

/**
 * Tap points onto a first-quadrant grid (5.OA.3, 5.G.1). Each tap on a grid
 * point adds a dot there; tapping a dot takes it away. Graded as a SET (order
 * never matters) by shared/lib/factors.ts checkPlot, with named messages for
 * switched coordinates and for too few / too many points. The grid does not
 * show the coordinates under the finger, so finding the spot is the skill.
 * inputs[0] holds the points as "1,3;2,6". Added for
 * MG10_NumericalExpressionsAndPatternsLab; other steps are unaffected.
 */
export interface PlotStep extends BaseStep {
  kind: "plot";
  answer: [number, number][];
  xMax: number;
  yMax: number;
  xLabel: string;
  yLabel: string;
  xStep?: number;
  yStep?: number;
}

/**
 * Build a three-number expression with one pair of parentheses (5.OA.2,
 * "write simple expressions"): the student taps where the parentheses go,
 * types the three numbers and taps the two signs. Graded by STRUCTURE in
 * shared/lib/buildExpr.ts checkBuilt: the same grouping, numbers and signs,
 * with either order allowed on the two sides of a + or a × (so 2 × (8 + 7)
 * and (7 + 8) × 2 both count). Never by value alone. inputs: [group ("left" =
 * (a o b) o c, "right" = a o (b o c)), a, sign 1, b, sign 2, c]. Added for
 * MG10_NumericalExpressionsAndPatternsLab; other steps are unaffected.
 */
export interface BuildExprStep extends BaseStep {
  kind: "buildExpr";
  answer: BuiltExpr;
  /** Sign buttons for each sign slot (default + − × ÷). */
  signs?: string[];
  /** Named feedback for a wrong build, checked before the generic messages. Return null to fall back. */
  diagnose?: (built: BuiltExpr) => string | null;
}

/** A three-number expression with one pair of parentheses (see BuildExprStep). */
export interface BuiltExpr {
  group: "left" | "right";
  nums: [number, number, number];
  ops: [string, string];
}

/** One typed box on a board (see CellsStep). */
export interface BoardCell {
  /** Unique within the problem (a Practice board holds every step's cells). */
  id: string;
  answer: number;
  /**
   * Box color: the place tones (h hundreds green, a tens blue, b ones orange,
   * k thousands pink, c violet for a carried number). Plain without it.
   */
  tone?: "a" | "b" | "c" | "h" | "k";
  /** Box width in digits (default: the answer's number of digits, at least 2). */
  digits?: number;
  /**
   * Optional (round 2, MG7 Multiplying Bigger Numbers C2-08; additive): a leading box that may be
   * left empty. Empty, it counts as 0, and Check doesn't wait for it; a filled box with answer 0
   * shows empty. Lets an answer row always have one more box than the top number's digits, so the
   * number of boxes never tells how big the answer is. Cells without it are unchanged.
   */
  blankOk?: boolean;
  /**
   * Optional (round 3, MG7 Multiplying Bigger Numbers C3-05; additive): a 1-digit box in an answer row
   * that is typed ones first (right to left). The cursor starts in the row's rightmost such box (also
   * when the student taps an empty row), and a typed digit moves it one box to the left. Every box of
   * the row stays tappable. Cells without it are unchanged.
   */
  rightToLeft?: boolean;
  /**
   * Optional (MG8 Dividing Bigger Numbers, 2026-12-11; additive): a box the student may Check while it
   * is empty, e.g. a "left over" box when nothing is left. Checked empty, it is not graded and costs no
   * try: this message shows instead ("Nothing left over means a remainder of 0: type 0."). Practice and
   * Check only (a Test question leaves it out). Cells without it are unchanged.
   */
  blankSay?: string;
  /**
   * Optional (MG8 Multiplicative Comparison, 2026-12-12; additive): a SIGN box in a written line. The
   * student taps one of these signs (the shared SignPick); `answer` is the right sign's index in this
   * list. Filled and Show me boxes show the sign. Cells without it are typed number boxes, as before.
   */
  signs?: string[];
  /**
   * Optional (MG8 Factors, Multiples & Patterns, 2026-12-13; additive): with `signs`, the words the
   * voice says for each sign (["yes, a factor", "no, not a factor"] for ✓ / ✗), and `signSay[signs.length]`
   * (if given) for the empty picker (default "sign"). Sign cells without it read as before.
   */
  signSay?: string[];
  /**
   * Optional (MG8 Factors round 1, C1-07; additive): with `blankOk`, what an empty box counts as
   * (default 0). A box that must stay EMPTY (a Test line past the stop) uses an answer no sign or
   * number reaches (e.g. 99 with `blankAs: 99`), so any tap is wrong. Cells without it are unchanged.
   */
  blankAs?: number;
}

/** Draws one box of a board by its id (a live input, a filled box or an empty box). */
export type BoardCellFn = (id: string) => ReactNode;

/** Where the work is, for a board's own drawing (which line to outline, what to show after a miss). */
export interface BoardView {
  /** The step being worked on (steps.length once finished). */
  step: number;
  /** Wrong tries on that step. */
  wrong: number;
  /** "Show me" is open on that step. */
  showMe: boolean;
  /** Every step is done. */
  finished: boolean;
}

/**
 * Typed boxes that sit INSIDE a drawn board: a written-steps template (every
 * line on screen from the start, filled top to bottom), a stacked × with its
 * answer row and carry boxes, an "in your head" answer row. Added 2026-12-11
 * for MG7 Multiplying Bigger Numbers (Mr. Lee's written-steps rule, grades
 * 3–5); additive, no other step changes.
 *
 * In Practice the PROBLEM has the board (`Problem.board`), and each cells step
 * owns some of its boxes: earlier steps' boxes show their numbers, this step's
 * boxes are typed, later steps' boxes are empty. Check grades this step's
 * boxes (each box turns red or green), with the usual help ladder per step.
 * In a Test the STEP has the board (`board`) and owns every box: all are
 * typed, graded together, no help.
 */
export interface CellsStep extends BaseStep {
  kind: "cells";
  cells: BoardCell[];
  /** The board for a step on its own (a Test question). Practice uses Problem.board. */
  board?: (cell: BoardCellFn, view: BoardView) => ReactNode;
  /** The filled-in answer as text (answer chip, Show me, the Test review). */
  answerLabel?: string;
  /** The student's typed answer as text for the Test review (default: the numbers, in order). */
  inputText?: (inputs: string[]) => string;
  /** Named feedback for a wrong Check, given each box's value (null = blank or not a number). */
  diagnose?: (vals: (number | null)[]) => string | null;
  /**
   * Optional (MG8 Multiplicative Comparison, 2026-12-12; additive): another true filling that counts as
   * right, e.g. an addition turned around ("13 + 7 = 20" for "7 + 13 = 20"; Mr. Lee's note). Given each
   * box's value (a sign box: its index). Steps without it grade exactly as before.
   */
  accept?: (vals: (number | null)[]) => boolean;
  /**
   * Optional (MG8 Factors round 4, Mr. Lee's own test 2026-12-15, item 4 / own-test check 11; additive):
   * taps answer on tap. On a Problem.board, a sign box (BoardCell.signs) is checked the moment it is
   * tapped, and typed boxes are checked by Enter (Enter in a box while another box of the step is still
   * empty moves to that box). The step's Check button is not shown. Steps without it are unchanged.
   */
  tapCheck?: boolean;
}

export type Step = NumberStep | RatioStep | CoordinateStep | ChoiceStep | TapCountStep | SentenceStep | FracMultiplyStep | VerticalMultiplyStep | CustomStep | FractionStep | FactorsStep | PlotStep | BuildExprStep | CellsStep;

/** Build a FactorsStep — see its doc comment. */
export const factorsStep = (base: BaseStep, target: number, opts: Pick<FactorsStep, "pair" | "exclude"> = {}): FactorsStep => ({ ...base, ...opts, kind: "factors", target });

/** Build a PlotStep — see its doc comment. */
export const plotStep = (base: BaseStep, answer: [number, number][], grid: Omit<PlotStep, keyof BaseStep | "kind" | "answer">): PlotStep => ({ ...base, ...grid, kind: "plot", answer });

/** Build a FractionStep — see its doc comment. */
export const fractionStep = (base: BaseStep, n: number, d: number, opts: Omit<FractionStep, keyof BaseStep | "kind" | "answer"> = {}): FractionStep => ({
  ...base,
  ...opts,
  kind: "fraction",
  answer: [n, d],
});

/** Build a CustomStep — see CustomStep's doc comment for when to reach for this. */
export const customStep = (base: BaseStep, render: CustomStep["render"], resultText: string): CustomStep => ({ ...base, kind: "custom", render, resultText });

/** Build a CoordinateStep — see its doc comment for when to reach for this over RatioStep. */
export const coordinateStep = (base: BaseStep, x: number, y: number): CoordinateStep => ({ ...base, kind: "coordinate", answer: [x, y] });

export interface Problem {
  title: string;
  /** The word problem or the setup. */
  story: ReactNode;
  steps: Step[];
  /**
   * Draws the diagram for this problem. `done` is the number of steps answered
   * correctly so far, so the picture can fill in as the student works.
   */
  visual: (done: number, help?: VisualHelp) => ReactNode;
  /** Final sentence shown when every step is done. */
  wrapUp: ReactNode;
  /**
   * Optional (2026-12-11, MG7 Multiplying Bigger Numbers; additive): a board
   * with the boxes of this problem's cells steps (see CellsStep), drawn once
   * above the steps, with the picture above it (full width). A cells step's
   * boxes are typed in the board; its card holds only its name, Check, help
   * and feedback. Problems without it are unchanged.
   */
  board?: (cell: BoardCellFn, view: BoardView) => ReactNode;
  /**
   * Keep the wrap-up buttons ("Next problem", "Try one like it") grayed out
   * for this long after the last step, e.g. so a closing animation in the
   * picture plays through once before the student moves on.
   */
  wrapUpHoldMs?: number;
  /**
   * Which scenario-class this generated instance falls into, if the
   * generator tracks that (e.g. "shift2-pad" for a 2-decimal-place divisor
   * whose dividend needed a placeholder zero) — optional, and meaningless on
   * its own; only matters paired with a Unit.requiredBuckets vocabulary,
   * which is what turns "solved N problems" into "covered every scenario
   * that unit cares about." Most units never set this. See moduleProgressTypes.ts.
   */
  bucket?: string;
  /**
   * Optional (2026-12-15, scratch paper pilot; additive): this problem's scratch-paper flag, over its
   * type's. `{ mentalMath: true }` = no scratch paper. Only read where the lab turned scratch paper on
   * (ScratchScope); see shared/components/scratch/scratchScope.ts.
   */
  scratch?: ScratchKindFlag;
}

export interface ProblemType {
  label: string;
  /**
   * `targetBucket`, when passed, asks the generator to deliberately land in
   * that specific bucket (typically via rejection sampling — reroll until it
   * lands — rather than hand-deriving arithmetic that guarantees it) instead
   * of leaving bucket coverage to chance. Only meaningful for a generator
   * that actually sets Problem.bucket; most generators ignore the argument.
   */
  make: (targetBucket?: string) => Problem;
  /**
   * Declares which buckets this type can target. When set, Mixed-mode's
   * shuffle bag (see MG11_MultDivFractionLab.tsx's UnitView) expands this
   * type into one bag slot per bucket — each slot calling make(bucket) — in
   * place of a single generic slot for the whole type, so every bucket gets
   * its own guaranteed-even turn instead of being an incidental side effect
   * of however often this type itself gets picked. Should match (or be a
   * subset of) the owning Unit's own requiredBuckets.
   */
  buckets?: string[];
  /**
   * Plain names for this type's buckets, needed when it has 2+ (Mr. Lee, tab stars,
   * 2026-12-16, all labs). Shown in the tab-star pop-up and on the teacher Lab
   * Progress page, e.g. { "meet-later": "Meet off the page (not parallel)" }.
   * A type with one bucket is named by its `label`. See shared/units/tabStars.tsx.
   */
  bucketNames?: Record<string, string>;
  /**
   * Optional extra (e.g. a "Challenge" type): left out of Mixed, so it never
   * counts toward stars or mastery; the student picks it by hand. Its buckets
   * must not be in the unit's requiredBuckets. Unset = a normal type.
   */
  optional?: boolean;
  /**
   * Optional (2026-12-15, scratch paper pilot; additive): `{ mentalMath: true }` marks a quick-fact
   * kind, so it gets no scratch paper where the lab turned it on. Default: scratch paper on.
   */
  scratch?: ScratchKindFlag;
}

/**
 * One end-of-unit test question. Reuses the same Step union (and so the same
 * check()/answerText() grading and display logic) as practice — a test question
 * IS a Step, just presented one at a time with no hint/reveal affordances and no
 * feedback until the whole test is submitted. See engine/UnitTest.tsx.
 */
export interface TestQuestion {
  /** Diagram shown above the question, or null for a plain-text question. */
  visual: ReactNode | null;
  step: Step;
  /**
   * A second part asked right after `step` (Mr. Lee 2026-12-05, rule page Q4: every Yes/No has a
   * follow-up, MG6 and up, in Checks, Practice and Tests). The question counts as right only when
   * both parts are right. Phrase it so it does not give away part 1 (no feedback in a Test).
   */
  followUp?: Step;
  /** Informational only (review/maintenance) — not read by any rendering logic. */
  difficulty: "easy" | "medium" | "hard";
  /**
   * Optional (2026-12-15, scratch paper pilot; additive): `{ mentalMath: true }` = no scratch paper;
   * `{ scratch: true }` = on even in a Module Test that only shows it on flagged questions.
   */
  scratch?: ScratchKindFlag;
}

/** Build a choice step with shuffled options. */
export const choice = (
  base: BaseStep,
  correctText: string,
  distractors: string[]
): ChoiceStep => {
  const all = shuffle([correctText, ...distractors.filter((d) => d !== correctText)]);
  return { ...base, kind: "choice", choices: all, correct: all.indexOf(correctText) };
};

/**
 * Build a choice step whose buttons show pictures, e.g. pictureChoice(base,
 * [["6 written the right way", bigDigit("6")], ["6 written backwards", bigDigit("6", true)]], 0).
 * Options keep the given order (shuffle them yourself if order shouldn't be fixed).
 */
export const pictureChoice = (base: BaseStep, options: [string, ReactNode][], correct: number): ChoiceStep => ({
  ...base,
  kind: "choice",
  choices: options.map((o) => o[0]),
  display: options.map((o) => o[1]),
  correct,
});

/** Build a TapCountStep — see its doc comment. */
export const tapCount = (base: BaseStep, total: number, answer: number, tone?: TapCountStep["tone"]): TapCountStep => ({ ...base, kind: "tapCount", total, answer, tone });

/** Indexes tapped so far in a TapCountStep's inputs[0]. */
export const tappedList = (raw: string | undefined): number[] => (raw ? raw.split(",").filter(Boolean).map(Number) : []);

/** Build a select-dropdown SentenceBlank with shuffled options. */
export const selectBlank = (correctText: string, distractors: string[]): SentenceSelectBlank => {
  const all = shuffle([correctText, ...distractors.filter((d) => d !== correctText)]);
  return { kind: "select", choices: all, correct: all.indexOf(correctText) };
};

/** Build a free-typed SentenceBlank (optionally money-formatted). */
export const numberBlank = (answer: number, money?: boolean): SentenceNumberBlank => ({ kind: "number", answer, money });

/** Build a sentence step from already-built blanks (selectBlank/numberBlank), e.g.
 *  sentence(base, "Store ", selectBlank("A", ["B"]), " is better, at $", numberBlank(1.5, true), " each."). */
export const sentence = (
  base: BaseStep,
  before: string,
  blank1: SentenceBlank,
  between: string,
  blank2: SentenceBlank,
  after: string,
  overDen?: SentenceStep["overDen"]
): SentenceStep => ({
  ...base,
  kind: "sentence",
  parts: [before, between, after],
  blanks: [blank1, blank2],
  ...(overDen ? { overDen } : {}),
});

/** Build a FracMultiplyStep — pass `null` for whichever of the 4 slots should
 *  be a fill-in box, and list their answers in `answers` (reading order:
 *  leftNum, leftDen, rightNum, rightDen — only for the slots that are null). */
export const fracMultiply = (
  base: BaseStep,
  leftNum: number | null,
  leftDen: number | null,
  rightNum: number | null,
  rightDen: number | null,
  answers: number[],
  tones?: FracMultiplyStep["tones"]
): FracMultiplyStep => ({ ...base, kind: "fracMultiply", leftNum, leftDen, rightNum, rightDen, answer: answers, tones });

/** Build a VerticalMultiplyStep — top/bottom are the two full decimal factors. */
export const verticalMultiply = (base: BaseStep, top: number, bottom: number): VerticalMultiplyStep => ({ ...base, kind: "verticalMultiply", top, bottom });
