const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { brokenRulerChoiceQuestion, brokenRulerQuestion, chooseUnitQuestion, estimateQuestion, zeroAlignedQuestion } from "./MeasuringEstimatingLengthTest";\r
import { differenceQuestion, twoUnitsQuestion, unitFactQuestion, unitsTrapQuestion } from "./ComparingUnitsLengthDifferencesTest";\r
import { compareQuestion as lengthCompareQuestion, cutQuestion, joinQuestion, numberLineQuestion, startUnknownQuestion } from "./LengthWordProblemsNumberLineTest";\r
import { amPmQuestion, elapsedQuestion, factsQuestion, readClockQuestion } from "./TellingTime5MinTest";\r
import { billsCoinsQuestion, changeQuestion, compareQuestion as moneyCompareQuestion, countCoinsQuestion, dollarsCentsQuestion } from "./MoneyWordProblemsTest";\r
import { barGraphQuestion, buildLinePlotQuestion, pictureGraphQuestion, readLinePlotQuestion } from "./LinePlotsAndGraphsTest";\r
\r
// ---------- Module Test: Measurement, Money & Data ----------\r
// 30 questions, 5 from each unit's own Test bank (each a fresh random draw).\r
// Pictures stay (a ruler, a clock, coins and graphs are what is being tested);\r
// coins show no values, as in the unit Tests (decision 4).\r
\r
export const MODULE_TEST_TOTAL = 30;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Unit 1: Measure and Estimate Length\r
    () => zeroAlignedQuestion(),\r
    () => brokenRulerQuestion(),\r
    () => brokenRulerChoiceQuestion(),\r
    () => estimateQuestion(Math.random() < 0.5 ? "customary" : "metric"),\r
    () => chooseUnitQuestion(),\r
    // Unit 2: Two Units, and How Much Longer\r
    () => twoUnitsQuestion(),\r
    () => differenceQuestion(true),\r
    () => differenceQuestion(false),\r
    () => unitsTrapQuestion(),\r
    () => unitFactQuestion(),\r
    // Unit 3: Length Stories and the Number Line\r
    () => joinQuestion(),\r
    () => cutQuestion(),\r
    () => lengthCompareQuestion(false),\r
    () => startUnknownQuestion(),\r
    () => numberLineQuestion(Math.random() < 0.5),\r
    // Unit 4: Telling Time to 5 Minutes\r
    () => readClockQuestion(false, "minutes"),\r
    () => readClockQuestion(true, "hour"),\r
    () => amPmQuestion(),\r
    () => factsQuestion(Math.random() < 0.5),\r
    () => elapsedQuestion(),\r
    // Unit 5: Money\r
    () => countCoinsQuestion(),\r
    () => billsCoinsQuestion(true),\r
    () => changeQuestion(),\r
    () => moneyCompareQuestion(),\r
    () => dollarsCentsQuestion(Math.random() < 0.5),\r
    // Unit 6: Line Plots and Graphs\r
    () => buildLinePlotQuestion(),\r
    () => readLinePlotQuestion(true),\r
    () => pictureGraphQuestion(false),\r
    () => barGraphQuestion("inAll"),\r
    () => barGraphQuestion("more"),\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 28,\r
};\r
`;export{e as default};
