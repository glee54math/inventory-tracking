import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { claimQ, isMultQ, nearQ, nextQ, pastQ } from "./MultiplesTest";
import { countQ, mayaQ, stopQ, wholeListQ, wordsQ } from "./FactorPairsTest";
import { benQ, oneTwoQ, pcQ, primeStopQ, sortQ } from "./PrimeCompositeTest";
import { doubleQ, featureQ, parityQ, shapeQ, sumsQ } from "./NumberShapePatternsTest";

// ---------- cumulative end-of-module test: Factors, Multiples & Patterns ----------
// 20 questions, 5 from each unit, drawn from the units' own Test generators
// (every kind practiced; no picture, no hints, no Key Idea). One whole list (8A).

// Hand-maintained: keep in sync with the `questions` array below.
export const MODULE_TEST_TOTAL = 20;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([
    // Multiples
    nextQ("medium"),
    isMultQ,
    pastQ,
    nearQ,
    claimQ,
    // Factor Pairs
    wholeListQ("many", "hard"),
    countQ,
    mayaQ,
    // Stop redesign (Mr. Lee 2026-12-16, stop-mockup Q5): the stop question takes the other factor's place.
    stopQ,
    wordsQ,
    // Prime or Composite
    pcQ,
    benQ,
    oneTwoQ,
    sortQ,
    // Round 1 (English §5): 5 per unit; "continue" (the easiest Unit 4 kind, the same skill as
    // "double") comes off Unit 4. Round 5 (C5-02): this 5th Unit 3 slot is the prime stop question
    // ("Does Ben need to try 8?" + "Why?"), not a second prime-or-composite.
    primeStopQ,
    // Number and Shape Patterns
    doubleQ,
    featureQ,
    shapeQ,
    parityQ,
    sumsQ,
  ]),
  // Passes at 5 stars (19 of 20 is over 90%).
  passScore: 19,
};
