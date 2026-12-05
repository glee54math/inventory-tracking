import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { cutFrames, joinFrames, readLineDraw, readLineFrames } from "../diagrams/scenesLine";
import { cutDraw, joinDraw, noRepeat } from "../logic";

// ---------- Unit 3 Test: Length Stories and the Number Line ----------
// Self-contained (never imports the unit file). Plain words (no colors).

const WHO = ["Tia", "Max", "Ana", "Leo", "Mia", "Sam"] as const;
// Round 2 MME2-09: no "a tape".
const THINGS = ["ribbon", "string", "rope"] as const;
const UNIT = () => pick(["inches", "centimeters"] as const);

/** Put together (the bars, no jumps). */
export const joinQuestion = (): TestQuestion[] => {
  const { a, b } = joinDraw();
  const who = pick(WHO);
  const thing = pick(THINGS);
  const unit = UNIT();
  const f = joinFrames(a, b, "", unit);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.story} label="Two pieces" />,
      difficulty: "medium",
      step: { kind: "number", prompt: `${who} has ${a} ${unit} of ${thing}. ${who} gets ${b} more. How long is it now?`, hint: "", explain: `${a} + ${b} = ${a + b}.`, answer: a + b, suffix: unit },
    },
  ];
};

/** Cut off (the whole bar, no jumps). */
export const cutQuestion = (): TestQuestion[] => {
  const { a, b } = cutDraw();
  const who = pick(WHO);
  const thing = pick(THINGS);
  const unit = UNIT();
  const f = cutFrames(a, b, who, thing, unit);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.story} label={`A ${thing}`} />,
      difficulty: "medium",
      step: { kind: "number", prompt: `A ${thing} is ${a} ${unit} long. ${who} cuts off ${b} ${unit}. How much is left?`, hint: "", explain: `${a} − ${b} = ${a - b}.`, answer: a - b, suffix: unit },
    },
  ];
};

/** How much longer (words only): pick the sentence, or find it. */
export const compareQuestion = (pickSentence: boolean): TestQuestion[] => {
  const { a, b } = cutDraw();
  const unit = UNIT();
  const [na, nb] = pick([
    ["rope", "string"],
    ["ribbon", "tape"],
  ] as const);
  const story = `The ${na} is ${a} ${unit}. The ${nb} is ${b} ${unit}.`;
  // Round 1 MMC1-03: the right sentence is a minus one or an add-on one; MME1-27: the question first.
  const right = Math.random() < 0.5 ? `${b} + ☐ = ${a}` : `${a} − ${b} = ☐`;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: pickSentence
        ? // Round 3 MMC3-06 / MME3-01: 3 sentences (the two facts joined with ", and").
          choice({ prompt: `The ${na} is ${a} ${unit}, and the ${nb} is ${b} ${unit}. How much longer is the ${na}? Which number sentence finds it?`, hint: "", explain: `${a} − ${b} = ☐ and ${b} + ☐ = ${a} both find it.` }, right, [`${a} + ${b} = ☐`, `${b} − ${a} = ☐`])
        : { kind: "number", prompt: `${story} How much longer is the ${na}?`, hint: "", explain: `${a} − ${b} = ${a - b}.`, answer: a - b, suffix: unit },
    },
  ];
};

/**
 * What was there first? (words only; round 1 MMC1-03 / MMC1-17): add half the
 * time (used + left), take away the other half (she got more and now has; or
 * how much did she get?).
 */
const startUnknownQuestionOnce = (): TestQuestion[] => {
  const who = pick(["Zoe", "Mia", "Ana", "Tia"] as const);
  const unit = UNIT();
  const r = Math.random();
  if (r < 0.5) {
    const used = randInt(12, 29);
    let left = randInt(11, 99 - used);
    // Round 3 MMC3-08: the two parts are never the same.
    while (left === used) left = randInt(11, 99 - used);
    return [
      {
        visual: null,
        difficulty: "hard",
        step: { kind: "number", prompt: `${who} had some ribbon and used ${used} ${unit}. ${left} ${unit} are left. How much did she have at first?`, hint: "", explain: `${left} + ${used} = ${left + used}.`, answer: left + used, suffix: unit },
      },
    ];
  }
  const known = randInt(12, 29);
  let other = randInt(11, 99 - known);
  // Round 3 MMC3-08: never "had 24, now 48" (the answer would be the given number).
  while (other === known) other = randInt(11, 99 - known);
  const whole = known + other;
  return [
    {
      visual: null,
      difficulty: "hard",
      step:
        r < 0.75
          ? { kind: "number", prompt: `${who} had some ribbon and got ${known} more ${unit}. Now she has ${whole} ${unit}. How much did she have at first?`, hint: "", explain: `${whole} − ${known} = ${other}.`, answer: other, suffix: unit }
          : { kind: "number", prompt: `${who} had ${other} ${unit} of ribbon and got some more. Now she has ${whole} ${unit}. How much did she get?`, hint: "", explain: `${whole} − ${other} = ${known}.`, answer: known, suffix: unit },
    },
  ];
};

/** Read a dot on a 0–100 line (only 0, 50, 100 written; on a ten or a five), or jump back from it. */
export const numberLineQuestion = (jumpBack: boolean): TestQuestion[] => {
  const { at, back } = readLineDraw();
  const f = readLineFrames(at, back);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.ask} label="A number line with a dot" />,
      difficulty: jumpBack ? "medium" : "easy",
      step: jumpBack
        ? { kind: "number", prompt: `Start at the dot. Jump back ${back}. Where do you land?`, hint: "", explain: `${at} − ${back} = ${at - back}.`, answer: at - back }
        : { kind: "number", prompt: "What number is at the dot?", hint: "", explain: `The dot is at ${at}.`, answer: at },
    },
  ];
};

/** Round 2: the two in a sitting are never the same question (noRepeat). */
export const startUnknownQuestion = noRepeat(startUnknownQuestionOnce);

export const lengthWordProblemsNumberLineTest: Unit["test"] = {
  questions: [
    () => joinQuestion(),
    () => joinQuestion(),
    () => cutQuestion(),
    () => cutQuestion(),
    () => compareQuestion(true),
    () => compareQuestion(false),
    () => startUnknownQuestion(),
    () => startUnknownQuestion(),
    () => numberLineQuestion(false),
    () => numberLineQuestion(true),
  ],
  passScore: 9,
};
