import { fillIn } from "../../../shared/components/groupsSentence";
import type { ChoiceStep, NumberStep, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, claimRight, storyThing, distinctQ, pickOne, randInt, samSlip, tagQ } from "../apKit";
import { PartsStill } from "../diagrams/u4Scenes";

// Unit 4 Test: Add Angles and Find Missing Angles (rebuilt 2026-12-17). Self-contained
// (never imports AddAndFindAngles.tsx). The unknown is n; one question has the student
// type the equation "☐ + n = ☐" (10A). No hints; Key Idea hidden. Practice bucket in brackets.

type D = TestQuestion["difficulty"];
const SAM = CHECKER.u4;
const degStep = (prompt: string, answer: number, explain: string): NumberStep => ({ kind: "number", prompt, answer, suffix: "°", hint: "", explain });
const part = (lo = 12, hi = 85) => randInt(lo, hi);
const twoParts = () => {
  let a = 0;
  let b = 0;
  do {
    a = part();
    b = part();
  } while (a + b > 170 || a === b);
  return [a, b];
};

/** Q1 [whole]: two labeled parts, the whole? */
export const wholeQ = (difficulty: D = "easy") => (): TestQuestion[] => {
  const [a, b] = twoParts();
  return tagQ([{ visual: <PartsStill parts={[a, b]} labels={[`${a}°`, `${b}°`]} whole={null} />, difficulty, step: degStep("What is the whole angle? ☐°", a + b, `${a} + ${b} = ${a + b}.`) }], { answers: [a + b] });
};

/** Q2 [whole, words]. */
export const wholeWordsQ = (difficulty: D = "easy") => (): TestQuestion[] => {
  const [a, b] = twoParts();
  return tagQ([{ visual: null, difficulty, step: degStep(`Two angles sit side by side. One is ${a}°. The other is ${b}°. What is the whole angle? ☐°`, a + b, `${a} + ${b} = ${a + b}.`) }], { answers: [a + b] });
};

/** Q3 [missing]: a labeled whole and one part. */
export const missingQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const w = randInt(6, 17) * 10 + pickOne([0, 5]);
  const k = randInt(12, w - 12);
  return tagQ([{ visual: <PartsStill parts={[k, w - k]} labels={[`${k}°`, "n"]} whole={`${w}°`} />, difficulty, step: degStep("What is n? ☐°", w - k, `${w} − ${k} = ${w - k}.`) }], { answers: [w - k] });
};

/** Q4/Q5 [missing]: a right angle or a straight angle, split (the whole has no number). */
export const hiddenQ = (whole: 90 | 180, difficulty: D = "medium") => (): TestQuestion[] => {
  const k = randInt(12, whole - 12);
  return tagQ(
    [
      {
        visual: <PartsStill parts={[k, whole - k]} labels={[`${k}°`, "n"]} whole={whole === 90 ? "" : null} square={whole === 90} />,
        difficulty,
        step: degStep(`This is a ${whole === 90 ? "right" : "straight"} angle. What is n? ☐°`, whole - k, `${whole} − ${k} = ${whole - k}.`),
      },
    ],
    { answers: [whole - k] }
  );
};

/** Q6 [missing / story]: type the equation, then n. */
export const equationQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const w = randInt(6, 17) * 10;
  const k = randInt(12, w - 12);
  const step = fillIn("Write the equation. ☐ + n = ☐", [{ blank: k }, " + n = ", { blank: w }], { hint: "", explain: `${k} + n = ${w}.` });
  return tagQ([{ visual: <PartsStill parts={[k, w - k]} labels={[`${k}°`, "n"]} whole={`${w}°`} />, difficulty, step, followUp: degStep("n = ☐°", w - k, `${w} − ${k} = ${w - k}.`) }], { answers: [w - k] });
};

/**
 * Q7 [missing, Sam]: Sam's n (about half right). Round 1, C1-07: right → type the equation; wrong
 * (added, a tens slip, or the part copied) → n.
 */
export const samQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const w = randInt(6, 17) * 10 + pickOne([0, 5]);
  const k = randInt(12, w - 12);
  const right = claimRight();
  const x = right ? w - k : samSlip(k, w).x;
  const step: ChoiceStep = { kind: "choice", prompt: `${SAM} says n = ${x}°. Do you agree with ${SAM}?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? `Yes. ${k} + ${w - k} = ${w}.` : `No. ${k} + ${x} is not ${w}.` };
  const followUp = right ? fillIn("Write the equation. ☐ + n = ☐", [{ blank: k }, " + n = ", { blank: w }], { hint: "", explain: `${k} + n = ${w}.` }) : degStep("What is n? ☐°", w - k, `${w} − ${k} = ${w - k}.`);
  return tagQ([{ visual: <PartsStill parts={[k, w - k]} labels={[`${k}°`, "n"]} whole={`${w}°`} />, difficulty, step, followUp }], { answers: right ? [] : [w - k] });
};

/** Q8 [three]: three parts, the whole. */
export const threeQ = (difficulty: D = "hard") => (): TestQuestion[] => {
  let a = 0;
  let b = 0;
  let c = 0;
  do {
    a = part(10, 60);
    b = part(10, 60);
    c = part(10, 60);
  } while (a + b + c > 175);
  return tagQ([{ visual: <PartsStill parts={[a, b, c]} labels={[`${a}°`, `${b}°`, `${c}°`]} whole={null} />, difficulty, step: degStep("What is the whole angle? ☐°", a + b + c, `${a} + ${b} + ${c} = ${a + b + c}.`) }], { answers: [a + b + c] });
};

/** Q9 [story, words]: two turns, in all. */
export const storyAddQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const [a, b] = twoParts();
  // E1-28: stored verb forms, past tense; round 2, E2-38: "in all", and a door only up to 110°.
  const t = storyThing(a + b);
  return tagQ([{ visual: null, difficulty, step: degStep(`${t.name} ${t.verb} ${a}°. Then it ${t.verb} ${b}° more. How many degrees did it ${t.base} in all? ☐°`, a + b, `${a} + ${b} = ${a + b}.`) }], { answers: [a + b] });
};

/** Q10 [story, words]: the whole turn and the part so far; how many more? */
export const storyMissingQ = (difficulty: D = "hard") => (): TestQuestion[] => {
  const [a, b] = twoParts();
  const t = storyThing(a + b);
  return tagQ([{ visual: null, difficulty, step: degStep(`${t.name} ${t.verb} ${a + b}° in two ${t.parts}. The first ${t.part} is ${a}°. How many degrees is the second ${t.part}? ☐°`, b, `${a + b} − ${a} = ${b}.`) }], { answers: [b] });
};

export const addAndFindAnglesTest: Unit["test"] = {
  // C1-10: tagged; distinctQ redraws a repeat or an answer printed elsewhere.
  questions: distinctQ([wholeQ(), wholeWordsQ(), missingQ(), hiddenQ(90), hiddenQ(180), equationQ(), samQ(), threeQ(), storyAddQ(), storyMissingQ()]),
  passScore: 9,
};
