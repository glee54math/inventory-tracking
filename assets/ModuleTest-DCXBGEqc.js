const r=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { distinctQ } from "../apKit";\r
import { kindQ, rayPairQ, toFullQ, turnDegreesQ, turnFractionQ } from "./AnglesAreTurnsTest";\r
import { betweenQ, joClaimQ, neitherQ, placeItQ, placedQ } from "./MeasureWithAProtractorTest";\r
import { benchWordsQ, drawExactQ, miaQ, pickDotQ, toStraightQ } from "./DrawAnAngleTest";\r
import { equationQ, hiddenQ, samQ, storyMissingQ, threeQ } from "./AddAndFindAnglesTest";\r
\r
// Module Test: Angles & Protractor (rebuilt 2026-12-17). 20 questions, 5 from each unit,\r
// in unit order; one draw-it (decision 9A, lead call). Every kind is one a Unit Test\r
// asks (so every kind is practiced). Stars by the module percent bands (moduleStars).\r
\r
export const MODULE_TEST_TOTAL = 20;\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  // Round 1, C1-10: every question is tagged; distinctQ redraws a repeat or an answer printed elsewhere.\r
  questions: distinctQ([\r
    // Unit 1: Angles Are Turns\r
    turnFractionQ("easy"),\r
    turnDegreesQ("easy"),\r
    rayPairQ("medium"),\r
    toFullQ("medium"),\r
    kindQ("medium"),\r
    // Unit 2: Measure with a Protractor\r
    placedQ("outer", "easy"),\r
    betweenQ("inner", false, "medium"),\r
    joClaimQ("medium"),\r
    placeItQ("hard"),\r
    neitherQ("hard"),\r
    // Unit 3: Draw an Angle\r
    drawExactQ("inner", false, "medium"),\r
    pickDotQ({ obtuse: true }, "medium"),\r
    miaQ("medium"),\r
    benchWordsQ(0, "easy"),\r
    toStraightQ("medium"),\r
    // Unit 4: Add Angles and Find Missing Angles\r
    hiddenQ(90, "medium"),\r
    equationQ("medium"),\r
    samQ("medium"),\r
    threeQ("hard"),\r
    storyMissingQ("hard"),\r
  ]),\r
  passScore: 19,\r
};\r
`;export{r as default};
