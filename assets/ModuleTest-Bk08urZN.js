const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { nearHourQuestion, readQuestion, setQuestion, untilQuestion } from "./TellingTimeToTheMinuteTest";\r
import { endTimeQuestion, howLongQuestion, longTripQuestion, startTimeQuestion } from "./ElapsedTimeAndIntervalsTest";\r
import { anyWayQuestion, miaQuestion } from "./MoreThanOneWayTest";\r
import { anyBest } from "./waysLogic";\r
import { bucketQuestion, gramQuestion, kgQuestion, moreThanQuestion, unitQuestion } from "./MeasuringVolumeAndMassTest";\r
import { addQuestion, compareQuestion as weighCompareQuestion, groupsQuestion, sameUnitsQuestion, shareQuestion } from "./WordProblemsWithMassAndVolumeTest";\r
import { barQuestion, compareQuestion, drawQuestion, lenaQuestion, pictureQuestion, twoStepQuestion } from "./ScaledGraphsTest";\r
import { countQuestion, halfQuestion, makePlotQuestion, measureQuestion, moreQuestion } from "./LinePlotsWithFractionalDataTest";\r
import { distinctTest } from "./testKit";\r
\r
// ---------- Module Test: Time, Measurement & Data ----------\r
// 2026-12-07: 7 units. Unit 2's 5 slots split 3 (Get to the Hour) + 2 (More\r
// Than One Way, mockup-elapsed 2A); still 30 questions, 6 Yes / No.\r
// Rebuilt 2026-12-06: 30 questions, 5 from each unit's own Test bank (each a\r
// fresh draw, no repeats in a sitting). 6 Yes / No questions (one per unit),\r
// 3 Yes and 3 No in slots drawn again each sitting, each with a follow-up\r
// (both parts must be right). Star bands by percent (shared moduleStars):\r
// 28 of 30 is 5 stars and passes. Round 1 (2026-12-06): Unit 4 Compare\r
// (C1-04), Unit 5 two-step and "fewer" (C1-03), Unit 6 chosen plot counts\r
// (C1-07); twin draws pick their range each sitting.\r
\r
export const MODULE_TEST_TOTAL = 30;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctTest(\r
    [\r
      // Unit 1: Telling Time to the Minute\r
      () => readQuestion("early"),\r
      () => readQuestion("late"),\r
      () => setQuestion(false),\r
      (s) => nearHourQuestion(s.yes(0)),\r
      () => untilQuestion(),\r
      // Unit 2: Get to the Hour (3 slots since 2026-12-07; "Is Ben right?" is gone)\r
      () => endTimeQuestion(true),\r
      () => (Math.random() < 0.5 ? howLongQuestion(false) : longTripQuestion()),\r
      () => startTimeQuestion(true),\r
      // Unit 3: More Than One Way (2 slots; the Yes / No slot is Mia's way). Any way is right.\r
      () => anyWayQuestion(anyBest(), Math.random() < 0.25),\r
      (s) => miaQuestion(s.yes(1)),\r
      // Unit 4: Liquid Volume and Mass\r
      () => bucketQuestion(Math.random() < 0.5),\r
      () => kgQuestion(Math.random() < 0.5),\r
      () => gramQuestion(),\r
      () => unitQuestion(),\r
      (s) => moreThanQuestion(s.yes(2)),\r
      // Unit 5: Word Problems with Mass and Volume\r
      () => addQuestion(),\r
      () => weighCompareQuestion(),\r
      () => groupsQuestion(Math.random() < 0.5),\r
      () => shareQuestion(Math.random() < 0.5),\r
      (s) => sameUnitsQuestion(s.yes(3)),\r
      // Unit 6: Scaled Graphs\r
      () => pictureQuestion(),\r
      () => barQuestion(),\r
      () => (Math.random() < 0.5 ? twoStepQuestion() : compareQuestion(true, true)),\r
      () => drawQuestion(),\r
      (s) => lenaQuestion(s.yes(4)),\r
      // Unit 7: Line Plots\r
      () => measureQuestion(),\r
      () => makePlotQuestion(),\r
      () => countQuestion(Math.random() < 0.5),\r
      () => moreQuestion(),\r
      (s) => halfQuestion(s.yes(5)),\r
    ],\r
    6\r
  ),\r
  // Passes at 5 stars (28 of 30).\r
  passScore: 28,\r
};\r
`;export{e as default};
