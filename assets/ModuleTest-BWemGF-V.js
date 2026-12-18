const e=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { distinctQ } from "../mcKit";\r
import { bigStoryQ, claimBigQ, otherReadingQ, sentToEqQ, whichEqQ } from "./TimesAsManyTest";\r
import { claimQ as u2ClaimQ, smallerQ, statementsQ, twinsQ, writeTimesQ } from "./TimesOrMoreTest";\r
import { aboutQ, boxesQ, multMinusLinesQ, shareLinesQ, threeQ } from "./MultistepStoriesTest";\r
import { bareRQ, claimQ as u4ClaimQ, leftQ, neededBigQ, whichQQ } from "./RemaindersInStoriesTest";\r
\r
// ---------- cumulative end-of-module test: Multiplicative Comparison & Word Problems ----------\r
// Rebuilt 2026-12-12: 20 questions, 5 from each unit's own Test generators\r
// (no Key Idea, no hints, no pictures, no colors; "every" plain). The old\r
// module test is kept on disk as ModuleTestOld.tsx.\r
\r
// Hand-maintained: keep in sync with \`questions\` below.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctQ([\r
    // Times As Many\r
    bigStoryQ,\r
    otherReadingQ,\r
    sentToEqQ,\r
    claimBigQ,\r
    whichEqQ,\r
    // Times As Many or More Than?\r
    writeTimesQ,\r
    smallerQ,\r
    twinsQ,\r
    statementsQ,\r
    u2ClaimQ,\r
    // Multistep Word Problems\r
    multMinusLinesQ,\r
    shareLinesQ,\r
    boxesQ,\r
    threeQ,\r
    aboutQ,\r
    // Remainders in Stories\r
    neededBigQ,\r
    leftQ,\r
    bareRQ,\r
    u4ClaimQ,\r
    whichQQ,\r
  ]),\r
  // Passes at 5 stars (19 of 20).\r
  passScore: 19,\r
};\r
`;export{e as default};
