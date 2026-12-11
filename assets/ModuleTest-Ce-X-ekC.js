const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { compareQuestion, expandedToDecQuestion, greatestQuestion, nameQuestion, thousandthsQuestion } from "./ReadingComparingDecimalsTest";\r
import { carryQuestion, exactQuestion, nextOnlyQuestion, roundQuestion, whichRoundsQuestion } from "./RoundingDecimalsTest";\r
\r
// ---------- cumulative end-of-module test: Decimal Place Value & Rounding ----------\r
// 10 questions, 5 reused from each unit's own *Test.tsx generators (same reuse\r
// pattern as every other lab's ModuleTest.tsx), some called with different\r
// parameters than the unit tests. Each generator is an independent random\r
// draw, so a retake never replays the same 10.\r
\r
/** Hand-maintained (calling every generator to count would burn a random draw). */\r
export const MODULE_TEST_TOTAL = 10;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Reading, writing and comparing decimals\r
    () => nameQuestion("medium", true),\r
    () => expandedToDecQuestion("medium"),\r
    () => compareQuestion("medium", "shorterBigger"),\r
    () => thousandthsQuestion("medium"),\r
    () => greatestQuestion("hard"),\r
    // Rounding decimals\r
    () => roundQuestion("medium", "up"),\r
    () => roundQuestion("medium", "down", true),\r
    () => carryQuestion("hard", true),\r
    () => exactQuestion("medium"),\r
    () => Math.random() < 0.5 ? nextOnlyQuestion("hard") : whichRoundsQuestion("hard"),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 9,\r
};\r
`;export{e as default};
