import { roundingNearestTen } from "./RoundingToNearestTen";
import { roundingNearestHundred } from "./RoundingToNearestHundred";
import { addSubWithin1000 } from "./AddingAndSubtractingWithin1000";
import { multiplyMultiplesOfTen } from "./MultiplyingByMultiplesOfTen";
import type { Unit } from "../../../shared/units/types";

/** Order (rebuilt 2026-12-05): rounding to the nearest ten (the number line,
 *  the middle), to the nearest hundred (same steps, bigger jumps; ten or
 *  hundred), adding and taking away within 1000, then multiplying by tens.
 *  Ids are unchanged, so saved progress is kept. */
export const units: Unit[] = [roundingNearestTen, roundingNearestHundred, addSubWithin1000, multiplyMultiplesOfTen];
export type { Unit };
