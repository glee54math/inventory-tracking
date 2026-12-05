import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { longerFrames, twoUnitsFrames } from "../diagrams/scenesLength";
import { INCH_CM, SMALL_THINGS, aOrAn, noRepeat, unitWord } from "../logic";

// ---------- Unit 2 Test: Two Units, and How Much Longer ----------
// Self-contained (never imports the unit file). Plain words (no colors).

/**
 * Same thing, two rulers: read the centimeters (or, round 1 MMC1-20, the
 * other way: given the centimeters, read the inches), so the Test's two
 * two-unit questions are never the same question.
 */
export const twoUnitsQuestion = (askInches = false): TestQuestion[] => {
  const [inch, cm] = pick(INCH_CM);
  const name = pick(SMALL_THINGS);
  const f = twoUnitsFrames(inch, name);
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.cm} label={`A ${name} on two rulers`} />,
      difficulty: "medium",
      step: askInches
        ? { kind: "number", prompt: `The ${name} is about ${cm} centimeters. How many inches long is it?`, hint: "", explain: `${inch} inches.`, answer: inch, suffix: "inches" }
        : { kind: "number", prompt: `The ${name} is ${inch} inches. About how many centimeters long is it?`, hint: "", explain: `About ${cm} centimeters.`, answer: cm, suffix: "centimeters" },
    },
  ];
};

/**
 * Which unit gives more (or fewer) of them, or which unit is smaller (or
 * bigger)? Round 1 MMC1-14 / MME1-27: each way about half the time, so no
 * answer is always the same, and the choices are words, not "numbers".
 */
export const smallerUnitQuestion = (): TestQuestion[] => {
  const askCount = Math.random() < 0.5;
  const flip = Math.random() < 0.5;
  const name = pick(SMALL_THINGS);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: askCount
        ? flip
          ? choice(
              { prompt: `You measure a ${name} in inches and in centimeters. Do you get more inches or more centimeters?`, hint: "", explain: "Centimeters are smaller units. You need more of them." },
              "more centimeters",
              ["more inches", "the same"]
            )
          : choice(
              { prompt: `You measure a ${name} in inches and in centimeters. Do you get fewer inches or fewer centimeters?`, hint: "", explain: "Inches are bigger units. You need fewer of them." },
              "fewer inches",
              ["fewer centimeters", "the same"]
            )
        : flip
          ? choice({ prompt: "Which unit is smaller?", hint: "", explain: "1 centimeter is smaller than 1 inch." }, "centimeter", ["inch"])
          : choice({ prompt: "Which unit is bigger?", hint: "", explain: "1 inch is bigger than 1 centimeter." }, "inch", ["centimeter"]),
    },
  ];
};

type DiffUnit = "inches" | "centimeters";
const DIFF_UNITS: DiffUnit[] = ["inches", "centimeters"];
const otherUnit = (u: DiffUnit): DiffUnit => (u === "inches" ? "centimeters" : "inches");
/** Round 2 MMC2-13: the 2nd of each pair of "how much longer" questions uses the other unit (never the same question twice). */
let pairUnit: DiffUnit = "inches";

const PAIRS = [
  ["pencil", "crayon"],
  ["rope", "string"],
  ["blue strip", "orange strip"],
] as const;

/** How much longer: picture (lined up at 0) or words only. */
export const differenceQuestion = (withPicture: boolean, unit: DiffUnit = pick(DIFF_UNITS)): TestQuestion[] => {
  const max = unit === "inches" ? 10 : 15;
  let b = randInt(2, max - 3);
  let a = randInt(b + 2, max);
  // Round 2 MMC2-11: never twice as long (then the shorter length would be the right answer too).
  while (a === 2 * b) {
    b = randInt(2, max - 3);
    a = randInt(b + 2, max);
  }
  const [na, nb] = pick(PAIRS);
  const f = longerFrames(a, b, na, nb, unit);
  return [
    {
      visual: withPicture ? <StillFrame frames={f.frames} k={f.at.ends} label={`${aOrAn(na) === "an" ? "An" : "A"} ${na} and ${aOrAn(nb)} ${nb} on a ruler`} /> : null,
      difficulty: withPicture ? "medium" : "hard",
      step: {
        kind: "number",
        prompt: withPicture ? `How many ${unit} longer is the ${na} than the ${nb}?` : `The ${na} is ${a} ${unit} long. The ${nb} is ${b} ${unit} long. How much longer is the ${na}?`,
        hint: "",
        explain: `${a} − ${b} = ${a - b}.`,
        answer: a - b,
        suffix: unit,
      },
    },
  ];
};

