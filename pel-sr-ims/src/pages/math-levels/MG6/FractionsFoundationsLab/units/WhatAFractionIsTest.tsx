import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, type RatioStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { many, one } from "../../../shared/anim/FractionKit";
import { nameFrames, unequalFrames } from "../diagrams/scenes1";
import { Shade } from "../../../shared/anim/FractionTools";
import { distinctTest, keyed } from "./testKit";

// ---------- Unit 1 Test: What a Fraction Is (3.NF.1) ----------
// Rebuilt 2026-12-05 (decisions 9 and 14): no True / False and no dropdowns;
// fractions typed top first in two stacked boxes; Yes / No about one drawn
// case, right half the time. Self-contained (never imports the unit file).
// Plain words (a picture keeps its blue parts so they can be seen).
// Round 1 (2026-12-05): no repeats in a sitting (C1-07); "Each part is 1/6"
// (E1-17); "Then shade the parts blue" (E1-35 / E1-23); picture labels no
// longer say how many parts are blue.

const PEOPLE = ["Ana", "Ben", "Kim", "Luis", "Maya", "Sam"];

export const typedFrac = (n: number, d: number, prompt: string): RatioStep => ({
  kind: "ratio",
  prompt,
  hint: "",
  explain: `${n}/${d}.`,
  answer: [n, d],
  stacked: true,
  tones: "none",
});

export const yesNo = (yes: boolean, prompt: string, explain: string) => pictureChoice({ prompt, hint: "", explain }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

const bluePick = (d: number, n: number, apart: boolean) =>
  apart ? shuffle(Array.from({ length: d }, (_, i) => i)).slice(0, n).sort((a, b) => a - b) : Array.from({ length: n }, (_, i) => i);

/** How many equal parts (a circle). */
export const countPartsQuestion = (): TestQuestion[] => {
  const d = pick([4, 6, 8]);
  const f = nameFrames(d, [0, 1], { pie: true });
  return [{ visual: still(f.frames, f.at.ask, "A circle cut into equal parts"), difficulty: "easy", step: { kind: "number", prompt: "How many equal parts?", hint: "", explain: `${d} equal parts.`, answer: d } }];
};

/** Write the blue fraction (a bar or a circle; some blue parts apart). */
export const writeFractionQuestion = (o: { pie?: boolean; apart?: boolean } = {}): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const n = 1 + Math.floor(Math.random() * (d - 1));
  const f = nameFrames(d, bluePick(d, n, !!o.apart && n > 1), { pie: o.pie });
  return keyed(
    [{ visual: still(f.frames, f.at.ask, `A ${o.pie ? "circle" : "bar"} in equal parts, some blue`), difficulty: o.apart ? "hard" : "medium", step: typedFrac(n, d, "What fraction is blue?") }],
    `write:${n}/${d}`
  );
};

/** No picture: n parts of size 1 / d (3.NF.1). */
export const partsOfSizeQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const n = 2 + Math.floor(Math.random() * (d - 2));
  const who = pick(PEOPLE);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: typedFrac(n, d, `${who} cuts a bar into ${d} equal parts. Each part is 1/${d} of the bar. ${who} takes ${n} parts. What fraction of the bar does ${who} take?`),
    },
  ];
};

/** No picture: how many parts of size 1 / d make n / d. */
export const howManyPartsQuestion = (): TestQuestion[] => {
  const d = pick([4, 6, 8]);
  const n = 2 + Math.floor(Math.random() * (d - 2));
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `Each part is 1/${d}. How many parts make ${n}/${d}⁠?`, hint: "", explain: `${n} parts.`, answer: n } }];
};

/** "Is the blue part 1 …?" `yes` decides the answer. */
export const equalPartsQuestion = (yes: boolean): TestQuestion[] => {
  const d = pick([2, 3, 4, 6]);
  const f = unequalFrames(d, yes, { variant: Math.floor(Math.random() * 2) });
  return [
    {
      visual: still(f.frames, f.at.ask, `A bar in parts, 1 blue`),
      difficulty: yes ? "medium" : "hard",
      step: yesNo(yes, `Is the blue part 1 ${one(d)}?`, yes ? "Yes. The parts are equal." : "No. The parts are not equal."),
      // Mr. Lee 2026-12-05 (rule page Q4): a follow-up that asks the fact deciding it, the same for Yes and No.
      followUp: { kind: "number", prompt: `1 ${one(d)} is 1 of how many equal parts?`, hint: "", explain: `1 ${one(d)} is 1 of ${d} equal parts.`, answer: d },
    },
  ];
};

/** Count the white parts. */
export const whitePartsQuestion = (): TestQuestion[] => {
  const d = pick([4, 6, 8]);
  const n = 1 + Math.floor(Math.random() * (d - 1));
  const f = nameFrames(d, bluePick(d, n, true));
  return [{ visual: still(f.frames, f.at.ask, `A bar in equal parts, some blue`), difficulty: "easy", step: { kind: "number", prompt: `How many ${many(d)} are white?`, hint: "", explain: `${d - n} white parts.`, answer: d - n } }];
};

/** Shade a fraction (the student picks the equal parts and shades; graded on Submit). */
export const shadeQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const n = 1 + Math.floor(Math.random() * (d - 1));
  return [
    {
      visual: null,
      difficulty: "hard",
      step: {
        kind: "custom",
        prompt: `Show ${n}/${d}. Pick the equal parts. Then shade the parts blue.`,
        hint: "",
        explain: `${d} equal parts, ${n} blue.`,
        resultText: `${n}/${d}`,
        grade: (inputs) => Number(inputs[0]) === d && Number(inputs[1]) === n,
        inputText: (inputs) => `${inputs[1] ?? 0} of ${inputs[0] ?? 0} parts blue`,
        render: (onDone) => <Shade ds={[2, 3, 4, 6, 8]} plain label="Done" onCheck={(gd, gn) => onDone([String(gd), String(gn)])} />,
      },
    },
  ];
};

export const whatAFractionIsTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => countPartsQuestion(),
      () => writeFractionQuestion(),
      () => writeFractionQuestion({ pie: true }),
      () => partsOfSizeQuestion(),
      () => howManyPartsQuestion(),
      (s) => equalPartsQuestion(s.yes(0)),
      (s) => equalPartsQuestion(s.yes(1)),
      () => whitePartsQuestion(),
      () => shadeQuestion(),
      () => writeFractionQuestion({ apart: true }),
    ],
    2
  ),
  passScore: 9,
};
