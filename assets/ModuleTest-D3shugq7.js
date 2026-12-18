const e=`import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { equalPartsQuestion, partsOfSizeQuestion, shadeQuestion, whitePartsQuestion, writeFractionQuestion } from "./WhatAFractionIsTest";
import { moreThanOneQuestion, placeQuestion, namePointQuestion, pastOneQuestion, spacesWordsQuestion } from "./FractionsOnANumberLineTest";
import { equalsWholeQuestion, moreToFillQuestion, overKQuestion, overOneQuestion, wholeOrNotQuestion } from "./FractionsEqualToWholeNumbersTest";
import { generateQuestion, partsNowQuestion, sameOrNotQuestion, samePointQuestion } from "./EquivalentFractionsTest";
import { coverQuestion, samQuestion, sameDenomQuestion, sameNumQuestion } from "./ComparingFractionsTest";
import { distinctTest } from "./testKit";

// ---------- Module Test: Fractions Foundations ----------
// Rebuilt 2026-12-05: 25 questions, 5 from each unit's own Test bank (each a
// fresh draw). No True / False, no dropdowns. 6 Yes / No questions: 3 Yes,
// 3 No, in slots drawn again each sitting.
// Round 1 (2026-12-05): no repeats in a sitting (C1-07, an order swap counts);
// "Put 3/4 on the line" takes the Unit 2 "marks between" slot (C1-03).

export const MODULE_TEST_TOTAL = 25;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctTest(
    [
      // Unit 1: What a Fraction Is
      () => writeFractionQuestion(),
      () => partsOfSizeQuestion(),
      (s) => equalPartsQuestion(s.yes(0)),
      () => shadeQuestion(),
      () => whitePartsQuestion(),
      // Unit 2: Fractions on a Number Line
      () => namePointQuestion(),
      () => spacesWordsQuestion(),
      () => pastOneQuestion(),
      (s) => moreThanOneQuestion(s.yes(1)),
      () => placeQuestion(),
      // Unit 3: Fractions Equal to Whole Numbers
      () => equalsWholeQuestion(),
      () => overOneQuestion(),
      () => overKQuestion(),
      (s) => wholeOrNotQuestion(s.yes(2)),
      () => moreToFillQuestion(),
      // Unit 4: Equivalent Fractions
      () => generateQuestion(true),
      () => generateQuestion(false),
      (s) => sameOrNotQuestion(s.yes(3)),
      (s) => samePointQuestion(s.yes(4)),
      () => partsNowQuestion(),
      // Unit 5: Comparing Fractions
      () => sameDenomQuestion(true),
      () => sameNumQuestion(false),
      () => coverQuestion(),
      (s) => samQuestion(s.yes(5)),
      () => sameDenomQuestion(false),
    ],
    6
  ),
  // Passes at 5 stars.
  passScore: 23,
};
`;export{e as default};
