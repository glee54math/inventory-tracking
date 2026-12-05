import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { guessFrames, lineUpFrames, notZeroFrames } from "../diagrams/scenesLength";
import { CUSTOMARY, METRIC, SMALL_THINGS, UNIT_THINGS, guessDraw, rulerDraw, sizeChoices, unitWord } from "../logic";

// ---------- Unit 1 Test: Measure and Estimate Length ----------
// Self-contained (never imports the unit file). Plain words (no colors).
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

type U = "inches" | "centimeters";

/** Lined up at 0: read the end. */
export const zeroAlignedQuestion = (unit: U = pick(["inches", "centimeters"] as const)): TestQuestion[] => {
  const name = pick(SMALL_THINGS);
  const { len } = rulerDraw(unit, false);
  const f = lineUpFrames(len, name, unit);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.line} label={`A ${name} on a ruler`} />,
      difficulty: "easy",
      step: { kind: "number", prompt: `How many ${unit} long is the ${name}?`, hint: "", explain: `It starts at 0 and ends at ${len}.`, answer: len, suffix: unit },
    },
  ];
};

/** Not at 0: the end is NOT the length. */
export const brokenRulerQuestion = (unit: U = pick(["inches", "centimeters"] as const)): TestQuestion[] => {
  const name = pick(SMALL_THINGS);
  const { len, s, e } = rulerDraw(unit, true);
  const f = notZeroFrames(s, e, name, unit);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.end} label={`A ${name} on a ruler`} />,
      difficulty: "hard",
      step: { kind: "number", prompt: `How many ${unit} long is the ${name}?`, hint: "", explain: `${e} − ${s} = ${len}.`, answer: len, suffix: unit },
    },
  ];
};

/** Pick the length; the end number and the start number are the traps. */
export const brokenRulerChoiceQuestion = (): TestQuestion[] => {
  const name = pick(SMALL_THINGS);
  let d = rulerDraw("inches", true);
  while (d.s === d.len) d = rulerDraw("inches", true);
  const f = notZeroFrames(d.s, d.e, name, "inches");
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.end} label={`A ${name} on a ruler`} />,
      difficulty: "hard",
      step: choice(
        { prompt: `How long is the ${name}?`, hint: "", explain: `${d.e} − ${d.s} = ${d.len} inches.` },
        unitWord(d.len, "inches"),
        // Reads the end mark as the length; reads the start mark.
        [unitWord(d.e, "inches"), unitWord(d.s, "inches")]
      ),
    },
  ];
};

/** Paper clips (about 1 inch) or cubes (about 1 centimeter) end to end: the guess is how many fit (round 1 MMC1-06). */
export const estimateUnitsQuestion = (): TestQuestion[] => {
  const metric = Math.random() < 0.5;
  const { len, clips } = guessDraw(metric ? randInt(5, 12) : randInt(4, 8));
  const name = pick(SMALL_THINGS);
  const f = guessFrames(len, name, metric ? "centimeters" : "inches", false, clips);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.guess} label={metric ? "Cubes" : "Paper clips"} />,
      difficulty: "easy",
      step: {
        kind: "number",
        prompt: `A ${metric ? "cube is about 1 centimeter" : "paper clip is about 1 inch"}. About how many ${metric ? "centimeters" : "inches"} long is the ${name}?`,
        hint: "",
        explain: `${clips} ${metric ? "cubes" : "paper clips"}: about ${unitWord(clips, metric ? "centimeters" : "inches")}.`,
        answer: clips,
      },
    },
  ];
};

/** About how long is …? (no picture). */
export const estimateQuestion = (system: "customary" | "metric"): TestQuestion[] => {
  const it = pick(system === "customary" ? CUSTOMARY : METRIC);
  const c = sizeChoices(it);
  return [
    {
      visual: null,
      difficulty: "medium",
      // Too small and too big in the same unit.
      step: choice({ prompt: `About how ${it.verb ?? "long"} is ${it.name}?`, hint: "", explain: `${cap(it.name)} is ${c.right}.` }, c.right, c.wrong),
    },
  ];
};

/** Which unit fits? Big things: feet / meters; small things: inches / centimeters. `big` decides (half and half). */
export const chooseUnitQuestion = (big = Math.random() < 0.5, metric = Math.random() < 0.5): TestQuestion[] => {
  const thing = pick(UNIT_THINGS.filter((t) => t.big === big));
  const [s, b] = metric ? ["centimeters", "meters"] : ["inches", "feet"];
  return [
    {
      visual: null,
      difficulty: "easy",
      // Round 1 MME1-12: no "unit" / "fits best"; the Practice wording.
      step: choice({ prompt: `You want to measure ${thing.name}. ${s[0].toUpperCase()}${s.slice(1)} or ${b}?`, hint: "", explain: big ? `It is big: ${b}.` : `It is small: ${s}.` }, big ? b : s, [big ? s : b]),
    },
  ];
};

export const measuringEstimatingLengthTest: Unit["test"] = {
  questions: [
    () => zeroAlignedQuestion("inches"),
    () => zeroAlignedQuestion("centimeters"),
    () => brokenRulerQuestion("inches"),
    () => brokenRulerQuestion("centimeters"),
    () => brokenRulerChoiceQuestion(),
    () => estimateUnitsQuestion(),
    () => estimateQuestion("customary"),
    () => estimateQuestion("metric"),
    () => chooseUnitQuestion(true),
    () => chooseUnitQuestion(false),
  ],
  passScore: 9,
};
