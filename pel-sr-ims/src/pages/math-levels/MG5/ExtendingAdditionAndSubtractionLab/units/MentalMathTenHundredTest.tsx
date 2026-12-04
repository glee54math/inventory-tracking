import { pick } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { StillFrame, shiftFrames } from "../diagrams/Moves";
import { drawShift, hundredsAfter, hundredsW, type ShiftKind } from "../logic";

// ---------- end-of-unit test: Add or Subtract 10 or 100 ----------
// Rebuilt 2026-12-03. Round 1 (E1-08): two hints made specific. 10 questions over all 8 Practice buckets. Self-contained
// (no import from MentalMathTenHundred.tsx). No color words; grey blocks
// (StillFrame `plain`); hints only say where to look.

const sign = (d: number) => (d > 0 ? "+" : "−");
const eqText = (n: number, d: number) => `${n} ${sign(d)} ${Math.abs(d)}`;

/** The starting blocks, grey (what the question gives). */
const blocks = (n: number, d: 10 | -10 | 100 | -100) => <StillFrame frames={shiftFrames(n, d, { plain: true }).frames} k={0} work={false} plain />;

const shiftQ = (kind: ShiftKind, difficulty: TestQuestion["difficulty"], hint: string, picture = true): TestQuestion[] => {
  const { n, d } = drawShift(kind);
  return [
    {
      visual: picture ? blocks(n, d) : null,
      difficulty,
      step: { kind: "number", prompt: `${eqText(n, d)} = ?`, hint, explain: `${eqText(n, d)} = ${n + d}.`, answer: n + d },
    },
  ];
};

/** plus10, easy. */
export const plus10Question = () => shiftQ("plus10", "easy", "Which place gets 1 more?");
/** plus10Cross, medium (395 + 10). */
export const plus10CrossQuestion = () => shiftQ("plus10Cross", "medium", "Count the tens. What do 10 tens make?");
/** minus10, easy (no picture). */
export const minus10Question = () => shiftQ("minus10", "easy", "Which place gets 1 less?", false);
/** minus10Cross, medium (604 − 10). */
export const minus10CrossQuestion = () => shiftQ("minus10Cross", "medium", "Are there any tens?");
/** plus100, easy (no picture). */
export const plus100Question = () => shiftQ("plus100", "easy", "Which place gets 1 more?", false);
/** minus100, easy. */
export const minus100Question = () => shiftQ("minus100", "easy", "Which place gets 1 less?");
/** edge, hard (900 + 100, 1000 − 100, 1xy − 100). */
export const edgeQuestion = () => shiftQ("edge", "hard", "Count the hundreds.");

/** plus/minus 10 or 100 (no crossing): which place changes (tap; tens or hundreds, half each). */
export const placeChangesQuestion = (): TestQuestion[] => {
  const kind = pick(["plus10", "minus10", "plus100", "minus100"] as const);
  const { n, d } = drawShift(kind);
  const ans = Math.abs(d) === 10 ? "tens" : "hundreds";
  return [
    {
      visual: null,
      difficulty: "easy",
      // Distractor "ones": thinks any small change is in the ones.
      step: choice({ prompt: `${eqText(n, d)}. Which place changes?`, hint: "Look at the number you add or take away.", explain: `${eqText(n, d)} = ${n + d}. The ${ans} change.` }, ans, ["hundreds", "tens", "ones"].filter((w) => w !== ans)),
    },
  ];
};

const NAMES = [
  ["Sam", "he"],
  ["Mia", "she"],
  ["Ben", "he"],
  ["Ana", "she"],
] as const;

/** claim, medium: "Mia says 486 + 100 = 496. Is she right?" (Yes half the time). */
export const claimQuestion = (): TestQuestion[] => {
  const [name, pron] = pick(NAMES);
  const kind = pick(["plus10", "minus10", "plus100", "minus100", "plus10Cross"] as const);
  const { n, d } = drawShift(kind);
  const m = n + d;
  const right = Math.random() < 0.5;
  // Wrong: changed the other place (10 ↔ 100), the usual mistake.
  const said = right ? m : n + Math.sign(d) * (Math.abs(d) === 10 ? 100 : 10);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice(
        { prompt: `${name} says ${eqText(n, d)} = ${said}. Is ${pron} right?`, hint: `Find ${eqText(n, d)} first.`, explain: `${eqText(n, d)} = ${m}.` },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
    },
  ];
};

/** plus10Cross / minus10Cross, hard: how many hundreds after crossing (typed). */
export const hundredsNowQuestion = (): TestQuestion[] => {
  const kind = pick(["plus10Cross", "minus10Cross"] as const);
  const { n, d } = drawShift(kind);
  const h = hundredsAfter(n, d);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `${eqText(n, d)}. How many hundreds are there now?`, hint: d > 0 ? "Are there 10 tens now?" : "Are there any tens?", explain: `${eqText(n, d)} = ${n + d}. ${hundredsW(h)}.`, answer: h },
    },
  ];
};

export const mentalMathTenHundredTest: Unit["test"] = {
  questions: [
    plus10Question,
    plus100Question,
    minus10Question,
    minus100Question,
    placeChangesQuestion,
    plus10CrossQuestion,
    minus10CrossQuestion,
    hundredsNowQuestion,
    edgeQuestion,
    claimQuestion,
  ],
  passScore: 9,
};
