const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { alignedOrderQuestion, misalignedOrderQuestion, indirectComparisonQuestion } from "./ComparingOrderingLengthTest";\r
import { cleanCountQuestion, gappedMistakeQuestion, overlapMistakeQuestion } from "./MeasuringWithUnitsTest";\r
import { exactHourReadQuestion, exactHalfHourReadQuestion, whichClockQuestion } from "./TellingTimeTest";\r
import { sortRawQuestion, read2CatQuestion, howManyMoreQuestion, combinedTotalQuestion } from "./OrganizingDataTest";\r
\r
// ---------- cumulative end-of-module test: Measurement, Time & Data ----------\r
// 20 questions, 5 drawn from each of the 4 units' own *Test.tsx question\r
// banks — same reuse pattern as MM1 Ratio Lab's and Negative Numbers'\r
// units/ModuleTest.tsx importing individual generators from each unit test\r
// file, rather than writing a fresh 20-question bank from scratch. Each\r
// generator is still its own independent random draw, so retaking the\r
// module test doesn't replay the exact same 20 questions.\r
//\r
// Every diagram stays visible here (unlike Ratio Lab's module test, which\r
// strips diagrams entirely) — a length comparison, a unit-tile measurement,\r
// an analog clock, or a picture graph is intrinsic to what each question is\r
// actually testing at this grade, not scaffolding layered on top of a word\r
// problem, so removing it would make the question untestable, not harder.\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as every other lab's own ModuleTest.tsx) — calling every generator just to\r
// count would burn a random draw from each for no reason. Keep in sync with\r
// the \`questions\` array's length below if it's ever edited.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Comparing and Ordering Length\r
    () => alignedOrderQuestion("shortest", "easy"),\r
    () => alignedOrderQuestion("longest", "medium"),\r
    () => misalignedOrderQuestion(Math.random() < 0.5 ? "shortest" : "longest"), // round 2 C2-24\r
    // Round 1 C1-04: words only; each call has its own "longest thing" pool, so they never match.\r
    () => indirectComparisonQuestion(0),\r
    () => indirectComparisonQuestion(2),\r
    // Measuring Length with Units\r
    () => cleanCountQuestion("short"),\r
    () => cleanCountQuestion("wide"),\r
    () => gappedMistakeQuestion("isCorrect"),\r
    () => gappedMistakeQuestion("trueLength"),\r
    () => overlapMistakeQuestion("trueLength"),\r
    // Telling and Writing Time\r
    () => exactHourReadQuestion("easy"),\r
    // Round 1 C1-07: the two half-past reads use hours 1–6 and 7–12. C1-01: "Which clock shows …?" picks.\r
    () => exactHalfHourReadQuestion("medium", 1, 6),\r
    () => exactHalfHourReadQuestion("hard", 7, 12),\r
    () => whichClockQuestion(false),\r
    () => whichClockQuestion(true),\r
    // Organizing and Interpreting Data\r
    () => sortRawQuestion("easy"),\r
    () => read2CatQuestion("medium"),\r
    () => howManyMoreQuestion("more"),\r
    () => howManyMoreQuestion("fewer"),\r
    () => combinedTotalQuestion(),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{e as default};
