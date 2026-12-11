const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import { nodeText } from "../../../shared/engine/noRepeat";\r
import type { TestQuestion } from "../../../shared/engine/types";\r
import type { Unit } from "../../../shared/units/types";\r
import { groupsTotalQuestion, arrayTotalQuestion, equalOrNotQuestion, whichMeansQuestion, arrayMissingQuestion } from "./WhatMultiplicationMeansTest";\r
import { groupsStoryQuestion, measureUnitQuestion, multStoryQuestion, addStoryQuestion, timesAsManyQuestion } from "./MultiplicationWordProblemsTest";\r
import { turnTotalQuestion, sameTotalQuestion, breakPartsQuestion, checkCutQuestion, threeNumsHardQuestion } from "./PropertiesOfMultiplicationTest";\r
import { doublesQuestion, plusRowsQuestion, ninesQuestion, squaresQuestion, nearMissQuestion } from "./OneDigitFactsFluencyTest";\r
import { columnNextQuestion, evenOddQuestion, ruleCheckQuestion, twinsQuestion, ninesHardQuestion } from "./PatternsInTheTableTest";\r
import { clashes, newSitting, record } from "../mfKit";\r
import { byTenQuestion, easyFactQuestion, hardFactQuestion as tensHardFactQuestion, zeroFactSwapQuestion, reverseQuestion } from "./MultiplyingByMultiplesOfTenTest";\r
\r
// ---------- cumulative end-of-module test: Multiplication Foundations ----------\r
// 30 questions, 5 drawn from each of the 6 units' own *Test.tsx generators —\r
// same reuse pattern as MM1/NegativeNumbersLab's ModuleTest.tsx. Each\r
// generator is its own independent random draw, so retakes differ. Diagrams\r
// are kept: for units 1 and 5 the picture/table IS the skill being tested.\r
// Unit 6 (Multiplying by Tens) moved in from MG6 Place Value on 2026-12-05\r
// (Q3): 25 → 30 questions, pass 23 → 28 (both are "5 stars", moduleStars.ts).\r
// Units 1–5 rebuilt 2026-12-06 in the new order (3A); the generators below are\r
// the new Test files'. The four Yes / No questions (equal groups, the cut check, the\r
// near fact, the even / odd claim) each draw Yes or No on their own here.\r
\r
// Hand-maintained (calling every generator just to count would burn a\r
// random draw) — keep in sync with the \`questions\` array below.\r
export const MODULE_TEST_TOTAL = 30;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
/**\r
 * No prompt twice in one sitting, by its words. The shared engine's key also counts the picture, so\r
 * "What is 9 × 9?" from One-Digit Facts (no picture) and from Patterns in the Table (with the\r
 * table) both showed in about 1 sitting in 25 (brute force 2026-12-05, when Unit 6 moved in).\r
 */\r
function distinctWords(gens: (() => TestQuestion[])[]): (() => TestQuestion[])[] {\r
  let used = new Set<string>();\r
  // Round 1 (C1-02): also no question that prints "a × b = T" for a product another question asks.\r
  let sit = newSitting();\r
  const texts = (q: TestQuestion) => [nodeText(q.step.prompt), ...(q.followUp ? [nodeText(q.followUp.prompt)] : [])].filter(Boolean);\r
  return gens.map((g, i) => () => {\r
    if (i === 0) {\r
      used = new Set();\r
      sit = newSitting();\r
    }\r
    let qs = g();\r
    for (let k = 0; k < 60 && (qs.some((q) => texts(q).some((t) => used.has(t))) || clashes(qs, sit)); k++) qs = g();\r
    qs.forEach((q) => texts(q).forEach((t) => used.add(t)));\r
    record(qs, sit);\r
    return qs;\r
  });\r
}\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctWords([\r
    // What × Means\r
    groupsTotalQuestion,\r
    arrayTotalQuestion,\r
    equalOrNotQuestion,\r
    whichMeansQuestion,\r
    arrayMissingQuestion,\r
    // Word Problems\r
    groupsStoryQuestion,\r
    addStoryQuestion,\r
    measureUnitQuestion,\r
    multStoryQuestion,\r
    timesAsManyQuestion,\r
    // Turn It and Break It Apart\r
    turnTotalQuestion,\r
    sameTotalQuestion,\r
    breakPartsQuestion,\r
    checkCutQuestion,\r
    threeNumsHardQuestion,\r
    // Facts (strategy steps, decision 10B)\r
    doublesQuestion,\r
    plusRowsQuestion,\r
    ninesQuestion,\r
    squaresQuestion,\r
    nearMissQuestion,\r
    // Patterns\r
    columnNextQuestion,\r
    evenOddQuestion,\r
    ruleCheckQuestion,\r
    twinsQuestion,\r
    ninesHardQuestion,\r
    // Multiplying by Tens (words only, no times-facts table)\r
    byTenQuestion,\r
    easyFactQuestion,\r
    tensHardFactQuestion,\r
    zeroFactSwapQuestion,\r
    reverseQuestion,\r
  ]),\r
  // Passes at 5 stars.\r
  passScore: 28,\r
};\r
`;export{e as default};
