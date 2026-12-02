const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { decadeCrossChoiceQuestion, cross100ChoiceQuestion, cross100NumberQuestion, after109Question, howManySticksQuestion } from "./CountingTo120Test";\r
import { standardSentenceQuestion, teenSentenceQuestion, exactlyTenQuestion, reverseDigitSwapChoiceQuestion, zeroOnesQuestion } from "./TensAndOnesTest";\r
import { diffTensChoiceQuestion, sameTensDiffOnesChoiceQuestion, tensFirstWhyQuestion, equalTrapQuestion, reversedDigitsChoiceQuestion } from "./ComparingTwoDigitNumbersTest";\r
import { tenMoreQuestion, tenLessCrossingQuestion, subtractMultipleOfTenMidDecadeQuestion, onesStayQuestion, tenMorePickQuestion } from "./TenMoreTenLessTest";\r
\r
// ---------- cumulative end-of-module test: Place Value to 120 ----------\r
// 20 questions, 5 drawn from each of the 4 units' own *Test.tsx question\r
// banks — same reuse pattern as MK1_CountingAndCardinalityLab's and\r
// MM1_RatioLab's units/ModuleTest.tsx. Diagrams are kept where the source\r
// question already had one (HundredChart/BaseTenBlocks ARE the content for\r
// this grade, not scaffolding on top of a word problem).\r
\r
// Hand-maintained rather than computed from the array below (same reasoning\r
// as every other lab's ModuleTest.tsx) — keep in sync with \`questions.length\`.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Counting to 120. "How many?" (sticks past 100) replaced the easiest\r
    // item, "count from 1" (user decision 2026-11-17); still 5 per unit.\r
    decadeCrossChoiceQuestion,\r
    cross100ChoiceQuestion,\r
    cross100NumberQuestion,\r
    after109Question,\r
    howManySticksQuestion,\r
    // Tens and Ones\r
    standardSentenceQuestion,\r
    teenSentenceQuestion,\r
    exactlyTenQuestion,\r
    reverseDigitSwapChoiceQuestion,\r
    zeroOnesQuestion,\r
    // Comparing Two-Digit Numbers\r
    diffTensChoiceQuestion,\r
    sameTensDiffOnesChoiceQuestion,\r
    tensFirstWhyQuestion,\r
    equalTrapQuestion,\r
    reversedDigitsChoiceQuestion,\r
    // Ten More, Ten Less, and Adding Tens\r
    tenMoreQuestion,\r
    tenLessCrossingQuestion,\r
    subtractMultipleOfTenMidDecadeQuestion,\r
    onesStayQuestion,\r
    tenMorePickQuestion,\r
    // (Adding Ones to a Number moved to MG2 Addition and Subtraction Within\r
    // 20 as Unit 7 on 2026-11-28; its 5 questions went with it.)\r
  ],\r
  // Passes at 5 stars (over 90% of 20).\r
  passScore: 19,\r
};\r
`;export{e as default};
