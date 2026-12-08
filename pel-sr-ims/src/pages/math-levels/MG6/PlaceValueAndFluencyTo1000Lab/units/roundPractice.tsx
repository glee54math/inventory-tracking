import type { ReactNode } from "react";
import { choice, numberBlank, sentence, type ChoiceStep, type NumberStep, type Problem, type Step } from "../../../shared/engine/types";
import { pv, type PvTone } from "../../../shared/components/placeWords";
import { TONE_H } from "../../../shared/anim/placeColors";
import { ofIds, planVisual, showMs, type PicPlan } from "../../../shared/anim/StepCheck";
import { roundFrames, twoWayFrames, type RoundAt } from "../diagrams/roundLine";
import { SIDE_LABEL, roundPlan, roundTo, type RoundPlan } from "../logic";

/*
 * Units 1-2 Practice: one problem on the problem's own number line, step by
 * step (the same steps as the Watch): the two tens (or hundreds), the middle,
 * which side of the middle, then the rounded number. Half the draws start with
 * words only, as on the Test (decision 7); the line comes in after a miss, the
 * hint or Show me, and stays. Show me plays only that step's frames.
 */

const word = (unit: 10 | 100) => (unit === 10 ? "ten" : "hundred");
const endTone = (unit: 10 | 100): PvTone => (unit === 10 ? "a" : "h");

/** "67 is between ☐ and ☐." */
export function betweenStep(p: RoundPlan): Step {
  const w = word(p.unit);
  return {
    ...sentence(
      {
        prompt: pv(`Which two ${w}s is ${p.n} between?`),
        hint: pv(`${p.n} comes after ${p.lo}. What is the next ${w} after ${p.lo}?`, { nums: { [p.lo]: endTone(p.unit) } }),
        showMe: pv(`${p.n} is between ${p.lo} and ${p.hi}.`, { nums: { [p.lo]: endTone(p.unit), [p.hi]: endTone(p.unit) } }),
        explain: pv(`${p.n} is between ${p.lo} and ${p.hi}.`, { nums: { [p.lo]: endTone(p.unit), [p.hi]: endTone(p.unit) } }),
      },
      `${p.n} is between `,
      numberBlank(p.lo),
      " and ",
      numberBlank(p.hi),
      "."
    ),
    diagnose: (inputs: string[]) => {
      const [a, b] = inputs.map(Number);
      if (a === p.hi && b === p.lo) return `Write the smaller ${w} first: ${p.lo}.`;
      // Round 1 (E1-03): say how to find it, not the answer.
      if (a === p.lo && b === p.lo + p.unit / 10) return `Count by ${w}s from ${p.lo}. What ${w} comes next?`;
      return null;
    },
  };
}

/** "The middle is ☐." */
export function middleStep(p: RoundPlan): NumberStep {
  return {
    kind: "number",
    prompt: pv(`What number is in the middle of ${p.lo} and ${p.hi}?`, { nums: { [p.lo]: endTone(p.unit), [p.hi]: endTone(p.unit) } }),
    hint: p.unit === 10 ? `The middle of two tens ends in 5.` : `The middle of two hundreds ends in 50.`,
    showMe: `The middle is ${p.mid}.`,
    explain: `The middle is ${p.mid}.`,
    answer: p.mid,
    diagnose: (v) => (v === p.n ? `${p.n} is the number you round. Find the middle of ${p.lo} and ${p.hi}.` : null),
  };
}

const SIDES = [SIDE_LABEL.before, SIDE_LABEL.middle, SIDE_LABEL.past];

/** Before / in / past the middle (fixed order: it reads like the line, left to right). */
export function sideStep(p: RoundPlan): ChoiceStep {
  const line = p.side === "past" ? `${p.n} is past the middle.` : p.side === "middle" ? `${p.n} is right in the middle.` : p.justBefore ? `${p.n} is just before the middle. It is not past it.` : `${p.n} is before the middle.`;
  return {
    kind: "choice",
    // Round 2 (C2-07): a middle number's prompt does not name the middle (it would be the answer).
    prompt: p.side === "middle" ? `Where is ${p.n}? Find the middle first.` : `Where is ${p.n}? The middle is ${p.mid}.`,
    hint: p.side === "middle" ? (p.unit === 10 ? "The middle of two tens ends in 5." : "The middle of two hundreds ends in 50.") : `Is ${p.n} more than ${p.mid} or less than ${p.mid}?`,
    showMe: line,
    explain: line,
    choices: SIDES,
    correct: SIDES.indexOf(SIDE_LABEL[p.side]),
  };
}

