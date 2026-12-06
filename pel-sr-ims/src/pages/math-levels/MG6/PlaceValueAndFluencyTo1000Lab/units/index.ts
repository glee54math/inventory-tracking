import { roundingNearestTen } from "./RoundingToNearestTen";
import { roundingNearestHundred } from "./RoundingToNearestHundred";
import { addSubWithin1000 } from "./AddingAndSubtractingWithin1000";
import type { Unit } from "../../../shared/units/types";

/** Order (rebuilt 2026-12-05): rounding to the nearest ten (the number line,
 *  the middle), to the nearest hundred (same steps, bigger jumps; ten or
 *  hundred), then adding and taking away within 1000. Ids are unchanged, so
 *  saved progress is kept. Unit 4 "Multiplying by Tens" moved to the end of
 *  MG7 Multiplication Foundations on 2026-12-05 (Mr. Lee, rule page Q3). */
export const units: Unit[] = [roundingNearestTen, roundingNearestHundred, addSubWithin1000];
export type { Unit };
