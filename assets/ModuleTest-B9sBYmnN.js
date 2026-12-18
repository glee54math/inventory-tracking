const e=`import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { brokenRulerChoiceQuestion, brokenRulerQuestion, chooseUnitQuestion, estimateQuestion, zeroAlignedQuestion } from "./MeasuringEstimatingLengthTest";
import { differenceQuestion, twoUnitsQuestion, unitFactQuestion, unitsTrapQuestion } from "./ComparingUnitsLengthDifferencesTest";
import { compareQuestion as lengthCompareQuestion, cutQuestion, joinQuestion, numberLineQuestion, startUnknownQuestion } from "./LengthWordProblemsNumberLineTest";
import { amPmQuestion, elapsedQuestion, factsQuestion, readClockQuestion } from "./TellingTime5MinTest";
import { billsCoinsQuestion, changeQuestion, compareQuestion as moneyCompareQuestion, countCoinsQuestion, dollarsCentsQuestion } from "./MoneyWordProblemsTest";
import { barGraphQuestion, buildLinePlotQuestion, pictureGraphQuestion, readLinePlotQuestion } from "./LinePlotsAndGraphsTest";

// ---------- Module Test: Measurement, Money & Data ----------
// 30 questions, 5 from each unit's own Test bank (each a fresh random draw).
// Pictures stay (a ruler, a clock, coins and graphs are what is being tested);
// coins show no values, as in the unit Tests (decision 4).

export const MODULE_TEST_TOTAL = 30;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: [
    // Unit 1: Measure and Estimate Length
    () => zeroAlignedQuestion(),
    () => brokenRulerQuestion(),
    () => brokenRulerChoiceQuestion(),
    () => estimateQuestion(Math.random() < 0.5 ? "customary" : "metric"),
    () => chooseUnitQuestion(),
    // Unit 2: Two Units, and How Much Longer
    () => twoUnitsQuestion(),
    () => differenceQuestion(true),
    () => differenceQuestion(false),
    () => unitsTrapQuestion(),
    () => unitFactQuestion(),
    // Unit 3: Length Stories and the Number Line
    () => joinQuestion(),
    () => cutQuestion(),
    () => lengthCompareQuestion(false),
    () => startUnknownQuestion(),
    () => numberLineQuestion(Math.random() < 0.5),
    // Unit 4: Telling Time to 5 Minutes
    () => readClockQuestion(false, "minutes"),
    () => readClockQuestion(true, "hour"),
    () => amPmQuestion(),
    () => factsQuestion(Math.random() < 0.5),
    () => elapsedQuestion(),
    // Unit 5: Money
    () => countCoinsQuestion(),
    () => billsCoinsQuestion(true),
    () => changeQuestion(),
    () => moneyCompareQuestion(),
    () => dollarsCentsQuestion(Math.random() < 0.5),
    // Unit 6: Line Plots and Graphs
    () => buildLinePlotQuestion(),
    () => readLinePlotQuestion(true),
    () => pictureGraphQuestion(false),
    () => barGraphQuestion("inAll"),
    () => barGraphQuestion("more"),
  ],
  // Passes at 5 stars.
  passScore: 28,
};
`;export{e as default};