const NAMES = [
  ["Ana", "Leo"],
  ["Mia", "Sam"],
  ["Zoe", "Ben"],
] as const;

/**
 * Different units (round 1 MMC1-02): the bigger unit wins with the smaller
 * number (the trap), the bigger unit and the bigger number, or the SMALLER
 * unit wins (20 inches vs 1 foot), about a third each; either name can win.
 */
export const unitsTrapQuestion = noRepeat((): TestQuestion[] => {
  const feet = Math.random() < 0.5;
  const [smallU, bigU] = feet ? ["inches", "feet"] : ["centimeters", "meters"];
  // Round 3 MMC3-09: the plain kind is feet only (no "3 meters vs 1 centimeter").
  const kind = pick(feet ? (["trap", "plain", "smallWins"] as const) : (["trap", "smallWins"] as const));
  let bigN: number;
  let smallN: number;
  if (kind === "smallWins") {
    // Round 3 MMC3-03 (Mr. Lee: 1 foot / 1 meter only): the smaller unit wins only against 1 foot or 1 meter.
    bigN = 1;
    smallN = feet ? randInt(13, 23) : 10 * randInt(11, 19);
  } else if (kind === "trap") {
    bigN = randInt(2, feet ? 6 : 4);
    smallN = randInt(bigN + 2, feet ? 11 : 90);
  } else {
    bigN = randInt(3, feet ? 6 : 4);
    smallN = randInt(1, bigN - 1);
  }
  const bigWins = kind !== "smallWins";
  const [p1, p2] = pick(NAMES);
  const bigFirst = Math.random() < 0.5;
  const bigT = unitWord(bigN, bigU);
  const smallT = unitWord(smallN, smallU);
  const s1 = bigFirst ? bigT : smallT;
  const s2 = bigFirst ? smallT : bigT;
  const winner = bigFirst === bigWins ? p1 : p2;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        {
          prompt: `${p1}'s stick is ${s1}. ${p2}'s stick is ${s2}. Whose stick is longer?`,
          hint: "",
          explain: bigWins ? `${bigT} is longer than ${smallT}.` : `${feet ? "1 foot is 12 inches" : "1 meter is 100 centimeters"}. So ${smallT} is longer than ${bigT}.`,
        },
        `${winner}'s`,
        [`${winner === p1 ? p2 : p1}'s`]
      ),
    },
  ];
});

/** 1 foot = 12 inches, 1 meter = 100 centimeters. */
export const unitFactQuestion = (): TestQuestion[] => {
  const feet = Math.random() < 0.5;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: {
        kind: "number",
        prompt: feet ? "How many inches are in 1 foot?" : "How many centimeters are in 1 meter?",
        hint: "",
        explain: feet ? "1 foot = 12 inches." : "1 meter = 100 centimeters.",
        answer: feet ? 12 : 100,
      },
    },
  ];
};

export const comparingUnitsLengthDifferencesTest: Unit["test"] = {
  questions: [
    () => twoUnitsQuestion(false),
    () => twoUnitsQuestion(true),
    () => smallerUnitQuestion(),
    () => differenceQuestion(true, (pairUnit = pick(DIFF_UNITS))),
    () => differenceQuestion(true, otherUnit(pairUnit)),
    () => differenceQuestion(false, (pairUnit = pick(DIFF_UNITS))),
    () => differenceQuestion(false, otherUnit(pairUnit)),
    () => unitsTrapQuestion(),
    () => unitsTrapQuestion(),
    () => unitFactQuestion(),
  ],
  passScore: 9,
};
