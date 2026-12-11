const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { equalPartsQuestion, partsOfSizeQuestion, shadeQuestion, whitePartsQuestion, writeFractionQuestion } from "./WhatAFractionIsTest";\r
import { moreThanOneQuestion, placeQuestion, namePointQuestion, pastOneQuestion, spacesWordsQuestion } from "./FractionsOnANumberLineTest";\r
import { equalsWholeQuestion, moreToFillQuestion, overKQuestion, overOneQuestion, wholeOrNotQuestion } from "./FractionsEqualToWholeNumbersTest";\r
import { generateQuestion, partsNowQuestion, sameOrNotQuestion, samePointQuestion } from "./EquivalentFractionsTest";\r
import { coverQuestion, samQuestion, sameDenomQuestion, sameNumQuestion } from "./ComparingFractionsTest";\r
import { distinctTest } from "./testKit";\r
\r
// ---------- Module Test: Fractions Foundations ----------\r
// Rebuilt 2026-12-05: 25 questions, 5 from each unit's own Test bank (each a\r
// fresh draw). No True / False, no dropdowns. 6 Yes / No questions: 3 Yes,\r
// 3 No, in slots drawn again each sitting.\r
// Round 1 (2026-12-05): no repeats in a sitting (C1-07, an order swap counts);\r
// "Put 3/4 on the line" takes the Unit 2 "marks between" slot (C1-03).\r
\r
export const MODULE_TEST_TOTAL = 25;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctTest(\r
    [\r
      // Unit 1: What a Fraction Is\r
      () => writeFractionQuestion(),\r
      () => partsOfSizeQuestion(),\r
      (s) => equalPartsQuestion(s.yes(0)),\r
      () => shadeQuestion(),\r
      () => whitePartsQuestion(),\r
      // Unit 2: Fractions on a Number Line\r
      () => namePointQuestion(),\r
      () => spacesWordsQuestion(),\r
      () => pastOneQuestion(),\r
      (s) => moreThanOneQuestion(s.yes(1)),\r
      () => placeQuestion(),\r
      // Unit 3: Fractions Equal to Whole Numbers\r
      () => equalsWholeQuestion(),\r
      () => overOneQuestion(),\r
      () => overKQuestion(),\r
      (s) => wholeOrNotQuestion(s.yes(2)),\r
      () => moreToFillQuestion(),\r
      // Unit 4: Equivalent Fractions\r
      () => generateQuestion(true),\r
      () => generateQuestion(false),\r
      (s) => sameOrNotQuestion(s.yes(3)),\r
      (s) => samePointQuestion(s.yes(4)),\r
      () => partsNowQuestion(),\r
      // Unit 5: Comparing Fractions\r
      () => sameDenomQuestion(true),\r
      () => sameNumQuestion(false),\r
      () => coverQuestion(),\r
      (s) => samQuestion(s.yes(5)),\r
      () => sameDenomQuestion(false),\r
    ],\r
    6\r
  ),\r
  // Passes at 5 stars.\r
  passScore: 23,\r
};\r
`;export{e as default};
