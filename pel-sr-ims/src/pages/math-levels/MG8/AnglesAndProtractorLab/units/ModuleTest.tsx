import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../apKit";
import { kindQ, rayPairQ, toFullQ, turnDegreesQ, turnFractionQ } from "./AnglesAreTurnsTest";
import { betweenQ, joClaimQ, neitherQ, placeItQ, placedQ } from "./MeasureWithAProtractorTest";
import { benchWordsQ, drawExactQ, miaQ, pickDotQ, toStraightQ } from "./DrawAnAngleTest";
import { equationQ, hiddenQ, samQ, storyMissingQ, threeQ } from "./AddAndFindAnglesTest";

// Module Test: Angles & Protractor (rebuilt 2026-12-17). 20 questions, 5 from each unit,
// in unit order; one draw-it (decision 9A, lead call). Every kind is one a Unit Test
// asks (so every kind is practiced). Stars by the module percent bands (moduleStars).

export const MODULE_TEST_TOTAL = 20;
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);
export const moduleTest: NonNullable<Unit["test"]> = {
  // Round 1, C1-10: every question is tagged; distinctQ redraws a repeat or an answer printed elsewhere.
  questions: distinctQ([
    // Unit 1: Angles Are Turns
    turnFractionQ("easy"),
    turnDegreesQ("easy"),
    rayPairQ("medium"),
    toFullQ("medium"),
    kindQ("medium"),
    // Unit 2: Measure with a Protractor
    placedQ("outer", "easy"),
    betweenQ("inner", false, "medium"),
    joClaimQ("medium"),
    placeItQ("hard"),
    neitherQ("hard"),
    // Unit 3: Draw an Angle
    drawExactQ("inner", false, "medium"),
    pickDotQ({ obtuse: true }, "medium"),
    miaQ("medium"),
    benchWordsQ(0, "easy"),
    toStraightQ("medium"),
    // Unit 4: Add Angles and Find Missing Angles
    hiddenQ(90, "medium"),
    equationQ("medium"),
    samQ("medium"),
    threeQ("hard"),
    storyMissingQ("hard"),
  ]),
  passScore: 19,
};
