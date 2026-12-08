import { tellingTimeToTheMinute } from "./TellingTimeToTheMinute";
import { elapsedTimeAndIntervals } from "./ElapsedTimeAndIntervals";
import { moreThanOneWay } from "./MoreThanOneWay";
import { measuringVolumeAndMass } from "./MeasuringVolumeAndMass";
import { wordProblemsWithMassAndVolume } from "./WordProblemsWithMassAndVolume";
import { scaledGraphs } from "./ScaledGraphs";
import { linePlotsWithFractionalData } from "./LinePlotsWithFractionalData";
import type { Unit } from "../../../shared/units/types";

/** Order follows the plan: reading a clock, then elapsed time built on it
 *  (3.MD.1): Get to the Hour, then More Than One Way (2026-12-07, mockup-elapsed
 *  decision 2A; the new unit's id is new, so no old progress is touched); measuring mass/volume, then word problems with those
 *  measurements (3.MD.2); scaled graphs (3.MD.3); then line plots of
 *  fractional measurement data (3.MD.4). */
export const units: Unit[] = [tellingTimeToTheMinute, elapsedTimeAndIntervals, moreThanOneWay, measuringVolumeAndMass, wordProblemsWithMassAndVolume, scaledGraphs, linePlotsWithFractionalData];
export type { Unit };
