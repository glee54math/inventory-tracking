import { countingTo120 } from "./CountingTo120";
import { tensAndOnes } from "./TensAndOnes";
import { comparingTwoDigitNumbers } from "./ComparingTwoDigitNumbers";
import { tenMoreTenLess } from "./TenMoreTenLess";
import type { Unit } from "../../../shared/units/types";

/** Order matters: counting to 120 first (the count sequence itself), then
 *  tens/ones decomposition (needs the sequence to already make sense), then
 *  comparing (needs tens/ones place value to reason about), then moving by
 *  tens. This lab used to be MG2 with a 5th unit, Adding Ones to a Number
 *  (38 + 5, making a new ten). On 2026-11-28 Mr. Lee moved this lab to MG1,
 *  before Addition and Subtraction Within 20, and that unit moved to the end
 *  of that lab (now MG2, Unit 7): it needs facts like 8 + 5 = 13, which that
 *  lab teaches. These four units need only Kindergarten skills (MK1, MK2). */
export const units: Unit[] = [countingTo120, tensAndOnes, comparingTwoDigitNumbers, tenMoreTenLess];
export type { Unit };
