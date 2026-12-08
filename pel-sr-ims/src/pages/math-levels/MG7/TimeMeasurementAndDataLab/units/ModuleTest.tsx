import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { nearHourQuestion, readQuestion, setQuestion, untilQuestion } from "./TellingTimeToTheMinuteTest";
import { endTimeQuestion, howLongQuestion, longTripQuestion, startTimeQuestion } from "./ElapsedTimeAndIntervalsTest";
import { anyWayQuestion, miaQuestion } from "./MoreThanOneWayTest";
import { anyBest } from "./waysLogic";
import { bucketQuestion, gramQuestion, kgQuestion, moreThanQuestion, unitQuestion } from "./MeasuringVolumeAndMassTest";
import { addQuestion, compareQuestion as weighCompareQuestion, groupsQuestion, sameUnitsQuestion, shareQuestion } from "./WordProblemsWithMassAndVolumeTest";
import { barQuestion, compareQuestion, drawQuestion, lenaQuestion, pictureQuestion, twoStepQuestion } from "./ScaledGraphsTest";
import { countQuestion, halfQuestion, makePlotQuestion, measureQuestion, moreQuestion } from "./LinePlotsWithFractionalDataTest";
import { distinctTest } from "./testKit";

// ---------- Module Test: Time, Measurement & Data ----------
// 2026-12-07: 7 units. Unit 2's 5 slots split 3 (Get to the Hour) + 2 (More
// Than One Way, mockup-elapsed 2A); still 30 questions, 6 Yes / No.
// Rebuilt 2026-12-06: 30 questions, 5 from each unit's own Test bank (each a
// fresh draw, no repeats in a sitting). 6 Yes / No questions (one per unit),
// 3 Yes and 3 No in slots drawn again each sitting, each with a follow-up
// (both parts must be right). Star bands by percent (shared moduleStars):
// 28 of 30 is 5 stars and passes. Round 1 (2026-12-06): Unit 4 Compare
// (C1-04), Unit 5 two-step and "fewer" (C1-03), Unit 6 chosen plot counts
// (C1-07); twin draws pick their range each sitting.

export const MODULE_TEST_TOTAL = 30;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctTest(
    [
      // Unit 1: Telling Time to the Minute
      () => readQuestion("early"),
      () => readQuestion("late"),
      () => setQuestion(false),
      (s) => nearHourQuestion(s.yes(0)),
      () => untilQuestion(),
      // Unit 2: Get to the Hour (3 slots since 2026-12-07; "Is Ben right?" is gone)
      () => endTimeQuestion(true),
      () => (Math.random() < 0.5 ? howLongQuestion(false) : longTripQuestion()),
      () => startTimeQuestion(true),
      // Unit 3: More Than One Way (2 slots; the Yes / No slot is Mia's way). Any way is right.
      () => anyWayQuestion(anyBest(), Math.random() < 0.25),
      (s) => miaQuestion(s.yes(1)),
      // Unit 4: Liquid Volume and Mass
      () => bucketQuestion(Math.random() < 0.5),
      () => kgQuestion(Math.random() < 0.5),
      () => gramQuestion(),
      () => unitQuestion(),
      (s) => moreThanQuestion(s.yes(2)),
      // Unit 5: Word Problems with Mass and Volume
      () => addQuestion(),
      () => weighCompareQuestion(),
      () => groupsQuestion(Math.random() < 0.5),
      () => shareQuestion(Math.random() < 0.5),
      (s) => sameUnitsQuestion(s.yes(3)),
      // Unit 6: Scaled Graphs
      () => pictureQuestion(),
      () => barQuestion(),
      () => (Math.random() < 0.5 ? twoStepQuestion() : compareQuestion(true, true)),
      () => drawQuestion(),
      (s) => lenaQuestion(s.yes(4)),
      // Unit 7: Line Plots
      () => measureQuestion(),
      () => makePlotQuestion(),
      () => countQuestion(Math.random() < 0.5),
      () => moreQuestion(),
      (s) => halfQuestion(s.yes(5)),
    ],
    6
  ),
  // Passes at 5 stars (28 of 30).
  passScore: 28,
};