/** "Round 67 to the nearest ten." */
export function roundStep(p: RoundPlan, o: { prompt?: ReactNode } = {}): NumberStep {
  const w = word(p.unit);
  const hint = p.side === "past" ? `${p.n} is past the middle. Round up to the next ${w}.` : p.side === "middle" ? "In the middle, we round up." : `${p.n} is before the middle. Round down to the ${w} before it.`;
  return {
    kind: "number",
    prompt: o.prompt ?? `Round ${p.n} to the nearest ${w}.`,
    hint,
    showMe: pv(`${p.n} rounds to ${p.R}.`, { nums: { [p.R]: "c" } }),
    // Round 1 (E1-05): a middle number is not "closer" to either ten.
    explain:
      p.side === "middle"
        ? pv(`${p.n} is in the middle. In the middle, we round up. ${p.n} rounds to ${p.R}.`, { nums: { [p.R]: "c" } })
        : pv(`${p.n} is closer to ${p.R}. ${p.n} rounds to ${p.R}.`, { nums: { [p.R]: "c" } }),
    answer: p.R,
    tone: "c",
    diagnose: (v) => {
      if (p.unit === 100 && v === roundTo(p.n, 10) && v !== p.R) return `${v} is the nearest ten. Round to the nearest hundred.`;
      if (p.unit === 100 && v === roundTo(roundTo(p.n, 10), 100) && v !== p.R) return `Round once. Look at ${p.n}, not ${roundTo(p.n, 10)}.`;
      if (p.unit === 10 && v === roundTo(p.n, 100) && v !== p.R) return `${v} is the nearest hundred. Round to the nearest ten.`;
      if (v === p.lo || v === p.hi) return p.side === "middle" ? "In the middle, we round up." : `${v} is farther away. Which ${w} is closer?`;
      if (v === p.n) return `${p.n} is the number you round. Which ${w} is it closer to?`;
      return null;
    },
  };
}

/**
 * "Did the hundreds digit change?" (Unit 1, the last ten of a hundred). The explain does not name the
 * new digit: the typed follow-up asks it (Q4, Mr. Lee 2026-12-05: every Yes / No has a follow-up).
 */
export function hundredsDigitStep(p: RoundPlan): Step {
  const ch = p.hundredsChange;
  const h0 = Math.floor(p.n / 100);
  const h1 = Math.floor(p.R / 100);
  return choice(
    {
      prompt: pv(`${p.n} rounds to ${p.R}. Did the hundreds digit change?`),
      hint: pv(`Look at the hundreds digit of ${p.n} and of ${p.R}.`),
      showMe: ch ? pv(`Yes. ${h0} changed to ${h1}.`, { nums: { [h0]: "h", [h1]: "h" } }) : pv(`No. It is ${h0} in both.`, { nums: { [h0]: "h" } }),
      explain: ch ? pv("Yes. The hundreds digit changed.") : pv("No. The hundreds digit did not change."),
    },
    ch ? "Yes" : "No",
    [ch ? "No" : "Yes"]
  );
}

/** Follow-up to "Did the hundreds digit change?" (Q4): "What is the hundreds digit of 300?" (typed). */
export function hundredsDigitFollowUp(p: RoundPlan): NumberStep {
  const h0 = Math.floor(p.n / 100);
  const h1 = Math.floor(p.R / 100);
  return {
    kind: "number",
    prompt: pv(`What is the hundreds digit of ${p.R}?`),
    hint: pv(`The hundreds digit is the first digit of ${p.R}.`),
    showMe: pv(`${p.R} has ${h1} hundreds. The hundreds digit is ${h1}.`, { nums: { [h1]: "h" } }),
    explain: p.hundredsChange ? pv(`The hundreds digit is ${h1}. It changed from ${h0}.`, { nums: { [h0]: "h", [h1]: "h" } }) : pv(`The hundreds digit is ${h1}, the same as in ${p.n}.`, { nums: { [h1]: "h" } }),
    answer: h1,
    tone: TONE_H,
    diagnose: (v) => (v === p.R ? "Type only the hundreds digit." : v === h0 && h0 !== h1 ? `That is the hundreds digit of ${p.n}. Look at ${p.R}.` : null),
  };
}

