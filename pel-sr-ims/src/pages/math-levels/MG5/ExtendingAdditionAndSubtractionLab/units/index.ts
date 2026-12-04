import { mentalMathTenHundred } from "./MentalMathTenHundred";
import { addingFourTwoDigitNumbers } from "./AddingFourTwoDigitNumbers";
import { addSubtractWithin1000 } from "./AddSubtractWithin1000";
import { explainingStrategies } from "./ExplainingStrategies";
import type { Unit } from "../../../shared/units/types";

/** Order (Mr. Lee, 2026-12-03): ±10 / ±100 (next after Place
 *  Value's counting by 10s and 100s, and used when adding within 1000); adding
 *  2 to 4 two-digit numbers; adding and subtracting within 1000; why it works.
 *  Ids are unchanged, so saved progress is kept. Unit "Fast Facts to 20"
 *  (withinTwentyFluency) was dropped 2026-12-03: MG2 already has it. */
export const units: Unit[] = [mentalMathTenHundred, addingFourTwoDigitNumbers, addSubtractWithin1000, explainingStrategies];
export type { Unit };
