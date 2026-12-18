const r=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { distinctQ } from "../../../MG7/MultiplyByOneDigitLab/mbKit";\r
import { linesLeftQ, miaClaimQ, storyEachQ } from "./LeftOverTest";\r
import { breakTenQ, samClaimQ } from "./ShareTensOnesTest";\r
import { benClaimQ, smallFirstQ, zeroInQ } from "./ShareBiggerTest";\r
import { boxLeftQ } from "./GroupsYouKnowTest";\r
import { bracketFourQ, bracketZeroQ, answer5Q } from "./ShortWayTest";\r
\r
// ---------- cumulative end-of-module test: Dividing Bigger Numbers ----------\r
// 12 questions mixed from all 5 units, drawn from the units' own Test\r
// generators. No Key Idea, no hints, no colors, no pictures. The lines\r
// questions show the full lines with their names (10A); one is 4-digit (3A).\r
\r
// Hand-maintained: keep in sync with the \`questions\` array below.\r
export const MODULE_TEST_TOTAL = 12;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctQ([\r
    // Left Over\r
    linesLeftQ,\r
    storyEachQ,\r
    miaClaimQ,\r
    // Share Tens and Ones\r
    breakTenQ,\r
    samClaimQ,\r
    // Share Bigger Numbers\r
    smallFirstQ,\r
    zeroInQ,\r
    benClaimQ,\r
    // Groups You Know\r
    boxLeftQ,\r
    // The Short Way\r
    bracketZeroQ,\r
    bracketFourQ,\r
    answer5Q,\r
  ]),\r
  // Passes at 5 stars (11 of 12 is over 90%).\r
  passScore: 11,\r
};\r
`;export{r as default};