/** "468 is ☐ away from 470." Follow-up to "Is Jay right?" (Q4): how close the rounded number is. */
export function awayStep(p: RoundPlan): NumberStep {
  const d = Math.abs(p.n - p.R);
  return {
    kind: "number",
    prompt: `${p.n} is ☐ away from ${p.R}.`,
    hint: p.R > p.n ? `Count up from ${p.n} to ${p.R}.` : `Count up from ${p.R} to ${p.n}.`,
    showMe: `${p.n} is ${d} away from ${p.R}.`,
    explain: `${p.n} is ${d} away from ${p.R}. It is closer to ${p.R}.`,
    answer: d,
    tone: "b",
    diagnose: (v) => (v === p.unit - d ? `That is how far ${p.n} is from the other ${p.unit === 10 ? "ten" : "hundred"}. Look at ${p.R}.` : null),
  };
}

/** The picture plan for the steps above (frames from roundFrames, `check`). */
export function linePlan(at: RoundAt, p: RoundPlan): PicPlan[] {
  const ends = [`e${p.lo}`, `e${p.hi}`];
  return [
    { ask: at.find, from: at.find, to: at.between, ring: ofIds(ends) },
    { ask: at.between, from: at.between, to: at.middle, ring: ofIds([`t${p.mid}`, ...ends]) },
    { ask: at.middle, from: at.middle, to: at.side, ring: ofIds(["d", "m"]) },
    { ask: at.side, from: at.side, to: at.slide, ring: ofIds(["d", ...ends]) },
    // "Did the hundreds digit change?" is asked where the digit row is drawn, so a miss rings the hundreds
    // digits; a wrong tap plays the show-it, then the same question again (round 1, C1-04).
    ...(at.digits !== undefined && at.digitsLook !== undefined ? [{ ask: at.digitsLook, from: at.digitsLook, to: at.digits, ring: ofIds(["dg"]), playOnMiss: true }] : []),
    // Its typed follow-up (Q4): asked on the same digit row, rings the hundreds digits after a miss.
    ...(at.digits !== undefined && at.digitsLook !== undefined ? [{ ask: at.digitsLook, from: at.digitsLook, to: at.digits, ring: ofIds(["dg"]) }] : []),
  ];
}

const hold = (steps: Step[], frames: Parameters<typeof showMs>[0], plan: PicPlan[]) =>
  steps.forEach((st, i) => {
    if (plan[i]) st.showMeHoldMs = showMs(plan[i].frames ?? frames, plan[i].from, plan[i].to);
  });

/**
 * One rounding problem: between, middle, side, round (and the hundreds digit when asked).
 * `sideOnly` (Unit 2 boundary, round 1 C1-05): the 900s always sit between 900 and 1000 with
 * the middle 950, so those two steps are left out; the side and the rounding stay.
 */
export function roundProblem(n: number, unit: 10 | 100, bucket: string, o: { digits?: boolean; words?: boolean; sideOnly?: boolean } = {}): Problem {
  const p = roundPlan(n, unit);
  const { frames, at } = roundFrames(n, unit, { check: true, digits: o.digits });
  // A number right in the middle (85, 450): its middle step would ask for the number itself, so it is
  // left out. "Where is it?" stays: "In the middle" is its answer, as on the Test (round 1, C1-03).
  const mid = p.side === "middle";
  const full = linePlan(at, p);
  let steps: Step[];
  let plan: PicPlan[];
  if (o.sideOnly) {
    steps = [sideStep(p), roundStep(p)];
    plan = [full[2], ...full.slice(3)];
  } else if (mid) {
    steps = [betweenStep(p), sideStep(p), roundStep(p)];
    plan = [full[0], { ...full[2], ask: at.between, from: at.between }, ...full.slice(3)];
  } else {
    steps = [betweenStep(p), middleStep(p), sideStep(p), roundStep(p)];
    plan = full;
  }
  if (o.digits) steps.push(hundredsDigitStep(p), hundredsDigitFollowUp(p));
  hold(steps, frames, plan);
  const words = o.words ?? Math.random() < 0.5;
  return {
    title: `Round to the nearest ${word(unit)}`,
    bucket,
    story: `Round ${n} to the nearest ${word(unit)}.`,
    steps,
    visual: planVisual(frames, plan, { words, label: `Number line from ${p.lo} to ${p.hi}` }),
    wrapUp: pv(`${n} is between ${p.lo} and ${p.hi}. ${n} rounds to ${p.R}.`, { nums: { [p.R]: "c" } }),
  };
}

