const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { convertQuestion, addQuestion, smallAddChoiceQuestion, spotErrorQuestion, carrySentenceQuestion } from "./TenthsToHundredthsTest";\r
import { hundredthsToDecimalQuestion, hiddenZeroToDecimalQuestion, readDecimalQuestion, mixedToDecimalQuestion, decimalToMixedChoiceQuestion } from "./DecimalNotationTest";\r
import { sameDigitsQuestion, fewerDigitsQuestion, sameWholePartQuestion, diffWholeWhoQuestion, trailingZeroQuestion } from "./ComparingDecimalsTest";\r
\r
// ---------- cumulative end-of-module test: Decimals ----------\r
// 15 questions, 5 drawn from each of the 3 units' own *Test.tsx generators\r
// (fresh random parameters every attempt) — same reuse pattern as MG7\r
// QuadrilateralsAndPartitioningLab's ModuleTest.tsx. Most unit-test visuals\r
// are switched OFF here (withVisual/withLine false): by the module test the\r
// student should read the symbols without the grid doing the work. The one\r
// kept picture is the different-size-wholes bars, which ARE the question.\r
// Every unit's trap bucket appears at least once (add-the-tops, past one\r
// whole, hidden zero, fewer-digits-bigger, different wholes).\r
\r
const N_UNITS = 3;\r
export const MODULE_TEST_TOTAL = N_UNITS * 5;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Tenths and Hundredths\r
    convertQuestion("medium", false),\r
    addQuestion("hard", false),\r
    smallAddChoiceQuestion,\r
    spotErrorQuestion,\r
    carrySentenceQuestion,\r
    // Decimal Notation\r
    hundredthsToDecimalQuestion("medium", false),\r
    hiddenZeroToDecimalQuestion,\r
    readDecimalQuestion,\r
    mixedToDecimalQuestion("hard", false),\r
    decimalToMixedChoiceQuestion,\r
    // Comparing Decimals\r
    sameDigitsQuestion("medium", false),\r
    fewerDigitsQuestion("hard", false),\r
    sameWholePartQuestion("hard"),\r
    diffWholeWhoQuestion,\r
    trailingZeroQuestion,\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 14,\r
};\r
`;export{e as default};
