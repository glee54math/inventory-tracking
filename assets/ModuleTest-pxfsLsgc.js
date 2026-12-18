const r=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { distinctQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";\r
import { claimQ, isMultQ, nearQ, nextQ, pastQ } from "./MultiplesTest";\r
import { countQ, mayaQ, stopQ, wholeListQ, wordsQ } from "./FactorPairsTest";\r
import { benQ, oneTwoQ, pcQ, primeStopQ, sortQ } from "./PrimeCompositeTest";\r
import { doubleQ, featureQ, parityQ, shapeQ, sumsQ } from "./NumberShapePatternsTest";\r
\r
// ---------- cumulative end-of-module test: Factors, Multiples & Patterns ----------\r
// 20 questions, 5 from each unit, drawn from the units' own Test generators\r
// (every kind practiced; no picture, no hints, no Key Idea). One whole list (8A).\r
\r
// Hand-maintained: keep in sync with the \`questions\` array below.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctQ([\r
    // Multiples\r
    nextQ("medium"),\r
    isMultQ,\r
    pastQ,\r
    nearQ,\r
    claimQ,\r
    // Factor Pairs\r
    wholeListQ("many", "hard"),\r
    countQ,\r
    mayaQ,\r
    // Stop redesign (Mr. Lee 2026-12-16, stop-mockup Q5): the stop question takes the other factor's place.\r
    stopQ,\r
    wordsQ,\r
    // Prime or Composite\r
    pcQ,\r
    benQ,\r
    oneTwoQ,\r
    sortQ,\r
    // Round 1 (English §5): 5 per unit; "continue" (the easiest Unit 4 kind, the same skill as\r
    // "double") comes off Unit 4. Round 5 (C5-02): this 5th Unit 3 slot is the prime stop question\r
    // ("Does Ben need to try 8?" + "Why?"), not a second prime-or-composite.\r
    primeStopQ,\r
    // Number and Shape Patterns\r
    doubleQ,\r
    featureQ,\r
    shapeQ,\r
    parityQ,\r
    sumsQ,\r
  ]),\r
  // Passes at 5 stars (19 of 20 is over 90%).\r
  passScore: 19,\r
};\r
`;export{r as default};