/** Jay's shortcut: type the rounding first, then judge Jay (right half the time). Words only, as on the Test; the line is help. */
export function jayProblem(d: { n: number; jay: number; right: boolean }, unit: 10 | 100, bucket: string): Problem {
  const p = roundPlan(d.n, unit);
  const { frames, at } = roundFrames(d.n, unit, { check: true });
  const what = unit === 10 ? `He changed the ones digit to 0.` : `He changed the tens and ones digits to 0.`;
  const steps: Step[] = [
    roundStep(p),
    choice(
      {
        prompt: `Jay rounds ${d.n} to the nearest ${word(unit)}. Jay wrote ${d.jay}. ${what} Is he right?`,
        hint: `You found ${p.R}. Is that the same as ${d.jay}?`,
        showMe: d.right ? `Yes. ${d.n} is before the middle, so it rounds down to ${d.jay}.` : `No. ${d.n} is past the middle. It rounds up to ${p.R}, not ${d.jay}.`,
        explain: d.right ? `Yes. ${d.n} rounds to ${d.jay}.` : `No. ${d.n} rounds to ${p.R}. Jay's way only works before the middle.`,
      },
      d.right ? "Yes" : "No",
      [d.right ? "No" : "Yes"]
    ),
    // Q4 follow-up (typed): how far it is from the rounded number.
    awayStep(p),
  ];
  const plan: PicPlan[] = [
    { ask: at.find, from: at.find, to: at.slide, ring: ofIds(["d", `e${p.lo}`, `e${p.hi}`]) },
    // Round 2 (C2-03): a wrong Yes / No tap plays the show-it, then the same question again (two-button rule).
    { ask: at.slide, from: at.side, to: at.slide, ring: ofIds(["d", "m"]), playOnMiss: true },
    // The follow-up is asked before the distances are drawn; its Show me draws them.
    { ask: at.side, from: at.side, to: at.arcs, ring: ofIds(["d", `e${p.lo}`, `e${p.hi}`]) },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is Jay right?",
    bucket,
    story: `Round ${d.n} to the nearest ${word(unit)}. Then check Jay's answer.`,
    steps,
    visual: planVisual(frames, plan, { words: true, label: `Number line from ${p.lo} to ${p.hi}` }),
    wrapUp: `${d.n} rounds to ${p.R}. Jay wrote ${d.jay}. ${d.right ? "Jay is right." : "Jay made a mistake."}`,
  };
}

/** Unit 2 "Ten or hundred?": the same number rounded both ways, in a random order. */
export function twoWayProblem(n: number, bucket: string): Problem {
  const pt = roundPlan(n, 10);
  const ph = roundPlan(n, 100);
  const tenFirst = Math.random() < 0.5;
  const { frames, at } = twoWayFrames(n, tenFirst ? "ten" : "hundred");
  const sTen = roundStep(pt);
  const sHun = roundStep(ph);
  const ringTen = ofIds(["pd", `pe${pt.lo}`, `pe${pt.hi}`]);
  const ringHun = ofIds(["qd", `qe${ph.lo}`, `qe${ph.hi}`]);
  const steps: Step[] = tenFirst ? [sTen, sHun] : [sHun, sTen];
  const plan: PicPlan[] = tenFirst
    ? [
        { ask: at.find, from: at.find, to: at.ten.slide, ring: ringTen },
        { ask: at.ten.slide, from: at.ten.slide, to: at.hundred.slide, ring: ringHun },
      ]
    : [
        { ask: at.find, from: at.find, to: at.hundred.slide, ring: ringHun },
        { ask: at.hundred.slide, from: at.hundred.slide, to: at.ten.slide, ring: ringTen },
      ];
  hold(steps, frames, plan);
  return {
    title: "Ten or hundred?",
    bucket,
    story: `Round ${n} two ways: to the nearest ten and to the nearest hundred.`,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: "Two number lines" }),
    wrapUp: pv(`To the nearest ten: ${pt.R}. To the nearest hundred: ${ph.R}. Read the question: ten or hundred?`, { nums: { [pt.R]: "c", [ph.R]: "c" } }),
  };
}
